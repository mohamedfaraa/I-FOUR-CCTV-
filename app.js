document.getElementById("year").textContent = new Date().getFullYear();
const dialog = document.getElementById("loginDialog");
document.getElementById("loginBtn").addEventListener("click", () => dialog.showModal());
document.querySelectorAll(".plan-btn").forEach((button) => {
  button.addEventListener("click", () => {
    alert("Plan selection preview only. Subscription checkout will work after backend and payment gateway setup.");
  });
});