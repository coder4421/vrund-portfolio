import DataChallengeScenarios from "@/components/scenarios/DataChallengeScenarios";

export const metadata = {
  title: "Data Challenge Scenarios",
  description: "Three worked scenarios on data quality, responsible scaling, and privacy in collaborative learning.",
};

export default function ScenarioPage() {
  return <div id="main-content" className="scenario-page" tabIndex={-1}><DataChallengeScenarios /></div>;
}
