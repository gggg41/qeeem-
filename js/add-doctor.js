import { DEPARTMENTS } from "./departments-data.js";
import { db } from "./firebase-config.js";
import { showToast } from "./toast.js";
import {
  collection, addDoc, query, where, getDocs
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

const form = document.getElementById("addDoctorForm");
const nameInput = document.getElementById("docName");
const deptSelect = document.getElementById("docDept");
const courseInput = document.getElementById("docCourse");
const submitBtn = document.getElementById("submitDoctorBtn");

// تعبئة قائمة الأقسام
DEPARTMENTS.forEach(d => {
  const opt = document.createElement("option");
  opt.value = d.id;
  opt.textContent = d.name;
  deptSelect.appendChild(opt);
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const deptId = deptSelect.value;
  const course = courseInput.value.trim();

  if (!name || !deptId) {
    showToast("الرجاء تعبئة اسم المحاضر والقسم.", "error");
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "جاري الإضافة...";

  try {
    // تحقق من عدم وجود تكرار بنفس الاسم والقسم
    const dupQuery = query(
      collection(db, "doctors"),
      where("deptId", "==", deptId),
      where("nameLower", "==", name.toLowerCase())
    );
    const dupSnap = await getDocs(dupQuery);
    if (!dupSnap.empty) {
      showToast("هذا المحاضر مضاف مسبقًا في هذا القسم.", "error");
      submitBtn.disabled = false;
      submitBtn.textContent = "إضافة المحاضر";
      return;
    }

    const newDoc = await addDoc(collection(db, "doctors"), {
      name,
      nameLower: name.toLowerCase(),
      deptId,
      course: course || null,
      ratingSum: 0,
      ratingCount: 0,
      createdAt: new Date()
    });

    showToast("تمت إضافة المحاضر بنجاح! جاري تحويلك لصفحته...", "success");
    form.reset();
    setTimeout(() => {
      location.href = `doctor.html?id=${newDoc.id}`;
    }, 1000);
  } catch (e) {
    console.error(e);
    showToast("تعذّرت إضافة المحاضر. حاول مرة أخرى بعد قليل.", "error");
    submitBtn.disabled = false;
    submitBtn.textContent = "إضافة المحاضر";
  }
});
