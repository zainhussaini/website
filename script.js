// ---- Uniform Grayscale Before/After Toggle ----
(function initGrayscaleToggle() {
  const toggleBtn = document.getElementById('toggle-gray');
  const label = document.getElementById('gray-label');
  const container = document.getElementById('gray-container');
  if (!toggleBtn || !label || !container) return;

  let showingGray = false;
  toggleBtn.addEventListener('click', () => {
    showingGray = !showingGray;
    container.classList.toggle('is-gray', showingGray);
    if (showingGray) {
      label.textContent = 'Grayscale view (OpenCV)';
      toggleBtn.textContent = 'Show RGB color';
    } else {
      label.textContent = 'RGB view';
      toggleBtn.textContent = 'Convert to grayscale';
    }
  });
})();

// ---- Solar System Wallpaper Lightbox ----
(function initLightbox() {
  const openBtn = document.getElementById('open-solar-lightbox');
  const lightbox = document.getElementById('lightbox');
  const closeBtn = document.getElementById('close-lightbox');
  const backdrop = document.getElementById('lightbox-backdrop');
  if (!openBtn || !lightbox || !closeBtn || !backdrop) return;

  const open = () => {
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) close();
  });
})();
