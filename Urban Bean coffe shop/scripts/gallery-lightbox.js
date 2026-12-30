(() => {
  const tiles = Array.from(document.querySelectorAll('[data-gallery-image]'));
  if (!tiles.length) return;

  const overlay = document.createElement('div');
  overlay.className = 'gallery-lightbox';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Gallery image viewer');
  overlay.hidden = true;
  overlay.innerHTML = `
    <button class="lightbox-close" type="button" aria-label="Close image viewer">&times;</button>
    <button class="lightbox-prev" type="button" aria-label="Previous image">&#8249;</button>
    <img class="lightbox-image" alt="Urban Bean cafe gallery photograph">
    <button class="lightbox-next" type="button" aria-label="Next image">&#8250;</button>`;
  document.body.appendChild(overlay);

  const image = overlay.querySelector('.lightbox-image');
  const closeButton = overlay.querySelector('.lightbox-close');
  let current = 0;
  let previousFocus = null;

  const imageUrlFor = (tile) => {
    const background = getComputedStyle(tile).backgroundImage;
    const match = background.match(/url\(["']?(.*?)["']?\)/);
    return match ? match[1] : '';
  };
  const show = (index) => {
    current = (index + tiles.length) % tiles.length;
    image.src = imageUrlFor(tiles[current]);
    image.alt = `Urban Bean cafe gallery photograph ${current + 1} of ${tiles.length}`;
  };
  const open = (index) => {
    previousFocus = document.activeElement;
    show(index);
    overlay.hidden = false;
    document.body.classList.add('lightbox-open');
    closeButton.focus();
  };
  const close = () => {
    overlay.hidden = true;
    document.body.classList.remove('lightbox-open');
    image.removeAttribute('src');
    if (previousFocus) previousFocus.focus();
  };

  tiles.forEach((tile, index) => tile.addEventListener('click', () => open(index)));
  closeButton.addEventListener('click', close);
  overlay.querySelector('.lightbox-prev').addEventListener('click', () => show(current - 1));
  overlay.querySelector('.lightbox-next').addEventListener('click', () => show(current + 1));
  overlay.addEventListener('click', (event) => { if (event.target === overlay) close(); });
  overlay.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const focusable = Array.from(overlay.querySelectorAll('button'));
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  document.addEventListener('keydown', (event) => {
    if (overlay.hidden) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
})();
