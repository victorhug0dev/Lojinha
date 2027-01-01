const savedProductsLoja = localStorage.getItem("lojinha-products");
const savedCategoriesLoja = localStorage.getItem("lojinha-categories");

const lojaProducts = savedProductsLoja
  ? JSON.parse(savedProductsLoja)
  : [
      {
        name: "Coxinha",
        categories: ["inicio", "fritos"],
        description: "Carne, Frango",
        price: 6,
        image: "images/coxinha.jpg",
      },
      {
        name: "Pastel",
        categories: ["fritos"],
        description: "Queijo, Carne, Frango, Carne/Queijo",
        price: 10,
        image: "images/pastel.jpg",
      },
      {
        name: "Kibe",
        categories: ["fritos"],
        description: "Carne",
        price: 6,
        image: "images/kibe.jpg",
      },
      {
        name: "Esfiha",
        categories: ["assados"],
        description: "Carne, Frango",
        price: 7,
        image: "images/esfiha.jpg",
      },
      {
        name: "Empada",
        categories: ["assados"],
        description: "Frango",
        price: 8,
        image: "images/empada.jpg",
      },
      {
        name: "Pão de queijo",
        categories: ["assados"],
        description: "Queijo",
        price: 5,
        image: "images/pao-de-queijo.jpg",
      },
      {
        name: "Combo Coxinha",
        categories: ["combos"],
        description: "Coxinha + refrigerante",
        price: 12,
        image: "images/combo-coxinha.jpg",
      },
      {
        name: "Combo Pastel",
        categories: ["combos"],
        description: "Pastel + suco",
        price: 16,
        image: "images/combo-pastel.jpg",
      },
      {
        name: "Combo Família",
        categories: ["combos"],
        description: "10 salgados variados + refri 2L",
        price: 45,
        image: "images/combo-familia.jpg",
      },
    ];

const lojaCategories = savedCategoriesLoja
  ? JSON.parse(savedCategoriesLoja)
  : [
      { value: "inicio", label: "Inicio" },
      { value: "fritos", label: "Fritos" },
      { value: "assados", label: "Assados" },
      { value: "combos", label: "Combos" },
    ];

// Qual categoria esta página mostra?
let pageCategory = new URLSearchParams(window.location.search).get("c");

if (!pageCategory) {
  const fileName = window.location.pathname.split("/").pop();
  pageCategory = fileName.replace(".html", "");
}

// A página inicial se chama index, a categoria se chama inicio
if (pageCategory === "index") {
  pageCategory = "inicio";
}

const categoryInfo = lojaCategories.find(function (category) {
  return category.value === pageCategory;
});

const titleBox = document.getElementById("category-title");
if (titleBox && categoryInfo) {
  titleBox.textContent = categoryInfo.label;
  document.title = categoryInfo.label + " - Lojinha";
}

const productGrid = document.getElementById("product-grid");

lojaProducts
  .filter(function (product) {
    const productCategories = product.categories || [product.category];
    return productCategories.includes(pageCategory);
  })
  .forEach(function (product) {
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
      "</p>" +
      "<label>Quantidade" +
      '<input type="number" class="product-quantity" min="1" value="1" />' +
      "</label>" +
      '<button class="buy-button">Comprar no WhatsApp</button>';
    productGrid.appendChild(card);
  });
