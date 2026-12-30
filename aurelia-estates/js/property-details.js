document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const propertyId = Number(params.get("id"));
  const property = properties.find(item => item.id === propertyId);
  const content = document.querySelector("#detail-content");

  if (!property) {
    content.innerHTML = `
      <section class="detail-not-found">
        <p class="eyebrow">AURELIA ESTATES</p>
        <h1>This home has<br><em>not been found.</em></h1>
        <p>The property link may be incomplete or the listing may no longer be available.</p>
        <a class="text-link" href="properties.html">Back to properties <span>↗</span></a>
      </section>`;
    document.title = "Property not found — Aurelia Estates";
    return;
  }

  document.title = `${property.title} — Aurelia Estates`;
  const pageDescription = document.querySelector('meta[name="description"]');
  if (pageDescription) pageDescription.content = `Explore ${property.title} in ${property.location}, including property details, photos and enquiry information.`;
  const socialTitle = document.querySelector('meta[property="og:title"]');
  if (socialTitle) socialTitle.content = document.title;
  const socialDescription = document.querySelector('meta[property="og:description"]');
  if (socialDescription && pageDescription) socialDescription.content = pageDescription.content;
  const formatPrice = amount => new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0
  }).format(amount);

  // Fill the page with the selected property record.
  document.querySelector("#detail-status").textContent = property.status;
  document.querySelector("#detail-title").textContent = property.title;
  document.querySelector("#detail-location").textContent = property.address || property.location;
  document.querySelector("#detail-price").textContent = formatPrice(property.price);
  document.querySelector("#detail-description").textContent = property.description;

  const specs = [
    ["0" + property.beds, "BEDROOMS"],
    ["0" + property.baths, "BATHROOMS"],
    [property.area, "TOTAL AREA"],
    [property.type.toUpperCase(), "PROPERTY TYPE"]
  ];
  document.querySelector("#spec-grid").innerHTML = specs.map(([value, label]) => `
    <div class="spec-item"><strong>${value}</strong><span>${label}</span></div>
  `).join("");

  document.querySelector("#amenities-list").innerHTML = property.amenities
    .map(item => `<li>${item}</li>`).join("");

  const facts = [
    ["Property type", property.type],
    ["Location", property.location],
    ["Year built", property.year || "Not specified"],
    ["Parking", property.parking || "Not specified"],
    ["Furnishing", property.furnishing || "Not specified"],
    ["Reference", `AE-${String(property.id).padStart(4, "0")}`]
  ];
  document.querySelector("#facts-list").innerHTML = facts.map(([label, value]) => `
    <div class="fact-row"><span>${label}</span><span>${value}</span></div>
  `).join("");

  // Build gallery thumbnails from this property's images.
  const images = property.images?.length ? property.images : [property.image];
  let activeImage = 0;
  const mainImage = document.querySelector("#main-image");
  const thumbnailContainer = document.querySelector("#gallery-thumbnails");
  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = document.querySelector("#lightbox-image");
  const lightboxCounter = document.querySelector("#lightbox-counter");

  function showImage(index) {
    activeImage = (index + images.length) % images.length;
    mainImage.src = images[activeImage];
    mainImage.alt = `${property.title} — photo ${activeImage + 1}`;
    lightboxImage.src = images[activeImage];
    lightboxCounter.textContent = `${String(activeImage + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
    [...thumbnailContainer.querySelectorAll("button")].forEach((button, i) => {
      button.classList.toggle("selected", i === activeImage);
    });
  }

  thumbnailContainer.innerHTML = images.slice(1, 3).map((src, index) => `
    <button type="button" aria-label="View photo ${index + 2}" data-image-index="${index + 1}">
      <img src="${src}" alt="${property.title} photo ${index + 2}">
    </button>
  `).join("");
  thumbnailContainer.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => showImage(Number(button.dataset.imageIndex)));
  });
  showImage(0);
  document.querySelector("#gallery-main").addEventListener("click", () => openLightbox());
  document.querySelector("#view-all-photos").addEventListener("click", () => openLightbox());

  function openLightbox() {
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    showImage(activeImage);
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  document.querySelector("#lightbox-close").addEventListener("click", closeLightbox);
  document.querySelector("#lightbox-prev").addEventListener("click", () => showImage(activeImage - 1));
  document.querySelector("#lightbox-next").addEventListener("click", () => showImage(activeImage + 1));
  lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showImage(activeImage - 1);
    if (event.key === "ArrowRight") showImage(activeImage + 1);
  });

  // Related properties: show up to two other listings.
  const related = properties.filter(item => item.id !== property.id).slice(0, 2);
  document.querySelector("#related-properties").innerHTML = related.map(item => `
    <a class="related-card" href="property-details.html?id=${item.id}">
      <div class="related-image"><img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async"></div>
      <h3>${item.title}</h3><p>${item.location} · ${formatPrice(item.price)}</p>
    </a>
  `).join("");

  // Frontend demo only: validates and confirms, but does not submit to a server.
  document.querySelector("#property-enquiry-form").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    document.querySelector("#detail-form-message").textContent =
      "Demo only: your details passed browser validation, but nothing was sent or stored. Connect a form service or backend to receive enquiries.";
    form.reset();
  });

  // Mobile navigation.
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

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".detail-heading > *", { y: 28, opacity: 0, duration: .8, stagger: .12, ease: "power2.out" });
    gsap.from(".gallery", { y: 35, opacity: 0, duration: .9, delay: .25, ease: "power2.out" });
    gsap.utils.toArray(".detail-overview, .spec-grid, .detail-amenities, .property-facts, .enquiry-card").forEach(element => {
      gsap.from(element, { y: 28, opacity: 0, duration: .8, ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true } });
    });
  }
});
