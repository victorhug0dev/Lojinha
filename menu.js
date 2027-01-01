const savedCategoriesMenu = localStorage.getItem("lojinha-categories");

const menuCategories = savedCategoriesMenu
  ? JSON.parse(savedCategoriesMenu)
  : [
      { value: "inicio", label: "Inicio" },
      { value: "fritos", label: "Fritos" },
      { value: "assados", label: "Assados" },
      { value: "combos", label: "Combos" },
    ];

const nav = document.querySelector("nav");
nav.innerHTML = "";

const homeLink = document.createElement("a");
homeLink.href = "index.html";
homeLink.textContent = "Inicio";
if (window.location.pathname.endsWith("index.html")) {
  homeLink.className = "active";
}
nav.appendChild(homeLink);

const currentCategory = new URLSearchParams(window.location.search).get("c");

menuCategories
  .filter(function (category) {
    return category.value !== "inicio";
  })
  .forEach(function (category) {
    const link = document.createElement("a");
    link.href = "categoria.html?c=" + category.value;
    link.textContent = category.label;

    const isCurrentPage =
      window.location.pathname.endsWith(category.value + ".html") ||
      currentCategory === category.value;

    if (isCurrentPage) {
      link.className = "active";
    }

    nav.appendChild(link);
  });
