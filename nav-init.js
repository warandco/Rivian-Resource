// nav-init.js — include on every page after the site-nav div

// ─── Google Analytics 4 ───
(function() {
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', 'G-SB8DBC8NBQ');

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-SB8DBC8NBQ';
  document.head.appendChild(script);

  // Track the referral code copied by hand (selecting the text), not just via Copy buttons
  document.addEventListener('copy', function() {
    var sel = (window.getSelection && String(window.getSelection())) || '';
    if (sel.indexOf('SCOTT4395475') !== -1) gtag('event', 'copy_referral_code', { method: 'manual', page_path: location.pathname });
  });
  // Track clicks on any referral link (reprCode) site-wide
  document.addEventListener('click', function(e) {
    var a = e.target.closest && e.target.closest('a[href*="reprCode="]');
    if (a) gtag('event', 'referral_link_click', { page_path: location.pathname, link_text: (a.textContent || '').trim().slice(0, 60) });
    // Track clicks to the referral page from other pages
    var rp = e.target.closest && e.target.closest('a[href^="/rivian-referral-code"]');
    if (rp && location.pathname.indexOf('/rivian-referral-code') !== 0) gtag('event', 'referral_page_click', { page_path: location.pathname, link_text: (rp.textContent || '').trim().slice(0, 60) });
    // Track Amazon affiliate clicks site-wide. This is the only place they are counted:
    // product and placement come from the surrounding list or checklist item when there is one.
    var amz = e.target.closest && e.target.closest('a[href*="amzn.to"], a[href*="link.amazon"], a[href*="amazon.com"]');
    if (amz) {
      var text = (amz.textContent || '').trim(), product = amz.dataset.product || '', placement = 'page';
      var check = amz.closest('.checklist-item'), item = amz.closest('.fb-item');
      if (check) {
        placement = 'inline';
        var pick = amz.closest('.check-pick'), label = check.querySelector('.check-label'), name = label ? label.textContent.trim() : '';
        if (!product && pick) product = pick.textContent.replace(/^[^:]*:/, '').split(/\u2014|\u00b7/)[0].trim();
        if (!product || /^(Amazon|R1|R2)$/.test(product)) product = name;
      } else if (item) {
        placement = amz.closest('#before-pickup') ? 'before_pickup' : 'list';
        var n = item.querySelector('.fb-name');
        if (!product && n) product = n.firstChild.textContent.trim();
      }
      gtag('event', 'affiliate_click', { page_path: location.pathname, page: location.pathname, link_url: amz.href, link_text: text.slice(0, 60), product: product.slice(0, 90), placement: placement });
    }
  }, true); // capture: some checklist links stop the click from bubbling
})();

// ─── Nav ───
fetch('/nav.html')
  .then(r => r.text())
  .then(html => {
    document.getElementById('site-nav').innerHTML = html;
    var mc = document.getElementById('main-content') || document.querySelector('main') || document.querySelector('header:not(.top-nav)') || document.getElementById('site-nav').nextElementSibling;
    if (mc && !mc.id) mc.id = 'main-content';
    if (mc && !mc.hasAttribute('tabindex')) mc.setAttribute('tabindex', '-1');
    const path = window.location.pathname;
    document.querySelectorAll('.nav-links a').forEach(a => {
      const href = a.getAttribute('href');
      const match = (a.dataset.match || href).split(' ');
      if (href === '/' ? path === '/' : match.some(m => path.startsWith(m))) a.classList.add('active');
    });
    const btn     = document.getElementById('navHamburger');
    const links   = document.getElementById('navLinks');
    const menuIc  = document.getElementById('navIconMenu');
    const closeIc = document.getElementById('navIconClose');
    if (btn && links) {
      btn.addEventListener('click', () => {
        const isOpen = links.classList.toggle('open');
        btn.setAttribute('aria-expanded', isOpen);
        menuIc.style.display  = isOpen ? 'none'  : 'block';
        closeIc.style.display = isOpen ? 'block' : 'none';
      });
      links.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
          links.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
          menuIc.style.display  = 'block';
          closeIc.style.display = 'none';
        });
      });
    }
  })
  .catch(() => {});

// ─── Offline support for the checklists ───
if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
