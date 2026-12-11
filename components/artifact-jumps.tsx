"use client";

import { useEffect, useRef, useState } from "react";

const jumps = [
  ["artifact-1", "ScreenWise"], ["artifact-2", "ML vs. DL"], ["artifact-3", "Key Concepts"],
  ["artifact-4", "Data Challenges"], ["artifact-5", "Healthcare AI Ethics"],
];

function revealJumpLink(track: HTMLElement, link: HTMLAnchorElement) {
  if (track.scrollWidth <= track.clientWidth) return;
  const bounds = track.getBoundingClientRect();
  const pill = link.getBoundingClientRect();
  const inset = parseFloat(getComputedStyle(track).scrollPaddingInlineStart);
  const left = pill.left - (bounds.left + track.clientLeft + inset);
  const right = pill.right - (bounds.left + track.clientLeft + track.clientWidth - inset);
  if (left >= 0 && right <= 0) return;
  if (bounds.top >= 0 && bounds.bottom <= window.innerHeight) {
    const options = { block: "nearest", inline: "nearest", behavior: "instant", container: "nearest" } as const;
    link.scrollIntoView(options);
  } else {
    // Adjust the track without bringing an offscreen bar into view.
    track.scrollLeft += left < 0 ? left : right;
  }
}

export function ArtifactJumps() {
  const [active, setActive] = useState(jumps[0][0]);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const targets = jumps.map(([id]) => document.getElementById(id));
    let observer: IntersectionObserver | undefined;
    let offset = 0;
    let wasAtBottom = false;

    function atBottom() {
      return window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    }

    function update() {
      wasAtBottom = atBottom();
      const current = wasAtBottom ? targets.at(-1) : targets.findLast(target =>
        target && target.getBoundingClientRect().top <= offset + 2
      );
      setActive(current?.id ?? jumps[0][0]);
    }

    function watchSections() {
      observer?.disconnect();
      // A small buffer keeps the hash target current when font loading shifts its top.
      const margin = targets[0] ? parseFloat(getComputedStyle(targets[0]).scrollMarginTop) : 0;
      offset = Math.max(0, Math.min((Number.isFinite(margin) ? margin : 0) + 8, window.innerHeight - 2));
      if ("IntersectionObserver" in window) {
        const bottomInset = Math.max(0, window.innerHeight - offset - 2);
        observer = new IntersectionObserver(update, { rootMargin: `${-offset}px 0px ${-bottomInset}px 0px` });
        targets.forEach(target => { if (target) observer?.observe(target); });
      }
      update();
    }

    function syncHash() {
      const target = document.getElementById(window.location.hash.slice(1));
      const section = targets.find(section => target && section?.contains(target));
      if (section) setActive(section.id);
      else update();
    }

    function onScroll() {
      // The last section may never reach the observer strip at the bottom of the page.
      if (!observer || wasAtBottom !== atBottom()) update();
    }

    watchSections();
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", watchSections);
    return () => {
      observer?.disconnect();
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", watchSections);
    };
  }, []);

  useEffect(() => {
    const track = nav.current;
    const link = track?.querySelector<HTMLAnchorElement>('[aria-current="location"]');
    if (track && link) revealJumpLink(track, link);
  }, [active]);

  return <nav ref={nav} className="jump-nav" aria-label="Artifact sections">
    {jumps.map(([id, label]) => <a key={id} href={`#${id}`} onFocus={event => { if (nav.current) revealJumpLink(nav.current, event.currentTarget); }} aria-current={active === id ? "location" : undefined}>{label}</a>)}
  </nav>;
}
