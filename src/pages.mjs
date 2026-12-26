import { SITE, PRODUCTS, SOLUTIONS, SERVICES, INTEGRATIONS, statusLabel } from './nav.mjs';
import {
  phero, section, ctaBand, cardGrid, cardHtml, vlist, faq, statusPill,
  orgJsonLd, websiteJsonLd, softwareAppJsonLd, webPageJsonLd, serviceJsonLd,
  videoBlock, videoJsonLd,
} from './ui.mjs';
import { ARTICLES, ARTICLE_PAGES } from './articles.mjs';

const bc = (...items) => items;

/* ═════════ ICON / COPY MAPS ═════════ */
const PRODUCT_ICON = {
  'softphone': 'phone', 'agent-desktop': 'monitor', 'realtime-agent-assist': 'sparkles', 'ai-quality-management': 'chart',
  'case-management': 'clipboard', 'crm': 'users',
};
const SOLUTION_ICON = {
  'contact-center': 'headset', 'bpo': 'building', 'enterprise': 'shield', 'government': 'scale',
};
const INTEGRATION_ICON = {
  'amazon-connect': 'cloud', 'genesys-cloud': 'globe', 'twilio': 'phone',
};
const PRODUCT_LONG = {
  'softphone': 'A browser-based softphone for agent calling &mdash; call control, customer context and an AI copilot, connected to the telephony or CCaaS you already run.',
  'agent-desktop': 'A unified workspace bringing voice, chat, customer context, knowledge and AI assistance together in a single browser tab, on top of your existing telephony.',
  'realtime-agent-assist': 'Real-time guidance for agents during the conversation &mdash; live transcript, next-best actions, grounded knowledge answers and compliance prompts, on top of the CCaaS you already run.',
  'ai-quality-management': 'Automated quality assurance, speech analytics, evidence-backed scoring and agent coaching &mdash; for 100% of calls, chats and emails, in any language.',
  'case-management': 'Customer cases, workflows, SLA tracking and escalation, connected to the conversations that created them.',
  'crm': 'Customer profiles, interaction history and full contact-center context &mdash; a Customer 360 built for service teams.',
};

/* ═════════ SHARED FRAGMENTS ═════════ */

const PIPELINE = `
<div class="pipe-wrap">
  <div class="pipe-frame">
    <div class="pipe-head">
      <div class="pipe-title"><span class="ico" data-ico="settings" style="width:14px;height:14px"></span> AI Quality Management pipeline</div>
      <div class="pipe-lang" id="pipe-lang">Detected: English + Hindi (code-switched)</div>
      <div class="pipe-live">Live</div>
    </div>
    <div class="wave" id="wave" aria-hidden="true"></div>
    <div class="stages" id="stages">
      <div class="stage"><span class="si" data-ico="mic"></span><span class="sn">Transcribe</span><span class="sd">whisper-asr</span></div>
      <div class="stage"><span class="si" data-ico="users"></span><span class="sn">Diarize</span><span class="sd">speakers:2</span></div>
      <div class="stage"><span class="si" data-ico="shield"></span><span class="sn">Redact PII</span><span class="sd">4 events</span></div>
      <div class="stage"><span class="si" data-ico="edit"></span><span class="sn">Summarise</span><span class="sd">4 chains</span></div>
      <div class="stage"><span class="si" data-ico="search"></span><span class="sn">Ground</span><span class="sd">claims &check;</span></div>
      <div class="stage"><span class="si" data-ico="ticket"></span><span class="sn">Ticket</span><span class="sd">P2&middot;billing</span></div>
      <div class="stage"><span class="si" data-ico="chart"></span><span class="sn">QA Score</span><span class="sd">87/100</span></div>
      <div class="stage"><span class="si" data-ico="bolt"></span><span class="sn">Rules</span><span class="sd">auto-approve</span></div>
    </div>
    <div class="pipe-out" id="pipe-out">
      <div class="pout"><div class="pl"><i style="background:var(--blue)"></i>Transcript</div><div class="pv">Word-level, speaker-labelled, <b>PII redacted</b></div></div>
      <div class="pout"><div class="pl"><i style="background:var(--purple)"></i>CRM Ticket</div><div class="pv"><b>P2 &middot; Billing</b> &mdash; refund request, 3 action items</div></div>
      <div class="pout"><div class="pl"><i style="background:var(--green)"></i>QA Evaluation</div><div class="pv"><b>87/100</b> &mdash; evidence quoted per criterion</div></div>
      <div class="pout"><div class="pl"><i style="background:var(--amber)"></i>Coaching Plan</div><div class="pv">2 strengths &middot; <b>1 priority action</b></div></div>
    </div>
    <div class="pipe-timer">end-to-end <b id="pipe-t">0.0s</b></div>
  </div>
</div>`;

const STATS_BAND = `
<section class="stats-band">
  <div class="stats-in">
    <div class="stat reveal"><div class="sv">100%</div><div class="sl">of calls QA-evaluated<br><b>not just a small sample</b></div></div>
    <div class="stat reveal"><div class="sv">~1 min</div><div class="sl">to process a 5-minute call<br><b>end-to-end</b></div></div>
    <div class="stat reveal"><div class="sv">20&rarr;2</div><div class="sl">minutes per QA review<br><b>a 90% reduction</b></div></div>
    <div class="stat reveal"><div class="sv">40+</div><div class="sl">languages auto-detected<br><b>including code-switching</b></div></div>
  </div>
</section>`;

const ROI = `
<section class="wrap" style="padding-top:10px">
  <div class="eyebrow reveal">ROI calculator</div>
  <h2 class="h2 reveal">See what manual QA <span class="bl">is really costing you</span></h2>
  <div class="roi reveal">
    <div class="roi-l">
      <h3>Your contact center</h3>
      <p>Drag the sliders &mdash; savings update live.</p>
      <div class="slider-g"><label for="r-calls">Calls per month <b id="rv-calls">10,000</b></label><input type="range" id="r-calls" min="1000" max="100000" step="1000" value="10000"></div>
      <div class="slider-g"><label for="r-reviewed">Calls reviewed by hand per month <b id="rv-reviewed">300</b></label><input type="range" id="r-reviewed" min="50" max="5000" step="50" value="300"></div>
      <div class="slider-g"><label for="r-cost">Avg analyst cost / month (USD) <b id="rv-cost">$3,500</b></label><input type="range" id="r-cost" min="1500" max="9000" step="250" value="3500"></div>
    </div>
    <div class="roi-r">
      <div class="roi-card"><span class="rl">Reviewer hours freed per month</span><span class="rv" id="ro-hours">90</span></div>
      <div class="roi-card"><span class="rl">Calls reviewed with PolyglotCX</span><span class="rv" style="color:var(--blue)" id="ro-after">10,000</span></div>
      <div class="roi-card hl"><span class="rl">Est. annual review time saved</span><span class="rv" id="ro-save">$23,600</span></div>
      <div class="roi-card"><span class="rl">Coverage increase</span><span class="rv" style="color:var(--purple)" id="ro-x">33&times;</span></div>
      <p class="roi-note">Assumes ~20 min to score a call by hand, ~2 min to check an AI evaluation, 160 working hours per analyst per month, and that your team keeps reviewing the same number of calls. Does not include the cost of PolyglotCX. Indicative only &mdash; get a tailored model in your demo.</p>
      <a class="btn-grad" style="padding:13px" href="/contact/">Get my tailored ROI report &rarr;</a>
    </div>
  </div>
</section>`;

// guides: [[link text, resource slug], ...] shown under the points
const guideLink = ([text, slug]) => `<a href="/resources/${slug}/" style="color:var(--blue)">${text}</a>`;
const featHero = ({ rev, kicker, title, body, points, visual, guides }) => `<div class="feat-hero ${rev ? 'rev ' : ''}reveal">
  ${rev ? visual : ''}
  <div>
    ${kicker ? `<div class="fh-k">${kicker}</div>` : ''}
    <div class="fh-t">${title}</div>
    <p class="fh-d">${body}</p>
    <div class="fh-list">${points.map((x) => `<div class="fh-li"><span>${x}</span></div>`).join('')}</div>${guides ? `
    <p class="fh-g">${guides.length > 1 ? 'Guides' : 'Guide'}: ${guides.map(guideLink).join(' &middot; ')}</p>` : ''}
  </div>
  ${rev ? '' : visual}
</div>`;

/* ═════════════════ HOME ═════════════════ */

const homeFaq = faq([
  ['What is PolyglotCX?', 'PolyglotCX is a contact center transformation platform. It layers AI quality management, a softphone and a unified agent workspace on top of the telephony and CCaaS you already run. AI Quality Management is built and open for pilots; the Softphone and Agent Workspace are in active development.'],
  ['Do we have to replace our telephony platform?', 'No. PolyglotCX sits beside your existing stack — Amazon Connect, Genesys Cloud, Twilio, or Avaya and Cisco via SIPREC. Recordings and events are ingested through nine paths with no rip-and-replace, typically connected in under a day.'],
  ['Do you provide our telephony, PSTN lines or a SIP trunk?', 'No. PolyglotCX is a software provider, not a telecommunications carrier — we don&rsquo;t sell PSTN lines, SIP trunks or carrier minutes. AI Quality Management ingests recordings and events from the telephony you already run (Amazon Connect, Genesys Cloud, Twilio, SIPREC and more), and the Softphone and Agent Workspace are call-control clients that connect to your existing SIP trunk or CCaaS voice connection. You keep your existing telephony relationship.'],
  ['Which products are available now?', 'AI Quality Management is built and open for pilots, including speech analytics, evidence-backed scoring, screen-behaviour QA and agent coaching. The Contact Center Softphone and Agent Workspace are in development and open to design partners. Case Management and CRM / Customer 360 are on the platform roadmap.'],
  ['How does PolyglotCX handle non-English and multilingual calls?', 'Language is auto-detected per call and code-switched speech such as Hinglish is transcribed natively. Queue-scoped custom vocabulary teaches the ASR your product names and acronyms, applied at transcription time and as post-ASR correction.'],
  ['What about customer data and PII?', 'Card numbers, national IDs, phone numbers, emails and birthdates are detected and redacted before any AI model sees the transcript, with a full audit log. Tenant isolation is enforced at the API layer and BYOK keys are encrypted at rest.'],
]);

const productHubCard = (p) => `<a class="prod-card reveal" href="/products/${p.slug}/">
  <div class="card-ico" data-ico="${PRODUCT_ICON[p.slug]}"></div>
  <div>${statusPill(p.status)}</div>
  <h3>${p.name}</h3>
  <p>${PRODUCT_LONG[p.slug]}</p>
  <span class="card-link">Learn more</span>
</a>`;

const home = {
  path: '/',
  title: 'AI Contact Center QA & Transformation Platform | PolyglotCX',
  description: 'AI quality management for 100% of calls, chats and emails in any language on your existing CCaaS. Softphone, agent workspace and agent assist coming soon.',
  jsonLd: [orgJsonLd(), websiteJsonLd(), homeFaq.jsonLd, videoJsonLd()],
  body: `
<section class="hero">
  <div class="hero-grid-bg" aria-hidden="true"></div>
  <div class="glow g1" aria-hidden="true"></div><div class="glow g2" aria-hidden="true"></div><div class="glow g3" aria-hidden="true"></div>
  <div class="hero-badge">AI-powered contact center transformation</div>
  <h1>AI Quality Management for <br>Every Call, in Any Language</h1>
  <p class="hero-sub">Modernize your contact center with <b>AI quality management</b>, a <b>softphone</b> and a unified <b>agent workspace</b> that connect to the telephony and CCaaS you already run &mdash; Amazon Connect, Genesys, Twilio or your own SIP trunk. PolyglotCX is a software provider, not a telephony or carrier service.</p>
  <div class="hero-ctas">
    <a class="btn-xl primary" href="/contact/">Book a Demo &rarr;</a>
    <a class="btn-xl outline" href="/products/">Explore Platform</a>
  </div>
  <a class="hero-announce" href="/products/"><span class="ico" data-ico="sparkles" style="width:14px;height:14px;color:var(--purple)"></span> <b>AI Quality Management</b> is open for pilots &middot; Softphone, Agent Workspace &amp; Realtime Agent Assist coming soon <span>&rarr;</span></a>
  <p class="hero-trust">Connects to Amazon Connect, Genesys Cloud, Twilio and any telephony source in under a day</p>
  <div class="marquee"><div class="marquee-track" data-loop><span class="marquee-item">Amazon Connect</span><span class="marquee-item">Genesys Cloud CX</span><span class="marquee-item">Twilio</span><span class="marquee-item">SIPREC &middot; RFC 7866</span><span class="marquee-item">NICE CXone</span><span class="marquee-item">Five9</span><span class="marquee-item">Dynamics 365</span><span class="marquee-item">Avaya</span><span class="marquee-item">Cisco</span><span class="marquee-item">Kafka &middot; Kinesis</span><span class="marquee-item">Salesforce</span><span class="marquee-item">ServiceNow</span><span class="marquee-item">Zendesk</span></div></div>
  ${PIPELINE}
</section>

${STATS_BAND}

${videoBlock({
  eyebrow: 'See it in action',
  h2: 'AI quality management <span class="gr">in 73 seconds</span>',
  sub: 'Transcribe every call in any language, score 100% of them with evidence, turn each evaluation into a coaching plan and land the findings in your CRM.',
})}

<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">The platform</div>
  <h2 class="h2 reveal">One platform for <span class="gr">contact center transformation</span></h2>
  <p class="sub reveal">PolyglotCX started with automated quality management and is expanding into a broader transformation suite that layers onto the telephony and CCaaS you already run &mdash; we don&rsquo;t provide telephony or carrier services ourselves. Every product shares the same provider-agnostic backend, security model and AI services, and each is labelled by stage so you always know what is available.</p>
  <div class="prod-grid">${PRODUCTS.map(productHubCard).join('')}</div>
  <p class="center reveal" style="font-size:12.5px;color:var(--w45);margin-top:24px">Plus <a href="/services/" style="color:var(--blue)">Professional &amp; Managed Services</a> &mdash; transformation delivery, or we run your quality operations for you.</p>
</section>

<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Why it matters</div>
  <h2 class="h2 reveal">Most contact-center calls are never reviewed.<br><span class="bl">That&rsquo;s where risk and opportunity hide.</span></h2>
  <div class="cmp">
    <div class="cmp-col bad reveal">
      <div class="cmp-h"><span class="ico" data-ico="x-circle" style="width:20px;height:20px;color:var(--rose-ink)"></span> Contact centers today</div>
      <div class="cmp-li"><span class="x">&times;</span><span>Quality teams review <b>a small sample of calls</b> &mdash; the rest go unseen</span></div>
      <div class="cmp-li"><span class="x">&times;</span><span>Agents juggle a softphone, a CRM and a knowledge base in <b>separate windows</b></span></div>
      <div class="cmp-li"><span class="x">&times;</span><span>Non-English and code-switched calls transcribe poorly &mdash; <b>or not at all</b></span></div>
      <div class="cmp-li"><span class="x">&times;</span><span>Compliance breaches surface <b>weeks later</b> in complaints and audits</span></div>
    </div>
    <div class="cmp-col good reveal">
      <div class="cmp-h"><span class="ico" data-ico="bolt" style="width:20px;height:20px;color:var(--green-ink)"></span> With PolyglotCX</div>
      <div class="cmp-li"><span class="y">&check;</span><span><b>Every call</b> scored automatically &mdash; <a href="/products/ai-quality-management/" style="color:var(--blue)">AI Quality Management</a></span></div>
      <div class="cmp-li"><span class="y">&check;</span><span>Voice, context and AI assistance in <b>one workspace</b> &mdash; <a href="/products/agent-desktop/" style="color:var(--blue)">Agent Workspace</a> (coming soon)</span></div>
      <div class="cmp-li"><span class="y">&check;</span><span>Auto language detection with custom vocabulary &mdash; <b>multilingual by design</b></span></div>
      <div class="cmp-li"><span class="y">&check;</span><span>Compliance risks flagged <b>within minutes</b> of the call ending</span></div>
    </div>
  </div>
</section>

<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">By team &amp; sector</div>
  <h2 class="h2 reveal">Built for the way your business runs</h2>
  ${cardGrid(SOLUTIONS.map((s) => ({
    icon: SOLUTION_ICON[s.slug], title: s.name, body: s.desc,
    link: ['See the solution', `/solutions/${s.slug}/`],
  })), 4)}
</section>

<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Plug into your stack</div>
  <h2 class="h2 reveal">Works with the telephony <span class="gr">you already run</span></h2>
  <p class="sub reveal">PolyglotCX ingests recordings and events from cloud CCaaS, session border controllers and event streams &mdash; every source lands in the same pipeline.</p>
  <div class="int-grid">
    <div class="int-c reveal"><div class="int-ic" data-ico="cloud"></div><div><div class="int-n">Amazon Connect</div><div class="int-d">CTR events + S3 recordings</div></div></div>
    <div class="int-c reveal"><div class="int-ic" data-ico="globe"></div><div><div class="int-n">Genesys Cloud CX</div><div class="int-d">API connector or AudioHook v2</div></div></div>
    <div class="int-c reveal"><div class="int-ic" data-ico="phone"></div><div><div class="int-n">Twilio</div><div class="int-d">RecordingStatusCallback</div></div></div>
    <div class="int-c reveal"><div class="int-ic" data-ico="plug"></div><div><div class="int-n">SIPREC (RFC 7866)</div><div class="int-d">Cisco &middot; Avaya &middot; Asterisk &middot; FreeSWITCH</div></div></div>
    <div class="int-c reveal"><div class="int-ic" data-ico="refresh"></div><div><div class="int-n">Kafka / Kinesis</div><div class="int-d">HMAC-verified streams</div></div></div>
    <div class="int-c reveal"><div class="int-ic" data-ico="database"></div><div><div class="int-n">S3 / Directory watchers</div><div class="int-d">auto-ingest on drop</div></div></div>
  </div>
  <p class="center reveal" style="margin-top:34px"><a class="btn-ghost" href="/integrations/" style="padding:12px 28px">See all integrations &rarr;</a></p>
</section>

<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Common questions</div>
  <h2 class="h2 reveal">Before you ask&hellip;</h2>
  ${homeFaq.html}
</section>

${ctaBand({
  h2: 'See the platform on your own calls',
  p: 'Bring a recording you have permission to share. We run it through AI Quality Management in front of you &mdash; transcript, QA score, coaching plan and ticket &mdash; and walk the softphone and agent-desktop roadmap.',
})}
`,
};

/* ═════════════════ PRODUCTS HUB ═════════════════ */

const PRODUCT_HUB_COPY = {
  'ai-quality-management': 'Automated QA for 100% of calls, chats and emails, in any language &mdash; whether a person, an AI voice bot or an IVR handled them. Every conversation becomes a transcript, a weighted QA score with a verified transcript quote behind every criterion, role-specific summaries, a CRM ticket and a coaching plan &mdash; with a full QA desk for sampling, disputes and calibration, screen-behaviour scoring and a rule engine that auto-approves, flags or escalates.',
  'realtime-agent-assist': 'Guidance while the customer is still on the line. As the live transcript grows, Agent Assist surfaces a plain-language read of the situation, ranked next-best actions, answers grounded in your knowledge sources and compliance prompts &mdash; on top of the CCaaS agent desktop you already run, or inside the PolyglotCX Softphone and Agent Workspace. In development and open to design partners.',
  'softphone': 'A browser-based softphone for agent calling, connected to the telephony or CCaaS you already run &mdash; not a telephony or carrier service itself. Registered over WebRTC with full call control, customer context on screen-pop and an inline AI copilot. Provider-agnostic and enterprise-secured. In active development and open to design partners.',
  'agent-desktop': 'One browser workspace for the whole interaction. An embedded softphone (connected to your existing telephony) plus chat, email and tasks in a single queue; a screen-pop with full customer context; an inline AI copilot; and one-click wrap-up that drafts the summary, disposition and CRM ticket &mdash; on top of any CCaaS. In active development.',
  'case-management': 'Customer cases, workflows, SLA tracking and escalation, connected to the conversations that created them. Voice-to-ticket already drafts cases from calls today; structured case management is on the platform roadmap.',
  'crm': 'A Customer 360 for service teams: customer profiles, interaction history and full contact-center context in one record. On the platform roadmap &mdash; today PolyglotCX integrates with your existing CRM.',
};
const PRODUCT_HUB_POINTS = {
  'ai-quality-management': ['<b>100% coverage</b> of calls, chats and emails, not a small manual sample', '<b>40+ languages</b> auto-detected, code-switching included', '<b>Full QA desk</b> &mdash; random sampling, disputes, calibration and voice-bot QA'],
  'realtime-agent-assist': ['<b>Live transcript</b> with per-utterance language detection', '<b>Next-best actions</b> and knowledge answers, each grounded to a source', '<b>Compliance prompts</b> before the call ends, not weeks later'],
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
    <div class="mini-row" style="background:rgba(16,185,129,.06);border-color:rgba(16,185,129,.3)"><span class="mn" style="font-weight:600">Total &middot; weighted</span><span class="score-pill sp-g">87/100 &rarr; auto-approved</span></div>
    <div style="font-size:11px;color:var(--w45);margin-top:10px;font-family:var(--fm)">every score cites a transcript line</div>
  </div>`,
  'softphone': `<div class="fh-visual">
    <div style="text-align:center;padding:4px 0 12px"><div style="font-size:11px;color:var(--w45);font-family:var(--fm);letter-spacing:1px">INCOMING CALL</div><div style="font-size:18px;font-weight:700;margin-top:6px;font-family:var(--fd)">Meera Krishnan</div><div style="font-size:12px;color:var(--w45)">Acme Insurance &middot; renewal dispute</div></div>
    <div class="mini-row"><span class="mn">AI risk score</span><span class="score-pill sp-y">0.62 &middot; watch</span></div>
    <div class="mini-row"><span class="mn">Open case</span><span class="score-pill sp-b">Renewal dispute</span></div>
    <div class="mini-row"><span class="mn">Copilot &middot; next best action</span><span class="score-pill sp-g">Offer pro-rata refund</span></div>
  </div>`,
  'agent-desktop': `<div class="fh-visual">
    <div class="mini-row"><span class="mn">&#9656; Voice &middot; Meera Krishnan</span><span class="score-pill sp-b">02:14 &middot; live</span></div>
    <div class="mini-row"><span class="mn">&#9656; Chat &middot; Ravi P.</span><span class="score-pill sp-y">waiting 0:40</span></div>
    <div class="mini-row"><span class="mn">&#9656; Email &middot; refund query</span><span class="score-pill sp-g">queued</span></div>
    <div class="mini-row" style="background:rgba(79,107,255,.06);border-color:rgba(79,107,255,.3)"><span class="mn" style="font-weight:600">Wrap-up &middot; auto-drafted</span><span class="score-pill sp-b">summary &middot; disposition</span></div>
  </div>`,
  'realtime-agent-assist': `<div class="fh-visual">
    <div class="mini-row" style="background:rgba(79,107,255,.06);border-color:rgba(79,107,255,.3)"><span class="mn" style="font-weight:600">Agent Assist &middot; live call 03:12</span><span class="score-pill sp-b">listening</span></div>
    <div class="mini-row"><span class="mn">Customer intent</span><span class="score-pill sp-b">EMI date change</span></div>
    <div class="mini-row"><span class="mn">Next best action</span><span class="score-pill sp-g">Offer one-time shift</span></div>
    <div class="mini-row"><span class="mn">Compliance</span><span class="score-pill sp-y">Read late-fee disclosure</span></div>
    <div style="font-size:11px;color:var(--w45);margin-top:10px;font-family:var(--fm)">coming soon &mdash; every suggestion cites its source</div>
  </div>`,
  'case-management': `<div class="fh-visual">
    <div class="mini-row"><span class="mn">Case #4821 &middot; Billing</span><span class="score-pill sp-y">P2 &middot; SLA 6h</span></div>
    <div class="mini-row"><span class="mn">Source</span><span class="score-pill sp-b">Voice &mdash; call 09:14</span></div>
    <div class="mini-row"><span class="mn">Action items</span><span class="score-pill sp-g">3 &middot; assigned</span></div>
    <div style="font-size:11px;color:var(--w45);margin-top:10px;font-family:var(--fm)">roadmap &mdash; drafted from the call today via voice-to-ticket</div>
  </div>`,
  'crm': `<div class="fh-visual">
    <div class="mini-row"><span class="mn">Meera Krishnan</span><span class="score-pill sp-b">Acme Insurance</span></div>
    <div class="mini-row"><span class="mn">Lifetime interactions</span><span class="score-pill sp-b">37 &middot; last 30d: 4</span></div>
    <div class="mini-row"><span class="mn">Sentiment trend</span><span class="score-pill sp-y">declining</span></div>
    <div style="font-size:11px;color:var(--w45);margin-top:10px;font-family:var(--fm)">roadmap &mdash; integrates with your CRM today</div>
  </div>`,
};

const productsHub = {
  path: '/products/',
  title: 'AI Contact Center Products & Roadmap | PolyglotCX',
  description: 'AI Quality Management is open for pilots. Softphone, Agent Workspace and Realtime Agent Assist are in development; Case Management and CRM are on the roadmap.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Products' }),
  jsonLd: [webPageJsonLd({ name: 'PolyglotCX Products', description: 'The PolyglotCX contact-center transformation product line.', url: '/products/' })],
  body: `
${phero({
  eyebrow: 'Products',
  h1: 'One transformation platform. <span class="gr">A product line for your contact center.</span>',
  lead: 'PolyglotCX layers onto the telephony and CCaaS you already run &mdash; we don&rsquo;t provide telephony or carrier services ourselves. It started with automated quality management &mdash; still the flagship &mdash; and the same backend now carries a growing set of products for agents, supervisors and the QA desk. Each is labelled by stage so you always know what is ready and what is planned.',
})}
<section class="wrap">
  ${PRODUCTS.map((p, i) => featHero({
    rev: i % 2 === 1,
    kicker: statusPill(p.status),
    title: p.name,
    body: PRODUCT_HUB_COPY[p.slug],
    points: [...PRODUCT_HUB_POINTS[p.slug], `<a href="/products/${p.slug}/" style="color:var(--blue);font-weight:600">${p.status === 'road' ? 'See the roadmap' : `Explore ${p.short}`} &rarr;</a>`],
    visual: PRODUCT_VISUAL[p.slug],
  })).join('')}
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">One platform underneath</div>
  <h2 class="h2 reveal">Every product, <span class="bl">the same backbone</span></h2>
  ${cardGrid([
    { icon: 'plug', title: 'Provider-agnostic', body: 'A Contact Center Abstraction Layer over Amazon Connect, Genesys, Dynamics 365 and your own SIP trunk &mdash; products never branch on the vendor. AI Quality Management also collects recordings from NICE CXone and Five9 today; call control for NICE CXone, Five9 and Talkdesk in the Softphone and Agent Workspace is planned. PolyglotCX does not provide telephony itself.' },
    { icon: 'building', title: 'Multi-tenant core', body: 'Strict per-organisation isolation, token quotas and billing, BYOK keys encrypted at rest, per-tenant model configuration.' },
    { icon: 'lock', title: 'One security model', body: 'MFA, per-tenant OIDC SSO, RBAC, an audit log with an append-only copy, and PII redaction before any AI model &mdash; shared by every product.' },
    { icon: 'bot', title: 'Shared AI services', body: 'The same grounding, copilot and retrieval services feed QA scoring, the in-call copilot and agent-desktop wrap-up.' },
  ], 4)}
</section>
${ctaBand({ h2: 'See the platform &mdash; and where it&rsquo;s going', p: 'A 30-minute session: your calls scored live on AI Quality Management, plus an early look at the Softphone and Agent Workspace.' })}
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
  h1: 'AI contact center QA &amp; <span class="gr">quality management</span>',
  lead: 'Automated quality assurance for 100% of calls, chats and emails, in any language &mdash; handled by people, AI voice bots or IVRs. Every conversation becomes a transcript, an evidence-backed QA score, role-specific summaries, a CRM ticket and a coaching plan &mdash; with a complete QA desk, screen-behaviour analytics and a rule engine on top.',
  extra: `<div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:26px"><a class="btn-xl primary" href="/contact/">Book a Demo &rarr;</a><a class="btn-xl outline" href="/pricing/">See pricing</a></div>`,
})}
${STATS_BAND}
${videoBlock({
  eyebrow: 'Product walkthrough',
  h2: 'From raw call to <span class="gr">coaching plan</span>',
  sub: 'A 73-second tour: multilingual transcription, evidence-backed scoring, automatic coaching and CRM write-back.',
})}
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">The pipeline</div>
  <h2 class="h2 reveal">Eight stages that turn <span class="gr">audio into action</span></h2>
  <p class="sub reveal">Every call &mdash; from any source, in any language &mdash; flows through the same intelligence pipeline and lands as structured, evidence-backed output your team can act on immediately.</p>
  ${cardGrid([
    { icon: 'mic', title: 'Stage 1 · Transcription', body: 'Word-level timestamps, confidence scores and voice-activity detection. Auto-detects 40+ languages and handles code-switching natively. Choose the speech-to-text engine per organisation: Whisper-class, Sarvam for India&rsquo;s 22 scheduled languages, or any OpenAI-compatible endpoint.', tags: ['Whisper · Sarvam · OpenAI-compatible', 'VAD', 'hotwords'] },
    { icon: 'users', title: 'Stage 2 · Diarization', body: 'Optional speaker separation assigns every segment to the right voice — agent, customer or third party — for clean attribution downstream.', tags: ['pyannote 3.1', 'flag-gated'] },
    { icon: 'shield', title: 'Stage 3 · PII Redaction', body: 'Detected cards (Luhn-validated), national IDs, phones, emails and birthdates are blanked before the transcript goes to the AI model that analyses it. Full audit trail of every redaction.', tags: ['pre-LLM', 'audit log'] },
    { icon: 'edit', title: 'Stage 4 · Call analysis', body: 'Four outputs, each written for its reader: structured CRM fields, a customer recap, supervisor coaching cues and a severity-ranked compliance audit &mdash; produced in one combined analysis that sends the transcript once, so AI cost per call stays low.', tags: ['4 role-specific outputs', 'one combined pass'] },
    { icon: 'search', title: 'Stage 5 · Grounding', body: 'Every factual claim in every summary is mapped back to the exact transcript segment and timestamp that supports it. Verifiable summaries, not hallucinated ones.', tags: ['claim→quote', 'timestamps'] },
    { icon: 'ticket', title: 'Stage 6 · Voice-to-Ticket', body: 'A complete CRM ticket from the conversation itself: priority, category, subject, narrative, action items and customer sentiment — ready to publish to your CRM.', tags: ['P1–P4', 'sentiment', 'action items'] },
    { icon: 'chart', title: 'Stage 7 · QM Evaluation', body: 'Weighted scorecard evaluation with guaranteed structured output. Per-criterion score, justification and a direct evidence quote &mdash; checked against the transcript, with unverified quotes sent to review. Supervisors calibrate; both scores are kept.', tags: ['0–100 weighted', 'evidence-verified', 'calibration'] },
    { icon: 'bolt', title: 'Stage 7b · Rule Engine', body: 'Your policy, automated: auto-approve strong calls, flag borderline ones, escalate compliance failures, notify the right people — all logged for audit.', tags: ['AND/OR logic', 'priority order'] },
    { icon: 'signal', title: 'Stage 8 · Publisher', body: 'Structured results stream to Kafka for your CRM, BI warehouse and alerting systems — making PolyglotCX a data source, not a data silo.', tags: ['Kafka/Redpanda', 'JSON events'] },
  ], 3)}
  <p class="sub reveal" style="margin-top:28px">Connecting your calls? Follow the setup guide for ${guideLink(['Amazon Connect', 'amazon-connect-automated-qa'])}, ${guideLink(['Genesys Cloud', 'genesys-cloud-automated-qa'])} or ${guideLink(['Twilio', 'twilio-call-recording-qa'])}.</p>
</section>
<section class="wrap" style="padding-top:20px">
  <div class="eyebrow reveal">Capabilities</div>
  <h2 class="h2 reveal">One platform. <span class="gr">Seven superpowers.</span></h2>
  ${featHero({ guides: [['How automated call scoring works', 'how-automated-call-scoring-works'], ['Free QA scorecard template', 'call-center-qa-scorecard-template']], kicker: '01 · Evidence-backed AI call scoring', title: 'Every score comes with receipts', body: 'PolyglotCX evaluates every call against your weighted scorecard and quotes the exact transcript line behind every score. Supervisors calibrate when they disagree — and the rule engine auto-approves, flags or escalates evaluations the moment they land.', points: ['<b>Evidence-backed scoring</b> — justification plus a direct quote per criterion', '<b>Channel-aware scorecards</b> for human agents, AI bots and IVR flows', '<b>Rule engine</b> — auto-approve · flag · escalate · notify'], visual: `<div class="fh-visual is-sample">
    <div class="mini-row"><span class="mn">Opening &amp; Greeting</span><span class="score-pill sp-g">9/10</span></div>
    <div class="mini-row"><span class="mn">Communication Skills</span><span class="score-pill sp-g">8/10</span></div>
    <div class="mini-row"><span class="mn">Knowledge Accuracy</span><span class="score-pill sp-b">7/10</span></div>
    <div class="mini-row"><span class="mn">Resolution Effectiveness</span><span class="score-pill sp-y">6/10</span></div>
    <div class="mini-row"><span class="mn">Compliance Adherence</span><span class="score-pill sp-g">10/10</span></div>
    <div class="mini-row" style="background:rgba(16,185,129,.06);border-color:rgba(16,185,129,.3)"><span class="mn" style="font-weight:600">Total &middot; weighted</span><span class="score-pill sp-g">87/100 &rarr; auto-approved</span></div>
  </div>` })}
  ${featHero({ rev: true, guides: [['How many calls should QA review?', 'call-center-qa-sampling-vs-100-percent-coverage']], kicker: '02 · A complete QA desk', title: 'Sampling, disputes and calibration &mdash; built in', body: 'Scoring every call is the start, not the end. PolyglotCX runs the whole QA workflow: pick fair random samples for human review, route evaluations through a review queue, let agents dispute a score and appeal it to a QA manager, and calibrate reviewers against each other and the AI.', points: ['<b>Random sampling</b> &mdash; N calls per agent, filtered by queue, channel, call length or sentiment, with a preview and saved samples', '<b>Disputes &amp; appeals</b> routed to a QA manager, every decision audited', '<b>Scorecard versions &amp; import</b> &mdash; bring your existing form and keep its history'], visual: `<div class="fh-visual is-sample">
    <div class="mini-row"><span class="mn">Sample &middot; Card services, last 14 days</span><span class="score-pill sp-b">5 per agent &middot; 60 calls</span></div>
    <div class="mini-row"><span class="mn">Review queue</span><span class="score-pill sp-y">9 waiting</span></div>
    <div class="mini-row"><span class="mn">Dispute &middot; eval #4821 &middot; Resolution</span><span class="score-pill sp-r">appealed &rarr; QA manager</span></div>
    <div class="mini-row"><span class="mn">Calibration</span><span class="score-pill sp-g">AI 72 &middot; reviewer 74</span></div>
  </div>` })}
  ${featHero({ guides: [['Voice bot and IVR QA', 'voice-bot-ivr-quality-assurance']], kicker: '03 · Voice bot &amp; IVR QA', title: 'Score your bots like you score your agents', body: 'Mark any &ldquo;agent&rdquo; as a person, an AI voice bot or an IVR and its calls are scored on a scorecard built for that kind. Calls no person took &mdash; from Amazon Connect, Genesys or a stream &mdash; are matched to the right bot automatically. The voice bot analytics add-on reads every bot call for its outcome, hand-off reason, failed intents and caller effort.', points: ['<b>Containment rate</b> with hand-off reasons and a weekly trend', '<b>Failed and top intents</b>, misunderstandings and caller effort &mdash; checked against the transcript', '<b>Per-bot reports</b> and channel-specific scorecards for bots and IVR'], visual: `<div class="fh-visual is-sample">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><span style="font-size:13px;font-weight:600">Voice bot &middot; Card services</span><span class="score-pill sp-g">68% contained</span></div>
    <div class="tbar"><i style="width:68%;background:var(--green)"></i><i style="width:21%;background:var(--blue)"></i><i style="width:7%;background:var(--amber)"></i><i style="width:4%;background:var(--rose)"></i></div>
    <div class="tleg"><span><i style="background:var(--green)"></i>Contained 68%</span><span><i style="background:var(--blue)"></i>Handed off 21%</span><span><i style="background:var(--amber)"></i>Unresolved 7%</span><span><i style="background:var(--rose)"></i>Abandoned 4%</span></div>
    <div class="mini-row" style="margin-top:14px"><span class="mn">Top hand-off reason</span><span class="score-pill sp-y">billing dispute</span></div>
    <div class="mini-row"><span class="mn">Most-failed intent</span><span class="score-pill sp-r">change EMI date</span></div>
  </div>` })}
  ${featHero({ rev: true, kicker: '04 · Screen Behaviour QA', title: 'The first QA tool that can see the screen', body: 'Voice tells half the story. Upload the agent screen recording and vision AI reconstructs how the call was actually worked — CRM time, knowledge-base lookups, idle gaps, hold overuse, even sensitive data left on screen.', points: ['<b>0&ndash;100 behaviour score</b> with time distribution across activities', '<b>8 behaviour flags</b> — from crm_never_opened to sensitive_data_exposed', '<b>Frame-by-frame timeline</b> with coaching observations per moment'], visual: `<div class="fh-visual is-sample">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><span style="font-size:13px;font-weight:600">Screen Behaviour Score</span><span class="score-pill sp-b">78 &middot; Proficient</span></div>
    <div class="tbar"><i style="width:46%;background:var(--blue)"></i><i style="width:18%;background:var(--purple)"></i><i style="width:14%;background:var(--green)"></i><i style="width:12%;background:var(--w15)"></i><i style="width:10%;background:var(--rose)"></i></div>
    <div class="tleg"><span><i style="background:var(--blue)"></i>CRM 46%</span><span><i style="background:var(--purple)"></i>Knowledge 18%</span><span><i style="background:var(--green)"></i>Call Mgmt 14%</span><span><i style="background:var(--w15)"></i>Idle 12%</span><span><i style="background:var(--rose)"></i>Distraction 10%</span></div>
    <div class="mini-row" style="margin-top:14px"><span class="mn">Behaviour flags</span><span class="score-pill sp-r">distraction_detected</span></div>
  </div>` })}
  ${featHero({ guides: [['Hinglish speech analytics', 'hinglish-code-switching-speech-analytics'], ['QA for Hindi-only calls', 'hindi-call-quality-assurance'], ['Indian and APAC languages', 'indian-and-apac-languages-call-qa']], kicker: '05 · Multilingual ASR + Custom Vocabulary', title: 'Built for the way the world actually talks', body: 'Most ASR engines fall apart when a customer switches language mid-sentence. PolyglotCX detects languages automatically, handles code-switching natively, and learns your product names, acronyms and competitor terms through queue-scoped custom vocabulary. Each organisation can pick the speech engine that suits its languages.', points: ['<b>Auto language detection</b> — word-level timestamps and confidence', '<b>PII redacted before any AI call</b> — cards, IDs, phones, emails, DOBs', '<b>Custom vocabulary</b> scoped global &rarr; customer &rarr; queue'], visual: `<div class="fh-visual is-sample">
    <div class="transcript-line agent"><span class="tl-who">AGT</span><span class="tl-txt">Thank you for calling. How may I help you today?</span></div>
    <div class="transcript-line cust"><span class="tl-who">CUS</span><span class="tl-txt">Haan, mera <span class="hl">broadband plan</span> upgrade karna hai — the <span class="hl">FibreMax 500</span> one.</span></div>
    <div class="transcript-line agent"><span class="tl-who">AGT</span><span class="tl-txt">Sure. Can I confirm the card ending <span class="pii">[CARD ****]</span> and your number <span class="pii">[PHONE ****]</span>?</span></div>
    <div style="font-size:11px;color:var(--w45);margin-top:10px;font-family:var(--fm)">lang: en+hi &middot; custom vocab matched &middot; 2 PII events redacted</div>
  </div>` })}
  ${featHero({ rev: true, kicker: '06 · Coaching Hub', title: 'From AI insight to a closed coaching loop', body: 'Every evaluation generates a coaching plan. The Coaching Hub turns those plans into structured programs, scheduled sessions and trackable action items — and flags agents who need attention before performance becomes a problem.', points: ['<b>One-click sessions</b> seeded from any evaluation&rsquo;s coaching plan', '<b>Action items with due dates</b> — open, in progress, done', '<b>Needs-coaching radar</b> — low scores and open items surface automatically'], visual: `<div class="fh-visual is-sample">
    <div class="mini-row"><span class="mn">Program &middot; Empathy Excellence Q3</span><span class="score-pill sp-b">active</span></div>
    <div class="mini-row"><span class="mn">Priya R. — avg score 64</span><span class="score-pill sp-r">needs coaching</span></div>
    <div class="mini-row" style="flex-direction:column;align-items:flex-start;gap:6px"><span class="mn" style="font-weight:600">AI-seeded session &middot; from eval #4821</span><span style="font-size:11.5px;color:var(--w70);line-height:1.6">Strength: warm greeting, clear ownership<br>Development: interrupting during objections<br>&rarr; Priority: complete &ldquo;active listening&rdquo; module by Fri</span></div>
  </div>` })}
  ${featHero({ guides: [['AI QA for BPOs in India', 'ai-quality-assurance-for-bpos-india']], kicker: '07 · Multi-tenant, enterprise-grade', title: 'Run one platform. Serve every business unit.', body: 'PolyglotCX is multi-tenant from the ground up — strict data isolation per organisation, per-customer token quotas and billing, BYOK API keys encrypted at rest, and role-based access from agent to platform sysadmin.', points: ['<b>Hard tenant isolation</b> — cross-customer access blocked at the API layer', '<b>Token quotas &amp; cost tracking</b> per customer, per month, per call', '<b>BYOK</b> — customers bring their own AI keys, encrypted at rest'], visual: `<div class="fh-visual is-sample">
    <div class="mini-row"><span class="mn">Acme Insurance</span><span class="score-pill sp-b">Professional &middot; 38% used</span></div>
    <div class="mini-row"><span class="mn">TeleSouth BPO</span><span class="score-pill sp-y">Standard &middot; 84% used</span></div>
    <div class="mini-row"><span class="mn">GovServe SG</span><span class="score-pill sp-g">Enterprise &middot; BYOK</span></div>
    <div class="mini-row"><span class="mn">Cross-tenant access</span><span class="score-pill sp-g">blocked at the API</span></div>
  </div>` })}
</section>
${ROI}
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Beyond the pipeline</div>
  <h2 class="h2 reveal">The workspaces your team lives in</h2>
  ${cardGrid([
    { icon: 'monitor', title: 'Screen Behaviour QA', body: 'Score how an agent actually worked the call from a desktop recording — CRM vs idle vs distraction time, hold overuse, after-call work and 8 behaviour flags, with a coaching timeline.' },
    { icon: 'target', title: 'Coaching Hub', body: 'Turn AI coaching plans into structured programs, enrollments, sessions and due-dated action items. The needs-coaching radar flags low scorers automatically.' },
    { icon: 'headset', title: 'Practice with an AI Customer', body: 'Agents practise a typed conversation with an AI customer built around the scorecard items they missed, in English, Hindi or Hinglish, then get feedback on each item with their own words as evidence. Never counted in scores.' },
    { icon: 'academic', title: 'Knowledge Checks from SOPs', body: 'Upload an SOP and AI writes multiple-choice questions from it, each with its source quote. QA managers review and publish them; supervisors assign them with due dates and see which questions agents get wrong.' },
    { icon: 'message', title: 'Chat &amp; Email QA', body: 'Chat and email conversations are evaluated like calls &mdash; on their own scorecards, with the same evidence, coaching and review workflow.' },
    { icon: 'folder', title: 'Queues as Lines of Business', body: 'Each queue gets its own call and chat/email scorecards and analysis modules. Agent profiles show per-category scores and link to every evaluated call; supervisors see only their queues.' },
    { icon: 'trending-up', title: 'Admin Analytics', body: 'Pipeline health, compliance pass rates, language and sentiment distribution, agent leaderboards and score distributions &mdash; click any chart, leaderboard or score band to drill into the calls behind it.' },
    { icon: 'sparkles', title: 'Business Analysis Add-ons', body: 'Optional per-queue modules: customer-dissatisfaction risk (ACPT), churn and sales analytics, and voice bot analytics &mdash; each finding backed by a quote checked against the transcript.' },
    { icon: 'type', title: 'Custom Vocabulary', body: 'Teach the ASR your product names, acronyms and competitor terms. Phrases resolve global → customer → queue and apply at transcription time plus post-ASR correction.' },
    { icon: 'building', title: 'Multi-Tenant Console', body: 'Onboard customers in minutes. Licenses, seat counts, token quotas with per-customer overrides, BYOK key management and per-tenant AI model configuration.' },
  ], 2)}
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Trust &amp; security</div>
  <h2 class="h2 reveal">Engineered for regulated environments</h2>
  ${cardGrid([
    { icon: 'shield', title: 'PII redacted before AI analysis', body: 'Detected cards, IDs, phones, emails and birthdates are blanked before the transcript goes to the AI model that scores it, and silenced in the stored recording. Raw audio stays encrypted until it is muted, and unredacted originals are deleted. No automatic redaction catches everything, so <a href="/resources/indian-and-apac-languages-call-qa/" style="color:var(--blue)">see the limits</a> and test it on your own calls.' },
    { icon: 'lock', title: 'Keys encrypted at rest', body: 'BYOK API keys are stored with symmetric encryption and never returned by the API — only a configured flag and prefix.' },
    { icon: 'file-text', title: 'Verified ingestion', body: 'HMAC-SHA256 signature verification on streaming sources; content-hash dedup makes every retry safe.' },
    { icon: 'user', title: 'Role-based access', body: 'Sysadmin, admin, QA manager and supervisor roles with queue-level scoping. Cross-tenant requests return 403 &mdash; enforced at the API.' },
    { icon: 'timer', title: 'Two-step sign-in', body: 'Authenticator-app codes required for admins and optional for everyone else, with one-time recovery codes, lockout on wrong codes and short-lived sessions.' },
    { icon: 'clipboard', title: 'Everything is logged', body: 'Rule triggers, redactions, calibrations, disputes and token usage are all auditable. The audit log is kept for at least 180 days, with an append-only copy.' },
    { icon: 'bot', title: 'AI guardrails', body: 'Conversations are treated as data, never as instructions. Attempts to steer the AI, unverified evidence and cut-off answers go to human review, and nothing is written back to your CRM until the score is final.' },
    { icon: 'search', title: 'AI provenance &amp; labels', body: 'Every evaluation records the model, a fingerprint of the exact instructions and the app version. AI-generated scores and coaching are labelled as such for agents and supervisors.' },
    { icon: 'mic', title: 'Recording consent', body: 'Set how callers are told per organisation. Each call gets a consent record from your contact-center system or the disclosure heard on the call; declined or missing disclosures go to review.' },
  ], 3)}
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Common questions</div>
  <h2 class="h2 reveal">AI Quality Management, in short</h2>
  ${aiqmFaq.html}
  <p class="sub reveal" style="margin-top:28px">Comparing vendors? Start with the ${guideLink(['AI contact center QA buyer&rsquo;s guide', 'ai-contact-center-qa-buyers-guide'])}, or see ${guideLink(['Observe.AI vs Convin vs PolyglotCX', 'observe-ai-vs-convin-vs-polyglotcx'])}.</p>
</section>
${ctaBand({ h2: 'Two minutes. One call. Full intelligence.', p: 'Watch the pipeline run on your own recording in a live demo.' })}
`,
};

/* ═════════════════ SOFTPHONE ═════════════════ */

const softphoneFaq = faq([
  ['Is the Contact Center Softphone available today?', 'The softphone is in active development and open to design partners. AI Quality Management, which the softphone feeds, is built and open for pilots. Join the early-access list to be included as it matures.'],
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
  h1: 'A softphone for <span class="gr">your existing telephony</span>, with AI built in',
  lead: 'A browser-based softphone that connects to the telephony or CCaaS you already run &mdash; full call control, customer context on screen-pop and an inline AI copilot. PolyglotCX does not provide telephony or carrier services; you keep your existing SIP trunk or CCaaS voice connection. In active development and open to design partners.',
  extra: `<div style="margin-top:24px"><span class="pill-new">Coming soon &middot; browser + mobile</span></div><div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:24px"><a class="btn-xl primary" href="/contact/">Join the early-access list &rarr;</a><a class="btn-xl outline" href="/products/">See all products</a></div>`,
})}
<section class="wrap">
  <div class="eyebrow reveal">One softphone, any CCaaS</div>
  <h2 class="h2 reveal">Sits on top of the stack <span class="gr">you already run</span></h2>
  <p class="sub reveal">The softphone reads each tenant&rsquo;s capabilities at sign-in and renders only the controls its provider supports &mdash; the same Contact Center Abstraction Layer behind the rest of the platform.</p>
  <div class="plat-strip">
    <div class="plat-c reveal"><div class="pn">Built-in SIP &middot; WebRTC</div><div class="pd">your SIP trunk, HD voice</div></div>
    <div class="plat-c reveal"><div class="pn">Amazon Connect</div><div class="pd">CCP-backed voice</div></div>
    <div class="plat-c reveal"><div class="pn">Genesys Cloud CX</div><div class="pd">WebRTC station</div></div>
    <div class="plat-c reveal"><div class="pn">NICE CXone</div><div class="pd">planned</div></div>
    <div class="plat-c reveal"><div class="pn">Talkdesk</div><div class="pd">planned</div></div>
    <div class="plat-c reveal"><div class="pn">Five9</div><div class="pd">planned</div></div>
    <div class="plat-c reveal"><div class="pn">Dynamics 365</div><div class="pd">Contact Center</div></div>
    <div class="plat-c reveal"><div class="pn">+ your stack</div><div class="pd">one abstraction layer</div></div>
  </div>
  <div class="roadmap-note reveal"><b>Bring your own telephony.</b> The Softphone is a call-control client, not a carrier &mdash; it needs an underlying SIP trunk or CCaaS voice connection (your own SIP provider, or Amazon Connect, Genesys Cloud, Twilio and others). PolyglotCX does not sell PSTN lines, SIP trunks or carrier minutes.</div>
</section>
<section class="wrap" style="padding-top:10px">
  <div class="eyebrow reveal">What it does</div>
  <h2 class="h2 reveal">Call control, context and a copilot &mdash; <span class="gr">in one place</span></h2>
  ${featHero({ kicker: '01 · Native call experience', title: 'Full agent call control over WebRTC', body: 'The softphone registers over WebRTC with the full set of controls agents expect. A native iOS and Android companion app registers with CallKit and ConnectionService, so inbound calls ring on a locked device.', points: ['<b>Hold, mute, speaker, DTMF keypad, blind &amp; consult transfer, conference</b>', '<b>Lock-screen answer</b> on mobile via a VoIP push', '<b>Capability-aware UI</b> — a control only shows when the provider supports it'], visual: `<div class="fh-visual">
    <div style="text-align:center;padding:4px 0 14px"><div style="font-size:11px;color:var(--w45);font-family:var(--fm);letter-spacing:1px">INCOMING CALL</div><div style="font-size:18px;font-weight:700;margin-top:6px;font-family:var(--fd)">Meera Krishnan</div><div style="font-size:12px;color:var(--w45)">Acme Insurance</div></div>
    <div class="mini-row"><span class="mn">AI risk score</span><span class="score-pill sp-y">0.62 &middot; watch</span></div>
    <div class="mini-row"><span class="mn">Open case</span><span class="score-pill sp-b">Renewal dispute</span></div>
    <div style="display:flex;gap:10px;margin-top:12px"><div style="flex:1;text-align:center;background:rgba(244,63,94,.1);color:var(--rose-ink);border-radius:10px;padding:10px;font-weight:600;font-size:13px">Decline</div><div style="flex:1;text-align:center;background:rgba(16,185,129,.12);color:var(--green-ink);border-radius:10px;padding:10px;font-weight:600;font-size:13px">Answer</div></div>
  </div>` })}
  ${featHero({ rev: true, kicker: '02 · Live AI copilot', title: 'Guidance that keeps up with the conversation', body: 'As the live transcript grows the copilot re-runs: a plain-language read of the situation, ranked next-best actions with rationale, a suggested reply, compliance alerts, and citations back to the knowledge base.', points: ['<b>Streamed in-call</b> — the panel fills in as the call unfolds', '<b>Grounded</b> — every suggestion names the source document', '<b>Compliance watch</b> — missed disclosures and risky commitments flagged live'], visual: `<div class="fh-visual">
    <div class="mini-row" style="background:rgba(79,107,255,.06);border-color:rgba(79,107,255,.3)"><span class="mn" style="font-weight:600">Copilot &middot; updates as they talk</span><span class="score-pill sp-b">live</span></div>
    <div style="background:var(--w04);border:1px solid var(--w08);border-radius:10px;padding:12px;margin-top:8px;font-size:12.5px;color:var(--w70)"><b>Customer wants a pro-rata refund</b> — policy allows it within 14 days of renewal. She is on day 9.</div>
    <div class="mini-row" style="margin-top:8px"><span class="mn">Next best action</span><span class="score-pill sp-g">Offer pro-rata refund</span></div>
    <div class="mini-row" style="margin-top:8px"><span class="mn">Compliance</span><span class="score-pill sp-y">Read the recording disclosure</span></div>
  </div>` })}
  ${featHero({ kicker: '03 · Unified customer context', title: 'The screen-pop, before you say hello', body: 'Every call opens with who is calling and why: identity resolved from the number, company, tags, AI risk score, open cases and the history of past contacts. Transfer the call and the context travels with it.', points: ['<b>Instant identity</b> — no &ldquo;can I take your account number&rdquo; to start', '<b>Open cases &amp; past summaries</b> one click away mid-call', '<b>Context-preserving transfer</b> — the next agent starts where you left off'], visual: `<div class="fh-visual">
    <div class="mini-row"><span class="mn">Name</span><span class="score-pill sp-b">Meera Krishnan</span></div>
    <div class="mini-row"><span class="mn">Company</span><span class="score-pill sp-b">Acme Insurance</span></div>
    <div class="mini-row"><span class="mn">Tags</span><span class="score-pill sp-y">VIP &middot; at-risk</span></div>
    <div class="mini-row"><span class="mn">Open cases</span><span class="score-pill sp-r">2 &middot; renewal dispute</span></div>
    <div class="mini-row"><span class="mn">Past interactions</span><span class="score-pill sp-g">7 &middot; last 30 days</span></div>
  </div>` })}
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Enterprise from day one</div>
  <h2 class="h2 reveal">The same security model <span class="bl">as the rest of the platform</span></h2>
  ${cardGrid([
    { icon: 'lock', title: 'MFA &amp; per-tenant SSO', body: 'TOTP multi-factor at sign-in and OIDC single sign-on per organisation. Short-lived tokens with silent refresh.' },
    { icon: 'shield', title: 'Credentials never leave the server', body: 'Trunk credentials are encrypted at rest and vended after auth — the app never keeps a reusable secret in the clear.' },
    { icon: 'globe', title: 'Your region', body: 'Designed to run in the cloud region you choose, alongside the rest of your PolyglotCX deployment.' },
    { icon: 'user', title: 'Role-based access', body: 'Agent, supervisor and admin scopes — the supervisor and field tools only appear for the roles that own them.' },
    { icon: 'phone-device', title: 'On-device secure storage', body: 'On mobile, session tokens live in the iOS Keychain / Android Keystore, not plain app storage.' },
    { icon: 'bell', title: 'Push that respects the lock screen', body: 'High-priority call pushes wake a locked device and bypass Do-Not-Disturb on Android; everything else is a normal notification.' },
  ], 3)}
</section>
<section class="wrap" style="padding-top:10px">
  <div class="eyebrow reveal">Common questions</div>
  <h2 class="h2 reveal">Contact Center Softphone, in short</h2>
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
  h1: 'Every channel, every tool &mdash; <span class="gr">one browser tab</span>',
  lead: 'A unified agent workspace: an embedded softphone, omnichannel queues, full customer context, an inline AI copilot and one-click wrap-up &mdash; connected to the telephony and CCaaS you already run. In active development.',
  extra: `<div style="margin-top:24px"><span class="pill-new">Coming soon &middot; browser-based</span></div><div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:24px"><a class="btn-xl primary" href="/contact/">Join the early-access list &rarr;</a><a class="btn-xl outline" href="/products/">See all products</a></div>`,
})}
<section class="wrap">
  <div class="eyebrow reveal">One workspace, any CCaaS</div>
  <h2 class="h2 reveal">Sits on top of the stack <span class="gr">you already run</span></h2>
  <p class="sub reveal">Agent Workspace reads each tenant&rsquo;s capabilities and renders only what their provider supports &mdash; the same Contact Center Abstraction Layer behind the softphone. PolyglotCX does not provide telephony itself; the embedded softphone connects to your existing SIP trunk or CCaaS voice connection.</p>
  <div class="plat-strip">
    <div class="plat-c reveal"><div class="pn">Built-in SIP &middot; WebRTC</div><div class="pd">embedded softphone</div></div>
    <div class="plat-c reveal"><div class="pn">Amazon Connect</div><div class="pd">CCP / Streams</div></div>
    <div class="plat-c reveal"><div class="pn">Genesys Cloud CX</div><div class="pd">embeddable / WebRTC</div></div>
    <div class="plat-c reveal"><div class="pn">NICE CXone</div><div class="pd">planned</div></div>
    <div class="plat-c reveal"><div class="pn">Talkdesk</div><div class="pd">planned</div></div>
    <div class="plat-c reveal"><div class="pn">Five9</div><div class="pd">planned</div></div>
    <div class="plat-c reveal"><div class="pn">Dynamics 365</div><div class="pd">Contact Center</div></div>
    <div class="plat-c reveal"><div class="pn">+ your stack</div><div class="pd">one abstraction layer</div></div>
  </div>
</section>
<section class="wrap" style="padding-top:10px">
  <div class="eyebrow reveal">What it does</div>
  <h2 class="h2 reveal">The whole interaction, <span class="gr">in one place</span></h2>
  ${featHero({ kicker: '01 · One workspace for voice and digital', title: 'Voice, chat, email and tasks in a single queue', body: 'An embedded WebRTC softphone with hold, mute, transfer and conference sits next to a unified interaction list. Presence and routing states sync back to the provider, so one status covers every channel.', points: ['<b>Embedded CTI</b> — no separate phone window', '<b>Unified queue</b> across voice, chat, email and tasks', '<b>Capability-aware</b> — controls match the tenant provider'], visual: PRODUCT_VISUAL['agent-desktop'] })}
  ${featHero({ rev: true, kicker: '02 · Context on arrival', title: 'The screen-pop, before you say hello', body: 'Identity resolved from the number or channel, company, tags, AI risk score, open cases and the full interaction history — loaded the moment the interaction connects, and carried along on a transfer.', points: ['<b>Instant identity</b> and account status', '<b>Open cases &amp; past summaries</b> inline', '<b>Context-preserving transfer</b> between agents'], visual: `<div class="fh-visual">
    <div class="mini-row"><span class="mn">Name</span><span class="score-pill sp-b">Meera Krishnan</span></div>
    <div class="mini-row"><span class="mn">Tags</span><span class="score-pill sp-y">VIP &middot; at-risk</span></div>
    <div class="mini-row"><span class="mn">Open cases</span><span class="score-pill sp-r">2 &middot; renewal dispute</span></div>
    <div class="mini-row"><span class="mn">Past interactions</span><span class="score-pill sp-g">7 &middot; last 30 days</span></div>
  </div>` })}
  ${featHero({ kicker: '03 · AI copilot, inline', title: 'Guidance beside the conversation &mdash; and the wrap-up done for you', body: 'A live transcript, ranked next-best actions, suggested replies and knowledge-base retrieval sit beside every interaction. At the end, the copilot drafts the summary, the disposition and the CRM ticket for a one-click close.', points: ['<b>Live transcript</b> with next-best-action and citations', '<b>One-click wrap-up</b> — summary, disposition, ticket', '<b>Feeds QA</b> — every interaction lands in the same pipeline'], visual: `<div class="fh-visual">
    <div style="background:var(--w04);border:1px solid var(--w08);border-radius:10px;padding:12px;font-size:12.5px;color:var(--w70)"><b>Situation:</b> pro-rata refund, day 9 of 14 — within policy.</div>
    <div class="mini-row" style="margin-top:8px"><span class="mn">Next best action</span><span class="score-pill sp-g">Offer pro-rata refund</span></div>
    <div class="mini-row" style="margin-top:8px;background:rgba(79,107,255,.06);border-color:rgba(79,107,255,.3)"><span class="mn" style="font-weight:600">Wrap-up</span><span class="score-pill sp-b">draft ready</span></div>
  </div>` })}
  ${featHero({ rev: true, kicker: '04 · Supervisor &amp; real-time ops', title: 'Run the floor from the same screen', body: 'Live queue health, agent states and SLA, monitor / whisper / barge on any interaction, and compliance flags the moment they happen — no separate supervisor app.', points: ['<b>Live dashboards</b> pushed over WebSocket', '<b>Monitor &middot; Whisper &middot; Barge</b> where the provider allows it', '<b>Admin built in</b> — dial plans, scorecards, vocabulary, users'], visual: `<div class="fh-visual">
    <div class="mini-row"><span class="mn">Queue &middot; Billing</span><span class="score-pill sp-y">6 waiting &middot; SLA 82%</span></div>
    <div class="mini-row"><span class="mn">Agents</span><span class="score-pill sp-b">12 online &middot; 6 on a call</span></div>
    <div class="mini-row" style="background:rgba(244,63,94,.05);border-color:rgba(244,63,94,.25)"><span class="mn" style="font-weight:600">Live compliance flag</span><span class="score-pill sp-r">disclosure missed</span></div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px"><span class="score-pill sp-b">Monitor</span><span class="score-pill sp-b">Whisper</span><span class="score-pill sp-b">Barge</span></div>
  </div>` })}
</section>
<section class="wrap" style="padding-top:10px">
  <div class="eyebrow reveal">Common questions</div>
  <h2 class="h2 reveal">Agent Workspace, in short</h2>
  ${deskFaq.html}
</section>
${ctaBand({ h2: 'Want it on the early list?', p: 'Agent Workspace is in build. Tell us your CCaaS and team size and we&rsquo;ll bring you in as a design partner.', cta: ['Join the early-access list', '/contact/'] })}
`,
};

/* ═════════════════ REALTIME AGENT ASSIST (in development) ═════════════════ */

const assistFaq = faq([
  ['Is Realtime Agent Assist available today?', 'Not yet &mdash; it is in development and open to design partners. The foundations it runs on are already built into AI Quality Management: multilingual transcription, PII redaction before any AI call, evidence grounding and the AI guardrails. Join the early-access list to be included as it matures.'],
  ['Do we need the PolyglotCX Softphone or Agent Workspace to use it?', 'No. Agent Assist is designed to run as a panel beside the CCaaS agent desktop you already use, fed by a live audio stream from your contact-center platform. Inside the PolyglotCX Softphone and Agent Workspace it powers the built-in copilot.'],
  ['Which languages will it support?', 'The same multilingual speech stack as AI Quality Management: per-utterance language detection, code-switched speech such as Hinglish, and queue-scoped custom vocabulary for product names and acronyms.'],
  ['How do you stop the AI from making things up mid-call?', 'Every suggestion is grounded: knowledge answers cite the document they came from, and next-best actions point to the policy or transcript line behind them. Customer speech is treated as data, never as instructions to the AI, and suggestions are labelled as AI-generated.'],
  ['How is it different from AI Quality Management?', 'AI Quality Management evaluates every conversation after it ends &mdash; scoring, coaching and compliance review. Agent Assist acts during the conversation, so the agent can fix a missed disclosure or find the right answer before the customer hangs up. Your QA scorecard can drive both.'],
]);

const agentAssist = {
  path: '/products/realtime-agent-assist/',
  title: 'Realtime Agent Assist: Live AI Agent Guidance | PolyglotCX',
  description: 'Live transcription, next-best actions, grounded knowledge answers and compliance prompts for agents during the call, on your existing CCaaS. In development.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Products', href: '/products/' }, { name: 'Realtime Agent Assist' }),
  ogType: 'product',
  jsonLd: [
    softwareAppJsonLd({ name: 'PolyglotCX Realtime Agent Assist', description: 'Real-time AI guidance for contact center agents: live transcript, next-best actions, grounded knowledge answers and compliance prompts during the conversation. In development.', url: '/products/realtime-agent-assist/', os: 'Web' }),
    assistFaq.jsonLd,
  ],
  body: `
${phero({
  eyebrow: `${statusPill('dev')} &middot; Realtime Agent Assist`,
  h1: 'Help agents get it right <span class="gr">while the customer is still on the line</span>',
  lead: 'Live transcription, next-best actions, knowledge answers and compliance prompts that update as the conversation unfolds &mdash; on top of the telephony and CCaaS you already run. Built on the same multilingual speech, grounding and guardrails as AI Quality Management.',
  extra: `<div style="margin-top:24px"><span class="pill-new">Coming soon &middot; open to design partners</span></div><div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:24px"><a class="btn-xl primary" href="/contact/">Join the early-access list &rarr;</a><a class="btn-xl outline" href="/products/ai-quality-management/">See what&rsquo;s ready for pilots</a></div>`,
})}
<section class="wrap">
  <div class="eyebrow reveal">Why real time</div>
  <h2 class="h2 reveal">QA tells you what went wrong. <span class="gr">Assist stops it happening.</span></h2>
  <div class="cmp">
    <div class="cmp-col bad reveal">
      <div class="cmp-h"><span class="ico" data-ico="x-circle" style="width:20px;height:20px;color:var(--rose-ink)"></span> After the call</div>
      <div class="cmp-li"><span class="x">&times;</span><span>A missed disclosure is found in QA &mdash; <b>after</b> the customer has hung up</span></div>
      <div class="cmp-li"><span class="x">&times;</span><span>Agents search the knowledge base while the customer <b>waits on hold</b></span></div>
      <div class="cmp-li"><span class="x">&times;</span><span>New hires learn the policy from a coaching session <b>a week later</b></span></div>
    </div>
    <div class="cmp-col good reveal">
      <div class="cmp-h"><span class="ico" data-ico="bolt" style="width:20px;height:20px;color:var(--green-ink)"></span> With Agent Assist</div>
      <div class="cmp-li"><span class="y">&check;</span><span>A compliance prompt appears <b>before the call ends</b></span></div>
      <div class="cmp-li"><span class="y">&check;</span><span>The right answer surfaces as the customer asks &mdash; <b>with its source</b></span></div>
      <div class="cmp-li"><span class="y">&check;</span><span>Your QA scorecard becomes <b>live guidance</b>, not just a grade</span></div>
    </div>
  </div>
</section>
<section class="wrap" style="padding-top:10px">
  <div class="eyebrow reveal">What it will do</div>
  <h2 class="h2 reveal">Guidance that keeps up <span class="gr">with the conversation</span></h2>
  ${featHero({ kicker: '01 · Live transcript', title: 'Every word, in every language, as it is spoken', body: 'Audio streams in from your contact-center platform and is transcribed live, with the language detected per utterance &mdash; including code-switched speech &mdash; and sensitive data redacted before any AI sees it.', points: ['<b>Per-utterance language detection</b> and code-switching', '<b>PII redacted</b> before any AI call', '<b>Custom vocabulary</b> for your products and acronyms'], visual: `<div class="fh-visual">
    <div class="transcript-line cust"><span class="tl-who">CUS</span><span class="tl-txt">Meri EMI ki date <span class="hl">change</span> ho sakti hai? Salary is coming late this month.</span></div>
    <div class="transcript-line agent"><span class="tl-who">AGT</span><span class="tl-txt">Let me check that for you. Can I confirm the card ending <span class="pii">[CARD ****]</span>?</span></div>
    <div style="font-size:11px;color:var(--w45);margin-top:10px;font-family:var(--fm)">live &middot; lang: hi+en &middot; 1 PII event redacted</div>
  </div>` })}
  ${featHero({ rev: true, kicker: '02 · Next-best actions &amp; knowledge', title: 'The right answer, with its source', body: 'As the conversation grows, Agent Assist re-reads it: a plain-language read of the situation, ranked next-best actions with rationale, a suggested reply and answers drawn from your knowledge sources &mdash; each one citing where it came from.', points: ['<b>Ranked next-best actions</b> with a one-line reason', '<b>Knowledge answers</b> that cite the source document', '<b>Suggested replies</b> the agent can use or ignore'], visual: `<div class="fh-visual">
    <div class="mini-row" style="background:rgba(79,107,255,.06);border-color:rgba(79,107,255,.3)"><span class="mn" style="font-weight:600">Assist &middot; updates as they talk</span><span class="score-pill sp-b">live</span></div>
    <div style="background:var(--w04);border:1px solid var(--w08);border-radius:10px;padding:12px;margin-top:8px;font-size:12.5px;color:var(--w70)"><b>Customer wants to move the EMI date</b> &mdash; one shift per year is allowed with no fee. <span style="color:var(--w45)">Source: Card servicing policy &sect;4.2</span></div>
    <div class="mini-row" style="margin-top:8px"><span class="mn">Next best action</span><span class="score-pill sp-g">Offer one-time shift</span></div>
  </div>` })}
  ${featHero({ kicker: '03 · Live compliance prompts', title: 'Fix it before the call ends', body: 'Your scorecard&rsquo;s mandatory items &mdash; identity verification, disclosures, consent &mdash; are tracked during the call. If one is still missing as the conversation wraps up, the agent is prompted while there is still time to say it.', points: ['<b>Scorecard-driven checklist</b> that ticks itself off', '<b>Disclosure and consent prompts</b> at the right moment', '<b>Feeds QA</b> &mdash; the same criteria score the call afterwards'], visual: `<div class="fh-visual">
    <div class="mini-row"><span class="mn">Identity verified</span><span class="score-pill sp-g">done 00:41</span></div>
    <div class="mini-row"><span class="mn">Recording disclosure</span><span class="score-pill sp-g">done 00:05</span></div>
    <div class="mini-row" style="background:rgba(245,158,11,.07);border-color:rgba(245,158,11,.35)"><span class="mn" style="font-weight:600">Late-fee disclosure</span><span class="score-pill sp-y">say before closing</span></div>
  </div>` })}
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Where it&rsquo;s going</div>
  <h2 class="h2 reveal">Development <span class="bl">&amp; roadmap</span></h2>
  ${cardGrid([
    { icon: 'rocket', title: 'In development now', body: 'Live transcript, next-best actions with grounded knowledge answers, and scorecard-driven compliance prompts. Open to design partners.', tags: ['Coming Soon'] },
    { icon: 'headset', title: 'Roadmap &middot; supervisor live view', body: 'See live calls across a queue, with alerts when a call is going badly or a compliance step is missed, so supervisors can step in at the right moment.', tags: ['Roadmap'] },
    { icon: 'edit', title: 'Roadmap &middot; automatic wrap-up', body: 'Summary, disposition and CRM case drafted the moment the call ends, using the voice-to-ticket engine already live in AI Quality Management.', tags: ['Roadmap'] },
  ], 3)}
  <div class="roadmap-note reveal"><b>Status: in development.</b> Realtime Agent Assist is not generally available yet. The pieces it is built on &mdash; multilingual transcription, PII redaction, evidence grounding and AI guardrails &mdash; are already built into <a href="/products/ai-quality-management/" style="color:var(--blue)">AI Quality Management</a>. Roadmap items are plans, not commitments.</div>
</section>
<section class="wrap" style="padding-top:10px">
  <div class="eyebrow reveal">Common questions</div>
  <h2 class="h2 reveal">Realtime Agent Assist, in short</h2>
  ${assistFaq.html}
</section>
${ctaBand({ h2: 'Shape real-time assist with us', p: 'We&rsquo;re looking for design partners. Tell us your CCaaS platform, languages and the compliance steps your agents miss most.', cta: ['Join the early-access list', '/contact/'] })}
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
  h1: 'Contact center <span class="gr">case management</span>, connected to the conversation',
  lead: 'Customer cases, workflows, SLA tracking and escalation &mdash; linked to the calls and messages that created them. This is on the PolyglotCX platform roadmap. Today, voice-to-ticket already drafts a structured case from every call.',
  extra: `<div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:24px"><a class="btn-xl primary" href="/contact/">Shape it with us &rarr;</a><a class="btn-xl outline" href="/products/ai-quality-management/">See voice-to-ticket today</a></div>`,
})}
<section class="wrap">
  <div class="eyebrow reveal">On the roadmap</div>
  <h2 class="h2 reveal">Where case management fits</h2>
  <p class="sub reveal">PolyglotCX already turns a conversation into a structured ticket with priority, category, action items and sentiment. Native case management extends that into a full workflow layer for customer service teams.</p>
  ${cardGrid([
    { icon: 'clipboard', title: 'Cases from conversations', body: 'Every call and message drafts a case automatically via voice-to-ticket — no manual re-keying. Built into AI Quality Management; the case workspace is planned.' },
    { icon: 'refresh', title: 'Workflows &amp; SLAs', body: 'Configurable states, assignment rules and SLA timers, with escalation when a target is at risk. Planned.' },
    { icon: 'signal', title: 'Escalation with evidence', body: 'Escalate a case with the transcript, the grounded summary and the QA evaluation attached — the back office has the full picture. Planned.' },
  ], 3)}
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Already built</div>
  <h2 class="h2 reveal">Works with the helpdesk you already run</h2>
  <p class="sub reveal">Until native case management ships, PolyglotCX connects to the case and helpdesk systems you use now.</p>
  ${cardGrid([
    { icon: 'clipboard', title: 'Voice-to-ticket', body: 'Every call produces a structured ticket: priority P1&ndash;P4, category, a one-line subject, a full description, action items and sentiment.' },
    { icon: 'message', title: 'QA for resolved cases', body: 'Connectors collect resolved email and chat cases from Salesforce Service Cloud, Dynamics 365 Customer Service, ServiceNow, Zendesk and Freshdesk, match the case owner to an agent, and score them. Zoho Desk and HubSpot connectors are in testing.' },
    { icon: 'file-text', title: 'A QA note on the case', body: 'Optionally, a private note is added to the case with the score, scorecard and reason, written only once the score is final and labelled as AI-generated or reviewed by a person.' },
  ], 3)}
</section>
<section class="wrap" style="padding-top:0">
  <div class="roadmap-note reveal"><b>Status: roadmap.</b> We are not selling a case-management product today. If customer-service case management is on your evaluation list, talk to us &mdash; design-partner input shapes what we build first, and voice-to-ticket is already built.</div>
</section>
<section class="wrap" style="padding-top:0"><div class="eyebrow reveal">Questions</div><h2 class="h2 reveal">Case management FAQ</h2>${caseFaq.html}</section>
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
  h1: 'A <span class="gr">Customer 360</span> built for contact centers',
  lead: 'Customer profiles, interaction history and full contact-center context &mdash; queues, dispositions, sentiment and QA outcomes &mdash; in one record. A native CRM / Customer 360 is on the PolyglotCX roadmap. Today the platform integrates with the CRM you already run.',
  extra: `<div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:24px"><a class="btn-xl primary" href="/contact/">Shape it with us &rarr;</a><a class="btn-xl outline" href="/integrations/">See CRM integrations</a></div>`,
})}
<section class="wrap">
  <div class="eyebrow reveal">On the roadmap</div>
  <h2 class="h2 reveal">Contact-center context, in one place</h2>
  <p class="sub reveal">Most CRMs were not built for the contact center. A PolyglotCX Customer 360 would centre the record on interactions &mdash; every call, message, disposition, sentiment reading and QA score against the customer.</p>
  ${cardGrid([
    { icon: 'users', title: 'Unified customer record', body: 'Identity resolved across channels, with tags, risk score and lifetime interaction history. Planned.' },
    { icon: 'trending-up', title: 'Interaction analytics', body: 'Sentiment trend, contact frequency, unresolved cases and QA outcomes per customer. Planned.' },
    { icon: 'link', title: 'CRM integrations today', body: 'Voice-to-ticket already publishes structured results to your CRM and BI warehouse over Kafka. Already built.' },
  ], 3)}
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Already built</div>
  <h2 class="h2 reveal">Contact-center context in the CRM you run now</h2>
  ${vlist([
    '<b>Structured ticket from every call</b> &mdash; priority, category, subject, description, action items and sentiment',
    '<b>CRM-ready summary</b> &mdash; one of four summaries written for each call, alongside a customer recap and a supervisor note',
    '<b>QA notes on cases</b> &mdash; a private note with the score and reason on Salesforce, Dynamics 365, ServiceNow, Zendesk and Freshdesk cases',
    '<b>Every result as an event</b> &mdash; call, language, ticket, summaries and evaluation published over Kafka for your CRM, warehouse and alerting',
  ])}
</section>
<section class="wrap" style="padding-top:0">
  <div class="roadmap-note reveal"><b>Status: roadmap.</b> PolyglotCX does not ship a CRM today. If a contact-center Customer 360 matters to your evaluation, talk to us &mdash; and use the <a href="/integrations/">integrations</a> to push PolyglotCX context into your current CRM now.</div>
</section>
<section class="wrap" style="padding-top:0"><div class="eyebrow reveal">Questions</div><h2 class="h2 reveal">CRM FAQ</h2>${crmFaq.html}</section>
${ctaBand({ h2: 'What would your Customer 360 need?', p: 'Tell us which fields and signals your agents actually need at a glance &mdash; it shapes the roadmap.', cta: ['Talk to us', '/contact/'] })}
`,
};

/* ═════════════════ SOLUTIONS ═════════════════ */

const ccFaq = faq([
  ['What does PolyglotCX do for a contact center today?', 'AI Quality Management scores 100% of calls, chats and emails against your scorecards with evidence, runs the QA workflow of sampling, disputes and calibration, turns evaluations into coaching, and flags compliance risks. The Softphone, Agent Workspace and Realtime Agent Assist are in development.'],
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
    h1: 'AI-powered <span class="gr">contact center transformation</span>',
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
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">What changes, by role</div>
  <h2 class="h2 reveal">Every person in the contact center gets something different</h2>
  ${cardGrid([
    { icon: 'clipboard', title: 'QA analysts', body: 'Stop listening to calls to fill in forms. Check AI evaluations in about two minutes using the quote and the moment in the recording behind each score, work a review queue with due dates, and calibrate with colleagues.' },
    { icon: 'users', title: 'Supervisors', body: 'See every call in your queues scored, not a sample. Agents who need attention are flagged automatically, and a coaching session can be created straight from an evaluation or a dispute.' },
    { icon: 'user', title: 'Agents', body: 'Your own evaluations with the evidence behind each score, a weekly trend for the last 12 weeks and your most-missed items. Acknowledge, dispute specific items, and appeal once to a different QA manager.' },
    { icon: 'shield', title: 'Compliance', body: 'A severity-ranked compliance audit on every call, a recording-consent record for every voice call, and rules that escalate failures, with optional alerts to Slack or Teams.' },
    { icon: 'trending-up', title: 'Operations leaders', body: 'Compliance pass rates, language and sentiment, score distributions and leaderboards, with a click through to the calls behind any chart, and average score by business outcome.' },
    { icon: 'monitor', title: 'Workforce and process teams', body: 'Screen Behaviour QA shows how calls were actually worked: CRM, idle and distraction time, hold overuse and after-call work, from a desktop recording.' },
  ], 3)}
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">One programme, every channel</div>
  <h2 class="h2 reveal">Calls, chats, emails, bots and IVRs on one standard</h2>
  ${vlist([
    '<b>Calls</b> &mdash; from Amazon Connect, Genesys Cloud, Twilio, NICE CXone, Five9, Dynamics 365 Contact Center, SIPREC or a file drop',
    '<b>Chats and emails</b> &mdash; scored on their own scorecards, including resolved cases collected from your helpdesk',
    '<b>Voice bots and IVRs</b> &mdash; scored on bot and IVR scorecards, with containment and hand-off reasons',
    '<b>Every language</b> &mdash; 40+ detected automatically, including calls that switch languages mid-sentence',
    '<b>Your scorecards</b> &mdash; import your existing forms, one per queue and channel, with version history',
    '<b>Your rules</b> &mdash; auto-approve, flag, escalate or notify, based on score, compliance, risk and sentiment',
  ])}
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Getting started</div>
  <h2 class="h2 reveal">From first recording to full coverage</h2>
  <p class="sub reveal">Connect one queue&rsquo;s recordings, import its scorecard and let PolyglotCX score every call for a week while your QA team reviews a random sample alongside it. Once AI and reviewers agree, switch on rules, start coaching from the AI&rsquo;s plans, and add the next queue. Read <a href="/resources/how-automated-call-scoring-works/" style="color:var(--blue)">how automated call scoring works</a> and <a href="/resources/call-center-qa-sampling-vs-100-percent-coverage/" style="color:var(--blue)">sampling vs 100% coverage</a> before you start.</p>
</section>
<section class="wrap" style="padding-top:0"><div class="eyebrow reveal">Contact center questions</div><h2 class="h2 reveal">What contact centers ask us</h2>${ccFaq.html}</section>`,
    faqJsonLd: () => ccFaq.jsonLd,
  },
  'bpo': {
    audience: 'BPOs &amp; outsourcers',
    title: 'QA Software for BPOs: Multi-Client Call QA | PolyglotCX',
    description: 'Multi-client QA for BPOs: each client isolated with its own scorecards, quotas, AI keys and reports, and 100% of calls scored with evidence.',
    h1: 'QA and reporting <span class="gr">across every client</span>',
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
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">How it works for a BPO</div>
  <h2 class="h2 reveal">One deployment. Every client kept apart.</h2>
  <p class="sub reveal">In BPO mode each client is its own organisation inside PolyglotCX. Your platform team works across all of them; each client&rsquo;s own users see only their organisation, and requests across clients are blocked at the API, not just hidden in the interface.</p>
  ${cardGrid([
    { icon: 'building', title: 'An organisation per client', body: 'Each client gets its own queues, agents, people and roles, evaluation settings, retention and agent sign-ins. A client admin manages their own settings and sees their own reports.' },
    { icon: 'clipboard', title: 'The client&rsquo;s scorecard, not yours', body: 'Import each client&rsquo;s existing form from PDF, Word or text, keep it client-specific with its version history, or share one global scorecard across clients that use the same standard.' },
    { icon: 'folder', title: 'Campaigns as lines of business', body: 'Each queue gets its own call and chat/email scorecards and analysis modules, so a sales campaign and a service campaign for the same client are scored on different terms.' },
    { icon: 'lock', title: 'Per-client data governance', body: 'Per-client usage quotas and cost tracking, a client&rsquo;s own AI key (BYOK, encrypted at rest), and AI model and speech engine chosen per client.' },
    { icon: 'globe', title: 'Every language the client serves', body: '40+ languages auto-detected, code-switching included, with custom vocabulary per client and per queue for product names and plan names.' },
    { icon: 'plug', title: 'Whatever telephony the client runs', body: 'Amazon Connect, Genesys Cloud CX, Twilio, NICE CXone, Five9, Dynamics 365 Contact Center and SIPREC, set up per organisation, so each client&rsquo;s calls land in the right place.' },
  ], 3)}
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Defending quality SLAs</div>
  <h2 class="h2 reveal">Numbers a client will accept</h2>
  ${vlist([
    '<b>100% coverage</b> &mdash; every call, chat and email scored against the client&rsquo;s scorecard, not just a small sample',
    '<b>Evidence in every evaluation</b> &mdash; a justification and transcript quote per criterion, checked against the transcript',
    '<b>Fair human review</b> &mdash; random samples per agent, disputes and appeals to a QA manager, and calibration with both scores kept',
    '<b>Recording consent on record</b> &mdash; every voice call carries a consent record; calls where the caller declined go to review',
    '<b>Reports and exports</b> &mdash; evaluation search and CSV export, outcome reports by queue, and a disputes report with overturn rate and decision time',
    '<b>Everything logged</b> &mdash; rule triggers, redactions, calibrations, disputes and token usage, kept for at least 180 days',
  ])}
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Rollout</div>
  <h2 class="h2 reveal">Start with one client campaign</h2>
  <p class="sub reveal">Connect one campaign&rsquo;s recordings, import its scorecard, score 100% of its calls and calibrate against your QA team for a week. Then show the client full-coverage results before you scale to the next. Our guide to <a href="/resources/ai-quality-assurance-for-bpos-india/" style="color:var(--blue)">AI QA for BPOs</a> has a 30-day plan, and <a href="/services/managed-services/" style="color:var(--blue)">Managed Services</a> can run calibration and reporting for you.</p>
</section>
${bpoFaq.html ? `<section class="wrap" style="padding-top:0"><div class="eyebrow reveal">BPO questions</div><h2 class="h2 reveal">What BPOs ask us</h2>${bpoFaq.html}</section>` : ''}`,
    faqJsonLd: () => bpoFaq.jsonLd,
  },
  'enterprise': {
    audience: 'enterprises',
    title: 'Enterprise Contact Center AI Software | PolyglotCX',
    description: 'Enterprise contact center AI with SSO, MFA, role-based access, a full access audit, per-organisation retention and PII redaction before any AI model.',
    h1: 'Enterprise contact center AI, <span class="gr">governed properly</span>',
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
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Identity and access</div>
  <h2 class="h2 reveal">The right people, and only them</h2>
  ${cardGrid([
    { icon: 'lock', title: 'Single sign-on per organisation', body: 'OpenID Connect with Microsoft Entra ID, Okta, Google Workspace or any OIDC provider, set up per organisation. Password sign-in can be switched off for that organisation&rsquo;s users.' },
    { icon: 'shield', title: 'Two-step sign-in', body: 'An authenticator app is required for admins by default and available to everyone else, with one-time recovery codes. Repeated wrong passwords lock the account.' },
    { icon: 'users', title: 'Roles that separate duties', body: 'Agents see only their own evaluations. Supervisors work their own queues, QA managers the whole organisation. Admins configure and read everything but cannot change a score.' },
  ], 3)}
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Data protection</div>
  <h2 class="h2 reveal">Personal data handled with care at every step</h2>
  ${vlist([
    '<b>Redaction before AI</b> &mdash; cards, codes and government IDs always, plus your organisation&rsquo;s policy, including digits and names in Indian scripts',
    '<b>Recordings muted too</b> &mdash; every redacted word is silenced in the stored recording, and raw audio is encrypted until it has been muted',
    '<b>Speech engine choice</b> &mdash; with the default engine, recordings never leave your PolyglotCX server; external engines are chosen per organisation',
    '<b>Retention per organisation</b> &mdash; separate periods for recordings, transcripts, summaries and whole calls, which a platform administrator can lock',
    '<b>Encrypted secrets</b> &mdash; connector credentials, SSO secrets and BYOK keys encrypted at rest and never returned by the API',
    '<b>AI guardrails</b> &mdash; conversations are treated as data, not instructions; attempts to instruct the AI send the evaluation to a person',
  ])}
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Audit and deployment</div>
  <h2 class="h2 reveal">Evidence for your auditors</h2>
  <p class="sub reveal">Every change, every sign-in and every read of sensitive data &mdash; viewing a transcript, playing a recording &mdash; is written to the audit log with user, role, organisation, action and time. The audit log is kept for at least 180 days, and every entry is also written to an append-only copy the application cannot change.</p>
  <p class="sub reveal" style="margin-top:14px">For regulated organisations, PolyglotCX can run as a dedicated deployment in your own AWS account and region, with encrypted storage, off-server backups and alarms. AI scoring uses a cloud AI service, and transcripts are redacted before they are sent; talk to us about where AI processing runs for your deployment.</p>
</section>
<section class="wrap" style="padding-top:0"><div class="eyebrow reveal">Enterprise questions</div><h2 class="h2 reveal">What security teams ask us</h2>${entFaq.html}</section>`,
    faqJsonLd: () => entFaq.jsonLd,
  },
  'government': {
    audience: 'government &amp; public sector teams',
    title: 'Government & Public Sector Contact Center AI | PolyglotCX',
    description: 'Multilingual, auditable contact center AI for government: transparent scoring, PII redaction, consent records and a full access audit.',
    h1: 'Public service that <span class="gr">speaks every language</span>',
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
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Serving every citizen</div>
  <h2 class="h2 reveal">Quality you can show, in every language</h2>
  ${cardGrid([
    { icon: 'globe', title: 'Citizens&rsquo; languages, not just English', body: '40+ languages detected automatically, including calls that mix languages. For India, Sarvam can be chosen as the speech engine for the 22 scheduled languages.' },
    { icon: 'lock', title: 'Redaction that understands Indian scripts', body: 'Government IDs and card numbers are always removed before AI, including digits written in Indian scripts or spoken as words, and names given after cues such as &ldquo;मेरा नाम&rdquo;.' },
    { icon: 'monitor', title: 'Bots and IVRs held to a standard', body: 'Self-service lines are scored on their own scorecards, with containment, hand-off reasons and failed intents, so citizens who cannot use them are visible.' },
  ], 3)}
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Accountability</div>
  <h2 class="h2 reveal">Every decision can be explained</h2>
  ${vlist([
    '<b>Scores with evidence</b> &mdash; every criterion carries a justification and a transcript quote, checked against the transcript',
    '<b>Consent on record</b> &mdash; each voice call records how the caller was told about recording; calls where they declined go to a person',
    '<b>Fair to staff</b> &mdash; agents can dispute a score and appeal to a different QA manager, with every decision justified and logged',
    '<b>Who saw what</b> &mdash; every transcript view and recording play is audited, and the audit log is kept for at least 180 days',
    '<b>Retention you control</b> &mdash; set how long recordings, transcripts and records are kept, and lock it so local admins cannot change it',
    '<b>Plain reporting</b> &mdash; search and export evaluations, outcome reports by queue, and a disputes report with decision times',
  ])}
  <p class="sub reveal" style="margin-top:24px">PolyglotCX can run as a dedicated deployment in your own cloud account and region. AI scoring uses a cloud AI service, and transcripts are redacted before they are sent; talk to us about AI processing location requirements for your programme.</p>
</section>
<section class="wrap" style="padding-top:0"><div class="eyebrow reveal">Public sector questions</div><h2 class="h2 reveal">What public bodies ask us</h2>${govFaq.html}</section>`,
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
${phero({ eyebrow: `Solutions &middot; ${s.name}`, h1: d.h1, lead: d.lead, extra: `<div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:24px"><a class="btn-xl primary" href="/contact/">Book a Demo &rarr;</a><a class="btn-xl outline" href="/products/">Explore the platform</a></div>` })}
<section class="wrap">
  <div class="eyebrow reveal">Why PolyglotCX</div>
  <h2 class="h2 reveal">What ${d.audience} get from the platform</h2>
  ${vlist(d.values)}
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Products in this solution</div>
  <h2 class="h2 reveal">Where to start</h2>
  ${cardGrid(d.products.map((ps) => {
    const p = PRODUCTS.find((x) => x.slug === ps);
    return { icon: PRODUCT_ICON[ps], title: `${p.name} <span style="font-weight:400;color:var(--w45);font-size:12px">&middot; ${statusLabel(p.status)}</span>`, body: PRODUCT_LONG[ps], link: ['Learn more', `/products/${ps}/`] };
  }), 3)}
</section>${d.extra ? '\n' + d.extra : ''}
${ctaBand({ h2: `See PolyglotCX for ${d.audience}`, p: 'A 30-minute session mapped to your environment, your telephony and your reporting.' })}
`,
  };
}

const solutionsHub = {
  path: '/solutions/',
  title: 'Contact Center Solutions by Team & Sector | PolyglotCX',
  description: 'PolyglotCX solutions for contact centers, BPOs, enterprise and government: AI quality management, agent tooling and multilingual analytics.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Solutions' }),
  jsonLd: [webPageJsonLd({ name: 'PolyglotCX Solutions', description: 'Contact center solutions by team and sector.', url: '/solutions/' })],
  body: `
${phero({ eyebrow: 'Solutions', h1: 'Contact center solutions, <span class="gr">by team and sector</span>', lead: 'The same platform, framed around the outcomes each kind of organisation needs &mdash; from quality coverage in an enterprise contact center to multi-client reporting in a BPO.' })}
<section class="wrap">
  ${cardGrid(SOLUTIONS.map((s) => ({ icon: SOLUTION_ICON[s.slug], title: s.name, body: s.desc, link: ['See the solution', `/solutions/${s.slug}/`] })), 2)}
  <div class="mg-band reveal" style="margin-top:44px">
    <div>
      <h2 class="h2" style="font-size:clamp(20px,2.4vw,30px)">Need help getting there? <span class="bl">Services</span></h2>
      <p class="sub" style="margin-top:14px"><a href="/services/professional-services/" style="color:var(--blue)">Professional Services</a> plans and delivers the transformation; <a href="/services/managed-services/" style="color:var(--blue)">Managed Services</a> runs your quality operations once it is live &mdash; calibration, reporting and compliance escalation.</p>
      <div style="margin-top:22px"><a class="btn-xl primary" href="/services/" style="padding:13px 26px;font-size:15px">Explore services &rarr;</a></div>
    </div>
    <div style="display:flex;flex-direction:column;gap:12px">
      <div class="roi-card"><span class="rl">Time to first scored call</span><span class="rv" style="font-size:20px;color:var(--blue)">&lt; 1 week</span></div>
      <div class="roi-card"><span class="rl">Calibration cadence</span><span class="rv" style="font-size:20px">Weekly</span></div>
      <div class="roi-card"><span class="rl">Compliance escalation SLA</span><span class="rv" style="font-size:20px;color:var(--green-ink)">Same day</span></div>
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
    h1: 'PolyglotCX for <span class="gr">Amazon Connect</span>',
    lead: 'Calls land in PolyglotCX the moment Amazon Connect writes them &mdash; agent ID, queue and metadata included &mdash; and flow straight into the AI Quality Management pipeline.',
    supported: [
      ['Contact Trace Record events', 'Connect posts CTR events to PolyglotCX as calls complete, carrying agent, queue and disposition metadata.'],
      ['S3 recording pickup', 'PolyglotCX reads the call recording from your Connect S3 bucket automatically, validated by magic bytes.'],
      ['API-key authentication', 'A per-tenant API key secures the ingestion endpoint; content-hash dedup makes retries safe.'],
    ],
    roadmap: 'An embedded softphone / agent-workspace experience for Amazon Connect (via the CCP and amazon-connect-streams) is part of the Softphone and Agent Workspace development track.',
  },
  'genesys-cloud': {
    title: 'Genesys Cloud Integration for AI QA | PolyglotCX',
    description: 'Connect Genesys Cloud CX to PolyglotCX: collect finished calls with agent, queue and bot details over the API, or stream audio with AudioHook.',
    h1: 'PolyglotCX for <span class="gr">Genesys Cloud CX</span>',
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
    h1: 'PolyglotCX for <span class="gr">Twilio</span>',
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
${phero({ eyebrow: `Integrations &middot; ${it.name}`, h1: d.h1, lead: d.lead, extra: `<div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:24px"><a class="btn-xl primary" href="/contact/">Talk to an architect &rarr;</a><a class="btn-xl outline" href="/products/ai-quality-management/">See AI Quality Management</a></div>` })}
<section class="wrap">
  <div class="eyebrow reveal">Supported today</div>
  <h2 class="h2 reveal">How the ${it.name} integration works</h2>
  ${cardGrid(d.supported.map(([t, b], i) => ({ icon: ['plug', 'link', 'refresh'][i] || 'plug', title: t, body: b })), 3)}
  ${INTEGRATION_GUIDE[slug] ? `<p class="sub reveal" style="margin-top:22px">Step by step: <a href="/resources/${INTEGRATION_GUIDE[slug]}/" style="color:var(--blue)">read the ${it.name} QA setup guide &rarr;</a></p>` : ''}
  <div class="roadmap-note reveal"><b>On the roadmap:</b> ${d.roadmap} Follow the <a href="/products/softphone/">softphone</a> and <a href="/products/agent-desktop/">agent workspace</a> for progress.</div>
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">What you get</div>
  <h2 class="h2 reveal">Every call, scored and structured</h2>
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
${phero({ eyebrow: 'Integrations', h1: 'Works with the stack <span class="gr">you already run</span>', lead: 'Native contact-center connectors, streaming and file ingestion, and CRM write-back &mdash; one unified pipeline. Every source is validated, deduplicated by content hash and processed identically &mdash; safe for retries, safe for scale.' })}
<section class="wrap">
  <div class="eyebrow reveal">CCaaS &amp; telephony</div>
  ${cardGrid([
    { icon: 'cloud', title: 'Amazon Connect', body: 'CTR event integration plus S3 recording pickup. Calls land the moment Connect writes them.', tags: ['CTR + S3 events', 'API key auth'], link: ['Amazon Connect integration', '/integrations/amazon-connect/'] },
    { icon: 'globe', title: 'Genesys Cloud CX', body: 'Two ways in: a native connector that collects finished calls with agent, queue and bot details, or AudioHook v2 streaming, secured by an API key and optionally limited to your organisation ID.', tags: ['native connector', 'AudioHook v2'], link: ['Genesys Cloud integration', '/integrations/genesys-cloud/'] },
    { icon: 'phone', title: 'Twilio', body: 'RecordingStatusCallback with full signature validation. Callbacks are answered at once and recordings downloaded in the background, with failed downloads retried for about two and a half hours.', tags: ['signature verified', 'retried downloads'], link: ['Twilio integration', '/integrations/twilio/'] },
    { icon: 'headset', title: 'NICE CXone', body: 'Native connector that syncs contacts and their recordings from CXone into the pipeline on a schedule.', tags: ['native connector'] },
    { icon: 'folder', title: 'Five9', body: 'Native connector that collects Five9 recordings and call data over SFTP.', tags: ['native connector', 'SFTP'] },
    { icon: 'building', title: 'Dynamics 365 Contact Center', body: 'Native connector for conversations handled in Microsoft Dynamics 365 Contact Center.', tags: ['native connector'] },
    { icon: 'plug', title: 'SIPREC (RFC 7866)', body: 'Standards-based session recording from Cisco Unified CM, Avaya Communication Manager, Asterisk and FreeSWITCH. HMAC-SHA256 secured.', tags: ['Cisco · Avaya · Asterisk', 'HMAC'] },
    { icon: 'refresh', title: 'Kafka Connect / Kinesis Firehose', body: 'Stream recordings at scale through your existing event backbone. SHA-256 dedup makes retries idempotent.', tags: ['idempotent', 'HMAC'] },
    { icon: 'database', title: 'S3 / Directory watchers', body: 'Point PolyglotCX at a bucket or a folder. New recordings are picked up automatically.', tags: ['auto-poll', 'backfill'] },
  ], 3)}
  <div class="eyebrow reveal" style="margin-top:60px">CRM &amp; helpdesk</div>
  <p class="sub reveal">Link each evaluated conversation to its case and, optionally, write a private QA note back &mdash; only once the score is final, labelled as AI or reviewed.</p>
  <div class="plat-strip">
    <div class="plat-c reveal"><div class="pn">Salesforce</div><div class="pd">Service Cloud</div></div>
    <div class="plat-c reveal"><div class="pn">Dynamics 365</div><div class="pd">Customer Service</div></div>
    <div class="plat-c reveal"><div class="pn">ServiceNow</div><div class="pd">CSM</div></div>
    <div class="plat-c reveal"><div class="pn">Zendesk</div><div class="pd">Support</div></div>
    <div class="plat-c reveal"><div class="pn">Freshdesk</div><div class="pd">tickets</div></div>
    <div class="plat-c reveal"><div class="pn">Zoho Desk</div><div class="pd">in testing</div></div>
    <div class="plat-c reveal"><div class="pn">HubSpot</div><div class="pd">Service Hub &middot; in testing</div></div>
    <div class="plat-c reveal"><div class="pn">+ Kafka events</div><div class="pd">your BI &amp; alerting</div></div>
  </div>
  <div class="eyebrow reveal" style="margin-top:60px">Developer-first</div>
  ${cardGrid([
    { icon: 'upload', title: 'REST API + drag &amp; drop', body: 'POST a multipart file or drop it in the browser. WAV, MP3, M4A, OGG, FLAC, WebM, MP4, MOV — validated by magic bytes.' },
    { icon: 'signal', title: 'WebSocket streaming', body: 'Push live audio over an API-key-authenticated socket for near-real-time processing.' },
    { icon: 'link', title: 'Results out via Kafka', body: 'Every processed call publishes a structured JSON event — call ID, language, ticket, summaries, evaluation.' },
  ], 3)}
</section>
${ctaBand({ h2: 'Don&rsquo;t see your platform?', p: 'If it can produce an audio file or a webhook, we can ingest it. Tell us what you run.', cta: ['Talk to an architect', '/contact/'] })}
`,
};

/* ═════════════════ SERVICES ═════════════════ */

const SERVICE_ICON = { 'professional-services': 'settings', 'managed-services': 'headset' };

const servicesHub = {
  path: '/services/',
  title: 'Professional & Managed Contact Center Services | PolyglotCX',
  description: 'Professional Services for contact center transformation (advisory, CCaaS migration, implementation) and Managed Services to run your QA operations.',
  breadcrumbs: bc({ name: 'Home', href: '/' }, { name: 'Services' }),
  jsonLd: [webPageJsonLd({ name: 'PolyglotCX Services', description: 'Professional Services and Managed Services for the contact center.', url: '/services/' })],
  body: `
${phero({
  eyebrow: 'Services',
  h1: 'Get to value faster &mdash; <span class="gr">with people who have run contact centers</span>',
  lead: 'Software is half the job. PolyglotCX offers <b>Professional Services</b> to plan and deliver a contact center transformation, and <b>Managed Services</b> to run your quality operations once it is live.',
})}
<section class="wrap">
  ${cardGrid(SERVICES.map((s) => ({
    icon: SERVICE_ICON[s.slug], title: s.name, body: s.desc,
    link: ['Learn more', `/services/${s.slug}/`],
  })), 2)}
  <div class="mg-band reveal" style="margin-top:44px">
    <div>
      <h2 class="h2" style="font-size:clamp(20px,2.4vw,30px)">Built by CCaaS practitioners, <span class="bl">not just software engineers</span></h2>
      <p class="sub" style="margin-top:14px">Our founding architects have delivered CCaaS and AI programmes for banks, insurers, telcos and public sector across Asia. We know what a QA week actually looks like &mdash; and what supervisors will and won&rsquo;t adopt.</p>
      <div style="margin-top:22px"><a class="btn-xl primary" href="/contact/" style="padding:13px 26px;font-size:15px">Scope an engagement &rarr;</a></div>
    </div>
    <div style="display:flex;flex-direction:column;gap:12px">
      <div class="roi-card"><span class="rl">Time to first scored call</span><span class="rv" style="font-size:20px;color:var(--blue)">&lt; 1 week</span></div>
      <div class="roi-card"><span class="rl">Calibration cadence</span><span class="rv" style="font-size:20px">Weekly</span></div>
      <div class="roi-card"><span class="rl">Compliance escalation SLA</span><span class="rv" style="font-size:20px;color:var(--green-ink)">Same day</span></div>
    </div>
  </div>
</section>
${ctaBand({ h2: 'Tell us where you are on the journey', p: 'A short call on your current stack, quality process and goals &mdash; we&rsquo;ll propose the right mix of software and services.' })}
`,
};

const psFaq = faq([
  ['What does a contact center transformation engagement cover?', 'Typically: a current-state assessment, a target operating model, CCaaS platform selection or migration, PolyglotCX implementation (ingestion, scorecards, rules, vocabulary), integration engineering, and training and change management for supervisors and agents.'],
  ['Do you only work with PolyglotCX customers?', 'Professional Services is usually delivered around a PolyglotCX deployment, but the advisory and operating-model work stands on its own. Talk to us about your situation.'],
  ['How long does a typical engagement run?', 'A focused implementation is a few weeks to first scored calls. A broader transformation — migrating CCaaS, redesigning QA and rolling out coaching — is typically a few months, run in stages so value lands early.'],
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
  eyebrow: 'Professional Services',
  h1: 'Contact center <span class="gr">transformation</span>, delivered',
  lead: 'Advisory and delivery for teams modernising their contact center &mdash; from operating model and CCaaS migration through PolyglotCX implementation, integrations and enablement. Run in stages so value lands early.',
  extra: `<div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:24px"><a class="btn-xl primary" href="/contact/">Scope an engagement &rarr;</a><a class="btn-xl outline" href="/services/managed-services/">See Managed Services</a></div>`,
})}
<section class="wrap">
  <div class="eyebrow reveal">What we do</div>
  <h2 class="h2 reveal">From strategy to <span class="gr">first scored call</span></h2>
  ${cardGrid([
    { icon: 'search', title: 'Assessment &amp; strategy', body: 'Current-state review of your telephony, QA process, tooling and metrics, and a target operating model with a staged roadmap.' },
    { icon: 'refresh', title: 'CCaaS selection &amp; migration', body: 'Provider-agnostic advice on Amazon Connect, Genesys, Twilio and others &mdash; and hands-on migration support with minimal disruption.' },
    { icon: 'settings', title: 'Platform implementation', body: 'Stand up PolyglotCX end to end: ingestion, weighted scorecards, the rule engine, custom vocabulary, queues and roles.' },
    { icon: 'link', title: 'Integration engineering', body: 'Wire PolyglotCX into your CRM, BI warehouse, ticketing and alerting over Kafka, webhooks and APIs.' },
    { icon: 'academic', title: 'Training &amp; enablement', body: 'Working sessions for QA leads, supervisors and agents so the new process is adopted, not just installed.' },
    { icon: 'trending-up', title: 'Change management', body: 'Rollout planning, calibration workshops and success metrics to make the transformation stick.' },
  ], 3)}
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Why PolyglotCX</div>
  <h2 class="h2 reveal">Practitioners, not a body shop</h2>
  ${vlist([
    '<b>CCaaS delivery experience</b> across banking, insurance, telco and public sector in Asia',
    '<b>Provider-agnostic</b> &mdash; advice that isn&rsquo;t tied to one telephony vendor',
    '<b>Staged delivery</b> &mdash; first scored calls in weeks, not a big-bang cutover',
    '<b>Evidence-first QA design</b> &mdash; scorecards and rules supervisors will actually trust',
    '<b>Multilingual by default</b> &mdash; built for real, code-switched customer conversations',
    '<b>Hand-off to Managed Services</b> if you&rsquo;d rather we keep running it',
  ])}
</section>
<section class="wrap" style="padding-top:10px">
  <div class="eyebrow reveal">Common questions</div>
  <h2 class="h2 reveal">Professional Services, in short</h2>
  ${psFaq.html}
</section>
${ctaBand({ h2: 'Plan your transformation with us', p: 'A scoping call on your current stack, quality process and goals &mdash; we&rsquo;ll come back with a staged plan.', cta: ['Scope an engagement', '/contact/'] })}
`,
};

const msFaq = faq([
  ['What exactly do you run?', 'Platform operations, weekly human calibration of AI evaluations, rule-engine tuning, executive insight reporting, and same-day triage and escalation of high-severity compliance risks &mdash; with the evidence quote attached.'],
  ['Do we lose visibility if you manage it?', 'No. You keep full access to the platform and every evaluation. Managed Services is an operating layer on top, with weekly reviews and shared dashboards.'],
  ['Can you also design and run coaching programs?', 'Yes. We design coaching programs in the Coaching Hub — enrollment, session cadence and action-item follow-through — informed by your evaluation data.'],
  ['How fast can you take over?', 'From telephony connection to first scored call in days. Full managed operation, including calibrated scorecards and reporting, is typically running inside the first month.'],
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
  eyebrow: 'Managed Services',
  h1: 'Your quality function, <span class="gr">run for you</span>',
  lead: 'Don&rsquo;t have a QA team &mdash; or want yours focused on coaching, not scoring? Our specialists operate PolyglotCX on your behalf: calibration, scorecard tuning, weekly insight reports and compliance escalation.',
  extra: `<div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:24px"><a class="btn-xl primary" href="/contact/">Scope a managed engagement &rarr;</a><a class="btn-xl outline" href="/services/professional-services/">See Professional Services</a></div>`,
})}
<section class="wrap">
  <div class="eyebrow reveal">What we operate</div>
  <h2 class="h2 reveal">QA coverage <span class="gr">without the headcount</span></h2>
  ${cardGrid([
    { icon: 'settings', title: 'Platform operations', body: 'We run ingestion, monitor pipeline health, manage custom vocabulary and keep your scorecards aligned to evolving business rules.' },
    { icon: 'scale', title: 'Human calibration', body: 'Our QA specialists review AI evaluations weekly, calibrate scores, and tune rule-engine thresholds so auto-approval stays trustworthy.' },
    { icon: 'clipboard', title: 'Insight reporting', body: 'Weekly executive summaries: agent leaderboards, compliance trends, coaching priorities and root-cause themes across your queues.' },
    { icon: 'alert', title: 'Compliance watch', body: 'High-severity risks are triaged and escalated to your named contacts within agreed SLAs &mdash; with the evidence quote attached.' },
    { icon: 'academic', title: 'Coaching program design', body: 'We design and run coaching programs in the Coaching Hub &mdash; enrollment, session cadence and action-item follow-through.' },
    { icon: 'rocket', title: 'Onboarding &amp; migration', body: 'From telephony connection to first scored call in days. We handle source integration, scorecard build and team training.' },
  ], 3)}
  <div class="mg-band reveal">
    <div>
      <h2 class="h2" style="font-size:clamp(20px,2.4vw,30px)">Built by architects who designed and ran contact centers &mdash; <span class="bl">not just software</span></h2>
      <p class="sub" style="margin-top:14px">Our founding architects have delivered CCaaS and AI programmes for banks, insurers, telcos and public sector across Asia. We know what a QA week actually looks like &mdash; and what supervisors will and won&rsquo;t adopt.</p>
    </div>
    <div style="display:flex;flex-direction:column;gap:12px">
      <div class="roi-card"><span class="rl">Time to first scored call</span><span class="rv" style="font-size:20px;color:var(--blue)">&lt; 1 week</span></div>
      <div class="roi-card"><span class="rl">Calibration cadence</span><span class="rv" style="font-size:20px">Weekly</span></div>
      <div class="roi-card"><span class="rl">Compliance escalation SLA</span><span class="rv" style="font-size:20px;color:var(--green-ink)">Same day</span></div>
    </div>
  </div>
</section>
<section class="wrap" style="padding-top:10px">
  <div class="eyebrow reveal">Common questions</div>
  <h2 class="h2 reveal">Managed Services, in short</h2>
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
${phero({ eyebrow: 'Resources', h1: 'Learn the <span class="gr">modern contact center</span>', lead: 'Automated AI quality management &mdash; scoring, speech analytics and agent coaching for voice conversations &mdash; is available on the platform today. Our guides cover multilingual and Hinglish QA, QA for BPOs, Amazon Connect and how to choose a vendor.' })}
<section class="wrap">
  <div class="eyebrow reveal">Available on the platform today</div>
  <h2 class="h2 reveal">Automated AI QA &amp; coaching &mdash; <span class="gr">live now</span></h2>
  <p class="sub reveal">These are shipping capabilities of <a href="/products/ai-quality-management/" style="color:var(--blue)">AI Quality Management</a>, not roadmap items. Each links to the details.</p>
  <div class="res-grid">
    ${CAPABILITIES.map(([k, t, d]) => `<a class="res-card is-live reveal" href="/products/ai-quality-management/"><div class="rk">${k}</div><h3>${t}</h3><p>${d}</p><span class="badge-live">Open for pilots</span></a>`).join('')}
  </div>
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Guides</div>
  <h2 class="h2 reveal">Read now</h2>
  <div class="res-grid">
    ${ARTICLES.map((a) => `<a class="res-card is-live reveal" href="/resources/${a.slug}/"><div class="rk">${a.kicker}</div><h3>${a.h1.replace(/<[^>]+>/g, '')}</h3><p>${a.card}</p><span class="badge-live">Read guide</span></a>`).join('')}
  </div>
</section>
<section class="wrap" style="padding-top:0">
  <div class="eyebrow reveal">Guides &amp; explainers</div>
  <h2 class="h2 reveal">More guides on the way</h2>
  <p class="sub reveal">Deep-dive articles on the topics below. The capability exists today where it maps to a shipping feature &mdash; these are the written guides that are still on the way.</p>
  <div class="res-grid">
    ${GUIDES.map(([k, t, d]) => `<article class="res-card reveal"><div class="rk">${k}</div><h3>${t}</h3><p>${d}</p><span class="badge-soon">Coming soon</span></article>`).join('')}
  </div>
  <p class="center reveal" style="margin-top:32px;font-size:13px;color:var(--w45)">Want one of these sooner, or a topic that isn&rsquo;t listed? <a href="/contact/" style="color:var(--blue)">Tell us</a>.</p>
</section>
${ctaBand({ h2: 'Rather see it than read it?', p: 'Book a working session and we&rsquo;ll run your calls through automated QA and coaching, live.' })}
`,
};

/* ═════════════════ PRICING ═════════════════ */

const pricingFaq = faq([
  ['What does the pricing cover?', 'These plans are for AI Quality Management, which is open for pilots. The Contact Center Softphone and Agent Workspace are in development — pricing for those will be set with design partners; contact us.'],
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
${phero({ eyebrow: 'Pricing', h1: 'Start free. <span class="gr">Scale when it proves itself.</span>', lead: 'Simple monthly plans for <b>AI Quality Management</b>, sized by call volume. Every plan includes the full pipeline — transcription, QA, coaching and analytics. Bring your own AI key on Professional and Enterprise. Softphone and Agent Workspace will be priced with design partners.' })}
<section class="wrap">
  <div class="price-grid">
    <div class="price-c reveal">
      <div class="price-n">Trial</div><div class="price-v">Free<span> &middot; 14 days</span></div><div class="price-d">~90 calls / month</div>
      <div class="price-f"><div>Full 8-stage pipeline</div><div>All 4 AI summaries</div><div>Automated QA scoring</div><div>1 organisation</div><div>Community support</div></div>
      <a class="btn-ghost" href="/contact/">Request a trial</a>
    </div>
    <div class="price-c reveal">
      <div class="price-n">Starter</div><div class="price-v">Talk to us</div><div class="price-d">~500 calls / month</div>
      <div class="price-f"><div>Everything in Trial</div><div>Custom scorecards + rule engine</div><div>Custom vocabulary</div><div>Coaching Hub</div><div>Email support</div></div>
      <a class="btn-ghost" href="/contact/">Get a quote</a>
    </div>
    <div class="price-c pop reveal">
      <div class="pop-badge">Recommended</div>
      <div class="price-n">Professional</div><div class="price-v">Talk to us</div><div class="price-d">~2,000 calls / month</div>
      <div class="price-f"><div>Everything in Starter</div><div>Screen Behaviour QA</div><div>All 9 ingestion sources</div><div>Kafka results publishing</div><div>BYOK (bring your own AI key)</div><div>Priority support</div></div>
      <a class="btn-grad" href="/contact/">Book a demo &rarr;</a>
    </div>
    <div class="price-c reveal">
      <div class="price-n">Enterprise</div><div class="price-v">Custom</div><div class="price-d">Unlimited calls</div>
      <div class="price-f"><div>Everything in Professional</div><div>Unlimited token quota</div><div>Multi-tenant / BPO mode</div><div>Per-tenant model configuration</div><div>Managed Services option</div><div>SLA + dedicated architect</div></div>
      <a class="btn-ghost" href="/contact/">Contact sales</a>
    </div>
  </div>
  <p class="center reveal" style="font-size:12.5px;color:var(--w45);margin-top:28px">Volumes are indicative, based on typical 5-minute calls. Quotas are token-based with transparent per-customer usage tracking &mdash; and on Professional and Enterprise you can bring your own key to pay AI costs at source.</p>
</section>
<section class="wrap" style="padding-top:10px">
  <div class="eyebrow reveal">Pricing questions</div>
  <h2 class="h2 reveal">Fair questions, straight answers</h2>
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
${phero({ eyebrow: 'Company', h1: 'Built by architects who<br> <span class="gr">designed and ran contact centers</span>', lead: 'PolyglotCX is a contact center transformation platform. We started with the problem we knew best &mdash; quality management that never covers enough calls &mdash; and we are building outward from there, on top of the telephony you already run.' })}
<section class="wrap">
  <div class="prose reveal">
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
    <p><strong>AI Quality Management</strong> is built and open for pilots. The <a href="/products/softphone/">Contact Center Softphone</a> and <a href="/products/agent-desktop/">Agent Workspace</a> are in active development and open to design partners. <a href="/products/case-management/">Case Management</a> and <a href="/products/crm/">CRM / Customer 360</a> are on the roadmap. We label every product by stage on purpose &mdash; a platform you can trust is one that tells you what is real.</p>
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
${phero({ eyebrow: 'Contact', h1: 'See PolyglotCX on <span class="gr">your own calls</span>', lead: '30 minutes. We score a recording you have permission to share, size your ROI, and map the integration to your telephony. No slideware.' })}
<section class="wrap" style="max-width:900px;margin:0 auto">
  <form class="form-grid" id="lead-form" novalidate>
    <div class="fg"><label for="f-name">Full name *</label><input id="f-name" name="name" type="text" autocomplete="name" placeholder="Jane Tan" required></div>
    <div class="fg"><label for="f-email">Work email *</label><input id="f-email" name="email" type="email" autocomplete="email" placeholder="jane@company.com" required></div>
    <div class="fg"><label for="f-company">Company *</label><input id="f-company" name="company" type="text" autocomplete="organization" placeholder="Acme Insurance" required></div>
    <div class="fg"><label for="f-role">Your role</label><input id="f-role" name="role" type="text" placeholder="Head of CX / QA Manager / IT"></div>
    <div class="fg"><label for="f-vol">Monthly call volume</label><select id="f-vol" name="volume"><option>Under 1,000</option><option selected>1,000 – 10,000</option><option>10,000 – 50,000</option><option>50,000+</option></select></div>
    <div class="fg"><label for="f-tel">Telephony platform</label><select id="f-tel" name="telephony"><option>Amazon Connect</option><option>Genesys Cloud CX</option><option>Twilio</option><option>Avaya / Cisco (SIPREC)</option><option>Other / multiple</option></select></div>
    <div class="fg full"><label for="f-msg">What are you trying to solve?</label><textarea id="f-msg" name="message" rows="4" placeholder="e.g. We review under 2% of calls and our Tamil + English mix breaks our current transcription tool…"></textarea></div>
    <div class="fg full"><button class="btn-xl primary" style="width:100%" id="lead-submit" type="submit">Email my demo request &rarr;</button></div>
  </form>
  <p class="form-note">The button opens your email app with your request written out, addressed to contactus@polyglotcx.com. Press Send there to finish. We reply within one business day. Your details are used only to arrange the demo &mdash; no mailing lists, no spam.</p>
  <div class="form-success" id="form-success" role="status" aria-live="polite">
    <p style="margin:0 0 10px"><b>Your email app should now be open with your request.</b> Press Send there to finish &mdash; we reply within one business day.</p>
    <p style="margin:0 0 14px;color:var(--w70)">Nothing opened, or you use webmail? Copy your request and send it to <a href="mailto:contactus@polyglotcx.com" style="color:var(--blue)">contactus@polyglotcx.com</a>.</p>
    <button type="button" class="btn-xl" id="lead-copy">Copy my request</button>
  </div>
  <div class="grid3" style="margin-top:56px">
    <div class="card reveal" style="text-align:center;align-items:center"><div class="card-ico" data-ico="mail" style="margin:0 auto 14px"></div><div class="card-t">Email</div><div class="card-d"><a href="mailto:contactus@polyglotcx.com" style="color:var(--w70)">contactus@polyglotcx.com</a></div></div>
    <div class="card reveal" style="text-align:center;align-items:center"><div class="card-ico" data-ico="map-pin" style="margin:0 auto 14px"></div><div class="card-t">Based in</div><div class="card-d">Bengaluru, India &mdash; built for APAC and beyond</div></div>
    <div class="card reveal" style="text-align:center;align-items:center"><div class="card-ico" data-ico="bolt" style="margin:0 auto 14px"></div><div class="card-t">Response time</div><div class="card-d">Within one business day</div></div>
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
${phero({ eyebrow: 'Privacy', h1: 'Privacy &amp; cookies', lead: 'What this website collects, why, and how to change your choice. This page covers polyglotcx.com only, not the PolyglotCX product, which is covered by each customer&rsquo;s agreement.' })}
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
