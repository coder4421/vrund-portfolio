'use client';

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import "./KeyPointsDeck.css";
import annImg from "./diagrams/ann.png";
import cnnImg from "./diagrams/cnn.png";
import rnnImg from "./diagrams/rnn.png";
import ganImg from "./diagrams/gan.png";
import activationsImg from "./diagrams/activations.png";
import ethicsImg from "./diagrams/ethics.png";
import fitDangerImg from "./diagrams/fit_danger.png";
import overlapImg from "./diagrams/overlap.png";
import audienceImg from "./diagrams/audience.png";

const BLUE = "var(--secondary-ink)";
const TEAL = "var(--accent-link)";
const AMBER = "var(--foreground)";
const RED = "var(--risk)";
const GREEN = "var(--accent-link)";
const PURPLE = "var(--secondary-ink)";

const SLIDES = [
  {
    type: "cover",
    kicker: "AIML-500 · AI LEARNING PORTFOLIO",
    title: "Key Concepts",
    subtitle: "Neural networks · Learning with AI · Leading change · Showing the work",
    chips: ["ANN", "CNN", "RNN", "GAN", "Activation functions", "Deepfakes",
            "Professor Predict", "Change leadership", "Portfolio"],
    accent: TEAL,
  },
  {
    kicker: "Neural networks · 1 of 4",
    title: "Artificial Neural Networks — how they learn",
    accent: BLUE,
    bullets: [
      "Each neuron: weighted sum + bias, then an activation function.",
      "Learns by backpropagation — error flows back, gradient descent nudges every weight.",
      "One neuron draws only a straight line: on the two spirals it scores 68.8%.",
      "Depth and width buy curved boundaries — hidden layers combine lines into shapes.",
    ],
    image: annImg,
    imageAlt: "Three-layer neural network: inputs, hidden layer, output, with backpropagation",
    caption: "Inputs move forward to make a prediction. Errors travel back to update the weights.",
    footnote: "Artifact 02: neuron diagram + spirals experiment (2–32–32–1 network, 99.8% test accuracy).",
  },
  {
    kicker: "Neural networks · 2 of 4",
    title: "Convolutional Networks — built for images",
    accent: TEAL,
    bullets: [
      "Small filters slide across the image, each learning one local pattern.",
      "Shared weights: fewer parameters, and a feature is found wherever it appears.",
      "Pooling downsamples and keeps the strongest signals.",
      "AlexNet won ImageNet in 2012; ResNet's skip connections (2015) made very deep nets trainable.",
    ],
    image: cnnImg,
    imageAlt: "CNN pipeline: image, convolution, pooling, convolution, pooling, dense layer, prediction",
    caption: "Convolution detects local patterns. Pooling shrinks the feature maps before classification.",
    footnote: "Artifact 02: CNN for medical image analysis vs a traditional ML baseline.",
  },
  {
    kicker: "Neural networks · 3 of 4",
    title: "Recurrent Networks — memory for sequences",
    accent: PURPLE,
    bullets: [
      "A hidden state carries information from earlier steps into later ones.",
      "Built for text, speech, and time series — output depends on the whole sequence.",
      "Long sequences break it: gradients vanish. LSTM / GRU gates fix that.",
      "Transformers (2017) replaced RNNs for most language work — but the memory idea stays.",
    ],
    image: rnnImg,
    imageAlt: "Unrolled recurrent network: three steps with the hidden state passing forward",
    caption: "Each step passes a hidden state forward, giving the next step context.",
  },
  {
    kicker: "Neural networks · 4 of 4",
    title: "Generative Adversarial Networks — two nets, one game",
    accent: AMBER,
    bullets: [
      "Generator creates fakes from noise; discriminator judges real vs fake.",
      "Each round makes both better — until fakes are hard to tell from real.",
      "Introduced by Ian Goodfellow, 2014.",
      "Watch for mode collapse: the generator repeating a few safe outputs.",
    ],
    image: ganImg,
    imageAlt: "GAN: generator sends fakes to the discriminator, which also sees real images",
    caption: "The discriminator compares real and generated examples, giving the generator feedback.",
    footnote: "GANs are the engine behind realistic synthetic data — and deepfakes.",
  },
  {
    kicker: "Neural networks · core idea",
    title: "Activation functions — the non-linearity",
    accent: BLUE,
    bullets: [
      "Without them, stacking layers is pointless: linear + linear is still linear.",
      "Sigmoid squashes to 0–1 but saturates; tanh is zero-centered, −1 to 1.",
      "ReLU — max(0, x) — is the default for hidden layers: cheap, no saturation.",
      "Softmax turns raw scores into probabilities for classification outputs.",
    ],
    image: activationsImg,
    imageAlt: "Curves for sigmoid, tanh, and ReLU activation functions",
    caption: "Activation functions change how signals pass through layers so a network can learn nonlinear patterns.",
    footnote: "Artifact 02's spirals network uses tanh in its hidden layers.",
  },
  {
    kicker: "Neural networks · ethics",
    title: "Synthetic data & deepfakes — same tech, two edges",
    accent: RED,
    bullets: [
      "Consent is the sharpest harm: real people in scenes that never happened.",
      "Misinformation gets cheap — fake speeches, endorsements, events.",
      "Detection is an arms race; watermarking and provenance help but don't settle it.",
      "The useful side is real: augmenting scarce medical data, privacy-preserving sets.",
    ],
    image: ethicsImg,
    imageAlt: "Two panels: genuinely useful uses of synthetic data vs harmful uses without guardrails",
    caption: "Synthetic examples can expand training data. Consent and provenance matter when people are depicted.",
  },
  {
    kicker: "Professor Predict · LLM training",
    title: "Learning with AI — plausible is not verified",
    accent: TEAL,
    bullets: [
      "An LLM's core job in pretraining: predict the next token.",
      "The Velmora trap: a confident answer to a fictional president — hallucination.",
      "Fluency and truth overlap often — but there is no guaranteed fact-checker inside.",
      "Danger Zone means: needs a source, a tool, an expert, or verification.",
    ],
    image: fitDangerImg,
    imageAlt: "Good Fit tasks vs Danger Zone tasks for a language model",
    caption: "Use language models for drafts and brainstorming. Verify answers when accuracy matters.",
    footnote: "Stage 4 verdicts: Good Fit = drafting, explaining, brainstorming · Danger Zone = live, rare, private, exact, high-stakes.",
  },
  {
    kicker: "Change leadership · AI/ML integration",
    title: "Leading change — communication first",
    accent: GREEN,
    bullets: [
      "10 communication strategies: clear messaging, two-way channels, tailored audiences, open resistance.",
      "12 presentation principles: chunking, visuals, spaced repetition, peer learning.",
      "Where they overlap: tailored approach, storytelling, multimodal delivery, feedback loops.",
      "Payoff: clarity, engagement, learning that sticks — and trust.",
    ],
    image: overlapImg,
    imageAlt: "Venn diagram: communication strategies overlapping presentation principles",
    caption: "Audience tailoring, stories, visuals, and feedback help people understand and adopt a change.",
  },
  {
    kicker: "Portfolio · showing the work",
    title: "Artifacts — chosen and customized per audience",
    accent: PURPLE,
    bullets: [
      "Pick artifacts that prove competencies — tangible deliverables, not descriptions.",
      "Same artifact, different framing: outcomes for recruiters, process for managers, method for peers.",
      "Every artifact carries the 11-field template: Title → References.",
    ],
    image: audienceImg,
    imageAlt: "Three audiences: recruiters, engineering managers, technical peers",
    caption: "Tailor the same artifact to the reader’s question about outcomes, process, or method.",
    footnote: "Five completed academic artifacts.",
  },
  {
    type: "closing",
    kicker: "HOW IT CONNECTS",
    title: "Build the models. Learn with AI. Lead the change. Show the work.",
    accent: TEAL,
    rows: [
      { label: "Build the models", body: "ANN · CNN · RNN · GAN — how they learn, and where each one fits.", color: BLUE },
      { label: "Learn with AI", body: "Professor Predict — next-token prediction, the Velmora trap, Good Fit vs Danger Zone.", color: TEAL },
      { label: "Lead the change", body: "Communication strategies + presentation principles — the overlap is where adoption happens.", color: GREEN },
      { label: "Show the work", body: "Artifacts 01–05, each framed for its audience.", color: PURPLE },
    ],
    footer: "AIML-500 · Vrund Patel · Fall 2026",
  },
];

export default function KeyPointsDeck({ initialSlide = 0 }) {
  const total = SLIDES.length;
  const [index, setIndex] = useState(initialSlide);
  const [enhanced, setEnhanced] = useState(false);

  const deck = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [visible, setVisible] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);

  useEffect(() => {
    setEnhanced(true);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(motion.matches);
    updateMotion();
    motion.addEventListener("change", updateMotion);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.5), { threshold: 0.5 });
    observer.observe(deck.current);
    return () => {
      motion.removeEventListener("change", updateMotion);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!playing || reducedMotion || !visible || keyboardFocus || index === total - 1) return;
    const timer = window.setTimeout(() => {
      if (!document.hidden) {
        setIndex(index + 1);
        if (index + 1 === total - 1) setPlaying(false);
      }
    }, 4000);
    function onVisibility() {
      if (document.hidden) setPlaying(false);
    }
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [playing, reducedMotion, visible, keyboardFocus, index, total]);

  function goTo(nextIndex) {
    setPlaying(false);
    setIndex(Math.max(0, Math.min(total - 1, nextIndex)));
  }

  function onKeyDown(event) {
    if (event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const targets = { ArrowRight: index + 1, ArrowLeft: index - 1, " ": index + 1, Home: 0, End: total - 1 };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    goTo(targets[event.key]);
  }

  return (
    <div
      id="deck"
      ref={deck}
      className="kpd"
      tabIndex={0}
      role="region"
      aria-label="Key Concepts slide deck"
      aria-describedby="deck-help"
      onKeyDown={onKeyDown}
      onFocus={event => setKeyboardFocus(event.target.matches(":focus-visible"))}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardFocus(false);
      }}
    >
      <div className="kpd-progress" aria-hidden="true" style={{ width: `${((index + 1) / total) * 100}%` }} />
      <div className="kpd-hud" hidden={!enhanced}>
        <p className="kpd-keyboard" id="deck-help"><span className="sr-only">Focus the deck. Use Left or Right Arrow to change slides, Home for the first slide, or End for the last.</span><kbd aria-hidden="true">←</kbd> <kbd aria-hidden="true">→</kbd> <kbd aria-hidden="true">Home</kbd> <kbd aria-hidden="true">End</kbd></p>
        <p className="kpd-counter" role="status" aria-atomic="true">
          <span className="sr-only">Slide </span>{String(index + 1).padStart(2, "0")} / {total}<span className="sr-only"> · {SLIDES[index].title}</span>
        </p>
      </div>

      {SLIDES.map((slide, slideIndex) => (
        <div key={slide.title} className={enhanced && slideIndex === index ? "kpd-page kpd-current" : "kpd-page"} hidden={enhanced && slideIndex !== index}>
          {slide.type === "cover" && (
            <div className="kpd-cover">
              <p className="kpd-kicker" style={{ color: slide.accent }}>{slide.kicker}</p>
              <h4>{slide.title}</h4>
              <p className="kpd-subtitle">{slide.subtitle}</p>
              <div className="kpd-rule" style={{ background: slide.accent }} />
              <p className="kpd-chips">
                {slide.chips.map((c) => (
                  <span key={c} className="kpd-chip">{c}</span>
                ))}
              </p>
            </div>
          )}

          {slide.type === "closing" && (
            <div className="kpd-closing">
              <p className="kpd-kicker" style={{ color: slide.accent }}>{slide.kicker}</p>
              <h4>{slide.title}</h4>
              <div className="kpd-rule" style={{ background: slide.accent }} />
              {slide.rows.map((r) => (
                <div key={r.label} className="kpd-row">
                  <span className="kpd-row-label" style={{ color: r.color }}>{r.label}</span>
                  <span className="kpd-row-body">{r.body}</span>
                </div>
              ))}
              <p className="kpd-footer">{slide.footer}</p>
            </div>
          )}

          {!slide.type && (
            <div className="kpd-slide">
              <p className="kpd-kicker" style={{ color: slide.accent }}>{slide.kicker}</p>
              <h4>{slide.title}</h4>
              <div className="kpd-rule" style={{ background: slide.accent }} />
              <div className="kpd-body">
                <ul>
                  {slide.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <figure><Image src={slide.image} alt={slide.imageAlt} className="kpd-diagram" /><figcaption>{slide.caption}</figcaption></figure>
              </div>
              {slide.footnote && <p className="kpd-footnote">{slide.footnote}</p>}
            </div>
          )}

        </div>
      ))}
      <div className="kpd-nav" hidden={!enhanced}>
        <button onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Previous slide">
          <span aria-hidden="true">←</span> Previous
        </button>
        <div className="kpd-dots">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              className="kpd-dot"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
            />
          ))}
        </div>
        <button onClick={() => goTo(index + 1)} disabled={index === total - 1} aria-label="Next slide">
          Next <span aria-hidden="true">→</span>
        </button>
        {!reducedMotion && (
          <button onClick={() => {
            if (index === total - 1) setIndex(0);
            setPlaying(!playing);
          }}>{playing ? "Pause autoplay" : "Play slides"}</button>
        )}
      </div>
    </div>
  );
}
