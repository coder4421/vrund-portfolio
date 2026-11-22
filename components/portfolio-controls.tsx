"use client";

import { useEffect, useState } from "react";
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

export function ArtifactJumps() {
  const [active, setActive] = useState(jumps[0][0]);
  useEffect(() => {
    const targets = jumps.map(([id]) => document.getElementById(id));
    function update() {
      const current = targets.findLast(target => {
        if (!target) return false;
        const top = target.getBoundingClientRect().top;
        return top <= Number.parseFloat(getComputedStyle(target).scrollMarginTop) + 2;
      });
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        setActive(jumps[jumps.length - 1][0]);
        return;
      }
      setActive(current?.id ?? jumps[0][0]);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <nav className="jump-nav" aria-label="Artifact sections">
    {jumps.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>)}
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
