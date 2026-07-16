import { db } from "./firebase-config.js";
import { DEPARTMENTS } from "./departments-data.js";
import { collection, getCountFromServer } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

async function loadStats() {
  document.getElementById("statDepts").textContent = DEPARTMENTS.length;

  try {
    const doctorsSnap = await getCountFromServer(collection(db, "doctors"));
    document.getElementById("statDoctors").textContent = doctorsSnap.data().count;
  } catch (e) {
    document.getElementById("statDoctors").textContent = "0";
  }
  try {
    const reviewsSnap = await getCountFromServer(collection(db, "reviews"));
    document.getElementById("statReviews").textContent = reviewsSnap.data().count;
  } catch (e) {
    document.getElementById("statReviews").textContent = "0";
  }
}

loadStats();
