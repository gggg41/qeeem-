import { DEPARTMENTS, getDepartmentsGroupedByLevel } from "./departments-data.js";
import { db } from "./firebase-config.js";
import { collection, getCountFromServer, query, where } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

const grid = document.getElementById("deptGrid");

async function render() {
  grid.innerHTML = "";
  const groups = getDepartmentsGroupedByLevel();

  for (const group of groups) {
    const section = document.createElement("div");
    section.className = "level-group";
    section.innerHTML = `
      <div class="level-group-header">
        <h3>${group.label}</h3>
        <span class="level-group-count">${group.items.length} مقرر</span>
      </div>
      <div class="level-group-grid"></div>
    `;
    const levelGrid = section.querySelector(".level-group-grid");

    for (const dept of group.items) {
      const card = document.createElement("a");
      card.className = "dept-card";
      card.href = `department.html?dept=${dept.id}`;
      card.innerHTML = `
        <div class="dept-icon">${dept.icon}</div>
        <h3>${dept.name}</h3>
        <p class="dept-meta" id="meta-${dept.id}">جاري التحميل...</p>
      `;
      levelGrid.appendChild(card);
    }

    grid.appendChild(section);
  }

  // تحديث عدد المحاضرين لكل قسم (اختياري، يفشل بصمت لو Firebase غير مهيأ بعد)
  for (const dept of DEPARTMENTS) {
    try {
      const q = query(collection(db, "doctors"), where("deptId", "==", dept.id));
      const snap = await getCountFromServer(q);
      const el = document.getElementById(`meta-${dept.id}`);
      if (el) el.textContent = `${snap.data().count} محاضر`;
    } catch (e) {
      const el = document.getElementById(`meta-${dept.id}`);
      if (el) el.textContent = "اضغط للتصفح";
    }
  }
}

render();
