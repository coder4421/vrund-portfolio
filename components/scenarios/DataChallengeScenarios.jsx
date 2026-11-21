'use client';

import React, { useState, useEffect } from 'react';
import './DataChallengeScenarios.css';

const ARTIFACTS = '/vrund-portfolio/artifact.html';

const REVIEWS = [
  { t: '\u201cLoved it!! \u2605\u2605\u2605\u2605\u2605\u201d', c: 'A' },
  { t: '\u201cLoved it!! \u2605\u2605\u2605\u2605\u2605\u201d (repost)', c: 'A' },
  { t: '\u201cBattery died in a day\u201d', c: 'B' },
  { t: '\u201cbattery died in a day\u2026\u201d', c: 'B' },
  { t: '\u201c\ud83d\ude0d\ud83d\ude0d\ud83d\ude0d\u201d', c: 'C' },
  { t: '\u201cGreat value for money\u201d', c: 'D' },
  { t: '\u201cTerrible. Never again.\u201d', c: 'E' },
  { t: '\u201cTr\u00e8s d\u00e9\u00e7u, vraiment\u201d', c: 'F' },
];

// cls: 'leak' / 'safe' for duplicate-cluster reviews; singletons get the
// default 'single dup' (dashed border, not a duplicate) — matches the
// static page's data-challenge-scenarios.js exactly.
function chip({ r, cls }) {
  return (
    <span key={r.t + r.c} className={'chip ' + (cls || 'single dup')}>
      {r.t} · cluster {r.c}
    </span>
  );
}

const ROW_TRAIN = [
  { r: REVIEWS[0], cls: 'leak' },
  { r: REVIEWS[2], cls: 'leak' },
  { r: REVIEWS[4] },
  { r: REVIEWS[5] },
  { r: REVIEWS[7] },
];
const ROW_TEST = [
  { r: REVIEWS[1], cls: 'leak' },
  { r: REVIEWS[3], cls: 'leak' },
  { r: REVIEWS[6] },
];
const CLUSTER_TRAIN = [
  { r: REVIEWS[0], cls: 'safe' },
  { r: REVIEWS[1], cls: 'safe' },
  { r: REVIEWS[2], cls: 'safe' },
  { r: REVIEWS[3], cls: 'safe' },
  { r: REVIEWS[5] },
  { r: REVIEWS[7] },
];
const CLUSTER_TEST = [{ r: REVIEWS[4], cls: 'safe' }, { r: REVIEWS[6], cls: 'safe' }];

const SCROLL_TARGETS = ['s1', 's2', 's3', 'artifact-info', 'references'];

export default function DataChallengeScenarios({ embedded = false }) {
  const [split, setSplit] = useState('row');
  const [active, setActive] = useState('');
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('scenario-theme');
      if (saved === 'light' || saved === 'dark') setTheme(saved);
    } catch {
      // The toggle still works when storage is unavailable.
    }
  }, []);

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    try {
      window.localStorage.setItem('scenario-theme', nextTheme);
    } catch {
      // The toggle still works when storage is unavailable.
    }
  }

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    SCROLL_TARGETS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const navLink = (id, num, label) => (
    <a
      href={'#' + id}
      data-target={id}
      className={active === id ? 'active' : ''}
      aria-current={active === id ? 'location' : undefined}
    >
      <span>{num}</span> {label}
    </a>
  );

  const Content = embedded ? 'div' : 'main';
  const Headline = embedded ? 'h3' : 'h1';

  return (
    <div className="dcs" data-theme={theme}>
      <a className="skip-link" href="#scenario-content">Skip to scenarios</a>
      <div className="wrap">
        <div className="portbar">
          <a className="backlink" href={ARTIFACTS}>← All artifacts</a>
          <span className="who"><strong>Vrund Patel</strong> · ALML-500 — Fall 2026</span>
          <button
            className="backlink theme-toggle"
            type="button"
            aria-label="Switch theme"
            aria-pressed={theme === "light"}
            onClick={toggleTheme}
          >
            ☀
          </button>
        </div>

        <header className="hero-panel">
          <div className="hero-inner">
            <div className="eyebrow"><i /> Artifact 4 / Applied judgment</div>
            <Headline>Data doesn’t fail loudly. <span className="blue">It fails</span> <em>quietly.</em></Headline>
            <p className="lede">Three data challenges, worked end-to-end: a messy review dataset, a hiring model that learned the gate instead of the job, and two hospitals that need to collaborate without exposing patients. <strong>The work isn’t cleaning data — it’s deciding what a model is allowed to learn, and proving it.</strong> Written for recruiters, engineering managers, and technical professionals.</p>
            <p className="dateline">Portfolio updated November 19, 2026</p>
            <div className="tagrow" aria-label="Topics">
              <span>Data quality</span><span>Blind annotation</span><span>Bias &amp; shift</span><span>Federated learning</span><span>Differential privacy</span>
            </div>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#s1">Start with Scenario 01</a>
              <a className="btn btn-ghost" href={embedded ? '#artifact-4-information' : '#artifact-info'}>See artifact information</a>
            </div>
            <span className="proofpill">Artifact 4 of 4 · 3 scenarios · 9 references</span>
            <div className="throughline">
              <div className="num">The throughline</div>
              <div>
                <p className="big">“Trust has to be earned per group, per language, and per site — not on average.”</p>
                <p className="small">That instinct runs through all three scenarios: don’t let an average hide what happens to a specific language, subgroup, or hospital.</p>
              </div>
            </div>
          </div>
        </header>

        {!embedded && <div className="context" aria-label="Where this artifact sits in the portfolio">
          <div className="context-head">
            <h2>In the portfolio</h2>
            <a href={ARTIFACTS}>View all artifacts <span aria-hidden="true">↗</span></a>
          </div>
          <div className="ctx-grid">
            <a className="ctx-card" href={ARTIFACTS + '#artifact-1'}>
              <span className="n">Artifact 1</span>
              <h3>ScreenWise Family Companion</h3>
              <p>Two chatbot modes for children and parents, with a documented offline-game test.</p>
            </a>
            <a className="ctx-card" href={ARTIFACTS + '#artifact-2'}>
              <span className="n">Artifact 2</span>
              <h3>Machine Learning vs. Deep Learning</h3>
              <p>Compare the data, features, and model tradeoffs across two applications.</p>
            </a>
            <a className="ctx-card" href={ARTIFACTS + '#artifact-3'}>
              <span className="n">Artifact 3</span>
              <h3>Key Concepts in AI &amp; Machine Learning</h3>
              <p>Eleven slides on neural networks, AI ethics, communication, and leading change.</p>
            </a>
            <div className="ctx-card current" aria-current="page">
              <span className="n">Artifact 4</span>
              <h3>Data Challenge Scenarios</h3>
              <p>Data quality, bias &amp; responsible scaling, and privacy in collaborative learning.</p>
              <div className="here">You’re reading this one ↓</div>
            </div>
          </div>
        </div>}
      </div>

      <nav className="scenav" aria-label="Scenarios">
        <div className="wrap"><div className="scenav-inner" id="scenav">
          {navLink('s1', '01', 'Data Quality')}
          {navLink('s2', '02', 'Bias & Scaling')}
          {navLink('s3', '03', 'Privacy & Hospitals')}
          {navLink('artifact-info', '§', 'Artifact Info')}
          {navLink('references', '§', 'References')}
        </div></div>
      </nav>

      <Content className="wrap" id="scenario-content" tabIndex={-1}>

        {/* SCENARIO 1 */}
        <section id="s1" className="s1">
          <div className="sec-head">
            <div className="sec-num" aria-hidden="true">01</div>
            <div>
              <div className="tag">Scenario 01 — Data Quality &amp; Cleaning</div>
              <h2>Are the labels lying?</h2>
              <p>Sentiment labels derived from star ratings, near-duplicates everywhere, and “unusual” reviews that turn out to be real voices. Cleaning here defines whose language counts as valid.</p>
            </div>
          </div>

          <div className="prompt"><label>The setup</label><p>A review dataset needs checking before any training: similarities and near-duplicates, missing data, and label quality — especially labels that come partly from star ratings rather than from what the review actually says.</p></div>

          <div className="grid3">
            <article className="card"><span className="label">1 · Audit the labels</span><h3>Blind human annotation</h3><p>Test star labels against annotators who <strong>cannot see the stars</strong>. If they could, they’d just copy them — and you’d learn nothing about whether the labels are trustworthy.</p></article>
            <article className="card"><span className="label">2 · Stop the leakage</span><h3>Split by cluster, not by row</h3><ul><li>Detect near-dupes: MinHash / SimHash, TF-IDF cosine, embedding similarity <sup>[1][2]</sup></li><li>Cluster duplicates first, then split by cluster</li><li>Optionally group by reviewer / product / time</li><li>Report rows &amp; clusters removed</li></ul></article>
            <article className="card"><span className="label">3 · Don’t erase people</span><h3>Tag, don’t delete</h3><ul><li>Keep a raw view <em>and</em> a cleaned view</li><li>Preserve emoji as tokens / features</li><li>Detect language → multilingual annotation &amp; models</li><li>Flag spam separately from “unusual”</li><li>Stratify the audit: emoji-only, non-English, short, oddly formatted</li></ul></article>
          </div>

          <div className="demo" role="region" aria-label="Interactive: row split versus cluster split">
            <div className="demo-head">
              <div><h3>Try it: why the split matters</h3><p>Same reviews, two ways to split. Toggle to see what leaks into the test set.</p></div>
              <div className="toggle" role="group" aria-label="Split method">
                <button type="button" aria-pressed={split === 'row'} onClick={() => setSplit('row')}>Split by row</button>
                <button type="button" aria-pressed={split === 'cluster'} onClick={() => setSplit('cluster')}>Split by cluster ✓</button>
              </div>
            </div>
            <div className="splitviz">
              <div className="splitbox"><h4>Train</h4><div className="chips">{(split === 'row' ? ROW_TRAIN : CLUSTER_TRAIN).map(chip)}</div></div>
              <div className="splitbox"><h4>Test</h4><div className="chips">{(split === 'row' ? ROW_TEST : CLUSTER_TEST).map(chip)}</div></div>
            </div>
            <div className="demo-foot" role="status">
              {split === 'row' ? (
                <><strong>⚠ Leakage — the test set looks artificially easy.</strong> Clusters A and B appear on <em>both</em> sides (red). The model has effectively already seen the test reviews, so the score flatters it.</>
              ) : (
                <><strong>✓ Honest evaluation.</strong> Every cluster lives on one side only. Clusters A and B stay together in train; the test set holds genuinely unseen clusters — including the emoji-only review, kept and represented rather than deleted.</>
              )}
            </div>
          </div>

          <figure className="quote"><div className="quote-mark" aria-hidden="true">“</div><div><blockquote>If the conclusion changes a lot when you exclude those reviews, that’s a finding — not a cleaning detail.</blockquote><figcaption>Run the star-vs-human comparison with <em>and</em> without exclusions, and report inclusion / exclusion rates.<sup>[4]</sup> Sensitivity is evidence.</figcaption></div></figure>
        </section>

        {/* SCENARIO 2 */}
        <section id="s2" className="s2">
          <div className="sec-head">
            <div className="sec-num" aria-hidden="true">02</div>
            <div>
              <div className="tag">Scenario 02 — Bias, Distribution Shift &amp; Responsible Scaling</div>
              <h2>A model doesn’t get a passport.</h2>
              <p>TalentBridge trained a résumé screener on ten years of one company’s hiring decisions. It scores well on held-out history. Now: a new country, 10× the volume.</p>
            </div>
          </div>

          <div className="prompt"><label>The trap</label><p>“Hired in the past” sounds like a label for talent. It isn’t. The old held-out test can’t reveal the problem — it contains no new-country examples, and it shares the old feature semantics, base rates, and decisions.</p></div>

          <figure className="quote"><div className="quote-mark" aria-hidden="true">“</div><div><blockquote>“Hired in the past” measures past gatekeeping, not talent or future job performance.</blockquote><figcaption>A model trained to reproduce those decisions learns the gate, not the job.</figcaption></div></figure>

          <div className="grid3">
            <article className="card"><span className="label">Fix the target</span><h3>Validate what “good” means</h3><ul><li>Structured job-performance ratings</li><li>Productivity / quality metrics</li><li>Retention &amp; promotion outcomes</li><li>Supervisor &amp; peer assessments</li><li>Work samples / structured interviews validated against later performance</li></ul></article>
            <article className="card"><span className="label">Prove it locally</span><h3>Evidence before scale</h3><ul><li>Local validation on target-country applicants</li><li>Scores must predict <em>outcomes</em>, not old decisions</li><li>Subgroup &amp; proxy fairness checks <sup>[6]</sup></li><li>Calibration by local selection rates</li><li>Legal review for the new jurisdiction</li></ul></article>
            <article className="card"><span className="label">What breaks in a new country</span><h3>Shift the test can’t see</h3><ul><li>Different credentials, titles &amp; career paths</li><li>Different language &amp; résumé conventions</li><li>Different base rates &amp; labour markets</li><li>Features that meant one thing there mean another here</li></ul></article>
          </div>

          <h3 style={{ margin: '26px 0 4px', fontSize: 16 }}>The deployment gate — all four, before 10×</h3>
          <p style={{ margin: 0, color: 'var(--muted)', fontSize: 14.5, maxWidth: 680 }}>Scaling first would convert an unvalidated historical-decision model into a high-volume employment gatekeeper.</p>
          <div className="gates">
            <div className="gate"><b>1</b><div><h4>Shadow deployment only</h4><p>Model scores in parallel. It influences nothing while its predictions are compared against real, human-made decisions.</p></div></div>
            <div className="gate"><b>2</b><div><h4>Limited local pilot</h4><p>Small, bounded rollout in the new country — not a global launch dressed up as a test.</p></div></div>
            <div className="gate"><b>3</b><div><h4>Humans stay final</h4><p>Human decisions remain the decision of record until local validation and fairness testing pass.</p></div></div>
            <div className="gate"><b>4</b><div><h4>Safeguards in place</h4><p>Monitoring, appeal / override paths, and stopping rules agreed <em>before</em> volume increases.</p></div></div>
          </div>
        </section>

        {/* SCENARIO 3 */}
        <section id="s3" className="s3">
          <div className="sec-head">
            <div className="sec-num" aria-hidden="true">03</div>
            <div>
              <div className="tag">Scenario 03 — Data Sharing, Privacy, Security &amp; Governance</div>
              <h2>Collaborate without handing over the patients.</h2>
              <p>Riverbend Hospital and Lakeside Medical Center each have too little data alone. Their records are sensitive, their coding practices differ, and neither will pour raw records into the other’s systems.</p>
            </div>
          </div>

          <div className="prompt"><label>The proposal</label><p><strong>A federated learning consortium</strong> — common data model, local preprocessing, secure aggregation, and formal governance. Not a central data lake. Not a naive “just share the weights” arrangement. <sup>[5]</sup></p></div>

          <div className="fed" aria-label="Federated learning diagram">
            <p className="fed-hint" id="fed-hint">Scroll horizontally to read the full diagram.</p>
            <div className="fed-diagram" tabIndex={0} role="region" aria-label="Federated learning diagram" aria-describedby="fed-hint">
              <svg viewBox="0 0 900 300" role="img" aria-label="Diagram: Riverbend and Lakeside each train locally; only protected model updates go to secure aggregation; raw records stay local and the shared model returns to both hospitals.">
                <defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor" opacity=".6" /></marker></defs>
                <rect x="20" y="60" width="250" height="150" rx="16" fill="var(--c3-bg)" stroke="var(--c3-line)" />
                <text x="145" y="92" textAnchor="middle" fontFamily="Archivo,sans-serif" fontWeight="800" fontSize="16" fill="var(--ink)">Riverbend Hospital</text>
                <text x="145" y="116" textAnchor="middle" fontFamily="IBM Plex Mono,monospace" fontSize="11" fill="var(--muted)">LOCAL DATA · LOCAL TRAINING</text>
                <rect x="45" y="132" width="200" height="34" rx="8" fill="var(--surface)" stroke="var(--line)" />
                <text x="145" y="154" textAnchor="middle" fontSize="12.5" fill="var(--ink)">🔒 Raw records stay here</text>
                <text x="145" y="188" textAnchor="middle" fontSize="12" fill="var(--muted)">Own locked holdout for testing</text>
                <rect x="630" y="60" width="250" height="150" rx="16" fill="var(--c1-bg)" stroke="var(--c1-line)" />
                <text x="755" y="92" textAnchor="middle" fontFamily="Archivo,sans-serif" fontWeight="800" fontSize="16" fill="var(--ink)">Lakeside Medical Center</text>
                <text x="755" y="116" textAnchor="middle" fontFamily="IBM Plex Mono,monospace" fontSize="11" fill="var(--muted)">LOCAL DATA · LOCAL TRAINING</text>
                <rect x="655" y="132" width="200" height="34" rx="8" fill="var(--surface)" stroke="var(--line)" />
                <text x="755" y="154" textAnchor="middle" fontSize="12.5" fill="var(--ink)">🔒 Raw records stay here</text>
                <text x="755" y="188" textAnchor="middle" fontSize="12" fill="var(--muted)">Own locked holdout for testing</text>
                <rect x="345" y="78" width="210" height="114" rx="16" fill="var(--ink)" />
                <text x="450" y="110" textAnchor="middle" fontFamily="Archivo,sans-serif" fontWeight="800" fontSize="15" fill="var(--bg)">Secure Aggregation</text>
                <text x="450" y="132" textAnchor="middle" fontSize="12" fill="var(--bg)" opacity=".8">+ Differential Privacy [3]</text>
                <text x="450" y="152" textAnchor="middle" fontSize="12" fill="var(--bg)" opacity=".8">Common data model</text>
                <text x="450" y="172" textAnchor="middle" fontSize="12" fill="var(--bg)" opacity=".8">Formal governance</text>
                <g color="var(--ink)">
                  <path d="M270 120 L338 120" stroke="currentColor" strokeWidth="2" markerEnd="url(#arr)" opacity=".6" />
                  <path d="M562 120 L623 120" stroke="currentColor" strokeWidth="2" markerEnd="url(#arr)" opacity=".6" />
                  <path d="M338 160 L270 160" stroke="currentColor" strokeWidth="2" markerEnd="url(#arr)" opacity=".35" strokeDasharray="5 4" />
                  <path d="M623 160 L562 160" stroke="currentColor" strokeWidth="2" markerEnd="url(#arr)" opacity=".35" strokeDasharray="5 4" />
                </g>
                <text x="304" y="108" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono,monospace" fill="var(--muted)">Updates</text>
                <text x="592" y="108" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono,monospace" fill="var(--muted)">Updates</text>
                <text x="450" y="248" textAnchor="middle" fontSize="13" fontStyle="italic" fontFamily="Newsreader,serif" fill="var(--muted)">No central data lake. No raw-record transfer.</text>
                <text x="450" y="272" textAnchor="middle" fontSize="12" fill="var(--muted)">Shared global model returns to each site — then must prove itself at each site.</text>
              </svg>
            </div>
            <div className="fed-legend"><span>✓ Common data model</span><span>✓ Local preprocessing</span><span>✓ Secure aggregation</span><span>✓ Differential privacy</span><span>✓ Privacy-budget accounting</span><span>✕ Central data lake</span></div>
          </div>

          <div className="grid3">
            <article className="card"><span className="label">The honest catch</span><h3>Federated ≠ private by default</h3><p>Federated learning removes the raw-record transfer — but replaces it with a <strong>learned-channel leakage surface</strong>:</p><ul><li>Gradients can be inverted to reconstruct patient data <sup>[8]</sup></li><li>Membership can be inferred from updates or the final model <sup>[7]</sup></li><li>The final model can be probed for training-like inputs</li></ul></article>
            <article className="card"><span className="label">Load-bearing defenses</span><h3>Two, plus proof</h3><ul><li><strong>Secure aggregation</strong> — protects individual inputs during aggregation. The released aggregate can still reveal information about a site, especially with only two participants. Define who can see the output and what the privacy guarantee covers <sup>[9]</sup></li><li><strong>Differential privacy</strong> — formal bound on what any one record can reveal <sup>[3]</sup></li><li>Query restrictions on the released model</li><li>Empirical attack testing — try to break it</li><li>Honest privacy-budget accounting</li></ul></article>
            <article className="card"><span className="label">Trustworthy = per site</span><h3>Never just on average</h3><ul><li>Test on each hospital’s own locked holdout</li><li>Discrimination, calibration, decision curves &amp; subgroups per site, with CIs</li><li>Leave-one-site-out transportability checks</li><li>Validate the phenotype mapping locally</li><li>Compare against local-only models</li><li>Per-site shadow phase with stopping rules</li></ul></article>
          </div>

          <figure className="quote"><div className="quote-mark" aria-hidden="true">“</div><div><blockquote>The model is only trustworthy for the consortium if it is trustworthy at each hospital — not on average across them.</blockquote><figcaption>Different coding practices are not a footnote. They are the test.</figcaption></div></figure>
        </section>

        {/* SYNTHESIS */}
        <div className="synthesis">
          <div className="tag">Synthesis</div>
          <h2>These challenges don’t arrive one at a time.</h2>
          <p>Poor-quality or mislabeled data weakens what a model learns. Historical, unrepresentative data reproduces unfair patterns. A model that succeeds under one set of conditions can fail when the population changes. And privacy, security, and governance shape what data may be collected, shared, retained, and used in the first place. Good practitioners anticipate the tradeoffs, validate their assumptions, and monitor systems — instead of waiting for failures after deployment.</p>

        </div>

        <div className="next">
          <h3>Practical next step</h3>
          <p>Apply the Scenario 01 workflow to a real dataset I already work with — checking duplicates and label quality in the SMS Spam Collection before training the classifier — and record the inclusion and exclusion rates exactly as described above.</p>
        </div>

        {/* ARTIFACT INFO */}
        <section id="artifact-info">
          <div className="eyebrow" style={{ color: 'var(--muted)' }}><i style={{ background: 'var(--muted)' }} /> Artifact 4 / Applied judgment</div>
          <h2 style={{ fontSize: 'clamp(28px,4vw,44px)', letterSpacing: '-.03em', lineHeight: 1.02, margin: '10px 0 8px' }}>Data Challenge Scenarios</h2>
          <p style={{ margin: 0, color: 'var(--muted)', maxWidth: 680, fontSize: 16 }}>Data quality, bias &amp; responsible scaling, and privacy in collaborative learning — the judgment layer behind the portfolio’s models.</p>
          <p style={{ margin: '14px 0 0', fontSize: 13.5, color: 'var(--muted)' }}>Portfolio updated November 19, 2026</p>
          <div className="tagrow" style={{ marginTop: 12 }} aria-label="Methods">
            <span style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}>MinHash / SimHash</span><span style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}>Blind annotation</span><span style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}>Fairness testing</span><span style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}>Federated learning</span>
          </div>
          <p>Scenario 1 uses duplicate-cluster splits, tags unusual reviews, and checks how exclusions affect results.</p>
          <dl className="info-summary">
            <div><dt>Course</dt><dd>ALML-500</dd></div>
            <div><dt>Format</dt><dd>Three worked scenarios</dd></div>
            <div><dt>Practice</dt><dd><a href="#s1">Interactive split demo</a></dd></div>
            <div><dt>Research</dt><dd><a href="#references">Nine references</a></dd></div>
          </dl>
          {!embedded && <details className="info">
            <summary>Artifact information</summary>
            <dl>
              <div className="row"><dt>Title</dt><dd>Data Challenge Scenarios: Data Quality, Bias &amp; Responsible Scaling, and Privacy in Collaborative Learning</dd></div>
              <div className="row"><dt>Introduction</dt><dd>ALML-500 guided practice exercise</dd></div>
              <div className="row"><dt>Description</dt><dd>Sentiment-label quality, hiring model expansion, and federated hospital data</dd></div>
              <div className="row"><dt>Objective</dt><dd>Evaluate data quality, responsible scaling, and data-sharing risks</dd></div>
              <div className="row"><dt>Process</dt><dd>Initial proposals refined through follow-up questions</dd></div>
              <div className="row"><dt>Tools and Technologies Used</dt><dd><ul><li>MinHash / SimHash, TF-IDF cosine, embedding similarity</li><li>Blind human annotation &amp; stratified sampling</li><li>Federated learning, secure aggregation, differential privacy</li><li>Fairness &amp; calibration testing, leave-one-site-out validation</li></ul></dd></div>
              <div className="row"><dt>Value Proposition</dt><dd>Practical checks for model evaluation, deployment, and collaboration</dd></div>
              <div className="row"><dt>Unique Value</dt><dd>Cluster counts, sensitivity checks, per-site results, and privacy-budget accounting</dd></div>
              <div className="row"><dt>Relevance</dt><dd>FHIR data quality, cross-site healthcare validation, and text classification</dd></div>
              <div className="row"><dt>References</dt><dd><a href="#references">Nine research references</a></dd></div>
            </dl>
          </details>}
        </section>

        {/* REFERENCES */}
        <section id="references">
          <div className="tag" style={{ color: 'var(--muted)' }}>References</div>
          <h2 style={{ fontSize: 'clamp(26px,3.5vw,36px)', letterSpacing: '-.03em', margin: '8px 0 4px' }}>Sources behind the techniques</h2>
          <ol className="refs">
            <li><strong>[1] Broder, A. Z., Charikar, M. S., Frieze, A. M., &amp; Mitzenmacher, M. (1998).</strong> Min-wise independent permutations. <em>Proceedings of the 30th Annual ACM Symposium on Theory of Computing (STOC ’98)</em>, 327–336.</li>
            <li><strong>[2] Charikar, M. S. (2002).</strong> Similarity estimation techniques from rounding algorithms. <em>Proceedings of STOC ’02</em>, 380–388 — SimHash / locality-sensitive hashing.</li>
            <li><strong>[3] Dwork, C. (2006).</strong> Differential privacy. In <em>Automata, Languages and Programming (ICALP)</em>, LNCS 4052, 1–12 — the formal definition used for the privacy budget in Scenario 03.</li>
            <li><strong>[4] Gebru, T., et al. (2021).</strong> Datasheets for datasets. <em>Communications of the ACM, 64</em>(12), 86–92 — documenting provenance, inclusion, and exclusion for a dataset.</li>
            <li><strong>[5] McMahan, B., Moore, E., Ramage, D., Hampson, S., &amp; Arcas, B. A. y. (2017).</strong> Communication-efficient learning of deep networks from decentralized data. <em>Proceedings of AISTATS</em>, PMLR 54, 1273–1282 — federated averaging.</li>
            <li><strong>[6] Mitchell, M., et al. (2019).</strong> Model cards for model reporting. <em>Proceedings of FAT*</em>, 220–229 — reporting performance per group, not just overall.</li>
            <li><strong>[7] Shokri, R., Stronati, M., Song, C., &amp; Shmatikov, V. (2017).</strong> Membership inference attacks against machine learning models. <em>IEEE Symposium on Security and Privacy</em>, 3–18.</li>
            <li><strong>[8] Zhu, L., Liu, Z., &amp; Han, S. (2019).</strong> <a href="https://proceedings.neurips.cc/paper/2019/hash/60a6c4002cc7b29142def8871531281a-Abstract.html">Deep leakage from gradients.</a> <em>Advances in Neural Information Processing Systems, 32</em> — reconstructing training data from shared gradients.</li>
            <li><strong>[9] Bonawitz, K., et al. (2017).</strong> <a href="https://research.google/pubs/practical-secure-aggregation-for-privacy-preserving-machine-learning/">Practical secure aggregation for privacy-preserving machine learning.</a> <em>Proceedings of ACM CCS</em>, 1175–1191.</li>
          </ol>
        </section>

        <footer>
          <p><strong style={{ color: 'var(--ink)' }}>Vrund Patel</strong> — ALML-500, Fall 2026 · Artifact 4 of the professional portfolio · <a href={ARTIFACTS}>Back to all artifacts</a></p>
          <p>This page presents an AI-generated practice summary of a guided exercise. It documents the reasoning from that conversation.</p>
        </footer>
      </Content>
    </div>
  );
}
