import { db } from "./firebase-config.js";
import { DEPARTMENTS } from "./departments-data.js";
import {
  collection, getCountFromServer, getDocs, query, orderBy, limit
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

async function loadAnalytics() {
  document.getElementById("aDepts").textContent = DEPARTMENTS.length;

  try {
    const doctorsSnap = await getCountFromServer(collection(db, "doctors"));
    document.getElementById("aDoctors").textContent = doctorsSnap.data().count;
  } catch (e) { document.getElementById("aDoctors").textContent = "0"; }

  try {
    const reviewsSnap = await getCountFromServer(collection(db, "reviews"));
    document.getElementById("aReviews").textContent = reviewsSnap.data().count;
  } catch (e) { document.getElementById("aReviews").textContent = "0"; }

  try {
    const q = query(collection(db, "doctors"), orderBy("ratingCount", "desc"), limit(10));
    const snap = await getDocs(q);
    const list = document.getElementById("topDoctors");
    list.innerHTML = "";

    let totalSum = 0, totalCount = 0;

    if (snap.empty) {
      list.innerHTML = `<p class="loading-msg">لا توجد بيانات كافية بعد.</p>`;
      document.getElementById("aAvg").textContent = "—";
      return;
    }

    snap.forEach(d => {
      const doc = d.data();
      totalSum += doc.ratingSum || 0;
      totalCount += doc.ratingCount || 0;
      const avg = doc.ratingCount > 0 ? (doc.ratingSum / doc.ratingCount).toFixed(1) : "—";

      const card = document.createElement("a");
      card.className = "doctor-card";
      card.href = `doctor.html?id=${d.id}`;
      card.innerHTML = `
        <div><h3>${escapeHtml(doc.name)}</h3></div>
        <div class="doctor-rating"><span>${avg}</span><small>${doc.ratingCount || 0} تقييم</small></div>
      `;
      list.appendChild(card);
    });

    document.getElementById("aAvg").textContent = totalCount > 0 ? (totalSum / totalCount).toFixed(1) : "—";
  } catch (e) {
    console.error(e);
  }
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

loadAnalytics();
