import { getDepartmentById } from "./departments-data.js";
import { db } from "./firebase-config.js";
import { collection, query, where, getDocs, orderBy } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

const params = new URLSearchParams(location.search);
const deptId = params.get("dept");
const dept = getDepartmentById(deptId);

const titleEl = document.getElementById("deptTitle");
const countEl = document.getElementById("deptCount");
const listEl = document.getElementById("doctorsList");
const emptyEl = document.getElementById("emptyState");
const searchInput = document.getElementById("doctorSearch");

let allDoctors = [];

if (!dept) {
  titleEl.textContent = "القسم غير موجود";
  countEl.textContent = "تأكد من الرابط أو ارجع للصفحة الرئيسية.";
  listEl.innerHTML = "";
} else {
  document.title = `${dept.name} | قيّم التمريض`;
  titleEl.textContent = dept.name;
  renderSkeletons();
  loadDoctors();
}

function renderSkeletons() {
  listEl.innerHTML = Array.from({ length: 4 }).map(() => `
    <div class="skeleton-card">
      <div>
        <div class="skeleton skeleton-line w-60"></div>
        <div class="skeleton skeleton-line w-35"></div>
      </div>
      <div class="skeleton skeleton-circle"></div>
    </div>
  `).join("");
}

async function loadDoctors() {
  try {
    const q = query(
      collection(db, "doctors"),
      where("deptId", "==", dept.id),
      orderBy("name")
    );
    const snap = await getDocs(q);
    allDoctors = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    renderList(allDoctors);
    countEl.textContent = `${allDoctors.length} محاضر في هذا القسم`;
  } catch (e) {
    console.error(e);
    listEl.innerHTML = "";
    countEl.textContent = "";
    emptyEl.hidden = false;
    emptyEl.querySelector("h3").textContent = "تعذّر تحميل قائمة المحاضرين حاليًا";
    emptyEl.querySelector("p").textContent = "حصلت مشكلة مؤقتة في الاتصال. حاول تحديث الصفحة، أو كن أول من يضيف محاضرًا لهذا المقرر.";
  }
}

function renderList(doctors) {
  listEl.innerHTML = "";
  if (doctors.length === 0) {
    emptyEl.hidden = false;
    return;
  }
  emptyEl.hidden = true;

  doctors.forEach(doc => {
    const avg = doc.ratingCount > 0 ? (doc.ratingSum / doc.ratingCount).toFixed(1) : null;
    const card = document.createElement("a");
    card.className = "doctor-card";
    card.href = `doctor.html?id=${doc.id}`;
    card.innerHTML = `
      <div>
        <h3>${escapeHtml(doc.name)}</h3>
        ${doc.course ? `<p class="doctor-course">${escapeHtml(doc.course)}</p>` : ""}
      </div>
      <div class="doctor-rating ${avg ? "" : "no-rating"}">
        <span>${avg ?? "—"}</span>
        <small>${doc.ratingCount ?? 0} تقييم</small>
      </div>
    `;
    listEl.appendChild(card);
  });
}

searchInput?.addEventListener("input", () => {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = allDoctors.filter(d => d.name.toLowerCase().includes(term));
  renderList(filtered);
});

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
