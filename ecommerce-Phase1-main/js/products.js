// Products Catalog Logic with Search, Filters, Sorting & GSAP

let allProducts = [];
let currentCategory = "all";
let currentSearch = "";
let currentSort = "default";

const productsGrid = document.getElementById("products-grid");
const productCountText = document.getElementById("productCountText");
const searchInput = document.getElementById("searchInput");
const searchClearBtn = document.getElementById("searchClearBtn");
const sortSelect = document.getElementById("sortSelect");
const categoryChips = document.getElementById("categoryChips");

// Render Skeleton Cards while loading
function showSkeletons() {
  if (!productsGrid) return;
  productsGrid.innerHTML = Array(8).fill(0).map(() => `
    <div class="skeleton-card">
      <div class="skeleton-anim skeleton-img"></div>
      <div class="skeleton-anim skeleton-line"></div>
      <div class="skeleton-anim skeleton-title"></div>
      <div class="skeleton-anim skeleton-btn"></div>
    </div>
  `).join("");
}

// Render Products into the grid
function renderProducts(products) {
  if (!productsGrid) return;

  if (products.length === 0) {
    productsGrid.innerHTML = `
      <div class="empty-cart" style="grid-column: 1 / -1;">
        <div class="empty-state-icon"><i class="fa-solid fa-magnifying-glass"></i></div>
        <h3>No matching products found</h3>
        <p>We couldn't find anything matching "${currentSearch}". Try another keyword or reset filters.</p>
        <button class="btn btn-primary" onclick="resetFilters()">Reset All Filters</button>
      </div>
    `;
    if (productCountText) {
      productCountText.textContent = "Found 0 products";
    }
    return;
  }

  if (productCountText) {
    productCountText.innerHTML = `Showing <strong>${products.length}</strong> items in <em>${currentCategory === 'all' ? 'All Departments' : currentCategory.replace(/-/g, ' ')}</em>`;
  }

  productsGrid.innerHTML = products.map(product => {
    const discount = product.discountPercentage ? Math.round(product.discountPercentage) : 10;
    const originalPrice = (product.price / (1 - discount / 100)).toFixed(2);
    const isWish = typeof isInWishlist === "function" ? isInWishlist(product.id) : false;

    return `
      <div class="product-card">
        <div class="card-badges">
          <span class="discount-pill">-${discount}%</span>
          <span class="category-pill">${product.category}</span>
        </div>

        <button class="card-wishlist-btn ${isWish ? 'active' : ''}" 
                data-id="${product.id}" 
                aria-label="Save to Wishlist" 
                title="${isWish ? 'Remove from Wishlist' : 'Add to Wishlist'}">
          <i class="${isWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
        </button>

        <a href="product.html?id=${product.id}" class="card-img-wrapper">
          <img src="${product.thumbnail}" alt="${product.title}" loading="lazy">
        </a>

        <div class="card-body">
          <div class="card-meta">
            <span class="card-category">${product.category}</span>
            ${typeof getStarRatingHTML === "function" ? getStarRatingHTML(product.rating) : `⭐ ${product.rating}`}
          </div>

          <a href="product.html?id=${product.id}">
            <h3>${product.title}</h3>
          </a>

          <div class="card-bottom-row">
            <div class="price-wrap">
              <span class="price">$${product.price}</span>
              <span class="old-price">$${originalPrice}</span>
            </div>
            <button class="card-add-btn" data-id="${product.id}" aria-label="Add to Cart" title="Add to Cart">
              <i class="fa-solid fa-cart-plus"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // Animate cards on render
  if (typeof animateProductCards === "function") {
    animateProductCards("#products-grid");
  }
}

// Filter and Sort master list
function applyFilterAndSort() {
  let filtered = [...allProducts];

  // 1. Search Query
  if (currentSearch.trim() !== "") {
    const q = currentSearch.toLowerCase();
    filtered = filtered.filter(p => 
      p.title.toLowerCase().includes(q) || 
      (p.description && p.description.toLowerCase().includes(q)) ||
      (p.brand && p.brand.toLowerCase().includes(q)) ||
      (p.category && p.category.toLowerCase().includes(q))
    );
  }

  // 2. Sort Order
  switch (currentSort) {
    case "price-asc":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case "name-asc":
      filtered.sort((a, b) => a.title.localeCompare(b.title));
      break;
    default:
      // Default: preserve API order
      break;
  }

  renderProducts(filtered);
}

// Reset filters
function resetFilters() {
  currentSearch = "";
  if (searchInput) searchInput.value = "";
  if (searchClearBtn) searchClearBtn.style.display = "none";
  currentSort = "default";
  if (sortSelect) sortSelect.value = "default";
  setCategory("all");
}

// Change Category
async function setCategory(categoryName) {
  currentCategory = categoryName;
  currentSearch = "";
  if (searchInput) searchInput.value = "";
  if (searchClearBtn) searchClearBtn.style.display = "none";

  // Update active chip UI
  const chips = document.querySelectorAll(".category-chip");
  chips.forEach(chip => {
    chip.classList.toggle("active", chip.dataset.category === categoryName);
  });

  showSkeletons();

  if (categoryName === "all") {
    allProducts = await fetchProducts({ limit: 100 });
  } else {
    allProducts = await fetchProducts({ category: categoryName, limit: 100 });
  }

  applyFilterAndSort();
}

// Populate Category Filter Chips
async function loadCategoryChips(initialCat) {
  if (!categoryChips) return;
  try {
    const categories = await fetchCategories();
    const chipsHTML = categories.map(cat => `
      <button class="category-chip ${cat === initialCat ? 'active' : ''}" data-category="${cat}">
        ${cat.replace(/-/g, ' ')}
      </button>
    `).join("");

    categoryChips.innerHTML = `
      <button class="category-chip ${initialCat === 'all' ? 'active' : ''}" data-category="all">
        All Departments
      </button>
      ${chipsHTML}
    `;

    // Chip click delegation
    categoryChips.addEventListener("click", (e) => {
      const chip = e.target.closest(".category-chip");
      if (chip) {
        const cat = chip.dataset.category;
        setCategory(cat);
      }
    });

  } catch (e) {
    console.error("Error loading categories:", e);
  }
}

// Attach Event Listeners
function setupControls() {
  // Search with debounce
  if (searchInput) {
    let debounceTimer;
    searchInput.addEventListener("input", (e) => {
      clearTimeout(debounceTimer);
      const val = e.target.value.trim();
      if (searchClearBtn) {
        searchClearBtn.style.display = val ? "block" : "none";
      }
      debounceTimer = setTimeout(() => {
        currentSearch = val;
        applyFilterAndSort();
      }, 250);
    });
  }

  if (searchClearBtn) {
    searchClearBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchClearBtn.style.display = "none";
      currentSearch = "";
      applyFilterAndSort();
    });
  }

  // Sort dropdown
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      currentSort = e.target.value;
      applyFilterAndSort();
    });
  }

  // Grid delegations for Add to Cart & Wishlist
  if (productsGrid) {
    productsGrid.addEventListener("click", (e) => {
      const addBtn = e.target.closest(".card-add-btn");
      if (addBtn) {
        e.preventDefault();
        e.stopPropagation();
        const id = Number(addBtn.dataset.id);
        const product = allProducts.find(p => p.id === id);
        if (product && typeof addToCart === "function") {
          addToCart(product, 1);
          if (window.gsap) {
            gsap.fromTo(addBtn, { scale: 0.8 }, { scale: 1.25, duration: 0.2, yoyo: true, repeat: 1 });
          }
        }
        return;
      }

      const wishBtn = e.target.closest(".card-wishlist-btn");
      if (wishBtn) {
        e.preventDefault();
        e.stopPropagation();
        const id = Number(wishBtn.dataset.id);
        const product = allProducts.find(p => p.id === id);
        if (product && typeof toggleWishlist === "function") {
          const isNowSaved = toggleWishlist(product);
          wishBtn.classList.toggle("active", isNowSaved);
          const icon = wishBtn.querySelector("i");
          if (icon) {
            icon.className = isNowSaved ? "fa-solid fa-heart" : "fa-regular fa-heart";
          }
          if (window.gsap) {
            gsap.fromTo(wishBtn, { scale: 0.7 }, { scale: 1.3, duration: 0.25, yoyo: true, repeat: 1, ease: "back.out(2)" });
          }
        }
      }
    });
  }
}

// Initialization
document.addEventListener("DOMContentLoaded", async () => {
  setupControls();
  showSkeletons();

  // Read URL query parameter
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get("category") || "all";
  currentCategory = initialCategory;

  await loadCategoryChips(initialCategory);

  if (initialCategory === "all") {
    allProducts = await fetchProducts({ limit: 100 });
  } else {
    allProducts = await fetchProducts({ category: initialCategory, limit: 100 });
  }

  applyFilterAndSort();
});