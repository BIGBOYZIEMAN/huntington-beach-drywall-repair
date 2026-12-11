(function () {
  var doc = document.documentElement;
  doc.classList.add('js');
  var cfg = {};
  try { cfg = JSON.parse(document.getElementById('hb-config').textContent); } catch (e) {}

  // Mobile nav
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  // Scroll reveal
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // "#quote" goes to the nearest form; focus the name field
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="#quote"],a[href="#quote-hero"]');
    if (!a) return;
    var target = document.getElementById('quote-hero') || document.getElementById('quote-side') || document.getElementById('quote');
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    var first = target.querySelector('input[name="name"]');
    if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 450);
  });

  // Lead attribution: ?src=, utm_*, referrer, landing page (first touch kept for the session)
  var params = new URLSearchParams(location.search);
  var attr = {};
  try { attr = JSON.parse(sessionStorage.getItem('hb_attr') || '{}'); } catch (e) {}
  if (!attr.landing) {
    attr = { landing: location.pathname + location.search, referrer: document.referrer || '' };
    ['src', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'gclid', 'msclkid'].forEach(function (k) { if (params.get(k)) attr[k] = params.get(k); });
    try { sessionStorage.setItem('hb_attr', JSON.stringify(attr)); } catch (e) {}
  }

  var phoneOk = function (v) { return v.replace(/\D/g, '').length >= 10; };

  document.querySelectorAll('[data-lead-form]').forEach(function (form) {
    var note = form.querySelector('.f-note');
    var btn = form.querySelector('button[type="submit"]');
    var defaultNote = note.textContent;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      var bad = [];
      [f.name, f.phone, f.message].forEach(function (el) { el.classList.remove('invalid'); });
      if (f.name.value.trim().length < 2) bad.push(f.name);
      if (!phoneOk(f.phone.value)) bad.push(f.phone);
      if (f.message.value.trim().length < 3) bad.push(f.message);
      if (bad.length) {
        bad.forEach(function (el) { el.classList.add('invalid'); });
        bad[0].focus();
        note.className = 'f-note err';
        note.textContent = 'Please add your name, a 10-digit phone number, and what needs done.';
        return;
      }
      if (!cfg.endpoint) {
        note.className = 'f-note err';
        note.textContent = 'Our online form is being set up. ' + (cfg.phone ? 'Please call ' + cfg.phone + '.' : 'Please check back shortly.');
        return;
      }
      var tokenEl = form.querySelector('[name="cf-turnstile-response"]');
      var payload = {
        name: f.name.value.trim(),
        phone: f.phone.value.trim(),
        message: f.message.value.trim(),
        website: f.website.value,
        page: f.page.value,
        site: cfg.src || location.hostname,
        src: attr.src || cfg.src || location.hostname,
        attribution: attr,
        turnstileToken: tokenEl ? tokenEl.value : '',
        consent: (form.querySelector('.f-consent') || {}).textContent || ''
      };
      btn.disabled = true;
      btn.textContent = 'Sending…';
      note.className = 'f-note';
      note.textContent = defaultNote;

      fetch(cfg.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (!res.ok) throw new Error(res.j.error || 'Request failed');
          if (window.gtag) window.gtag('event', 'generate_lead', { form_id: form.id });
          location.href = '/thank-you/';
        })
        .catch(function () {
          btn.disabled = false;
          btn.textContent = 'Get My Free Estimate';
          note.className = 'f-note err';
          note.textContent = 'Something went wrong sending that. Please try again' + (cfg.phone ? ' or call ' + cfg.phone : '') + '.';
          if (window.turnstile) try { window.turnstile.reset(); } catch (e) {}
        });
    });
  });
})();
