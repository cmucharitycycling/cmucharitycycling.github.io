(() => {
  const canvas = document.querySelector('.nexus-field');
  if (!canvas) return;

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motionPreference.matches) return;

  const context = canvas.getContext('2d', { alpha: true });
  if (!context) return;

  const hero = canvas.parentElement;
  let width = 0;
  let height = 0;
  let dots = [];
  let frame = 0;
  let visible = true;

  function resize() {
    const bounds = hero.getBoundingClientRect();
    width = Math.max(1, bounds.width);
    height = Math.max(1, bounds.height);
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(scale, 0, 0, scale, 0, 0);
    const count = Math.min(35, Math.max(16, Math.round(width / 45)));
    dots = Array.from({ length: count }, (_, index) => ({
      x: ((index * 179 + 37) % 997) / 997 * width,
      y: ((index * 313 + 89) % 991) / 991 * height,
      phase: index * 1.7,
      radius: index % 5 === 0 ? 1.8 : 1.1,
    }));
  }

  function render(now) {
    if (!visible || motionPreference.matches) return;
    context.clearRect(0, 0, width, height);
    const time = now * 0.0002;
    const positions = dots.map((dot) => ({
      x: dot.x + Math.sin(time + dot.phase) * 11,
      y: dot.y + Math.cos(time * 0.8 + dot.phase) * 9,
      radius: dot.radius,
    }));

    for (let i = 0; i < positions.length; i += 1) {
      const a = positions[i];
      for (let j = i + 1; j < positions.length; j += 1) {
        const b = positions[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance > 165) continue;
        context.strokeStyle = `rgba(129, 129, 233, ${0.18 * (1 - distance / 165)})`;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }
      context.fillStyle = 'rgba(171, 171, 255, .54)';
      context.beginPath();
      context.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
      context.fill();
    }
    frame = window.requestAnimationFrame(render);
  }

  const observer = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    window.cancelAnimationFrame(frame);
    if (visible) frame = window.requestAnimationFrame(render);
  }, { threshold: 0 });

  resize();
  observer.observe(hero);
  window.addEventListener('resize', resize, { passive: true });
  motionPreference.addEventListener('change', () => {
    window.cancelAnimationFrame(frame);
    context.clearRect(0, 0, width, height);
    if (!motionPreference.matches && visible) frame = window.requestAnimationFrame(render);
  });
})();
