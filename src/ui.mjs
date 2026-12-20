// Shared content components + structured-data helpers.
import { SITE, statusLabel } from './nav.mjs';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ── page hero (inner pages) ──
export function phero({ eyebrow, h1, lead, extra = '' }) {
  return `<section class="phero">
  <div class="hero-grid-bg" aria-hidden="true"></div>
  <div class="phero-in">
    ${eyebrow ? `<div class="eyebrow">${eyebrow}</div>` : ''}
    <h1>${h1}</h1>
    ${lead ? `<p>${lead}</p>` : ''}
    ${extra}
  </div>
</section>`;
}

export const statusPill = (status) =>
  `<span class="status-pill ${status}">${statusLabel(status)}</span>`;

// ── generic section ──
export function section({ eyebrow, h2, sub, body, style = '' }) {
  return `<section class="wrap"${style ? ` style="${style}"` : ''}>
  ${eyebrow ? `<div class="eyebrow reveal">${eyebrow}</div>` : ''}
  ${h2 ? `<h2 class="h2 reveal">${h2}</h2>` : ''}
  ${sub ? `<p class="sub reveal">${sub}</p>` : ''}
  ${body || ''}
</section>`;
}

// ── card grid ──
export function cardGrid(cards, cols = 3) {
  return `<div class="grid${cols}" style="margin-top:40px">${cards.map(cardHtml).join('')}</div>`;
}
export function cardHtml({ icon, title, body, tags, link }) {
  return `<div class="card reveal">
  ${icon ? `<div class="card-ico" data-ico="${icon}"></div>` : ''}
  <div class="card-t">${title}</div>
  <div class="card-d">${body}</div>
  ${tags ? `<div class="tagrow">${tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>` : ''}
  ${link ? `<a class="card-link" href="${link[1]}">${link[0]} &rarr;</a>` : ''}
</div>`;
}

// ── value list (solutions) ──
export function vlist(items) {
  return `<div class="vlist reveal">${items.map(i => `<div class="vi">${i}</div>`).join('')}</div>`;
}

// ── CTA band ──
export function ctaBand({ h2, p, cta = ['Book a Demo', '/contact/'] }) {
  return `<div class="cta-band reveal">
  <h2>${h2}</h2>
  <p>${p}</p>
  <a class="btn-xl primary" href="${cta[1]}">${cta[0]} &rarr;</a>
</div>`;
}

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

export function videoBlock({ eyebrow, h2, sub, style = '' } = {}) {
  const v = DEMO_VIDEO;
  return section({
    eyebrow, h2, sub, style,
    body: `<figure class="vid-frame reveal">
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
