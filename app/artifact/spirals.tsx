const spiral = Array.from({ length: 95 }, (_, index) => {
  const t = index / 94 * Math.PI * 3.2;
  const radius = t * 8.3;
  return [100 + radius * Math.cos(t), 100 + radius * Math.sin(t)].join(",");
}).join(" ");

export function NeuronAndSpirals() {
  return <section className="glass experiment" aria-labelledby="spirals-title">
    <p className="eyebrow">ARTIFACT 02 / TWO-SPIRALS ABLATION</p>
    <h3 id="spirals-title"><span className="font-mono metric">8+8</span> hidden units reach <span className="font-mono metric">99.8%</span> test accuracy</h3>
    <p>A single neuron reached <span className="font-mono metric">68.8%</span>. A straight decision boundary cannot separate the two intertwined classes.</p>
    <div className="experiment-grid">
      <figure>
        <div role="img" aria-label="Inputs are multiplied by weights, then summed with a bias. An activation function maps the sum to the output." className="neuron">
          <span>Inputs × weights</span><b aria-hidden="true">→</b><span>Sum + bias</span><b aria-hidden="true">→</b><span>Activation</span>
        </div>
        <figcaption>A neuron combines inputs into one score, then applies an activation function.</figcaption>
      </figure>
      <figure>
        <svg viewBox="0 0 200 200" role="img" aria-label="Illustration of two intertwined spiral classes">
          <polyline points={spiral} fill="none" stroke="#b69bff" strokeWidth="4" />
          <polyline points={spiral} fill="none" stroke="#6ce8f4" strokeWidth="4" transform="rotate(180 100 100)" />
        </svg>
        <figcaption>The two spirals interleave. A straight line can’t separate them.</figcaption>
      </figure>
    </div>
    <div className="ablation-note"><strong><span className="font-mono metric">4+4</span> hidden units · Seed-sensitive.</strong> Results depend on the random seed.</div>
  </section>;
}
