// Asynchronous navigation loader with resilient fallback

const NAVBAR_FALLBACK = `
<header class="navbar-wrapper">
  <nav class="navbar" id="mainNavbar">
    <div class="nav-logo">
      <a href="index.html">
        <span class="logo-badge"><i class="fa-solid fa-bag-shopping"></i></span>
        <span>My<span class="logo-badge-text">Store</span></span>
      </a>
    </div>

    <div class="nav-links-container" id="navLinksContainer">
      <ul class="nav-links" id="navUl">
        <li><a href="index.html"><i class="fa-solid fa-house" style="margin-right: 6px; font-size: 13px;"></i>Home</a></li>
        <li><a href="products.html"><i class="fa-solid fa-layer-group" style="margin-right: 6px; font-size: 13px;"></i>Products</a></li>
        <li><a href="wishlist.html"><i class="fa-solid fa-heart" style="margin-right: 6px; font-size: 13px;"></i>Wishlist</a></li>
        <li><a href="cart.html"><i class="fa-solid fa-cart-shopping" style="margin-right: 6px; font-size: 13px;"></i>Cart</a></li>
        <li><a href="about.html"><i class="fa-solid fa-circle-info" style="margin-right: 6px; font-size: 13px;"></i>About</a></li>
      </ul>
    </div>

    <div class="nav-actions">
      <a href="wishlist.html" class="nav-icon-btn" aria-label="Wishlist" title="Wishlist">
        <i class="fa-regular fa-heart"></i>
        <span id="nav-wishlist-count" class="badge-pill" style="display: none;">0</span>
      </a>

      <a href="cart.html" class="nav-icon-btn" aria-label="Cart" title="Cart">
        <i class="fa-solid fa-bag-shopping"></i>
        <span id="nav-cart-count" class="badge-pill cart-badge" style="display: none;">0</span>
      </a>

      <button class="nav-toggle" id="navToggle" aria-label="Toggle Navigation">
        <span class="hamburger"></span>
      </button>
    </div>
  </nav>
</header>
`;

const FOOTER_FALLBACK = `
<footer>
  <div class="footer-container">
    <div class="footer-grid">
      <div class="footer-col footer-brand">
        <h3>
          <span class="logo-badge" style="width: 32px; height: 32px; font-size: 14px;"><i class="fa-solid fa-bag-shopping"></i></span>
          <span>My<span class="logo-badge-text">Store</span></span>
        </h3>
        <p>Your premier destination for handpicked electronics, beauty, lifestyle, and home essentials. Built with modern web standards and fluid GSAP animations.</p>
        <div class="footer-social-links">
          <a href="#" class="social-btn" aria-label="Twitter"><i class="fa-brands fa-x-twitter"></i></a>
          <a href="#" class="social-btn" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
          <a href="#" class="social-btn" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#" class="social-btn" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Explore</h4>
        <ul class="footer-links">
          <li><a href="index.html">Home</a></li>
          <li><a href="products.html">All Products</a></li>
          <li><a href="products.html?category=beauty">Beauty & Cosmetics</a></li>
          <li><a href="products.html?category=fragrances">Fragrances</a></li>
          <li><a href="about.html">About MyStore</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Customer Care</h4>
        <ul class="footer-links">
          <li><a href="cart.html">View Shopping Cart</a></li>
          <li><a href="wishlist.html">Saved Wishlist</a></li>
          <li><a href="checkout.html">Secure Checkout</a></li>
          <li><a href="contact.html">Help & Contact</a></li>
          <li><a href="privacy.html">Privacy & Policy</a></li>
        </ul>
      </div>
      <div class="footer-col footer-newsletter">
        <h4>Stay in the Loop</h4>
        <p>Subscribe for exclusive product drops, member-only discounts, and weekly curations.</p>
        <form class="newsletter-form" onsubmit="event.preventDefault(); showToast('Thank you for subscribing!', 'success'); this.reset();">
          <input type="email" placeholder="Enter your email" required>
          <button type="submit" class="btn btn-primary btn-sm"><i class="fa-solid fa-paper-plane"></i></button>
        </form>
        <span style="font-size: 12px; color: #64748b;">No spam ever. Unsubscribe at any time.</span>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2026 MyStore Inc. All rights reserved. Designed with modern aesthetics.</p>
      <div class="payment-badges">
        <i class="fa-brands fa-cc-visa"></i>
        <i class="fa-brands fa-cc-mastercard"></i>
        <i class="fa-brands fa-cc-amex"></i>
        <i class="fa-brands fa-cc-apple-pay"></i>
        <i class="fa-brands fa-cc-paypal"></i>
      </div>
    </div>
  </div>
</footer>
`;

function setupNavInteractions() {
  const navToggle = document.getElementById("navToggle");
  const navLinksContainer = document.getElementById("navLinksContainer");

  if (navToggle && navLinksContainer) {
    navToggle.addEventListener("click", () => {
      navLinksContainer.classList.toggle("active");
      navToggle.classList.toggle("open");
    });
  }

  // Highlight current page
  let currentPage = window.location.pathname.split("/").pop();
  if (!currentPage || currentPage === "") {
    currentPage = "index.html";
  }

  const navLinks = document.querySelectorAll("#navUl a");
  navLinks.forEach((link) => {
    const linkHref = link.getAttribute("href");
    if (linkHref === currentPage) {
      link.classList.add("active");
    }
  });

  // Update badges
  if (typeof updateNavBadges === "function") {
    updateNavBadges();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const navPlaceholder = document.getElementById("navbar-placeholder");
  const footerPlaceholder = document.getElementById("footer-placeholder");

  // Load Navbar
  if (navPlaceholder) {
    fetch("navbar.html")
      .then(res => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.text();
      })
      .then(data => {
        navPlaceholder.innerHTML = data;
        setupNavInteractions();
      })
      .catch(() => {
        // Fallback for file:// or offline
        navPlaceholder.innerHTML = NAVBAR_FALLBACK;
        setupNavInteractions();
      });
  }

  // Load Footer
  if (footerPlaceholder) {
    fetch("footer.html")
      .then(res => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.text();
      })
      .then(data => {
        footerPlaceholder.innerHTML = data;
      })
      .catch(() => {
        footerPlaceholder.innerHTML = FOOTER_FALLBACK;
      });
  }
});