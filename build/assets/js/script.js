/* ==========================================================================
   Dra. Rafaela Argones — Interações Globais
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll offset adjustment for sticky header on same-page anchors
  const header = document.querySelector('.site-header');
  const headerHeight = header ? header.offsetHeight : 72;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      const top = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
});
