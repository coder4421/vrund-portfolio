# Vrund Patel Portfolio

A static Next.js App Router portfolio for four ALML-500 artifacts. It uses TypeScript, Tailwind CSS, and shadcn/ui with Radix components. The ShadcnSpace block adaptations are covered by the [MIT license](docs/shadcnspace-LICENSE.txt).

## Build and preview

Use Node.js 22 or newer.

```sh
npm ci
npm run build
npm run dev
```

Open http://localhost:3000/vrund-portfolio/ for development. The build verifies the static instructor route, the ten coursework fields for each artifact, the deck controls, and public export exclusions. To serve the export with the same path as GitHub Pages, mount the contents of `out/` at `/vrund-portfolio/` on a local static server.

- Homepage — https://coder4421.github.io/vrund-portfolio/
- Instructor link — https://coder4421.github.io/vrund-portfolio/artifact.html
- Standalone Artifact 4 — https://coder4421.github.io/vrund-portfolio/data-challenge-scenarios.html

[The Pages workflow](.github/workflows/pages.yml) builds pull requests and deploys the `out/` export from `main`. In repository settings, the Pages publishing source is GitHub Actions.

## Authoring

Edit portfolio layouts in [app/](app/) and [components/](components/), and the shared coursework in [artifacts/](artifacts/). The React deck and scenarios are in [components/deck/](components/deck/) and [components/scenarios/](components/scenarios/). The archive uses the AI-notes field from `content-data.json`. The design reference and proof follow-up are in [docs/](docs/), outside the public export.

## Legacy Python build

The previous static build still runs with `python3 build.py` and `python3 validate.py`. The Python checks below cover that build and private résumé generation.

## Regenerate the résumé

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python resume.py
.venv/bin/python build.py
```

On Windows, use `.venv\Scripts\python.exe` for the virtual environment commands. Requirements select ReportLab 5.1 or newer and pypdf 7.1.1; Python 3.12 or newer is required. ReportLab supplies the embedded Vera fonts, so no operating-system font installation or path edits are needed. [resume.py](resume.py) updates the bundled PDF in [assets/](assets/); The public build excludes PDF files, so generating a résumé does not publish it. Its optional `--output` argument writes a PDF elsewhere.

## Checks

```sh
python3 validate.py
python3 -m unittest -v test_build
```

[validate.py](validate.py) checks local link targets, fragments, duplicate IDs, page headings, skip-link targets, CSP and page meta, required assets, unexpected HTML pages and stray files at the output root. It does not make network requests. The PDF text and page-count regression check needs ReportLab and pypdf, both listed in [requirements.txt](requirements.txt). Without these dependencies, that PDF check is reported as skipped. An installed dependency that fails to import is a test failure.

For the deck, run the Node.js check:

```sh
node tests/key-points-deck.test.cjs
```

The validator requires the seven raster slide diagrams and the social-preview assets, including images loaded dynamically by JavaScript. Two slides draw diagrams from HTML. Their original PNGs remain in source. So "9 diagrams" means seven raster images plus two HTML-drawn diagrams, not nine image files; the two spare PNGs stay in source only and are not published.
