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

/* Live Rivian offers box: filled from the rivian-news-feed Worker's /offers endpoint.
   If the Worker can't read Rivian's offers page, the static fallback text stays. */
(function () {
  var boxes = document.querySelectorAll('[data-offers]');
  if (!boxes.length || !window.fetch) return;
  fetch('https://rivian-news-feed.scott-b9a.workers.dev/offers')
    .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
    .then(function (data) {
      var items = (data && data.items) || [];
      if (!items.length) return;
      boxes.forEach(function (box) {
        var ul = document.createElement('ul');
        items.slice(0, 6).forEach(function (o) {
          var li = document.createElement('li');
          var a = document.createElement('a');
          a.href = o.link; a.target = '_blank'; a.rel = 'noopener';
          a.textContent = o.title;
          li.appendChild(a);
          if (o.deadline) {
            var w = document.createElement('span');
            w.className = 'g-offers-when';
            w.textContent = o.deadline;
            li.appendChild(w);
          }
          ul.appendChild(li);
        });
        var foot = document.createElement('div');
        foot.className = 'g-offers-foot';
        foot.innerHTML = 'Pulled automatically from <a href="https://rivian.com/offers" rel="noopener" target="_blank">rivian.com/offers</a>. Read each offer’s terms there.';
        var fb = box.querySelector('.g-offers-fallback');
        if (fb) fb.remove();
        box.appendChild(ul);
        box.appendChild(foot);
      });
    })
    .catch(function () {});
})();
