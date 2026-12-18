window.$ = function (s, r) { return (r || document).querySelector(s); };
window.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
window.copyText = function (text, btn) {
  function done() { if (btn) { var o = btn.getAttribute('data-label') || btn.textContent; btn.setAttribute('data-label', o); btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = o; }, 1200); } }
  if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(done, done); }
  else { var t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(t); done(); }
};
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-copy]');
  if (!b) return;
  var el = document.querySelector(b.getAttribute('data-copy'));
  if (el) window.copyText('value' in el ? el.value : el.textContent, b);
});
window.setMsg = function (el, text, ok) { el.textContent = text; el.className = 'msg ' + (ok ? 'ok' : 'err'); };
