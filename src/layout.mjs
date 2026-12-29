import { SITE, navHtml, footerHtml, breadcrumbHtml, breadcrumbJsonLd } from './nav.mjs';
import { esc, SCRIPT_FONTS, flow, flowSlim } from './ui.mjs';
import { createHash } from 'node:crypto';

const FONTS =
  'https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@500;600;700&family=Noto+Sans+Devanagari:wght@500;600&display=swap';

// Runs before paint: the legacy hash-route redirect (old SPA links like /#platform).
const HASH_REDIRECT = `<script>(function(){var m={platform:"/products/ai-quality-management/",phone:"/products/softphone/",desktop:"/products/agent-desktop/",products:"/products/",integrations:"/integrations/",pricing:"/pricing/",managed:"/services/managed-services/",services:"/services/",why:"/company/",contact:"/contact/",home:"/"};var h=location.hash.replace('#','');if(h&&m[h])location.replace(m[h]);})();</script>`;

// Content-Security-Policy, as a <meta> tag because GitHub Pages can't send headers. Scripts: our own files,
// plus the inline snippet above and the font onload below, allowed by hash (recomputed on every build, so editing them is safe).
// Google Analytics hosts are allowed, but app.js loads Analytics only after the visitor accepts cookies.
// frame-ancestors, HSTS and X-Frame-Options can't be set from a <meta>: they need real headers.
const FONT_ONLOAD = "this.media='all'";
const sha = (s) => `'sha256-${createHash('sha256').update(s).digest('base64')}'`;
const CSP = [
  "default-src 'self'",
  `script-src 'self' https://www.googletagmanager.com ${sha(HASH_REDIRECT.replace(/^<script>|<\/script>$/g, ''))} 'unsafe-hashes' ${sha(FONT_ONLOAD)}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src https://fonts.gstatic.com",
  "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com https://www.google.com",
  "media-src 'self'",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ');

// JSON-LD is read as plain text, not HTML, so entities such as &rsquo; must become real characters.
// "<" is then written as \u003c so no text can close the <script> tag.
const ENTITIES = {
  nbsp: ' ', quot: '"', lt: '<', gt: '>', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', mdash: '—', ndash: '–',
  middot: '·', rarr: '→', times: '×', hellip: '…', copy: '©', sect: '§', mu: 'μ', check: '✓', amp: '&',
};
const plain = (s) => s
  .replace(/&(#\d+|[a-z]+);/gi, (m, e) => (e[0] === '#' ? String.fromCodePoint(Number(e.slice(1))) : ENTITIES[e] ?? m));
const jsonLdString = (j) => JSON.stringify(j, (k, v) => (typeof v === 'string' ? plain(v) : v)).replace(/</g, '\\u003c');

// route part or page slug → [colour, photograph]
const LOOK = {
  products: ['blue', 'products'], 'ai-quality-management': ['blue', 'products'], softphone: ['pink', 'contact'], 'agent-desktop': ['orange', 'integrations'],
  'realtime-agent-assist': ['green', 'contact-center'], 'case-management': ['yellow', 'resources'], crm: ['ink', 'caller'],
  solutions: ['blue', 'home'], 'contact-center': ['blue', 'contact-center'], bpo: ['yellow', 'bpo'], enterprise: ['orange', 'enterprise'], government: ['green', 'government'],
  services: ['blue', 'services'], integrations: ['blue', 'integrations'], resources: ['blue', 'resources'], company: ['blue', 'home'], contact: ['blue', 'contact'],
};
// What flows in and what comes out, in each page head: five labels, then [small label, result, line colour]
const SCORE = ['Quality score, sample', '87 out of 100', 'green'];
const FLOWS = {
  products: { ins: ['Calls', 'Chats', 'Emails', 'Voice bots', 'Screens'], out: ['Shared by every product', 'One platform', 'blue'] },
  'ai-quality-management': { ins: ['Calls', 'Chats', 'Emails', 'Voice bots', 'IVR'], out: SCORE },
  softphone: { ins: ['Amazon Connect', 'Genesys', 'Dynamics 365', 'Your SIP trunk', 'Customer details'], out: ['Coming soon', 'One softphone', 'pink'] },
  'agent-desktop': { ins: ['Voice', 'Chat', 'Email', 'Tasks', 'Customer history'], out: ['Coming soon', 'One queue', 'orange'] },
  'realtime-agent-assist': { ins: ['Customer&rsquo;s words', 'Agent&rsquo;s words', 'Your procedures', 'Must-say items', 'English and Hindi'], out: ['Right step, sample', 'Block the card first', 'green'] },
  'case-management': { ins: ['Call', 'Transcript', 'Action items', 'Priority', 'Evidence'], out: ['Case, sample', 'Billing, priority 2', 'orange'] },
  crm: { ins: ['Calls', 'Chats', 'Emails', 'Tickets', 'Sentiment'], out: ['On the roadmap', 'One customer record', 'blue'] },
  solutions: { ins: ['Contact centers', 'BPOs', 'Enterprises', 'Public sector', 'Any language'], out: ['For every team', 'One clear standard', 'blue'] },
  'contact-center': { ins: ['Billing', 'Sales', 'Support', 'Renewals', 'Complaints'], out: SCORE },
  bpo: { ins: ['Client A', 'Client B', 'Client C', 'Client D', 'Client E'], out: ['For each client', 'Its own scorecard', 'orange'] },
  enterprise: { ins: ['Retail', 'Cards', 'Loans', 'Insurance', 'Support'], out: ['Across regions', 'One clear standard', 'blue'] },
  government: { ins: ['English', 'Hindi', 'Tamil', 'Bengali', 'Kannada'], out: ['Whichever is spoken', 'The same scorecard', 'green'] },
  services: { ins: ['Advisory', 'Migration', 'Setup', 'Training', 'Calibration'], out: ['After launch', 'Quality that keeps running', 'green'] },
  'professional-services': { ins: ['Advisory', 'Migration', 'Integration', 'Setup', 'Training'], out: ['At the end', 'A team that runs it', 'green'] },
  'managed-services': { ins: ['Sampling', 'Calibration', 'Reporting', 'Coaching', 'Escalation'], out: ['Every week', 'Your QA desk, run for you', 'green'] },
  integrations: { ins: ['Amazon Connect', 'Genesys Cloud', 'Twilio', 'NICE CXone', 'SIPREC'], out: ['Every source', 'One pipeline', 'blue'] },
  'amazon-connect': { ins: ['Contact record', 'S3 recording', 'Agent', 'Queue', 'Language'], out: SCORE },
  'genesys-cloud': { ins: ['Finished calls', 'Audio stream', 'Agent', 'Queue', 'Bot'], out: SCORE },
  twilio: { ins: ['Callback', 'Signature check', 'Recording', 'Call details', 'Language'], out: SCORE },
  resources: { ins: ['Scorecards', 'Hinglish', 'Call scoring', 'BPOs', 'Voice bots'], out: ['Guides', 'Plain answers', 'blue'] },
  pricing: { ins: ['Transcription', 'Scoring', 'Coaching', 'Analytics', 'Summaries'], out: ['On every plan', 'The full pipeline', 'blue'] },
  company: { ins: ['Languages', 'Evidence', 'Screens', 'Coaching', 'Privacy'], out: ['What we are building', 'One clear standard', 'blue'] },
  contact: { ins: ['Your recording', 'Your scorecard', 'Your languages', 'Your telephony', 'Your questions'], out: ['In 30 minutes', 'Scored in front of you', 'green'] },
};

/**
 * @param {object} p
 * @param {string} p.path        route path, e.g. "/products/softphone/" ("/" for home, "/404.html" for 404)
 * @param {string} p.title
 * @param {string} p.description
 * @param {string} p.body        inner <main> HTML (already includes its own <section>s)
 * @param {Array}  [p.breadcrumbs] [{name, href}] — omit for home; last item current
 * @param {Array}  [p.jsonLd]    extra JSON-LD objects
 * @param {string} [p.ogType]    default "website"
 * @param {boolean}[p.noindex]
 */
export function renderPage(p) {
  const canonical = SITE + (p.path === '/404.html' ? '/404.html' : p.path);
  const jsonLd = [...(p.jsonLd || [])];
  if (p.breadcrumbs && p.breadcrumbs.length > 1) jsonLd.push(breadcrumbJsonLd(p.breadcrumbs));

  const jsonLdTags = jsonLd
    .map((j) => `<script type="application/ld+json">${jsonLdString(j)}</script>`)
    .join('\n');

  const fonts = /class="(tile|phr|mq)/.test(p.body) ? [FONTS, SCRIPT_FONTS] : [FONTS];
  // Breadcrumbs sit in the page head when the page has one.
  const HEAD = '<section class="phero">';
  const crumbs = p.breadcrumbs ? breadcrumbHtml(p.breadcrumbs) : '';
  const [, part, slug] = p.path.split('/');
  const figure = FLOWS[slug || part] ? flow(FLOWS[slug || part]) : flowSlim();
  const main = (p.body.includes(HEAD) ? p.body.replace(HEAD, HEAD + crumbs) : crumbs + p.body).replace('<!--flow-->', figure);
  // Each part of the site has its own colour and photograph (.c-* and .s-* in styles.css, assets/photo).
  // The About page shows agents at work: a portrait there would read as one of the founders.
  const [colour, scene] = LOOK[slug] || LOOK[part] || ['blue', 'contact'];

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="${p.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large'}">
<meta name="theme-color" content="#FFFFFF">
<meta property="og:type" content="${p.ogType || 'website'}">
<meta property="og:site_name" content="PolyglotCX">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}/assets/og-default.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="PolyglotCX: no call goes unheard">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.description)}">
<meta name="twitter:image" content="${SITE}/assets/og-default.jpg">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
${HASH_REDIRECT}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="${FONTS}">
${fonts.map((f) => `<link rel="stylesheet" href="${esc(f)}" media="print" onload="${FONT_ONLOAD}">`).join('\n')}
<noscript>${fonts.map((f) => `<link rel="stylesheet" href="${esc(f)}">`).join('')}</noscript>
<link rel="stylesheet" href="/assets/styles.css">
${jsonLdTags}
</head>
<body class="s-${scene} c-${colour}">
${navHtml()}
<main id="main">
${main}
</main>
${footerHtml()}
<script src="/assets/app.js" defer></script>
</body>
</html>
`;
}
