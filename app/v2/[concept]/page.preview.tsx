import { Portfolio } from "@/components/portfolio-home";
import { Heart, Workflow } from "@/components/healthcare";
import { ethicsUrl } from "@/lib/portfolio";
import "./design.css";

export const generateStaticParams = () => ["pulse", "line", "trace"].map(concept => ({ concept }));

function Pulse() {
  return <><div>
    <p className="folio">Vrund Patel / Java full-stack developer</p>
    <h1 id="home-title">Healthcare<br /> software with<br /> <em>a pulse.</em></h1>
    <p>I connect healthcare systems with Spring Boot and FHIR APIs. My AI projects explore how those connections shape patient care.</p>
  </div>
  <a className="pulse-art" href={ethicsUrl}>
    <Heart />
    <span>Explore healthcare AI ethics ↗</span>
  </a></>;
}

function Line() {
  return <>
    <p className="folio">Vrund Patel　 /　 Healthcare AI ethics</p>
    <h1 id="home-title">Who gets the <em>next call?</em></h1>
    <p>A hospital can reach one more patient. Change what the model predicts and see who comes first.</p>
    <fieldset><legend>Synthetic example · Rank by</legend>
      <label><input type="radio" name="rank" defaultChecked /> Expected spending</label>
      <label><input type="radio" name="rank" /> Medical need</label>
      <div className="queue">
        <strong>Patient A <small>$9,000 expected spending</small></strong>
        <strong>Patient B <small>90/100 medical need</small></strong>
      </div>
    </fieldset>
    <a href={ethicsUrl}>Read the research and try the simulator ↗</a>
  </>;
}

function Trace() {
  return <><div>
    <p className="folio">Vrund Patel / Systems engineering</p>
    <h1 id="home-title">From FHIR<br /> to <em>human review.</em></h1>
    <p>Where can a referral go wrong? Inspect each step in my proposed Spring Boot workflow for healthcare AI.</p>
    <a href={ethicsUrl+"#responsible-architecture"}>Open the architecture study ↗</a>
  </div>
  <Workflow /></>;
}

export default async function Concept({params}:{params:Promise<{concept:string}>}) {
  const {concept} = await params;
  return <Portfolio intro={<section className={"study "+concept} aria-labelledby="home-title">
    {concept==="pulse"?<Pulse/>:concept==="line"?<Line/>:<Trace/>}
    <a className="all-work" href="#completed-artifacts">All five projects ↓</a>
  </section>}/>;
}
