// Shared content components + structured-data helpers.
import { SITE, SOLUTIONS, statusLabel } from './nav.mjs';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ── page hero (inner pages) ──
export function phero({ eyebrow, h1, lead, extra = '' }) {
  return `<section class="phero">
  <div>
    ${eyebrow ? `<div class="phero-k">${eyebrow}</div>` : ''}
    <h1>${h1}</h1>
  </div>
  <div>
    ${lead ? `<p class="phero-l">${lead}</p>` : ''}
    ${extra}
  </div>
</section>`;
}

export const statusPill = (status) =>
  `<span class="st ${status}">${statusLabel(status)}</span>`;

// ── generic section ──
export function section({ h2, sub, body }) {
  return `<section class="wrap">
  ${h2 ? `<h2 class="h2">${h2}</h2>` : ''}
  ${sub ? `<p class="sub">${sub}</p>` : ''}
  ${body || ''}
</section>`;
}

// ── card grid ──
export function cardGrid(cards, cols = 3) {
  return `<div class="grid${cols}">${cards.map(cardHtml).join('')}</div>`;
}
export function cardHtml({ title, body, tags, link, level = 3 }) {
  return `<div class="card">
  <h${level} class="card-t">${title}</h${level}>
  <div class="card-d">${body}</div>
  ${tags ? `<div class="tagrow">${tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>` : ''}
  ${link ? `<a class="card-link" href="${link[1]}">${link[0]}</a>` : ''}
</div>`;
}

// ── value list (solutions) ──
export function vlist(items) {
  return `<ul class="vlist">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
}

// ── CTA band ──
export function ctaBand({ h2, p, cta = ['Book a demo', '/contact/'] }) {
  return `<section class="cta-band">
  <h2>${h2}</h2>
  <div><p>${p}</p>
  <a class="btn-xl mark" href="${cta[1]}">${cta[0]}</a></div>
</section>`;
}

// ── languages: the same request in many languages ──
// [letter, language, lang code, "My card is blocked", tile colour]
const SCRIPTS = [
  ['अ', 'Hindi', 'hi', 'मेरा कार्ड ब्लॉक हो गया है', 'red'],
  ['அ', 'Tamil', 'ta', 'என் கார்டு பிளாக் ஆகிவிட்டது', 'yel'],
  ['a', 'English', 'en', 'My card is blocked', 'ink'],
  ['অ', 'Bengali', 'bn', 'আমার কার্ড ব্লক হয়ে গেছে', 'teal'],
  ['అ', 'Telugu', 'te', 'నా కార్డ్ బ్లాక్ అయింది', 'pink'],
  ['ಅ', 'Kannada', 'kn', 'ನನ್ನ ಕಾರ್ಡ್ ಬ್ಲಾಕ್ ಆಗಿದೆ', 'teal'],
  ['അ', 'Malayalam', 'ml', 'എന്റെ കാർഡ് ബ്ലോക്ക് ആയി', 'red'],
  ['ਅ', 'Punjabi', 'pa', 'ਮੇਰਾ ਕਾਰਡ ਬਲਾਕ ਹੋ ਗਿਆ ਹੈ', 'yel'],
  ['અ', 'Gujarati', 'gu', 'મારું કાર્ડ બ્લોક થઈ ગયું છે', 'ink'],
  ['ଅ', 'Odia', 'or', 'ମୋ କାର୍ଡ ବ୍ଲକ ହୋଇଯାଇଛି', 'yel'],
  ['म', 'Marathi', 'mr', 'माझे कार्ड ब्लॉक झाले आहे', 'pink'],
  ['aअ', 'Hinglish', 'hi', 'Mera card block हो गया है', 'red'],
];
// Google Fonts sends only the characters named in text=, so ten scripts stay a small download.
// layout.mjs links this on pages that contain the phrases or the letter tiles.
export const SCRIPT_FONTS = 'https://fonts.googleapis.com/css2?' +
  ['Latin', 'Devanagari', 'Tamil', 'Bangla', 'Telugu', 'Kannada', 'Malayalam', 'Gurmukhi', 'Gujarati', 'Odia'].map((f) => `family=Anek+${f}:wght@500`).join('&') +
  '&display=swap&text=' + encodeURIComponent([...new Set(SCRIPTS.map((x) => x[0] + x[3]).join(''))].sort().join(''));

// One phrase shows at a time (app.js); without scripts all of them are listed.
const SPOKEN = ['Hinglish', 'Hindi', 'Tamil', 'Bengali', 'Telugu', 'Kannada', 'Marathi', 'English'].map((n) => SCRIPTS.find((x) => x[1] === n));
export const languageSection = () => `<section class="talk" id="languages">
  <img src="/assets/photo/caller.webp" width="1100" height="733" loading="lazy" alt="A customer smiling on a phone call in their kitchen">
  <div class="talk-t">
    <h2>Customers switch languages mid-sentence. We keep up</h2>
    <ul class="phr">${SPOKEN.map(([, n, l, p]) => `<li><span class="sr">${n}: </span><span lang="${l}">${p}</span></li>`).join('')}</ul>
    <div class="phr-n" role="group" aria-label="Choose a language" hidden>${SPOKEN.map(([, n]) => `<button type="button" aria-pressed="false">${n}</button>`).join('')}<button type="button" class="phr-p" id="phrase-pause">Pause</button></div>
    <p>40+ languages are detected automatically, and the scorecard stays the same whichever one was spoken.</p>
  </div>
</section>`;

// ── solutions as colour tiles with a photograph (home, solutions hub) ──
const SOLUTION_LINES = {
  'contact-center': 'Coach every agent from the calls they actually took.', bpo: 'Separate scorecards and reports for every client.',
  enterprise: 'Roles, single sign-on and one standard across regions.', government: 'Multilingual service with a clear record of every decision.',
};
const SOLUTION_COLOURS = { 'contact-center': 'mi', bpo: 'ye', enterprise: 'bl', government: 'pi' };
export const solutionTiles = () => `<div class="sols">${SOLUTIONS.map((s) => `<a class="sol c-${SOLUTION_COLOURS[s.slug]}" href="/solutions/${s.slug}/"><img src="/assets/photo/${s.slug}-s.webp" width="900" height="600" loading="lazy" alt=""><span><b>${s.name}</b><em>${SOLUTION_LINES[s.slug]}</em></span></a>`).join('')}</div>`;

export const scriptStrip = `<div class="tile-strip" aria-hidden="true">${SCRIPTS.slice(0, 11).map(([k, , l, , c]) => `<b class="tile ${c}" lang="${l}">${k}</b>`).join('')}</div>`;

// ── FAQ: renders visible HTML + returns matching FAQPage JSON-LD ──
export function faq(pairs) {
  const html = `<div class="faq">${pairs.map(([q, a]) =>
    `<div class="faq-i"><button class="faq-q" type="button" aria-expanded="false">${q}<span aria-hidden="true">+</span></button><div class="faq-a"><div><p>${a}</p></div></div></div>`
  ).join('')}</div>`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pairs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') },
    })),
  };
  return { html, jsonLd };
}

// ── structured data ──
export const LINKEDIN_URL = 'https://www.linkedin.com/company/polyglotcx/';
export const ORG_ID = SITE + '/#organization';
const ORG_REF = { '@type': 'Organization', '@id': ORG_ID, name: 'PolyglotCX', url: SITE + '/' };
export const orgJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'PolyglotCX',
  url: SITE + '/',
  logo: { '@type': 'ImageObject', url: SITE + '/assets/icon-512.png', width: 512, height: 512 },
  description:
    'AI-powered contact center transformation platform: AI quality management, a softphone and an agent workspace that connect to the telephony and CCaaS you already run. PolyglotCX is a software provider, not a telecommunications carrier.',
  email: 'contactus@polyglotcx.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: 'contactus@polyglotcx.com',
    areaServed: 'Worldwide',
    availableLanguage: ['English'],
  },
  address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' },
  sameAs: [LINKEDIN_URL],
});

export const websiteJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': SITE + '/#website',
  url: SITE + '/',
  name: 'PolyglotCX',
  publisher: ORG_REF,
  inLanguage: 'en',
});

export const softwareAppJsonLd = ({ name, description, url, category = 'BusinessApplication', os = 'Web, iOS, Android' }) => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name,
  description,
  url: SITE + url,
  applicationCategory: category,
  operatingSystem: os,
  provider: ORG_REF,
});

export const webPageJsonLd = ({ name, description, url }) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name,
  description,
  url: SITE + url,
  isPartOf: { '@id': SITE + '/#website' },
  publisher: ORG_REF,
});

export const serviceJsonLd = ({ name, description, url, serviceType }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  serviceType,
  url: SITE + url,
  provider: ORG_REF,
  areaServed: 'Worldwide',
});

// ── product walkthrough video (click-to-play; has voiceover, so never autoplays) ──
export const DEMO_VIDEO = {
  src: '/assets/video/polyglotcx-ai-qa-overview.mp4',
  poster: '/assets/video/polyglotcx-ai-qa-overview-poster.jpg',
  name: 'PolyglotCX AI Quality Management in 73 seconds',
  description: 'How PolyglotCX transcribes every call in any language, scores 100% of calls with evidence, turns evaluations into coaching plans and writes findings back to your CRM.',
  duration: 'PT1M13S',
  uploadDate: '2026-12-13',
};

export function videoBlock({ h2, sub } = {}) {
  const v = DEMO_VIDEO;
  return section({
    h2, sub,
    body: `<figure class="vid-frame">
    <video controls preload="none" playsinline poster="${v.poster}" width="1920" height="1080" aria-label="${esc(v.name)}">
      <source src="${v.src}" type="video/mp4">
      <a href="${v.src}">Download the video</a>
    </video>
  </figure>`,
  });
}

export const videoJsonLd = () => {
  const v = DEMO_VIDEO;
  return {
    '@context': 'https://schema.org', '@type': 'VideoObject',
    name: v.name, description: v.description,
    thumbnailUrl: SITE + v.poster, contentUrl: SITE + v.src,
    uploadDate: v.uploadDate, duration: v.duration,
    publisher: ORG_REF,
  };
};

export const articleJsonLd = ({ headline, description, url, datePublished, dateModified }) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline,
  description,
  url: SITE + url,
  mainEntityOfPage: SITE + url,
  datePublished,
  dateModified: dateModified || datePublished,
  inLanguage: 'en',
  image: SITE + '/assets/og-default.jpg',
  author: ORG_REF,
  publisher: ORG_REF,
  isPartOf: { '@id': SITE + '/#website' },
});
