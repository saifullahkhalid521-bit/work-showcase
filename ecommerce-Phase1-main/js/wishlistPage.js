// Wishlist Page Controller

const wishlistContainer = document.getElementById("wishlist-container");
const wishlistActionBar = document.getElementById("wishlistActionBar");
const wishlistCountText = document.getElementById("wishlistCountText");
const moveAllBtn = document.getElementById("moveAllBtn");

function renderWishlist() {
  if (!wishlistContainer) return;
  const list = getWishlist();

  if (list.length === 0) {
    if (wishlistActionBar) wishlistActionBar.style.display = "none";
    wishlistContainer.innerHTML = `
      <div class="empty-wishlist" style="grid-column: 1 / -1;">
        <div class="empty-state-icon" style="color: var(--accent); background: var(--accent-light);">
          <i class="fa-regular fa-heart"></i>
        </div>
        <h3>Your Wishlist is Empty</h3>
        <p>Explore our products and tap the heart icon on any card to save items you love for later.</p>
        <a href="products.html" class="btn btn-primary btn-lg">
          <i class="fa-solid fa-compass"></i> Discover Catalog
        </a>
      </div>
    `;
    return;
  }

  if (wishlistActionBar) {
    wishlistActionBar.style.display = "flex";
  }
  if (wishlistCountText) {
    wishlistCountText.textContent = `Showing ${list.length} saved product${list.length > 1 ? 's' : ''}`;
  }

  wishlistContainer.innerHTML = list.map(item => `
    <div class="wish-item-card" id="wish-item-${item.id}">
      <a href="product.html?id=${item.id}" class="wish-img-box">
        <img src="${item.thumbnail}" alt="${item.title}" loading="lazy">
      </a>

      <div class="wish-info">
        <span class="category-pill" style="margin-bottom: 8px; display: inline-block;">${item.category || 'Featured'}</span>
        <a href="product.html?id=${item.id}">
          <h3>${item.title}</h3>
        </a>
        <p class="price">$${Number(item.price).toFixed(2)}</p>

        <div class="wish-btns">
          <button class="btn btn-primary btn-sm wishlist-btn" data-action="move" data-id="${item.id}">
            <i class="fa-solid fa-cart-plus"></i> Move to Bag
          </button>
          <button class="btn btn-secondary btn-sm wishlist-btn" data-action="remove" data-id="${item.id}" title="Remove">
            <i class="fa-solid fa-trash-can" style="color: #ef4444;"></i>
          </button>
        </div>
      </div>
    </div>
  `).join("");

  if (window.gsap) {
    gsap.fromTo("#wishlist-container .wish-item-card",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.06, ease: "power2.out" }
    );
  }
}

// Event Listeners
if (wishlistContainer) {
  wishlistContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".wishlist-btn");
    if (!btn) return;

    const id = Number(btn.dataset.id);
    const action = btn.dataset.action;

    if (action === "remove") {
      const card = document.getElementById(`wish-item-${id}`);
      if (card && window.gsap) {
        gsap.to(card, {
          opacity: 0,
          scale: 0.9,
          duration: 0.25,
          onComplete: () => {
            removeFromWishlist(id);
            renderWishlist();
          }
        });
      } else {
        removeFromWishlist(id);
        renderWishlist();
      }
    } else if (action === "move") {
      const list = getWishlist();
      const item = list.find(i => i.id === id);
      if (item) {
        if (typeof addToCart === "function") {
          addToCart(item, 1);
        }
        removeFromWishlist(id, false);
        renderWishlist();
      }
    }
  });
}

// Bulk Move to Cart
if (moveAllBtn) {
  moveAllBtn.addEventListener("click", () => {
    const list = getWishlist();
    if (list.length === 0) return;

    list.forEach(item => {
      if (typeof addToCart === "function") {
        addToCart(item, 1, false);
      }
    });

    localStorage.removeItem("wishlist");
    if (typeof updateNavBadges === "function") {
      updateNavBadges();
    }
    if (typeof showToast === "function") {
      showToast(`Moved all ${list.length} items to your shopping bag!`, "success");
    }

    renderWishlist();
  });
}

document.addEventListener("DOMContentLoaded", renderWishlist);
