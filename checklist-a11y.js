/* Keyboard and screen-reader support for the checklists: each item's box acts as a real checkbox. */
(function () {
  function setup() {
    document.querySelectorAll('.checklist-item').forEach(function (item, i) {
      var box = item.querySelector('.check-box');
      if (!box || box.getAttribute('role') === 'checkbox') return;
      var label = item.querySelector('.check-label');
      var note = item.querySelector('.check-note');
      if (label && !label.id) label.id = 'cl-' + i;
      if (note && !note.id) note.id = 'cn-' + i;
      box.setAttribute('role', 'checkbox');
      box.setAttribute('tabindex', '0');
      if (label) box.setAttribute('aria-labelledby', label.id);
      if (note) box.setAttribute('aria-describedby', note.id);
      var sync = function () { box.setAttribute('aria-checked', item.classList.contains('checked') ? 'true' : 'false'); };
      sync();
      new MutationObserver(sync).observe(item, { attributes: true, attributeFilter: ['class'] });
      box.addEventListener('keydown', function (e) {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); item.click(); }
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup); else setup();
})();
