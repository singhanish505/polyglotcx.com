#!/usr/bin/env node
/**
 * PolyglotCX static site generator — zero dependencies (Node 18+ built-ins only).
 *
 *   node build.mjs
 *
 * Reads page definitions from src/pages.mjs, renders each through src/layout.mjs,
 * and writes real directory-style HTML files plus robots.txt / sitemap.xml /
 * site.webmanifest / .nojekyll. Output is committed and served by GitHub Pages.
 */
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { renderPage } from './src/layout.mjs';
import { SITE } from './src/nav.mjs';
import { PAGES } from './src/pages.mjs';
import { INDEXNOW_KEY } from './src/indexnow-key.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
// Sitemap <lastmod> is per page: today if the page's built HTML differs from the
// last commit (or is new), otherwise the date of the last commit that changed it.
// Rebuilding without editing a page therefore leaves its date alone.
const TODAY = new Date().toISOString().slice(0, 10);
const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
function lastmodFor(rel) {
  try {
    if (!git('ls-files', '--', rel)) return TODAY;                          // not committed yet
    try { git('diff', '--quiet', 'HEAD', '--', rel); } catch { return TODAY; } // changed since last commit
    return git('log', '-1', '--format=%cs', '--', rel) || TODAY;
  } catch {
    return TODAY;                                                           // no git available
  }
}

function outFileFor(path) {
  if (path === '/') return 'index.html';
  if (path === '/404.html') return '404.html';
  // "/products/softphone/" -> "products/softphone/index.html"
  return join(path.replace(/^\/|\/$/g, ''), 'index.html');
}

function write(rel, content) {
  const abs = join(ROOT, rel);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, content);
  return rel;
}

const written = [];

for (const page of PAGES) {
  const html = renderPage(page);
  written.push(write(outFileFor(page.path), html));
}

// ── sitemap.xml (indexable pages only; Google ignores changefreq/priority, so they are omitted) ──
const urls = PAGES
  .filter((p) => !p.noindex && p.path !== '/404.html')
  .map((p) => `  <url>
    <loc>${SITE}${p.path}</loc>
    <lastmod>${lastmodFor(outFileFor(p.path))}</lastmod>
  </url>`)
  .join('\n');
written.push(write('sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`));

// ── robots.txt ──
written.push(write('robots.txt',
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`));

// ── site.webmanifest ──
written.push(write('site.webmanifest', JSON.stringify({
  name: 'PolyglotCX',
  short_name: 'PolyglotCX',
  description: 'AI-powered contact center & customer experience platform.',
  start_url: '/',
  display: 'standalone',
  background_color: '#FFFFFF',
  theme_color: '#FFFFFF',
  icons: [
    { src: '/assets/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/assets/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: '/assets/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
  ],
}, null, 2) + '\n'));

// ── IndexNow key file (Bing / Yandex / Seznam / Naver URL submission) ──
if (INDEXNOW_KEY) {
  written.push(write(`${INDEXNOW_KEY}.txt`, INDEXNOW_KEY + '\n'));
  written.push(write('assets/' + INDEXNOW_KEY + '.txt', INDEXNOW_KEY + '\n'));
}

// ── llms.txt + llms-full.txt (llmstxt.org: a plain summary for AI assistants and answer engines) ──
const decode = (t) => t
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&rsquo;|&lsquo;/g, "'").replace(/&ldquo;|&rdquo;/g, '"')
  .replace(/&mdash;/g, '—').replace(/&ndash;/g, '–').replace(/&middot;/g, '·').replace(/&rarr;/g, '→').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
const toText = (html) => decode(html
  .replace(/<(script|style|svg|noscript)[\s\S]*?<\/\1>/g, ' ')
  // decoration and controls say nothing useful as plain text: repeated marquee phrases, icons, Pause buttons
  .replace(/<(div|span|i)\b[^>]*aria-hidden="true"[^>]*>(?:(?!<\1\b)[\s\S])*?<\/\1>/g, ' ')
  .replace(/<div class="phr-n"[\s\S]*?<\/div>/g, ' ')
  .replace(/<button\b[^>]*class="pz"[\s\S]*?<\/button>/g, ' ')
  .replace(/<h([1-3])[^>]*>/g, (m, l) => '\n\n' + '#'.repeat(Number(l) + 1) + ' ')
  .replace(/<\/(p|li|h[1-6]|div|section|article)>/g, '\n')
  .replace(/<li[^>]*>/g, '- ')
  .replace(/<[^>]+>/g, ' '))
  .replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').trim();
const indexable = PAGES.filter((p) => !p.noindex && p.path !== '/404.html');
const group = (prefix) => indexable.filter((p) => p.path.startsWith(prefix) && p.path !== prefix);
const line = (p) => `- [${p.title.replace(/ \| PolyglotCX$/, '')}](${SITE}${p.path}): ${decode(p.description)}`;
const llms = [
  '# PolyglotCX',
  '',
  '> PolyglotCX is an AI-powered contact center transformation platform. Its first product, AI Quality Management, is built and available on request. AI Quality Management transcribes and scores 100% of calls, chats and emails with evidence-backed QA, coaching and pre-LLM PII redaction. It auto-detects 40+ languages including code-switched speech such as Hinglish, with Sarvam available for India\'s 22 scheduled languages. It connects to existing telephony and CCaaS (Amazon Connect, Genesys Cloud CX, Twilio, SIP). Realtime Agent Assist is also available on request: during a call it shows agents the matching step from the customer\'s approved procedures and a checklist of what must be said, by phrase matching without AI, in English and Hindi, on Amazon Connect or a live transcript feed. Softphone and Agent Workspace are in development. PolyglotCX is a software provider, not a telecom carrier. Based in Bengaluru, India; built for contact centers in India, Singapore and APAC.',
  '',
  `Contact: contactus@polyglotcx.com · LinkedIn: https://www.linkedin.com/company/polyglotcx/`,
  '',
  '## Products', ...group('/products/').map(line), '',
  '## Solutions', ...group('/solutions/').map(line), '',
  '## Integrations', ...group('/integrations/').map(line), '',
  '## Guides', ...group('/resources/').map(line), '',
  '## Company', ...indexable.filter((p) => ['/services/', '/pricing/', '/company/', '/contact/'].includes(p.path)).map(line), '',
  '## Optional', `- [Full site text](${SITE}/llms-full.txt): every page as plain text`, '',
].join('\n');
written.push(write('llms.txt', llms));
written.push(write('llms-full.txt', '# PolyglotCX — full site text\n\n' + indexable.map((p) =>
  `---\nURL: ${SITE}${p.path}\nTitle: ${p.title}\n\n${toText(p.body)}`).join('\n\n') + '\n'));

// ── .nojekyll (skip GitHub Pages Jekyll processing) ──
if (!existsSync(join(ROOT, '.nojekyll'))) written.push(write('.nojekyll', ''));

console.log(`Built ${PAGES.length} pages + 4 support files:`);
for (const f of written) console.log('  ' + f);
