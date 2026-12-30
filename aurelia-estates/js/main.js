document.addEventListener("DOMContentLoaded", () => {
  const propertyContainer = document.querySelector("#featured-properties");

  // Format prices in Indian Rupees for display.
  const formatPrice = amount => new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0
  }).format(amount);

  // Render the featured properties from the data array.
  propertyContainer.innerHTML = properties.map((property, index) => `
    <article class="property-card">
      <a class="property-card-link" href="property-details.html?id=${property.id}" aria-label="View ${property.title}">
      <div class="property-image-wrap">
        <img class="property-image" src="${property.image}" alt="${property.title}" loading="lazy" decoding="async">
        <span class="property-tag">${property.status}</span>
      </div>
      <div class="property-info">
        <div>
          <h3>${property.title}</h3>
          <span class="property-location">${property.location}</span>
          <div class="property-meta"><span>${property.beds} Beds</span><span>${property.baths} Baths</span><span>${property.area}</span></div>
        </div>
        <strong class="property-price">${formatPrice(property.price)}</strong>
      </div>
      </a>
    </article>
  `).join("");

  // Mobile navigation
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".desktop-nav");
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));

  // Frontend-only form validation/demo. No data is sent to a server yet.
  document.querySelector("#enquiry-form").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const status = document.querySelector("#form-message");
    status.textContent = "Demo only: your details passed browser validation, but nothing was sent or stored. Connect a form service or backend to receive enquiries.";
    status.setAttribute("role", "status");
    form.reset();
  });

  // Advanced motion using GSAP + ScrollTrigger, with a graceful fallback.
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(".page-loader", { yPercent: -100, duration: 0.8, delay: 0.65, ease: "power3.inOut" });
    gsap.from(".hero-eyebrow", { y: 25, opacity: 0, duration: 0.8, delay: 0.85 });
    gsap.from(".hero h1", { y: 65, opacity: 0, duration: 1.1, delay: 0.95, ease: "power3.out" });
    gsap.from(".hero-copy, .circle-link", { y: 25, opacity: 0, duration: 0.8, delay: 1.25, stagger: 0.15 });
    gsap.to(".hero-image", { scale: 1, duration: 2, ease: "power2.out" });

    gsap.utils.toArray(".reveal").forEach(element => {
      gsap.from(element, {
        y: 35, opacity: 0, duration: 0.85, ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true }
      });
    });
    gsap.to(".statement-image", {
      yPercent: 12, ease: "none",
      scrollTrigger: { trigger: ".statement", start: "top bottom", end: "bottom top", scrub: true }
    });
    gsap.utils.toArray(".property-card").forEach((card, i) => {
      gsap.from(card, { y: 45, opacity: 0, duration: 0.9, delay: (i % 2) * 0.12,
        scrollTrigger: { trigger: card, start: "top 88%", once: true } });
    });
  } else {
    document.querySelector(".page-loader").remove();
  }

});
