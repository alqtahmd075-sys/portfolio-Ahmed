/* =========================================================
   live.js — أرقام GitHub الحقيقية (GitHub REST API)
   المصدر: https://docs.github.com/en/rest  (من غير مفتاح، 60 طلب/ساعة لكل IP)
   لو الـ API وقع أو اتأخر: القسم بيختفي بهدوء والموقع بيفضل شغال.
   ========================================================= */
(function () {
  'use strict';

  var USER = 'alqtahmd075-sys';
  var CACHE_KEY = 'gh-live-v1';
  var CACHE_TTL = 6 * 60 * 60 * 1000; // 6 ساعات
  var TIMEOUT = 6000;

  var TEXT = {
    ar: {
      title: 'أرقامي على GitHub — مباشر',
      sub: 'أرقام بتتحدث لوحدها من حساب GitHub، مش مكتوبة بيدي.',
      repos: 'مستودع عام',
      stars: 'نجمة على مشاريعي',
      followers: 'متابع',
      last: 'آخر تحديث',
      open: 'افتح البروفايل',
      loading: 'بيحمّل الأرقام…',
      today: 'النهاردة',
      yesterday: 'امبارح',
      days: 'يوم',
      months: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
    },
    en: {
      title: 'My GitHub, live',
      sub: 'Pulled straight from the GitHub API, not typed by hand.',
      repos: 'public repos',
      stars: 'stars earned',
      followers: 'followers',
      last: 'last push',
      open: 'Open profile',
      loading: 'Loading live numbers…',
      today: 'today',
      yesterday: 'yesterday',
      days: 'days ago',
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    }
  };

  var CSS = '' +
    '.gh-live-wrap{padding:0 6% 1rem;max-width:1400px;margin:0 auto}' +
    '.gh-live{display:flex;flex-direction:column;gap:1.15rem;padding:1.5rem 1.7rem}' +
    '.gh-live-head{display:flex;align-items:flex-start;justify-content:space-between;gap:1rem;flex-wrap:wrap}' +
    '.gh-live-head h3{font-size:1.1rem;font-weight:700;margin-bottom:.25rem}' +
    '.gh-live-head p{font-size:.9rem;color:var(--text-muted);margin:0}' +
    '.gh-live-link{display:inline-flex;align-items:center;gap:.5rem;font-size:.86rem;font-weight:600;color:var(--accent-soft);border:1px solid var(--card-border);border-radius:50px;padding:.45rem 1rem;transition:border-color .25s ease,color .25s ease,box-shadow .25s ease;white-space:nowrap}' +
    '.gh-live-link:hover{border-color:var(--accent-color);color:var(--accent-color);box-shadow:0 0 14px rgba(59,130,246,.22)}' +
    '.gh-live-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.9rem}' +
    '.gh-live-stat{display:flex;flex-direction:column;gap:.15rem;padding:.85rem 1rem;border-radius:14px;background:var(--tag-bg);border:1px solid var(--card-border)}' +
    '.gh-live-stat b{font-size:1.5rem;font-weight:800;color:var(--text-color);line-height:1.25;font-variant-numeric:tabular-nums}' +
    '.gh-live-stat span{font-size:.8rem;color:var(--text-muted)}' +
    '@media (max-width:768px){.gh-live{padding:1.25rem 1.1rem}.gh-live-grid{grid-template-columns:repeat(2,1fr);gap:.7rem}.gh-live-stat b{font-size:1.28rem}}';

  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ar'; }
  function t(key) { return TEXT[lang()][key]; }
  function num(n) {
    try { return Number(n || 0).toLocaleString(lang() === 'ar' ? 'ar-EG' : 'en-US'); }
    catch (e) { return String(n || 0); }
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function readCache() {
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var box = JSON.parse(raw);
      if (!box || !box.data || !box.at) return null;
      if (Date.now() - box.at > CACHE_TTL) return null;
      return box.data;
    } catch (e) { return null; }
  }
  function writeCache(data) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data: data })); } catch (e) {}
  }

  function getJSON(url) {
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, TIMEOUT);
    var opts = { headers: { Accept: 'application/vnd.github+json' } };
    if (ctrl) opts.signal = ctrl.signal;
    return fetch(url, opts)
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (json) { clearTimeout(timer); return json; })
      .catch(function (err) { clearTimeout(timer); throw err; });
  }

  function load() {
    return Promise.all([
      getJSON('https://api.github.com/users/' + USER),
      getJSON('https://api.github.com/users/' + USER + '/repos?per_page=100&sort=pushed')
    ]).then(function (out) {
      var user = out[0] || {};
      var repos = Array.isArray(out[1]) ? out[1] : [];
      var stars = repos.reduce(function (s, r) { return s + (r.stargazers_count || 0); }, 0);
      var newest = null;
      repos.forEach(function (r) {
        var d = r.pushed_at || r.updated_at;
        if (d && (!newest || d > newest)) newest = d;
      });
      return {
        repos: typeof user.public_repos === 'number' ? user.public_repos : repos.length,
        stars: stars,
        followers: user.followers || 0,
        pushed: newest
      };
    });
  }

  function ago(iso) {
    if (!iso) return '—';
    var then = new Date(iso).getTime();
    if (isNaN(then)) return '—';
    var days = Math.floor((Date.now() - then) / 86400000);
    if (days <= 0) return t('today');
    if (days === 1) return t('yesterday');
    if (days < 30) return num(days) + ' ' + t('days');
    var d = new Date(then);
    return num(d.getDate()) + ' ' + (t('months')[d.getMonth()] || '');
  }

  var host = null;
  function mount() {
    if (host) return host;
    var about = document.getElementById('about');
    if (!about || !about.parentNode) return null;
    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    host = document.createElement('section');
    host.id = 'github-live';
    host.className = 'gh-live-wrap';
    host.innerHTML =
      '<div class="gh-live glass-card">' +
        '<div class="gh-live-head">' +
          '<div><h3 data-gh="title"></h3><p data-gh="sub"></p></div>' +
          '<a class="gh-live-link" href="https://github.com/' + USER + '" target="_blank" rel="noopener noreferrer">' +
            '<i class="fab fa-github" aria-hidden="true"></i> <span data-gh="open"></span></a>' +
        '</div>' +
        '<div class="gh-live-grid">' +
          '<div class="gh-live-stat"><b data-gh="repos">—</b><span data-gh="repos-label"></span></div>' +
          '<div class="gh-live-stat"><b data-gh="stars">—</b><span data-gh="stars-label"></span></div>' +
          '<div class="gh-live-stat"><b data-gh="followers">—</b><span data-gh="followers-label"></span></div>' +
          '<div class="gh-live-stat"><b data-gh="last">—</b><span data-gh="last-label"></span></div>' +
        '</div>' +
      '</div>';
    about.parentNode.insertBefore(host, about);
    return host;
  }

  /* الرقم اللي قيمته صفر مش بيتعرض: مربع فاضي بـ0 بيوحي إن الحساب مهجور */
  function stat(box, key, label, value, isCount) {
    var b = box.querySelector('[data-gh="' + key + '"]');
    if (!b) return;
    var tile = b.parentNode;
    if (isCount && !(Number(value) > 0)) {
      if (tile && tile.parentNode) tile.parentNode.removeChild(tile);
      return;
    }
    b.textContent = isCount ? num(value) : value;
    var lab = box.querySelector('[data-gh="' + key + '-label"]');
    if (lab) lab.textContent = label;
  }

  function paint(data) {
    var box = mount();
    if (!box) return;
    box.querySelector('[data-gh="title"]').textContent = t('title');
    box.querySelector('[data-gh="sub"]').textContent = t('sub');
    box.querySelector('[data-gh="open"]').textContent = t('open');
    stat(box, 'repos', t('repos'), data.repos, true);
    stat(box, 'stars', t('stars'), data.stars, true);
    stat(box, 'followers', t('followers'), data.followers, true);
    stat(box, 'last', t('last'), ago(data.pushed), false);
  }

  function loading() {
    var box = mount();
    if (!box) return;
    box.querySelector('[data-gh="title"]').textContent = t('title');
    box.querySelector('[data-gh="sub"]').textContent = t('loading');
    box.querySelector('[data-gh="open"]').textContent = t('open');
  }

  function fail() {
    /* الـ API مش رادّ: منكسرش الصفحة، بنشيل القسم بالكامل */
    if (host && host.parentNode) host.parentNode.removeChild(host);
    host = null;
  }

  function boot() {
    var cached = readCache();
    if (cached) { paint(cached); return; }
    loading();
    load().then(function (data) { writeCache(data); paint(data); }).catch(fail);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* زر اللغة في main.js بيغيّر lang على <html> — بنعيد الرسم */
  var lastLang = lang();
  if (window.MutationObserver) {
    new MutationObserver(function () {
      if (lang() === lastLang) return;
      lastLang = lang();
      var cached = readCache();
      if (cached) paint(cached); else loading();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
})();
