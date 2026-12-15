// Resource articles: long-form guides under /resources/<slug>/.
// Claims here must match what the product pages already state. Never invent customers, numbers or features.
import { phero, ctaBand, faq, articleJsonLd } from './ui.mjs';

const PUBLISHED = '2026-12-15';

export const ARTICLES = [
  /* ───────────── 1 · Hinglish / code-switching ───────────── */
  {
    slug: 'hinglish-code-switching-speech-analytics',
    kicker: 'Guide',
    title: 'Hinglish Speech Analytics for Contact Centers | PolyglotCX',
    description: 'Why most speech analytics breaks on Hinglish and other code-switched calls, and how to run accurate, evidence-backed QA across Indian languages.',
    h1: 'Hinglish speech analytics: <span class="gr">QA for code-switched calls</span>',
    lead: 'Indian customers rarely stay in one language for a whole call. Here is why that breaks most speech analytics, and what accurate QA on mixed-language calls actually needs.',
    card: 'Why mixed-language calls break most speech analytics, and what accurate QA on them needs.',
    body: `
<h2>What code-switching looks like on a real call</h2>
<p>Code-switching is moving between languages inside one conversation, often inside one sentence. In Indian contact centers it is the norm, not the exception: a customer says <em>&ldquo;Haan, mera broadband plan upgrade karna hai &mdash; the FibreMax 500 one&rdquo;</em> and the agent answers in English. Hinglish (Hindi&ndash;English) is the most common pattern, but the same happens with Tamil, Telugu, Kannada, Bengali, Marathi and others mixed with English.</p>
<p>For a human listener this is effortless. For most speech-to-text engines it is not.</p>

<h2>Why most speech analytics struggles</h2>
<ul>
<li><b>One language per call.</b> Many engines are configured with a single language. When the caller switches, the transcript turns into phonetic guesses or drops words entirely.</li>
<li><b>Product names get mangled.</b> Plan names, acronyms and brand terms are rarely in a general vocabulary, so the words that matter most for QA are the ones most often wrong.</li>
<li><b>Scores built on a bad transcript are bad scores.</b> If the transcript misses that an agent read the mandatory disclosure in Hindi, the QA evaluation marks a compliant call as a failure &mdash; and the agent loses trust in the whole programme.</li>
<li><b>Sampling hides the problem.</b> When QA teams review only 1&ndash;3% of calls, mostly in English, the multilingual calls where risk concentrates are the ones nobody hears.</li>
</ul>

<h2>What accurate multilingual QA needs</h2>
<h3>1. Language detection per segment, not per call</h3>
<p>The engine should detect language automatically and handle switches natively, with word-level timestamps and confidence so low-confidence passages can be reviewed instead of trusted blindly.</p>
<h3>2. The right speech engine for the languages you serve</h3>
<p>No single model is best at everything. PolyglotCX lets each organisation choose its speech-to-text engine: a Whisper-class model, <b>Sarvam for India&rsquo;s 22 scheduled languages</b>, or any OpenAI-compatible endpoint. Across engines, the platform auto-detects 40+ languages.</p>
<h3>3. Custom vocabulary</h3>
<p>Teach the system your product names, acronyms and competitor terms. In PolyglotCX, phrases resolve global &rarr; customer &rarr; queue and apply both at transcription time and in post-ASR correction.</p>
<h3>4. PII redaction before any AI model</h3>
<p>Card numbers, national IDs, phone numbers, emails and birthdates should be removed before a transcript reaches a language model &mdash; regardless of which language they were spoken in.</p>
<h3>5. Evidence behind every score</h3>
<p>On mixed-language calls, a score without proof is hard to defend. Each criterion should carry a justification and a direct quote from the transcript, checked against the transcript, with unverified quotes routed to human review.</p>

<h2>How PolyglotCX handles a Hinglish call</h2>
<p>Every call flows through the same <a href="/products/ai-quality-management/">AI Quality Management</a> pipeline: transcription with automatic language detection, optional speaker diarization, pre-LLM PII redaction, call analysis, grounding of every claim to a timestamp, a CRM-ready ticket, and a weighted scorecard evaluation with evidence quotes. A five-minute call is processed end to end in under 90 seconds, and 100% of calls are evaluated &mdash; not a sample.</p>

<h2>Where to start</h2>
<p>Pick one queue with a high share of mixed-language calls. Run a few hundred recent calls through automated QA, compare the AI scores with your QA team&rsquo;s on the same calls, and calibrate. That comparison tells you more than any vendor demo.</p>
`,
    faq: [
      ['What is Hinglish speech analytics?', 'Speech analytics that can transcribe and analyse calls where speakers mix Hindi and English, often in the same sentence, without losing words or meaning when the language switches.'],
      ['Which Indian languages does PolyglotCX support?', 'PolyglotCX auto-detects 40+ languages and handles code-switching. Organisations can choose Sarvam as the speech engine for India&rsquo;s 22 scheduled languages, or a Whisper-class or OpenAI-compatible engine.'],
      ['Can AI QA score a call that switches between languages?', 'Yes, if the transcript is accurate. PolyglotCX scores every call against your weighted scorecard and backs each criterion with a quote from the transcript, so reviewers can verify the score on mixed-language calls.'],
      ['Is customer data protected on multilingual calls?', 'Cards, national IDs, phone numbers, emails and birthdates are redacted before any AI model sees the transcript, with an audit trail of every redaction.'],
    ],
  },

  /* ───────────── 2 · BPOs in India ───────────── */
  {
    slug: 'ai-quality-assurance-for-bpos-india',
    kicker: 'Guide',
    title: 'AI QA for BPOs in India: A Practical Guide | PolyglotCX',
    description: 'How Indian BPOs can move from 2% manual call sampling to 100% AI-scored QA across clients, campaigns and languages, without losing client trust.',
    h1: 'AI quality assurance for <span class="gr">BPOs in India</span>',
    lead: 'BPOs win and keep clients on quality scores. Here is how to move from small manual samples to 100% AI-scored QA across every client, campaign and language.',
    card: 'Moving from 2% manual sampling to 100% AI-scored QA across clients and languages.',
    body: `
<h2>The QA problem every BPO knows</h2>
<p>Most BPO QA teams still listen to a small sample of calls &mdash; the industry norm is 1&ndash;3%. That leaves roughly 97% of calls unreviewed. For a BPO this is a commercial risk as much as a quality one: clients judge you on quality SLAs, and a single missed compliance failure can cost a renewal.</p>
<p>Indian BPOs add two more pressures: many clients, each with its own scorecard and data rules, and calls in many languages, often mixed within one conversation.</p>

<h2>What changes with AI-scored QA</h2>
<ul>
<li><b>Coverage:</b> every call is evaluated against the client&rsquo;s weighted scorecard, not a sample.</li>
<li><b>Speed:</b> a five-minute call is processed end to end in under 90 seconds; manual review time falls from about 20 minutes per call to about 2.</li>
<li><b>Evidence:</b> each criterion carries a justification and a transcript quote, which makes scores defensible in client reviews and agent disputes.</li>
<li><b>Coaching:</b> every evaluation produces a coaching plan, so QA analysts spend time improving agents rather than listening.</li>
</ul>

<h2>Requirements specific to BPOs</h2>
<h3>Hard isolation between clients</h3>
<p>Client A must never see client B&rsquo;s data. Look for tenant isolation enforced at the API layer, not just in the UI. PolyglotCX is multi-tenant at the core: cross-client requests are blocked at the API.</p>
<h3>Per-client scorecards, quotas and billing</h3>
<p>Each client brings its own form and its own volume. You need separate scorecards per queue or line of business, per-client usage quotas and transparent cost tracking you can pass through.</p>
<h3>Client data governance</h3>
<p>Some clients will insist on using their own AI provider agreement. BYOK (bring your own key) lets a client&rsquo;s AI usage run on its own encrypted key.</p>
<h3>Multilingual and code-switched calls</h3>
<p>Indian campaigns run in Hindi, Tamil, Telugu, Kannada, Bengali and more, frequently mixed with English. The speech engine has to handle that; see our guide on <a href="/resources/hinglish-code-switching-speech-analytics/">Hinglish and code-switched speech analytics</a>.</p>
<h3>A real QA desk, not just scores</h3>
<p>Random sampling for human review, disputes and appeals to a QA manager, and calibration between reviewers and the AI keep the programme credible with agents and clients alike.</p>

<h2>A 30-day rollout plan</h2>
<ol style="margin:0 0 16px 20px;color:var(--w70);font-size:15px;line-height:1.7">
<li><b>Week 1:</b> pick one client campaign. Import its existing scorecard and connect recordings from the telephony you already run.</li>
<li><b>Week 2:</b> score 100% of that campaign&rsquo;s calls. Have QA analysts review a random sample and calibrate against the AI.</li>
<li><b>Week 3:</b> switch on rules &mdash; auto-approve strong calls, flag borderline ones, escalate compliance failures &mdash; and start coaching from AI-generated plans.</li>
<li><b>Week 4:</b> share a client-ready report showing full coverage and trends, then plan the next campaign.</li>
</ol>

<h2>Prefer not to run it yourself?</h2>
<p>PolyglotCX also offers <a href="/services/managed-services/">managed QA</a>: our specialists run the analysis, calibration and reporting on your calls, so you can show results to clients before committing to a rollout. See <a href="/solutions/bpo/">PolyglotCX for BPOs</a>.</p>
`,
    faq: [
      ['How much of a BPO&rsquo;s calls can AI QA cover?', 'All of them. PolyglotCX evaluates 100% of calls, chats and emails against the client&rsquo;s weighted scorecard, compared with the 1&ndash;3% typically covered by manual sampling.'],
      ['Can one deployment serve multiple BPO clients?', 'Yes. PolyglotCX is multi-tenant: each client gets isolated data, its own scorecards, quotas and billing, with cross-client access blocked at the API layer.'],
      ['Do we have to replace our telephony?', 'No. PolyglotCX connects to the telephony and CCaaS you already run, including Amazon Connect, Genesys Cloud CX, Twilio and SIP recording sources.'],
      ['Can we start with a pilot?', 'Yes. A managed QA pilot runs the analysis on your own call recordings so you see scores, compliance flags and coaching insights before you commit.'],
    ],
  },

  /* ───────────── 3 · Amazon Connect ───────────── */
  {
    slug: 'amazon-connect-automated-qa',
    kicker: 'Guide',
    title: 'Amazon Connect QA: Score 100% of Calls | PolyglotCX',
    description: 'How to add automated, evidence-backed quality management to Amazon Connect using CTR events and S3 call recordings, in any language.',
    h1: 'Amazon Connect QA: <span class="gr">automated scoring for every call</span>',
    lead: 'Amazon Connect already records your calls and writes a Contact Trace Record for each one. Here is how to turn those into automated, evidence-backed QA for 100% of calls.',
    card: 'Using CTR events and S3 recordings to score 100% of Amazon Connect calls automatically.',
    body: `
<h2>What Amazon Connect gives you</h2>
<p>For every contact, Amazon Connect produces a <b>Contact Trace Record (CTR)</b> with the agent, queue and disposition, and &mdash; when recording is enabled &mdash; stores the call audio in your <b>S3 bucket</b>. Those two artefacts are everything an automated QA pipeline needs.</p>

<h2>How the PolyglotCX integration works</h2>
<ul>
<li><b>CTR events:</b> Connect posts CTR events to PolyglotCX as calls complete, carrying agent, queue and disposition metadata.</li>
<li><b>S3 recording pickup:</b> PolyglotCX reads the recording from your Connect S3 bucket automatically and validates the file before processing.</li>
<li><b>Secure ingestion:</b> a per-tenant API key protects the endpoint, and content-hash de-duplication makes retries safe.</li>
</ul>
<p>From there each call enters the same <a href="/products/ai-quality-management/">AI Quality Management</a> pipeline as any other source.</p>

<h2>What you get for each call</h2>
<ol style="margin:0 0 16px 20px;color:var(--w70);font-size:15px;line-height:1.7">
<li>A transcript with automatic language detection (40+ languages, code-switching included) and word-level timestamps.</li>
<li>PII redaction &mdash; cards, IDs, phones, emails, birthdates &mdash; before any AI model sees the text.</li>
<li>Role-specific outputs: structured CRM fields, a customer recap, supervisor coaching cues and a severity-ranked compliance audit.</li>
<li>A weighted scorecard evaluation with a justification and transcript quote for every criterion.</li>
<li>A coaching plan and, optionally, a CRM-ready ticket.</li>
<li>Rules that auto-approve, flag or escalate the evaluation, and results streamed onward for BI and alerting.</li>
</ol>
<p>Calls handled by an Amazon Lex bot or IVR rather than a person can be scored on a scorecard built for bots, with containment and hand-off analysis.</p>

<h2>Setup checklist</h2>
<ul>
<li>Enable call recording on the relevant Connect queues and confirm recordings land in S3.</li>
<li>Configure CTR event delivery to the PolyglotCX ingestion endpoint with your tenant API key.</li>
<li>Grant read access to the recording bucket.</li>
<li>Import your scorecard and map Connect queues to lines of business.</li>
<li>Run a calibration week: QA analysts review a random sample alongside the AI.</li>
</ul>
<p>Most teams connect a source in under a day. See the <a href="/integrations/amazon-connect/">Amazon Connect integration page</a> for details.</p>

<h2>Amazon Connect&rsquo;s own analytics vs PolyglotCX</h2>
<p>Amazon Connect includes native analytics features. PolyglotCX is designed to sit alongside them when you need things like evidence quotes behind every score, a full QA desk with disputes and calibration, multi-client isolation for BPOs, a choice of speech engines for Indian languages, or the same QA programme across Connect and other telephony sources. Evaluate both against your own calls.</p>
`,
    faq: [
      ['Does PolyglotCX work with Amazon Connect?', 'Yes. Amazon Connect posts Contact Trace Record events to PolyglotCX and PolyglotCX picks up the call recording from your S3 bucket, then scores the call automatically.'],
      ['Do I need to change my Amazon Connect contact flows?', 'No changes to how calls are handled are required. You enable recording, deliver CTR events to the ingestion endpoint and grant read access to the recording bucket.'],
      ['Can it score Amazon Lex bot and IVR calls?', 'Yes. Calls no person took can be matched to the right bot and scored on a bot-specific scorecard, with containment and hand-off analysis.'],
      ['How long does setup take?', 'Most teams connect a source in under a day, then spend a week calibrating scores with their QA team.'],
    ],
  },

  /* ───────────── 4 · Buyer's guide ───────────── */
  {
    slug: 'ai-contact-center-qa-buyers-guide',
    kicker: 'Guide',
    title: 'AI Contact Center QA: A Buyer’s Guide (2026) | PolyglotCX',
    description: 'What to evaluate in automated call QA software, and the questions that expose weak vendors: coverage, evidence, languages, privacy, workflow and cost.',
    h1: 'AI contact center QA: <span class="gr">a buyer&rsquo;s guide</span>',
    lead: 'Every QA vendor now says &ldquo;AI&rdquo; and &ldquo;100% coverage&rdquo;. These are the questions that separate a tool you can trust from a demo that looks good.',
    card: 'What to evaluate in automated call QA, and the questions that expose weak vendors.',
    body: `
<h2>1. Can you see why the AI gave each score?</h2>
<p>A number without a reason will not survive an agent dispute or a client review. Ask for a <b>justification and a direct transcript quote for every criterion</b>, and ask whether those quotes are checked against the transcript or simply generated. Unverified evidence should go to human review automatically.</p>

<h2>2. Does it really cover 100% &mdash; at what cost per call?</h2>
<p>Coverage claims are easy; economics are not. Ask how many model calls each evaluation takes, how usage is metered, and whether you can see consumption before you hit a limit. Ask whether you can bring your own AI key.</p>

<h2>3. How does it handle your languages?</h2>
<p>Test with your hardest calls, not the vendor&rsquo;s. If your customers mix languages, insist on a code-switched test set. Ask whether you can choose the speech engine per organisation and add custom vocabulary for product names. See <a href="/resources/hinglish-code-switching-speech-analytics/">QA for code-switched calls</a>.</p>

<h2>4. Where does personal data go?</h2>
<p>Ask exactly when PII is redacted. The safe answer is <b>before any language model sees the transcript</b>, with an audit trail. Ask about recording consent, encryption of keys at rest, role-based access and how long audit logs are kept.</p>

<h2>5. Is it a QA workflow or just a scoring engine?</h2>
<p>Real QA programmes need random sampling for human review, disputes and appeals, reviewer&ndash;AI calibration, scorecard versioning and rules that auto-approve, flag or escalate. Without these, the AI&rsquo;s output ends up in a spreadsheet.</p>

<h2>6. Does it close the coaching loop?</h2>
<p>Scores should turn into coaching plans, sessions and tracked action items, and the system should flag agents who need attention.</p>

<h2>7. Does it work with your telephony &mdash; and your bots?</h2>
<p>Ask which sources are supported today (for example Amazon Connect, Genesys Cloud CX, Twilio, SIP recordings) and whether bot and IVR calls can be scored on their own scorecards.</p>

<h2>8. Can you trust the vendor&rsquo;s claims?</h2>
<p>Check what is generally available versus roadmap. Ask for a pilot on your own recordings and compare AI scores with your QA team&rsquo;s on the same calls.</p>

<h2>A simple scorecard for vendors</h2>
<ul>
<li>Evidence per criterion, verified against the transcript</li>
<li>Transparent cost per call and BYOK option</li>
<li>Your languages, including code-switching, tested on your calls</li>
<li>Pre-LLM PII redaction with audit trail</li>
<li>Full QA desk: sampling, disputes, calibration, rules</li>
<li>Coaching workflow</li>
<li>Your telephony and bots supported today</li>
<li>Pilot on your own data</li>
</ul>
<p>PolyglotCX was built around these questions. <a href="/products/ai-quality-management/">See how AI Quality Management answers them</a>, or <a href="/contact/">run a pilot on your own calls</a>.</p>
`,
    faq: [
      ['What is AI contact center QA?', 'Software that transcribes and evaluates customer conversations automatically against a quality scorecard, so every call can be scored instead of a small manual sample.'],
      ['What should I look for in AI QA software?', 'Evidence behind every score, transparent cost per call, support for your languages, PII redaction before any AI model, a full QA workflow, coaching, and support for your telephony and bots.'],
      ['How do I test an AI QA vendor?', 'Run a pilot on your own recordings, including your hardest calls, and compare the AI scores with your QA team&rsquo;s scores on the same calls.'],
    ],
  },
];

const ENT = { '&rsquo;': '’', '&lsquo;': '‘', '&ldquo;': '“', '&rdquo;': '”', '&mdash;': '—', '&ndash;': '–', '&amp;': '&' };
export const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, (m) => ENT[m] ?? m);

export function articlePage(a) {
  const f = faq(a.faq);
  const path = `/resources/${a.slug}/`;
  const headline = plain(a.h1);
  return {
    path,
    title: a.title,
    description: a.description,
    ogType: 'article',
    breadcrumbs: [{ name: 'Home', href: '/' }, { name: 'Resources', href: '/resources/' }, { name: headline }],
    jsonLd: [
      articleJsonLd({ headline, description: a.description, url: path, datePublished: a.date || PUBLISHED }),
      f.jsonLd,
    ],
    body: `
${phero({ eyebrow: `${a.kicker} &middot; Published ${a.date || PUBLISHED}`, h1: a.h1, lead: a.lead })}
<section class="wrap"><article class="prose">
${a.body}
<h2>Frequently asked questions</h2>
${f.html}
</article></section>
${ctaBand({ h2: 'See it on your own calls', p: 'Book a working session and we&rsquo;ll run your recordings through automated QA and coaching, live.' })}
`,
  };
}

export const ARTICLE_PAGES = ARTICLES.map(articlePage);
