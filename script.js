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

// ---- Live PyPI Downloads for salat ----
(function initPyPIDownloads() {
  const el = document.getElementById('salat-pypi-downloads');
  if (!el) return;

  const CACHE_KEY = 'salat_pypi_dm_v1';
  const TTL_MS = 15 * 60 * 1000;

  const render = (rawValue) => {
    if (!rawValue) return;
    const compact = String(rawValue).replace('/month', '/mo');
    el.textContent = `${compact} \u00b7 PyPI \u2197`;
  };

  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
    if (cached && Date.now() - cached.ts < TTL_MS) {
      render(cached.value);
      return;
    }
  } catch (_) {}

  fetch('https://img.shields.io/pypi/dm/salat.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data || !data.value) return;
      render(data.value);
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ value: data.value, ts: Date.now() }));
      } catch (_) {}
    })
    .catch(() => {});
})();
