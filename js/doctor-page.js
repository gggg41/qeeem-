import { getDepartmentById } from "./departments-data.js";
import { RATING_CATEGORIES } from "./rating-categories.js";
import { db } from "./firebase-config.js";
import { showToast } from "./toast.js";
import {
  doc, getDoc, updateDoc, increment,
  collection, addDoc, query, where, orderBy, getDocs, serverTimestamp, limit
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

const params = new URLSearchParams(location.search);
const docId = params.get("id");

const nameEl = document.getElementById("doctorName");
const deptEl = document.getElementById("doctorDept");
const avgEl = document.getElementById("doctorAvg");
const countEl = document.getElementById("doctorCount");
const backLink = document.getElementById("backToDept");
const reviewsList = document.getElementById("reviewsList");
const reviewsEmpty = document.getElementById("reviewsEmpty");
const breakdownEl = document.getElementById("ratingBreakdown");

const form = document.getElementById("reviewForm");
const catRatingsEl = document.getElementById("catRatings");
const commentInput = document.getElementById("reviewComment");
const submitBtn = document.getElementById("submitReviewBtn");

let currentDoctor = null;
const selectedCats = {}; // { clarity: 4, fairness: 5, ... }

if (!docId) {
  nameEl.textContent = "محاضر غير موجود";
} else {
  renderReviewSkeletons();
  renderCategoryInputs();
  loadDoctor();
  loadReviews();
}

// ===== بناء صفوف تقييم المحاور بالنموذج =====
function renderCategoryInputs() {
  catRatingsEl.innerHTML = RATING_CATEGORIES.map(cat => `
    <div class="field cat-field">
      <span>${cat.label}</span>
      <div class="star-input" data-cat="${cat.key}" data-value="0">
        ${[1, 2, 3, 4, 5].map(n => `<button type="button" data-star="${n}" aria-label="${n} نجوم">★</button>`).join("")}
      </div>
    </div>
  `).join("");

  catRatingsEl.querySelectorAll(".star-input").forEach(starInput => {
    const catKey = starInput.dataset.cat;
    starInput.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-star]");
      if (!btn) return;
      const value = Number(btn.dataset.star);
      selectedCats[catKey] = value;
      starInput.dataset.value = value;
      [...starInput.children].forEach(b => {
        b.classList.toggle("active", Number(b.dataset.star) <= value);
      });
    });
  });
}

function renderReviewSkeletons() {
  reviewsList.innerHTML = Array.from({ length: 3 }).map(() => `
    <div class="skeleton-card" style="flex-direction:column; align-items:flex-start; gap:8px;">
      <div class="skeleton skeleton-line w-35"></div>
      <div class="skeleton skeleton-line w-80" style="width:100%;"></div>
      <div class="skeleton skeleton-line w-35"></div>
    </div>
  `).join("");
}

async function loadDoctor() {
  try {
    const snap = await getDoc(doc(db, "doctors", docId));
    if (!snap.exists()) {
      nameEl.textContent = "المحاضر غير موجود";
      return;
    }
    currentDoctor = { id: snap.id, ...snap.data() };
    document.title = `${currentDoctor.name} | قيّم التمريض`;
    nameEl.textContent = currentDoctor.name;

    const dept = getDepartmentById(currentDoctor.deptId);
    deptEl.textContent = [dept?.name, currentDoctor.course].filter(Boolean).join(" · ");
    backLink.href = `department.html?dept=${currentDoctor.deptId}`;

    updateRatingDisplay();
    renderBreakdown();
  } catch (e) {
    console.error(e);
    nameEl.textContent = "تعذّر تحميل بيانات المحاضر";
  }
}

function updateRatingDisplay() {
  const count = currentDoctor.ratingCount || 0;
  const avg = count > 0 ? (currentDoctor.ratingSum / count).toFixed(1) : "—";
  avgEl.textContent = avg;
  countEl.textContent = `${count} تقييم`;
}

function renderBreakdown() {
  const catSums = currentDoctor.catSums || {};
  const catCounts = currentDoctor.catCounts || {};

  const rows = RATING_CATEGORIES.map(cat => {
    const sum = catSums[cat.key] || 0;
    const count = catCounts[cat.key] || 0;
    const avg = count > 0 ? sum / count : 0;
    const pct = count > 0 ? (avg / 5) * 100 : 0;
    return { ...cat, avg, count, pct };
  });

  const hasAnyData = rows.some(r => r.count > 0);
  if (!hasAnyData) {
    breakdownEl.hidden = true;
    return;
  }

  breakdownEl.hidden = false;
  breakdownEl.innerHTML = rows.map(r => `
    <div class="breakdown-row">
      <span class="breakdown-label">${r.label}</span>
      <div class="breakdown-bar-track">
        <div class="breakdown-bar-fill" style="width:${r.pct}%"></div>
      </div>
      <span class="breakdown-value">${r.count > 0 ? r.avg.toFixed(1) : "—"}</span>
    </div>
  `).join("");
}

async function loadReviews() {
  try {
    const q = query(
      collection(db, "reviews"),
      where("doctorId", "==", docId),
      orderBy("createdAt", "desc"),
      limit(50)
    );
    const snap = await getDocs(q);
    reviewsList.innerHTML = "";
    if (snap.empty) {
      reviewsEmpty.hidden = false;
      return;
    }
    reviewsEmpty.hidden = true;
    snap.forEach(d => {
      const r = d.data();
      const card = document.createElement("div");
      card.className = "review-card";
      const stars = "★".repeat(r.stars) + "☆".repeat(5 - r.stars);
      card.innerHTML = `
        <div class="review-stars">${stars}</div>
        ${r.comment ? `<p class="review-comment">${escapeHtml(r.comment)}</p>` : ""}
        <p class="review-date">${formatDate(r.createdAt)}</p>
      `;
      reviewsList.appendChild(card);
    });
  } catch (e) {
    console.error(e);
    reviewsList.innerHTML = `<p class="loading-msg">تعذّر تحميل التقييمات.</p>`;
  }
}

// ===== إرسال تقييم =====
form?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const ratedKeys = Object.keys(selectedCats).filter(k => selectedCats[k] > 0);
  if (ratedKeys.length === 0) {
    showToast("الرجاء تقييم محور واحد على الأقل قبل الإرسال.", "error");
    return;
  }

  // منع تكرار سريع من نفس الجهاز لنفس المحاضر (24 ساعة)
  const storageKey = `reviewed_${docId}`;
  if (localStorage.getItem(storageKey)) {
    showToast("تم إرسال تقييمك لهذا المحاضر مسبقًا من هذا الجهاز.", "error");
    return;
  }

  // التقييم العام = متوسط المحاور اللي قيّمها الطالب
  const overallStars = Math.round(
    ratedKeys.reduce((sum, k) => sum + selectedCats[k], 0) / ratedKeys.length
  );

  submitBtn.disabled = true;
  submitBtn.textContent = "جاري الإرسال...";

  try {
    const categoriesPayload = {};
    ratedKeys.forEach(k => { categoriesPayload[k] = selectedCats[k]; });

    await addDoc(collection(db, "reviews"), {
      doctorId: docId,
      stars: overallStars,
      categories: categoriesPayload,
      comment: commentInput.value.trim().slice(0, 500),
      createdAt: serverTimestamp()
    });

    const updatePayload = {
      ratingSum: increment(overallStars),
      ratingCount: increment(1)
    };
    ratedKeys.forEach(k => {
      updatePayload[`catSums.${k}`] = increment(selectedCats[k]);
      updatePayload[`catCounts.${k}`] = increment(1);
    });

    await updateDoc(doc(db, "doctors", docId), updatePayload);

    localStorage.setItem(storageKey, "1");
    showToast("تم إرسال تقييمك بنجاح، شكرًا لمساهمتك!", "success");
    form.reset();
    Object.keys(selectedCats).forEach(k => delete selectedCats[k]);
    catRatingsEl.querySelectorAll(".star-input").forEach(si => {
      si.dataset.value = 0;
      [...si.children].forEach(b => b.classList.remove("active"));
    });

    currentDoctor.ratingSum = (currentDoctor.ratingSum || 0) + overallStars;
    currentDoctor.ratingCount = (currentDoctor.ratingCount || 0) + 1;
    currentDoctor.catSums = currentDoctor.catSums || {};
    currentDoctor.catCounts = currentDoctor.catCounts || {};
    ratedKeys.forEach(k => {
      currentDoctor.catSums[k] = (currentDoctor.catSums[k] || 0) + selectedCats[k];
      currentDoctor.catCounts[k] = (currentDoctor.catCounts[k] || 0) + 1;
    });

    updateRatingDisplay();
    renderBreakdown();
    loadReviews();
  } catch (e) {
    console.error(e);
    showToast("حدث خطأ أثناء الإرسال. حاول مرة أخرى.", "error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "إرسال التقييم";
  }
});

function formatDate(ts) {
  if (!ts?.toDate) return "";
  return ts.toDate().toLocaleDateString("ar-SA", { year: "numeric", month: "long", day: "numeric" });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
