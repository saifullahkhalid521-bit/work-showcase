// Single Product Detail Page Logic with Gallery, Specs, Reviews & Related Items

const productId = new URLSearchParams(window.location.search).get("id");
const productDetailContainer = document.getElementById("product-detail");
const breadcrumbCurrent = document.getElementById("breadcrumbCurrent");
const reviewsSection = document.getElementById("reviews-section");
const reviewsGrid = document.getElementById("reviews-grid");
const relatedSection = document.getElementById("related-section");
const relatedGrid = document.getElementById("related-products-grid");

let currentQty = 1;

async function renderProduct() {
  if (!productDetailContainer) return;

  if (!productId) {
    productDetailContainer.innerHTML = `
      <div class="empty-cart" style="grid-column: 1 / -1;">
        <div class="empty-state-icon"><i class="fa-solid fa-triangle-exclamation"></i></div>
        <h3>No Product Selected</h3>
        <p>Please browse our catalog and select a product to view its details.</p>
        <a href="products.html" class="btn btn-primary">Browse Catalog</a>
      </div>
    `;
    return;
  }

  const singleProduct = await fetchSingleProduct(productId);
  if (!singleProduct) return;

  // Update Page Title & Breadcrumb
  document.title = `${singleProduct.title} | MyStore`;
  if (breadcrumbCurrent) {
    breadcrumbCurrent.textContent = singleProduct.title;
  }

  const discount = singleProduct.discountPercentage ? Math.round(singleProduct.discountPercentage) : 10;
  const originalPrice = (singleProduct.price / (1 - discount / 100)).toFixed(2);
  const saveAmount = (originalPrice - singleProduct.price).toFixed(2);
  const isWish = typeof isInWishlist === "function" ? isInWishlist(singleProduct.id) : false;

  const images = (singleProduct.images && singleProduct.images.length > 0) 
    ? singleProduct.images 
    : [singleProduct.thumbnail];

  // Gallery Thumbnails HTML
  const thumbsHTML = images.length > 1 ? `
    <div class="gallery-thumbs-row">
      ${images.map((img, idx) => `
        <div class="gallery-thumb ${idx === 0 ? 'active' : ''}" data-src="${img}">
          <img src="${img}" alt="${singleProduct.title} preview ${idx + 1}">
        </div>
      `).join("")}
    </div>
  ` : "";

  // Dimensions formatted
  const dims = singleProduct.dimensions 
    ? `${singleProduct.dimensions.width} × ${singleProduct.dimensions.height} × ${singleProduct.dimensions.depth} cm` 
    : "Standard";

  productDetailContainer.innerHTML = `
    <!-- Gallery -->
    <div class="product-gallery">
      <div class="gallery-main-img-box">
        <img id="mainGalleryImg" src="${images[0]}" alt="${singleProduct.title}">
      </div>
      ${thumbsHTML}
    </div>

    <!-- Info & Purchasing -->
    <div class="product-info">
      <div class="product-badges-top">
        <span class="category-pill" style="font-size: 13px; padding: 6px 12px;">${singleProduct.category}</span>
        <span class="stock-tag">
          <span class="stock-dot"></span>
          ${singleProduct.availabilityStatus || 'In Stock'}
        </span>
      </div>

      <h1>${singleProduct.title}</h1>

      <div class="rating-row-detail">
        ${typeof getStarRatingHTML === "function" ? getStarRatingHTML(singleProduct.rating) : `⭐ ${singleProduct.rating}`}
        <span class="rating-count-text">(${singleProduct.reviews ? singleProduct.reviews.length : 3} Customer Reviews)</span>
      </div>

      <div class="product-price-section">
        <span class="price">$${singleProduct.price}</span>
        <span class="detail-old-price">$${originalPrice}</span>
        <span class="save-badge">Save $${saveAmount} (-${discount}%)</span>
      </div>

      <p class="product-description-text">${singleProduct.description}</p>

      <!-- Specifications Grid -->
      <div class="product-specs-grid">
        <div class="spec-item">
          <span class="spec-label">Brand</span>
          <span class="spec-val">${singleProduct.brand || 'Curated'}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">SKU</span>
          <span class="spec-val">${singleProduct.sku || 'N/A'}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Shipping</span>
          <span class="spec-val">${singleProduct.shippingInformation || 'Standard 3-5 days'}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Warranty</span>
          <span class="spec-val">${singleProduct.warrantyInformation || '1-Year Limited'}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Return Policy</span>
          <span class="spec-val">${singleProduct.returnPolicy || '30-Day Money Back'}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Dimensions</span>
          <span class="spec-val">${dims}</span>
        </div>
      </div>

      <!-- Action Stepper & Buttons -->
      <div class="product-actions-wrap">
        <div class="quantity-stepper">
          <button class="qty-step-btn" id="qtyMinusBtn" aria-label="Decrease quantity">−</button>
          <input type="text" id="qtyInput" class="qty-input" value="1" readonly>
          <button class="qty-step-btn" id="qtyPlusBtn" aria-label="Increase quantity">+</button>
        </div>

        <div class="product-actions">
          <button id="add-to-cart-btn" class="btn btn-primary btn-lg">
            <i class="fa-solid fa-cart-plus"></i> Add to Cart
          </button>
          <button id="add-to-wishlist-btn" class="btn btn-secondary btn-lg ${isWish ? 'active' : ''}">
            <i class="${isWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
        </div>
      </div>

      <!-- Detail Trust Badges -->
      <div class="detail-trust-list">
        <div class="trust-item">
          <i class="fa-solid fa-truck-fast"></i>
          <span>Free shipping over $50</span>
        </div>
        <div class="trust-item">
          <i class="fa-solid fa-shield-check"></i>
          <span>Authentic guaranteed</span>
        </div>
        <div class="trust-item">
          <i class="fa-solid fa-arrow-rotate-left"></i>
          <span>30-day money-back</span>
        </div>
      </div>
    </div>
  `;

  // Gallery interaction
  const mainImg = document.getElementById("mainGalleryImg");
  const thumbs = document.querySelectorAll(".gallery-thumb");
  thumbs.forEach(thumb => {
    thumb.addEventListener("click", () => {
      thumbs.forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");
      const targetSrc = thumb.dataset.src;
      if (mainImg) {
        if (window.gsap) {
          gsap.to(mainImg, { opacity: 0.4, scale: 0.96, duration: 0.15, onComplete: () => {
            mainImg.src = targetSrc;
            gsap.to(mainImg, { opacity: 1, scale: 1, duration: 0.25 });
          }});
        } else {
          mainImg.src = targetSrc;
        }
      }
    });
  });

  // Quantity Stepper interaction
  const qtyInput = document.getElementById("qtyInput");
  const qtyMinus = document.getElementById("qtyMinusBtn");
  const qtyPlus = document.getElementById("qtyPlusBtn");

  if (qtyMinus && qtyPlus && qtyInput) {
    qtyMinus.addEventListener("click", () => {
      if (currentQty > 1) {
        currentQty -= 1;
        qtyInput.value = currentQty;
      }
    });

    qtyPlus.addEventListener("click", () => {
      currentQty += 1;
      qtyInput.value = currentQty;
    });
  }

  // Cart & Wishlist Buttons
  const addToCartBtn = document.getElementById("add-to-cart-btn");
  const addToWishlistBtn = document.getElementById("add-to-wishlist-btn");

  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", () => {
      if (typeof addToCart === "function") {
        addToCart(singleProduct, currentQty);
        if (window.gsap) {
          gsap.fromTo(addToCartBtn, { scale: 0.95 }, { scale: 1.05, duration: 0.2, yoyo: true, repeat: 1 });
        }
      }
    });
  }

  if (addToWishlistBtn) {
    addToWishlistBtn.addEventListener("click", () => {
      if (typeof toggleWishlist === "function") {
        const isSaved = toggleWishlist(singleProduct);
        addToWishlistBtn.classList.toggle("active", isSaved);
        const icon = addToWishlistBtn.querySelector("i");
        if (icon) {
          icon.className = isSaved ? "fa-solid fa-heart" : "fa-regular fa-heart";
        }
        if (window.gsap) {
          gsap.fromTo(addToWishlistBtn, { scale: 0.8 }, { scale: 1.25, duration: 0.2, yoyo: true, repeat: 1, ease: "back.out(2)" });
        }
      }
    });
  }

  // Render Reviews
  if (singleProduct.reviews && singleProduct.reviews.length > 0 && reviewsSection && reviewsGrid) {
    reviewsSection.style.display = "block";
    reviewsGrid.innerHTML = singleProduct.reviews.map(rev => `
      <div class="review-card">
        <div class="reviewer-meta">
          <span class="reviewer-name">${rev.reviewerName}</span>
          <span class="review-date">${new Date(rev.date).toLocaleDateString()}</span>
        </div>
        ${typeof getStarRatingHTML === "function" ? getStarRatingHTML(rev.rating) : `⭐ ${rev.rating}`}
        <p class="review-comment">"${rev.comment}"</p>
      </div>
    `).join("");
  }

  // Render Related Products
  renderRelatedProducts(singleProduct);

  // GSAP Entrance
  if (window.gsap) {
    gsap.fromTo("#product-detail", 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    );
  }
}

async function renderRelatedProducts(currentProduct) {
  if (!relatedSection || !relatedGrid) return;

  try {
    const products = await fetchProducts({ category: currentProduct.category, limit: 5 });
    const related = products.filter(p => p.id !== currentProduct.id).slice(0, 4);

    if (related.length === 0) return;

    relatedSection.style.display = "block";
    relatedGrid.innerHTML = related.map(prod => {
      const discount = prod.discountPercentage ? Math.round(prod.discountPercentage) : 10;
      const isWish = typeof isInWishlist === "function" ? isInWishlist(prod.id) : false;

      return `
        <div class="product-card">
          <div class="card-badges">
            <span class="discount-pill">-${discount}%</span>
          </div>

          <button class="card-wishlist-btn ${isWish ? 'active' : ''}" data-id="${prod.id}" aria-label="Wishlist">
            <i class="${isWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>

          <a href="product.html?id=${prod.id}" class="card-img-wrapper">
            <img src="${prod.thumbnail}" alt="${prod.title}" loading="lazy">
          </a>

          <div class="card-body">
            <div class="card-meta">
              <span class="card-category">${prod.category}</span>
              ${typeof getStarRatingHTML === "function" ? getStarRatingHTML(prod.rating) : `⭐ ${prod.rating}`}
            </div>

            <a href="product.html?id=${prod.id}">
              <h3>${prod.title}</h3>
            </a>

            <div class="card-bottom-row">
              <div class="price-wrap">
                <span class="price">$${prod.price}</span>
              </div>
              <button class="card-add-btn" data-id="${prod.id}" aria-label="Add to Cart">
                <i class="fa-solid fa-cart-plus"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    if (typeof animateProductCards === "function") {
      animateProductCards("#related-products-grid");
    }

    // Attach click events for related items
    relatedGrid.addEventListener("click", (e) => {
      const addBtn = e.target.closest(".card-add-btn");
      if (addBtn) {
        e.preventDefault();
        e.stopPropagation();
        const id = Number(addBtn.dataset.id);
        const p = related.find(item => item.id === id);
        if (p && typeof addToCart === "function") {
          addToCart(p, 1);
        }
        return;
      }

      const wishBtn = e.target.closest(".card-wishlist-btn");
      if (wishBtn) {
        e.preventDefault();
        e.stopPropagation();
        const id = Number(wishBtn.dataset.id);
        const p = related.find(item => item.id === id);
        if (p && typeof toggleWishlist === "function") {
          const isSaved = toggleWishlist(p);
          wishBtn.classList.toggle("active", isSaved);
          const icon = wishBtn.querySelector("i");
          if (icon) icon.className = isSaved ? "fa-solid fa-heart" : "fa-regular fa-heart";
        }
      }
    });

  } catch (err) {
    console.error("Related products error:", err);
  }
}

document.addEventListener("DOMContentLoaded", renderProduct);