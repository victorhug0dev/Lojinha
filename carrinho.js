const WHATSAPP_NUMBER = "5511999999999"; // <-- TROCA pelo WhatsApp da loja, com DDD

let cart = JSON.parse(localStorage.getItem("lojinha-cart") || "[]");

function saveCart() {
  localStorage.setItem("lojinha-cart", JSON.stringify(cart));
}

function formatPrice(value) {
  return "R$ " + value.toFixed(2).replace(".", ",");
}

function cartTotal() {
  return cart.reduce(function (sum, item) {
    return sum + item.price * item.quantity;
  }, 0);
}

function cartCount() {
  return cart.reduce(function (sum, item) {
    return sum + item.quantity;
  }, 0);
}

// Transforma a parte de baixo de cada card: - quantidade + e botão Adicionar
document.querySelectorAll(".product-card").forEach(function (card) {
  const oldLabel = card.querySelector("label");
  const oldButton = card.querySelector(".buy-button");

  const controls = document.createElement("div");
  controls.className = "card-controls";
  controls.innerHTML =
    '<div class="quantity-stepper">' +
    '<button type="button" class="stepper-minus">−</button>' +
    '<span class="stepper-value">1</span>' +
    '<button type="button" class="stepper-plus">+</button>' +
    "</div>" +
    '<button type="button" class="add-cart-button">Adicionar</button>';

  if (oldLabel) oldLabel.remove();
  if (oldButton) oldButton.remove();
  card.appendChild(controls);

  const valueBox = controls.querySelector(".stepper-value");

  controls
    .querySelector(".stepper-minus")
    .addEventListener("click", function () {
      const current = Number(valueBox.textContent);
      if (current > 1) {
        valueBox.textContent = current - 1;
      }
    });

  controls
    .querySelector(".stepper-plus")
    .addEventListener("click", function () {
      valueBox.textContent = Number(valueBox.textContent) + 1;
    });
});

// Botão do carrinho no topo
const cartButton = document.createElement("button");
cartButton.id = "cart-button";
cartButton.textContent = "🛒 Carrinho (0)";
document.body.appendChild(cartButton);

// Gaveta do carrinho
const cartDrawer = document.createElement("div");
cartDrawer.id = "cart-drawer";
cartDrawer.innerHTML =
  '<div class="cart-box">' +
  '<button id="cart-close">✕</button>' +
  "<h2>Seu pedido</h2>" +
  '<div id="cart-items"></div>' +
  '<p id="cart-total"></p>' +
  "<label>Seu nome" +
  '<input type="text" id="customer-name" placeholder="Ex.: Maria" />' +
  "</label>" +
  "<label>Endereço de entrega" +
  '<input type="text" id="customer-address" placeholder="Rua, número, bairro" />' +
  "</label>" +
  "<label>Forma de pagamento" +
  '<select id="customer-payment">' +
  "<option>Pix</option>" +
  "<option>Cartão</option>" +
  "<option>Dinheiro</option>" +
  "</select>" +
  "</label>" +
  "<label>Observações" +
  '<input type="text" id="customer-notes" placeholder="Ex.: sem cebola" />' +
  "</label>" +
  '<button id="cart-checkout">Finalizar pedido</button>' +
  "</div>";
document.body.appendChild(cartDrawer);

// Popup de confirmação
const confirmPopup = document.createElement("div");
confirmPopup.id = "confirm-popup";
confirmPopup.innerHTML =
  '<div class="cart-box">' +
  "<h2>Confirmar pedido?</h2>" +
  '<pre id="confirm-summary"></pre>' +
  '<button id="confirm-send">Confirmar e enviar</button>' +
  '<button id="confirm-back">Voltar</button>' +
  "</div>";
document.body.appendChild(confirmPopup);

function renderCart() {
  cartButton.textContent = "🛒 Carrinho (" + cartCount() + ")";

  const itemsBox = document.getElementById("cart-items");
  itemsBox.innerHTML = "";

  if (cart.length === 0) {
    itemsBox.innerHTML = "<p>Seu carrinho está vazio.</p>";
  }

  cart.forEach(function (item, index) {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML =
      '<span class="cart-item-name">' +
      item.name +
      "</span>" +
      '<div class="quantity-stepper">' +
      '<button type="button" class="stepper-minus">−</button>' +
      '<span class="stepper-value">' +
      item.quantity +
      "</span>" +
      '<button type="button" class="stepper-plus">+</button>' +
      "</div>" +
      "<span>" +
      formatPrice(item.price * item.quantity) +
      "</span>";

    row.querySelector(".stepper-minus").addEventListener("click", function () {
      item.quantity -= 1;
      if (item.quantity <= 0) {
        cart.splice(index, 1);
      }
      saveCart();
      renderCart();
    });

    row.querySelector(".stepper-plus").addEventListener("click", function () {
      item.quantity += 1;
      saveCart();
      renderCart();
    });

    const removeButton = document.createElement("button");
    removeButton.textContent = "✕";
    removeButton.className = "cart-remove";
    removeButton.addEventListener("click", function () {
      cart.splice(index, 1);
      saveCart();
      renderCart();
    });
    row.appendChild(removeButton);
    itemsBox.appendChild(row);
  });

  document.getElementById("cart-total").textContent =
    "Total: " + formatPrice(cartTotal());
}

// Adicionar ao carrinho (sem abrir a gaveta)
document.addEventListener("click", function (event) {
  const button = event.target.closest(".add-cart-button");
  if (!button) {
    return;
  }

  const card = button.closest(".product-card");
  const name = card.querySelector("h3").textContent;
  const priceText = card.querySelector(".product-price").textContent;
  const price = Number(priceText.replace("R$", "").trim().replace(",", "."));
  const quantity = Number(card.querySelector(".stepper-value").textContent);

  const existing = cart.find(function (item) {
    return item.name === name;
  });

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ name: name, price: price, quantity: quantity });
  }

  saveCart();
  renderCart();

  button.textContent = "Adicionado ✓";
  setTimeout(function () {
    button.textContent = "Adicionar";
  }, 1200);
});

cartButton.addEventListener("click", function () {
  cartDrawer.style.display = "flex";
});

document.getElementById("cart-close").addEventListener("click", function () {
  cartDrawer.style.display = "none";
});

function buildMessage() {
  const name = document.getElementById("customer-name").value.trim();
  const address = document.getElementById("customer-address").value.trim();
  const payment = document.getElementById("customer-payment").value;
  const notes = document.getElementById("customer-notes").value.trim();

  let message = "Olá! Quero fazer um pedido:\n\n";

  cart.forEach(function (item) {
    message +=
      item.quantity +
      "x " +
      item.name +
      " - " +
      formatPrice(item.price * item.quantity) +
      "\n";
  });

  message += "\nTotal: " + formatPrice(cartTotal());
  message += "\n\nNome: " + name;
  message += "\nEndereço: " + address;
  message += "\nPagamento: " + payment;

  if (notes !== "") {
    message += "\nObservações: " + notes;
  }

  return message;
}

// Finalizar: abre a confirmação
document.getElementById("cart-checkout").addEventListener("click", function () {
  if (cart.length === 0) {
    alert("Seu carrinho está vazio.");
    return;
  }

  const name = document.getElementById("customer-name").value.trim();
  const address = document.getElementById("customer-address").value.trim();

  if (name === "" || address === "") {
    alert("Preencha seu nome e endereço.");
    return;
  }

  document.getElementById("confirm-summary").textContent = buildMessage();
  cartDrawer.style.display = "none";
  confirmPopup.style.display = "flex";
});

// Confirmar: envia pro WhatsApp
document.getElementById("confirm-send").addEventListener("click", function () {
  const link =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(buildMessage());
  window.open(link, "_blank");
  confirmPopup.style.display = "none";
});

document.getElementById("confirm-back").addEventListener("click", function () {
  confirmPopup.style.display = "none";
  cartDrawer.style.display = "flex";
});

renderCart();
