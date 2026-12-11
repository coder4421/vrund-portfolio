import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTypescript,
  { ignores: [".next/**", "out/**", "node_modules/**", "graphify-out/**", ".sites-review/**"] },
  {
    // These existing effects read browser-only storage or enable controls after hydration.
    files: ["components/deck/KeyPointsDeck.jsx", "components/scenarios/DataChallengeScenarios.jsx"],
    rules: { "react-hooks/set-state-in-effect": "off" },
  },
];

export default config;
