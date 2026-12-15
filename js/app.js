// app.js - Thendral Organics product catalog, search, and category filter

let allProducts = [];
let selectedCategory = "All";

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const filterButtonsContainer = document.getElementById("filter-buttons");
const resultCount = document.getElementById("result-count");
const statusEl = document.getElementById("status");

function formatINR(amount) {
  return amount.toLocaleString("en-IN", { style: "currency", currency: "INR" });
}

// AI-assisted (Gemini), checked by me.
async function loadProducts() {
  statusEl.textContent = "Loading products...";
  try {
    const response = await fetch("data/products.json");
    if (!response.ok) {
      throw new Error("HTTP error " + response.status);
    }
    allProducts = await response.json();
    statusEl.textContent = "";
    applyFilters();
  } catch (error) {
    statusEl.textContent = "Sorry, products could not be loaded. Please refresh.";
    resultCount.textContent = "Showing 0 of 0 products";
    productGrid.innerHTML = "";
  }
}

// AI-assisted (Gemini), checked by me.
function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = allProducts.filter((product) => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  resultCount.textContent = `Showing ${filtered.length} of ${allProducts.length} products`;
  renderProducts(filtered);
}

// AI-assisted (Gemini), checked by me.
function renderProducts(products) {
  productGrid.innerHTML = "";

  if (products.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "empty-grid-message";
    emptyMsg.textContent = "No products match your search.";
    productGrid.appendChild(emptyMsg);
    return;
  }

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const img = document.createElement("img");
    img.src = `https://placehold.co/300x200?text=${encodeURIComponent(product.id)}`;
    img.alt = product.name;
    img.width = 300;
    img.height = 200;

    const body = document.createElement("div");
    body.className = "card-body";

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category;

    const title = document.createElement("h3");
    title.className = "product-title";
    title.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = formatINR(product.price);

    body.appendChild(category);
    body.appendChild(title);
    body.appendChild(price);

    if (!product.inStock) {
      const stockLabel = document.createElement("span");
      stockLabel.className = "out-of-stock-badge";
      stockLabel.textContent = "Out of stock";
      body.appendChild(stockLabel);
    }

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-add";
    addBtn.textContent = "Add to cart";
    addBtn.disabled = !product.inStock;
    addBtn.addEventListener("click", () => {
      if (typeof addToCart === "function") {
        addToCart(product);
      }
    });

    body.appendChild(addBtn);
    card.appendChild(img);
    card.appendChild(body);
    productGrid.appendChild(card);
  });
}

filterButtonsContainer.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }

  selectedCategory = button.textContent.trim();

  const buttons = filterButtonsContainer.querySelectorAll("button");
  buttons.forEach((btn) => {
    const isSelected = btn === button;
    btn.classList.toggle("active", isSelected);
    btn.setAttribute("aria-pressed", String(isSelected));
  });

  applyFilters();
});

searchInput.addEventListener("input", applyFilters);

loadProducts();
