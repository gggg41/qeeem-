// ==============================================
// إعداد Firebase — قيّم التمريض
// ==============================================
// خطوات الحصول على هذه القيم موضحة في ملف SETUP.md
// بعد إنشاء مشروع Firebase، استبدل القيم أدناه بالقيم
// الموجودة في: Project Settings > General > Your apps > SDK setup

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDjRATtuR9pXmtnJ8ZCfYCTYf9-VpggH5I",
  authDomain: "qeeem-tamreed.firebaseapp.com",
  projectId: "qeeem-tamreed",
  storageBucket: "qeeem-tamreed.firebasestorage.app",
  messagingSenderId: "582473953189",
  appId: "1:582473953189:web:450154459238c9f926024c"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
