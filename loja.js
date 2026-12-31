const savedProducts = localStorage.getItem("lojinha-products");

const products = savedProducts
  ? JSON.parse(savedProducts)
  : [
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
    ];

const productGrid = document.getElementById("product-grid");

products
  .filter(function (product) {
    return product.category === "fritos";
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
