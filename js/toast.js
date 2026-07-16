// أداة تنبيهات منزلقة (Toast) — تُستخدم عبر الموقع بدل الرسائل الثابتة
let stack = document.getElementById("toastStack");
if (!stack) {
  stack = document.createElement("div");
  stack.id = "toastStack";
  stack.className = "toast-stack";
  document.body.appendChild(stack);
}

export function showToast(message, type = "success", duration = 3200) {
  const el = document.createElement("div");
  el.className = `toast ${type === "error" ? "error" : ""}`.trim();
  el.textContent = message;
  stack.appendChild(el);

  setTimeout(() => {
    el.classList.add("toast-out");
    setTimeout(() => el.remove(), 200);
  }, duration);
}
