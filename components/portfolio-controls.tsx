"use client";

import { useState } from "react";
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
          <div className="flex flex-wrap gap-2"><Badge variant="outline">Completed</Badge><Badge className="featured-label">Featured</Badge></div>
          <p>All five artifacts are complete. Artifact 05 is the featured healthcare AI ethics case study.</p>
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
