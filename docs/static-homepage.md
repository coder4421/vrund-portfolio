# Static homepage and release boundaries

The approved hybrid is the root of the GitHub Pages export under `/vrund-portfolio/`. The academic collection keeps its five entries in course order. Its two compatibility URLs are `artifact.html` for the collection and `data-challenge-scenarios.html` for the scenarios. The ethics simulator, deck, scenarios and wallet preview retain React hydration.

## Build contract

The tested stack uses Next.js **16.4.6**, App Router, webpack, trailing slashes and static export. Use the lockfile. The Pages workflow runs `npm run build`. A bare `next build` skips the release safeguards.

1. Next prerenders the site. Development alone recognizes the `preview.tsx` page extension. Keeping the three design concepts at `app/v2/[concept]/page.preview.tsx` prevents production compilation of the route and its client chunks. The public `/experiments/` wallet preview is separate.
2. `scripts/static-home.mjs` checks the installed Next version before loading its bundled HTML parser. The script inspects the homepage and corresponding Flight data. Header is the only expected chunk-backed client reference. It uses the pathname to generate ordinary anchors. Static navigation uses full document loads between pages.
3. The transform validates the framework scripts and preload, Flight bootstrap, packet contents and named inline scripts. It removes validated source ranges in reverse order. The remaining main markup must match the original. The script checks the native control inventory, clipboard address, theme and clipboard scripts before writing `out/index.html`. The other documents remain hydrated.
4. `scripts/verify-export.mjs` runs `release-files.mjs` before refreshing aliases. The allowlist covers release pages, route data, recognized Next assets and four public assets. Review or QA output, archives, unknown files, symlinks and experiment routes fail the check. Keep reports outside `out/`. Publish only the output of a successful complete build.

## Interactions

The native menu, ranking radios and workflow disclosures work without hydration. The email link remains usable if clipboard access fails or scripts are disabled. The inline copy script binds immediately after the button and status node are parsed. A page restored from history retains that listener. The theme script applies the saved preference before paint, listens for system changes and reads the saved preference again on pageshow to synchronize restored documents.

## Required maintenance

Next's bundled parser, emitted chunk names and Flight encoding are private implementation details. Version changes intentionally stop the build. Before accepting another version, inspect the unmodified export, compare script and preload sources and Flight records, check the parser's source offsets, and update the contract only after explaining each difference. Review new routes and assets individually. Never suppress a failed check to publish.

If homepage functionality begins depending on React events, effects, client routing or streamed markup, keep hydration until the new behavior has been assessed. Do not simply allow another client reference. Keep links back to the homepage as ordinary anchors. Update the control inventory and browser checks together.

Run typecheck, lint, build, export verification and npm audit. Test the exported site under the Pages base path. The candidate browser suite in `scripts/browser-check.mjs` calls `scripts/home-check.mjs` to cover saved themes, Back and Forward, hydrated-page links, native controls, touch and clipboard behavior. Use the existing visual-review workflow's local QA setup. Check keyboard and disabled-script access and compare mobile metrics under matching conditions. A changed version or a different platform can legitimately change chunk names. Investigate before changing any assertion.
