import { Contact } from "@/components/blocks/contact";
import { About, ArtifactIndex, Hero, TargetAudience, WorkInProgress } from "@/components/blocks/portfolio";

export default function Home() {
  return <main id="main-content" className="shell home" tabIndex={-1}>
    <Hero />
    <ArtifactIndex />
    <div className="portfolio-profile grid grid-cols-1 gap-6 lg:grid-cols-2">
      <About />
      <TargetAudience />
    </div>
    <WorkInProgress />
    <Contact />
  </main>;
}
