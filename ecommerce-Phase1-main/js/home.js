// Home Page Logic with GSAP Animation Triggers

// Map category to aesthetic FontAwesome icons
const CATEGORY_ICONS = {
  beauty: "fa-solid fa-wand-magic-sparkles",
  fragrances: "fa-solid fa-spray-can-sparkles",
  furniture: "fa-solid fa-couch",
  groceries: "fa-solid fa-basket-shopping",
  "home-decoration": "fa-solid fa-house-chimney-window",
  "kitchen-accessories": "fa-solid fa-utensils",
  laptops: "fa-solid fa-laptop",
  "mens-shirts": "fa-solid fa-shirt",
  "mens-shoes": "fa-solid fa-shoe-prints",
  "mens-watches": "fa-solid fa-clock",
  "mobile-accessories": "fa-solid fa-headphones",
  motorcycle: "fa-solid fa-motorcycle",
  "skin-care": "fa-solid fa-pump-soap",
  smartphones: "fa-solid fa-mobile-screen-button",
  "sports-accessories": "fa-solid fa-football",
  sunglasses: "fa-solid fa-glasses",
  tablets: "fa-solid fa-tablet-screen-button",
  tops: "fa-solid fa-vest",
  vehicle: "fa-solid fa-car",
  "womens-bags": "fa-solid fa-bag-shopping",
  "womens-dresses": "fa-solid fa-person-dress",
  "womens-jewellery": "fa-solid fa-gem",
  "womens-shoes": "fa-solid fa-high-heel",
  "womens-watches": "fa-solid fa-stopwatch"
};

async function renderFeaturedProducts() {
  const container = document.getElementById("featured-products");
  if (!container) return;

  container.innerHTML = Array(4).fill(0).map(() => `
    <div class="skeleton-card">
      <div class="skeleton-anim skeleton-img"></div>
      <div class="skeleton-anim skeleton-line"></div>
      <div class="skeleton-anim skeleton-title"></div>
      <div class="skeleton-anim skeleton-btn"></div>
    </div>
  `).join("");

  try {
    const productsH = await fetchProducts({ limit: 12 });
    const featured = productsH.slice(0, 8);

    container.innerHTML = featured.map(product => {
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

    // Trigger GSAP entrance animation
    if (typeof animateProductCards === "function") {
      animateProductCards("#featured-products");
    }

    // Attach card event listeners
    attachProductCardEvents(featured, container);

  } catch (err) {
    console.error("Featured error:", err);
    container.innerHTML = `<p class="loading-message">Unable to load featured products.</p>`;
  }
}

async function renderCategories() {
  const container = document.getElementById("categories-grid");
  if (!container) return;

  try {
    const categories = await fetchCategories();
    const displayCats = categories.slice(0, 10);

    container.innerHTML = displayCats.map(category => {
      const iconClass = CATEGORY_ICONS[category] || "fa-solid fa-tag";

      return `
        <a href="products.html?category=${encodeURIComponent(category)}" class="category-card">
          <div class="category-icon-box">
            <i class="${iconClass}"></i>
          </div>
          <span class="category-title">${category.replace(/-/g, ' ')}</span>
          <span class="category-count">Explore &rarr;</span>
        </a>
      `;
    }).join("");

    if (typeof animateCategoryCards === "function") {
      animateCategoryCards();
    }

  } catch (err) {
    console.error("Category error:", err);
    container.innerHTML = `<p class="loading-message">Unable to load categories.</p>`;
  }
}

function attachProductCardEvents(products, container) {
  container.addEventListener("click", (e) => {
    // Quick Add to Cart
    const addBtn = e.target.closest(".card-add-btn");
    if (addBtn) {
      e.preventDefault();
      e.stopPropagation();
      const id = Number(addBtn.dataset.id);
      const product = products.find(p => p.id === id);
      if (product && typeof addToCart === "function") {
        addToCart(product, 1);
        if (window.gsap) {
          gsap.fromTo(addBtn, { scale: 0.8 }, { scale: 1.2, duration: 0.2, yoyo: true, repeat: 1 });
        }
      }
      return;
    }

    // Quick Wishlist Toggle
    const wishBtn = e.target.closest(".card-wishlist-btn");
    if (wishBtn) {
      e.preventDefault();
      e.stopPropagation();
      const id = Number(wishBtn.dataset.id);
      const product = products.find(p => p.id === id);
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

document.addEventListener("DOMContentLoaded", () => {
  renderFeaturedProducts();
  renderCategories();
});
