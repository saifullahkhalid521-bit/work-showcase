document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector("#property-list");
  const searchInput = document.querySelector("#property-search");
  const locationFilter = document.querySelector("#location-filter");
  const typeFilter = document.querySelector("#type-filter");
  const priceFilter = document.querySelector("#price-filter");
  const sortFilter = document.querySelector("#sort-filter");
  const count = document.querySelector("#results-count");
  const emptyState = document.querySelector("#empty-state");

  const formatPrice = amount => new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0
  }).format(amount);

  // Populate location options from the shared data (no manually duplicated city list).
  [...new Set(properties.map(property => property.city))].sort().forEach(city => {
    const option = document.createElement("option");
    option.value = city;
    option.textContent = city;
    locationFilter.append(option);
  });

  function getVisibleProperties() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedLocation = locationFilter.value;
    const selectedType = typeFilter.value;
    const maximumPrice = Number(priceFilter.value) || Infinity;

    let visible = properties.filter(property => {
      const matchesSearch = `${property.title} ${property.location} ${property.city}`.toLowerCase().includes(searchTerm);
      const matchesLocation = !selectedLocation || property.city === selectedLocation;
      const matchesType = !selectedType || property.type === selectedType;
      const matchesPrice = property.price <= maximumPrice;
      return matchesSearch && matchesLocation && matchesType && matchesPrice;
    });

    switch (sortFilter.value) {
      case "featured":
        visible.sort((a, b) => {
          const featuredA = a.status === "FEATURED" ? 1 : 0;
          const featuredB = b.status === "FEATURED" ? 1 : 0;
          return featuredB - featuredA || a.id - b.id;
        });
        break;
      case "price-asc": visible.sort((a, b) => a.price - b.price); break;
      case "price-desc": visible.sort((a, b) => b.price - a.price); break;
      case "name": visible.sort((a, b) => a.title.localeCompare(b.title)); break;
      default: visible.sort((a, b) => a.id - b.id);
    }
    return visible;
  }

  let renderTimer;
  let renderVersion = 0;

  function renderProperties() {
    const visibleProperties = getVisibleProperties();
    const version = ++renderVersion;
    const shouldAnimate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches && grid.children.length > 0;

    const paintResults = () => {
      if (version !== renderVersion) return;
      count.textContent = `Showing ${visibleProperties.length} of ${properties.length} properties`;
      emptyState.hidden = visibleProperties.length !== 0;
      grid.innerHTML = visibleProperties.map(property => `
      <article class="listing-card">
        <a class="listing-card-link" href="property-details.html?id=${property.id}" aria-label="View ${property.title}">
        <div class="listing-card-image">
          <img src="${property.image}" alt="${property.title}" loading="lazy" decoding="async">
          <span class="listing-card-tag">${property.status}</span>
        </div>
        <div class="listing-card-content">
          <div>
            <h3>${property.title}</h3>
            <span class="listing-card-location">${property.location}</span>
            <div class="listing-card-meta"><span>${property.beds} Beds</span><span>${property.baths} Baths</span><span>${property.area}</span></div>
          </div>
          <strong class="listing-card-price">${formatPrice(property.price)}</strong>
        </div>
        </a>
      </article>
      `).join("");
      grid.setAttribute("aria-busy", "false");
      grid.classList.remove("is-filtering");
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && visibleProperties.length) {
        grid.classList.add("is-filtered");
        window.setTimeout(() => grid.classList.remove("is-filtered"), 650);
      }
    };

    window.clearTimeout(renderTimer);
    if (shouldAnimate) {
      grid.setAttribute("aria-busy", "true");
      grid.classList.add("is-filtering");
      renderTimer = window.setTimeout(paintResults, 155);
    } else {
      paintResults();
    }
  }

  function resetFilters() {
    searchInput.value = "";
    locationFilter.value = "";
    typeFilter.value = "";
    priceFilter.value = "";
    sortFilter.value = "featured";
    renderProperties();
  }

  [searchInput, locationFilter, typeFilter, priceFilter, sortFilter].forEach(control => {
    control.addEventListener(control === searchInput ? "input" : "change", renderProperties);
  });
  document.querySelector("#clear-filters").addEventListener("click", resetFilters);
  document.querySelector("#empty-reset").addEventListener("click", resetFilters);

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

  // Motion: hero intro, scroll reveals and property grid entrance.
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".listing-hero .eyebrow", { y: 20, opacity: 0, duration: .7, delay: .15 });
    gsap.from(".listing-hero h1", { y: 55, opacity: 0, duration: 1, delay: .25, ease: "power3.out" });
    gsap.from(".listing-hero-inner>p:not(.eyebrow), .listing-hero-foot", { y: 20, opacity: 0, duration: .7, delay: .55, stagger: .1 });
    gsap.from(".listing-topline > *", {
      y: 30, opacity: 0, duration: .8, stagger: .15, ease: "power2.out",
      scrollTrigger: { trigger: ".listing-topline", start: "top 85%", once: true }
    });
    gsap.from(".filter-panel", {
      y: 25, opacity: 0, duration: .7,
      scrollTrigger: { trigger: ".filter-panel", start: "top 90%", once: true }
    });
    gsap.from(".listing-cta h2", {
      y: 35, opacity: 0, duration: .9,
      scrollTrigger: { trigger: ".listing-cta", start: "top 80%", once: true }
    });
  }
  renderProperties();
});
