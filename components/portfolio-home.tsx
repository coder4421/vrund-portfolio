import { Contact } from "@/components/blocks/contact";
import { About, ArtifactIndex, Expertise, Experience, Hero, TargetAudience } from "@/components/blocks/portfolio";

export function Portfolio({ intro }: { intro?: React.ReactNode }) {
  return <main id="main-content" className={intro ? "shell home" : "shell home hybrid"} tabIndex={-1}>
    {intro ?? <Hero />}
    <ArtifactIndex hybrid={!intro} />
    {!intro && <Experience />}
    <Expertise hybrid={!intro} />
    <div className="portfolio-profile grid grid-cols-1 gap-6 lg:grid-cols-2">
      <About />
      <TargetAudience />
    </div>
    <Contact />
  </main>;
}
