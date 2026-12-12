import { ScenarioNav, SplitDemo } from './controls';
import { SplitDiagram } from '@/components/artifact-diagrams';
import './DataChallengeScenarios.css';

import { artifactUrl as ARTIFACTS, entries, ethicsUrl } from '@/lib/portfolio';

function Cite({ number, children }) {
  return <a href={'#scenario-ref-' + number}>{children}</a>;
}

/** @param {{ embedded?: boolean, artifactInformation?: import('react').ReactNode }} props */
export default function DataChallengeScenarios({ embedded = false, artifactInformation }) {
  const infoTarget = embedded ? 'artifact-4-information' : 'artifact-info';
  const Headline = embedded ? 'h3' : 'h1';
  const ReadingHeading = embedded ? 'h3' : 'h2';

  return (
    <div className="dcs">
      <a className="skip-link" href="#scenario-content">Skip to scenarios</a>
      <div className="wrap">
        <div className="portbar">
          <a className="backlink" href={ARTIFACTS}>← All artifacts</a>
          <span className="who"><strong>Vrund Patel</strong> · AIML-500 — Fall 2026</span>
        </div>

        <header className="hero-panel">
          <div className="hero-inner">
            <div className="eyebrow">Artifact 04 · AIML-500 · Applied judgment</div>
            <Headline>Data doesn’t fail loudly. <span className="blue">It fails quietly.</span></Headline>
            <p className="lede">Three scenarios show how to verify review labels, test a hiring model locally, and let hospitals collaborate without sharing raw records.</p>
            <p className="dateline">Portfolio updated November 19, 2026</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#s1">Start with Scenario 01</a>
              <a className="btn btn-ghost" href={'#' + infoTarget}>See artifact information</a>
            </div>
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
            <a href={ARTIFACTS}>View all artifacts <span aria-hidden="true">→</span></a>
          </div>
          <div className="ctx-grid">
            {entries.map(({ id, number, title, description }) => (
              <a className="ctx-card" key={id} href={id === 'artifact-5' ? ethicsUrl : ARTIFACTS + '#' + id}
                aria-current={id === 'artifact-4' ? 'page' : undefined}>
                <span className="n">Artifact {number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                {id === 'artifact-5' && <span className="featured-label">Featured</span>}
                {id === 'artifact-4' && <span className="here">Current project</span>}
              </a>
            ))}
          </div>
        </div>}
      </div>

      <ScenarioNav infoTarget={infoTarget} />

      <div className="wrap" id="scenario-content" tabIndex={-1}>
        <SplitDiagram />

        <section className="card artifact-reading-notes">
          <ReadingHeading>Evidence and limitations</ReadingHeading>
          <ul>
            <li><strong>Completed coursework.</strong> Three guided scenarios and a split demo illustrate evaluation decisions using example reviews. The hiring rollout and hospital collaboration are proposed designs.</li>
            <li><strong>Data failure modes.</strong> Star ratings can mislabel text, near-duplicates can leak across splits, and a hiring model can fail when local applicant data differs from the data it was trained on.</li>
            <li><strong>Proposed validation.</strong> Compare blind annotations with star labels, hold duplicate clusters together, and check local subgroup errors. Evaluate hospital models per site and document privacy guarantees for shared updates.</li>
          </ul>
        </section>
        <section className="card artifact-reading-notes">
          <ReadingHeading>Healthcare IT &amp; Backend Engineering Connection</ReadingHeading>
          <p>FHIR gives hospitals a common exchange format, but sites can still differ in coding, missing fields, and patient populations. A Spring Boot ingestion service could validate resource profiles and record mapping failures. The hospital scenario adds a second design decision: keeping raw records local reduces data movement, while secure aggregation and differential privacy address different risks in shared updates.</p>
        </section>

        {/* SCENARIO 1 */}
        <section id="s1" className="s1" aria-labelledby="scenario-1">
          <div className="sec-head">
            <div>
              <div className="tag">Scenario 01 — Data Quality &amp; Cleaning</div>
              <h2 id="scenario-1">Are the labels lying?</h2>
              <p>Sentiment labels derived from star ratings, near-duplicates everywhere, and “unusual” reviews that turn out to be real voices. Cleaning here defines whose language counts as valid.</p>
            </div>
          </div>

          <div className="prompt"><strong>The setup</strong><p>A review dataset needs checking before any training: similarities and near-duplicates, missing data, and label quality — especially labels that come partly from star ratings rather than from what the review actually says.</p></div>
          <dl className="decision">
            <div><dt>Diagnosis</dt><dd>Repeated reviews can leak across the train and test sets.</dd></div>
            <div><dt>Response</dt><dd>Group related reviews before splitting.</dd></div>
            <div><dt>Expected outcome</dt><dd>No duplicate cluster should appear in both sets.</dd></div>
          </dl>

          <div className="grid3">
            <article className="card"><span className="label">1 · Audit the labels</span><h3>Blind human annotation</h3><p>Test star labels against annotators who <strong>cannot see the stars</strong>. If they could, they’d just copy them — and you’d learn nothing about whether the labels are trustworthy.</p></article>
            <article className="card"><span className="label">2 · Stop the leakage</span><h3>Split by cluster, not by row</h3><ul><li>Detect near-dupes: MinHash / SimHash, TF-IDF cosine, embedding similarity (<Cite number={1}>Broder et al., 1998</Cite>{"; "}<Cite number={2}>Charikar, 2002</Cite>)</li><li>Cluster duplicates first, then split by cluster</li><li>Optionally group by reviewer / product / time</li><li>Report rows &amp; clusters removed</li></ul></article>
            <article className="card"><span className="label">3 · Don’t erase people</span><h3>Tag, don’t delete</h3><ul><li>Keep a raw view <em>and</em> a cleaned view</li><li>Preserve emoji as tokens / features</li><li>Detect language → multilingual annotation &amp; models</li><li>Flag spam separately from “unusual”</li><li>Stratify the audit: emoji-only, non-English, short, oddly formatted</li></ul></article>
          </div>

          <SplitDemo />

          <figure className="quote"><div className="quote-mark" aria-hidden="true">“</div><div><blockquote>If the conclusion changes a lot when you exclude those reviews, that’s a finding — not a cleaning detail.</blockquote><figcaption>Run the star-vs-human comparison with <em>and</em> without exclusions, and report inclusion / exclusion rates (<Cite number={4}>Gebru et al., 2021</Cite>). Sensitivity is evidence.</figcaption></div></figure>
        </section>

        {/* SCENARIO 2 */}
        <section id="s2" className="s2" aria-labelledby="scenario-2">
          <div className="sec-head">
            <div>
              <div className="tag">Scenario 02 — Bias, Distribution Shift &amp; Responsible Scaling</div>
              <h2 id="scenario-2">A model doesn’t get a passport.</h2>
              <p>TalentBridge trained a résumé screener on ten years of one company’s hiring decisions. It scores well on held-out history. Now: a new country, 10× the volume.</p>
            </div>
          </div>

          <div className="prompt"><strong>The trap</strong><p>“Hired in the past” sounds like a label for talent. It isn’t. The old held-out test can’t reveal the problem — it contains no new-country examples, and it shares the old feature semantics, base rates, and decisions.</p></div>
          <dl className="decision">
            <div><dt>Diagnosis</dt><dd>Historical hiring choices can encode bias that differs by location.</dd></div>
            <div><dt>Response</dt><dd>Run a local pilot with human review.</dd></div>
            <div><dt>Expected outcome</dt><dd>Expand only if local error rates and appeals meet the agreed safeguards.</dd></div>
          </dl>

          <figure className="quote"><div className="quote-mark" aria-hidden="true">“</div><div><blockquote>“Hired in the past” measures past gatekeeping, not talent or future job performance.</blockquote><figcaption>A model trained to reproduce those decisions learns the gate, not the job.</figcaption></div></figure>

          <div className="grid3">
            <article className="card"><span className="label">Fix the target</span><h3>Validate what “good” means</h3><ul><li>Structured job-performance ratings</li><li>Productivity / quality metrics</li><li>Retention &amp; promotion outcomes</li><li>Supervisor &amp; peer assessments</li><li>Work samples / structured interviews validated against later performance</li></ul></article>
            <article className="card"><span className="label">Prove it locally</span><h3>Evidence before scale</h3><ul><li>Local validation on target-country applicants</li><li>Scores must predict <em>outcomes</em>, not old decisions</li><li>Subgroup &amp; proxy fairness checks (<Cite number={6}>Mitchell et al., 2019</Cite>)</li><li>Calibration by local selection rates</li><li>Legal review for the new jurisdiction</li></ul></article>
            <article className="card"><span className="label">What breaks in a new country</span><h3>Shift the test can’t see</h3><ul><li>Different credentials, titles &amp; career paths</li><li>Different language &amp; résumé conventions</li><li>Different base rates &amp; labour markets</li><li>Features that meant one thing there mean another here</li></ul></article>
          </div>

          <h3 style={{ margin: '26px 0 4px', fontSize: 16 }}>The deployment gate — all four, before 10×</h3>
          <p style={{ margin: 0, color: 'var(--muted)', fontSize: 14.5 }}>Scaling first would convert an unvalidated historical-decision model into a high-volume employment gatekeeper.</p>
          <div className="gates">
            <div className="gate"><b>1</b><div><h4>Shadow deployment only</h4><p>Model scores in parallel. It influences nothing while its predictions are compared against real, human-made decisions.</p></div></div>
            <div className="gate"><b>2</b><div><h4>Limited local pilot</h4><p>Small, bounded rollout in the new country — not a global launch dressed up as a test.</p></div></div>
            <div className="gate"><b>3</b><div><h4>Humans stay final</h4><p>Human decisions remain the decision of record until local validation and fairness testing pass.</p></div></div>
            <div className="gate"><b>4</b><div><h4>Safeguards in place</h4><p>Monitoring, appeal / override paths, and stopping rules agreed <em>before</em> volume increases.</p></div></div>
          </div>
        </section>

        {/* SCENARIO 3 */}
        <section id="s3" className="s3" aria-labelledby="scenario-3">
          <div className="sec-head">
            <div>
              <div className="tag">Scenario 03 — Data Sharing, Privacy, Security &amp; Governance</div>
              <h2 id="scenario-3">Collaborate without handing over the patients.</h2>
              <p>Riverbend Hospital and Lakeside Medical Center each have too little data alone. Their records are sensitive, their coding practices differ, and neither will pour raw records into the other’s systems.</p>
            </div>
          </div>

          <div className="prompt"><strong>The proposal</strong><p><strong>A federated learning consortium</strong> — common data model, local preprocessing, secure aggregation, and formal governance. Not a central data lake. Not a naive “just share the weights” arrangement (<Cite number={5}>McMahan et al., 2017</Cite>).</p></div>
          <dl className="decision">
            <div><dt>Diagnosis</dt><dd>Sharing model updates can still reveal sensitive information.</dd></div>
            <div><dt>Response</dt><dd>Limit what each site sends and audit the combined updates.</dd></div>
            <div><dt>Expected outcome</dt><dd>Check privacy protections and clinical performance at every hospital before use.</dd></div>
          </dl>

          <figure className="fed">
            <p className="fed-hint" id="fed-hint">Scroll horizontally to read the full diagram.</p>
            <div className="fed-diagram" tabIndex={0} role="region" aria-label="Federated learning diagram" aria-describedby="fed-hint">
              <svg viewBox="0 0 900 300" role="img" aria-label="Diagram: Riverbend and Lakeside each train locally; only protected model updates go to secure aggregation; raw records stay local and the shared model returns to both hospitals.">
                <defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor" opacity=".6" /></marker></defs>
                <rect x="20" y="60" width="250" height="150" rx="16" fill="var(--c3-bg)" stroke="var(--c3-line)" />
                <text x="145" y="92" textAnchor="middle" fontWeight="700" fontSize="16" fill="var(--ink)">Riverbend Hospital</text>
                <text x="145" y="116" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fill="var(--muted)">LOCAL DATA · LOCAL TRAINING</text>
                <rect x="45" y="132" width="200" height="34" rx="8" fill="var(--surface)" stroke="var(--line)" />
                <text x="145" y="154" textAnchor="middle" fontSize="12.5" fill="var(--ink)">🔒 Raw records stay here</text>
                <text x="145" y="188" textAnchor="middle" fontSize="12" fill="var(--muted)">Own locked holdout for testing</text>
                <rect x="630" y="60" width="250" height="150" rx="16" fill="var(--c1-bg)" stroke="var(--c1-line)" />
                <text x="755" y="92" textAnchor="middle" fontWeight="700" fontSize="16" fill="var(--ink)">Lakeside Medical Center</text>
                <text x="755" y="116" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fill="var(--muted)">LOCAL DATA · LOCAL TRAINING</text>
                <rect x="655" y="132" width="200" height="34" rx="8" fill="var(--surface)" stroke="var(--line)" />
                <text x="755" y="154" textAnchor="middle" fontSize="12.5" fill="var(--ink)">🔒 Raw records stay here</text>
                <text x="755" y="188" textAnchor="middle" fontSize="12" fill="var(--muted)">Own locked holdout for testing</text>
                <rect x="345" y="78" width="210" height="114" rx="16" fill="var(--ink)" />
                <text x="450" y="110" textAnchor="middle" fontWeight="700" fontSize="15" fill="var(--bg)">Secure Aggregation</text>
                <text x="450" y="132" textAnchor="middle" fontSize="12" fill="var(--bg)" opacity=".8">+ Differential Privacy [3]</text>
                <text x="450" y="152" textAnchor="middle" fontSize="12" fill="var(--bg)" opacity=".8">Common data model</text>
                <text x="450" y="172" textAnchor="middle" fontSize="12" fill="var(--bg)" opacity=".8">Formal governance</text>
                <g color="var(--ink)">
                  <path d="M270 120 L338 120" stroke="currentColor" strokeWidth="2" markerEnd="url(#arr)" opacity=".6" />
                  <path d="M562 120 L623 120" stroke="currentColor" strokeWidth="2" markerEnd="url(#arr)" opacity=".6" />
                  <path d="M338 160 L270 160" stroke="currentColor" strokeWidth="2" markerEnd="url(#arr)" opacity=".35" strokeDasharray="5 4" />
                  <path d="M623 160 L562 160" stroke="currentColor" strokeWidth="2" markerEnd="url(#arr)" opacity=".35" strokeDasharray="5 4" />
                </g>
                <text x="304" y="108" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--muted)">Updates</text>
                <text x="592" y="108" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--muted)">Updates</text>
                <text x="450" y="248" textAnchor="middle" fontSize="13" fontStyle="italic" fill="var(--muted)">No central data lake. No raw-record transfer.</text>
                <text x="450" y="272" textAnchor="middle" fontSize="12" fill="var(--muted)">Shared global model returns to each site — then must prove itself at each site.</text>
              </svg>
            </div>
            <div className="fed-legend"><span>✓ Common data model</span><span>✓ Local preprocessing</span><span>✓ Secure aggregation</span><span>✓ Differential privacy</span><span>✓ Privacy-budget accounting</span><span>✕ Central data lake</span></div>
            <figcaption>Each hospital keeps patient records on site. Protected model updates are combined into a shared model that each hospital tests locally.</figcaption>
          </figure>

          <div className="grid3">
            <article className="card"><span className="label">The honest catch</span><h3>Federated ≠ private by default</h3><p>Federated learning removes the raw-record transfer — but replaces it with a <strong>learned-channel leakage surface</strong>:</p><ul><li>Gradients can be inverted to reconstruct patient data (<Cite number={8}>Zhu et al., 2019</Cite>)</li><li>Membership can be inferred from updates or the final model (<Cite number={7}>Shokri et al., 2017</Cite>)</li><li>The final model can be probed for training-like inputs</li></ul></article>
            <article className="card"><span className="label">Load-bearing defenses</span><h3>Two, plus proof</h3><ul><li><strong>Secure aggregation</strong> — protects individual inputs during aggregation. The released aggregate can still reveal information about a site, especially with only two participants. Define who can see the output and what the privacy guarantee covers (<Cite number={9}>Bonawitz et al., 2017</Cite>)</li><li><strong>Differential privacy</strong> — formal bound on what any one record can reveal (<Cite number={3}>Dwork, 2006</Cite>)</li><li>Query restrictions on the released model</li><li>Empirical attack testing — try to break it</li><li>Honest privacy-budget accounting</li></ul></article>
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
          <div className="eyebrow" style={{ color: 'var(--muted)' }}><i style={{ background: 'var(--muted)' }} /> Artifact 04 · AIML-500 · Applied judgment</div>
          <h2 style={{ fontSize: 'clamp(28px,4vw,44px)', letterSpacing: '-.03em', lineHeight: 1.02, margin: '10px 0 8px' }}>Data Challenge Scenarios</h2>
          <p style={{ margin: 0, color: 'var(--muted)', fontSize: 16 }}>Data quality, bias &amp; responsible scaling, and privacy in collaborative learning — the judgment layer behind the portfolio’s models.</p>
          <p style={{ margin: '14px 0 0', fontSize: 13.5, color: 'var(--muted)' }}>Portfolio updated November 19, 2026</p>
          <p>Scenario 1 uses duplicate-cluster splits, tags unusual reviews, and checks how exclusions affect results.</p>
          <dl className="info-summary">
            <div><dt>Course</dt><dd>AIML-500</dd></div>
            <div><dt>Format</dt><dd>Three worked scenarios</dd></div>
            <div><dt>Practice</dt><dd><a href="#s1">Interactive split demo</a></dd></div>
            <div><dt>Research</dt><dd><a href="#references">Nine references</a></dd></div>
          </dl>
          {artifactInformation}
        </section>

        {/* REFERENCES */}
        <section id="references">
          <h2 style={{ fontSize: 'clamp(26px,3.5vw,36px)', letterSpacing: '-.03em', margin: '8px 0 4px' }}>References (APA 7)</h2>
          <ul className="refs apa-references" role="list">
            <li id="scenario-ref-9">Bonawitz, K., Ivanov, V., Kreuter, B., Marcedone, A., McMahan, H. B., Patel, S., Ramage, D., Segal, A., &amp; Seth, K. (2017). Practical secure aggregation for privacy-preserving machine learning. In <em>Proceedings of the 2017 ACM SIGSAC Conference on Computer and Communications Security</em> (pp. 1175–1191). Association for Computing Machinery. <a href="https://doi.org/10.1145/3133956.3133982" target="_blank" rel="noopener noreferrer">https://doi.org/10.1145/3133956.3133982</a></li>
            <li id="scenario-ref-1">Broder, A. Z., Charikar, M. S., Frieze, A. M., &amp; Mitzenmacher, M. (1998). Min-wise independent permutations. In <em>Proceedings of the Thirtieth Annual ACM Symposium on Theory of Computing</em> (pp. 327–336). Association for Computing Machinery. <a href="https://doi.org/10.1145/276698.276781" target="_blank" rel="noopener noreferrer">https://doi.org/10.1145/276698.276781</a></li>
            <li id="scenario-ref-2">Charikar, M. S. (2002). Similarity estimation techniques from rounding algorithms. In <em>Proceedings of the Thirty-Fourth Annual ACM Symposium on Theory of Computing</em> (pp. 380–388). Association for Computing Machinery. <a href="https://doi.org/10.1145/509907.509965" target="_blank" rel="noopener noreferrer">https://doi.org/10.1145/509907.509965</a></li>
            <li id="scenario-ref-3">Dwork, C. (2006). Differential privacy. In M. Bugliesi, B. Preneel, V. Sassone, &amp; I. Wegener (Eds.), <em>Automata, languages and programming</em> (pp. 1–12). Springer. <a href="https://doi.org/10.1007/11787006_1" target="_blank" rel="noopener noreferrer">https://doi.org/10.1007/11787006_1</a></li>
            <li id="scenario-ref-4">Gebru, T., Morgenstern, J., Vecchione, B., Vaughan, J. W., Wallach, H., Daumé, H., III, &amp; Crawford, K. (2021). Datasheets for datasets. <em>Communications of the ACM, 64</em>(12), 86–92. <a href="https://doi.org/10.1145/3458723" target="_blank" rel="noopener noreferrer">https://doi.org/10.1145/3458723</a></li>
            <li id="scenario-ref-5">McMahan, B., Moore, E., Ramage, D., Hampson, S., &amp; Agüera y Arcas, B. (2017). Communication-efficient learning of deep networks from decentralized data. In A. Singh &amp; J. Zhu (Eds.), <em>Proceedings of the 20th International Conference on Artificial Intelligence and Statistics</em> (Vol. 54, pp. 1273–1282). PMLR. <a href="https://proceedings.mlr.press/v54/mcmahan17a.html" target="_blank" rel="noopener noreferrer">https://proceedings.mlr.press/v54/mcmahan17a.html</a></li>
            <li id="scenario-ref-6">Mitchell, M., Wu, S., Zaldivar, A., Barnes, P., Vasserman, L., Hutchinson, B., Spitzer, E., Raji, I. D., &amp; Gebru, T. (2019). Model cards for model reporting. In <em>Proceedings of the Conference on Fairness, Accountability, and Transparency</em> (pp. 220–229). Association for Computing Machinery. <a href="https://doi.org/10.1145/3287560.3287596" target="_blank" rel="noopener noreferrer">https://doi.org/10.1145/3287560.3287596</a></li>
            <li id="scenario-ref-7">Shokri, R., Stronati, M., Song, C., &amp; Shmatikov, V. (2017). Membership inference attacks against machine learning models. In <em>2017 IEEE Symposium on Security and Privacy (SP)</em> (pp. 3–18). IEEE. <a href="https://doi.org/10.1109/SP.2017.41" target="_blank" rel="noopener noreferrer">https://doi.org/10.1109/SP.2017.41</a></li>
            <li id="scenario-ref-8">Zhu, L., Liu, Z., &amp; Han, S. (2019). Deep leakage from gradients. <em>Advances in Neural Information Processing Systems, 32.</em> <a href="https://proceedings.neurips.cc/paper/2019/hash/60a6c4002cc7b29142def8871531281a-Abstract.html" target="_blank" rel="noopener noreferrer">https://proceedings.neurips.cc/paper/2019/hash/60a6c4002cc7b29142def8871531281a-Abstract.html</a></li>
          </ul>
        </section>

        <footer>
          <p><strong style={{ color: 'var(--ink)' }}>Vrund Patel</strong> — AIML-500, Fall 2026 · Artifact 4 of the professional portfolio · <a href={ARTIFACTS}>Back to all artifacts</a></p>
          <p>This page presents an AI-generated practice summary of a guided exercise. It documents the reasoning from that conversation.</p>
        </footer>
      </div>
    </div>
  );
}
