import { information, studyTitle, studyUrl } from "./content";

export function ArtifactInformation() {
  return <>
    <h3>Artifact information</h3>
    <div className="artifact-spec">
      {Object.entries(information).map(([label, value]) => <div key={label}><h4>{label}</h4><p>{value}</p></div>)}
      <div><h4>References (APA 7)</h4><p>Obermeyer, Z., Powers, B., Vogeli, C., &amp; Mullainathan, S. (2019). {studyTitle}. <cite>Science, 366</cite>(6464), 447–453. <a href={studyUrl} target="_blank" rel="noopener noreferrer">doi:10.1126/science.aax2342</a></p></div>
    </div>
  </>;
}
