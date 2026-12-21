// journey.js: the "road to owning a Rivian" strip shown near the bottom of every journey page.
// Usage: <div id="journey" data-stop="2"></div> then <script src="/journey.js" defer></script>
// data-stop: 1-5 highlights that stop and offers the next one; omit for side pages.
// data-next="2" on a side page points its button at that stop instead of stop 1.
// data-rewards="off" hides the referral line (First Week and the Rewards page itself).
(function () {
  var el = document.getElementById('journey'); if (!el) return;
  var STOPS = [
    { href: '/which-rivian/', name: 'Choose a model', short: 'Choose' },
    { href: '/demo-drive/', name: 'Demo drive', short: 'Demo' },
    { href: '/how-to-order-rivian/', name: 'Order', short: 'Order' },
    { href: '/delivery/', name: 'Delivery day', short: 'Delivery' },
    { href: '/first-week/', name: 'First week', short: 'Week one' }
  ];
  var cur = parseInt(el.getAttribute('data-stop'), 10) || 0;
  var css = '.jr{margin:44px 0 8px;padding:26px 0 6px;border-top:1px solid var(--rule,#D9DCD6)}'
    + '.jr-head{display:flex;align-items:baseline;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:18px}'
    + '.jr-title{font-family:Overpass,sans-serif;font-weight:800;font-size:19px;color:var(--forest,#1E3B2F);margin:0}'
    + '.jr-step{font-size:14px;color:var(--ink-2,#4A5049)}'
    + '.jr ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}'
    + '.jr li{position:relative}'
    + '.jr li:not(:last-child)::after{content:"";position:absolute;top:13px;left:34px;right:8px;border-top:3px dashed var(--trail,#C98B2B);opacity:.75}'
    + '.jr a.jr-stop{display:block;text-decoration:none;color:var(--ink,#20231F);padding-right:10px}'
    + '.jr .jr-n{display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;border:2px solid var(--forest,#1E3B2F);color:var(--forest,#1E3B2F);background:var(--stone,#F3F3F0);font:800 13px Overpass,sans-serif;margin-bottom:8px;position:relative;z-index:1}'
    + '.jr li.jr-done .jr-n{background:var(--forest,#1E3B2F);color:#F1EEE6}'
    + '.jr li.jr-cur .jr-n{background:var(--trail,#C98B2B);border-color:var(--trail,#C98B2B);color:#fff}'
    + '.jr .jr-name{font-size:14.5px;font-weight:600;line-height:1.3}.jr li.jr-cur .jr-name{color:var(--forest,#1E3B2F)}'
    + '.jr .jr-short{display:none}'
    + '.jr a.jr-stop:hover .jr-n{background:var(--forest,#1E3B2F);color:#F1EEE6}'
    + '.jr a.jr-stop:focus-visible{outline:3px solid var(--trail,#C98B2B);outline-offset:3px;border-radius:3px}'
    + '.jr-foot{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-top:22px}'
    + '.jr-next{display:inline-block;background:var(--forest,#1E3B2F);color:#F1EEE6;text-decoration:none;font-weight:600;font-size:15px;padding:11px 18px;border-radius:4px}'
    + '.jr-next:hover{background:var(--forest-2,#2A4B3D)}'
    + '.jr-rewards{font-size:14px;color:var(--ink-2,#4A5049);margin:0}.jr-rewards a{color:var(--forest,#1E3B2F);font-weight:600;text-underline-offset:3px}'
    + '@media (max-width:600px){.jr .jr-name{display:none}.jr .jr-short{display:block;font-size:12.5px;font-weight:600;line-height:1.25}.jr li:not(:last-child)::after{left:30px;right:4px}.jr a.jr-stop{padding-right:4px}.jr-next{width:100%;text-align:center}}'
    + '@media print{.jr{display:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var li = STOPS.map(function (s, i) {
    var n = i + 1, cls = n === cur ? 'jr-cur' : (cur && n < cur ? 'jr-done' : '');
    var aria = n === cur ? ' aria-current="step"' : '';
    return '<li class="' + cls + '"><a class="jr-stop" href="' + s.href + '"' + aria + '><span class="jr-n">' + n + '</span>'
      + '<span class="jr-name">' + s.name + '</span><span class="jr-short">' + s.short + '</span></a></li>';
  }).join('');
  var head = cur ? '<span class="jr-step">You are at stop ' + cur + ' of 5</span>' : '';
  var next = '';
  if (cur && cur < 5) next = '<a class="jr-next" href="' + STOPS[cur].href + '">Next stop: ' + STOPS[cur].name + '</a>';
  else if (cur === 5) next = '<a class="jr-next" href="/accessories/">Next: gear that earned its spot</a>';
  else {
    var nx = parseInt(el.getAttribute('data-next'), 10);
    next = nx >= 1 && nx <= 5 ? '<a class="jr-next" href="' + STOPS[nx - 1].href + '">Next stop: ' + STOPS[nx - 1].name + '</a>'
      : '<a class="jr-next" href="/which-rivian/">Start at stop 1</a>';
  }
  var rewards = el.getAttribute('data-rewards') === 'off' ? '' :
    '<p class="jr-rewards">Ordering an R1S or R1T? <a href="/rivian-referral-code/">My referral code</a> adds Rivian Rewards points, at no change to your price.</p>';
  el.innerHTML = '<nav class="jr" aria-label="The road to owning a Rivian"><div class="jr-head"><p class="jr-title">The road to owning a Rivian</p>' + head + '</div>'
    + '<ol>' + li + '</ol><div class="jr-foot">' + next + rewards + '</div></nav>';
})();
