'use strict';
/* 20261212-86: small felt-motion layer. No data touched, no framework hooks. */
(function () {
  if (window.__daftariMotion) return;
  window.__daftariMotion = true;

  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  if (reduce) return;

  function mark(el, cls, ms) {
    if (!el || !el.classList || el.classList.contains(cls)) return;
    el.classList.add(cls);
    setTimeout(function () { el.classList.remove(cls); }, ms);
  }

  var pending = [];
  var flushScheduled = false;
  function flush() {
    flushScheduled = false;
    var all = pending.splice(0, pending.length);
    /* a full list re-render (tab switch) is not an "item added": skip it */
    if (all.length > 3) return;
    all.forEach(function (el) { mark(el, 'daftari-in', 420); });
  }
  var mo = new MutationObserver(function (muts) {
    for (var i = 0; i < muts.length; i++) {
      var added = muts[i].addedNodes;
      for (var j = 0; j < added.length; j++) {
        var n = added[j];
        if (!n || n.nodeType !== 1) continue;
        if (n.classList && n.classList.contains('card')) pending.push(n);
        else if (n.querySelectorAll) {
          var inner = n.querySelectorAll('.card');
          for (var k = 0; k < inner.length && k < 4; k++) pending.push(inner[k]);
        }
      }
    }
    if (pending.length && !flushScheduled) {
      flushScheduled = true;
      requestAnimationFrame(flush);
    }
  });

  function start() {
    if (!document.body) { setTimeout(start, 200); return; }
    mo.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  document.addEventListener('pointerdown', function (ev) {
    var el = ev.target;
    while (el && el !== document.body) {
      if (el.tagName === 'BUTTON' || (el.getAttribute && el.getAttribute('role') === 'button')) break;
      el = el.parentElement;
    }
    if (!el || el === document.body) return;
    mark(el, 'daftari-pop', 260);
  }, { passive: true });
})();
