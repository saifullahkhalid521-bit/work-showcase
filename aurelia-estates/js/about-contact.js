document.addEventListener("DOMContentLoaded", () => {
  // Shared responsive navigation used by the About and Contact pages.
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".desktop-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
    }));
  }

  // Contact form: client-side validation and confirmation only.
  const contactForm = document.querySelector("#contact-page-form");
  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();
      const message = document.querySelector("#contact-form-message");
      if (!contactForm.reportValidity()) {
        message.textContent = "Please complete the required fields with valid details.";
        message.classList.add("form-error");
        return;
      }
      message.classList.remove("form-error");
      message.textContent = "Demo only: your details passed browser validation, but nothing was sent or stored. Connect a form service or backend to receive enquiries.";
      contactForm.reset();
    });
  }

  // GSAP motion is progressive enhancement; content remains visible without the CDN.
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray(".reveal").forEach(element => {
      gsap.from(element, {
        y: 32, opacity: 0, duration: 0.85, ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true }
      });
    });
    if (document.querySelector(".inner-hero-image")) {
      gsap.from(".inner-hero-content > *", { y: 32, opacity: 0, duration: 0.9, stagger: 0.13, delay: 0.2, ease: "power3.out" });
      gsap.to(".inner-hero-image", { scale: 1, duration: 1.8, ease: "power2.out" });
    }
    if (document.querySelector(".contact-hero")) {
      gsap.from(".contact-hero-copy > *", { y: 28, opacity: 0, duration: 0.8, stagger: 0.12, delay: 0.15 });
    }
  }
});
