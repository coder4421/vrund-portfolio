export const base = "/vrund-portfolio";
export const artifactUrl = `${base}/artifact/`;
export const ethicsUrl = `${base}/healthcare-ai-ethics/`;
export const scenarioUrl = `${base}/data-challenge-scenarios/`;
export const walletUrl = `${base}/experiments/`;
export const contactUrl = `${base}/#contact`;
export const portfolioOpenGraph = {
  title: "AI Learning Artifacts | Vrund Patel",
  description: "Five AI learning artifacts by Vrund Patel, featuring a case study on racial bias in healthcare prediction algorithms.",
  url: `https://coder4421.github.io${base}/`,
  type: "website" as const,
  images: [{ url: `https://coder4421.github.io${base}/portfolio-social.png`, width: 1200, height: 630, alt: "Vrund Patel’s AI learning artifacts" }],
};
export const proof = ["5 artifacts", "3 data-risk analyses", "1 interactive bias simulator"];
export const entries = [
  { title: "ScreenWise Family Companion", description: "One chatbot gives children offline activity ideas and helps parents plan screen-time conversations.", category: "Team prototype" },
  { title: "Machine Learning vs. Deep Learning", description: "Start with a text baseline for spam and consider learned features for images.", category: "Model selection" },
  { title: "Key Concepts in AI & Machine Learning", description: "The slide deck connects how models learn to how people evaluate and adopt them.", category: "Course presentation" },
  { title: "Data Challenge Scenarios", description: "Three cases show how better data, local validation, and privacy checks change model decisions.", category: "Applied judgment" },
];
