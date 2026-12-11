export const studyUrl = "https://doi.org/10.1126/science.aax2342";
export const studyTitle = "Dissecting racial bias in an algorithm used to manage the health of populations";
export const caseTitle = "AI Ethics Critical Thinking: Racial Bias in Healthcare Prediction Algorithms";
export const representation = [
  { label: "Observed with original algorithm", value: 17.7 },
  { label: "Estimated after correcting disparity", value: 46.5 },
];
export const gap = (representation[1].value - representation[0].value).toFixed(1);

export const intro = "A healthcare algorithm used predicted spending to decide who needed help. It could predict costs reasonably well and still overlook Black patients with comparable or greater medical needs.";
export const finding = "At the same risk score, Black patients in the study were sicker on average than White patients. Spending reflected access to care as well as illness. When the tool ranked patients by expected cost, people who had received less care could rank below people who were healthier.";
export const chartNote = "The percentages describe the share of Black patients among those automatically flagged at the 97th-percentile cutoff. Figure 1B estimates the second value by trading places between healthier White patients above the cutoff and sicker Black patients below it until the clinical need at the margin was comparable. The estimate comes from a simulation of who would have been flagged. The study analyzed actual enrollment separately.";

export const flow = [
  ["Patient records", "The system started with historical patient data."],
  ["Predicted spending", "It learned to estimate future healthcare costs."],
  ["Risk ranking", "Higher expected spending produced higher priority."],
  ["Extra care", "The highest scores automatically flagged people for added support."],
];

export const technical = [
  ["Supervised learning and proxy targets", "In supervised learning, a model learns from examples paired with a measured outcome, called a label. Here the label was future cost, a stand-in for need. A cost prediction error measures how well the model predicts spending. To assess a care decision, define a clinically meaningful outcome and validate it with clinicians and patients before training."],
  ["Calibration and subgroup performance", "Calibration asks whether predicted probabilities match observed outcome frequencies. For a clinical model, compare predicted and observed need within each group and along the score range. The paper’s equal-score comparison exposed a mismatch with illness even though spending looked like a useful target. Good cost calibration can coexist with poor alignment to need."],
  ["False negatives and fairness", "At a proposed outreach threshold, define a false negative as a patient with documented high need who falls below the cutoff. The false-negative rate divides missed high-need patients by all high-need patients in that subgroup. Compare rates, recall and uncertainty across groups at realistic program capacity. Base rates, label quality and small samples can complicate comparisons, so agree on the measures and tradeoffs before launch."],
];

export const issues = [
  {
    title: "Algorithmic bias and fairness",
    why: "I chose fairness because patients with similar medical needs should have a comparable chance of receiving support.",
    reasoning: "I initially thought leaving race out of the model would help prevent discrimination. This case showed me that variables such as spending can still carry the effects of unequal access. A single accuracy figure can hide who the model misses.",
    consequences: "Patients who need support may miss outreach, and the program can deepen gaps in access.",
    mitigation: "Audit how often the system misses high-need patients across groups before deployment and after release. Investigate gaps and require a plan to address them before approving continued use.",
    technical: "Compare recall and false-negative rates at the operating threshold against a clinical label. Include sample sizes and confidence intervals and review data completeness by subgroup.",
  },
  {
    title: "Inappropriate prediction targets",
    why: "I chose the prediction target because the number a model learns to predict shapes who receives help.",
    reasoning: "In software development, passing a specification can still leave the user’s problem unsolved. I asked what the bills measured and realized they partly recorded who could get care in the first place.",
    consequences: "A patient with multiple poorly controlled conditions can rank below a healthier patient with more expensive care.",
    mitigation: "Define the intended health outcome with clinicians and patients. Review whether measures such as disease burden or evidence of uncontrolled conditions reflect the support the program can offer.",
    technical: "Document the label, prediction horizon and missingness. Compare candidate labels against independent clinical reviews and evaluate on held-out patients, including at other sites before wider use.",
  },
  {
    title: "Organizational accountability and human oversight",
    why: "I chose accountability because the organization using a score still owns the care decision.",
    reasoning: "I considered who could catch or correct a harmful recommendation. Vendors, developers, healthcare organizations and clinicians each see a different part of the process, so each needs a defined role.",
    consequences: "Without an owner and a way to challenge decisions, repeated missed referrals can go unnoticed.",
    mitigation: "Require independent validation, regular fairness audits and clinician review with authority to override. Assign an owner to investigate complaints, address disparities and pause use when warranted.",
    technical: "Version the model, threshold and feature definitions. Log review decisions and override reasons with access controls, and assign an accountable owner for monitoring and suspension criteria.",
  },
];

export const architecture = [
  ["Healthcare data and FHIR APIs", "An integration team retrieves authorized R4 Observation and Condition resources with provenance. Local coding practices and missing encounters can still leave important gaps."],
  ["Data validation", "The integration service uses HAPI FHIR to validate profiles and terminology, then checks completeness, freshness and units. Valid records can still be clinically incomplete. Route unusable inputs for review."],
  ["ML prediction", "A model team runs a versioned model built around a defined clinical outcome. It tracks feature and model versions and routes incomplete or out-of-scope inputs for manual assessment."],
  ["Fairness evaluation", "An independent evaluation team checks subgroup calibration, missed-need rates and uncertainty at the planned threshold. Small cohorts and uneven documentation can limit conclusions. Hold release if evidence is insufficient."],
  ["Human review", "A clinician reviews each proposed referral with the underlying patient context and can override the score or add a missed patient. Reviewers need capacity and a way to raise recurring problems."],
  ["Continuous monitoring", "The program owner tracks data drift, delayed outcomes, missed referrals and overrides by group where sample sizes permit. Alerts trigger investigation, reassessment or suspension. Feed findings back into validation."],
];

export const reflection = [
  "I used to assume that a model could be relatively fair if it performed well and left race out of training. This case changed what I look for in an evaluation. Accuracy tells me how well a model predicts its chosen outcome. I also need to ask whether that outcome reflects the decision people are trying to make and who is missed.",
  "My background in Java full-stack development and healthcare IT led me to focus on integration, functionality and reliability. In future work, I would bring the same attention to defining the target with clinicians, validating inputs from FHIR APIs and testing performance across patient groups before and after deployment.",
  "I used ChatGPT to assist with case study research, organizing the ethical issues and developing possible mitigations. I also used generative AI to adapt my assignment into this web case study, including the interactive example and proposed architecture.",
];

export const competencies = ["AI ethics", "Machine learning evaluation", "Algorithmic fairness", "Healthcare interoperability", "Critical thinking", "Responsible AI governance", "Technical communication"];

export const information = {
  "Artifact Title": caseTitle,
  Introduction: intro,
  Objective: "Explain how a spending target introduced racial disparity and propose safeguards for allocating additional care.",
  Description: "A Workshop Six critical analysis of a 2019 study, with a research chart, synthetic ranking exercise and proposed oversight workflow.",
  Process: "Review the original study, examine three ethical issues and connect each issue to a mitigation and an accountable role.",
  "Tools and Technologies Used": "Science and its published Figure 1B, ChatGPT assistance, Next.js, TypeScript and CSS. Spring Boot and FHIR R4 are part of the architecture proposal.",
  "Value Proposition": "Shows how to evaluate whether a healthcare model supports the decision it was intended to inform.",
  "Unique Value": "Connects a documented allocation disparity to specific checks an integration developer, evaluator and clinical reviewer can own.",
  Relevance: "Applies target validation and subgroup evaluation to healthcare IT and responsible AI governance.",
  "Target Audience": "AIML-500 reviewers, healthcare IT teams and readers learning how prediction influences access to care.",
};

export const references = [
  ["Obermeyer, Z., Powers, B., Vogeli, C., & Mullainathan, S. (2019).", studyTitle + ".", "Science, 366(6464), 447–453.", studyUrl, "Original Science publication"],
  ["University of California, Berkeley, School of Information. (2019).", "Dissecting racial bias in an algorithm that guides health decisions for millions.", "", "https://www.ischool.berkeley.edu/events/2019/dissecting-racial-bias-algorithm-guides-health-decisions-millions", "UC Berkeley research talk"],
  ["Ledford, H. (2019).", "Millions of black people affected by racial bias in health-care algorithms.", "Nature, 574, 608–609.", "https://doi.org/10.1038/d41586-019-03228-6", "Nature reporting"],
];

export const readingMinutes = Math.ceil(JSON.stringify([
  intro, finding, chartNote, flow, technical, issues, architecture, reflection, competencies, information, references,
]).match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)!.length / 220);
