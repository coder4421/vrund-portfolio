'use client';

import { useState, useEffect } from 'react';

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

const SPLITS = {
  row: {
    label: 'Shared Cluster Leakage',
    train: ROW_TRAIN,
    test: ROW_TEST,
    takeaway: 'Clusters A and B appear in both sets. Seeing near-duplicates during training can make the test score look better than it is.',
  },
  cluster: {
    label: 'Unseen Cluster Generalization',
    train: CLUSTER_TRAIN,
    test: CLUSTER_TEST,
    takeaway: 'Each cluster stays in one set. The test set measures performance on unseen clusters, including the retained emoji-only review.',
  },
};

export function SplitDemo() {
  const [split, setSplit] = useState('row');
  return (
          <div className="demo" role="region" aria-label="Interactive: row split versus cluster split">
            <div className="demo-head">
              <div><h3>Try it: why the split matters</h3><p>Same reviews, two ways to split. Toggle to see what leaks into the test set.</p></div>
              <div className="toggle" role="group" aria-label="Split method">
                <button type="button" aria-pressed={split === 'row'} onClick={() => setSplit('row')}>By Row</button>
                <button type="button" aria-pressed={split === 'cluster'} onClick={() => setSplit('cluster')}>By Cluster</button>
              </div>
            </div>
            <p className="sr-only" role="status">{SPLITS[split].label}</p>
            <div className="split-states">
              {Object.entries(SPLITS).map(([mode, state]) => (
                <div className="split-state" key={mode} aria-hidden={split !== mode}>
                  <p className="split-status" data-split={mode} aria-hidden="true">{state.label}</p>
                  <div className="splitviz">
                    <div className="splitbox"><h4>Train</h4><div className="chips">{state.train.map(chip)}</div></div>
                    <div className="splitbox"><h4>Test</h4><div className="chips">{state.test.map(chip)}</div></div>
                  </div>
                  <p className="demo-foot">{state.takeaway}</p>
                </div>
              ))}
            </div>
          </div>

  );
}

export function ScenarioNav({ infoTarget }) {
  const [active, setActive] = useState('');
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
    ['s1', 's2', 's3', infoTarget, 'references'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [infoTarget]);

  const navLink = (id, num, label) => (
    <a
      href={'#' + id}
      data-target={id}
      aria-current={active === id ? 'location' : undefined}
    >
      <span>{num}</span> {label}
    </a>
  );

  return (
      <nav className="scenav" aria-label="Scenarios">
        <div className="wrap"><div className="scenav-inner" id="scenav">
          {navLink('s1', '01', 'Data Quality')}
          {navLink('s2', '02', 'Bias & Scaling')}
          {navLink('s3', '03', 'Privacy & Hospitals')}
          {navLink(infoTarget, '§', 'Artifact Info')}
          {navLink('references', '§', 'References')}
        </div></div>
      </nav>

  );
}
