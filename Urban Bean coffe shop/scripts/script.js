(() => {
  document.documentElement.classList.add('js-enabled');

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motionPreference.matches) {
    document.querySelectorAll('video[autoplay]').forEach((video) => {
      video.pause();
      video.removeAttribute('autoplay');
    });
  }

  const nav = document.querySelector('nav');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  const setMenuOpen = (isOpen) => {
    if (!hamburger || !navLinks) return;
    hamburger.classList.toggle('active', isOpen);
    navLinks.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  };

  if (nav) {
    const updateNav = () => nav.classList.toggle('scrolled', window.scrollY > 50);
    updateNav();
    window.addEventListener('scroll', updateNav, { passive: true });
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      setMenuOpen(hamburger.getAttribute('aria-expanded') !== 'true');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target)) setMenuOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && hamburger.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        hamburger.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 908) setMenuOpen(false);
    });
  }

  // Reveal About sections when they enter the viewport; keep content visible without JS.
  const aboutSections = document.querySelectorAll('.About');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    aboutSections.forEach((section) => observer.observe(section));
  } else {
    aboutSections.forEach((section) => section.classList.add('show'));
  }

  // Frontend-only contact form: validate locally and state clearly that nothing is sent.
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      const feedback = document.getElementById('contact-feedback');
      if (feedback) feedback.textContent = 'Thanks! Your demo message has been validated. No message was sent to a server.';
      contactForm.reset();
    });
  }

  // Frontend-only login demonstration; no credentials are transmitted or authenticated.
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!loginForm.checkValidity()) {
        loginForm.reportValidity();
        return;
      }
      const feedback = document.getElementById('login-feedback');
      if (feedback) feedback.textContent = 'This is a frontend demo. No account was authenticated.';
      loginForm.reset();
    });
  }
})();
