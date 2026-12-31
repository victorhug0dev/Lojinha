console.log("admin.js ligado");

const loginButton = document.getElementById("login-button");
const passwordInput = document.getElementById("admin-password");
const loginMessage = document.getElementById("login-message");
const loginSection = document.getElementById("login-section");
const productForm = document.getElementById("product-form");
const successPopup = document.getElementById("success-popup");
const correctPassword = "lojinha123";

productForm.style.display = "none";

loginButton.addEventListener("click", function () {
  const typedPassword = passwordInput.value;

  if (typedPassword === correctPassword) {
    loginMessage.textContent = "Bem-vindo ao painel!";
    loginSection.style.display = "none";
    productForm.style.display = "flex";
    successPopup.style.display = "flex";
    setTimeout(function () {
      successPopup.style.display = "none";
    }, 2000);
  } else {
    loginMessage.textContent = "Senha errada, tenta de novo.";
  }
});
