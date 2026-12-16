const spiral = Array.from({ length: 95 }, (_, index) => {
  const t = index / 94 * Math.PI * 3.2;
  const radius = t * 8.3;
  return [100 + radius * Math.cos(t), 100 + radius * Math.sin(t)].join(",");
}).join(" ");

export function NeuronAndSpirals() {
  return <section className="glass experiment" aria-labelledby="spirals-title">
    <p className="eyebrow">ARTIFACT 02 / TWO-SPIRALS BENCHMARK</p>
    <h3 id="spirals-title"><span className="font-mono metric">2–32–32–1</span> network reached <span className="font-mono metric">99.8%</span> test accuracy</h3>
    <p>The course deck reports that a single neuron reached <span className="font-mono metric">68.8%</span>. A straight decision boundary cannot separate the two intertwined classes.</p>
    <figure className="accuracy">
      <figcaption>Two-spirals accuracy · Course presentation, slide 2</figcaption>
      <dl>{[["Single neuron", 68.8], ["2–32–32–1 network", 99.8]].map(([model, score]) =>
        <div key={model}><dt>{model}</dt><dd>{score}%<span aria-hidden="true" style={{ width: score + "%" }} /></dd></div>
      )}</dl>
    </figure>
    <div className="experiment-grid">
      <figure>
        <div role="img" aria-label="Inputs are multiplied by weights, then summed with a bias. An activation function maps the sum to the output." className="neuron">
          <span>Inputs × weights</span><b aria-hidden="true">→</b><span>Sum + bias</span><b aria-hidden="true">→</b><span>Activation</span>
        </div>
        <figcaption>A neuron combines inputs into one score, then applies an activation function.</figcaption>
      </figure>
      <figure>
        <svg viewBox="0 0 200 200" role="img" aria-label="Illustration of two intertwined spiral classes">
          <polyline points={spiral} fill="none" stroke="var(--secondary-ink)" strokeWidth="4" />
          <polyline points={spiral} fill="none" stroke="var(--accent-link)" strokeWidth="4" transform="rotate(180 100 100)" />
        </svg>
        <figcaption>The two spirals interleave. A straight line can’t separate them.</figcaption>
      </figure>
    </div>
  </section>;
}
