// Static site generator for HB Drywall Repair. No dependencies: `node build.mjs` -> ./dist
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { services, servicePages, homeFaqs, areas, costGuide } from './src/content.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, 'dist');
const C = JSON.parse(readFileSync(join(ROOT, 'site.config.json'), 'utf8'));
const SITE = C.siteUrl.replace(/\/$/, '');
const now = new Date();
const TODAY = C.contentUpdated || `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
const PUBLISHED = C.contentPublished || TODAY;
const TODAY_LONG = new Date(TODAY + 'T12:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
// Pages without a form send estimate links to the home page form.
let Q = '#quote';
const ver = (f) => createHash('md5').update(readFileSync(join(ROOT, 'public', f))).digest('hex').slice(0, 8);
const CSS_V = ver('css/site.css'), JS_V = ver('js/site.js');

// ---------- helpers ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const telDigits = C.phone.replace(/[^\d+]/g, '');
const telHref = telDigits ? `tel:${telDigits.startsWith('+') ? telDigits : '+1' + telDigits}` : '';
const url = (path) => SITE + path;

const IMG = {
  'hero-drywall-mud-trowel': [1920, 1280],
  'garage-drywall-taped': [1400, 934],
  'metal-framing-drywall-install': [1400, 1050],
  'mixing-joint-compound': [900, 1350],
  'paint-roller-finish': [1200, 900],
  'finished-living-room': [900, 1350],
  'huntington-beach-pier': [1600, 1067],
  'huntington-beach-aerial': [1400, 786],
  'damaged-wall-texture': [640, 1138],
  'water-damage-drip': [1200, 674],
};
const SRCSET = { 'hero-drywall-mud-trowel': '/img/hero-drywall-mud-trowel-640.webp 640w, /img/hero-drywall-mud-trowel-1280.webp 1280w, /img/hero-drywall-mud-trowel.webp 1920w' };
const img = (name, alt, { cls = '', eager = false, sizes = '(min-width: 900px) 50vw, 100vw' } = {}) => {
  const [w, h] = IMG[name];
  const srcset = SRCSET[name] ? ` srcset="${SRCSET[name]}"` : '';
  return `<img src="/img/${name}.webp"${srcset} alt="${esc(alt)}" width="${w}" height="${h}"${cls ? ` class="${cls}"` : ''}${srcset ? ` sizes="${sizes}"` : ''} ${eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"'}>`;
};

const ICONS = {
  hole: '<path d="M4 4h16v16H4z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 9l2 1 1-2 2 2 1 3-2 1-1 2-3-2-1-3z" fill="currentColor"/>',
  drop: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 15a3 3 0 0 0 3 3" stroke="currentColor" stroke-width="2" fill="none"/>',
  texture: '<circle cx="6" cy="6" r="1.6" fill="currentColor"/><circle cx="12" cy="7" r="1.2" fill="currentColor"/><circle cx="18" cy="5" r="1.6" fill="currentColor"/><circle cx="8" cy="12" r="1.3" fill="currentColor"/><circle cx="15" cy="12" r="1.7" fill="currentColor"/><circle cx="5" cy="18" r="1.4" fill="currentColor"/><circle cx="12" cy="18" r="1.6" fill="currentColor"/><circle cx="19" cy="17" r="1.2" fill="currentColor"/>',
  ceiling: '<path d="M3 6h18M5 6v2M9 6v3M13 6v2M17 6v3M21 6v2" stroke="currentColor" stroke-width="2" fill="none"/><path d="M6 20l3-7h6l3 7" fill="none" stroke="currentColor" stroke-width="2"/>',
  board: '<rect x="3" y="4" width="8" height="16" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13" y="4" width="8" height="16" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 8v1M7 15v1M17 8v1M17 15v1" stroke="currentColor" stroke-width="2"/>',
  check: '<path d="M5 12l4 4L19 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  phone: '<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor"/>',
  pin: '<path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fill="currentColor"/>',
  clock: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="2" fill="none"/>',
};
const icon = (n, s = 24) => `<svg class="ico" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

// ---------- schema ----------
const BIZ_ID = `${SITE}/#business`;
const business = () => {
  const b = {
    '@type': 'Organization',
    '@id': BIZ_ID,
    name: C.businessName,
    url: SITE + '/',
    image: `${SITE}/img/og-hb-drywall-repair.jpg`,
    logo: `${SITE}/logo.png`,
    description: 'Free referral service that connects Huntington Beach homeowners with independent, licensed local drywall contractors for repair, water damage, texture matching, popcorn ceiling removal and installation.',
    address: { '@type': 'PostalAddress', addressLocality: C.city, addressRegion: C.region, postalCode: C.postalCode, addressCountry: 'US' },
    areaServed: [
      { '@type': 'City', name: 'Huntington Beach', sameAs: 'https://en.wikipedia.org/wiki/Huntington_Beach,_California' },
      ...areas.nearby.map((a) => ({ '@type': 'City', name: a.name, sameAs: a.wiki })),
    ],
  };
  if (telHref) b.telephone = telHref.replace('tel:', '');
  if (C.email) b.email = C.email;
  if (telHref || C.email) {
    b.contactPoint = { '@type': 'ContactPoint', contactType: 'customer service', areaServed: 'US-CA', availableLanguage: 'English' };
    if (telHref) b.contactPoint.telephone = b.telephone;
    if (C.email) b.contactPoint.email = C.email;
  }
  return b;
};
const faqSchema = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
const breadcrumb = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(path) })),
});

// ---------- partials ----------
const phoneSlot = (cls = '') => telHref
  ? `<a class="phone ${cls}" href="${telHref}" data-track="call">${icon('phone', 18)}<span>${esc(C.phone)}</span></a>`
  : `<a class="phone ${cls}" href="${Q}" data-phone-slot>${icon('phone', 18)}<span>Request a call back</span></a>`;

const logo = `<a class="logo" href="/" aria-label="${esc(C.businessName)} home">
  <svg width="42" height="42" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="6" fill="#f26b1d"/><path d="M9 35h30" stroke="#0e2240" stroke-width="4"/><path d="M14 30l14-16 6 5-14 16z" fill="#fff"/><path d="M31 15l4-5" stroke="#0e2240" stroke-width="4" stroke-linecap="round"/></svg>
  <span><b>HB DRYWALL</b><small>REPAIR · HUNTINGTON BEACH</small></span>
</a>`;

const header = (active = '') => `
<a class="skip" href="#main">Skip to content</a>
<div class="topbar"><div class="wrap">
  <span class="tb-left">${icon('pin', 16)} Huntington Beach &amp; the OC coast <span class="sep">|</span> ${icon('check', 16)} Free estimates from local pros</span>
  <!-- PHONE SLOT: set "phone" in site.config.json and rebuild -->
  ${phoneSlot('tb-phone')}
</div></div>
<header class="site-header"><div class="wrap nav">
  ${logo}
  <nav aria-label="Main">
    <button class="nav-toggle" aria-expanded="false" aria-controls="nav-menu"><span></span><span></span><span></span><span class="sr">Menu</span></button>
    <ul id="nav-menu">
      <li class="has-sub"><a href="/#services"${active === 'services' ? ' aria-current="page"' : ''}>Services</a>
        <ul>${services.map((s) => `<li><a href="/${s.slug}/">${esc(s.short)}</a></li>`).join('')}</ul></li>
      <li><a href="/${costGuide.slug}/">Pricing</a></li>
      <li><a href="/#area">Service Area</a></li>
      <li><a href="/#faq">FAQ</a></li>
      <li><a class="btn btn-sm" href="${Q}">Free Estimate</a></li>
    </ul>
  </nav>
</div></header>`;

const CONSENT = `By tapping “Get My Free Estimate,” you agree that ${C.businessName} may share your request with a local drywall contractor, and that they may call or text you about your project at the number you entered, including by automated means. Consent isn’t a condition of any purchase. Msg & data rates may apply.`;
const quoteForm = (id, page) => `
<form class="quote-form" id="${id}" data-lead-form novalidate>
  <div class="f-row"><label for="${id}-name">Your name</label><input id="${id}-name" name="name" autocomplete="name" required maxlength="80" placeholder="First & last name"></div>
  <div class="f-row"><label for="${id}-phone">Phone number</label><input id="${id}-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required maxlength="20" placeholder="(714) 555-0100"></div>
  <div class="f-row"><label for="${id}-msg">What needs done?</label><textarea id="${id}-msg" name="message" rows="3" required maxlength="1500" placeholder="e.g. Doorknob hole in hallway, orange peel texture"></textarea></div>
  <div class="hp" aria-hidden="true"><label for="${id}-website">Leave this empty</label><input id="${id}-website" name="website" tabindex="-1" autocomplete="off"></div>
  <input type="hidden" name="page" value="${esc(page)}">
  ${C.turnstileSiteKey ? `<div class="cf-turnstile" data-sitekey="${esc(C.turnstileSiteKey)}" data-size="flexible"></div>` : ''}
  <button class="btn btn-block" type="submit">Get My Free Estimate</button>
  <p class="f-note" role="status" aria-live="polite">Free and no obligation. No spam.</p>
  <p class="f-consent">${CONSENT} <a href="/terms/">Terms</a> · <a href="/privacy/">Privacy</a></p>
</form>`;

const mobileBar = () => `<div class="mobile-bar">${telHref ? `<a href="${telHref}" class="mb-call" data-track="call">${icon('phone', 18)} Call</a>` : ''}<a href="${Q}" class="mb-quote">Free Estimate</a></div>`;

const footer = () => `
<footer class="site-footer"><div class="wrap f-grid">
  <div>
    ${logo}
    <p>Free estimates from local drywall pros for patching, water damage repair, texture matching, popcorn ceiling removal and installation in Huntington Beach and nearby Orange County cities.</p>
  </div>
  <div itemscope itemtype="https://schema.org/PostalAddress">
    <h2 class="f-h">Contact</h2>
    <p><b>${esc(C.businessName)}</b><br><span itemprop="addressLocality">${esc(C.city)}</span>, <span itemprop="addressRegion">${esc(C.region)}</span> <span itemprop="postalCode">${esc(C.postalCode)}</span></p>
    <p>${telHref ? `<a href="${telHref}">${esc(C.phone)}</a>` : `<a href="${Q}">Request a call back</a>`}${C.email ? `<br><a href="mailto:${esc(C.email)}">${esc(C.email)}</a>` : ''}</p>
  </div>
  <div>
    <h2 class="f-h">Services</h2>
    <ul>${services.map((s) => `<li><a href="/${s.slug}/">${esc(s.short)}</a></li>`).join('')}<li><a href="/${costGuide.slug}/">Drywall Repair Cost</a></li></ul>
  </div>
  <div>
    <h2 class="f-h">Service area</h2>
    <p>Huntington Beach ${areas.zips.join(', ')} · ${areas.nearby.map((a) => a.name).join(' · ')}</p>
  </div>
</div>
<div class="wrap f-disclose"><p>${esc(C.businessName)} is a free referral service that connects homeowners with independent, licensed contractors. We do not perform construction work. Contractors may pay a fee for referrals. Always confirm a contractor’s CSLB license at cslb.ca.gov before hiring.</p></div>
<div class="wrap f-bottom"><span>© ${new Date().getFullYear()} ${esc(C.businessName)}. All rights reserved.</span><span><a href="/terms/">Terms</a> · <a href="/privacy/">Privacy</a> · <a href="/privacy/#do-not-sell">Do Not Sell or Share My Info</a></span></div>
</footer>
${mobileBar()}`;

// ---------- layout ----------
const layout = ({ path, title, description, body, schema = [], preload, noindex = false, hasForm = true, ogImage = '/img/og-hb-drywall-repair.jpg' }) => {
  Q = hasForm ? '#quote' : '/#quote';
  const canonical = url(path);
  const graph = { '@context': 'https://schema.org', '@graph': [
    business(),
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: SITE + '/', name: C.businessName, publisher: { '@id': BIZ_ID }, inLanguage: 'en-US' },
    { '@type': 'WebPage', '@id': canonical + '#webpage', url: canonical, name: title, description, isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': BIZ_ID }, inLanguage: 'en-US', datePublished: PUBLISHED, dateModified: TODAY, primaryImageOfPage: { '@type': 'ImageObject', url: SITE + ogImage } },
    ...schema,
  ] };
  return `<!DOCTYPE html>
<html lang="en-US">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '' : `<link rel="canonical" href="${canonical}">`}
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="theme-color" content="#0e2240">
${C.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(C.googleSiteVerification)}">` : ''}
${C.bingSiteVerification ? `<meta name="msvalidate.01" content="${esc(C.bingSiteVerification)}">` : ''}
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(C.businessName)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}"><meta property="og:image" content="${SITE}${ogImage}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Drywall finisher applying joint compound with a taping knife"><meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${SITE}${ogImage}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/barlow-condensed-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/barlow-400.woff2" as="font" type="font/woff2" crossorigin>
${preload ? `<link rel="preload" as="image" href="/img/${preload}.webp"${SRCSET[preload] ? ` imagesrcset="${SRCSET[preload]}" imagesizes="100vw"` : ''} fetchpriority="high">` : ''}
<link rel="stylesheet" href="/css/site.css?v=${CSS_V}">
<script type="application/ld+json">${JSON.stringify(graph)}</script>
</head>
<body>
${header()}
<main id="main">
${body}
</main>
${footer()}
<script type="application/json" id="hb-config">${JSON.stringify({ endpoint: C.leadEndpoint, src: C.sourceTag, phone: C.phone })}</script>
<script src="/js/site.js?v=${JS_V}" defer></script>
${C.turnstileSiteKey ? '<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>' : ''}
</body>
</html>`;
};

// ---------- sections ----------
const faqBlock = (faqs, heading = 'Frequently asked questions') => `
<section class="section faq" id="faq"><div class="wrap narrow">
  <h2 class="h-section reveal">${heading}</h2>
  ${faqs.map(([q, a]) => `<details class="reveal"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
</div></section>`;

const ctaBand = (page) => `
<section class="section cta-band" id="quote"><div class="wrap cta-grid">
  <div class="reveal">
    <p class="eyebrow">Free estimates · Huntington Beach</p>
    <h2 class="h-section light">Tell us what needs fixing. A local pro takes it from there.</h2>
    <ul class="ticks">
      <li>${icon('check', 18)} Quick call back with a price or a time to come look</li>
      <li>${icon('check', 18)} Have photos? A wide shot plus a close-up with a tape measure gets you a price fastest</li>
      <li>${icon('check', 18)} Free and no obligation. Small jobs welcome.</li>
    </ul>
    ${telHref ? `<p class="cta-call">Rather talk? <a href="${telHref}" data-track="call">${esc(C.phone)}</a></p>` : ''}
  </div>
  <div class="form-card reveal">
    <h3>Get your free estimate</h3>
    ${quoteForm('quote-bottom', page)}
  </div>
</div></section>`;

const serviceCards = (exclude) => services.filter((s) => s.slug !== exclude).map((s) => `
  <a class="svc-card reveal" href="/${s.slug}/">
    <div class="svc-img">${img(s.img, s.alt, { sizes: '(min-width: 900px) 33vw, 100vw' })}</div>
    <div class="svc-body"><span class="svc-ico">${icon(s.icon, 26)}</span><h3>${s.short}</h3><p>${s.blurb}</p><span class="more">Learn more →</span></div>
  </a>`).join('');

// ---------- home ----------
const home = () => {
  Q = '#quote';
  const body = `
<section class="hero">
  <div class="hero-bg">${img('hero-drywall-mud-trowel', 'Drywall finisher applying joint compound with a taping knife and trowel', { eager: true, sizes: '100vw' })}</div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">Huntington Beach, CA · Free estimates</p>
      <h1>Drywall Repair in <span class="swipe">Huntington Beach</span></h1>
      <p class="lede">Get a free estimate for drywall patching, sheetrock repair and ceiling repair in Huntington Beach. Tell us about the holes, cracks or water damage, and a local drywall pro will reach out with a price.</p>
      <ul class="ticks">
        <li>${icon('check', 18)} Matched with a licensed local drywall pro</li>
        <li>${icon('check', 18)} Orange peel, knockdown &amp; smooth texture matching</li>
        <li>${icon('check', 18)} Free estimate, no obligation to hire</li>
      </ul>
      <div class="hero-ctas"><a class="btn" href="#quote-hero">Get a Free Estimate</a>${phoneSlot('btn btn-ghost')}</div>
    </div>
    <div class="form-card hero-form" id="quote-hero-card">
      <h2 class="h-card">Free drywall estimate</h2>
      <p class="sub">Name, number, and what needs done. Takes 30 seconds.</p>
      ${quoteForm('quote-hero', '/')}
    </div>
  </div>
</section>

<section class="trust"><div class="wrap trust-grid">
  <div>${icon('check', 22)}<b>Free estimates</b><span>No cost, no obligation</span></div>
  <div>${icon('texture', 22)}<b>Texture matched</b><span>Patches that disappear</span></div>
  <div>${icon('clock', 22)}<b>Licensed pros</b><span>Local Huntington Beach contractors</span></div>
  <div>${icon('pin', 22)}<b>Local to HB</b><span>92646 · 92647 · 92648 · 92649</span></div>
</div></section>

<section class="section" id="services"><div class="wrap">
  <p class="eyebrow center reveal">Drywall services</p>
  <h2 class="h-section center reveal">Drywall services for Huntington Beach homes</h2>
  <p class="intro center reveal">Looking for a drywall contractor near you in Huntington Beach? From a single doorknob hole or drywall patch to re-drywalling a garage, tell us what you need and get matched with a local pro who does that work.</p>
  <div class="svc-grid">${serviceCards()}
    <a class="svc-card svc-cta reveal" href="#quote"><div class="svc-body"><h3>Not sure what you need?</h3><p>Describe the damage and a local pro will tell you the fix and the price. No obligation.</p><span class="btn btn-sm">Ask for an estimate</span></div></a>
  </div>
</div></section>

<section class="section split dark"><div class="wrap split-grid">
  <div class="split-img reveal">${img('mixing-joint-compound', 'Mixing joint compound with a drill paddle before patching a wall', { sizes: '(min-width: 900px) 40vw, 100vw' })}</div>
  <div class="reveal">
    <p class="eyebrow">How it works</p>
    <h2 class="h-section light">From damaged wall to paint-ready</h2>
    <ol class="steps">
      <li><b>Tell us what needs done.</b> Your name, number and a quick description. It takes 30 seconds.</li>
      <li><b>Get matched with a local pro.</b> A licensed drywall contractor near you calls you back, often pricing it from photos or a quick visit.</li>
      <li><b>Get a written price.</b> Agree on price, scope and finish level with the contractor before any work starts. No obligation to hire.</li>
      <li><b>Patched, textured, paint-ready.</b> Damaged board cut out or patched, taped, mudded, sanded, texture-matched and primed.</li>
    </ol>
  </div>
</div></section>

<section class="section" id="cost"><div class="wrap cost-grid">
  <div class="reveal">
    <p class="eyebrow">Pricing</p>
    <h2 class="h-section">How much does drywall repair cost in Huntington Beach?</h2>
    <p>Most repairs for holes, cracks and small water-damaged sections in Huntington Beach cost between <b>$150 and $1,100</b>, depending on the size of the damage, the texture, and whether the board has to be replaced. As of December 2026, Angi listed the <a href="https://www.angi.com/companylist/us/ca/huntington-beach/drywall.htm" rel="nofollow noopener" target="_blank">average Huntington Beach drywall repair</a> at about $585. Here’s what typical jobs run:</p>
    <ul class="price-list">
      <li><span>Nail pops, dings & small holes</span><b>$150 – $300</b></li>
      <li><span>Doorknob-size hole, patched & textured</span><b>$175 – $350</b></li>
      <li><span>Multiple holes or larger patch (up to 2 ft)</span><b>$300 – $650</b></li>
      <li><span>Water-damaged section replaced</span><b>$500 – $1,100</b></li>
      <li><span>Popcorn ceiling removal, per sq ft</span><b>$2.50 – $5.00</b></li>
    </ul>
    <p class="fine">Typical ranges, not a quote. The contractor sets your exact price after seeing photos or the wall. Painting is usually extra.</p>
    <p><a class="more" href="/${costGuide.slug}/">See the full drywall pricing guide →</a></p>
  </div>
  <figure class="cost-img reveal">${img('paint-roller-finish', 'Paint roller applying primer over a finished drywall repair', { sizes: '(min-width: 900px) 40vw, 100vw' })}<figcaption>A finished repair should be primed and paint-ready.</figcaption></figure>
</div></section>

<section class="section gallery-sec"><div class="wrap">
  <p class="eyebrow center reveal">What the work involves</p>
  <h2 class="h-section center reveal">Repairs, remodels and new drywall</h2>
  <div class="gallery">
    <figure class="g1 reveal">${img('garage-drywall-taped', 'Garage interior with new drywall hung, taped and first coat of mud', { sizes: '(min-width: 900px) 60vw, 100vw' })}<figcaption>Garage drywall, taped and mudded</figcaption></figure>
    <figure class="g2 reveal">${img('damaged-wall-texture', 'Damaged wall surface with peeling texture before repair', { sizes: '(min-width: 900px) 30vw, 100vw' })}<figcaption>Damaged wall, before repair</figcaption></figure>
    <figure class="g3 reveal">${img('metal-framing-drywall-install', 'Remodel with metal stud framing and drywall sheets ready to hang', { sizes: '(min-width: 900px) 30vw, 100vw' })}<figcaption>Remodel drywall install</figcaption></figure>
    <figure class="g4 reveal">${img('finished-living-room', 'Bright living room with smooth, freshly finished walls', { sizes: '(min-width: 900px) 30vw, 100vw' })}<figcaption>The goal: you can’t find the patch</figcaption></figure>
  </div>
  <p class="fine center">Representative stock photos of drywall work.</p>
</div></section>

<section class="section local" id="area">
  <div class="local-bg">${img('huntington-beach-pier', 'Huntington Beach Pier at sunrise from the water', { sizes: '100vw' })}</div>
  <div class="wrap local-grid">
    <div class="local-card reveal">
      <p class="eyebrow">Service area</p>
      <h2 class="h-section">Drywall repair across Huntington Beach and the OC coast</h2>
      <p>Get drywall help anywhere in Surf City, from 1960s tract homes off Goldenwest Street to newer coastal builds and waterfront homes in Huntington Harbour. With coastal humidity, aging plumbing and homes that move a little with the seasons, water stains, recurring cracks and popcorn ceilings are the most common problems here, and they’re exactly what local drywall pros fix.</p>
      <div class="area-cols">
        <div><h3>Huntington Beach</h3><ul>${areas.neighborhoods.map((n) => `<li>${n}</li>`).join('')}</ul></div>
        <div><h3>Nearby cities</h3><ul>${areas.nearby.map((a) => `<li>${a.name}</li>`).join('')}</ul><h3>ZIP codes</h3><p>${areas.zips.join(' · ')}</p></div>
      </div>
    </div>
  </div>
</section>

${faqBlock(homeFaqs, 'Drywall repair questions, answered')}
${ctaBand('/')}
`;
  return layout({
    path: '/',
    title: 'Drywall Repair Huntington Beach, CA | HB Drywall Repair',
    description: 'Drywall patch and repair in Huntington Beach, CA: holes, cracks, water damage, texture matching and ceiling repair. Written prices, free estimates.',
    preload: 'hero-drywall-mud-trowel',
    schema: [faqSchema(homeFaqs)],
    body,
  });
};

// ---------- service page ----------
const servicePage = (s) => {
  Q = '#quote';
  const p = servicePages[s.slug];
  const path = `/${s.slug}/`;
  const body = `
<section class="page-hero">
  <div class="hero-bg">${img(p.hero, `${s.short} in Huntington Beach`, { eager: true, sizes: '100vw' })}</div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/#services">Services</a> / <span aria-current="page">${s.short}</span></nav>
      <h1>${p.h1}</h1>
      <p class="lede">${p.lede}</p>
      <div class="hero-ctas"><a class="btn" href="#quote">Get a Free Estimate</a>${phoneSlot('btn btn-ghost')}</div>
    </div>
  </div>
</section>
<div class="wrap content-grid">
  <article class="prose">
    <section class="answer-box reveal"><h2>Quick answer</h2><p>${p.answer}</p></section>
    ${p.sections.map((sec) => `<section class="reveal"><h2>${sec.h2}</h2>${sec.list ? `<ul class="ticks ticks-ink">${sec.list.map((li) => `<li>${icon('check', 18)} ${li}</li>`).join('')}</ul>` : ''}${sec.html || ''}</section>`).join('')}
    <p class="reveal"><a class="more" href="/${costGuide.slug}/">Compare all drywall repair prices in Huntington Beach →</a></p>
  </article>
  <aside class="sidebar">
    <div class="form-card sticky">
      <h2 class="h-card">Free ${s.short.toLowerCase()} estimate</h2>
      <p class="sub">Huntington Beach & nearby. Quick reply.</p>
      ${quoteForm('quote-side', path)}
    </div>
  </aside>
</div>
${faqBlock(p.faqs, `${s.short}: common questions`)}
<section class="section related"><div class="wrap">
  <h2 class="h-section center">Other drywall services in Huntington Beach</h2>
  <div class="svc-grid">${serviceCards(s.slug)}</div>
</div></section>
${ctaBand(path)}`;
  return layout({
    path,
    title: p.title,
    description: p.description,
    preload: p.hero,
    ogImage: '/img/og-hb-drywall-repair.jpg',
    schema: [
      breadcrumb([['Home', '/'], [s.short, path]]),
      { '@type': 'Service', '@id': url(path) + '#service', name: p.h1, serviceType: p.serviceType, description: p.answer, image: `${SITE}/img/${p.hero}.webp`, broker: { '@id': BIZ_ID }, areaServed: { '@type': 'City', name: 'Huntington Beach', sameAs: 'https://en.wikipedia.org/wiki/Huntington_Beach,_California' }, url: url(path) },
      faqSchema(p.faqs),
    ],
    body,
  });
};

// ---------- pricing guide ----------
const guidePage = (g) => {
  Q = '#quote';
  const path = `/${g.slug}/`;
  const byService = Object.fromEntries(services.map((s) => [s.slug, s.short]));
  const body = `
<section class="page-hero">
  <div class="hero-bg">${img(g.hero, 'Primer being rolled over a finished drywall repair', { eager: true, sizes: '100vw' })}</div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <span aria-current="page">${g.short}</span></nav>
      <h1>${g.h1}</h1>
      <p class="lede">${g.lede}</p>
      <div class="hero-ctas"><a class="btn" href="#quote">Get Your Exact Price</a>${phoneSlot('btn btn-ghost')}</div>
    </div>
  </div>
</section>
<div class="wrap content-grid">
  <article class="prose">
    <section class="answer-box reveal"><h2>Quick answer</h2><p>${g.answer}</p></section>
    <section class="reveal"><h2>Drywall repair prices by job</h2>
      <div class="table-wrap"><table class="price-table"><thead><tr><th scope="col">Job</th><th scope="col">Typical price</th><th scope="col">Service</th></tr></thead><tbody>
      ${g.table.map(([job, price, slug]) => `<tr><td>${job}</td><td><b>${price}</b></td><td><a href="/${slug}/">${byService[slug]}</a></td></tr>`).join('')}
      </tbody></table></div>
      <p class="fine">Typical Huntington Beach ranges as of ${TODAY_LONG}. Not a quote: the contractor sets your price after seeing photos or the wall.</p>
    </section>
    ${g.sections.map((sec) => `<section class="reveal"><h2>${sec.h2}</h2>${sec.list ? `<ul class="ticks ticks-ink">${sec.list.map((li) => `<li>${icon('check', 18)} <span>${li}</span></li>`).join('')}</ul>` : ''}${sec.html || ''}</section>`).join('')}
  </article>
  <aside class="sidebar">
    <div class="form-card sticky">
      <h2 class="h-card">Get your exact price</h2>
      <p class="sub">Tell us what needs done. Free, no obligation.</p>
      ${quoteForm('quote-side', path)}
    </div>
  </aside>
</div>
${faqBlock(g.faqs, 'Drywall pricing questions')}
<section class="section related"><div class="wrap">
  <h2 class="h-section center">Drywall services in Huntington Beach</h2>
  <div class="svc-grid">${serviceCards()}</div>
</div></section>
${ctaBand(path)}`;
  return layout({
    path, title: g.title, description: g.description, preload: g.hero,
    schema: [
      breadcrumb([['Home', '/'], [g.short, path]]),
      { '@type': 'Article', '@id': url(path) + '#article', headline: g.h1, description: g.description, datePublished: PUBLISHED, dateModified: TODAY, author: { '@id': BIZ_ID }, publisher: { '@id': BIZ_ID }, image: `${SITE}/img/${g.hero}.webp`, mainEntityOfPage: { '@id': url(path) + '#webpage' } },
      faqSchema(g.faqs),
    ],
    body,
  });
};

// ---------- simple pages ----------
const simplePage = ({ path, title, description, h1, html, noindex }) => layout({
  path, title, description, noindex, hasForm: false,
  body: `<section class="section"><div class="wrap narrow prose"><h1 class="h-section">${h1}</h1>${html}</div></section>`,
});

const thankYou = simplePage({
  path: '/thank-you/', noindex: true,
  title: 'Thanks! We got your request | HB Drywall Repair',
  description: 'Your drywall estimate request was received.',
  h1: 'Thanks, we got your request.',
  html: `<p class="lede lede-ink">A local drywall pro will reach out shortly to talk about your project. If you have photos of the damage, have them handy. It helps them give you a price faster.</p><p>Before you hire anyone for a job over $1,000, ask for their CSLB license number and check it free at <a href="https://www.cslb.ca.gov/" rel="noopener" target="_blank">cslb.ca.gov</a>.</p><p><a class="btn" href="/">Back to home</a></p>`,
});

const contactLine = C.email ? `email <a href="mailto:${esc(C.email)}">${esc(C.email)}</a>` : 'send a request through our estimate form with “Privacy request” in the description';
const privacy = simplePage({
  path: '/privacy/',
  title: 'Privacy Policy | HB Drywall Repair',
  description: 'How HB Drywall Repair collects, uses and shares the information you send through our estimate form.',
  h1: 'Privacy Policy',
  html: `<p>Last updated ${TODAY_LONG}.</p>
<p>${esc(C.businessName)} is a free referral service. We connect homeowners with independent drywall contractors. We are not a contractor.</p>
<h2>What we collect</h2><p>When you request an estimate we collect the name, phone number and project description you type into the form, the page you sent it from, how you found the site (such as a search ad or referral link), the consent text shown to you, and basic technical data (browser and IP address) used to block spam.</p>
<h2>How we use and share it</h2><p>We share your request with one or more independent contractors who serve your area so they can contact you and give you a quote. Contractors may pay us for these referrals. Under California law, that can count as a “sale” or “sharing” of personal information. We don’t sell your information to anyone else, and we don’t add you to marketing lists.</p>
<h2 id="do-not-sell">Do Not Sell or Share My Personal Information</h2><p>You can tell us not to share your information with contractors at any time. To opt out, ${contactLine}. Requests from the opt-out take effect for any future sharing.</p>
<h2>How long we keep it</h2><p>Estimate requests are kept for up to two years, then deleted. Ask us to delete yours sooner at any time.</p>
<h2>Spam protection</h2><p>Our form may use Cloudflare Turnstile to tell people from bots. Cloudflare’s privacy policy applies to that check.</p>
<h2>Your California privacy rights</h2><p>California residents can ask what personal information we hold about them, ask us to correct or delete it, and opt out of its sale or sharing. We won’t treat you differently for using these rights. To make a request, ${contactLine}.</p>`,
});

const terms = simplePage({
  path: '/terms/',
  title: 'Terms of Use | HB Drywall Repair',
  description: 'Terms of use for HB Drywall Repair, a free referral service connecting Huntington Beach homeowners with independent, licensed drywall contractors.',
  h1: 'Terms of Use',
  html: `<p>Last updated ${TODAY_LONG}.</p>
<h2>A referral service, not a contractor</h2><p>${esc(C.businessName)} connects homeowners with independent drywall contractors. We do not perform, supervise or guarantee any construction work. Any estimate, contract, payment, warranty or work is strictly between you and the contractor you choose.</p>
<h2>Free for homeowners</h2><p>Requesting an estimate is free and you are never obligated to hire anyone. Contractors may pay us a fee for referrals.</p>
<h2>Do your own checks</h2><p>We ask the contractors we refer to be licensed, but we can’t guarantee their work, licensing or insurance at any given time. In California, work over $1,000 in labor and materials requires a contractor licensed by the CSLB. Check any license for free at <a href="https://www.cslb.ca.gov/" rel="noopener" target="_blank">cslb.ca.gov</a>, ask for proof of insurance, and get the price and scope in writing.</p>
<h2>Prices on this site</h2><p>Prices shown are typical ranges for general information only. They are not quotes or offers. Your price is set by the contractor.</p>
<h2>Calls and texts</h2><p>By submitting a request you agree that we and a contractor we match you with may call or text you about your project at the number you provide, including by automated means. Reply STOP to any text to opt out. Consent is not a condition of any purchase.</p>
<h2>Limitation of liability</h2><p>To the extent the law allows, ${esc(C.businessName)} is not liable for any work performed by, or any dispute with, a contractor you are referred to.</p>`,
});

const notFound = layout({
  path: '/404.html', noindex: true, hasForm: false,
  title: 'Page not found | HB Drywall Repair',
  description: 'This page could not be found.',
  body: `<section class="section"><div class="wrap narrow prose center"><h1 class="h-section">Looks like this page has a hole in it.</h1><p>We couldn’t find that page. Try one of these instead:</p><ul class="links">${services.map((s) => `<li><a href="/${s.slug}/">${esc(s.short)}</a></li>`).join('')}</ul><p><a class="btn" href="/">Go to the home page</a></p></div></section>`,
});

// ---------- write ----------
if (existsSync(OUT)) rmSync(OUT, { recursive: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(ROOT, 'public'), OUT, { recursive: true });
const write = (p, html) => { const f = join(OUT, p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, html); };

write('index.html', home());
for (const s of services) write(`${s.slug}/index.html`, servicePage(s));
write(`${costGuide.slug}/index.html`, guidePage(costGuide));
write('thank-you/index.html', thankYou);
write('privacy/index.html', privacy);
write('terms/index.html', terms);
write('404.html', notFound);

const indexable = ['/', ...services.map((s) => `/${s.slug}/`), `/${costGuide.slug}/`, '/privacy/', '/terms/'];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((p) => `  <url><loc>${url(p)}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *
Allow: /

# AI search crawlers (search inclusion, not training)
User-agent: OAI-SearchBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);
write('llms.txt', `# ${C.businessName}

> Free referral service that connects homeowners in Huntington Beach, California and nearby Orange County cities (${areas.nearby.map((a) => a.name).join(', ')}) with independent, licensed local drywall contractors. ${C.businessName} is not a contractor; the contractor quotes, performs and guarantees the work.${C.phone ? ` Phone: ${C.phone}.` : ''}

Last updated: ${TODAY}

## About
- Business model: free for homeowners; contractors may pay referral fees
- Service area: Huntington Beach ZIPs ${areas.zips.join(', ')} and nearby cities
- Estimate request form: ${SITE}/#quote

## Pricing guide
- [Drywall repair cost in Huntington Beach](${SITE}/${costGuide.slug}/): ${costGuide.answer.replace(/<[^>]+>/g, '')}

## Typical prices
${costGuide.table.map(([job, price]) => `- ${job}: ${price.replace(/ – /g, '–')}`).join('\n')}

## Services
${services.map((s) => `- [${s.short}](${SITE}/${s.slug}/): ${servicePages[s.slug].answer}`).join('\n')}
`);
console.log(`Built ${indexable.length + 2} pages -> dist/`);
