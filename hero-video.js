(() => {
  const card = document.getElementById('hero-art-video');
  const player = document.getElementById('hero-video-background');
  const screen = card?.querySelector('.hero-video-screen');
  if (!card || !player || !screen) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let mostlyVisible = false;

  function coverScreen() {
    const { width, height } = screen.getBoundingClientRect();
    if (!width || !height) return;
    player.style.width = `${Math.ceil(Math.max(width, height * 16 / 9))}px`;
    player.style.height = `${Math.ceil(Math.max(height, width * 9 / 16))}px`;
  }

  coverScreen();
  new ResizeObserver(coverScreen).observe(screen);

  function syncPlayback() {
    if (mostlyVisible && !document.hidden && !reducedMotion.matches) {
      if (!player.getAttribute('src')) {
        player.src = player.dataset.src;
        card.classList.add('video-active');
      }
    } else if (player.getAttribute('src')) {
      player.removeAttribute('src');
      card.classList.remove('video-active');
    }
  }

  const observer = new IntersectionObserver(([entry]) => {
    mostlyVisible = entry.intersectionRatio >= 0.5;
    syncPlayback();
  }, { threshold: [0, 0.5, 1] });

  observer.observe(card);
  document.addEventListener('visibilitychange', syncPlayback);
  reducedMotion.addEventListener('change', syncPlayback);
})();
