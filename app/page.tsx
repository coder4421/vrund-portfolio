import { About, ArtifactIndex, Contact, Hero, TargetAudience, WorkInProgress } from "@/components/blocks/portfolio";

export default function Home() {
  return <main id="main-content" className="shell home" tabIndex={-1}>
    <Hero />
    <ArtifactIndex />
    <About />
    <TargetAudience />
    <WorkInProgress />
    <Contact />
  </main>;
}
