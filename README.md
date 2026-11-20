# Vrund Patel Portfolio

A static AI learning artifact collection built with HTML, CSS and vanilla JavaScript. The public site uses the Python static build. Python 3.12 or newer is required to regenerate it.

## Run locally
Open [dist/index.html](dist/index.html) in a browser, or serve the site from this folder:

```sh
python3 -m http.server 8000 --directory dist
```

Visit http://localhost:8000.

## Published files
- [dist/index.html](dist/index.html): the artifact collection homepage
- [dist/artifact.html](dist/artifact.html): the same collection through the instructor link
- [dist/data-challenge-scenarios.html](dist/data-challenge-scenarios.html): Artifact 4, with three scenarios and an interactive train/test split demo
- [dist/style.css](dist/style.css): combined styles
- [dist/](dist/): also contains JavaScript, favicon

Host the contents of [dist/](dist/) with any static web host.

## GitHub Pages hosting

The portfolio's GitHub Pages address is https://coder4421.github.io/vrund-portfolio/.
The artifacts page is https://coder4421.github.io/vrund-portfolio/artifact.html.

[The Pages workflow](.github/workflows/pages.yml) runs the Python and JavaScript tests, builds into a clean temporary directory, validates the output, and publishes only those public files when `main` changes. Pull requests run the checks without deploying. In repository **Settings → Pages**, the publishing source must be **GitHub Actions**. You can also deploy the latest `main` from the workflow's **Run workflow** button. To roll back, revert the relevant commit on `main`; the same checks run before publishing the previous content.

PDFs, source files, project reports and the local Site checkout are not uploaded to Pages. Navigation and assets use relative links so the repository URL works without path rewrites. The previous ChatGPT-hosted site (https://vrund-patel-dev-portfolio.tartleaf23.chatgpt.site/) is retained separately; this workflow does not update or remove it.

## Authoring
Edit the source files, then build:

```sh
python3 build.py
```

The build uses only the Python standard library. It creates [dist/](dist/) if missing, renders the collection at both URLs, copies allowlisted public assets, and checks local links and required files before publishing. Run it from any working directory using the script's absolute path. Use `--output /path/to/output` for a separate output directory. Only the default [dist/](dist/) is allowed inside the source tree; other output directories must be outside it. Source ancestors and symlink aliases into source are rejected. A [.build-files.json](dist/.build-files.json) manifest removes only retired generated files on rebuild, while unrelated author files are kept — except PDF files, which the build deletes from the output tree, so résumé PDFs are never published. Running [pages.py](pages.py) directly also builds the complete site.

| Source | Purpose |
| --- | --- |
| [content-data.json](content-data.json) | Job summaries, bullets, résumé descriptions, expertise groups and trusted AI-notes HTML |
| [pages.py](pages.py) | Artifact collection layout and HTML rendering |
| [base.css](base.css), [redesign.css](redesign.css), [glass.css](glass.css), [fixes.css](fixes.css), [key-points-deck.css](key-points-deck.css), [cursor.css](cursor.css) | Styles in their build order |
| [assets/](assets/) | Source JavaScript, slide diagrams and favicon; the private résumé is generated here only on request |
| [artifacts/key-concepts.html](artifacts/key-concepts.html), [key-points-deck.css](key-points-deck.css) | Artifact 3 presentation and its scoped styles, adapted from the supplied static deck |
| [content.py](content.py) | Shared content loading and validation (private résumé data and the public AI-notes HTML) and the project root path |
| [validate.py](validate.py) | Checks on the built output: required files, unexpected HTML pages and stray files at the output root, duplicate IDs, headings, skip-link targets, CSP and page meta, local links and fragments, and the ban on public PDFs |
| [test_build.py](test_build.py) | Python regression tests for the build, content validation, and résumé generation |
| [resume.py](resume.py) | Private résumé PDF generation from [content-data.json](content-data.json); never part of the public build |
| [.github/workflows/pages.yml](.github/workflows/pages.yml) | GitHub Pages workflow: tests, builds into a clean temporary directory, validates, and publishes on `main` |

The artifact pages use the source HTML files in [artifacts/](artifacts/). The résumé generator uses the job entries in [content-data.json](content-data.json). The earlier AI notes appear in a collapsible archive after Artifact 4. Expertise data stays in the source archive. Theme styles use `data-theme`.

Edits made directly in [dist/](dist/) are overwritten by the next build. Update source JavaScript and the favicon in [assets/](assets/).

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

## Audit and project map

- [AUDIT.md](AUDIT.md): current findings, fixes, cleanup decisions and validation limits.
- [FILE-AUDIT.csv](FILE-AUDIT.csv): every inventoried file, its purpose/category and whether it was retained, changed, added or deleted.
- [Project graph](project-graph.svg) shows the current build and deployment flow. The [Graphify report](graphify-out/GRAPH_REPORT.md) and [interactive graph](graphify-out/graph.html) cover the local four-artifact build.

The deck opens in manual mode. Play slides opts in to a four-second interval while the deck is visible. Manual controls and keyboard focus pause playback. Reduced-motion settings disable autoplay and slide animation.

## Accessibility and behavior
The system cursor stays visible. The white dot trail runs only for hover-capable fine pointers and is disabled with reduced motion. Theme preferences are saved locally. Google Fonts loads directly from the page head with preconnected origins; system fonts are the fallback. Touch devices use opaque glass colors without backdrop filtering or hover movement. Desktop glass effects and reduced-motion handling remain available.

No hosting credentials, access tokens or Git history are included.
