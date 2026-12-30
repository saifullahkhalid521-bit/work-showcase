// Shopping Cart Page Renderer & Calculator

let discountPercent = Number(sessionStorage.getItem("discountPercent") || 0);

function renderCart() {
  const cart = getCart();
  const container = document.getElementById("cart-container");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <div class="empty-state-icon"><i class="fa-solid fa-bag-shopping"></i></div>
        <h3>Your Shopping Bag is Empty</h3>
        <p>Looks like you haven't added any products to your bag yet. Explore our curated collections to find something you love!</p>
        <a href="products.html" class="btn btn-primary btn-lg">
          <i class="fa-solid fa-compass"></i> Discover Products
        </a>
      </div>
    `;
    return;
  }

  // Calculate pricing numbers
  const subtotal = cart.reduce((sum, item) => sum + (Number(item.price) * Number(item.quantity)), 0);
  const freeShippingThreshold = 50.0;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const shippingFee = isFreeShipping ? 0.0 : 4.99;
  const shippingProgress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
  const remainingForFree = (freeShippingThreshold - subtotal).toFixed(2);

  const discountAmount = (subtotal * (discountPercent / 100));
  const estimatedTax = (subtotal - discountAmount) * 0.05;
  const grandTotal = subtotal - discountAmount + shippingFee + estimatedTax;

  container.innerHTML = `
    <div class="cart-layout">
      <!-- Left Column: Items List -->
      <div class="cart-items-wrapper">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid var(--border-subtle);">
          <span style="font-size: 15px; font-weight: 700; color: var(--text-main);">${cart.length} Product${cart.length > 1 ? 's' : ''} in Bag</span>
          <a href="products.html" style="font-size: 13px; font-weight: 600; color: var(--primary);">
            <i class="fa-solid fa-plus"></i> Add More Items
          </a>
        </div>

        <div class="cart-items-list">
          ${cart.map(item => {
            const itemTotal = (item.price * item.quantity).toFixed(2);
            return `
              <div class="cart-item" id="cart-item-${item.id}">
                <a href="product.html?id=${item.id}">
                  <img src="${item.thumbnail}" alt="${item.title}">
                </a>
                
                <div class="cart-item-info">
                  <a href="product.html?id=${item.id}">
                    <h3>${item.title}</h3>
                  </a>
                  <p class="price">$${item.price.toFixed(2)}</p>
                </div>

                <div class="cart-item-controls">
                  <div class="qty-control-box">
                    <button class="qty-btn" data-action="decrease" data-id="${item.id}" aria-label="Decrease quantity">−</button>
                    <span class="qty">${item.quantity}</span>
                    <button class="qty-btn" data-action="increase" data-id="${item.id}" aria-label="Increase quantity">+</button>
                  </div>
                  <span class="cart-item-subtotal">$${itemTotal}</span>
                  <button class="remove-btn" data-id="${item.id}" aria-label="Remove item" title="Remove">
                    <i class="fa-solid fa-trash-can"></i>
                  </button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Right Column: Sticky Order Summary -->
      <div class="order-summary-card">
        <h2>Order Summary</h2>

        <!-- Free Shipping Meter -->
        <div class="shipping-meter-box">
          <p class="shipping-meter-text">
            ${isFreeShipping 
              ? `<i class="fa-solid fa-circle-check" style="color: var(--success); margin-right: 6px;"></i> Congratulations! You unlocked <strong>FREE Shipping</strong>.`
              : `<i class="fa-solid fa-truck-fast" style="color: var(--primary); margin-right: 6px;"></i> Add <strong>$${remainingForFree}</strong> more to qualify for <strong>FREE Shipping</strong>.`}
          </p>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width: ${shippingProgress}%;"></div>
          </div>
        </div>

        <!-- Breakdown Rows -->
        <div class="summary-rows">
          <div class="summary-row">
            <span>Subtotal</span>
            <span style="font-weight: 700; color: var(--text-main);">$${subtotal.toFixed(2)}</span>
          </div>

          ${discountPercent > 0 ? `
            <div class="summary-row" style="color: var(--success);">
              <span>Promo Discount (${discountPercent}%)</span>
              <span style="font-weight: 700;">-$${discountAmount.toFixed(2)}</span>
            </div>
          ` : ''}

          <div class="summary-row">
            <span>Estimated Shipping</span>
            <span style="font-weight: 700; color: ${isFreeShipping ? 'var(--success)' : 'var(--text-main)'};">
              ${isFreeShipping ? 'FREE' : `$${shippingFee.toFixed(2)}`}
            </span>
          </div>

          <div class="summary-row">
            <span>Estimated Tax (5%)</span>
            <span style="font-weight: 700; color: var(--text-main);">$${estimatedTax.toFixed(2)}</span>
          </div>

          <div class="summary-row total-row">
            <span>Grand Total</span>
            <span>$${grandTotal.toFixed(2)}</span>
          </div>
        </div>

        <!-- Promo Code Section -->
        <div class="coupon-box">
          <input type="text" id="couponInput" placeholder="Promo code (try SAVE10)" value="${discountPercent > 0 ? 'SAVE10' : ''}">
          <button id="applyCouponBtn" class="btn btn-secondary btn-sm">
            ${discountPercent > 0 ? 'Applied' : 'Apply'}
          </button>
        </div>

        <a href="checkout.html" class="btn btn-primary cart-checkout-btn">
          Proceed to Checkout <i class="fa-solid fa-arrow-right"></i>
        </a>

        <div class="cart-security-badge">
          <i class="fa-solid fa-shield-halved"></i>
          <span>Guaranteed Safe & Secure Checkout</span>
        </div>
      </div>
    </div>
  `;
}

// Event Delegation on Cart Container
const cartContainer = document.getElementById("cart-container");

if (cartContainer) {
  cartContainer.addEventListener("click", (e) => {
    // Quantity or Remove
    const qtyBtn = e.target.closest(".qty-btn");
    const removeBtn = e.target.closest(".remove-btn");
    const couponBtn = e.target.closest("#applyCouponBtn");

    if (qtyBtn) {
      const id = Number(qtyBtn.dataset.id);
      const action = qtyBtn.dataset.action;
      if (action === "increase") {
        increaseQuantity(id);
      } else if (action === "decrease") {
        decreaseQuantity(id);
      }
      renderCart();
      return;
    }

    if (removeBtn) {
      const id = Number(removeBtn.dataset.id);
      const itemEl = document.getElementById(`cart-item-${id}`);
      if (itemEl && window.gsap) {
        gsap.to(itemEl, {
          opacity: 0,
          x: -40,
          duration: 0.3,
          ease: "power2.in",
          onComplete: () => {
            removeFromCart(id);
            renderCart();
          }
        });
      } else {
        removeFromCart(id);
        renderCart();
      }
      return;
    }

    if (couponBtn) {
      const couponInput = document.getElementById("couponInput");
      const val = couponInput ? couponInput.value.trim().toUpperCase() : "";
      if (val === "SAVE10") {
        discountPercent = 10;
        sessionStorage.setItem("discountPercent", "10");
        showToast("Coupon 'SAVE10' applied! 10% off your order.", "success");
        renderCart();
      } else if (val === "") {
        discountPercent = 0;
        sessionStorage.removeItem("discountPercent");
        renderCart();
      } else {
        showToast("Invalid promo code. Try 'SAVE10' for 10% off.", "error");
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", renderCart);