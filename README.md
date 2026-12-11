# Vrund Patel Portfolio

A static Next.js App Router portfolio for five AIML-500 artifacts. It uses TypeScript, Tailwind CSS, and shadcn/ui with Radix components. The ShadcnSpace block adaptations are covered by the [MIT license](docs/shadcnspace-LICENSE.txt).

## Build and preview

Use Node.js 22 or newer.

```sh
npm ci
npm run typecheck
npm run lint
npm run build
npm run dev
```

Open http://localhost:3000/vrund-portfolio/ for development. The build verifies all five artifact records, their eleven coursework fields, deck controls, routes, anchors, metadata, and public export exclusions. To serve the export with the same path as GitHub Pages, mount the contents of `out/` at `/vrund-portfolio/` on a local static server.

- Homepage — https://coder4421.github.io/vrund-portfolio/
- Instructor link — https://coder4421.github.io/vrund-portfolio/artifact/
- Standalone Artifact 4 — https://coder4421.github.io/vrund-portfolio/data-challenge-scenarios/
- Featured Artifact 5 — https://coder4421.github.io/vrund-portfolio/healthcare-ai-ethics/
- Wallet and ENS preview — https://coder4421.github.io/vrund-portfolio/experiments/

[The Pages workflow](.github/workflows/pages.yml) builds pull requests and deploys the `out/` export from `main`. In repository settings, the Pages publishing source is GitHub Actions.

## Authoring

Edit portfolio layouts in [app/](app/) and [components/](components/), and the shared coursework in [artifacts/](artifacts/). The React deck and scenarios are in [components/deck/](components/deck/) and [components/scenarios/](components/scenarios/). The archive uses the AI-notes field from `artifacts/ai-learning-notes.html`. The design reference and proof follow-up are in [docs/](docs/), outside the public export.

Set `NEXT_PUBLIC_LINKEDIN_URL` to your public LinkedIn profile URL at build time to show a LinkedIn link in Contact. Resume and hiring inquiries go directly to Vrund by email.
