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
  const productList = document.getElementById("product-list");

  const products = [
    {
      name: "Coxinha",
      category: "fritos",
      description: "Carne, Frango",
      price: 6,
      image: "images/coxinha.jpg",
    },
    {
      name: "Pastel",
      category: "fritos",
      description: "Queijo, Carne, Frango, Carne/Queijo",
      price: 10,
      image: "images/pastel.jpg",
    },
    {
      name: "Kibe",
      category: "fritos",
      description: "Carne",
      price: 6,
      image: "images/kibe.jpg",
    },
    {
      name: "Esfiha",
      category: "assados",
      description: "Carne, Frango",
      price: 7,
      image: "images/esfiha.jpg",
    },
    {
      name: "Empada",
      category: "assados",
      description: "Frango",
      price: 8,
      image: "images/empada.jpg",
    },
    {
      name: "Pão de queijo",
      category: "assados",
      description: "Queijo",
      price: 5,
      image: "images/pao-de-queijo.jpg",
    },
    {
      name: "Combo Coxinha",
      category: "combos",
      description: "Coxinha + refrigerante",
      price: 12,
      image: "images/combo-coxinha.jpg",
    },
    {
      name: "Combo Pastel",
      category: "combos",
      description: "Pastel + suco",
      price: 16,
      image: "images/combo-pastel.jpg",
    },
    {
      name: "Combo Família",
      category: "combos",
      description: "10 salgados variados + refri 2L",
      price: 45,
      image: "images/combo-familia.jpg",
    },
  ];

  function renderProducts() {
    productList.innerHTML = "";

    products.forEach(function (product) {
      const card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML =
        '<img src="' +
        product.image +
        '" alt="' +
        product.name +
        '" class="product-image" />' +
        "<h3>" +
        product.name +
        "</h3>" +
        "<p>" +
        product.description +
        "</p>" +
        '<p class="product-price">R$ ' +
        product.price.toFixed(2).replace(".", ",") +
        "</p>";
      productList.appendChild(card);
    });
  }

  renderProducts();
});
