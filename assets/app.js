/* PolyglotCX — site interactions (static multi-page). No framework, no router. */
(function () {
  'use strict';
  function initFaq(root) {
    root.querySelectorAll('.faq-i').forEach(function (item) {
      var btn = item.querySelector('.faq-q');
      var ans = item.querySelector('.faq-a');
      if (!btn || !ans) return;
      btn.addEventListener('click', function () {
        var open = item.classList.contains('open');
        var parent = item.parentElement;
        parent.querySelectorAll('.faq-i').forEach(function (x) {
          x.classList.remove('open');
          var b = x.querySelector('.faq-q'); if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (!open) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ─────────── ONE AT A TIME: language phrases ───────────
     Steps through a list while it is on screen. With reduced motion it stays on the first item until Play is pressed. */
  function cycle(box, items, btn, every, show) {
    var at = 0, timer = 0, playing = !REDUCED, visible = false;
    function go(i) { at = i; items.forEach(function (el, k) { el.classList.toggle('on', k === i); }); show(i); }
    function run() { clearTimeout(timer); if (playing && visible) timer = setTimeout(function () { go((at + 1) % items.length); run(); }, every); }
    function setPlaying(v) { playing = v; btn.textContent = v ? 'Pause' : 'Play'; run(); }
    btn.hidden = false;
    btn.addEventListener('click', function () { setPlaying(!playing); });
    box.classList.add('js');
    go(0); setPlaying(playing);
    new IntersectionObserver(function (e) { visible = e[e.length - 1].isIntersecting; run(); }).observe(box);
    return function (i) { setPlaying(false); go(i); };
  }
  function initPhrases() {
    var box = document.querySelector('.phr');
    if (!box) return;
    var nav = document.querySelector('.phr-n'), names = [].slice.call(nav.querySelectorAll('[aria-pressed]'));
    nav.hidden = false;
    var pick = cycle(box, [].slice.call(box.children), document.getElementById('phrase-pause'), 2400, function (i) {
      names.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });
    });
    names.forEach(function (b, i) { b.addEventListener('click', function () { pick(i); }); });
  }

  /* ─────────── HOMEPAGE: many voices ───────────
     Phrases ride coloured lines into the mark; a score, a ticket and a coaching plan come out. Redrawn when the width changes.
     With reduced motion nothing moves: phrases rest on their lines. */
  function initVoices() {
    var st = document.getElementById('voices');
    if (!st) return;
    var box = st.querySelector('.in');
    var PH = ['मेरा कार्ड ब्लॉक हो गया है', 'My card is blocked', 'என் கார்டு பிளாக் ஆகிவிட்டது', 'Mera card block हो गया है', 'আমার কার্ড ব্লক হয়ে গেছে', 'నా కార్డ్ బ్లాక్ అయింది', 'ನನ್ನ ಕಾರ್ಡ್ ಬ್ಲಾಕ್ ಆಗಿದೆ', 'എന്റെ കാർഡ് ബ്ലോക്ക് ആയി', 'ਮੇਰਾ ਕਾਰਡ ਬਲਾਕ ਹੋ ਗਿਆ ਹੈ', 'મારું કાર્ડ બ્લોક થઈ ગયું છે', 'माझे कार्ड ब्लॉक झाले आहे', 'Kartu saya diblokir'];
    var LG = '<svg viewBox="0 0 48 44" width="36" aria-hidden="true"><path fill="#fff" d="M9 3h15a8 8 0 018 8v11a8 8 0 01-8 8h-7L8 38v-8a8 8 0 01-7-8V11a8 8 0 018-8z"/><g fill="#14183A"><rect x="7" y="11" width="3.4" height="11" rx="1.7"/><rect x="12.6" y="7.5" width="3.4" height="18" rx="1.7"/><rect x="18.2" y="12.5" width="3.4" height="9" rx="1.7"/><rect x="23.8" y="9" width="3.4" height="15" rx="1.7"/></g><rect x="34" y="6" width="13" height="9" rx="4.5" fill="#FF8B3D"/><rect x="33.5" y="21.5" width="12.5" height="9.5" rx="4.75" fill="#10A37B"/></svg>';
    var C = ['#2446E8', '#FF8B3D', '#E8467C', '#10A37B', '#FFC42E'];
    // the pink and green bubbles are a shade darker than their lines, so white text reads clearly (at least 4.5:1)
    var BUBBLE = ['#2446E8', '#FF8B3D', '#D12F68', '#0D7E5F', '#FFC42E'];
    var OUT = [['Quality score', '87 out of 100', '#10A37B'], ['Ticket created', 'Card blocked, priority 2', '#2446E8'], ['Coaching plan', '1 thing to improve', '#E8467C']];
    var next = 5, width = window.innerWidth;
    function build() {
      var m = innerWidth < 900, W = m ? 375 : 1440, H = m ? 700 : 560, hx = m ? 187 : 760, hy = m ? 330 : 280;
      var k = m ? Math.min(1.6, innerWidth / 375) : Math.max(0.68, innerWidth / 1440), s = '', b = '';
      box.style.cssText = 'width:' + W + 'px;height:' + H + 'px;margin-left:' + (-W / 2) + 'px;transform:scale(' + k + ')';
      C.forEach(function (c, i) {
        var x = 20 + i * 84, y = 40 + i * 120;
        var p = m ? 'M' + x + ' -30 C' + x + ' 130 ' + hx + ' 150 ' + hx + ' ' + hy : 'M-160 ' + y + ' C260 ' + y + ' 430 ' + hy + ' ' + hx + ' ' + hy;
        s += '<path d="' + p + '" stroke="' + c + '"/>';
        if (!m || i % 2 === 0) b += '<div class="bb' + (i === 1 || i === 4 ? ' dk' : '') + '" style="background:' + BUBBLE[i] + ";offset-path:path('" + p + "');--at:" + [30, 52, 24, 46, 34][i] + '%;animation-delay:' + -([0, 2, 4, 1, 3][i] * 2.4 + 0.6) + 's">' + PH[i] + '</div>';
      });
      OUT.forEach(function (o, i) {
        var y = m ? 430 + i * 68 : 80 + i * 150;
        if (!m) s += '<path class="d" d="M' + hx + ' ' + hy + ' C' + (hx + 140) + ' ' + hy + ' ' + (hx + 140) + ' ' + (y + 44) + ' ' + (hx + 260) + ' ' + (y + 44) + '" stroke="' + o[2] + '"/>';
        b += '<div class="cd" style="--c:' + o[2] + ';left:' + (m ? 22 : hx + 262) + 'px;top:' + y + 'px;' + (m ? 'width:330px;padding:7px 16px;' : '') + 'animation-delay:' + i * 0.5 + 's"><small>' + o[0] + '</small><b' + (m ? ' style="font-size:18px;line-height:1.2"' : '') + '>' + o[1] + '</b></div>';
      });
      box.innerHTML = '<svg width="' + W + '" height="' + H + '">' + s + '</svg>' + b + '<div class="hub" style="left:' + hx + 'px;top:' + hy + 'px;' + (m ? 'width:96px;height:96px;margin:-48px;border-radius:28px' : '') + '">' + LG + '</div>';
    }
    st.addEventListener('animationiteration', function (e) { if (e.target.classList.contains('bb')) e.target.textContent = PH[next++ % PH.length]; });
    build();
    window.addEventListener('resize', function () { if (window.innerWidth !== width) { width = window.innerWidth; build(); } });
  }
  function initPause() {
    if (REDUCED) return;
    document.querySelectorAll('.pz[data-for]').forEach(function (btn) {
      btn.hidden = false;
      btn.addEventListener('click', function () { btn.textContent = document.getElementById(btn.dataset.for).classList.toggle('stop') ? 'Play' : 'Pause'; });
    });
  }

  /* ─────────── PRODUCT PAGE: one call through the eight stages ───────────
     Plays while on screen; choosing a stage stops there. With reduced motion it stays finished, and stages can still be chosen. */
  function initPipeline() {
    var box = document.getElementById('pipeline');
    if (!box) return;
    var all = function (s) { return [].slice.call(box.querySelectorAll(s)); };
    var btn = document.getElementById('pipeline-pause'), steps = all('[data-step]'), parts = all('[data-s]'), lines = all('.pl-ln');
    var EACH = 2600, LAST = 5200, step = 0, t = 0, last = 0, raf = 0, playing = !REDUCED, visible = false;
    // --n staggers the lines as they are transcribed
    lines.forEach(function (line, n) { line.style.setProperty('--n', n); });

    function show(n) {
      var from = lines.map(function (l) { return l.getBoundingClientRect().left; });
      step = n;
      parts.forEach(function (e) { var on = +e.dataset.s <= n; e.classList.toggle('off', !on); if (e.tagName === 'MARK') e.classList.toggle('on', on); });
      steps.forEach(function (b, i) {
        b.classList.toggle('done', i + 1 < n);
        if (i + 1 === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      });
      // speakers slide to their own side when the call is diarized
      box.classList.toggle('mixed', n < 2);
      if (!REDUCED) lines.forEach(function (l, i) {
        var dx = from[i] - l.getBoundingClientRect().left;
        if (Math.abs(dx) > 1 && l.animate) l.animate([{ transform: 'translateX(' + dx + 'px)' }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)' });
      });
    }
    function bar(p) { steps.forEach(function (b, i) { b.style.setProperty('--p', i + 1 < step ? 1 : i + 1 === step ? p : 0); }); }
    function frame(now) {
      raf = 0;
      t += Math.min(now - last, 100); last = now;
      var len = step === steps.length ? LAST : EACH;
      if (t >= len) { t = 0; show(step % steps.length + 1); }
      bar(Math.min(1, t / EACH));
      run();
    }
    function run() { if (playing && visible && !raf) raf = requestAnimationFrame(frame); }
    function setPlaying(v) {
      playing = v; btn.textContent = v ? 'Pause' : 'Play';
      if (v) { last = performance.now(); run(); } else if (raf) { cancelAnimationFrame(raf); raf = 0; }
    }
    steps.forEach(function (b) {
      b.addEventListener('click', function () { setPlaying(false); t = 0; show(+b.dataset.step); bar(1); });
    });
    btn.hidden = false;
    btn.addEventListener('click', function () { if (!playing && step === steps.length) { t = 0; show(1); } setPlaying(!playing); });
    box.classList.add('js');
    if (REDUCED) { btn.textContent = 'Play'; show(steps.length); bar(1); } else { show(1); bar(0); }
    new IntersectionObserver(function (e) { visible = e[e.length - 1].isIntersecting; if (visible) { last = performance.now(); run(); } }, { threshold: 0.25 }).observe(box);
  }

  /* ─────────── ARRIVALS: parts below the first screen rise in once ───────────
     Only elements that start off screen are touched, so nothing visible blinks and the page is complete without scripts. */
  function initArrivals() {
    if (REDUCED || !window.IntersectionObserver) return;
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (e) {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
        io.unobserve(e.target);
        e.target.classList.add('in');
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('.wrap>.h2,.trust>.h2,.trust dl>div,.ou,.rw,.flow-end,.sol,.card,.int-c,.res-card,.feat-hero>*,.stat,.cmp-col,.price-c,.pl,.plat-c,.vid-frame,.roi,.mg-band,.platform>*').forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      var i = [].indexOf.call(el.parentElement.children, el);
      el.style.setProperty('--i', el.matches('.h2') ? 0 : i % 4);
      el.classList.add('arrive');
      io.observe(el);
    });
  }

  /* ─────────── ROI CALCULATOR ─────────── */
  function initRoi() {
    var rc = document.getElementById('r-calls');
    if (!rc) return;
    var rr = document.getElementById('r-reviewed'), rco = document.getElementById('r-cost');
    var fmt = function (n) { return n.toLocaleString('en-US'); };
    function upd() {
      var calls = +rc.value, reviewed = Math.min(+rr.value, calls), cost = +rco.value;
      document.getElementById('rv-calls').textContent = fmt(calls);
      document.getElementById('rv-reviewed').textContent = fmt(reviewed);
      document.getElementById('rv-cost').textContent = '$' + fmt(cost);
      // 20 min to score by hand vs 2 min to check an AI evaluation; 160 working hours a month
      var hours = reviewed * 18 / 60;
      document.getElementById('ro-hours').textContent = fmt(Math.round(hours));
      document.getElementById('ro-after').textContent = fmt(calls);
      document.getElementById('ro-save').textContent = '$' + fmt(Math.round(hours * cost / 160 * 12 / 100) * 100);
      document.getElementById('ro-x').textContent = Math.round(calls / reviewed) + '×';
    }
    [rc, rr, rco].forEach(function (s) { s.addEventListener('input', upd); });
    upd();
  }

  /* ─────────── COOKIE CONSENT + GOOGLE ANALYTICS ───────────
     Analytics loads only after the visitor clicks Accept. The choice is kept in localStorage ('pcx-consent':
     'granted' | 'denied'); "Cookie settings" in the footer reopens the banner. */
  var GA_ID = 'G-KMZPPK4K5F', CONSENT_KEY = 'pcx-consent';
  function getConsent() { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } }
  function setConsent(v) { try { localStorage.setItem(CONSENT_KEY, v); } catch (e) {} }
  function loadAnalytics() {
    if (window.__pcxGa) return;
    window.__pcxGa = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }
  function clearAnalyticsCookies() {
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name === '_ga' || name.indexOf('_ga_') === 0) {
        ['', '; domain=' + location.hostname, '; domain=.' + location.hostname.replace(/^www\./, '')].forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }
  function showConsent() {
    if (document.getElementById('consent')) return;
    var box = document.createElement('div');
    box.className = 'consent'; box.id = 'consent';
    box.setAttribute('role', 'region'); box.setAttribute('aria-label', 'Cookie choice');
    box.innerHTML = '<p>We&rsquo;d like to use Google Analytics cookies to see how the site is used. Nothing is loaded unless you accept. <a href="/privacy/">Privacy &amp; cookies</a></p>' +
      '<div class="consent-b"><button type="button" data-c="denied">Decline</button><button type="button" class="ok" data-c="granted">Accept</button></div>';
    box.addEventListener('click', function (e) {
      var v = e.target.getAttribute && e.target.getAttribute('data-c');
      if (!v) return;
      setConsent(v);
      if (v === 'granted') loadAnalytics();
      else {
        if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' });
        clearAnalyticsCookies();
      }
      box.remove();
    });
    document.body.appendChild(box);
  }
  function initConsent() {
    var c = getConsent();
    if (c === 'granted') loadAnalytics();
    else if (c !== 'denied') showConsent();
    [].forEach.call(document.querySelectorAll('[data-cookie-settings]'), function (b) {
      b.addEventListener('click', showConsent);
    });
  }

  /* ─────────── CONTACT FORM ─────────── */
  function initForm() {
    var form = document.getElementById('lead-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('f-name'), email = document.getElementById('f-email'), co = document.getElementById('f-company');
      var ok = true;
      [name, email, co].forEach(function (f) {
        var empty = !f.value.trim();
        f.classList.toggle('bad', empty); f.setAttribute('aria-invalid', String(empty));
        if (empty) ok = false;
      });
      if (email.value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) { email.classList.add('bad'); email.setAttribute('aria-invalid', 'true'); ok = false; }
      if (!ok) return;
      var val = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var msg = val('f-msg');
      var lines = function (m) {
        return ['Demo request from polyglotcx.com', '',
          'Name: ' + val('f-name'), 'Work email: ' + val('f-email'), 'Company: ' + val('f-company'),
          'Role: ' + (val('f-role') || '-'), 'Monthly call volume: ' + val('f-vol'),
          'Telephony platform: ' + val('f-tel'), '', 'What we are trying to solve:', m || '-'].join('\n');
      };
      var full = lines(msg);
      // Keep the mailto link short enough for every email app; the copy button has the full text.
      var body = lines(msg.length > 1200 ? msg.slice(0, 1200) + ' [...]' : msg);
      var subject = 'Demo request: ' + val('f-company');
      if (window.__pcxGa && window.gtag) window.gtag('event', 'generate_lead', { method: 'email_form' });
      window.location.href = 'mailto:contactus@polyglotcx.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      var done = document.getElementById('form-success');
      done.style.display = 'block';
      var copy = document.getElementById('lead-copy');
      if (copy) copy.onclick = function () {
        var text = 'To: contactus@polyglotcx.com\nSubject: ' + subject + '\n\n' + full;
        var ok2 = function () { copy.textContent = 'Copied'; };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok2, function () { window.prompt('Copy your request:', text); });
        else window.prompt('Copy your request:', text);
      };
      window.scrollTo({ top: done.offsetTop - 140, behavior: 'smooth' });
    });
  }

  /* ─────────── NAV: scroll state, mega-menu, mobile drawer ─────────── */
  function initNav() {

    // desktop mega-menu — click toggles for touch, Esc closes, click-outside closes
    var items = [].slice.call(document.querySelectorAll('.nav-item'));
    items.forEach(function (item) {
      var btn = item.querySelector('button');
      var panel = item.querySelector('.nav-panel');
      if (!btn || !panel) return;
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var open = panel.getAttribute('data-open') === 'true';
        items.forEach(function (o) {
          var p = o.querySelector('.nav-panel'), b = o.querySelector('button');
          if (p) p.removeAttribute('data-open');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (!open) { panel.setAttribute('data-open', 'true'); btn.setAttribute('aria-expanded', 'true'); }
      });
    });
    document.addEventListener('click', function (e) {
      if (e.target.closest('.nav-item')) return;
      items.forEach(function (o) {
        var p = o.querySelector('.nav-panel'), b = o.querySelector('button');
        if (p) p.removeAttribute('data-open');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      items.forEach(function (o) {
        var p = o.querySelector('.nav-panel'), b = o.querySelector('button');
        if (p) p.removeAttribute('data-open');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      closeDrawer();
    });

    // mobile drawer
    var hamb = document.getElementById('hamburger');
    var drawer = document.getElementById('mobile-drawer');
    var closeBtn = document.getElementById('drawer-close');
    function openDrawer() {
      if (!drawer) return;
      drawer.hidden = false;
      requestAnimationFrame(function () { drawer.classList.add('open'); });
      hamb.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove('open');
      drawer.hidden = true;
      if (hamb) hamb.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
    if (hamb) hamb.addEventListener('click', function () {
      drawer.classList.contains('open') ? closeDrawer() : openDrawer();
    });
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (drawer) {
      drawer.querySelectorAll('.m-toggle').forEach(function (t) {
        t.addEventListener('click', function () {
          var sub = t.nextElementSibling;
          var open = t.getAttribute('aria-expanded') === 'true';
          t.setAttribute('aria-expanded', String(!open));
          if (sub) sub.classList.toggle('open', !open);
        });
      });
      drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeDrawer); });
    }
    window.__closeDrawer = closeDrawer;
  }

  /* ─────────── BOOT ─────────── */
  function boot() {
    var d = document;
    initNav();
    initFaq(d);
    initVoices();
    initPause();
    initPipeline();
    initPhrases();
    initArrivals();
    initRoi();
    initForm();
    initConsent();
    // mark current top-level nav link
    var path = location.pathname;
    d.querySelectorAll('.nav-links>a').forEach(function (a) { if (path.indexOf(a.getAttribute('href')) === 0) a.classList.add('active'); });
    d.querySelectorAll('.nav-item').forEach(function (n) {
      var all = n.querySelector('.np-foot a');
      if (all && path.indexOf(all.getAttribute('href')) === 0) n.classList.add('active');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
