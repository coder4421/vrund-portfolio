"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { artifactUrl } from "@/lib/portfolio";

export function WalletDemo() {
  const [open, setOpen] = useState(false);
  return <div className="wallet-control">
    {/* Demo only until the ENS name is registered. */}
    <Button type="button" variant="outline" aria-expanded={open} aria-controls="wallet-demo" onClick={() => setOpen(!open)}>Wallet preview</Button>
    <p id="wallet-demo" className="wallet-message" role="status" hidden={!open}>
      Preview only. Wallet connection and artifact verification are unavailable.
    </p>
  </div>;
}

const jumps = [
  ["artifact-1", "ScreenWise"], ["artifact-2", "ML vs. DL"], ["artifact-3", "Key Concepts"],
  ["artifact-4", "Data Challenges"], ["ai-notes", "AI Notes"],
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
      if (targets[0]) offset = Math.min(parseFloat(getComputedStyle(targets[0]).scrollMarginTop) + 8, window.innerHeight - 2);
      if ("IntersectionObserver" in window) {
        const bottomInset = window.innerHeight - offset - 2;
        observer = new IntersectionObserver(update, { rootMargin: `-${offset}px 0px -${bottomInset}px 0px` });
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

// Adapted from ShadcnSpace FAQ 01.
export function NotesArchive({ children }: { children: ReactNode }) {
  return <section id="ai-notes" aria-label="AI notes archive">
    <Accordion type="single" collapsible className="glass archive">
      <AccordionItem value="notes">
        <AccordionTrigger>AI notes archive · 2022–2024</AccordionTrigger>
        <AccordionContent>{children}</AccordionContent>
      </AccordionItem>
    </Accordion>
  </section>;
}

export function Playground() {
  return <section className="glass playground" aria-labelledby="playground-title">
    <div>
      <h2 id="playground-title">Component playground</h2>
      <p>Switch between examples used in the portfolio.</p>
    </div>
    <Tabs defaultValue="status">
      <TabsList aria-label="Component examples">
        <TabsTrigger value="status">Badges</TabsTrigger>
        <TabsTrigger value="fields">Accordion</TabsTrigger>
      </TabsList>
      <div className="play-panels">
        <TabsContent forceMount value="status" className="play-panel">
          <div className="flex flex-wrap gap-2"><Badge className="verified">Verified</Badge><Badge className="planned">In progress</Badge></div>
          <p>Published coursework and planned work have distinct status badges.</p>
          <Button asChild variant="outline"><a href={artifactUrl}>View coursework</a></Button>
        </TabsContent>
        <TabsContent forceMount value="fields" className="play-panel">
          <Accordion type="single" collapsible>
            <AccordionItem value="references"><AccordionTrigger>References</AccordionTrigger><AccordionContent>Each artifact links to its sources from its coursework details.</AccordionContent></AccordionItem>
            <AccordionItem value="process"><AccordionTrigger>Process</AccordionTrigger><AccordionContent>Read how the team tested ScreenWise or try the row and cluster split in Artifact 04.</AccordionContent></AccordionItem>
          </Accordion>
        </TabsContent>
      </div>
    </Tabs>
  </section>;
}
