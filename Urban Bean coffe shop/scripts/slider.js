(() => {
  const slider = document.querySelector('.slider');
  const slides = slider && slider.querySelector('.slides');
  const cards = slides ? Array.from(slides.querySelectorAll('.review-card')) : [];
  const previous = document.getElementById('prev');
  const next = document.getElementById('next');
  if (!slider || !slides || cards.length < 2) return;

  let index = 0;
  let intervalId = null;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const update = () => {
    slides.style.transform = `translateX(-${index * 100}%)`;
  };
  const move = (direction) => {
    index = (index + direction + cards.length) % cards.length;
    update();
  };
  const stop = () => {
    if (intervalId) window.clearInterval(intervalId);
    intervalId = null;
  };
  const start = () => {
    if (reducedMotion || intervalId) return;
    intervalId = window.setInterval(() => move(1), 6000);
  };

  if (previous) previous.addEventListener('click', () => { move(-1); stop(); start(); });
  if (next) next.addEventListener('click', () => { move(1); stop(); start(); });
  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', start);
  slider.addEventListener('focusin', stop);
  slider.addEventListener('focusout', start);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  start();
})();
