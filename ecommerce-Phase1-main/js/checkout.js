// Checkout Processing & Order Confirmation

function renderOrderSummary() {
  const cart = getCart();
  const container = document.getElementById("order-summary");
  const submitBtn = document.getElementById("submitOrderBtn");

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 30px 10px;">
        <i class="fa-solid fa-basket-shopping" style="font-size: 32px; color: var(--text-muted); margin-bottom: 12px; display: block;"></i>
        <p style="color: var(--text-secondary); margin-bottom: 16px;">Your cart is empty.</p>
        <a href="products.html" class="btn btn-primary btn-sm">Explore Catalog</a>
      </div>
    `;
    if (submitBtn) submitBtn.disabled = true;
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + (Number(item.price) * Number(item.quantity)), 0);
  const discountPercent = Number(sessionStorage.getItem("discountPercent") || 0);
  const discountAmount = subtotal * (discountPercent / 100);
  const isFreeShipping = subtotal >= 50.0;
  const shippingFee = isFreeShipping ? 0.0 : 4.99;
  const estimatedTax = (subtotal - discountAmount) * 0.05;
  const grandTotal = subtotal - discountAmount + shippingFee + estimatedTax;

  const itemsHTML = cart.map(item => `
    <div class="summary-item">
      <img src="${item.thumbnail}" alt="${item.title}">
      <div class="summary-item-info">
        <h4>${item.title}</h4>
        <span class="summary-item-qty">Qty: ${item.quantity} × $${item.price.toFixed(2)}</span>
      </div>
      <span class="summary-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
    </div>
  `).join("");

  container.innerHTML = `
    <div class="checkout-items-list">
      ${itemsHTML}
    </div>

    <div class="summary-rows" style="border-top: 1px solid var(--border-subtle); padding-top: 16px;">
      <div class="summary-row">
        <span>Items Subtotal</span>
        <span style="font-weight: 700; color: var(--text-main);">$${subtotal.toFixed(2)}</span>
      </div>

      ${discountPercent > 0 ? `
        <div class="summary-row" style="color: var(--success);">
          <span>Promo Discount (${discountPercent}%)</span>
          <span style="font-weight: 700;">-$${discountAmount.toFixed(2)}</span>
        </div>
      ` : ''}

      <div class="summary-row">
        <span>Express Delivery</span>
        <span style="font-weight: 700; color: ${isFreeShipping ? 'var(--success)' : 'var(--text-main)'};">
          ${isFreeShipping ? 'FREE' : `$${shippingFee.toFixed(2)}`}
        </span>
      </div>

      <div class="summary-row">
        <span>Estimated Sales Tax</span>
        <span style="font-weight: 700; color: var(--text-main);">$${estimatedTax.toFixed(2)}</span>
      </div>

      <div class="summary-row total-row">
        <span>Total Due</span>
        <span>$${grandTotal.toFixed(2)}</span>
      </div>
    </div>
  `;

  if (submitBtn) {
    submitBtn.innerHTML = `<i class="fa-solid fa-lock"></i> Authorize & Place Order ($${grandTotal.toFixed(2)})`;
    submitBtn.disabled = false;
  }
}

// Payment method switcher
function setupPaymentSelection() {
  const cards = document.querySelectorAll(".payment-card");
  const cardInputs = document.getElementById("cardInputsBox");

  cards.forEach(card => {
    card.addEventListener("click", () => {
      cards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");

      const method = card.dataset.method;
      if (cardInputs) {
        cardInputs.style.display = method === "card" ? "block" : "none";
      }
    });
  });
}

// Form Submission & Order Celebration
function setupCheckoutForm() {
  const checkoutForm = document.getElementById("checkout-form");
  const errorDiv = document.getElementById("form-error");
  const confirmation = document.getElementById("order-confirmation");
  const checkoutContainer = document.querySelector(".checkout-container");
  const stepsBar = document.querySelector(".checkout-steps-bar");

  if (!checkoutForm) return;

  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const cart = getCart();
    if (cart.length === 0) {
      if (errorDiv) {
        errorDiv.textContent = "Your cart is empty. Please add items to checkout.";
        errorDiv.style.display = "block";
      }
      return;
    }

    const formData = new FormData(checkoutForm);
    const data = Object.fromEntries(formData);

    const requiredFields = ["fullName", "email", "phone", "address", "city", "zip"];
    const allFilled = requiredFields.every(field => data[field] && data[field].trim() !== "");

    if (!allFilled) {
      if (errorDiv) {
        errorDiv.textContent = "Please fill in all required shipping and contact details.";
        errorDiv.style.display = "block";
      }
      return;
    }

    // Hide error
    if (errorDiv) errorDiv.style.display = "none";

    const orderNumber = "ORD-" + Math.floor(100000 + Math.random() * 900000);
    const deliveryDate = new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric"
    });

    if (confirmation) {
      confirmation.innerHTML = `
        <div class="confirmation-box">
          <div class="success-check-icon">
            <i class="fa-solid fa-check"></i>
          </div>
          <h2>Payment Successful & Order Placed! 🎉</h2>
          <p>Thank you for shopping with us, <strong>${data.fullName}</strong>!</p>
          <div class="order-badge-pill">Order Reference: ${orderNumber}</div>
          <p>A confirmation email with your digital invoice has been sent to <strong>${data.email}</strong>.</p>
          <p style="color: var(--text-main); font-weight: 600; margin-top: 14px;">
            <i class="fa-solid fa-truck" style="color: var(--primary); margin-right: 6px;"></i>
            Estimated Delivery: <strong>${deliveryDate}</strong> to ${data.city}, ${data.zip}
          </p>
          <div style="display: flex; gap: 14px; justify-content: center; margin-top: 30px;">
            <a href="products.html" class="btn btn-primary btn-lg">
              <i class="fa-solid fa-arrow-left"></i> Continue Shopping
            </a>
            <a href="index.html" class="btn btn-secondary btn-lg">
              <i class="fa-solid fa-house"></i> Return Home
            </a>
          </div>
        </div>
      `;

      if (checkoutContainer) checkoutContainer.style.display = "none";
      if (stepsBar) {
        const stepItems = stepsBar.querySelectorAll(".step-item");
        stepItems.forEach(s => s.classList.remove("active"));
        if (stepItems[2]) stepItems[2].classList.add("active");
      }

      confirmation.style.display = "block";

      // GSAP celebration animation
      if (window.gsap) {
        gsap.fromTo(confirmation.querySelector(".confirmation-box"),
          { scale: 0.85, opacity: 0, y: 30 },
          { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: "back.out(1.7)" }
        );
      }

      // Clear Cart
      localStorage.removeItem("cart");
      sessionStorage.removeItem("discountPercent");
      if (typeof updateNavBadges === "function") {
        updateNavBadges();
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderOrderSummary();
  setupPaymentSelection();
  setupCheckoutForm();
});
