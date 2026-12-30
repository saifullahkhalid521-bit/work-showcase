/* Site-wide motion system — shared by every Aurelia Estates page. */
document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenis = null;

  if (!reduceMotion && window.Lenis) {
    lenis = new Lenis({
      duration: 1.12,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.05
    });

    if (window.gsap) {
      if (window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
        lenis.on("scroll", ScrollTrigger.update);
      }
      gsap.ticker.add(time => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = time => { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  // Keep all footer Back to Top links and top anchors on the same smooth behavior.
  document.querySelectorAll('a[href="#top"]').forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.2 });
      } else if (!reduceMotion) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        window.scrollTo(0, 0);
      }
    });
  });

  // Journal and article pages previously had fewer entrance/scroll reveals.
  if (!reduceMotion && window.gsap && window.ScrollTrigger) {
    const editorialElements = gsap.utils.toArray(
      ".journal-hero-inner > *, .journal-featured, .article-hero > *, .article-cover, .article-content p, .article-related"
    );
    editorialElements.forEach(element => {
      gsap.from(element, {
        y: 24,
        opacity: 0,
        duration: 0.72,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 90%", once: true }
      });
    });
  }
});
