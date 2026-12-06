/* Shared behavior for buyer guide pages */
(function () {
  var CODE = 'SCOTT4395475';
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-copy-code]');
    if (!btn) return;
    e.preventDefault();
    var done = function () {
      if (typeof gtag === 'function') gtag('event', 'copy_referral_code', { event_category: 'engagement', method: 'button', page_path: location.pathname });
      if (btn.dataset.copiedText) {
        var orig = btn.textContent; btn.textContent = btn.dataset.copiedText;
        setTimeout(function () { btn.textContent = orig; }, 3000);
        return;
      }
      var card = btn.closest('.g-code');
      var msg = card && card.querySelector('.g-copied');
      if (msg) { msg.style.display = 'block'; setTimeout(function () { msg.style.display = 'none'; }, 4000); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(CODE).then(done).catch(done);
    } else { done(); }
  });
})();
