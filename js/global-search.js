import { DEPARTMENTS } from "./departments-data.js";
import { db } from "./firebase-config.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

const input = document.getElementById("globalSearchInput");
const resultsEl = document.getElementById("globalSearchResults");
const wrapEl = document.getElementById("globalSearch");

if (input && resultsEl) {
  let allDoctors = null; // يُحمّل مرة واحدة فقط عند أول بحث
  let loadingPromise = null;

  function loadDoctorsOnce() {
    if (allDoctors) return Promise.resolve(allDoctors);
    if (loadingPromise) return loadingPromise;
    loadingPromise = getDocs(collection(db, "doctors"))
      .then(snap => {
        allDoctors = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        return allDoctors;
      })
      .catch(() => {
        allDoctors = [];
        return allDoctors;
      });
    return loadingPromise;
  }

  async function runSearch(term) {
    const q = term.trim().toLowerCase();
    if (!q) {
      resultsEl.hidden = true;
      resultsEl.innerHTML = "";
      return;
    }

    const matchedDepts = DEPARTMENTS.filter(d => d.name.toLowerCase().includes(q)).slice(0, 5);

    resultsEl.innerHTML = `<p class="search-loading">جاري البحث...</p>`;
    resultsEl.hidden = false;

    const doctors = await loadDoctorsOnce();
    const matchedDoctors = doctors
      .filter(d => (d.name || "").toLowerCase().includes(q))
      .slice(0, 6);

    renderResults(matchedDepts, matchedDoctors, q);
  }

  function renderResults(depts, doctors, q) {
    if (depts.length === 0 && doctors.length === 0) {
      resultsEl.innerHTML = `<p class="search-empty">ما فيه نتائج تطابق "${escapeHtml(q)}"</p>`;
      resultsEl.hidden = false;
      return;
    }

    let html = "";

    if (doctors.length > 0) {
      html += `<div class="search-group-label">محاضرين</div>`;
      doctors.forEach(doc => {
        const avg = doc.ratingCount > 0 ? (doc.ratingSum / doc.ratingCount).toFixed(1) : "—";
        html += `
          <a class="search-result-item" href="doctor.html?id=${doc.id}">
            <span class="search-result-name">${escapeHtml(doc.name)}</span>
            <span class="search-result-meta">${avg} ★</span>
          </a>`;
      });
    }

    if (depts.length > 0) {
      html += `<div class="search-group-label">مقررات</div>`;
      depts.forEach(dept => {
        html += `
          <a class="search-result-item" href="department.html?dept=${dept.id}">
            <span class="search-result-name">${dept.icon} ${escapeHtml(dept.name)}</span>
          </a>`;
      });
    }

    resultsEl.innerHTML = html;
    resultsEl.hidden = false;
  }

  let debounceTimer;
  input.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => runSearch(input.value), 200);
  });

  input.addEventListener("focus", () => {
    if (input.value.trim()) resultsEl.hidden = false;
  });

  document.addEventListener("click", (e) => {
    if (wrapEl && !wrapEl.contains(e.target)) {
      resultsEl.hidden = true;
    }
  });

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }
}
