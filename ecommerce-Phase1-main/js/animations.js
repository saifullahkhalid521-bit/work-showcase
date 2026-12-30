// GSAP & ScrollTrigger Animations for MyStore

document.addEventListener("DOMContentLoaded", () => {
  // Ensure GSAP and ScrollTrigger are loaded
  if (typeof gsap === "undefined") {
    console.warn("GSAP is not loaded.");
    return;
  }

  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  // 1. Sticky Navbar Scroll Effect
  const navbar = document.querySelector(".navbar") || document.querySelector("nav");
  if (navbar) {
    ScrollTrigger.create({
      start: "top -20",
      end: 99999,
      toggleClass: { className: "scrolled", targets: navbar },
      onUpdate: (self) => {
        if (self.direction === 1 && self.scroll() > 150) {
          navbar.classList.add("nav-hidden");
        } else {
          navbar.classList.remove("nav-hidden");
        }
      }
    });
  }

  // 2. Hero Section Entrance Animation (Index Page)
  const heroBadge = document.querySelector(".hero-badge");
  const heroTitle = document.querySelector(".hero h1");
  const heroText = document.querySelector(".hero p");
  const heroActions = document.querySelector(".hero-actions");
  const heroVisual = document.querySelector(".hero-visual-card");

  if (heroTitle) {
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

    if (heroBadge) {
      heroTl.fromTo(heroBadge, 
        { y: -20, opacity: 0, scale: 0.9 }, 
        { y: 0, opacity: 1, scale: 1, duration: 0.6 }
      );
    }

    heroTl.fromTo(heroTitle, 
      { y: 40, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8 }, 
      heroBadge ? "-=0.3" : 0
    );

    if (heroText) {
      heroTl.fromTo(heroText, 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.7 }, 
        "-=0.5"
      );
    }

    if (heroActions) {
      heroTl.fromTo(heroActions, 
        { y: 25, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.6 }, 
        "-=0.4"
      );
    }

    if (heroVisual) {
      heroTl.fromTo(heroVisual, 
        { scale: 0.92, opacity: 0, y: 30 }, 
        { scale: 1, opacity: 1, y: 0, duration: 0.9, ease: "back.out(1.4)" }, 
        "-=0.6"
      );

      // Continuous subtle levitation
      gsap.to(heroVisual, {
        y: -10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }
  }

  // Floating decorative tags
  const floatTags = document.querySelectorAll(".floating-tag");
  floatTags.forEach((tag, idx) => {
    gsap.to(tag, {
      y: (idx % 2 === 0 ? -12 : 10),
      duration: 2.5 + idx * 0.4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  });

  // 3. Perks / Trust Bar Staggered ScrollTrigger
  const perks = document.querySelectorAll(".perk-card");
  if (perks.length > 0) {
    gsap.fromTo(perks, 
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".perks-container",
          start: "top 85%",
          once: true
        }
      }
    );
  }

  // 4. Section Headers ScrollTrigger
  const sectionHeaders = document.querySelectorAll(".section-header");
  sectionHeaders.forEach((header) => {
    gsap.fromTo(header,
      { y: 35, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: header,
          start: "top 85%",
          once: true
        }
      }
    );
  });

  // 5. Promo Banner Scroll Reveal
  const promoBanner = document.querySelector(".promo-banner");
  if (promoBanner) {
    gsap.fromTo(promoBanner,
      { scale: 0.96, opacity: 0, y: 40 },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: promoBanner,
          start: "top 85%",
          once: true
        }
      }
    );
  }

  // 6. About Page Animated Stats Counter
  const statsCounters = document.querySelectorAll(".stat-number[data-target]");
  if (statsCounters.length > 0) {
    ScrollTrigger.create({
      trigger: ".stats-grid",
      start: "top 80%",
      once: true,
      onEnter: () => {
        statsCounters.forEach((counter) => {
          const target = parseFloat(counter.getAttribute("data-target"));
          const prefix = counter.getAttribute("data-prefix") || "";
          const suffix = counter.getAttribute("data-suffix") || "";
          const isDecimal = target % 1 !== 0;

          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 2,
            ease: "power2.out",
            onUpdate: () => {
              counter.textContent = prefix + (isDecimal ? obj.val.toFixed(1) : Math.round(obj.val)) + suffix;
            }
          });
        });
      }
    });
  }

  // 7. Generic Fade-In for Main Pages
  const pageHeading = document.querySelector("main h1:first-of-type, .page-header");
  if (pageHeading && !pageHeading.closest(".hero")) {
    gsap.fromTo(pageHeading,
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }
    );
  }
});

// Helper function to animate dynamic items when loaded via fetch
function animateProductCards(containerSelector = "#products-grid, #featured-products") {
  if (typeof gsap === "undefined") return;

  const cards = document.querySelectorAll(`${containerSelector} .product-card`);
  if (cards.length > 0) {
    gsap.fromTo(cards,
      { opacity: 0, y: 30, scale: 0.97 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform"
      }
    );
  }
}

// Helper to animate categories
function animateCategoryCards() {
  if (typeof gsap === "undefined") return;

  const cats = document.querySelectorAll("#categories-grid .category-card");
  if (cats.length > 0) {
    gsap.fromTo(cats,
      { opacity: 0, y: 20, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.45,
        stagger: 0.04,
        ease: "back.out(1.4)",
        clearProps: "transform"
      }
    );
  }
}

window.animateProductCards = animateProductCards;
window.animateCategoryCards = animateCategoryCards;
