// Menu (åbnes fra header-knappen) og billedtæller til galleriet på mobil.
(function () {
  const menu = document.getElementById('site-menu');
  const openers = document.querySelectorAll('[data-menu-open]');
  if (menu && typeof menu.showModal === 'function') {
    const setExpanded = (v) => openers.forEach((b) => b.setAttribute('aria-expanded', String(v)));
    openers.forEach((btn) => btn.addEventListener('click', () => { menu.showModal(); setExpanded(true); }));
    menu.querySelectorAll('[data-menu-close]').forEach((b) => b.addEventListener('click', () => menu.close()));
    // Klik på den mørke baggrund lukker menuen
    menu.addEventListener('click', (e) => { if (e.target === menu) menu.close(); });
    menu.addEventListener('close', () => setExpanded(false));
  }

  // Galleri: vis "2 / 4" når man swiper på mobil
  const gallery = document.querySelector('.gallery');
  const counter = document.querySelector('[data-gallery-index]');
  if (gallery && counter) {
    let ticking = false;
    gallery.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const i = Math.round(gallery.scrollLeft / Math.max(1, gallery.clientWidth));
        counter.textContent = String(i + 1);
        ticking = false;
      });
    }, { passive: true });
  }
})();
