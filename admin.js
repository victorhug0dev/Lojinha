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
    renderCategoryOptions();
    renderProducts();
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

// Produtos antigos guardavam uma categoria só: vira lista
products.forEach(function (product) {
  if (!product.categories) {
    product.categories = [product.category];
  }
});

function saveProducts() {
  localStorage.setItem("lojinha-products", JSON.stringify(products));
}

const savedCategories = localStorage.getItem("lojinha-categories");

let categories = savedCategories
  ? JSON.parse(savedCategories)
  : [
      { value: "inicio", label: "Inicio" },
      { value: "fritos", label: "Fritos" },
      { value: "assados", label: "Assados" },
      { value: "combos", label: "Combos" },
    ];

// Inicio sempre existe como categoria
if (
  !categories.some(function (category) {
    return category.value === "inicio";
  })
) {
  categories.unshift({ value: "inicio", label: "Inicio" });
  saveCategories();
}

function saveCategories() {
  localStorage.setItem("lojinha-categories", JSON.stringify(categories));
}

function renderCategoryOptions() {
  const checksBox = document.getElementById("product-categories");
  checksBox.innerHTML = "";

  categories.forEach(function (category) {
    const label = document.createElement("label");
    label.className = "category-check";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = category.value;
    checkbox.className = "product-category-check";

    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(category.label));
    checksBox.appendChild(label);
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
        return product.categories.includes(category.value);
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
      renderProducts();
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
    renderProducts();
  }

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

function createProductCard(product, index) {
  const card = document.createElement("article");
  card.className = "product-card";

  const categoryTags = product.categories
    .map(function (value) {
      const found = categories.find(function (category) {
        return category.value === value;
      });
      return found ? found.label : value;
    })
    .join(" · ");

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
    '<p class="product-categories">' +
    categoryTags +
    "</p>";

  const editButton = document.createElement("button");
  editButton.textContent = "Editar";
  editButton.className = "edit-button";
  editButton.addEventListener("click", function () {
    editingIndex = index;
    selectedImage = null;
    document.getElementById("product-name").value = product.name;
    document.getElementById("product-description").value = product.description;
    document.getElementById("product-price").value = product.price;

    document
      .querySelectorAll(".product-category-check")
      .forEach(function (checkbox) {
        checkbox.checked = product.categories.includes(checkbox.value);
      });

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

  return card;
}

function renderProducts() {
  productList.innerHTML = "";

  categories.forEach(function (category) {
    const categoryProducts = products
      .map(function (product, index) {
        return { product: product, index: index };
      })
      .filter(function (item) {
        return item.product.categories.includes(category.value);
      });

    if (categoryProducts.length === 0) {
      return;
    }

    const title = document.createElement("h3");
    title.className = "admin-category-title";
    title.textContent = category.label;
    productList.appendChild(title);

    const grid = document.createElement("div");
    grid.className = "admin-category-grid";

    categoryProducts.forEach(function (item) {
      grid.appendChild(createProductCard(item.product, item.index));
    });

    productList.appendChild(grid);
  });
}

renderProducts();

productForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("product-name").value;
  const description = document.getElementById("product-description").value;
  const price = Number(document.getElementById("product-price").value);

  const selectedCategories = [];
  document
    .querySelectorAll(".product-category-check")
    .forEach(function (checkbox) {
      if (checkbox.checked) {
        selectedCategories.push(checkbox.value);
      }
    });

  if (selectedCategories.length === 0) {
    alert("Marca pelo menos uma categoria pro produto.");
    return;
  }

  if (editingIndex === null) {
    products.push({
      name: name,
      categories: selectedCategories,
      description: description,
      price: price,
      image: selectedImage || "images/coxinha.jpg",
    });
  } else {
    products[editingIndex].name = name;
    products[editingIndex].categories = selectedCategories;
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
