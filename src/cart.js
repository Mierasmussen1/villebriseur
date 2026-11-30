// Kurvtæller, delt mellem siderne via localStorage (falder tilbage til 0).
window.VBCart = (function () {
  const KEY = 'villebriseur-cart';
  function get() {
    try { return parseInt(localStorage.getItem(KEY), 10) || 0; } catch (e) { return 0; }
  }
  function render(n) {
    document.querySelectorAll('[data-cart-count]').forEach((el) => { el.textContent = n; });
  }
  function add() {
    const n = get() + 1;
    try { localStorage.setItem(KEY, String(n)); } catch (e) {}
    render(n);
    return n;
  }
  render(get());
  return { get, add };
})();
