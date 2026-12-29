import { SITE, PRODUCTS, SOLUTIONS, SERVICES, INTEGRATIONS, statusLabel } from './nav.mjs';
import {
  phero, section, ctaBand, cardGrid, cardHtml, vlist, faq, statusPill,
  orgJsonLd, websiteJsonLd, softwareAppJsonLd, webPageJsonLd, serviceJsonLd,
  videoBlock, videoJsonLd, languageSection, solutionTiles, scriptStrip,
  flow, languageBand,
} from './ui.mjs';
import { PLATFORM_FIGURE } from './platform-figure.mjs';
import { ARTICLES, ARTICLE_PAGES } from './articles.mjs';

const bc = (...items) => items;

/* ═════════ COPY MAPS ═════════ */
const PRODUCT_LONG = {
  'softphone': 'A browser-based softphone for agent calling &mdash; call control, customer context and an AI copilot, connected to the telephony or CCaaS you already run.',
  'agent-desktop': 'A unified workspace bringing voice, chat, customer context, knowledge and AI assistance together in a single browser tab, on top of your existing telephony.',
  'realtime-agent-assist': 'Real-time guidance for agents during the conversation &mdash; live transcript, next-best actions, grounded knowledge answers and compliance prompts, on top of the CCaaS you already run.',
  'ai-quality-management': 'Automated quality assurance, speech analytics, evidence-backed scoring and agent coaching &mdash; for 100% of calls, chats and emails, in any language.',
  'case-management': 'Customer cases, workflows, SLA tracking and escalation, connected to the conversations that created them.',
  'crm': 'Customer profiles, interaction history and full contact-center context &mdash; a Customer 360 built for service teams.',
};

/* ═════════ SHARED FRAGMENTS ═════════ */

// One sample call passing through the eight stages (app.js steps through them). This markup is the finished state, so it
// reads the same without scripts or motion. data-s = the stage at which a part appears.
const STAGES = [
  ['Transcribe', 'words, times and language'], ['Diarize', 'who said what'], ['Redact PII', 'before any AI model'], ['Summarise', 'four readers, one pass'],
  ['Ground', 'claims checked to quotes'], ['Ticket', 'P2, billing'], ['QA score', '87/100'], ['Rules', 'auto-approve'],
];
const PIPELINE = `
<div class="pl" id="pipeline">
  <ol class="pl-steps">${STAGES.map(([t, d], i) => `<li><button type="button" data-step="${i + 1}"><i aria-hidden="true">${i + 1}</i><b>${t}</b><span>${d}</span></button></li>`).join('')}</ol>
  <div class="pl-stage">
    <div class="pl-bar"><span>Billing call, sample data</span><span data-s="1">Hindi and English detected</span><button type="button" class="pz" id="pipeline-pause" hidden>Pause</button></div>
    <div class="pl-tr">
      <div class="pl-ln cust"><small><span data-s="1">00:04</span> <span data-s="2">Customer</span></small><p data-s="1"><mark class="on" data-s="5">मेरा March का payment दो बार कट गया है।</mark></p></div>
      <div class="pl-ln"><small><span data-s="1">00:09</span> <span data-s="2">Agent</span></small><p data-s="1">I can see both charges. Which number can we reach you on?</p></div>
      <div class="pl-ln cust"><small><span data-s="1">00:15</span> <span data-s="2">Customer</span></small><p data-s="1"><span class="rd"><i aria-hidden="true">98765 01234</i><b data-s="3">phone removed</b></span> Refund कब तक आएगा?</p></div>
      <div class="pl-ln"><small><span data-s="1">00:21</span> <span data-s="2">Agent</span></small><p data-s="1"><mark class="on" data-s="5">Within five working days.</mark> I&rsquo;m raising it now.</p></div>
    </div>
    <div class="pl-out">
      <div class="pl-c"><div data-s="4"><b>Summary</b><p>Charged twice for March. Refund due within five working days.</p><em data-s="5">Both claims matched to quotes</em></div></div>
      <div class="pl-c"><div data-s="6"><b>CRM ticket</b><p>P2, billing. Refund request, 3 action items</p></div></div>
      <div class="pl-c"><div data-s="7"><b>QA evaluation</b><p><strong>87</strong>/100, evidence quoted per criterion</p><em data-s="8">Auto-approved by your rules</em></div></div>
      <div class="pl-c"><div data-s="7"><b>Coaching plan</b><p>2 strengths, 1 priority action</p></div></div>
    </div>
  </div>
</div>`;

// Homepage rows: [slug, colour, line]. The hub shows each product in the same colour.
const PRODUCT_ROWS = [
  ['ai-quality-management', 'blue', 'Every call, chat and email scored with evidence'], ['realtime-agent-assist', 'green', 'The right step while the customer is on the line'], ['softphone', 'pink', 'Agent calling in the browser, on your telephony'],
  ['agent-desktop', 'orange', 'Voice, chat, context and knowledge in one tab'],
  ['case-management', 'yellow', 'Cases drafted from the call that created them'], ['crm', 'ink', 'Customer history with contact center context'],
];

const EVAL_SHOT = `<picture><source media="(max-width:700px)" srcset="/assets/product/eval-m.webp" width="760" height="1711"><img src="/assets/product/eval.webp" width="1452" height="1250" loading="lazy" alt="PolyglotCX evaluation screen: 88.3 out of 100, with a score, a reason and a quote for greeting, verification, empathy, resolution, accuracy and closing"></picture>`;

const STATS_BAND = `
<section class="stats-band">
  <div class="stats-in">
    <div class="stat"><div class="sv">100%</div><div class="sl">of calls QA-evaluated, not just a small sample</div></div>
    <div class="stat"><div class="sv">~1 min</div><div class="sl">to process a 5-minute call, end-to-end</div></div>
    <div class="stat"><div class="sv">20&rarr;2</div><div class="sl">minutes per QA review, a 90% reduction</div></div>
    <div class="stat"><div class="sv">40+</div><div class="sl">languages auto-detected, including code-switching</div></div>
  </div>
</section>`;

const ROI = `
<section class="wrap">
  <h2 class="h2">See what manual QA is really costing you</h2>
  <div class="roi">
    <div class="roi-l">
      <h3>Your contact center</h3>
      <p>Drag the sliders &mdash; savings update live.</p>
      <div class="slider-g"><label for="r-calls">Calls per month <b id="rv-calls">10,000</b></label><input type="range" id="r-calls" min="1000" max="100000" step="1000" value="10000"></div>
      <div class="slider-g"><label for="r-reviewed">Calls reviewed by hand per month <b id="rv-reviewed">300</b></label><input type="range" id="r-reviewed" min="50" max="5000" step="50" value="300"></div>
      <div class="slider-g"><label for="r-cost">Avg analyst cost / month (USD) <b id="rv-cost">$3,500</b></label><input type="range" id="r-cost" min="1500" max="9000" step="250" value="3500"></div>
    </div>
    <div class="roi-r">
      <div class="roi-card"><span class="rl">Reviewer hours freed per month</span><span class="rv" id="ro-hours">90</span></div>
      <div class="roi-card"><span class="rl">Calls reviewed with PolyglotCX</span><span class="rv" id="ro-after">10,000</span></div>
      <div class="roi-card hl"><span class="rl">Est. annual review time saved</span><span class="rv" id="ro-save">$23,600</span></div>
      <div class="roi-card"><span class="rl">Coverage increase</span><span class="rv" id="ro-x">33&times;</span></div>
      <p class="roi-note">Assumes ~20 min to score a call by hand, ~2 min to check an AI evaluation, 160 working hours per analyst per month, and that your team keeps reviewing the same number of calls. Does not include the cost of PolyglotCX. Indicative only &mdash; get a tailored model in your demo.</p>
      <a class="btn-grad" href="/contact/">Get my tailored ROI report</a>
    </div>
  </div>
</section>`;

// guides: [[link text, resource slug], ...] shown under the points
const guideLink = ([text, slug]) => `<a href="/resources/${slug}/">${text}</a>`;
// level: heading level, so a page never jumps from h1 to h3
const featHero = ({ level = 3, colour, kicker, title, body, points, visual, guides }) => `<div class="feat-hero${colour ? ` c-${colour}` : ''}">
  <div>
    ${kicker ? `<div class="fh-k">${kicker}</div>` : ''}
    <h${level} class="fh-t">${title}</h${level}>
    <p class="fh-d">${body}</p>
    <ul class="fh-list">${points.map((x) => `<li>${x}</li>`).join('')}</ul>${guides ? `
    <p class="fh-g">${guides.length > 1 ? 'Guides' : 'Guide'}: ${guides.map(guideLink).join(', ')}</p>` : ''}
  </div>
  ${visual}
</div>`;

/* ═════════════════ HOME ═════════════════ */

const homeFaq = faq([
  ['What is PolyglotCX?', 'PolyglotCX is a contact center transformation platform. It layers AI quality management, a softphone and a unified agent workspace on top of the telephony and CCaaS you already run. AI Quality Management is built and available on request; the Softphone and Agent Workspace are in active development.'],
  ['Do we have to replace our telephony platform?', 'No. PolyglotCX sits beside your existing stack — Amazon Connect, Genesys Cloud, Twilio, or Avaya and Cisco via SIPREC. Recordings and events are ingested through nine paths with no rip-and-replace, typically connected in under a day.'],
  ['Do you provide our telephony, PSTN lines or a SIP trunk?', 'No. PolyglotCX is a software provider, not a telecommunications carrier — we don&rsquo;t sell PSTN lines, SIP trunks or carrier minutes. AI Quality Management ingests recordings and events from the telephony you already run (Amazon Connect, Genesys Cloud, Twilio, SIPREC and more), and the Softphone and Agent Workspace are call-control clients that connect to your existing SIP trunk or CCaaS voice connection. You keep your existing telephony relationship.'],
  ['Which products are available now?', 'AI Quality Management is built and available on request, including speech analytics, evidence-backed scoring, screen-behaviour QA and agent coaching. Realtime Agent Assist, which shows agents the right step from your approved procedures during a call, is available on request too. The Contact Center Softphone and Agent Workspace are in development and open to design partners. Case Management and CRM / Customer 360 are on the platform roadmap.'],
  ['How does PolyglotCX handle non-English and multilingual calls?', 'Language is auto-detected per call and code-switched speech such as Hinglish is transcribed natively. Queue-scoped custom vocabulary teaches the ASR your product names and acronyms, applied at transcription time and as post-ASR correction.'],
  ['What about customer data and PII?', 'Card numbers, national IDs, phone numbers, emails and birthdates are detected and redacted before any AI model sees the transcript, with a full audit log. Tenant isolation is enforced at the API layer and BYOK keys are encrypted at rest.'],
]);

const home = {
  path: '/',
  title: 'AI Contact Center QA & Transformation Platform | PolyglotCX',
  description: 'AI quality management for 100% of calls, chats and emails in any language on your existing CCaaS, plus live help for agents during the call. Available on request.',
  jsonLd: [orgJsonLd(), websiteJsonLd(), homeFaq.jsonLd],
  body: `
<div class="hd">
  <div><p class="hd-k">AI quality management for contact centers</p>
    <h1>You check a few calls. <span>AI checks them all</span></h1></div>
  <div><p>PolyglotCX listens to every customer call in 40+ languages, scores it against your scorecard and shows each agent what to improve. No call goes unheard.</p>
    <div class="acts"><a class="btn-xl primary" href="/contact/">Book a demo</a><a class="btn-xl" href="#outcomes">See what you get</a></div></div>
</div>
<div class="vs-c"><span>Customers call in any language</span><span>AI listens and scores</span><span>Your team gets</span></div>
<section class="vs" id="voices" aria-label="Animation: customers speaking different languages flow into PolyglotCX and come out as a score, a ticket and a coaching plan. Sample data."><div class="in"></div><noscript>${flow({ ins: ['मेरा कार्ड ब्लॉक हो गया है', 'My card is blocked', 'నా కార్డ్ బ్లాక్ అయింది', 'Mera card block हो गया है', 'Kartu saya diblokir'], out: ['Quality score, sample', '87 out of 100', 'green'] })}</noscript><span class="vs-n">Sample data</span><button type="button" class="pz" data-for="voices" hidden>Pause</button></section>
${languageBand()}
<section class="wrap" id="outcomes">
  <h2 class="h2">Every call comes out as three things your team can use</h2>
  <div class="outs">
    <div class="ou o-green"><div class="ou-t"><h3>A score, with its proof</h3><p>Your scorecard, applied to every call. Each mark has a reason and quotes the line that earned it.</p></div>
      <div class="ou-s">${EVAL_SHOT}</div><small>Real PolyglotCX screen, sample data</small></div>
    <div class="ou o-blue"><h3>A ticket, already written</h3><p>The case is drafted from the call, ready for your CRM.</p>
      <dl><div><dt>Request</dt><dd>Card blocked, needs a new one</dd></div><div><dt>Priority</dt><dd>2</dd></div><div><dt>Next step</dt><dd>Confirm delivery address</dd></div></dl><small>Sample data</small></div>
    <div class="ou o-pink"><h3>A plan to get better</h3><p>What the agent did well, and the one thing to work on next.</p>
      <ul><li><b>Did well</b>Checked who was calling before sharing details</li><li><b>Work on</b>Say how long the new card will take</li></ul><small>Sample data</small></div>
  </div>
  <p class="sub after">Why not just check a few? See <a href="/resources/call-center-qa-sampling-vs-100-percent-coverage/">what a small sample of calls can miss</a>.</p>
</section>
<section class="wrap">
  <h2 class="h2">Quality first. The whole floor next</h2>
  <div class="rows">${PRODUCT_ROWS.map(([slug, c, line]) => { const x = PRODUCTS.find((q) => q.slug === slug); return `<a class="rw c-${c}" href="/products/${slug}/"><i aria-hidden="true"></i><h3>${x.name}</h3><p>${line}</p>${statusPill(x.status)}</a>`; }).join('')}</div>
</section>
<section class="wrap tint">
  <h2 class="h2">Made for the way your team runs</h2>
  ${solutionTiles()}
</section>
<section class="trust">
  <h2 class="h2">Ready for the questions your security team will ask</h2>
  <dl>
    <div><dt>What does the AI see?</dt><dd>Detected cards, IDs, phones, emails and birthdates are blanked first.</dd></div>
    <div><dt>Who can see our calls?</dt><dd>Only your organisation, limited by role and queue, with single sign-on and two-step sign-in.</dd></div>
    <div><dt>Can a score be challenged?</dt><dd>Yes. Agents can dispute it, reviewers can correct it, and it&rsquo;s all in the audit log.</dd></div>
  </dl>
</section>
<section class="wrap">
  <h2 class="h2">Before you ask&hellip;</h2>
  ${homeFaq.html}
</section>

${ctaBand({
  h2: 'Hear what your own calls are saying',
  p: 'Bring a recording you have permission to share, and we&rsquo;ll score it in front of you. AI Quality Management is available on request.',
})}
`,
};

/* ═════════════════ PRODUCTS HUB ═════════════════ */

const PRODUCT_HUB_COPY = {
  'ai-quality-management': 'Automated QA for 100% of calls, chats and emails, in any language &mdash; whether a person, an AI voice bot or an IVR handled them. Every conversation becomes a transcript, a weighted QA score with a verified transcript quote behind every criterion, role-specific summaries, a CRM ticket and a coaching plan &mdash; with a full QA desk for sampling, disputes and calibration, screen-behaviour scoring and a rule engine that auto-approves, flags or escalates.',
  'realtime-agent-assist': 'Live help while the customer is still on the line. When a customer says something your procedures cover, the agent sees the approved step, and a list of what must be said ticks itself off. It runs in English and Hindi, on Amazon Connect or any system that can send a live transcript, beside the phone screen your agents already use. Available on request.',
  'softphone': 'A browser-based softphone for agent calling, connected to the telephony or CCaaS you already run &mdash; not a telephony or carrier service itself. Registered over WebRTC with full call control, customer context on screen-pop and an inline AI copilot. Provider-agnostic and enterprise-secured. In active development and open to design partners.',
  'agent-desktop': 'One browser workspace for the whole interaction. An embedded softphone (connected to your existing telephony) plus chat, email and tasks in a single queue; a screen-pop with full customer context; an inline AI copilot; and one-click wrap-up that drafts the summary, disposition and CRM ticket &mdash; on top of any CCaaS. In active development.',
  'case-management': 'Customer cases, workflows, SLA tracking and escalation, connected to the conversations that created them. Voice-to-ticket already drafts cases from calls today; structured case management is on the platform roadmap.',
  'crm': 'A Customer 360 for service teams: customer profiles, interaction history and full contact-center context in one record. On the platform roadmap &mdash; today PolyglotCX integrates with your existing CRM.',
};
const PRODUCT_HUB_POINTS = {
  'ai-quality-management': ['<b>100% coverage</b> of calls, chats and emails, not a small manual sample', '<b>40+ languages</b> auto-detected, code-switching included', '<b>Full QA desk</b> &mdash; random sampling, disputes, calibration and voice-bot QA'],
  'realtime-agent-assist': ['<b>Approved steps</b> from your own procedures, not written by AI', '<b>What must be said</b>, ticked off as the agent says it', '<b>Words not kept</b> &mdash; compared in memory and dropped when the call ends'],
  'softphone': ['<b>Browser-based</b> agent telephony over WebRTC &mdash; nothing to install', '<b>Screen-pop context</b> and an inline AI copilot on every call', '<b>Provider-agnostic</b> &mdash; the same abstraction layer as the rest of the platform'],
  'agent-desktop': ['<b>Voice + digital</b> in one queue, with an embedded CTI', '<b>Copilot and knowledge</b> beside every conversation', '<b>Supervisor and admin</b> without a second console'],
  'case-management': ['<b>Voice-to-ticket</b> drafts a case from the call today', '<b>Workflows &amp; SLA tracking</b> planned, linked to interactions', '<b>Escalation</b> with the transcript and evidence attached'],
  'crm': ['<b>Customer profiles</b> and interaction history in one record', '<b>Contact-center context</b> &mdash; queues, dispositions, sentiment', '<b>CRM integrations</b> already built while the native module is built'],
};
const PRODUCT_VISUAL = {
  'ai-quality-management': `<div class="fh-visual">
    <div class="mini-row"><span class="mn">Opening &amp; Greeting</span><span class="score-pill sp-g">9/10</span></div>
    <div class="mini-row"><span class="mn">Knowledge Accuracy</span><span class="score-pill sp-b">7/10</span></div>
    <div class="mini-row"><span class="mn">Compliance Adherence</span><span class="score-pill sp-g">10/10</span></div>
    <div class="mini-row key"><span class="mn">Total &middot; weighted</span><span class="score-pill sp-g">87/100 &rarr; auto-approved</span></div>
    <div class="cap">every score cites a transcript line</div>
  </div>`,
  'softphone': `<div class="fh-visual">
    <div class="caller"><span>Incoming call</span><b>Meera Krishnan</b><span>Acme Insurance &middot; renewal dispute</span></div>
    <div class="mini-row"><span class="mn">AI risk score</span><span class="score-pill sp-y">0.62 &middot; watch</span></div>
    <div class="mini-row"><span class="mn">Open case</span><span class="score-pill sp-b">Renewal dispute</span></div>
    <div class="mini-row"><span class="mn">Copilot &middot; next best action</span><span class="score-pill sp-g">Offer pro-rata refund</span></div>
  </div>`,
  'agent-desktop': `<div class="fh-visual">
    <div class="mini-row"><span class="mn">&#9656; Voice &middot; Meera Krishnan</span><span class="score-pill sp-b">02:14 &middot; live</span></div>
    <div class="mini-row"><span class="mn">&#9656; Chat &middot; Ravi P.</span><span class="score-pill sp-y">waiting 0:40</span></div>
    <div class="mini-row"><span class="mn">&#9656; Email &middot; refund query</span><span class="score-pill sp-g">queued</span></div>
    <div class="mini-row key"><span class="mn">Wrap-up &middot; auto-drafted</span><span class="score-pill sp-b">summary &middot; disposition</span></div>
  </div>`,
  'realtime-agent-assist': `<div class="fh-visual">
    <div class="mini-row key"><span class="mn">Agent Assist &middot; live call 03:12</span><span class="score-pill sp-b">listening</span></div>
    <div class="mini-row"><span class="mn">Customer said</span><span class="score-pill sp-b">card kho gaya</span></div>
    <div class="mini-row"><span class="mn">Right step</span><span class="score-pill sp-g">Block the card first</span></div>
    <div class="mini-row"><span class="mn">Still to say</span><span class="score-pill sp-y">Replacement card fee</span></div>
    <div class="cap">every step comes from your approved procedure</div>
  </div>`,
  'case-management': `<div class="fh-visual">
    <div class="mini-row"><span class="mn">Case #4821 &middot; Billing</span><span class="score-pill sp-y">P2 &middot; SLA 6h</span></div>
    <div class="mini-row"><span class="mn">Source</span><span class="score-pill sp-b">Voice &mdash; call 09:14</span></div>
    <div class="mini-row"><span class="mn">Action items</span><span class="score-pill sp-g">3 &middot; assigned</span></div>
    <div class="cap">roadmap &mdash; drafted from the call today via voice-to-ticket</div>
  </div>`,
  'crm': `<div class="fh-visual">
    <div class="mini-row"><span class="mn">Meera Krishnan</span><span class="score-pill sp-b">Acme Insurance</span></div>
    <div class="mini-row"><span class="mn">Lifetime interactions</span><span class="score-pill sp-b">37 &middot; last 30d: 4</span></div>
    <div class="mini-row"><span class="mn">Sentiment trend</span><span class="score-pill sp-y">declining</span></div>
    <div class="cap">roadmap &mdash; integrates with your CRM today</div>
  </div>`,
};

const productsHub = {
  path: '/products/',
  title: 'AI Contact Center Products & Roadmap | PolyglotCX',
  description: 'AI Quality Management and Realtime Agent Assist are available on request. Softphone and Agent Workspace are in development; Case Management and CRM are on the roadmap.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Products' }),
  jsonLd: [webPageJsonLd({ name: 'PolyglotCX Products', description: 'The PolyglotCX contact-center transformation product line.', url: '/products/' })],
  body: `
${phero({
  h1: 'One transformation platform. <span class="hl">A product line for your contact center.</span>',
  lead: 'PolyglotCX layers onto the telephony and CCaaS you already run &mdash; we don&rsquo;t provide telephony or carrier services ourselves. It started with automated quality management &mdash; still the flagship &mdash; and the same backend now carries a growing set of products for agents, supervisors and the QA desk. Each is labelled by stage so you always know what is ready and what is planned.',
})}
<section class="wrap">
  ${PRODUCTS.map((p) => featHero({
    level: 2,
    colour: PRODUCT_ROWS.find(([slug]) => slug === p.slug)[1],
    kicker: statusPill(p.status),
    title: p.name,
    body: PRODUCT_HUB_COPY[p.slug],
    points: [...PRODUCT_HUB_POINTS[p.slug], `<a href="/products/${p.slug}/">${p.status === 'road' ? 'See the roadmap' : `Explore ${p.short}`}</a>`],
    visual: PRODUCT_VISUAL[p.slug],
  })).join('')}
</section>
<section class="wrap">
  <div class="platform">
    <div>
      <h2 class="h2">Every product, the same backbone</h2>
      <ul>${PRODUCTS.map((p) => `<li data-p="${p.slug}"><a href="/products/${p.slug}/">${p.name}</a>${statusPill(p.status)}</li>`).join('')}</ul>
    </div>
    <div class="platform-fig">${PLATFORM_FIGURE}<p class="fine">The taller the block, the further along the product is</p></div>
  </div>
  ${cardGrid([
    { title: 'Provider-agnostic', body: 'A Contact Center Abstraction Layer over Amazon Connect, Genesys, Dynamics 365 and your own SIP trunk &mdash; products never branch on the vendor. AI Quality Management also collects recordings from NICE CXone and Five9 today; call control for NICE CXone, Five9 and Talkdesk in the Softphone and Agent Workspace is planned. PolyglotCX does not provide telephony itself.' },
    { title: 'Multi-tenant core', body: 'Strict per-organisation isolation, token quotas and billing, BYOK keys encrypted at rest, per-tenant model configuration.' },
    { title: 'One security model', body: 'MFA, per-tenant OIDC SSO, RBAC, an audit log with an append-only copy, and PII redaction before any AI model &mdash; shared by every product.' },
    { title: 'Shared AI services', body: 'The same grounding, copilot and retrieval services feed QA scoring, the in-call copilot and agent-desktop wrap-up.' },
  ], 4)}
</section>
${ctaBand({ h2: 'See the platform &mdash; and where it&rsquo;s going', p: 'A 30-minute session: your calls scored live on AI Quality Management, Realtime Agent Assist in action, plus an early look at the Softphone and Agent Workspace.' })}
`,
};

/* ═════════════════ AI QUALITY MANAGEMENT ═════════════════ */

const aiqmFaq = faq([
  ['Does it evaluate chats, emails and AI voice bots too?', 'Yes. Chat and email conversations are evaluated like calls, on their own scorecards. Calls handled by an AI voice bot or an IVR are scored on a bot or IVR scorecard, and the voice bot analytics add-on reports containment rate, hand-off reasons and failed intents.'],
  ['How do we pick calls for human review?', 'Reviews &rarr; Pick calls to evaluate draws N random calls per agent over a period you choose, filtered by queue, agent, call length, channel or sentiment. A preview shows the counts first, each sample is saved with its criteria, and every sampled evaluation shows how its call was picked.'],
  ['Will supervisors trust AI scores?', 'Every score carries evidence: a justification plus a direct transcript quote per criterion. Supervisors can calibrate any score, and both the AI score and the calibrated score are kept side by side.'],
  ['How accurate is it on multilingual and code-switched calls?', 'Language is auto-detected per call and mixed-language speech is transcribed natively. Custom vocabulary — product names, acronyms, competitor terms — is scoped per queue or organisation and applied at transcription time and as post-ASR correction.'],
  ['Can summaries and coaching be in Hindi or other languages?', 'Yes. Each call summary can be written in English, Hindi, another Indian language such as Tamil, Bengali or Marathi, or the language of the conversation, set per organisation or queue. Practice with an AI customer and knowledge checks from SOPs work in English, Hindi and Hinglish.'],
  ['What is Screen Behaviour QA?', 'Upload an agent screen recording and vision AI scores how the call was actually worked: CRM vs idle vs distraction time, hold overuse, after-call work duration and eight behaviour flags, with a frame-by-frame coaching timeline.'],
  ['How does it connect to our telephony?', 'Native connectors for Genesys Cloud, Amazon Connect, NICE CXone, Five9 and Dynamics 365 Contact Center, plus Genesys AudioHook, Twilio callbacks, SIPREC, Kafka/Kinesis, S3 and directory watchers, REST and WebSocket. Every source is validated, deduplicated by content hash and processed identically.'],
  ['How fast can we go live?', 'A typical 5-minute call processes end-to-end, including QA scoring, in about a minute. A new organisation is onboarded in under 5 minutes and most telephony integrations connect within a day.'],
]);

const aiqm = {
  path: '/products/ai-quality-management/',
  title: 'AI Contact Center QA & Quality Management | PolyglotCX',
  description: 'Automated AI QA for 100% of calls, chats and emails in any language: evidence-backed scoring, speech analytics, voice bot QA and agent coaching.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Products', href: '/products/' }, { name: 'AI Quality Management' }),
  ogType: 'product',
  jsonLd: [
    softwareAppJsonLd({ name: 'PolyglotCX AI Quality Management', description: 'Automated contact center QA, speech analytics, evidence-backed AI call scoring and agent coaching for 100% of calls in any language.', url: '/products/ai-quality-management/', os: 'Web' }),
    aiqmFaq.jsonLd,
    videoJsonLd(),
  ],
  body: `
${phero({
  eyebrow: `${statusPill('live')} &middot; Flagship product`,
  h1: 'AI contact center QA &amp; <span class="hl">quality management</span>',
  lead: 'Automated quality assurance for 100% of calls, chats and emails, in any language &mdash; handled by people, AI voice bots or IVRs. Every conversation becomes a transcript, an evidence-backed QA score, role-specific summaries, a CRM ticket and a coaching plan &mdash; with a complete QA desk, screen-behaviour analytics and a rule engine on top.',
  extra: `<div class="acts"><a class="btn-xl primary" href="/contact/">Book a demo</a><a class="btn-xl outline" href="/pricing/">See pricing</a></div>`,
})}
${STATS_BAND}
${videoBlock({
  h2: 'From raw call to coaching plan',
  sub: 'A 73-second tour: multilingual transcription, evidence-backed scoring, automatic coaching and CRM write-back.',
})}
<section class="wrap">
  <h2 class="h2">Eight stages that turn audio into action</h2>
  <p class="sub">Every call &mdash; from any source, in any language &mdash; flows through the same intelligence pipeline and lands as structured, evidence-backed output your team can act on immediately.</p>
  ${PIPELINE}
  ${cardGrid([
    { title: 'Stage 1: Transcription', body: 'Word-level timestamps, confidence scores and voice-activity detection. Auto-detects 40+ languages and handles code-switching natively. Choose the speech-to-text engine per organisation: Whisper-class, Sarvam for India&rsquo;s 22 scheduled languages, or any OpenAI-compatible endpoint.', tags: ['Whisper · Sarvam · OpenAI-compatible', 'VAD', 'hotwords'] },
    { title: 'Stage 2: Diarization', body: 'Optional speaker separation assigns every segment to the right voice — agent, customer or third party — for clean attribution downstream.', tags: ['pyannote 3.1', 'flag-gated'] },
    { title: 'Stage 3: PII Redaction', body: 'Detected cards (Luhn-validated), national IDs, phones, emails and birthdates are blanked before the transcript goes to the AI model that analyses it. Full audit trail of every redaction.', tags: ['pre-LLM', 'audit log'] },
    { title: 'Stage 4: Call analysis', body: 'Four outputs, each written for its reader: structured CRM fields, a customer recap, supervisor coaching cues and a severity-ranked compliance audit &mdash; produced in one combined analysis that sends the transcript once, so AI cost per call stays low.', tags: ['4 role-specific outputs', 'one combined pass'] },
    { title: 'Stage 5: Grounding', body: 'Every factual claim in every summary is mapped back to the exact transcript segment and timestamp that supports it. Verifiable summaries, not hallucinated ones.', tags: ['claim→quote', 'timestamps'] },
    { title: 'Stage 6: Voice-to-Ticket', body: 'A complete CRM ticket from the conversation itself: priority, category, subject, narrative, action items and customer sentiment — ready to publish to your CRM.', tags: ['P1–P4', 'sentiment', 'action items'] },
    { title: 'Stage 7: QM Evaluation', body: 'Weighted scorecard evaluation with guaranteed structured output. Per-criterion score, justification and a direct evidence quote &mdash; checked against the transcript, with unverified quotes sent to review. Supervisors calibrate; both scores are kept.', tags: ['0–100 weighted', 'evidence-verified', 'calibration'] },
    { title: 'Stage 7b: Rule Engine', body: 'Your policy, automated: auto-approve strong calls, flag borderline ones, escalate compliance failures, notify the right people — all logged for audit.', tags: ['AND/OR logic', 'priority order'] },
    { title: 'Stage 8: Publisher', body: 'Structured results stream to Kafka for your CRM, BI warehouse and alerting systems — making PolyglotCX a data source, not a data silo.', tags: ['Kafka/Redpanda', 'JSON events'] },
  ], 3)}
  <p class="sub after">Connecting your calls? Follow the setup guide for ${guideLink(['Amazon Connect', 'amazon-connect-automated-qa'])}, ${guideLink(['Genesys Cloud', 'genesys-cloud-automated-qa'])} or ${guideLink(['Twilio', 'twilio-call-recording-qa'])}.</p>
</section>
<section class="wrap">
  <h2 class="h2">Seven ways it goes beyond a score</h2>
  ${featHero({ guides: [['How automated call scoring works', 'how-automated-call-scoring-works'], ['Free QA scorecard template', 'call-center-qa-scorecard-template']], kicker: 'Evidence-backed AI call scoring', title: 'Every score comes with receipts', body: 'PolyglotCX evaluates every call against your weighted scorecard and quotes the exact transcript line behind every score. Supervisors calibrate when they disagree — and the rule engine auto-approves, flags or escalates evaluations the moment they land.', points: ['<b>Evidence-backed scoring</b> — justification plus a direct quote per criterion', '<b>Channel-aware scorecards</b> for human agents, AI bots and IVR flows', '<b>Rule engine</b> — auto-approve · flag · escalate · notify'], visual: `<div class="fh-visual shot">${EVAL_SHOT}</div>` })}
  ${featHero({ guides: [['How many calls should QA review?', 'call-center-qa-sampling-vs-100-percent-coverage']], kicker: 'A complete QA desk', title: 'Sampling, disputes and calibration &mdash; built in', body: 'Scoring every call is the start, not the end. PolyglotCX runs the whole QA workflow: pick fair random samples for human review, route evaluations through a review queue, let agents dispute a score and appeal it to a QA manager, and calibrate reviewers against each other and the AI.', points: ['<b>Random sampling</b> &mdash; N calls per agent, filtered by queue, channel, call length or sentiment, with a preview and saved samples', '<b>Disputes &amp; appeals</b> routed to a QA manager, every decision audited', '<b>Scorecard versions &amp; import</b> &mdash; bring your existing form and keep its history'], visual: `<div class="fh-visual">
    <div class="mini-row"><span class="mn">Sample &middot; Card services, last 14 days</span><span class="score-pill sp-b">5 per agent &middot; 60 calls</span></div>
    <div class="mini-row"><span class="mn">Review queue</span><span class="score-pill sp-y">9 waiting</span></div>
    <div class="mini-row"><span class="mn">Dispute &middot; eval #4821 &middot; Resolution</span><span class="score-pill sp-r">appealed &rarr; QA manager</span></div>
    <div class="mini-row"><span class="mn">Calibration</span><span class="score-pill sp-g">AI 72 &middot; reviewer 74</span></div>
  </div>` })}
  ${featHero({ guides: [['Voice bot and IVR QA', 'voice-bot-ivr-quality-assurance']], kicker: 'Voice bot &amp; IVR QA', title: 'Score your bots like you score your agents', body: 'Mark any &ldquo;agent&rdquo; as a person, an AI voice bot or an IVR and its calls are scored on a scorecard built for that kind. Calls no person took &mdash; from Amazon Connect, Genesys or a stream &mdash; are matched to the right bot automatically. The voice bot analytics add-on reads every bot call for its outcome, hand-off reason, failed intents and caller effort.', points: ['<b>Containment rate</b> with hand-off reasons and a weekly trend', '<b>Failed and top intents</b>, misunderstandings and caller effort &mdash; checked against the transcript', '<b>Per-bot reports</b> and channel-specific scorecards for bots and IVR'], visual: `<div class="fh-visual">
    <div class="vis-h"><span>Voice bot &middot; Card services</span><span class="score-pill sp-g">68% contained</span></div>
    <div class="tbar"><i style="width:68%;background:var(--sage)"></i><i style="width:21%;background:var(--ink)"></i><i style="width:7%;background:var(--amber)"></i><i style="width:4%;background:var(--red)"></i></div>
    <div class="tleg"><span><i style="background:var(--sage)"></i>Contained 68%</span><span><i style="background:var(--ink)"></i>Handed off 21%</span><span><i style="background:var(--amber)"></i>Unresolved 7%</span><span><i style="background:var(--red)"></i>Abandoned 4%</span></div>
    <div class="mini-row"><span class="mn">Top hand-off reason</span><span class="score-pill sp-y">billing dispute</span></div>
    <div class="mini-row"><span class="mn">Most-failed intent</span><span class="score-pill sp-r">change EMI date</span></div>
  </div>` })}
  ${featHero({ kicker: 'Screen Behaviour QA', title: 'The first QA tool that can see the screen', body: 'Voice tells half the story. Upload the agent screen recording and vision AI reconstructs how the call was actually worked — CRM time, knowledge-base lookups, idle gaps, hold overuse, even sensitive data left on screen.', points: ['<b>0&ndash;100 behaviour score</b> with time distribution across activities', '<b>8 behaviour flags</b> — from crm_never_opened to sensitive_data_exposed', '<b>Frame-by-frame timeline</b> with coaching observations per moment'], visual: `<div class="fh-visual">
    <div class="vis-h"><span>Screen Behaviour Score</span><span class="score-pill sp-b">78 &middot; Proficient</span></div>
    <div class="tbar"><i style="width:46%;background:var(--ink)"></i><i style="width:18%;background:var(--teal)"></i><i style="width:14%;background:var(--sage)"></i><i style="width:12%;background:var(--line)"></i><i style="width:10%;background:var(--red)"></i></div>
    <div class="tleg"><span><i style="background:var(--ink)"></i>CRM 46%</span><span><i style="background:var(--teal)"></i>Knowledge 18%</span><span><i style="background:var(--sage)"></i>Call Mgmt 14%</span><span><i style="background:var(--line)"></i>Idle 12%</span><span><i style="background:var(--red)"></i>Distraction 10%</span></div>
    <div class="mini-row"><span class="mn">Behaviour flags</span><span class="score-pill sp-r">distraction_detected</span></div>
  </div>` })}
  ${featHero({ guides: [['Hinglish speech analytics', 'hinglish-code-switching-speech-analytics'], ['QA for Hindi-only calls', 'hindi-call-quality-assurance'], ['Indian and APAC languages', 'indian-and-apac-languages-call-qa']], kicker: 'Multilingual ASR + Custom Vocabulary', title: 'Built for the way the world actually talks', body: 'Most ASR engines fall apart when a customer switches language mid-sentence. PolyglotCX detects languages automatically, handles code-switching natively, and learns your product names, acronyms and competitor terms through queue-scoped custom vocabulary. Each organisation can pick the speech engine that suits its languages.', points: ['<b>Auto language detection</b> — word-level timestamps and confidence', '<b>PII redacted before any AI call</b> — cards, IDs, phones, emails, DOBs', '<b>Custom vocabulary</b> scoped global &rarr; customer &rarr; queue'], visual: `<div class="fh-visual">
    ${scriptStrip}
    <div class="transcript-line agent"><span class="tl-who">Agent</span><span class="tl-txt">Thank you for calling. How may I help you today?</span></div>
    <div class="transcript-line cust"><span class="tl-who">Customer</span><span class="tl-txt">Haan, mera <span class="hl">broadband plan</span> upgrade karna hai — the <span class="hl">FibreMax 500</span> one.</span></div>
    <div class="transcript-line agent"><span class="tl-who">Agent</span><span class="tl-txt">Sure. Can I confirm the card ending <span class="pii">[CARD ****]</span> and your number <span class="pii">[PHONE ****]</span>?</span></div>
    <div class="cap">lang: en+hi &middot; custom vocab matched &middot; 2 PII events redacted</div>
  </div>` })}
  ${featHero({ kicker: 'Coaching Hub', title: 'From AI insight to a closed coaching loop', body: 'Every evaluation generates a coaching plan. The Coaching Hub turns those plans into structured programs, scheduled sessions and trackable action items — and flags agents who need attention before performance becomes a problem.', points: ['<b>One-click sessions</b> seeded from any evaluation&rsquo;s coaching plan', '<b>Action items with due dates</b> — open, in progress, done', '<b>Needs-coaching radar</b> — low scores and open items surface automatically'], visual: `<div class="fh-visual">
    <div class="mini-row"><span class="mn">Program &middot; Empathy Excellence Q3</span><span class="score-pill sp-b">active</span></div>
    <div class="mini-row"><span class="mn">Priya R. — avg score 64</span><span class="score-pill sp-r">needs coaching</span></div>
    <div class="say"><b>AI-seeded session &middot; from eval #4821</b><br><span>Strength: warm greeting, clear ownership<br>Development: interrupting during objections<br>&rarr; Priority: complete &ldquo;active listening&rdquo; module by Fri</span></div>
  </div>` })}
  ${featHero({ guides: [['AI QA for BPOs in India', 'ai-quality-assurance-for-bpos-india']], kicker: 'Multi-tenant, enterprise-grade', title: 'Run one platform. Serve every business unit.', body: 'PolyglotCX is multi-tenant from the ground up — strict data isolation per organisation, per-customer token quotas and billing, BYOK API keys encrypted at rest, and role-based access from agent to platform sysadmin.', points: ['<b>Hard tenant isolation</b> — cross-customer access blocked at the API layer', '<b>Token quotas &amp; cost tracking</b> per customer, per month, per call', '<b>BYOK</b> — customers bring their own AI keys, encrypted at rest'], visual: `<div class="fh-visual">
    <div class="mini-row"><span class="mn">Acme Insurance</span><span class="score-pill sp-b">Professional &middot; 38% used</span></div>
    <div class="mini-row"><span class="mn">TeleSouth BPO</span><span class="score-pill sp-y">Standard &middot; 84% used</span></div>
    <div class="mini-row"><span class="mn">GovServe SG</span><span class="score-pill sp-g">Enterprise &middot; BYOK</span></div>
    <div class="mini-row"><span class="mn">Cross-tenant access</span><span class="score-pill sp-g">blocked at the API</span></div>
  </div>` })}
</section>
${ROI}
<section class="wrap">
  <h2 class="h2">The workspaces your team lives in</h2>
  ${cardGrid([
    { title: 'Screen Behaviour QA', body: 'Score how an agent actually worked the call from a desktop recording — CRM vs idle vs distraction time, hold overuse, after-call work and 8 behaviour flags, with a coaching timeline.' },
    { title: 'Coaching Hub', body: 'Turn AI coaching plans into structured programs, enrollments, sessions and due-dated action items. The needs-coaching radar flags low scorers automatically.' },
    { title: 'Practice with an AI Customer', body: 'Agents practise a typed conversation with an AI customer built around the scorecard items they missed, in English, Hindi or Hinglish, then get feedback on each item with their own words as evidence. Never counted in scores.' },
    { title: 'Knowledge Checks from SOPs', body: 'Upload an SOP and AI writes multiple-choice questions from it, each with its source quote. QA managers review and publish them; supervisors assign them with due dates and see which questions agents get wrong.' },
    { title: 'Chat &amp; Email QA', body: 'Chat and email conversations are evaluated like calls &mdash; on their own scorecards, with the same evidence, coaching and review workflow.' },
    { title: 'Queues as Lines of Business', body: 'Each queue gets its own call and chat/email scorecards and analysis modules. Agent profiles show per-category scores and link to every evaluated call; supervisors see only their queues.' },
    { title: 'Admin Analytics', body: 'Pipeline health, compliance pass rates, language and sentiment distribution, agent leaderboards and score distributions &mdash; click any chart, leaderboard or score band to drill into the calls behind it.' },
    { title: 'Business Analysis Add-ons', body: 'Optional per-queue modules: customer-dissatisfaction risk (ACPT), churn and sales analytics, and voice bot analytics &mdash; each finding backed by a quote checked against the transcript.' },
    { title: 'Custom Vocabulary', body: 'Teach the ASR your product names, acronyms and competitor terms. Phrases resolve global → customer → queue and apply at transcription time plus post-ASR correction.' },
    { title: 'Multi-Tenant Console', body: 'Onboard customers in minutes. Licenses, seat counts, token quotas with per-customer overrides, BYOK key management and per-tenant AI model configuration.' },
  ], 2)}
</section>
<section class="wrap">
  <h2 class="h2">Engineered for regulated environments</h2>
  ${cardGrid([
    { title: 'PII redacted before AI analysis', body: 'Detected cards, IDs, phones, emails and birthdates are blanked before the transcript goes to the AI model that scores it, and silenced in the stored recording. Raw audio stays encrypted until it is muted, and unredacted originals are deleted. No automatic redaction catches everything, so <a href="/resources/indian-and-apac-languages-call-qa/">see the limits</a> and test it on your own calls.' },
    { title: 'Keys encrypted at rest', body: 'BYOK API keys are stored with symmetric encryption and never returned by the API — only a configured flag and prefix.' },
    { title: 'Verified ingestion', body: 'HMAC-SHA256 signature verification on streaming sources; content-hash dedup makes every retry safe.' },
    { title: 'Role-based access', body: 'Sysadmin, admin, QA manager and supervisor roles with queue-level scoping. Cross-tenant requests return 403 &mdash; enforced at the API.' },
    { title: 'Two-step sign-in', body: 'Authenticator-app codes required for admins and optional for everyone else, with one-time recovery codes, lockout on wrong codes and short-lived sessions.' },
    { title: 'Everything is logged', body: 'Rule triggers, redactions, calibrations, disputes and token usage are all auditable. The audit log is kept for at least 180 days, with an append-only copy.' },
    { title: 'AI guardrails', body: 'Conversations are treated as data, never as instructions. Attempts to steer the AI, unverified evidence and cut-off answers go to human review, and nothing is written back to your CRM until the score is final.' },
    { title: 'AI provenance &amp; labels', body: 'Every evaluation records the model, a fingerprint of the exact instructions and the app version. AI-generated scores and coaching are labelled as such for agents and supervisors.' },
    { title: 'Recording consent', body: 'Set how callers are told per organisation. Each call gets a consent record from your contact-center system or the disclosure heard on the call; declined or missing disclosures go to review.' },
  ], 3)}
</section>
<section class="wrap">
  <h2 class="h2">AI Quality Management, in short</h2>
  ${aiqmFaq.html}
  <p class="sub after">Comparing vendors? Start with the ${guideLink(['AI contact center QA buyer&rsquo;s guide', 'ai-contact-center-qa-buyers-guide'])}, or see ${guideLink(['Observe.AI vs Convin vs PolyglotCX', 'observe-ai-vs-convin-vs-polyglotcx'])}.</p>
</section>
${ctaBand({ h2: 'See one of your calls scored, start to finish', p: 'Watch the pipeline run on your own recording in a live demo.' })}
`,
};

/* ═════════════════ SOFTPHONE ═════════════════ */

const softphoneFaq = faq([
  ['Is the Contact Center Softphone available today?', 'The softphone is in active development and open to design partners. AI Quality Management, which the softphone feeds, is built and available on request. Join the early-access list to be included as it matures.'],
  ['Do I need my own telephony or SIP trunk?', 'Yes. PolyglotCX Softphone is a call-control and calling interface, not a telephony or carrier service &mdash; it connects to a SIP trunk or CCaaS voice connection you already have (built-in SIP/WebRTC via your own provider, or Amazon Connect, Genesys Cloud, Twilio and others). PolyglotCX does not sell PSTN minutes, SIP trunks or carrier services.'],
  ['Does it work with our telephony, or only built-in SIP?', 'Both. The softphone sits on the same provider-agnostic abstraction as the rest of the platform — built-in SIP/WebRTC plus Amazon Connect, Genesys Cloud CX and Dynamics 365, with NICE CXone, Five9 and Talkdesk planned — and only shows the controls each provider supports.'],
  ['Is it browser-based or a desktop install?', 'Browser-based over WebRTC — nothing to install. A native iOS and Android companion app is also in development for agents and field staff.'],
  ['What does the AI copilot do on a call?', 'As the live transcript grows the copilot surfaces a read of the situation, ranked next-best actions, a suggested reply and compliance alerts, each grounded to a source document.'],
  ['How is it different from the Agent Workspace?', 'Same backend and copilot, different scope. The Softphone is a focused agent calling client; the Agent Workspace is the full omnichannel workspace with digital channels, wrap-up and supervisor tools.'],
]);

const softphone = {
  path: '/products/softphone/',
  title: 'Contact Center Softphone for Your Telephony | PolyglotCX',
  description: 'A browser softphone for agents on your existing telephony or CCaaS (Amazon Connect, Genesys, Twilio, SIP) with screen-pop and AI copilot. In development.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Products', href: '/products/' }, { name: 'Contact Center Softphone' }),
  ogType: 'product',
  jsonLd: [
    softwareAppJsonLd({ name: 'PolyglotCX Contact Center Softphone', description: 'A browser-based call-control softphone for agents that connects to an existing telephony provider or CCaaS, with customer context and an inline AI copilot. Not a telephony or carrier service. In development.', url: '/products/softphone/', os: 'Web, iOS, Android' }),
    softphoneFaq.jsonLd,
  ],
  body: `
${phero({
  eyebrow: `${statusPill('dev')} &middot; Contact Center Softphone`,
  h1: 'A softphone for <span class="hl">your existing telephony</span>, with AI built in',
  lead: 'A browser-based softphone that connects to the telephony or CCaaS you already run &mdash; full call control, customer context on screen-pop and an inline AI copilot. PolyglotCX does not provide telephony or carrier services; you keep your existing SIP trunk or CCaaS voice connection. In active development and open to design partners.',
  extra: `<p class="fine">Browser + mobile</p><div class="acts"><a class="btn-xl primary" href="/contact/">Join the early-access list</a><a class="btn-xl outline" href="/products/">See all products</a></div>`,
})}
<section class="wrap">
  <h2 class="h2">Sits on top of the stack you already run</h2>
  <p class="sub">The softphone reads each tenant&rsquo;s capabilities at sign-in and renders only the controls its provider supports &mdash; the same Contact Center Abstraction Layer behind the rest of the platform.</p>
  <div class="plat-strip">
    <div class="plat-c"><div class="pn">Built-in SIP &middot; WebRTC</div><div class="pd">your SIP trunk, HD voice</div></div>
    <div class="plat-c"><div class="pn">Amazon Connect</div><div class="pd">CCP-backed voice</div></div>
    <div class="plat-c"><div class="pn">Genesys Cloud CX</div><div class="pd">WebRTC station</div></div>
    <div class="plat-c"><div class="pn">NICE CXone</div><div class="pd">planned</div></div>
    <div class="plat-c"><div class="pn">Talkdesk</div><div class="pd">planned</div></div>
    <div class="plat-c"><div class="pn">Five9</div><div class="pd">planned</div></div>
    <div class="plat-c"><div class="pn">Dynamics 365</div><div class="pd">Contact Center</div></div>
    <div class="plat-c"><div class="pn">+ your stack</div><div class="pd">one abstraction layer</div></div>
  </div>
  <div class="roadmap-note"><b>Bring your own telephony.</b> The Softphone is a call-control client, not a carrier &mdash; it needs an underlying SIP trunk or CCaaS voice connection (your own SIP provider, or Amazon Connect, Genesys Cloud, Twilio and others). PolyglotCX does not sell PSTN lines, SIP trunks or carrier minutes.</div>
</section>
<section class="wrap">
  <h2 class="h2">Call control, context and a copilot &mdash; in one place</h2>
  ${featHero({ kicker: 'Native call experience', title: 'Full agent call control over WebRTC', body: 'The softphone registers over WebRTC with the full set of controls agents expect. A native iOS and Android companion app registers with CallKit and ConnectionService, so inbound calls ring on a locked device.', points: ['<b>Hold, mute, speaker, DTMF keypad, blind &amp; consult transfer, conference</b>', '<b>Lock-screen answer</b> on mobile via a VoIP push', '<b>Capability-aware UI</b> — a control only shows when the provider supports it'], visual: `<div class="fh-visual">
    <div class="caller"><span>Incoming call</span><b>Meera Krishnan</b><span>Acme Insurance</span></div>
    <div class="mini-row"><span class="mn">AI risk score</span><span class="score-pill sp-y">0.62 &middot; watch</span></div>
    <div class="mini-row"><span class="mn">Open case</span><span class="score-pill sp-b">Renewal dispute</span></div>
    <div class="call-b"><span>Decline</span><span>Answer</span></div>
  </div>` })}
  ${featHero({ kicker: 'Live AI copilot', title: 'Guidance that keeps up with the conversation', body: 'As the live transcript grows the copilot re-runs: a plain-language read of the situation, ranked next-best actions with rationale, a suggested reply, compliance alerts, and citations back to the knowledge base.', points: ['<b>Streamed in-call</b> — the panel fills in as the call unfolds', '<b>Grounded</b> — every suggestion names the source document', '<b>Compliance watch</b> — missed disclosures and risky commitments flagged live'], visual: `<div class="fh-visual">
    <div class="mini-row key"><span class="mn">Copilot &middot; updates as they talk</span><span class="score-pill sp-b">live</span></div>
    <div class="say"><b>Customer wants a pro-rata refund</b> — policy allows it within 14 days of renewal. She is on day 9.</div>
    <div class="mini-row"><span class="mn">Next best action</span><span class="score-pill sp-g">Offer pro-rata refund</span></div>
    <div class="mini-row"><span class="mn">Compliance</span><span class="score-pill sp-y">Read the recording disclosure</span></div>
  </div>` })}
  ${featHero({ kicker: 'Unified customer context', title: 'The screen-pop, before you say hello', body: 'Every call opens with who is calling and why: identity resolved from the number, company, tags, AI risk score, open cases and the history of past contacts. Transfer the call and the context travels with it.', points: ['<b>Instant identity</b> — no &ldquo;can I take your account number&rdquo; to start', '<b>Open cases &amp; past summaries</b> one click away mid-call', '<b>Context-preserving transfer</b> — the next agent starts where you left off'], visual: `<div class="fh-visual">
    <div class="mini-row"><span class="mn">Name</span><span class="score-pill sp-b">Meera Krishnan</span></div>
    <div class="mini-row"><span class="mn">Company</span><span class="score-pill sp-b">Acme Insurance</span></div>
    <div class="mini-row"><span class="mn">Tags</span><span class="score-pill sp-y">VIP &middot; at-risk</span></div>
    <div class="mini-row"><span class="mn">Open cases</span><span class="score-pill sp-r">2 &middot; renewal dispute</span></div>
    <div class="mini-row"><span class="mn">Past interactions</span><span class="score-pill sp-g">7 &middot; last 30 days</span></div>
  </div>` })}
</section>
<section class="wrap">
  <h2 class="h2">The same security model as the rest of the platform</h2>
  ${cardGrid([
    { title: 'MFA &amp; per-tenant SSO', body: 'TOTP multi-factor at sign-in and OIDC single sign-on per organisation. Short-lived tokens with silent refresh.' },
    { title: 'Credentials never leave the server', body: 'Trunk credentials are encrypted at rest and vended after auth — the app never keeps a reusable secret in the clear.' },
    { title: 'Your region', body: 'Designed to run in the cloud region you choose, alongside the rest of your PolyglotCX deployment.' },
    { title: 'Role-based access', body: 'Agent, supervisor and admin scopes — the supervisor and field tools only appear for the roles that own them.' },
    { title: 'On-device secure storage', body: 'On mobile, session tokens live in the iOS Keychain / Android Keystore, not plain app storage.' },
    { title: 'Push that respects the lock screen', body: 'High-priority call pushes wake a locked device and bypass Do-Not-Disturb on Android; everything else is a normal notification.' },
  ], 3)}
</section>
<section class="wrap">
  <h2 class="h2">Contact Center Softphone, in short</h2>
  ${softphoneFaq.html}
</section>
${ctaBand({ h2: 'Be first on the softphone', p: 'We&rsquo;re looking for design partners. Tell us your telephony platform and team size and we&rsquo;ll bring you into early access.', cta: ['Join the early-access list', '/contact/'] })}
`,
};

/* ═════════════════ AGENT DESKTOP ═════════════════ */

const deskFaq = faq([
  ['When is Agent Workspace available?', 'Agent Workspace is in active build and open to design partners. Join the early-access list to be included ahead of general availability.'],
  ['Does it replace our CCaaS agent interface?', 'It runs on top of it. Agent Workspace uses the same provider-agnostic abstraction as the softphone — built-in SIP/WebRTC plus Amazon Connect, Genesys and Dynamics 365, with NICE CXone, Five9 and Talkdesk planned — and only renders the controls each provider supports.'],
  ['Voice only, or digital channels too?', 'Voice plus chat, email and tasks in one interaction queue, with an embedded WebRTC softphone for the voice path.'],
  ['How is it different from the Softphone?', 'Same backend, same context and copilot — different scope. The Softphone is focused agent telephony; Agent Workspace is the full browser workspace for agents, supervisors and admins.'],
  ['Does it feed AI Quality Management?', 'Yes. Every interaction handled in Agent Workspace flows into the same QA pipeline — transcript, scoring, coaching and tickets — automatically.'],
]);

const agentDesktop = {
  path: '/products/agent-desktop/',
  title: 'Unified Contact Center Agent Workspace | PolyglotCX',
  description: 'One browser workspace for agents: embedded softphone, voice, chat and email in one queue, customer context, AI copilot and one-click wrap-up. In development.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Products', href: '/products/' }, { name: 'Agent Workspace' }),
  ogType: 'product',
  jsonLd: [
    softwareAppJsonLd({ name: 'PolyglotCX Agent Workspace', description: 'A unified contact center agent workspace: an embedded softphone connected to the tenant’s existing telephony, omnichannel queues, customer context, inline AI copilot and one-click wrap-up. In development.', url: '/products/agent-desktop/', os: 'Web' }),
    deskFaq.jsonLd,
  ],
  body: `
${phero({
  eyebrow: `${statusPill('dev')} &middot; Agent Workspace`,
  h1: 'Every channel, every tool &mdash; <span class="hl">one browser tab</span>',
  lead: 'A unified agent workspace: an embedded softphone, omnichannel queues, full customer context, an inline AI copilot and one-click wrap-up &mdash; connected to the telephony and CCaaS you already run. In active development.',
  extra: `<p class="fine">Browser-based</p><div class="acts"><a class="btn-xl primary" href="/contact/">Join the early-access list</a><a class="btn-xl outline" href="/products/">See all products</a></div>`,
})}
<section class="wrap">
  <h2 class="h2">Sits on top of the stack you already run</h2>
  <p class="sub">Agent Workspace reads each tenant&rsquo;s capabilities and renders only what their provider supports &mdash; the same Contact Center Abstraction Layer behind the softphone. PolyglotCX does not provide telephony itself; the embedded softphone connects to your existing SIP trunk or CCaaS voice connection.</p>
  <div class="plat-strip">
    <div class="plat-c"><div class="pn">Built-in SIP &middot; WebRTC</div><div class="pd">embedded softphone</div></div>
    <div class="plat-c"><div class="pn">Amazon Connect</div><div class="pd">CCP / Streams</div></div>
    <div class="plat-c"><div class="pn">Genesys Cloud CX</div><div class="pd">embeddable / WebRTC</div></div>
    <div class="plat-c"><div class="pn">NICE CXone</div><div class="pd">planned</div></div>
    <div class="plat-c"><div class="pn">Talkdesk</div><div class="pd">planned</div></div>
    <div class="plat-c"><div class="pn">Five9</div><div class="pd">planned</div></div>
    <div class="plat-c"><div class="pn">Dynamics 365</div><div class="pd">Contact Center</div></div>
    <div class="plat-c"><div class="pn">+ your stack</div><div class="pd">one abstraction layer</div></div>
  </div>
</section>
<section class="wrap">
  <h2 class="h2">The whole interaction, in one place</h2>
  ${featHero({ kicker: 'One workspace for voice and digital', title: 'Voice, chat, email and tasks in a single queue', body: 'An embedded WebRTC softphone with hold, mute, transfer and conference sits next to a unified interaction list. Presence and routing states sync back to the provider, so one status covers every channel.', points: ['<b>Embedded CTI</b> — no separate phone window', '<b>Unified queue</b> across voice, chat, email and tasks', '<b>Capability-aware</b> — controls match the tenant provider'], visual: PRODUCT_VISUAL['agent-desktop'] })}
  ${featHero({ kicker: 'Context on arrival', title: 'The screen-pop, before you say hello', body: 'Identity resolved from the number or channel, company, tags, AI risk score, open cases and the full interaction history — loaded the moment the interaction connects, and carried along on a transfer.', points: ['<b>Instant identity</b> and account status', '<b>Open cases &amp; past summaries</b> inline', '<b>Context-preserving transfer</b> between agents'], visual: `<div class="fh-visual">
    <div class="mini-row"><span class="mn">Name</span><span class="score-pill sp-b">Meera Krishnan</span></div>
    <div class="mini-row"><span class="mn">Tags</span><span class="score-pill sp-y">VIP &middot; at-risk</span></div>
    <div class="mini-row"><span class="mn">Open cases</span><span class="score-pill sp-r">2 &middot; renewal dispute</span></div>
    <div class="mini-row"><span class="mn">Past interactions</span><span class="score-pill sp-g">7 &middot; last 30 days</span></div>
  </div>` })}
  ${featHero({ kicker: 'AI copilot, inline', title: 'Guidance beside the conversation &mdash; and the wrap-up done for you', body: 'A live transcript, ranked next-best actions, suggested replies and knowledge-base retrieval sit beside every interaction. At the end, the copilot drafts the summary, the disposition and the CRM ticket for a one-click close.', points: ['<b>Live transcript</b> with next-best-action and citations', '<b>One-click wrap-up</b> — summary, disposition, ticket', '<b>Feeds QA</b> — every interaction lands in the same pipeline'], visual: `<div class="fh-visual">
    <div class="say"><b>Situation:</b> pro-rata refund, day 9 of 14 — within policy.</div>
    <div class="mini-row"><span class="mn">Next best action</span><span class="score-pill sp-g">Offer pro-rata refund</span></div>
    <div class="mini-row key"><span class="mn">Wrap-up</span><span class="score-pill sp-b">draft ready</span></div>
  </div>` })}
  ${featHero({ kicker: 'Supervisor &amp; real-time ops', title: 'Run the floor from the same screen', body: 'Live queue health, agent states and SLA, monitor / whisper / barge on any interaction, and compliance flags the moment they happen — no separate supervisor app.', points: ['<b>Live dashboards</b> pushed over WebSocket', '<b>Monitor &middot; Whisper &middot; Barge</b> where the provider allows it', '<b>Admin built in</b> — dial plans, scorecards, vocabulary, users'], visual: `<div class="fh-visual">
    <div class="mini-row"><span class="mn">Queue &middot; Billing</span><span class="score-pill sp-y">6 waiting &middot; SLA 82%</span></div>
    <div class="mini-row"><span class="mn">Agents</span><span class="score-pill sp-b">12 online &middot; 6 on a call</span></div>
    <div class="mini-row key"><span class="mn">Live compliance flag</span><span class="score-pill sp-r">disclosure missed</span></div>
    <div class="call-b"><span class="score-pill sp-b">Monitor</span><span class="score-pill sp-b">Whisper</span><span class="score-pill sp-b">Barge</span></div>
  </div>` })}
</section>
<section class="wrap">
  <h2 class="h2">Agent Workspace, in short</h2>
  ${deskFaq.html}
</section>
${ctaBand({ h2: 'Want it on the early list?', p: 'Agent Workspace is in build. Tell us your CCaaS and team size and we&rsquo;ll bring you in as a design partner.', cta: ['Join the early-access list', '/contact/'] })}
`,
};

/* ═════════════════ REALTIME AGENT ASSIST (available on request) ═════════════════ */
// Describes what the product does today: approved SOP steps and must-say items matched by phrase, no AI.
// Check polyglot/README.md, "Agent assist", before claiming more platforms, languages or AI suggestions.

const assistFaq = faq([
  ['Is Realtime Agent Assist available today?', 'Yes, it is built and available on request. We start with one test queue and a few of your own procedures, check the timing and the matching on real calls with you, and then add more queues.'],
  ['Which phone systems does it work with?', 'Amazon Connect with Contact Lens real-time analytics, and any other phone system or transcription product that can send us its live transcript. Genesys Cloud agents can search the approved procedures today; live steps for Genesys Cloud are planned.'],
  ['Which languages does live help work in?', 'English and Hindi, including Hindi written in English letters. On calls in other languages, agents still see the list and tick it themselves.'],
  ['Does it use AI to tell agents what to say?', 'No. Agents only see steps your own managers wrote and approved. PolyglotCX listens for the phrases your QA managers add, also when they are said a little differently, and brings up the matching step.'],
  ['What happens to the words spoken on the call?', 'They are compared with your phrases in the server&rsquo;s memory. Only the last 12 words of each speaker are held, until the call ends. They are not stored by Agent Assist and not sent to an AI model.'],
  ['Do we need the PolyglotCX Softphone or Agent Workspace to use it?', 'No. It opens in its own narrow window beside the phone screen your agents already use, or inside Amazon Connect.'],
  ['How is it different from AI Quality Management?', 'AI Quality Management scores a conversation after it ends. Agent Assist helps during the call, so a missed statement can still be said. Its ticks are only for the agent and never change a quality score.'],
]);

const agentAssist = {
  path: '/products/realtime-agent-assist/',
  title: 'Realtime Agent Assist: Live Call Guidance | PolyglotCX',
  description: 'Show agents the right step from your approved procedures, and what must be said, while the customer is on the line. In English and Hindi. Available on request.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Products', href: '/products/' }, { name: 'Realtime Agent Assist' }),
  ogType: 'product',
  jsonLd: [
    softwareAppJsonLd({ name: 'PolyglotCX Realtime Agent Assist', description: 'Live help for contact center agents: the right step from approved procedures and a checklist of what must be said, during the call, in English and Hindi. Works with Amazon Connect or a live transcript feed. Available on request.', url: '/products/realtime-agent-assist/', os: 'Web' }),
    assistFaq.jsonLd,
  ],
  body: `
${phero({
  eyebrow: `${statusPill('live')} &middot; Realtime Agent Assist`,
  h1: 'Help agents get it right <span class="hl">while the customer is still on the line</span>',
  lead: 'A customer says &ldquo;I&rsquo;ve lost my card&rdquo;. The agent sees the right step from your own approved procedure, and a list of what must be said that ticks itself off. It sits beside the phone screen they already use.',
  extra: `<p class="fine">For Amazon Connect, or any system that can send a live transcript. English and Hindi.</p><div class="acts"><a class="btn-xl primary" href="/contact/">Book a demo</a><a class="btn-xl outline" href="#how-it-works">See how it works</a></div>`,
})}
<section class="wrap">
  <h2 class="h2">QA tells you what went wrong. Assist helps stop it happening.</h2>
  <div class="cmp">
    <div class="cmp-col bad">
      <div class="cmp-h">After the call</div>
      <div class="cmp-li"><span class="x">&times;</span><span>A missed disclosure is found in QA &mdash; <b>after</b> the customer has hung up</span></div>
      <div class="cmp-li"><span class="x">&times;</span><span>Agents search for the procedure while the customer <b>waits on hold</b></span></div>
      <div class="cmp-li"><span class="x">&times;</span><span>New hires learn the policy from a coaching session <b>a week later</b></span></div>
    </div>
    <div class="cmp-col good">
      <div class="cmp-h">With Agent Assist</div>
      <div class="cmp-li"><span class="y">&check;</span><span>What is still to be said shows <b>before the call ends</b></span></div>
      <div class="cmp-li"><span class="y">&check;</span><span>The right step comes up as the customer asks &mdash; <b>from your approved procedure</b></span></div>
      <div class="cmp-li"><span class="y">&check;</span><span>New hires see <b>the approved steps</b> from their first call</span></div>
    </div>
  </div>
  <p class="sub after">Want every call scored afterwards too? See <a href="/products/ai-quality-management/">AI Quality Management</a>.</p>
</section>
<section class="wrap" id="how-it-works">
  <h2 class="h2">Your approved words, at the right moment</h2>
  ${featHero({ kicker: 'The right step', title: 'The customer says it. The step appears', body: 'PolyglotCX listens for the phrases your QA managers add to each procedure, also when they are said a little differently. When one comes up, the agent sees the matching step and why it was shown.', points: ['<b>Steps you approved</b>, word for word, not written by AI', '<b>Helpful or Not now</b> &mdash; one click, and you see which procedures help', '<b>Search</b> every approved procedure at any time'], visual: `<div class="fh-visual">
    <div class="transcript-line cust"><span class="tl-who">Customer</span><span class="tl-txt">Mera <span class="hl">card kho gaya</span> hai, please help.</span></div>
    <div class="say"><b>Block the card first</b> &mdash; confirm who is calling, then block the card before anything else. <span style="color:var(--mut)">From: Lost or stolen card, step 1</span></div>
    <div class="mini-row"><span class="mn">Did this help?</span><span class="score-pill sp-g">Helpful</span></div>
  </div>` })}
  ${featHero({ kicker: 'What must be said', title: 'A list that ticks itself off', body: 'Identity checks, disclosures, consent: you decide what must be said on every call, or only when a certain procedure comes up. Items tick when the agent says them. Near the end of the call, the screen shows what is still missing.', points: ['<b>Take items from your scorecard</b>, or write your own', '<b>The agent stays in charge</b> &mdash; tick one by hand, or undo it', '<b>Never a score</b> &mdash; ticks are only there to help the agent'], visual: `<div class="fh-visual">
    <div class="mini-row"><span class="mn">Recording notice</span><span class="score-pill sp-g">said at 0:05</span></div>
    <div class="mini-row"><span class="mn">Identity check</span><span class="score-pill sp-g">said at 0:41</span></div>
    <div class="mini-row key"><span class="mn">Replacement card fee</span><span class="score-pill sp-y">still to say</span></div>
  </div>` })}
  ${featHero({ kicker: 'SOP library', title: 'Nothing reaches an agent without approval', body: 'Upload a procedure as Word, PDF or text and it is split into steps at its headings, with no words changed. A second person approves every version, and agents keep the old one until the new one is approved.', points: ['<b>Two people</b> &mdash; nobody can approve their own procedure', '<b>See what changed</b> between versions', '<b>Review reminders</b> 14 days before a procedure is due'], visual: `<div class="fh-visual">
    <div class="mini-row"><span class="mn">Lost or stolen card</span><span class="score-pill sp-g">approved</span></div>
    <div class="mini-row"><span class="mn">Change of address</span><span class="score-pill sp-y">waiting for approval</span></div>
    <div class="mini-row"><span class="mn">Fee reversal</span><span class="score-pill sp-b">review due soon</span></div>
  </div>` })}
</section>
<section class="wrap">
  <h2 class="h2">Where the live words come from</h2>
  ${cardGrid([
    { title: 'Amazon Connect', body: 'Reads the live transcript from Contact Lens real-time analytics in your own AWS account. The panel opens in its own window or inside Amazon Connect.', link: ['Amazon Connect integration', '/integrations/amazon-connect/'] },
    { title: 'Another phone system', body: 'If your phone system or transcription product can send its live transcript, it can feed Agent Assist. We give your engineers an address, a key and a short guide.' },
    { title: 'Genesys Cloud', body: 'Agents can search the approved procedures today. Live steps during the call are planned.', link: ['Genesys Cloud integration', '/integrations/genesys-cloud/'] },
  ], 3)}
</section>
<section class="wrap">
  <h2 class="h2">Built so agents and callers can trust it</h2>
  ${vlist([
    '<b>The call&rsquo;s words are not kept</b> &mdash; only the last 12 words of each speaker are held in memory, until the call ends',
    '<b>No AI model involved</b> &mdash; the words are compared with your own phrases on the PolyglotCX server',
    '<b>Help, not surveillance</b> &mdash; managers see how often each procedure was shown, not which agent saw it',
    '<b>Honest when it can&rsquo;t hear</b> &mdash; if live words stop arriving, the agent is told and can tick the list by hand',
    '<b>Off until you turn it on</b> &mdash; switched on per organisation, and each procedure is given to the queues you choose',
  ])}
</section>
<section class="wrap">
  <h2 class="h2">What is ready, and what comes next</h2>
  ${cardGrid([
    { title: 'Live steps and must-say list', body: 'Approved steps, the list that ticks itself off, and the SOP library, in English and Hindi, on Amazon Connect or a live transcript feed.', tags: ['Available on request'] },
    { title: 'Live call alerts for supervisors', body: 'A warning when a customer stays unhappy during a call, so a supervisor can step in. Uses the sentiment that Amazon Connect, Genesys Cloud or your own feed already works out, in English and Hindi.', tags: ['Available on request'] },
    { title: 'Planned', body: 'Live steps for Genesys Cloud, more languages, and matching by meaning instead of phrases.', tags: ['Roadmap'] },
  ], 3)}
  <div class="roadmap-note"><b>Status: available on request.</b> We start on one test queue, so we can check the timing and the matching on your own calls first. Roadmap items are plans, not commitments.</div>
</section>
<section class="wrap">
  <h2 class="h2">Realtime Agent Assist, in short</h2>
  ${assistFaq.html}
</section>
${ctaBand({ h2: 'Try it on one queue', p: 'Bring one procedure your agents often get wrong. We&rsquo;ll show you how it looks during a call.', cta: ['Book a demo', '/contact/'] })}
`,
};

/* ═════════════════ CASE MANAGEMENT (roadmap) ═════════════════ */

const caseFaq = faq([
  ['Does PolyglotCX have case management today?', 'Not as a product. Native case management is on the roadmap. Today, voice-to-ticket drafts a structured ticket from every call, and connectors work with the helpdesk you already run.'],
  ['Which helpdesks does PolyglotCX work with?', 'Salesforce Service Cloud, Dynamics 365 Customer Service, ServiceNow, Zendesk and Freshdesk today, with Zoho Desk and HubSpot connectors in testing.'],
  ['Can QA results be written back to a case?', 'Yes, optionally. A private note with the score, scorecard and reason is added once the score is final, labelled as AI-generated or reviewed by a person.'],
]);

const caseMgmt = {
  path: '/products/case-management/',
  title: 'Contact Center Case Management (Roadmap) | PolyglotCX',
  description: 'Contact center case management on the PolyglotCX roadmap: cases, workflows, SLA tracking and escalation, linked to the conversations that created them.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Products', href: '/products/' }, { name: 'Case Management' }),
  jsonLd: [webPageJsonLd({ name: 'PolyglotCX Case Management', description: 'Contact center case management on the PolyglotCX roadmap.', url: '/products/case-management/' }), caseFaq.jsonLd],
  body: `
${phero({
  eyebrow: `${statusPill('road')} &middot; Case Management`,
  h1: 'Contact center <span class="hl">case management</span>, connected to the conversation',
  lead: 'Customer cases, workflows, SLA tracking and escalation &mdash; linked to the calls and messages that created them. This is on the PolyglotCX platform roadmap. Today, voice-to-ticket already drafts a structured case from every call.',
  extra: `<div class="acts"><a class="btn-xl primary" href="/contact/">Shape it with us</a><a class="btn-xl outline" href="/products/ai-quality-management/">See voice-to-ticket today</a></div>`,
})}
<section class="wrap">
  <h2 class="h2">Where case management fits</h2>
  <p class="sub">PolyglotCX already turns a conversation into a structured ticket with priority, category, action items and sentiment. Native case management extends that into a full workflow layer for customer service teams.</p>
  ${cardGrid([
    { title: 'Cases from conversations', body: 'Every call and message drafts a case automatically via voice-to-ticket — no manual re-keying. Built into AI Quality Management; the case workspace is planned.' },
    { title: 'Workflows &amp; SLAs', body: 'Configurable states, assignment rules and SLA timers, with escalation when a target is at risk. Planned.' },
    { title: 'Escalation with evidence', body: 'Escalate a case with the transcript, the grounded summary and the QA evaluation attached — the back office has the full picture. Planned.' },
  ], 3)}
</section>
<section class="wrap">
  <h2 class="h2">Works with the helpdesk you already run</h2>
  <p class="sub">Until native case management ships, PolyglotCX connects to the case and helpdesk systems you use now.</p>
  ${cardGrid([
    { title: 'Voice-to-ticket', body: 'Every call produces a structured ticket: priority P1&ndash;P4, category, a one-line subject, a full description, action items and sentiment.' },
    { title: 'QA for resolved cases', body: 'Connectors collect resolved email and chat cases from Salesforce Service Cloud, Dynamics 365 Customer Service, ServiceNow, Zendesk and Freshdesk, match the case owner to an agent, and score them. Zoho Desk and HubSpot connectors are in testing.' },
    { title: 'A QA note on the case', body: 'Optionally, a private note is added to the case with the score, scorecard and reason, written only once the score is final and labelled as AI-generated or reviewed by a person.' },
  ], 3)}
</section>
<section class="wrap">
  <div class="roadmap-note"><b>Status: roadmap.</b> We are not selling a case-management product today. If customer-service case management is on your evaluation list, talk to us &mdash; design-partner input shapes what we build first, and voice-to-ticket is already built.</div>
</section>
<section class="wrap"><h2 class="h2">Case management FAQ</h2>${caseFaq.html}</section>
${ctaBand({ h2: 'Tell us how you run cases today', p: 'A short call on your current case workflow and escalation paths &mdash; it directly informs the roadmap.', cta: ['Talk to us', '/contact/'] })}
`,
};

/* ═════════════════ CRM (roadmap) ═════════════════ */

const crmFaq = faq([
  ['Does PolyglotCX include a CRM?', 'Not today. A contact-center CRM and Customer 360 is on the roadmap. PolyglotCX works with the CRM you already run.'],
  ['How does PolyglotCX get data into my CRM?', 'Each call produces a structured ticket and a CRM-ready summary. Results are published over Kafka, and QA notes can be written to Salesforce, Dynamics 365, ServiceNow, Zendesk and Freshdesk cases.'],
  ['Can we influence what the Customer 360 includes?', 'Yes. Design-partner input shapes the roadmap; tell us which fields and signals your agents need.'],
]);

const crm = {
  path: '/products/crm/',
  title: 'Contact Center CRM & Customer 360 (Roadmap) | PolyglotCX',
  description: 'A contact center CRM and Customer 360 on the PolyglotCX roadmap: profiles, interaction history and contact-center context in one record.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Products', href: '/products/' }, { name: 'CRM & Customer 360' }),
  jsonLd: [webPageJsonLd({ name: 'PolyglotCX CRM & Customer 360', description: 'A contact center CRM and Customer 360 on the PolyglotCX roadmap.', url: '/products/crm/' }), crmFaq.jsonLd],
  body: `
${phero({
  eyebrow: `${statusPill('road')} &middot; CRM &amp; Customer 360`,
  h1: 'A <span class="hl">Customer 360</span> built for contact centers',
  lead: 'Customer profiles, interaction history and full contact-center context &mdash; queues, dispositions, sentiment and QA outcomes &mdash; in one record. A native CRM / Customer 360 is on the PolyglotCX roadmap. Today the platform integrates with the CRM you already run.',
  extra: `<div class="acts"><a class="btn-xl primary" href="/contact/">Shape it with us</a><a class="btn-xl outline" href="/integrations/">See CRM integrations</a></div>`,
})}
<section class="wrap">
  <h2 class="h2">Contact-center context, in one place</h2>
  <p class="sub">Most CRMs were not built for the contact center. A PolyglotCX Customer 360 would centre the record on interactions &mdash; every call, message, disposition, sentiment reading and QA score against the customer.</p>
  ${cardGrid([
    { title: 'Unified customer record', body: 'Identity resolved across channels, with tags, risk score and lifetime interaction history. Planned.' },
    { title: 'Interaction analytics', body: 'Sentiment trend, contact frequency, unresolved cases and QA outcomes per customer. Planned.' },
    { title: 'CRM integrations today', body: 'Voice-to-ticket already publishes structured results to your CRM and BI warehouse over Kafka. Already built.' },
  ], 3)}
</section>
<section class="wrap">
  <h2 class="h2">Contact-center context in the CRM you run now</h2>
  ${vlist([
    '<b>Structured ticket from every call</b> &mdash; priority, category, subject, description, action items and sentiment',
    '<b>CRM-ready summary</b> &mdash; one of four summaries written for each call, alongside a customer recap and a supervisor note',
    '<b>QA notes on cases</b> &mdash; a private note with the score and reason on Salesforce, Dynamics 365, ServiceNow, Zendesk and Freshdesk cases',
    '<b>Every result as an event</b> &mdash; call, language, ticket, summaries and evaluation published over Kafka for your CRM, warehouse and alerting',
  ])}
</section>
<section class="wrap">
  <div class="roadmap-note"><b>Status: roadmap.</b> PolyglotCX does not ship a CRM today. If a contact-center Customer 360 matters to your evaluation, talk to us &mdash; and use the <a href="/integrations/">integrations</a> to push PolyglotCX context into your current CRM now.</div>
</section>
<section class="wrap"><h2 class="h2">CRM FAQ</h2>${crmFaq.html}</section>
${ctaBand({ h2: 'What would your Customer 360 need?', p: 'Tell us which fields and signals your agents actually need at a glance &mdash; it shapes the roadmap.', cta: ['Talk to us', '/contact/'] })}
`,
};

/* ═════════════════ SOLUTIONS ═════════════════ */

const ccFaq = faq([
  ['What does PolyglotCX do for a contact center today?', 'AI Quality Management scores 100% of calls, chats and emails against your scorecards with evidence, runs the QA workflow of sampling, disputes and calibration, turns evaluations into coaching, and flags compliance risks. Realtime Agent Assist shows agents approved steps during the call, in English and Hindi. Both are available on request. The Softphone and Agent Workspace are in development.'],
  ['Do we need to change our telephony?', 'No. PolyglotCX connects to Amazon Connect, Genesys Cloud, Twilio, NICE CXone, Five9, Dynamics 365 Contact Center and SIPREC recording sources, and to helpdesks for chat and email.'],
  ['What do agents see?', 'Their own evaluations with the evidence behind each score, a 12-week trend and most-missed items. They can acknowledge a score, dispute specific items and appeal once. Evaluations held for review are not shown until a person has checked them.'],
  ['Can we keep our existing QA scorecards?', 'Yes. Import them from PDF, Word or text, keep one per queue and channel, and keep their version history.'],
]);

const entFaq = faq([
  ['Does PolyglotCX support single sign-on?', 'Yes. Each organisation can use OpenID Connect single sign-on with Microsoft Entra ID, Okta, Google Workspace or any OIDC provider, and password sign-in can be switched off for its users.'],
  ['Is personal data removed before AI processing?', 'Yes. Card numbers, codes and government IDs are always redacted before any AI model sees a transcript, plus whatever your organisation&rsquo;s policy adds, and redacted words are silenced in the stored recording.'],
  ['What does the audit log record?', 'Every change, every sign-in and every read of sensitive data, such as viewing a transcript or playing a recording, with user, role, organisation, action and time. It is kept for at least 180 days, with an append-only copy.'],
  ['Can PolyglotCX run in our own cloud account?', 'Yes. PolyglotCX can be deployed into your own AWS account and region as a dedicated deployment, with encrypted storage and off-server backups. AI scoring uses a cloud AI service on redacted transcripts; ask us about AI processing location.'],
  ['Who can change an evaluation score?', 'Only supervisors for their own queues and QA managers for the organisation. Admins configure the platform and can read everything, but cannot change a score.'],
]);

const govFaq = faq([
  ['Can PolyglotCX handle Indian languages and mixed-language calls?', 'Yes. 40+ languages are detected automatically, including calls that switch languages, and Sarvam can be chosen as the speech engine for India&rsquo;s 22 scheduled languages.'],
  ['How are citizens&rsquo; personal details protected?', 'Government IDs, card numbers and other personal data are redacted before any AI model sees the transcript, including digits in Indian scripts, and redacted words are silenced in the stored recording.'],
  ['Can we show how a score was reached?', 'Yes. Every criterion has a justification and a transcript quote checked against the transcript, linked to the moment in the recording.'],
  ['How long is data kept?', 'Each organisation sets its own retention periods for recordings, transcripts, summaries and whole calls, which can be locked. The audit log is always kept for at least 180 days.'],
]);

const bpoFaq = faq([
  ['Can one PolyglotCX deployment serve many BPO clients?', 'Yes. In BPO mode each client is its own organisation with isolated data, its own scorecards, quotas and settings. Your platform team works across clients, each client&rsquo;s users see only their own organisation, and cross-client requests are blocked at the API.'],
  ['Can each client use its own QA scorecard?', 'Yes. Import a client&rsquo;s existing form from PDF, Word or text and keep it client-specific with its version history, or share a global scorecard across clients. Each campaign queue can have its own call and chat/email scorecards.'],
  ['Can a client keep its AI usage on its own key?', 'Yes. A client can bring its own AI key (BYOK), encrypted at rest, and usage is tracked against per-client quotas.'],
  ['How do clients see results?', 'A client admin sees their own organisation&rsquo;s reports, evaluations and disputes. Evaluations can be searched and exported to CSV, and Managed Services can produce weekly insight reports for you.'],
  ['Which telephony do your BPO clients need?', 'PolyglotCX connects to Amazon Connect, Genesys Cloud CX, Twilio, NICE CXone, Five9, Dynamics 365 Contact Center and SIPREC recording sources, configured per client organisation.'],
]);

const SOLUTION_PAGES = {
  'contact-center': {
    audience: 'contact centers',
    title: 'AI QA and Agent Tools for Contact Centers | PolyglotCX',
    description: 'Score 100% of calls, chats and emails with evidence, coach every agent and catch compliance risks, on the telephony you already run.',
    h1: 'AI-powered <span class="hl">contact center transformation</span>',
    lead: 'Give agents better tools and give quality teams 100% coverage &mdash; without ripping out your telephony. PolyglotCX layers AI quality management, an agent softphone and a unified workspace on top of the CCaaS you already run.',
    values: [
      '<b>100% QA coverage</b> instead of the small sample you review manually today',
      '<b>Multilingual by design</b> — auto language detection and code-switching',
      '<b>Evidence-backed scoring</b> supervisors and agents actually trust',
      '<b>One agent workspace</b> for voice, context and AI assistance (in development)',
      '<b>Screen Behaviour QA</b> — the half of performance no voice tool can see',
      '<b>Connects in a day</b> to Amazon Connect, Genesys Cloud, Twilio and SIPREC',
    ],
    products: ['ai-quality-management', 'softphone', 'agent-desktop'],
    extra: `
<section class="wrap">
  <h2 class="h2">Every person in the contact center gets something different</h2>
  ${cardGrid([
    { title: 'QA analysts', body: 'Stop listening to calls to fill in forms. Check AI evaluations in about two minutes using the quote and the moment in the recording behind each score, work a review queue with due dates, and calibrate with colleagues.' },
    { title: 'Supervisors', body: 'See every call in your queues scored, not a sample. Agents who need attention are flagged automatically, and a coaching session can be created straight from an evaluation or a dispute.' },
    { title: 'Agents', body: 'Your own evaluations with the evidence behind each score, a weekly trend for the last 12 weeks and your most-missed items. Acknowledge, dispute specific items, and appeal once to a different QA manager.' },
    { title: 'Compliance', body: 'A severity-ranked compliance audit on every call, a recording-consent record for every voice call, and rules that escalate failures, with optional alerts to Slack or Teams.' },
    { title: 'Operations leaders', body: 'Compliance pass rates, language and sentiment, score distributions and leaderboards, with a click through to the calls behind any chart, and average score by business outcome.' },
    { title: 'Workforce and process teams', body: 'Screen Behaviour QA shows how calls were actually worked: CRM, idle and distraction time, hold overuse and after-call work, from a desktop recording.' },
  ], 3)}
</section>
<section class="wrap">
  <h2 class="h2">Calls, chats, emails, bots and IVRs on one standard</h2>
  ${vlist([
    '<b>Calls</b> &mdash; from Amazon Connect, Genesys Cloud, Twilio, NICE CXone, Five9, Dynamics 365 Contact Center, SIPREC or a file drop',
    '<b>Chats and emails</b> &mdash; scored on their own scorecards, including resolved cases collected from your helpdesk',
    '<b>Voice bots and IVRs</b> &mdash; scored on bot and IVR scorecards, with containment and hand-off reasons',
    '<b>Every language</b> &mdash; 40+ detected automatically, including calls that switch languages mid-sentence',
    '<b>Your scorecards</b> &mdash; import your existing forms, one per queue and channel, with version history',
    '<b>Your rules</b> &mdash; auto-approve, flag, escalate or notify, based on score, compliance, risk and sentiment',
  ])}
</section>
<section class="wrap">
  <h2 class="h2">From first recording to full coverage</h2>
  <p class="sub">Connect one queue&rsquo;s recordings, import its scorecard and let PolyglotCX score every call for a week while your QA team reviews a random sample alongside it. Once AI and reviewers agree, switch on rules, start coaching from the AI&rsquo;s plans, and add the next queue. Read <a href="/resources/how-automated-call-scoring-works/">how automated call scoring works</a> and <a href="/resources/call-center-qa-sampling-vs-100-percent-coverage/">sampling vs 100% coverage</a> before you start.</p>
</section>
<section class="wrap"><h2 class="h2">What contact centers ask us</h2>${ccFaq.html}</section>`,
    faqJsonLd: () => ccFaq.jsonLd,
  },
  'bpo': {
    audience: 'BPOs &amp; outsourcers',
    title: 'QA Software for BPOs: Multi-Client Call QA | PolyglotCX',
    description: 'Multi-client QA for BPOs: each client isolated with its own scorecards, quotas, AI keys and reports, and 100% of calls scored with evidence.',
    h1: 'QA and reporting <span class="hl">across every client</span>',
    lead: 'BPOs live or die on quality scores and client trust. PolyglotCX is multi-tenant at the core &mdash; run every client from one deployment with hard isolation, per-client quotas and billing, and client-ready reporting.',
    values: [
      '<b>Hard tenant isolation</b> — cross-client access blocked at the API layer',
      '<b>Per-client quotas &amp; billing</b> with transparent usage tracking',
      '<b>Client-ready scorecards</b> and weekly insight reports out of the box',
      '<b>100% coverage</b> to win and defend SLAs on quality',
      '<b>BYOK</b> — clients can bring their own AI keys for data governance',
      '<b>Managed option</b> — our specialists calibrate and report for you',
    ],
    products: ['ai-quality-management', 'agent-desktop'],
    extra: `
<section class="wrap">
  <h2 class="h2">One deployment. Every client kept apart.</h2>
  <p class="sub">In BPO mode each client is its own organisation inside PolyglotCX. Your platform team works across all of them; each client&rsquo;s own users see only their organisation, and requests across clients are blocked at the API, not just hidden in the interface.</p>
  ${cardGrid([
    { title: 'An organisation per client', body: 'Each client gets its own queues, agents, people and roles, evaluation settings, retention and agent sign-ins. A client admin manages their own settings and sees their own reports.' },
    { title: 'The client&rsquo;s scorecard, not yours', body: 'Import each client&rsquo;s existing form from PDF, Word or text, keep it client-specific with its version history, or share one global scorecard across clients that use the same standard.' },
    { title: 'Campaigns as lines of business', body: 'Each queue gets its own call and chat/email scorecards and analysis modules, so a sales campaign and a service campaign for the same client are scored on different terms.' },
    { title: 'Per-client data governance', body: 'Per-client usage quotas and cost tracking, a client&rsquo;s own AI key (BYOK, encrypted at rest), and AI model and speech engine chosen per client.' },
    { title: 'Every language the client serves', body: '40+ languages auto-detected, code-switching included, with custom vocabulary per client and per queue for product names and plan names.' },
    { title: 'Whatever telephony the client runs', body: 'Amazon Connect, Genesys Cloud CX, Twilio, NICE CXone, Five9, Dynamics 365 Contact Center and SIPREC, set up per organisation, so each client&rsquo;s calls land in the right place.' },
  ], 3)}
</section>
<section class="wrap">
  <h2 class="h2">Numbers a client will accept</h2>
  ${vlist([
    '<b>100% coverage</b> &mdash; every call, chat and email scored against the client&rsquo;s scorecard, not just a small sample',
    '<b>Evidence in every evaluation</b> &mdash; a justification and transcript quote per criterion, checked against the transcript',
    '<b>Fair human review</b> &mdash; random samples per agent, disputes and appeals to a QA manager, and calibration with both scores kept',
    '<b>Recording consent on record</b> &mdash; every voice call carries a consent record; calls where the caller declined go to review',
    '<b>Reports and exports</b> &mdash; evaluation search and CSV export, outcome reports by queue, and a disputes report with overturn rate and decision time',
    '<b>Everything logged</b> &mdash; rule triggers, redactions, calibrations, disputes and token usage, kept for at least 180 days',
  ])}
</section>
<section class="wrap">
  <h2 class="h2">Start with one client campaign</h2>
  <p class="sub">Connect one campaign&rsquo;s recordings, import its scorecard, score 100% of its calls and calibrate against your QA team for a week. Then show the client full-coverage results before you scale to the next. Our guide to <a href="/resources/ai-quality-assurance-for-bpos-india/">AI QA for BPOs</a> has a 30-day plan, and <a href="/services/managed-services/">Managed Services</a> can run calibration and reporting for you.</p>
</section>
${bpoFaq.html ? `<section class="wrap"><h2 class="h2">What BPOs ask us</h2>${bpoFaq.html}</section>` : ''}`,
    faqJsonLd: () => bpoFaq.jsonLd,
  },
  'enterprise': {
    audience: 'enterprises',
    title: 'Enterprise Contact Center AI Software | PolyglotCX',
    description: 'Enterprise contact center AI with SSO, MFA, role-based access, a full access audit, per-organisation retention and PII redaction before any AI model.',
    h1: 'Enterprise contact center AI, <span class="hl">governed properly</span>',
    lead: 'One security and governance model across quality management, the softphone and the agent workspace. Built for regulated industries and multi-region rollouts.',
    values: [
      '<b>MFA + per-tenant OIDC SSO</b> and role-based access with queue scoping',
      '<b>PII redacted before any AI call</b> — cards, IDs, phones, emails, DOBs',
      '<b>Dedicated deployment</b> — your own AWS account and region on request',
      '<b>Full access audit</b> — every change and every transcript view or recording play',
      '<b>Multi-tenant</b> for business units, with per-unit model configuration',
      '<b>BYOK</b> keys encrypted at rest, never returned by the API',
    ],
    products: ['ai-quality-management', 'softphone', 'agent-desktop'],
    extra: `
<section class="wrap">
  <h2 class="h2">The right people, and only them</h2>
  ${cardGrid([
    { title: 'Single sign-on per organisation', body: 'OpenID Connect with Microsoft Entra ID, Okta, Google Workspace or any OIDC provider, set up per organisation. Password sign-in can be switched off for that organisation&rsquo;s users.' },
    { title: 'Two-step sign-in', body: 'An authenticator app is required for admins by default and available to everyone else, with one-time recovery codes. Repeated wrong passwords lock the account.' },
    { title: 'Roles that separate duties', body: 'Agents see only their own evaluations. Supervisors work their own queues, QA managers the whole organisation. Admins configure and read everything but cannot change a score.' },
  ], 3)}
</section>
<section class="wrap">
  <h2 class="h2">Personal data handled with care at every step</h2>
  ${vlist([
    '<b>Redaction before AI</b> &mdash; cards, codes and government IDs always, plus your organisation&rsquo;s policy, including digits and names in Indian scripts',
    '<b>Recordings muted too</b> &mdash; every redacted word is silenced in the stored recording, and raw audio is encrypted until it has been muted',
    '<b>Speech engine choice</b> &mdash; with the default engine, recordings never leave your PolyglotCX server; external engines are chosen per organisation',
    '<b>Retention per organisation</b> &mdash; separate periods for recordings, transcripts, summaries and whole calls, which a platform administrator can lock',
    '<b>Encrypted secrets</b> &mdash; connector credentials, SSO secrets and BYOK keys encrypted at rest and never returned by the API',
    '<b>AI guardrails</b> &mdash; conversations are treated as data, not instructions; attempts to instruct the AI send the evaluation to a person',
  ])}
</section>
<section class="wrap">
  <h2 class="h2">Evidence for your auditors</h2>
  <p class="sub">Every change, every sign-in and every read of sensitive data &mdash; viewing a transcript, playing a recording &mdash; is written to the audit log with user, role, organisation, action and time. The audit log is kept for at least 180 days, and every entry is also written to an append-only copy the application cannot change.</p>
  <p class="sub">For regulated organisations, PolyglotCX can run as a dedicated deployment in your own AWS account and region, with encrypted storage, off-server backups and alarms. AI scoring uses a cloud AI service, and transcripts are redacted before they are sent; talk to us about where AI processing runs for your deployment.</p>
</section>
<section class="wrap"><h2 class="h2">What security teams ask us</h2>${entFaq.html}</section>`,
    faqJsonLd: () => entFaq.jsonLd,
  },
  'government': {
    audience: 'government &amp; public sector teams',
    title: 'Government & Public Sector Contact Center AI | PolyglotCX',
    description: 'Multilingual, auditable contact center AI for government: transparent scoring, PII redaction, consent records and a full access audit.',
    h1: 'Public service that <span class="hl">speaks every language</span>',
    lead: 'Citizen contact centers handle many languages and high scrutiny. PolyglotCX brings multilingual analytics, transparent evidence-backed scoring and a full audit trail &mdash; with PII protection built in and deployment in the region you need.',
    values: [
      '<b>Auto language detection</b> and code-switching for real citizen calls',
      '<b>Transparent scoring</b> — every result cites the transcript line',
      '<b>Full audit trail</b> for FOI, oversight and complaints handling',
      '<b>PII redaction</b> before any AI processing, with a redaction log',
      '<b>Dedicated deployment</b> in your own cloud account and region',
      '<b>Accessibility</b> — QA covers IVR and AI-bot "agents" too',
    ],
    products: ['ai-quality-management', 'agent-desktop'],
    extra: `
${languageSection()}
<section class="wrap">
  <h2 class="h2">Quality you can show, in every language</h2>
  ${cardGrid([
    { title: 'Citizens&rsquo; languages, not just English', body: '40+ languages detected automatically, including calls that mix languages. For India, Sarvam can be chosen as the speech engine for the 22 scheduled languages.' },
    { title: 'Redaction that understands Indian scripts', body: 'Government IDs and card numbers are always removed before AI, including digits written in Indian scripts or spoken as words, and names given after cues such as &ldquo;मेरा नाम&rdquo;.' },
    { title: 'Bots and IVRs held to a standard', body: 'Self-service lines are scored on their own scorecards, with containment, hand-off reasons and failed intents, so citizens who cannot use them are visible.' },
  ], 3)}
</section>
<section class="wrap">
  <h2 class="h2">Every decision can be explained</h2>
  ${vlist([
    '<b>Scores with evidence</b> &mdash; every criterion carries a justification and a transcript quote, checked against the transcript',
    '<b>Consent on record</b> &mdash; each voice call records how the caller was told about recording; calls where they declined go to a person',
    '<b>Fair to staff</b> &mdash; agents can dispute a score and appeal to a different QA manager, with every decision justified and logged',
    '<b>Who saw what</b> &mdash; every transcript view and recording play is audited, and the audit log is kept for at least 180 days',
    '<b>Retention you control</b> &mdash; set how long recordings, transcripts and records are kept, and lock it so local admins cannot change it',
    '<b>Plain reporting</b> &mdash; search and export evaluations, outcome reports by queue, and a disputes report with decision times',
  ])}
  <p class="sub after">PolyglotCX can run as a dedicated deployment in your own cloud account and region. AI scoring uses a cloud AI service, and transcripts are redacted before they are sent; talk to us about AI processing location requirements for your programme.</p>
</section>
<section class="wrap"><h2 class="h2">What public bodies ask us</h2>${govFaq.html}</section>`,
    faqJsonLd: () => govFaq.jsonLd,
  },
};

function solutionPage(slug) {
  const s = SOLUTIONS.find((x) => x.slug === slug);
  const d = SOLUTION_PAGES[slug];
  return {
    path: `/solutions/${slug}/`,
    title: d.title,
    description: d.description,
    breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Solutions', href: '/solutions/' }, { name: s.name }),
    jsonLd: [webPageJsonLd({ name: d.title, description: d.description, url: `/solutions/${slug}/` }), ...(d.faqJsonLd ? [d.faqJsonLd()] : [])],
    body: `
${phero({ h1: d.h1, lead: d.lead, extra: `<div class="acts"><a class="btn-xl primary" href="/contact/">Book a demo</a><a class="btn-xl outline" href="/products/">Explore the platform</a></div>` })}
<section class="wrap">
  <h2 class="h2">What ${d.audience} get from the platform</h2>
  ${vlist(d.values)}
</section>
<section class="wrap">
  <h2 class="h2">Where to start</h2>
  ${cardGrid(d.products.map((ps) => {
    const p = PRODUCTS.find((x) => x.slug === ps);
    return { title: `${p.name} <span class="st">${statusLabel(p.status)}</span>`, body: PRODUCT_LONG[ps], link: [`See ${p.name}`, `/products/${ps}/`] };
  }), 3)}
</section>${d.extra ? '\n' + d.extra : ''}
${ctaBand({ h2: `See PolyglotCX for ${d.audience}`, p: 'A 30-minute session mapped to your environment, your telephony and your reporting.' })}
`,
  };
}

const solFaq = faq([
  ['Can one organisation use more than one of these solutions?', 'Yes. Every solution runs on the same platform, so an enterprise can keep business units apart the way a BPO keeps clients apart, and a public body can use the same single sign-on and audit log as an enterprise.'],
  ['Which phone systems does PolyglotCX work with?', 'Amazon Connect, Genesys Cloud, Twilio, NICE CXone, Five9, Dynamics 365 Contact Center, SIPREC recording sources or a file drop. You keep the phone system you already run.'],
  ['Do we have to rewrite our scorecards?', 'No. Import the forms you use today from PDF, Word or text. You can keep one per queue and channel, and every version is kept.'],
  ['Can it run in our own cloud account?', 'Yes, as a dedicated deployment in your own AWS account and region. AI scoring uses a cloud AI service, and transcripts are redacted before they are sent, so ask us about AI processing location if that matters to you.'],
]);

const solutionsHub = {
  path: '/solutions/',
  title: 'Contact Center Solutions by Team & Sector | PolyglotCX',
  description: 'PolyglotCX solutions for contact centers, BPOs, enterprise and government: AI quality management, agent tooling and multilingual analytics.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Solutions' }),
  jsonLd: [webPageJsonLd({ name: 'PolyglotCX Solutions', description: 'Contact center solutions by team and sector.', url: '/solutions/' }), solFaq.jsonLd],
  body: `
${phero({ h1: 'Contact center solutions, <span class="hl">by team and sector</span>', lead: 'The same platform, framed around the outcomes each kind of organisation needs &mdash; from quality coverage in an enterprise contact center to multi-client reporting in a BPO.' })}
<section class="wrap">
  ${solutionTiles()}
</section>
<section class="wrap">
  <h2 class="h2">Which one sounds like you?</h2>
  ${cardGrid([
    { title: 'You run your own contact center', body: 'Your analysts can only listen to a small sample. Score every call, chat and email instead, let people check the AI&rsquo;s work in about two minutes per review, and turn the results into coaching.', link: ['Contact center QA', '/solutions/contact-center/'] },
    { title: 'You run calls for other companies', body: 'Each client is its own organisation, with its own scorecard, usage quota and reports. Each client&rsquo;s users see only their own organisation, and requests across clients are blocked at the API.', link: ['QA for BPOs', '/solutions/bpo/'] },
    { title: 'Security has to approve it first', body: 'Single sign-on, two-step sign-in and roles that separate duties: admins can set up the platform but cannot change a score. Personal data is redacted before any AI model sees a transcript.', link: ['Enterprise controls', '/solutions/enterprise/'] },
    { title: 'You answer to the public', body: 'Citizens call in many languages and decisions get questioned. 40+ languages are detected automatically, every score shows its evidence, and every transcript view is logged.', link: ['Public sector contact centers', '/solutions/government/'] },
  ], 2)}
</section>
<section class="wrap">
  <h2 class="h2">What every team gets</h2>
  ${vlist([
    '<b>Every conversation scored</b> &mdash; calls, chats and emails, against your own scorecard',
    '<b>Proof behind each score</b> &mdash; a reason and a transcript quote, linked to the moment in the recording',
    '<b>A fair process for agents</b> &mdash; they can dispute a score, and appeal once to a different QA manager',
    '<b>Coaching from real calls</b> &mdash; a session can be created straight from an evaluation',
    '<b>Personal data protected</b> &mdash; redacted before AI sees it, and silenced in the stored recording',
    '<b>A record of who did what</b> &mdash; changes, sign-ins and transcript views, kept for at least 180 days',
  ])}
</section>
<section class="wrap">
  <h2 class="h2">Start with one queue, not the whole floor</h2>
  <p class="sub">Connect one queue&rsquo;s recordings and import its scorecard. Let PolyglotCX score every call for a week while your QA team reviews a random sample alongside it. When the two agree, switch on your rules, start coaching and add the next queue. Our guide to <a href="/resources/how-automated-call-scoring-works/">how automated call scoring works</a> explains what happens at each step, and <a href="/resources/call-center-qa-sampling-vs-100-percent-coverage/">sampling vs 100% coverage</a> shows what a sample alone would miss.</p>
</section>
<section class="wrap"><h2 class="h2">Questions about choosing a solution</h2>${solFaq.html}</section>
<section class="wrap">
  <div class="mg-band">
    <div>
      <h2 class="h3">Need help getting there? Services</h2>
      <p class="sub"><a href="/services/professional-services/">Professional Services</a> plans and delivers the transformation; <a href="/services/managed-services/">Managed Services</a> runs your quality operations once it is live &mdash; calibration, reporting and compliance escalation.</p>
      <div class="acts"><a class="btn-xl primary" href="/services/">Explore services</a></div>
    </div>
    <div>
      <div class="roi-card"><span class="rl">Time to first scored call</span><span class="rv">&lt; 1 week</span></div>
      <div class="roi-card"><span class="rl">Calibration cadence</span><span class="rv">Weekly</span></div>
      <div class="roi-card"><span class="rl">Compliance escalation SLA</span><span class="rv">Same day</span></div>
    </div>
  </div>
</section>
${ctaBand({ h2: 'Find the right starting point', p: 'Tell us your sector, telephony and team size &mdash; we&rsquo;ll map the fastest path to value.' })}
`,
};

/* ═════════════════ INTEGRATIONS ═════════════════ */

const INTEGRATION_PAGES = {
  'amazon-connect': {
    title: 'Amazon Connect Integration for AI QA | PolyglotCX',
    description: 'Integrate Amazon Connect with PolyglotCX: CTR event ingestion and S3 recording pickup for automated quality management, speech analytics and AI call scoring.',
    h1: 'PolyglotCX for <span class="hl">Amazon Connect</span>',
    lead: 'Calls land in PolyglotCX the moment Amazon Connect writes them &mdash; agent ID, queue and metadata included &mdash; and flow straight into the AI Quality Management pipeline.',
    supported: [
      ['Contact Trace Record events', 'Connect posts CTR events to PolyglotCX as calls complete, carrying agent, queue and disposition metadata.'],
      ['S3 recording pickup', 'PolyglotCX reads the call recording from your Connect S3 bucket automatically, validated by magic bytes.'],
      ['API-key authentication', 'A per-tenant API key secures the ingestion endpoint; content-hash dedup makes retries safe.'],
    ],
    assist: 'During the call: <a href="/products/realtime-agent-assist/">Realtime Agent Assist</a> shows agents the right step from your approved procedures, using Contact Lens real-time analytics. Available on request.',
    roadmap: 'An embedded softphone / agent-workspace experience for Amazon Connect (via the CCP and amazon-connect-streams) is part of the Softphone and Agent Workspace development track.',
  },
  'genesys-cloud': {
    title: 'Genesys Cloud Integration for AI QA | PolyglotCX',
    description: 'Connect Genesys Cloud CX to PolyglotCX: collect finished calls with agent, queue and bot details over the API, or stream audio with AudioHook.',
    h1: 'PolyglotCX for <span class="hl">Genesys Cloud CX</span>',
    lead: 'Two ways in: a native connector that collects finished calls and recordings with their agent, queue and bot details, or AudioHook v2 streaming. Either way, every call is transcribed, redacted and scored with evidence.',
    supported: [
      ['Genesys Cloud API connector', 'Collects finished voice conversations and their recordings using an OAuth client, with the agent, the queue and, when no person joined, the bot or IVR flow. Filter by queue and choose your Genesys region.'],
      ['AudioHook v2 streaming', 'Genesys streams call audio to PolyglotCX over a WebSocket; each connection needs the integration&rsquo;s API key, can require a signed request, and can be limited to your organisation ID.'],
      ['Same pipeline, same output', 'Calls from either route produce the same transcript, summaries, ticket and evidence-backed QA evaluation as any other source.'],
    ],
    roadmap: 'A Genesys embeddable / WebRTC-station agent experience is part of the Softphone and Agent Workspace development track.',
  },
  'twilio': {
    title: 'Twilio Recording Integration for AI QA | PolyglotCX',
    description: 'Integrate Twilio with PolyglotCX: signature-validated recording callbacks feeding automated quality management, AI call scoring and speech analytics.',
    h1: 'PolyglotCX for <span class="hl">Twilio</span>',
    lead: 'Recordings flow into PolyglotCX as they complete, via a signature-validated RecordingStatusCallback &mdash; no polling, and failed downloads are retried.',
    supported: [
      ['RecordingStatusCallback', 'Twilio calls a PolyglotCX webhook when each recording is ready; the file is fetched and queued.'],
      ['Full signature validation', 'Every callback is verified against the Twilio signature before it is trusted.'],
      ['Retried downloads', 'Twilio is answered at once and the recording is downloaded in the background, so long recordings do not time out. If a download fails, it is retried for about two and a half hours, then logged as an error.'],
    ],
    roadmap: 'A Twilio-backed browser softphone using Twilio Voice SDK is part of the softphone development track.',
  },
};

const INTEGRATION_GUIDE = {'amazon-connect': 'amazon-connect-automated-qa', 'genesys-cloud': 'genesys-cloud-automated-qa', 'twilio': 'twilio-call-recording-qa'};

function integrationPage(slug) {
  const it = INTEGRATIONS.find((x) => x.slug === slug);
  const d = INTEGRATION_PAGES[slug];
  return {
    path: `/integrations/${slug}/`,
    title: d.title,
    description: d.description,
    breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Integrations', href: '/integrations/' }, { name: it.name }),
    jsonLd: [webPageJsonLd({ name: d.title, description: d.description, url: `/integrations/${slug}/` })],
    body: `
${phero({ h1: d.h1, lead: d.lead, extra: `<div class="acts"><a class="btn-xl primary" href="/contact/">Talk to an architect</a><a class="btn-xl outline" href="/products/ai-quality-management/">See AI Quality Management</a></div>` })}
<section class="wrap">
  <h2 class="h2">How the ${it.name} integration works</h2>
  ${cardGrid(d.supported.map(([t, b], i) => ({ title: t, body: b })), 3)}
  ${INTEGRATION_GUIDE[slug] ? `<p class="sub after">Step by step: <a href="/resources/${INTEGRATION_GUIDE[slug]}/">read the ${it.name} QA setup guide</a></p>` : ''}
  ${d.assist ? `<p class="sub after">${d.assist}</p>` : ''}
  <div class="roadmap-note"><b>On the roadmap:</b> ${d.roadmap} Follow the <a href="/products/softphone/">softphone</a> and <a href="/products/agent-desktop/">agent workspace</a> for progress.</div>
</section>
<section class="wrap">
  <h2 class="h2">Every call, scored and structured</h2>
  ${vlist([
    '<b>100% QA coverage</b> — every ' + it.name + ' call evaluated against your scorecard',
    '<b>Multilingual transcription</b> with auto language detection and custom vocabulary',
    '<b>Evidence-backed scores</b> with a transcript quote behind every criterion',
    '<b>Voice-to-ticket</b> — a structured CRM ticket drafted from each call',
    '<b>Screen Behaviour QA</b> and a Coaching Hub on top of the same data',
    '<b>Results out over Kafka</b> to your CRM, BI warehouse and alerting',
  ])}
</section>
${ctaBand({ h2: `Connect ${it.name} in a day`, p: 'Bring one real recording and we&rsquo;ll run it through the full pipeline on the call.' })}
`,
  };
}

const integrationsHub = {
  path: '/integrations/',
  title: 'Contact Center & CRM Integrations | PolyglotCX',
  description: 'Connect Amazon Connect, Genesys, NICE CXone, Five9, Twilio and SIPREC, and write QA results back to Salesforce, ServiceNow, Zendesk and more.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Integrations' }),
  jsonLd: [webPageJsonLd({ name: 'PolyglotCX Integrations', description: 'Contact center telephony and event-stream integrations.', url: '/integrations/' })],
  body: `
${phero({ h1: 'Works with the stack <span class="hl">you already run</span>', lead: 'Native contact-center connectors, streaming and file ingestion, and CRM write-back &mdash; one unified pipeline. Every source is validated, deduplicated by content hash and processed identically &mdash; safe for retries, safe for scale.' })}
<section class="wrap">
  <h2 class="h2">CCaaS &amp; telephony</h2>
  ${cardGrid([
    { title: 'Amazon Connect', body: 'CTR event integration plus S3 recording pickup. Calls land the moment Connect writes them.', tags: ['CTR + S3 events', 'API key auth'], link: ['Amazon Connect integration', '/integrations/amazon-connect/'] },
    { title: 'Genesys Cloud CX', body: 'Two ways in: a native connector that collects finished calls with agent, queue and bot details, or AudioHook v2 streaming, secured by an API key and optionally limited to your organisation ID.', tags: ['native connector', 'AudioHook v2'], link: ['Genesys Cloud integration', '/integrations/genesys-cloud/'] },
    { title: 'Twilio', body: 'RecordingStatusCallback with full signature validation. Callbacks are answered at once and recordings downloaded in the background, with failed downloads retried for about two and a half hours.', tags: ['signature verified', 'retried downloads'], link: ['Twilio integration', '/integrations/twilio/'] },
    { title: 'NICE CXone', body: 'Native connector that syncs contacts and their recordings from CXone into the pipeline on a schedule.', tags: ['native connector'] },
    { title: 'Five9', body: 'Native connector that collects Five9 recordings and call data over SFTP.', tags: ['native connector', 'SFTP'] },
    { title: 'Dynamics 365 Contact Center', body: 'Native connector for conversations handled in Microsoft Dynamics 365 Contact Center.', tags: ['native connector'] },
    { title: 'SIPREC (RFC 7866)', body: 'Standards-based session recording from Cisco Unified CM, Avaya Communication Manager, Asterisk and FreeSWITCH. HMAC-SHA256 secured.', tags: ['Cisco · Avaya · Asterisk', 'HMAC'] },
    { title: 'Kafka Connect / Kinesis Firehose', body: 'Stream recordings at scale through your existing event backbone. SHA-256 dedup makes retries idempotent.', tags: ['idempotent', 'HMAC'] },
    { title: 'S3 / Directory watchers', body: 'Point PolyglotCX at a bucket or a folder. New recordings are picked up automatically.', tags: ['auto-poll', 'backfill'] },
  ], 3)}
  <h2 class="h2">CRM &amp; helpdesk</h2>
  <p class="sub">Link each evaluated conversation to its case and, optionally, write a private QA note back &mdash; only once the score is final, labelled as AI or reviewed.</p>
  <div class="plat-strip">
    <div class="plat-c"><div class="pn">Salesforce</div><div class="pd">Service Cloud</div></div>
    <div class="plat-c"><div class="pn">Dynamics 365</div><div class="pd">Customer Service</div></div>
    <div class="plat-c"><div class="pn">ServiceNow</div><div class="pd">CSM</div></div>
    <div class="plat-c"><div class="pn">Zendesk</div><div class="pd">Support</div></div>
    <div class="plat-c"><div class="pn">Freshdesk</div><div class="pd">tickets</div></div>
    <div class="plat-c"><div class="pn">Zoho Desk</div><div class="pd">in testing</div></div>
    <div class="plat-c"><div class="pn">HubSpot</div><div class="pd">Service Hub &middot; in testing</div></div>
    <div class="plat-c"><div class="pn">+ Kafka events</div><div class="pd">your BI &amp; alerting</div></div>
  </div>
  <h2 class="h2">Developer-first</h2>
  ${cardGrid([
    { title: 'REST API + drag &amp; drop', body: 'POST a multipart file or drop it in the browser. WAV, MP3, M4A, OGG, FLAC, WebM, MP4, MOV — validated by magic bytes.' },
    { title: 'WebSocket streaming', body: 'Push live audio over an API-key-authenticated socket for near-real-time processing.' },
    { title: 'Results out via Kafka', body: 'Every processed call publishes a structured JSON event — call ID, language, ticket, summaries, evaluation.' },
  ], 3)}
</section>
${ctaBand({ h2: 'Don&rsquo;t see your platform?', p: 'If it can produce an audio file or a webhook, we can ingest it. Tell us what you run.', cta: ['Talk to an architect', '/contact/'] })}
`,
};

/* ═════════════════ SERVICES ═════════════════ */

const svcFaq = faq([
  ['Do we need services to use PolyglotCX?', 'No. Your own team can run the platform. Services are there if you want help planning and setting it up, or would like us to run the weekly quality work for you.'],
  ['Can we start with one service and move to the other?', 'Yes. Professional Services can hand over to Managed Services once you are live, or to your own team if you prefer to run it yourselves.'],
  ['Can you advise us without a PolyglotCX deployment?', 'Yes. Professional Services is usually delivered around PolyglotCX, but the advisory and operating-model work can stand on its own.'],
  ['Do we lose control if you run it for us?', 'No. You keep full access to the platform and every evaluation, with weekly reviews and shared dashboards.'],
  ['How is the work scoped?', 'By your call volumes, languages and compliance needs. It starts with a short call about your current systems, your quality process and your goals.'],
]);

const servicesHub = {
  path: '/services/',
  title: 'Professional & Managed Contact Center Services | PolyglotCX',
  description: 'Professional Services for contact center transformation (advisory, CCaaS migration, implementation) and Managed Services to run your QA operations.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Services' }),
  jsonLd: [webPageJsonLd({ name: 'PolyglotCX Services', description: 'Professional Services and Managed Services for the contact center.', url: '/services/' }), svcFaq.jsonLd],
  body: `
${phero({
  h1: 'We help you launch, then keep quality running',
  lead: 'Software is half the job. PolyglotCX offers <b>Professional Services</b> to plan and deliver a contact center transformation, and <b>Managed Services</b> to run your quality operations once it is live.',
})}
<section class="wrap">
  ${cardGrid(SERVICES.map((s) => ({
    title: s.name, body: s.desc, level: 2,
    link: [`See ${s.name}`, `/services/${s.slug}/`],
  })), 2)}
</section>
<section class="wrap">
  <h2 class="h2">Which one do you need?</h2>
  <div class="cmp">
    <div class="cmp-col">
      <h3 class="cmp-h">Professional Services, to get you live</h3>
      <div class="cmp-li"><span class="y">&check;</span><span><b>You are changing something</b>: a new phone platform, a new QA process, or both</span></div>
      <div class="cmp-li"><span class="y">&check;</span><span><b>What we do</b>: assessment, platform choice and migration, setup, integrations and training</span></div>
      <div class="cmp-li"><span class="y">&check;</span><span><b>How long</b>: in stages, so value lands early; a wider transformation is typically a few months</span></div>
      <div class="cmp-li"><span class="y">&check;</span><span><b>You end up with</b>: a team that can run it without us</span></div>
    </div>
    <div class="cmp-col">
      <h3 class="cmp-h">Managed Services, to keep it running</h3>
      <div class="cmp-li"><span class="y">&check;</span><span><b>You are short of QA people</b>, or want yours coaching instead of scoring</span></div>
      <div class="cmp-li"><span class="y">&check;</span><span><b>What we do</b>: run the platform, check the AI&rsquo;s scores, report and escalate risks</span></div>
      <div class="cmp-li"><span class="y">&check;</span><span><b>How long</b>: ongoing, and typically in full operation inside the first month</span></div>
      <div class="cmp-li"><span class="y">&check;</span><span><b>You end up with</b>: a quality desk that reports to you every week</span></div>
    </div>
  </div>
</section>
<section class="wrap">
  <h2 class="h2">A normal week with Managed Services</h2>
  ${vlist([
    '<b>We check the AI</b> &mdash; our QA specialists review a set of evaluations and calibrate the scores',
    '<b>We tune the rules</b> &mdash; so that only evaluations you can trust are approved automatically',
    '<b>We watch for risk</b> &mdash; serious compliance issues reach your named contacts the same day, with the quote attached',
    '<b>We report</b> &mdash; a weekly summary of agent results, compliance trends, coaching priorities and root causes',
    '<b>We keep coaching moving</b> &mdash; sessions, follow-ups and action items in the Coaching Hub',
  ])}
</section>
<section class="wrap"><h2 class="h2">Questions about our services</h2>${svcFaq.html}</section>
<section class="wrap">
  <div class="mg-band">
    <div>
      <h2 class="h3">Built by CCaaS practitioners, not just software engineers</h2>
      <p class="sub">Our founding architects have delivered CCaaS and AI programmes for banks, insurers, telcos and public sector across Asia. We know what a QA week actually looks like &mdash; and what supervisors will and won&rsquo;t adopt.</p>
      <div class="acts"><a class="btn-xl primary" href="/contact/">Scope an engagement</a></div>
    </div>
    <div>
      <div class="roi-card"><span class="rl">Time to first scored call</span><span class="rv">&lt; 1 week</span></div>
      <div class="roi-card"><span class="rl">Calibration cadence</span><span class="rv">Weekly</span></div>
      <div class="roi-card"><span class="rl">Compliance escalation SLA</span><span class="rv">Same day</span></div>
    </div>
  </div>
</section>
${ctaBand({ h2: 'Tell us where you are on the journey', p: 'A short call on your current stack, quality process and goals &mdash; we&rsquo;ll propose the right mix of software and services.' })}
`,
};

const psFaq = faq([
  ['What does a contact center transformation engagement cover?', 'Typically: a current-state assessment, a target operating model, CCaaS platform selection or migration, PolyglotCX implementation (ingestion, scorecards, rules, vocabulary), integration engineering, and training and change management for supervisors and agents.'],
  ['Do you only work with PolyglotCX customers?', 'Professional Services is usually delivered around a PolyglotCX deployment, but the advisory and operating-model work stands on its own. Talk to us about your situation.'],
  ['How long does a typical engagement run?', 'A focused implementation reaches its first scored call in less than a week. A broader transformation — migrating CCaaS, redesigning QA and rolling out coaching — is typically a few months, run in stages so value lands early.'],
  ['Who delivers the work?', 'Practitioners who have built and run contact-center and CCaaS programmes for banks, insurers, telcos and public sector — not a generalist body shop.'],
]);

const professionalServices = {
  path: '/services/professional-services/',
  title: 'Contact Center Transformation Services | PolyglotCX',
  description: 'Contact center transformation services: advisory, target operating model, CCaaS migration, implementation, integration engineering and training.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Services', href: '/services/' }, { name: 'Professional Services' }),
  ogType: 'website',
  jsonLd: [
    serviceJsonLd({ name: 'PolyglotCX Professional Services', description: 'Contact center transformation: advisory, CCaaS migration, platform implementation, integration engineering and enablement.', url: '/services/professional-services/', serviceType: 'Contact center transformation and implementation' }),
    psFaq.jsonLd,
  ],
  body: `
${phero({
  h1: 'Contact center <span class="hl">transformation</span>, delivered',
  lead: 'Advisory and delivery for teams modernising their contact center &mdash; from operating model and CCaaS migration through PolyglotCX implementation, integrations and enablement. Run in stages so value lands early.',
  extra: `<div class="acts"><a class="btn-xl primary" href="/contact/">Scope an engagement</a><a class="btn-xl outline" href="/services/managed-services/">See Managed Services</a></div>`,
})}
<section class="wrap">
  <h2 class="h2">From strategy to first scored call</h2>
  ${cardGrid([
    { title: 'Assessment &amp; strategy', body: 'Current-state review of your telephony, QA process, tooling and metrics, and a target operating model with a staged roadmap.' },
    { title: 'CCaaS selection &amp; migration', body: 'Provider-agnostic advice on Amazon Connect, Genesys, Twilio and others &mdash; and hands-on migration support with minimal disruption.' },
    { title: 'Platform implementation', body: 'Stand up PolyglotCX end to end: ingestion, weighted scorecards, the rule engine, custom vocabulary, queues and roles.' },
    { title: 'Integration engineering', body: 'Wire PolyglotCX into your CRM, BI warehouse, ticketing and alerting over Kafka, webhooks and APIs.' },
    { title: 'Training &amp; enablement', body: 'Working sessions for QA leads, supervisors and agents so the new process is adopted, not just installed.' },
    { title: 'Change management', body: 'Rollout planning, calibration workshops and success metrics to make the transformation stick.' },
  ], 3)}
</section>
<section class="wrap">
  <h2 class="h2">Practitioners, not a body shop</h2>
  ${vlist([
    '<b>CCaaS delivery experience</b> across banking, insurance, telco and public sector in Asia',
    '<b>Provider-agnostic</b> &mdash; advice that isn&rsquo;t tied to one telephony vendor',
    '<b>Staged delivery</b> &mdash; first scored call in less than a week, not a big-bang cutover',
    '<b>Evidence-first QA design</b> &mdash; scorecards and rules supervisors will actually trust',
    '<b>Multilingual by default</b> &mdash; built for real, code-switched customer conversations',
    '<b>Hand-off to Managed Services</b> if you&rsquo;d rather we keep running it',
  ])}
</section>
<section class="wrap">
  <h2 class="h2">Professional Services, in short</h2>
  ${psFaq.html}
</section>
${ctaBand({ h2: 'Plan your transformation with us', p: 'A scoping call on your current stack, quality process and goals &mdash; we&rsquo;ll come back with a staged plan.', cta: ['Scope an engagement', '/contact/'] })}
`,
};

const msFaq = faq([
  ['What exactly do you run?', 'Platform operations, weekly human calibration of AI evaluations, rule-engine tuning, executive insight reporting, and same-day triage and escalation of high-severity compliance risks &mdash; with the evidence quote attached.'],
  ['Do we lose visibility if you manage it?', 'No. You keep full access to the platform and every evaluation. Managed Services is an operating layer on top, with weekly reviews and shared dashboards.'],
  ['Can you also design and run coaching programs?', 'Yes. We design coaching programs in the Coaching Hub — enrollment, session cadence and action-item follow-through — informed by your evaluation data.'],
  ['How fast can you take over?', 'From telephony connection to first scored call in less than a week. Full managed operation, including calibrated scorecards and reporting, is typically running inside the first month.'],
  ['Is it a fixed scope?', 'Engagements are scoped to your volumes, languages and compliance needs, with a monthly cadence and clear SLAs for calibration and escalation.'],
]);

const managedServices = {
  path: '/services/managed-services/',
  title: 'Managed Contact Center QA Services | PolyglotCX',
  description: 'Managed contact center QA: platform operations, weekly human calibration, executive reporting, compliance escalation and coaching program design.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Services', href: '/services/' }, { name: 'Managed Services' }),
  ogType: 'website',
  jsonLd: [
    serviceJsonLd({ name: 'PolyglotCX Managed Services', description: 'Managed contact center quality operations: platform operations, human calibration, insight reporting, compliance escalation and coaching program design.', url: '/services/managed-services/', serviceType: 'Managed contact center quality operations' }),
    msFaq.jsonLd,
  ],
  body: `
${phero({
  h1: 'Your quality function, <span class="hl">run for you</span>',
  lead: 'Don&rsquo;t have a QA team &mdash; or want yours focused on coaching, not scoring? Our specialists operate PolyglotCX on your behalf: calibration, scorecard tuning, weekly insight reports and compliance escalation.',
  extra: `<div class="acts"><a class="btn-xl primary" href="/contact/">Scope a managed engagement</a><a class="btn-xl outline" href="/services/professional-services/">See Professional Services</a></div>`,
})}
<section class="wrap">
  <h2 class="h2">QA coverage without the headcount</h2>
  ${cardGrid([
    { title: 'Platform operations', body: 'We run ingestion, monitor pipeline health, manage custom vocabulary and keep your scorecards aligned to evolving business rules.' },
    { title: 'Human calibration', body: 'Our QA specialists review AI evaluations weekly, calibrate scores, and tune rule-engine thresholds so auto-approval stays trustworthy.' },
    { title: 'Insight reporting', body: 'Weekly executive summaries: agent leaderboards, compliance trends, coaching priorities and root-cause themes across your queues.' },
    { title: 'Compliance watch', body: 'High-severity risks are triaged and escalated to your named contacts within agreed SLAs &mdash; with the evidence quote attached.' },
    { title: 'Coaching program design', body: 'We design and run coaching programs in the Coaching Hub &mdash; enrollment, session cadence and action-item follow-through.' },
    { title: 'Onboarding &amp; migration', body: 'From telephony connection to first scored call in less than a week. We handle source integration, scorecard build and team training.' },
  ], 3)}
  <div class="mg-band">
    <div>
      <h2 class="h3">Built by architects who designed and ran contact centers &mdash; not just software</h2>
      <p class="sub">Our founding architects have delivered CCaaS and AI programmes for banks, insurers, telcos and public sector across Asia. We know what a QA week actually looks like &mdash; and what supervisors will and won&rsquo;t adopt.</p>
    </div>
    <div>
      <div class="roi-card"><span class="rl">Time to first scored call</span><span class="rv">&lt; 1 week</span></div>
      <div class="roi-card"><span class="rl">Calibration cadence</span><span class="rv">Weekly</span></div>
      <div class="roi-card"><span class="rl">Compliance escalation SLA</span><span class="rv">Same day</span></div>
    </div>
  </div>
</section>
<section class="wrap">
  <h2 class="h2">Managed Services, in short</h2>
  ${msFaq.html}
</section>
${ctaBand({ h2: 'QA coverage without the headcount', p: 'Tell us your volumes and languages &mdash; we&rsquo;ll scope a managed engagement in one call.', cta: ['Scope a managed engagement', '/contact/'] })}
`,
};

/* ═════════════════ RESOURCES ═════════════════ */

// Capabilities that ship today — described here, and linked to the live product.
const CAPABILITIES = [
  ['Quality management', 'Contact center quality management', 'What contact center QA is &mdash; coverage, scorecards, calibration and coaching &mdash; and how PolyglotCX runs all of it automatically, on 100% of calls.'],
  ['AI Quality Management', 'Automated AI quality assurance', 'Every call scored against your weighted scorecard automatically &mdash; 100% coverage, in any language, in about a minute per call.'],
  ['AI call scoring', 'Evidence-backed scoring', 'A per-criterion score with a direct transcript quote behind it, plus supervisor calibration kept side by side with the AI score.'],
  ['Agent coaching', 'AI agent coaching &amp; Coaching Hub', 'Every evaluation generates a coaching plan; the Coaching Hub turns those into programs, scheduled sessions and tracked, due-dated action items.'],
  ['Speech analytics', 'Speech &amp; conversation analytics', 'Transcription, diarization, sentiment, topics and compliance analysis across every voice conversation &mdash; the input to scoring and coaching.'],
  ['Screen Behaviour QA', 'Screen Behaviour QA', 'Vision AI scores how the agent actually worked the call &mdash; CRM vs idle vs distraction time, hold overuse, after-call work and 8 behaviour flags.'],
  ['QA workflow', 'Random sampling, disputes &amp; appeals', 'Fair random samples per agent for human review, a review queue, and disputes that agents can appeal to a QA manager &mdash; all audited.'],
  ['Voice bots', 'Voice bot &amp; IVR quality analytics', 'Score AI voice bots and IVRs on their own scorecards and track containment rate, hand-off reasons and failed intents.'],
  ['Digital channels', 'Chat &amp; email QA', 'Chat and email conversations evaluated like calls, with the same evidence, coaching and review workflow.'],
  ['Multilingual', 'Multilingual &amp; code-switching analytics', 'Auto language detection, native transcription of mixed-language speech such as Hinglish, and queue-scoped custom vocabulary.'],
];

// How-to articles / explainers — genuinely still being written.
const GUIDES = [
  ['Guide', 'Contact center softphone guide', 'WebRTC, CTI, provider abstraction and what "browser-based" really means.'],
  ['Guide', 'What is a unified agent workspace?', 'Bringing voice, digital, context and AI assistance into one workspace.'],
  ['Guide', 'Amazon Connect softphone guide', 'The CCP, amazon-connect-streams and embedding an agent softphone in Amazon Connect.'],
  ['Guide', 'Genesys Cloud softphone &amp; QA guide', 'AudioHook streaming, embeddables and layering AI QA on Genesys.'],
  ['Explainer', 'Contact center case management', 'Voice-to-ticket, workflows, SLAs and escalation.'],
  ['Explainer', 'Contact center CRM &amp; Customer 360', 'Why service teams need an interaction-first customer record.'],
];

const resourcesHub = {
  path: '/resources/',
  title: 'Contact Center Resources & Guides | PolyglotCX',
  description: 'Guides on AI contact center QA: Hinglish and Indian-language calls, QA for BPOs, Amazon Connect, Genesys and Twilio, plus what PolyglotCX offers today.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Resources' }),
  jsonLd: [webPageJsonLd({ name: 'PolyglotCX Resources', description: 'Available AI quality management and coaching capabilities, plus guides on contact center technology.', url: '/resources/' })],
  body: `
${phero({ h1: 'Learn the <span class="hl">modern contact center</span>', lead: 'Automated AI quality management &mdash; scoring, speech analytics and agent coaching for voice conversations &mdash; is available on the platform today. Our guides cover multilingual and Hinglish QA, QA for BPOs, Amazon Connect and how to choose a vendor.' })}
<section class="wrap">
  <h2 class="h2">Automated AI QA &amp; coaching &mdash; live now</h2>
  <p class="sub">These are shipping capabilities of <a href="/products/ai-quality-management/">AI Quality Management</a>, not roadmap items. Each links to the details.</p>
  <div class="res-grid">
    ${CAPABILITIES.map(([k, t, d]) => `<a class="res-card is-live" href="/products/ai-quality-management/"><div class="rk">${k}</div><h3>${t}</h3><p>${d}</p>${statusPill('live')}</a>`).join('')}
  </div>
</section>
<section class="wrap">
  <h2 class="h2">Read now</h2>
  <div class="res-grid">
    ${ARTICLES.map((a) => `<a class="res-card is-live" href="/resources/${a.slug}/"><div class="rk">${a.kicker}</div><h3>${a.h1.replace(/<[^>]+>/g, '')}</h3><p>${a.card}</p><span class="badge-live">Read guide</span></a>`).join('')}
  </div>
</section>
<section class="wrap">
  <h2 class="h2">More guides on the way</h2>
  <p class="sub">Deep-dive articles on the topics below. The capability exists today where it maps to a shipping feature &mdash; these are the written guides that are still on the way.</p>
  <div class="res-grid">
    ${GUIDES.map(([k, t, d]) => `<article class="res-card"><div class="rk">${k}</div><h3>${t}</h3><p>${d}</p><span class="badge-soon">Coming soon</span></article>`).join('')}
  </div>
  <p class="fine">Want one of these sooner, or a topic that isn&rsquo;t listed? <a href="/contact/">Tell us</a>.</p>
</section>
${ctaBand({ h2: 'Rather see it than read it?', p: 'Book a working session and we&rsquo;ll run your calls through automated QA and coaching, live.' })}
`,
};

/* ═════════════════ PRICING ═════════════════ */

const pricingFaq = faq([
  ['What does the pricing cover?', 'These plans are for AI Quality Management, which is available on request. Realtime Agent Assist is also available on request and is not part of these plans; contact us about it. The Contact Center Softphone and Agent Workspace are in development — pricing for those will be set with design partners; contact us.'],
  ['How does token-based quota work?', 'Each plan includes a monthly AI token allowance, roughly proportional to call volume. Usage is tracked per customer per month with a transparent table — you always see consumption and estimated cost before you hit a limit.'],
  ['What is BYOK and why would I use it?', 'Bring Your Own Key: store your own AI provider key, encrypted at rest, and AI costs are billed directly to your account at provider rates. Available on Professional and Enterprise. Ideal for enterprises with existing AI agreements or data-governance requirements.'],
  ['Can we run multiple business units or clients on one deployment?', 'Yes — PolyglotCX is multi-tenant by design. Each organisation gets isolated data, its own quota and license, optional model overrides and its own scorecards. BPOs serve many clients from a single deployment.'],
  ['Is there a commitment?', 'Trials are set up with you on request: free for 14 days, with no card. Paid plans are monthly; enterprise terms are annual with SLAs. You keep your data either way.'],
]);

const pricing = {
  path: '/pricing/',
  title: 'Pricing | AI Contact Center Quality Management | PolyglotCX',
  description: 'PolyglotCX pricing for AI Quality Management: simple monthly plans sized by call volume, with the full pipeline on every plan and BYOK from Professional.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Pricing' }),
  jsonLd: [webPageJsonLd({ name: 'PolyglotCX Pricing', description: 'Pricing for PolyglotCX AI Quality Management.', url: '/pricing/' }), pricingFaq.jsonLd],
  body: `
${phero({ h1: 'Start free. <span class="hl">Scale when it proves itself.</span>', lead: 'Simple monthly plans for <b>AI Quality Management</b>, sized by call volume. Every plan includes the full pipeline — transcription, QA, coaching and analytics. Bring your own AI key on Professional and Enterprise. Softphone and Agent Workspace will be priced with design partners.' })}
<section class="wrap">
  <div class="price-grid">
    <div class="price-c">
      <div class="price-n">Trial</div><div class="price-v">Free<span> &middot; 14 days</span></div><div class="price-d">~90 calls / month</div>
      <div class="price-f"><div>Full 8-stage pipeline</div><div>All 4 AI summaries</div><div>Automated QA scoring</div><div>1 organisation</div><div>Community support</div></div>
      <a class="btn-ghost" href="/contact/">Request a trial</a>
    </div>
    <div class="price-c">
      <div class="price-n">Starter</div><div class="price-v">Talk to us</div><div class="price-d">~500 calls / month</div>
      <div class="price-f"><div>Everything in Trial</div><div>Custom scorecards + rule engine</div><div>Custom vocabulary</div><div>Coaching Hub</div><div>Email support</div></div>
      <a class="btn-ghost" href="/contact/">Get a quote</a>
    </div>
    <div class="price-c pop">
      <div class="pop-badge">Recommended</div>
      <div class="price-n">Professional</div><div class="price-v">Talk to us</div><div class="price-d">~2,000 calls / month</div>
      <div class="price-f"><div>Everything in Starter</div><div>Screen Behaviour QA</div><div>All 9 ingestion sources</div><div>Kafka results publishing</div><div>BYOK (bring your own AI key)</div><div>Priority support</div></div>
      <a class="btn-grad" href="/contact/">Book a demo</a>
    </div>
    <div class="price-c">
      <div class="price-n">Enterprise</div><div class="price-v">Custom</div><div class="price-d">Unlimited calls</div>
      <div class="price-f"><div>Everything in Professional</div><div>Unlimited token quota</div><div>Multi-tenant / BPO mode</div><div>Per-tenant model configuration</div><div>Managed Services option</div><div>SLA + dedicated architect</div></div>
      <a class="btn-ghost" href="/contact/">Contact sales</a>
    </div>
  </div>
  <p class="fine">Volumes are indicative, based on typical 5-minute calls. Quotas are token-based with transparent per-customer usage tracking &mdash; and on Professional and Enterprise you can bring your own key to pay AI costs at source.</p>
</section>
<section class="wrap">
  <h2 class="h2">Fair questions, straight answers</h2>
  ${pricingFaq.html}
</section>
${ctaBand({ h2: 'Not sure which plan fits?', p: 'Tell us your monthly call volume and languages &mdash; we&rsquo;ll size it in one call.', cta: ['Get a tailored quote', '/contact/'] })}
`,
};

/* ═════════════════ COMPANY (About) ═════════════════ */

const company = {
  path: '/company/',
  title: 'About PolyglotCX | Contact Center Transformation Platform',
  description: 'PolyglotCX is a contact center transformation platform built by architects who designed and ran contact centers: multilingual and evidence-first.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Company' }),
  jsonLd: [webPageJsonLd({ name: 'About PolyglotCX', description: 'About the PolyglotCX platform and team.', url: '/company/' })],
  body: `
${phero({ h1: 'Built by architects who<br> <span class="hl">designed and ran contact centers</span>', lead: 'PolyglotCX is a contact center transformation platform. We started with the problem we knew best &mdash; quality management that never covers enough calls &mdash; and we are building outward from there, on top of the telephony you already run.' })}
<section class="wrap">
  <div class="prose">
    <h2>What we are &mdash; and aren&rsquo;t</h2>
    <p>PolyglotCX is a <strong>software platform for contact center transformation</strong>: AI Quality Management, a softphone and an agent workspace, plus Professional and Managed Services to deliver and run them. <strong>PolyglotCX is not a telecommunications carrier</strong> and does not provide PSTN, SIP trunking or telephony/carrier services. Voice connectivity is provided by your existing telephony provider or CCaaS &mdash; Amazon Connect, Genesys Cloud, Twilio, or your own SIP trunk &mdash; and our products connect to it. You keep your existing telephony relationship; we don&rsquo;t replace it.</p>
    <h2>Why we built this</h2>
    <p>Most contact-center software was designed for English-first, single-language markets and bolted multilingual support on later. Quality teams still review only a small sample of calls by hand. Agents still work a softphone, a CRM and a knowledge base in separate windows. And AI scores that arrive without evidence are scores nobody trusts.</p>
    <p>PolyglotCX is designed around four gaps:</p>
    <ul>
      <li><strong>Multilingual reality.</strong> Auto language detection, native code-switching and queue-scoped custom vocabulary &mdash; accurate data in, accurate intelligence out.</li>
      <li><strong>Scores without evidence.</strong> Every evaluation quotes the transcript line behind every criterion and keeps supervisor calibrations side by side with AI scores.</li>
      <li><strong>The invisible screen.</strong> Vision-based Screen Behaviour QA scores CRM usage, idle time and distraction &mdash; the half of agent performance no voice tool can see.</li>
      <li><strong>Bolted-on multi-tenancy.</strong> PolyglotCX is multi-tenant at the core: API-enforced isolation, per-customer quotas and billing, encrypted BYOK keys, per-tenant model configuration.</li>
    </ul>
    <h2>Where we are</h2>
    <p><strong>AI Quality Management</strong> and <a href="/products/realtime-agent-assist/">Realtime Agent Assist</a> are built and available on request. The <a href="/products/softphone/">Contact Center Softphone</a> and <a href="/products/agent-desktop/">Agent Workspace</a> are in active development and open to design partners. <a href="/products/case-management/">Case Management</a> and <a href="/products/crm/">CRM / Customer 360</a> are on the roadmap. We label every product by stage on purpose &mdash; a platform you can trust is one that tells you what is real.</p>
    <h2>How we work</h2>
    <p>Our founding architects have delivered CCaaS and AI programmes for banks, insurers, telcos and public sector across Asia. We know what a QA week actually looks like, and what supervisors will and won&rsquo;t adopt. Where teams want it, our <a href="/services/professional-services/">Professional Services</a> deliver the transformation and our <a href="/services/managed-services/">Managed Services</a> run it for you: calibration, scorecard tuning, weekly insight reports and same-day compliance escalation.</p>
    <h2>Get in touch</h2>
    <p>PolyglotCX is based in Bengaluru, India, and is built for contact centers across APAC and beyond. Reach us at <a href="mailto:contactus@polyglotcx.com">contactus@polyglotcx.com</a> or <a href="/contact/">book a platform demo</a>.</p>
  </div>
</section>
${ctaBand({ h2: 'The proof is your own audio', p: 'Bring your hardest call &mdash; heavy accent, mixed language, compliance-sensitive &mdash; as long as you have permission to share it. We&rsquo;ll score it in front of you.', cta: ['Put us to the test', '/contact/'] })}
`,
};

/* ═════════════════ CONTACT ═════════════════ */

const contact = {
  path: '/contact/',
  title: 'Contact PolyglotCX | Book a Contact Center QA Demo',
  description: 'Book a 30-minute PolyglotCX demo: we run your recording through AI Quality Management, size your ROI and map the integration to your telephony.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Contact' }),
  jsonLd: [webPageJsonLd({ name: 'Contact PolyglotCX', description: 'Contact the PolyglotCX team.', url: '/contact/' })],
  body: `
${phero({ h1: 'See PolyglotCX on <span class="hl">your own calls</span>', lead: '30 minutes. We score a recording you have permission to share, size your ROI, and map the integration to your telephony. No slideware.' })}
<section class="wrap contact">
  <form class="form-grid" id="lead-form" novalidate>
    <div class="fg"><label for="f-name">Full name *</label><input id="f-name" name="name" type="text" autocomplete="name" placeholder="Jane Tan" required></div>
    <div class="fg"><label for="f-email">Work email *</label><input id="f-email" name="email" type="email" autocomplete="email" placeholder="jane@company.com" required></div>
    <div class="fg"><label for="f-company">Company *</label><input id="f-company" name="company" type="text" autocomplete="organization" placeholder="Acme Insurance" required></div>
    <div class="fg"><label for="f-role">Your role</label><input id="f-role" name="role" type="text" placeholder="Head of CX / QA Manager / IT"></div>
    <div class="fg"><label for="f-vol">Monthly call volume</label><select id="f-vol" name="volume"><option>Under 1,000</option><option selected>1,000 – 10,000</option><option>10,000 – 50,000</option><option>50,000+</option></select></div>
    <div class="fg"><label for="f-tel">Telephony platform</label><select id="f-tel" name="telephony"><option>Amazon Connect</option><option>Genesys Cloud CX</option><option>Twilio</option><option>Avaya / Cisco (SIPREC)</option><option>Other / multiple</option></select></div>
    <div class="fg full"><label for="f-msg">What are you trying to solve?</label><textarea id="f-msg" name="message" rows="4" placeholder="e.g. We review under 2% of calls and our Tamil + English mix breaks our current transcription tool…"></textarea></div>
    <div class="fg full"><button class="btn-xl primary" style="width:100%" id="lead-submit" type="submit">Email my demo request</button></div>
  </form>
  <p class="form-note">The button opens your email app with your request written out, addressed to contactus@polyglotcx.com. Press Send there to finish. We reply within one business day. Your details are used only to arrange the demo &mdash; no mailing lists, no spam.</p>
  <div class="form-success" id="form-success" role="status" aria-live="polite">
    <p style="margin:0 0 10px"><b>Your email app should now be open with your request.</b> Press Send there to finish &mdash; we reply within one business day.</p>
    <p style="margin:0 0 14px;color:var(--mut)">Nothing opened, or you use webmail? Copy your request and send it to <a href="mailto:contactus@polyglotcx.com">contactus@polyglotcx.com</a>.</p>
    <button type="button" class="btn-xl" id="lead-copy">Copy my request</button>
  </div>
  <div class="grid3">
    <div class="card"><div class="card-t">Email</div><div class="card-d"><a href="mailto:contactus@polyglotcx.com" style="color:var(--mut)">contactus@polyglotcx.com</a></div></div>
    <div class="card"><div class="card-t">Based in</div><div class="card-d">Bengaluru, India &mdash; built for APAC and beyond</div></div>
    <div class="card"><div class="card-t">Response time</div><div class="card-d">Within one business day</div></div>
  </div>
</section>
`,
};

/* ═════════════════ 404 ═════════════════ */

const notFound = {
  path: '/404.html',
  title: 'Page not found | PolyglotCX',
  description: 'The page you were looking for could not be found.',
  noindex: true,
  body: `
<section class="nf">
  <div class="code">404</div>
  <h1>We couldn&rsquo;t find that page</h1>
  <p>It may have moved as the platform grew. Try one of these instead:</p>
  <div class="links">
    <a href="/">Home</a>
    <a href="/products/">Products</a>
    <a href="/products/ai-quality-management/">AI Quality Management</a>
    <a href="/solutions/">Solutions</a>
    <a href="/integrations/">Integrations</a>
    <a href="/contact/">Book a demo</a>
  </div>
</section>`,
};

/* ═════════════════ PRIVACY & COOKIES ═════════════════ */

const privacy = {
  path: '/privacy/',
  title: 'Privacy & Cookies | PolyglotCX',
  description: 'How polyglotcx.com handles your data: Google Analytics only if you accept cookies, demo requests by email, and how to change your choice.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Privacy &amp; cookies' }),
  jsonLd: [webPageJsonLd({ name: 'Privacy and cookies', description: 'How the polyglotcx.com website handles visitor data.', url: '/privacy/' })],
  body: `
${phero({ h1: 'Privacy &amp; cookies', lead: 'What this website collects, why, and how to change your choice. This page covers polyglotcx.com only, not the PolyglotCX product, which is covered by each customer&rsquo;s agreement.' })}
<section class="wrap"><article class="prose">
<h2>Who we are</h2>
<p>PolyglotCX, based in Bengaluru, India. Questions about this page or your data: <a href="mailto:contactus@polyglotcx.com">contactus@polyglotcx.com</a>.</p>

<h2>Analytics, only if you accept</h2>
<p>When you first visit, we ask whether you accept analytics cookies. If you accept, we use <b>Google Analytics 4</b> (provided by Google) to understand how the site is used. It sets cookies named <code>_ga</code> and <code>_ga_&lt;id&gt;</code> and records:</p>
<ul>
<li>the pages you view and how long you stay;</li>
<li>approximate location (country and city), device type and browser;</li>
<li>how you arrived, for example from a search engine or a link;</li>
<li>whether you started a demo request from the contact form.</li>
</ul>
<p>We have turned off Google&rsquo;s advertising features for this site: no ad personalisation and no Google signals. Google Analytics 4 does not log or store IP addresses. We see only totals and trends, not who you are.</p>
<p><b>If you decline,</b> Google Analytics is not loaded and no analytics cookies are set. We remember your choice in your browser&rsquo;s local storage, not in a cookie.</p>

<h2>Demo requests</h2>
<p>The contact form does not send anything to us by itself. It opens your own email app with your request written out, and we receive only what you choose to send. We use it to reply and arrange a demo &mdash; no mailing lists.</p>

<h2>Hosting and fonts</h2>
<p>The site is hosted on GitHub Pages, and its fonts come from Google Fonts. As with any website, your browser&rsquo;s requests to these services include your IP address so they can deliver the pages and fonts.</p>

<h2>Your choices</h2>
<ul>
<li>Change your analytics choice at any time with <b>Cookie settings</b> at the bottom of every page. Choosing Decline removes our analytics cookies.</li>
<li>Email us to ask what we hold about you, or to have it corrected or deleted.</li>
</ul>
<p><small>Last updated 22 December 2026.</small></p>
</article></section>
`,
};

/* ═════════════════ EXPORT ═════════════════ */

export const PAGES = [
  home,
  productsHub, aiqm, softphone, agentDesktop, agentAssist, caseMgmt, crm,
  solutionsHub,
  ...SOLUTIONS.map((s) => solutionPage(s.slug)),
  servicesHub, professionalServices, managedServices,
  integrationsHub,
  ...INTEGRATIONS.map((i) => integrationPage(i.slug)),
  resourcesHub,
  ...ARTICLE_PAGES,
  pricing,
  company,
  contact,
  privacy,
  notFound,
];
