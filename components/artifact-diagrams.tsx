export function ScreenWiseDiagram() {
  return <figure className="artifact-diagram">
    <svg viewBox="0 0 320 196" role="img" aria-label="One request branches by audience. Quest Master gives kids age-appropriate offline ideas based on time and energy. Family Coach gives parents supportive prompts and tips for screen-time boundaries.">
      <title>ScreenWise request workflow</title>
      <rect x="77" y="2" width="166" height="34" rx="8" />
      <text x="160" y="24">One user request</text>
      <path className="diagram-connector" d="M160 36v14H78v17m-5-5 5 5 5-5M160 50h82v17m-5-5 5 5 5-5" />
      <g className="diagram-violet">
        <rect x="2" y="68" width="152" height="126" rx="10" />
        <text x="78" y="92">Quest Master<tspan x="78" dy="21">(Kids)</tspan></text>
        <text className="diagram-secondary" x="78" y="139">Offline activities<tspan x="78" dy="19">for their age, time</tspan><tspan x="78" dy="19">and energy</tspan></text>
      </g>
      <g className="diagram-cyan">
        <rect x="166" y="68" width="152" height="126" rx="10" />
        <text x="242" y="92">Family Coach<tspan x="242" dy="21">(Parents)</tspan></text>
        <text className="diagram-secondary" x="242" y="139">Supportive prompts<tspan x="242" dy="19">and tips for screen-</tspan><tspan x="242" dy="19">time boundaries</tspan></text>
      </g>
    </svg>
    <figcaption>Kids get offline ideas. Parents get help talking about screen time.</figcaption>
  </figure>;
}

export function SpiralsPreview() {
  return <figure className="artifact-diagram spirals-preview">
    <dl aria-label="Two-spirals accuracy comparison">
      <div className="diagram-violet">
        <dt>1-unit baseline</dt><dd>68.8%</dd>
      </div>
      <div className="diagram-cyan">
        <dt>2-32-32-1 multilayer network</dt><dd>99.8%</dd>
      </div>
    </dl>
    <figcaption>On the two-spirals test, the simpler model scored 68.8% accuracy and the multilayer network scored 99.8%.</figcaption>
  </figure>;
}

export function ConceptsDiagram() {
  return <figure className="artifact-diagram">
    <svg viewBox="0 0 320 160" role="img" aria-label="The slide deck follows four steps: data, model training, evaluation metrics, and human adoption.">
      <title>From data to human adoption</title>
      <g className="diagram-violet">
        <rect x="2" y="2" width="140" height="66" rx="10" />
        <rect x="178" y="2" width="140" height="66" rx="10" />
        <text x="72" y="41">Data</text>
        <text x="248" y="30">Model<tspan x="248" dy="20">training</tspan></text>
      </g>
      <g className="diagram-cyan">
        <rect x="178" y="92" width="140" height="66" rx="10" />
        <rect x="2" y="92" width="140" height="66" rx="10" />
        <text x="248" y="120">Evaluation<tspan x="248" dy="20">metrics</tspan></text>
        <text x="72" y="120">Human<tspan x="72" dy="20">adoption</tspan></text>
      </g>
      <path className="diagram-connector" d="M148 35h24m-5-5 5 5-5 5M248 72v16m-5-5 5 5 5-5M172 125h-24m5-5-5 5 5 5" />
    </svg>
    <figcaption>The deck follows how teams train, evaluate, and put AI to use.</figcaption>
  </figure>;
}

export function SplitDiagram() {
  return <figure className="artifact-diagram">
    <svg viewBox="0 0 320 166" role="img" aria-label="Row split: patient A appears in both training and testing, which can inflate accuracy. Cluster split: all records for patient A stay in training and all records for patient B are held out for testing on a new group.">
      <title>Row split and cluster split compared</title>
      <g className="diagram-risk">
        <rect x="2" y="2" width="152" height="162" rx="10" />
        <text x="78" y="27">Row Split<tspan x="78" dy="19" className="diagram-secondary">Leakage risk</tspan></text>
        <text className="diagram-secondary" x="42" y="83">Train</text>
        <text className="diagram-secondary" x="114" y="83">Test</text>
        <rect x="22" y="94" width="40" height="35" rx="7" />
        <rect x="94" y="94" width="40" height="35" rx="7" />
        <text x="42" y="117">A</text>
        <text x="114" y="117">A</text>
        <text className="diagram-secondary" x="78" y="151">Same patient</text>
      </g>
      <g className="diagram-valid">
        <rect x="166" y="2" width="152" height="162" rx="10" />
        <text x="242" y="27">Cluster Split<tspan x="242" dy="19" className="diagram-secondary">Realistic validation</tspan></text>
        <text className="diagram-secondary" x="206" y="83">Train</text>
        <text className="diagram-secondary" x="278" y="83">Test</text>
        <rect x="186" y="94" width="40" height="35" rx="7" />
        <rect x="258" y="94" width="40" height="35" rx="7" />
        <text x="206" y="117">A</text>
        <text x="278" y="117">B</text>
        <text className="diagram-secondary" x="242" y="151">Separate patients</text>
      </g>
    </svg>
    <figcaption>Testing on a patient the model has seen can make accuracy look higher.</figcaption>
  </figure>;
}
