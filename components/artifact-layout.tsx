import { AuroraBackground } from "@/components/aurora-background";
import { artifactUrl, entries } from "@/lib/portfolio";
import "./academic.css";

const studies = {
  "artifact-1": {
    sky: "emerald", tags: "Conversational AI · Child and parent modes",
    links: [["lab-test", "Team testing"], ["proof-title", "Recorded session"], ["screenwise", "Design"], ["screenwise-references", "References"]],
  },
  "artifact-2": {
    sky: "violet", tags: "TF-IDF · CNN · Two spirals",
    links: [["ml-comparison", "Model comparison"], ["ml-references", "References"], ["spirals-title", "Experiment"]],
  },
  "artifact-3": {
    sky: "teal", tags: "Neural networks · Evaluation · Adoption",
    links: [["deck", "Presentation"], ["deck-references", "References"]],
  },
  "artifact-4": {
    sky: "amber", tags: "Data quality · Validation · Privacy",
    links: [["s1", "Label quality"], ["s2", "Local validation"], ["s3", "Privacy"], ["references", "References"]],
  },
  "artifact-5": {
    sky: "rose", tags: "Health equity · Proxy bias · FHIR",
    links: [["healthcare-ethics-title", "Introduction"], ["ethics-information", "Artifact information"]],
  },
} as const;

type Study = keyof typeof studies;

export function ArtifactLayout({ id, standalone = false, children }: {
  id: Study; standalone?: boolean; children: React.ReactNode;
}) {
  const { sky, tags, links } = studies[id];
  const index = entries.findIndex(entry => entry.id === id);
  const previous = entries[index - 1];
  const next = entries[index + 1];
  const Wrapper = standalone ? "div" : "section";

  return <Wrapper id={standalone ? undefined : id} data-study={sky}
    aria-label={standalone ? undefined : entries[index].short}
    className={standalone ? "study standalone" : "study artifact-section"}>
    <AuroraBackground variant={sky} />
    <div className="study-label">
      <span>AIML-500 / {id === "artifact-5" ? "Workshop Six" : "Artifact " + entries[index].number}</span>
      <span>{tags}</span>
    </div>
    <div className="study-layout">
      {!standalone && <nav className="study-toc" aria-label={entries[index].short + " sections"}>
        <a href={"#" + id}>Overview</a>
        {links.map(([target, label]) => <a key={target} href={"#" + target}>{label}</a>)}
      </nav>}
      <div className="study-body">{children}</div>
    </div>
    <nav className="study-pager" aria-label={entries[index].short + " navigation"}>
      {previous && <a href={artifactUrl + "#" + previous.id}>← {previous.short}</a>}
      <a href={artifactUrl}>Academic collection</a>
      {next && <a href={artifactUrl + "#" + next.id}>{next.short} →</a>}
    </nav>
  </Wrapper>;
}
