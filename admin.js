console.log("admin.js ligado");

const loginButton = document.getElementById("login-button");
const passwordInput = document.getElementById("admin-password");
const loginMessage = document.getElementById("login-message");
const loginSection = document.getElementById("login-section");
const productForm = document.getElementById("product-form");
const categoryForm = document.getElementById("category-form");
const successPopup = document.getElementById("success-popup");
const adminProducts = document.getElementById("admin-products");
const correctPassword = "lojinha123";

productForm.style.display = "none";
categoryForm.style.display = "none";
adminProducts.style.display = "none";

loginButton.addEventListener("click", function () {
  const typedPassword = passwordInput.value;

  if (typedPassword === correctPassword) {
    loginMessage.textContent = "Bem-vindo ao painel!";
    loginSection.style.display = "none";
    productForm.style.display = "flex";
    categoryForm.style.display = "flex";
    adminProducts.style.display = "block";
    successPopup.style.display = "flex";
    setTimeout(function () {
      successPopup.style.display = "none";
    }, 2000);
  } else {
    loginMessage.textContent = "Senha errada, tenta de novo.";
  }
});

const productList = document.getElementById("product-list");

const savedProducts = localStorage.getItem("lojinha-products");

let products = savedProducts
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

function saveProducts() {
  localStorage.setItem("lojinha-products", JSON.stringify(products));
}

const savedCategories = localStorage.getItem("lojinha-categories");

let categories = savedCategories
  ? JSON.parse(savedCategories)
  : [
      { value: "fritos", label: "Fritos" },
      { value: "assados", label: "Assados" },
      { value: "combos", label: "Combos" },
    ];

function saveCategories() {
  localStorage.setItem("lojinha-categories", JSON.stringify(categories));
}

function renderCategoryOptions() {
  const select = document.getElementById("product-category");
  select.innerHTML = "";

  categories.forEach(function (category) {
    const option = document.createElement("option");
    option.value = category.value;
    option.textContent = category.label;
    select.appendChild(option);
  });

  const categoryList = document.getElementById("category-list");
  categoryList.innerHTML = "";

  categories.forEach(function (category, index) {
    const chip = document.createElement("span");
    chip.className = "category-chip";
    chip.textContent = category.label;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "✕";
    deleteButton.className = "category-delete";
    deleteButton.addEventListener("click", function () {
      const hasProducts = products.some(function (product) {
        return product.category === category.value;
      });

      if (hasProducts) {
        alert(
          "Não dá pra excluir " +
            category.label +
            ": ainda tem produto nessa categoria.",
        );
        return;
      }

      categories.splice(index, 1);
      saveCategories();
      renderCategoryOptions();
    });

    chip.appendChild(deleteButton);
    categoryList.appendChild(chip);
  });
}

renderCategoryOptions();

categoryForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const label = document.getElementById("new-category").value.trim();
  if (label === "") {
    return;
  }

  const value = label
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-");

  const alreadyExists = categories.some(function (category) {
    return category.value === value;
  });

  if (!alreadyExists) {
    categories.push({ value: value, label: label });
    saveCategories();
    renderCategoryOptions();
  }

  document.getElementById("product-category").value = value;
  categoryForm.reset();
});

let editingIndex = null;
let pendingDeleteIndex = null;
let selectedImage = null;

document
  .getElementById("product-image")
  .addEventListener("change", function (event) {
    const file = event.target.files[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = function () {
      const img = new Image();

      img.onload = function () {
        const canvas = document.createElement("canvas");
        const maxSize = 600;
        const scale = Math.min(1, maxSize / img.width);

        canvas.width = img.width * scale;
        canvas.height = img.height * scale;

        const context = canvas.getContext("2d");
        context.drawImage(img, 0, 0, canvas.width, canvas.height);

        selectedImage = canvas.toDataURL("image/jpeg", 0.8);

        const imagePreview = document.getElementById("image-preview");
        imagePreview.src = selectedImage;
        imagePreview.style.display = "block";
      };

      img.src = reader.result;
    };

    reader.readAsDataURL(file);
  });

function renderProducts() {
  productList.innerHTML = "";

  products.forEach(function (product, index) {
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

    const editButton = document.createElement("button");
    editButton.textContent = "Editar";
    editButton.className = "edit-button";
    editButton.addEventListener("click", function () {
      editingIndex = index;
      selectedImage = null;
      document.getElementById("product-name").value = product.name;
      document.getElementById("product-category").value = product.category;
      document.getElementById("product-description").value =
        product.description;
      document.getElementById("product-price").value = product.price;
      const imagePreview = document.getElementById("image-preview");
      imagePreview.src = product.image;
      imagePreview.style.display = "block";
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    card.appendChild(editButton);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "✕";
    deleteButton.className = "delete-button";
    deleteButton.addEventListener("click", function () {
      pendingDeleteIndex = index;
      document.getElementById("delete-message").textContent =
        "Excluir " + product.name + "?";
      document.getElementById("delete-popup").style.display = "flex";
    });
    card.appendChild(deleteButton);

    productList.appendChild(card);
  });
}

renderProducts();

productForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("product-name").value;
  const category = document.getElementById("product-category").value;
  const description = document.getElementById("product-description").value;
  const price = Number(document.getElementById("product-price").value);

  if (editingIndex === null) {
    products.push({
      name: name,
      category: category,
      description: description,
      price: price,
      image: selectedImage || "images/coxinha.jpg",
    });
  } else {
    products[editingIndex].name = name;
    products[editingIndex].category = category;
    products[editingIndex].description = description;
    products[editingIndex].price = price;
    if (selectedImage) {
      products[editingIndex].image = selectedImage;
    }
    editingIndex = null;
  }

  selectedImage = null;
  renderProducts();
  saveProducts();
  productForm.reset();
  document.getElementById("image-preview").style.display = "none";
});

document
  .getElementById("delete-confirm")
  .addEventListener("click", function () {
    if (pendingDeleteIndex !== null) {
      products.splice(pendingDeleteIndex, 1);
      pendingDeleteIndex = null;
      renderProducts();
      saveProducts();
    }
    document.getElementById("delete-popup").style.display = "none";
  });

document.getElementById("delete-cancel").addEventListener("click", function () {
  pendingDeleteIndex = null;
  document.getElementById("delete-popup").style.display = "none";
});
