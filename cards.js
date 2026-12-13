document.querySelectorAll('.y').forEach(e => e.textContent = new Date().getFullYear());

// Trading-card tilt + foil that follows the pointer
(function () {
  if (!matchMedia('(hover: hover)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const MAX = 9; // degrees of tilt
  document.querySelectorAll('.card').forEach(card => {
    let frame = null;
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;   // 0..1
      const y = (e.clientY - r.top) / r.height;   // 0..1
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        card.classList.add('active');
        card.style.setProperty('--on', 1);
        card.style.setProperty('--ry', ((x - .5) * 2 * MAX).toFixed(2) + 'deg');
        card.style.setProperty('--rx', ((.5 - y) * 2 * MAX * .7).toFixed(2) + 'deg');
        card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      });
    });
    card.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      card.classList.remove('active');
      ['--on', '--rx', '--ry', '--mx', '--my'].forEach(p => card.style.removeProperty(p));
    });
  });
})();
