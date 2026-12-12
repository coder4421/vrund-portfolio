export const base = "/vrund-portfolio";
export const artifactUrl = `${base}/artifact/`;
export const ethicsUrl = `${base}/healthcare-ai-ethics/`;
export const scenarioUrl = `${base}/data-challenge-scenarios/`;
export const walletUrl = `${base}/experiments/`;
export const contactUrl = `${base}/#contact`;
export const portfolioOpenGraph = {
  title: "Vrund Patel | Healthcare IT & Java Full-Stack Developer",
  description: "Explore Vrund Patel’s Java and Spring Boot focus, FHIR interoperability and five AI projects, including a study of bias in healthcare prediction.",
  url: `https://coder4421.github.io${base}/`,
  type: "website" as const,
  images: [{ url: `https://coder4421.github.io${base}/portfolio-social.png`, width: 1200, height: 630, alt: "Vrund Patel’s five AI learning artifacts, from ScreenWise to Healthcare AI Ethics" }],
};
export const entries = [
  { order: 1, short: "ScreenWise", title: "ScreenWise Family Companion", description: "One chatbot gives children offline activity ideas and helps parents plan screen-time conversations.", category: "Team prototype" },
  { order: 2, short: "ML vs. DL", title: "Machine Learning vs. Deep Learning", description: "Start with a text baseline for spam and consider learned features for images.", category: "Model selection" },
  { order: 3, short: "Key Concepts", title: "Key Concepts in AI & Machine Learning", description: "The slide deck connects how models learn to how people evaluate and adopt them.", category: "Course presentation" },
  { order: 4, short: "Data Challenges", title: "Data Challenge Scenarios", description: "Three cases show how better data, local validation, and privacy checks change model decisions.", category: "Applied judgment" },
  { order: 5, short: "Healthcare AI Ethics", title: "When AI Gets Healthcare Wrong", category: "Healthcare AI ethics", description: "How predicting spending can hide unmet medical needs." },
].sort((a, b) => a.order - b.order)
  .map(entry => ({ ...entry, id: `artifact-${entry.order}`, number: String(entry.order).padStart(2, "0") }));

export const proof = [`${entries.length} artifacts`, "3 data-risk analyses", "1 interactive bias simulator"];
