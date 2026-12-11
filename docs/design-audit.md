# Portfolio design audit

Scope covers the Next.js homepage, the complete artifact collection, the slide deck, and the embedded and standalone scenario walkthrough. The audit applies Damir Sokolovsky’s [Unslop](https://heydamir.design/unslop) checklist and the frontend UI engineering skill.

## Design direction

- **Product** · Five AI coursework artifacts for an instructor and technical readers.
- **Character** · Calm, precise, and practical.
- **Visual reference** · A course lab notebook, with dark ink surfaces and restrained violet and cyan.
- **Focal points** · The comparison infographic, slide diagrams, and data-split demo carry the richest visuals because they explain the work.
- **Signature** · Numbered artifact labels tie the homepage index to the collection.

## Findings and fixes

| Where | What the audit found | Fix |
| --- | --- | --- |
| Homepage and collection headers | The oversized, tightly tracked headlines, gradient text, glowing status dots, and page-wide washes compete with the work. Tall gaps push the homepage index below the opening view. | Solid headlines, lighter weights, shorter spacing, and quieter ink-colored surfaces. Violet marks primary actions and cyan marks links and focus. |
| Homepage identity card | A tilted card, gradient initials, repeated preview labels, and a “Connect Wallet” button make a preview look like a working integration. | Align the card with the page grid, flatten the initials, and label the header control “Wallet preview.” Its disclosure states the unavailable capabilities. |
| Homepage artifact index | Draft tiles occupy the same grid as submitted work. Identical “Verified” badges need a separate explanation. Card footers sit at different heights. | Four numbered cards represent Artifacts 01–04, with Artifact 05 in its featured spotlight. The export check asserts all five completed artifact destinations. |
| Homepage supporting sections | The architecture sequence numbers duplicate the list order. The component playground heading competes with a technical eyebrow. The final CTA promises discussion and opens the collection. | Remove redundant labels and name the final action for its destination. Keep the working tabs and accordion. |
| Artifact collection | Imported topic tags run together. Adjacent links crowd each other, and desktop table cells repeat labels intended for mobile. Introductory paragraphs and headings use too much of the reading width. | Wrap and space tag and action groups, hide duplicate table labels, and give artifact introductions a shorter measure and clearer hierarchy. |
| Collection and scenario navigation | Small jump links are difficult to hit. Sticky bars get taller on narrow screens, and direct scenario links can land under the bar. | Give jump links 44px targets, reserve space above desktop section targets, and let the bars scroll away on narrow screens. |
| Key Concepts deck | Sixteen-pixel slide dots are fiddly. The mobile layout moves them ahead of the Previous button visually while keyboard order stays the same. The progress ruler animates its width. | Enlarge the targets to 24px, wrap them in reading order, and update progress without animating layout. Keep keyboard navigation and reduced-motion handling. |
| Scenario pages | Hero grid and dot decorations compete with the message. Repeated large section numbers and double-numbered citations take up reading space. The theme button is ambiguous, and a dark hero uses an accent intended for light surfaces. | Simplify chrome, keep the inline scenario and citation numbers, show the theme by name, and apply a brighter accent on dark panels in either theme. |
| Scenario content and controls | Unassociated form labels are used as prose. List markers disappear in decision cards. A check mark makes one split option look selected before it is active. | Use prose labels, restore list markers, and rely on the pressed state for the split selection. |
| Shared buttons and tabs | Broad transitions can animate properties unrelated to the interaction. | Transition colors for feedback. |

The existing diagrams and sample review text carry coursework evidence, including the emoji-only sample used in the split demo. No new visual asset was needed.

## Verification

- The production export checks all five completed artifact destinations, five eleven-field information blocks, 11 slide controls, and public-file exclusions.
- Chrome checks covered 320, 768, 1024, and 1440px layouts without page-wide horizontal overflow. Direct artifact and scenario targets landed below the sticky navigation on desktop.
- At 320px, the wallet disclosure stayed in bounds, the split demo reported its selected option, and the deck responded to End by moving to slide 11. The scenario theme switched to light.
- The existing legacy deck test passed. Physical devices, assistive technology, and the deployed site were outside this verification pass.

## Pre-release follow-up

Both live pages matched the Python export at commit `809129c` byte for byte. The Next.js workflow builds with Node 22 and uploads `out/` for deployment from `main`. The export contains `out/index.html` for the project root and an `out/artifact.html` alias for the instructor link.

ScreenWise now uses a level-two case study heading, a level-three Design process notes heading, and level-four headings for the five stages inside the native disclosure. The export check covers that sequence.
