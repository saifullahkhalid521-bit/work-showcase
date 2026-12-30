// Shared utility functions for MyStore

// Update navbar badges for cart and wishlist
function updateNavBadges() {
  const cartBadge = document.getElementById("nav-cart-count");
  const wishlistBadge = document.getElementById("nav-wishlist-count");

  if (cartBadge) {
    try {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
      cartBadge.textContent = count;
      cartBadge.style.display = count > 0 ? "inline-flex" : "none";
      
      // Animate badge pulse if GSAP is available
      if (window.gsap && count > 0) {
        gsap.fromTo(cartBadge, { scale: 1.4 }, { scale: 1, duration: 0.35, ease: "back.out(2)" });
      }
    } catch (e) {
      console.error(e);
    }
  }

  if (wishlistBadge) {
    try {
      const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
      const count = wishlist.length;
      wishlistBadge.textContent = count;
      wishlistBadge.style.display = count > 0 ? "inline-flex" : "none";

      if (window.gsap && count > 0) {
        gsap.fromTo(wishlistBadge, { scale: 1.4 }, { scale: 1, duration: 0.35, ease: "back.out(2)" });
      }
    } catch (e) {
      console.error(e);
    }
  }
}

// Global toast notification system
function showToast(message, type = "success") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast-item toast-${type}`;
  
  const icon = type === "success" 
    ? '<i class="fa-solid fa-circle-check"></i>'
    : type === "error"
    ? '<i class="fa-solid fa-circle-xmark"></i>'
    : '<i class="fa-solid fa-circle-info"></i>';

  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <span class="toast-msg">${message}</span>
  `;

  container.appendChild(toast);

  if (window.gsap) {
    gsap.fromTo(toast, 
      { y: 30, opacity: 0, scale: 0.9 }, 
      { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.7)" }
    );
  }

  setTimeout(() => {
    if (window.gsap) {
      gsap.to(toast, {
        opacity: 0,
        x: 60,
        duration: 0.35,
        ease: "power2.in",
        onComplete: () => toast.remove()
      });
    } else {
      toast.remove();
    }
  }, 2800);
}

// Star rating generator helper
function getStarRatingHTML(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.4;
  let html = '<span class="star-rating">';
  
  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      html += '<i class="fa-solid fa-star star-filled"></i>';
    } else if (i === fullStars && hasHalfStar) {
      html += '<i class="fa-solid fa-star-half-stroke star-filled"></i>';
    } else {
      html += '<i class="fa-regular fa-star star-empty"></i>';
    }
  }
  html += ` <span class="rating-num">${Number(rating).toFixed(1)}</span></span>`;
  return html;
}

// Format currency
function formatCurrency(amount) {
  return `$${Number(amount).toFixed(2)}`;
}

// Listen to storage events so tabs stay in sync
window.addEventListener("storage", updateNavBadges);
