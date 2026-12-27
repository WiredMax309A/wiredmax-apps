(function () {
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  function applyLang(lang) {
    var next = lang === 'en' ? 'en' : 'zh';
    document.querySelectorAll('[data-zh]').forEach(function (el) {
      var val = el.dataset[next];
      if (val !== undefined) el.textContent = val;
    });
    document.querySelectorAll('[data-zh-html]').forEach(function (el) {
      var val = next === 'en' ? el.dataset.enHtml : el.dataset.zhHtml;
      if (val !== undefined) el.innerHTML = val;
    });
    document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
    var btn = document.getElementById('langBtn');
    if (btn) btn.textContent = next === 'zh' ? 'EN' : '中文';
    window.__wmLang = next;
    try { localStorage.setItem('wm_lang', next); } catch (e) {}
  }

  window.toggleLang = function () {
    applyLang(window.__wmLang === 'zh' ? 'en' : 'zh');
  };

  var saved = 'zh';
  try {
    var params = new URLSearchParams(window.location.search);
    var qLang = params.get('lang');
    if (qLang === 'en' || qLang === 'zh') saved = qLang;
    else if (localStorage.getItem('wm_lang') === 'en') saved = 'en';
  } catch (e) {}
  applyLang(saved);
})();
