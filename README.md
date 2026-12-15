# Vrund Patel · Healthcare engineering portfolio

[The portfolio](https://coder4421.github.io/vrund-portfolio/) connects Java full-stack development, Spring Boot and FHIR interoperability with responsible AI. The collection is complete. The homepage features Healthcare AI Ethics (05), then the ScreenWise team prototype (01) and three supporting projects. The academic collection retains course order and all 55 information fields.

## Explore the work

- [Academic collection](https://coder4421.github.io/vrund-portfolio/artifact/) presents ScreenWise, Machine Learning vs. Deep Learning, Key Concepts, Data Challenge Scenarios and Healthcare AI Ethics in course order. Each artifact has eleven information fields. Reflections stay in Brightspace.
- [Data Challenge Scenarios](https://coder4421.github.io/vrund-portfolio/data-challenge-scenarios/) includes the interactive data split exercise.
- [Healthcare AI Ethics](https://coder4421.github.io/vrund-portfolio/healthcare-ai-ethics/) separates published research from a synthetic patient simulator and offers general and technical reading modes.
- [Experiments](https://coder4421.github.io/vrund-portfolio/experiments/) houses the component playground and preview-only wallet identity.

The collection and scenarios also support `artifact.html` and `data-challenge-scenarios.html`. Links such as `artifact/#artifact-5` open individual sections.

## Architecture

The [static homepage contract](docs/static-homepage.md) covers the Next.js 16.4.6 export, native controls and release checks. Only the exported homepage skips hydration. Revalidate the contract before changing Next.js, homepage controls, navigation or client components.

Next.js App Router generates static HTML with React, TypeScript, Tailwind CSS and shadcn/ui components built on Radix. The editorial design uses navy, neutral surfaces, teal, Inter and Geist Mono. The [ShadcnSpace adaptations](docs/shadcnspace-LICENSE.txt) are MIT licensed.

| Location | Responsibility |
| --- | --- |
| `app/layout.tsx`, `app/globals.css`, `components/theme.tsx` | Shared header, native mobile menu, design tokens and saved light, dark or system preference |
| `lib/portfolio.ts`, `components/blocks/` | Project inventory, URLs, homepage and contact |
| `artifacts/`, `app/artifact/` | Reviewed coursework HTML, collection rendering and historical learning notes |
| `components/deck/`, `components/scenarios/` | Slide controls, diagrams and scenario interactions |
| `app/healthcare-ai-ethics/` | Study evidence, static reading estimates and interactive ranking |
| `public/` | Public assets including the WebP infographic and downloadable original PNG |
| `scripts/`, `.github/workflows/` | Export checks, browser comparisons and GitHub Pages automation |

Keep private documents, QA captures and generated reports outside the repository. Contact handles resume requests by email. Set `NEXT_PUBLIC_LINKEDIN_URL` only for a public profile. Historical audits remain in [AUDIT.md](AUDIT.md) and [docs/](docs/).

## Develop and verify

Use Node.js 22 as in CI. Run `npm ci`, then `npm run dev` and open [the local site](http://localhost:3000/vrund-portfolio/).

```sh
npm run typecheck
npm run lint
npm run build
npm run verify:export
npm audit
```

Development also serves the original concepts at `/vrund-portfolio/v2/pulse/`, `/vrund-portfolio/v2/line/` and `/vrund-portfolio/v2/trace/`. Production excludes all three. Leave review packages and QA files outside public assets.

Use `npm run build` for a release. It checks and removes the homepage framework scripts, preserves the native theme and clipboard handlers and rejects unexpected export files. The build generates `out/` and runs the export verifier. The standalone verification command repeats the checks and refreshes compatibility copies. It checks record counts, field labels, credits, research values, diagrams, slide controls, metadata, internal anchors and public file exclusions. Serve the export under `/vrund-portfolio/` to preserve the Pages base path.

For a browser comparison, run [Local export comparison](.github/workflows/visual-review.yml) manually in GitHub Actions. It builds the pinned baseline and selected revision, runs Playwright with Chrome and axe, and repeats Lighthouse measurements for mobile and desktop. Download the portfolio-review artifact within seven days. The workflow shows the local server ports, QA tool versions and environment variables for reproducing the checks. Set `REPORTS` to an external directory for local runs.

Also check keyboard and touch access to the mobile menu, sideways artifact navigation, the scenario start label in both themes, the simulator and the contact controls. Automated scans cannot establish screen reader compatibility.

## Publish and roll back

[The Pages workflow](.github/workflows/pages.yml) checks pull requests and publishes the verified `out/` from `main` on push or manual dispatch. Keep the Pages source set to GitHub Actions. Match the successful deploy job to the intended commit, then check the live routes, aliases and infographic download.

Before publication, record the live Pages SHA. If rollback is authorized, create a branch from current main and revert the release commit with `git revert <release-sha>` (or `git revert -m 1 <merge-sha>` for a merge with main as first parent). Preserve later unrelated work. Rerun the checks above and review the revert before merging it through the normal release process. Verify the replacement Pages workflow, live homepage, both aliases, study interactions and infographic downloads.
