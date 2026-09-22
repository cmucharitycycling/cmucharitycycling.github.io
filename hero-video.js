(() => {
  const trigger = document.getElementById('hero-video-open');
  const dialog = document.getElementById('hero-video-dialog');
  const closeButton = document.getElementById('hero-video-close');
  const player = document.getElementById('hero-video-player');
  if (!trigger || !dialog || !closeButton || !player) return;

  const videoUrl = 'https://www.youtube-nocookie.com/embed/yvGUhCFThQE?autoplay=1&playsinline=1&rel=0';

  trigger.addEventListener('click', () => {
    dialog.showModal();
    document.documentElement.classList.add('hero-video-open');
    player.src = videoUrl;
    closeButton.focus();
  });

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    player.removeAttribute('src');
    document.documentElement.classList.remove('hero-video-open');
    trigger.focus({ preventScroll: true });
  });
})();
