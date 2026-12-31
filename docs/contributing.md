# Contributing and checks

Use Node.js 22 and the committed npm lockfile. From the repository root, install dependencies with `npm ci`.

## Pick a focused check

- Source changes: run the relevant Node tests with `npm test` (or `node --test tests/<area>.test.js`) and `npm run build` as appropriate.
- Genre/composer/tone changes: `node --test tests/composition.test.js tests/audioEngineOwnership.test.js tests/audioResources.test.js tests/audioManualVoice.test.js`, then the relevant `e2e/composition.spec.js` checks on desktop and phone-landscape. Check repeated-note playability, movement colour bounds, interpolation, shared audio routing, automation cancellation and actual sampled output. Automated output checks do not replace listening with children-appropriate volume.
- Browser behavior: choose the smallest relevant Playwright file first. `npm run test:e2e:smoke` covers core lifecycle, practice, string voicing, children, and settings on desktop and compact landscape touch.
- Environments and travel: run `node --test tests/dayCycle.test.js tests/sceneVisitors.test.js tests/sceneComposition.test.js` and `npx playwright test e2e/travel.spec.js --project=desktop --project=phone-landscape`. The Node tests require seven scenes per environment and check placement and visitor odds. The browser covers the real map, bells, reduced motion, keyboard focus, all six travel directions and music through all seven Jungle and Arctic scenes.
- Scenery reactions and sounds: run `node --test tests/reactions.test.js tests/sceneSounds.test.js tests/sceneryRecordings.test.js tests/visitorSounds.test.js tests/audioLevels.test.js`. After changing a sound or a cut in `scripts/scenery-recordings.mjs`, regenerate it with `npm run audio:analyze -- --preserve-existing --sounds=<names>` first, then retime its entry in `src/scenes/reactions.js`. A new moving part needs both a `data-part` in the drawing and an entry there.
- Celebrations: run `node --test tests/events.test.js tests/audioLevels.test.js` and `npx playwright test e2e/events.spec.js --project=desktop --project=phone-landscape`. After changing `src/audio/eventSounds.js`, regenerate with `npm run audio:analyze -- --preserve-existing --sounds=<names>`. Inspect new drawings at rest, during the reaction, with reduced motion, and in their scene.
- Trial or access changes: run `node --test tests/editions.test.js tests/pwa-access.test.js`, `npm run test:e2e:pwa`, and `npm run build`. Use [PWA release setup](pwa-release.md) for hosted payment, email, and device checks. The browser suite uses a mock account service.
- Practice room: run `node --test tests/guidedPractice.test.js tests/practice.test.js tests/practiceComposition.test.js tests/audioEngineOwnership.test.js` for guided exercises, onset windows, canonical voicing, and transport ownership. Select the relevant `e2e/guided-practice.spec.js`, `e2e/practice.spec.js`, `e2e/practice-timing-regressions.spec.js`, and guide checks for real controls. Use compact touch when changing hit areas.
- Setup, guides and discovery: `node --test tests/learning.test.js tests/caregiverHelp.test.js tests/parentGuide.test.js` and `npx playwright test e2e/learning.spec.js e2e/parent-guide.spec.js e2e/guide-overhaul.spec.js --project=desktop --project=phone-landscape`. Use `page.clock` for active-time rules instead of waiting several real minutes.
- Gesture sequences and guide previews: `node --test tests/gestures.test.js tests/guideDemonstrations.test.js` and `npx playwright test e2e/gestures.spec.js e2e/guide-demonstrations.spec.js --project=desktop --project=phone-landscape`. These inspect contact/release timing, overlapping chord ownership, shared controls, stage progression, silence, and isolated preview settings. When changing a shared game view, also run the relevant real Settings, metronome, or practice browser checks.
- Text and languages: run `node --test tests/i18n.test.js` and `npx playwright test e2e/language.spec.js --project=desktop --project=phone-landscape`. After adding, changing or removing English text, follow the translation check in [AGENTS.md](../AGENTS.md#translation-check); `npm run i18n:missing` and the Node test both fail while a message is missing or unused. Check long languages (German, Greek) and Arabic at compact landscape size.
- Visual editor: use `npm run test:editor`.
- Release gate: `npm run test:e2e:release` runs desktop and compact landscape touch. `npm run test:production` builds and checks the production service worker and offline behavior. `npm run test:e2e` additionally includes portrait emulation.

Install Chromium with `npx playwright install chromium`. On Linux, Playwright may require its browser system dependencies; use `npx playwright install --with-deps chromium` in CI or an appropriate Linux environment.

For pitched autoplay, compare sampler durations in seconds with the owned event's articulation gate applied. Movement colour can scale authored accents within the documented bounds; keep rhythm, note count, canonical pitches and event ownership exact. Responsive preview assertions should wait for the resized canvas and read related bounds together in one browser evaluation. Before probing coordinates for native gestures, wait for finite instrument-entry transitions with `waitForInstrumentSettling` from the shared browser fixtures.

The Playwright configs use fixed local ports. Production checks require a fresh build and a free production-preview port; do not run a second runner against the same `test-results/production` output at the same time. Failed browser runs retain traces/screenshots under ignored `test-results/`.

## Test coverage boundaries

- Node tests own exhaustive data, musical range, fingering, storage-policy and resource-ownership cases. Keep the full key/role/tier matrices; avoid repeating the same assertions in feature-specific files. `music.test.js` owns authored-library variety, `settings.test.js` owns catalog defaults, and the guitar/ukulele suites own canonical string fingerings.
- Development browser tests own real controls, native gestures, audio output and React integration. Similar Node and browser cases can protect different boundaries: a mocked resource test cannot establish that a native source actually ends or that touch input releases it.
- `scene-composition.spec.js` owns the nine-size geometry matrix for regular objects and both visitor tiers, including minimum, maximum, near-square and very wide landscapes. It supplies its own viewports and runs once in the desktop project. It checks 44px targets, doorway/path joins, and visibility/reachability inside the actual world with an instrument panel open. The other scene and layout suites retain desktop and touch interaction checks. Run the matrix with `npx playwright test e2e/scene-composition.spec.js --project=desktop`. Failure screenshots and traces supply diagnostics; the matrix does not write unasserted screenshots on successful runs.
- The dedicated production offline case owns exhaustive browser decoding of the bundled recordings. Every production offline/update/retry case verifies all recording bytes against the local SHA-256 hashes and confirms service-worker delivery, then exercises real playback. Development startup tests separately cover failed-load retry and subsequent manual play; they do not decode the entire recording bank a second time.

Development checks use two isolated browser workers, with tests within each file kept serial. Production worker/update checks remain serial. Audio observation windows must still use the real audio clock; use transition completion or retrying geometry assertions instead of fixed sleeps for layout. When observing several already-playing outputs, sample them together for the full observation window rather than waiting once per instrument.

- The shipped game hides the flute (`FEATURE_FLAGS.flute=false`). Browser tests use instruments the game offers. Tests of the retained flute implementation set `test.use({fluteEnabled:true})` from `e2e/fixtures.js`, which turns the flag on for that test only.

## Change boundaries

- Keep authored musical patterns and deterministic voicing in `src/data/` and `src/utils/`. Random draws may select supported progression and motif states; do not replace authored phrases with random individual notes.
- Keep audio scheduling and resource ownership inside the existing audio engine. Reuse the shared transport and stop/release paths for every input surface.
- Preserve family and settings storage formats, per-child isolation, and retry behavior. Treat failed reads as errors, not empty data.
- Keep optional learning suggestions non-blocking. Count time only during focused, visible landscape play outside dialogs; never open a suggestion automatically.
- Keep decorative artwork changes in the existing scene assets/styles, and inspect responsive layouts on desktop and compact landscape touch.
- Do not claim device, browser, accessibility, audio-latency, or release compatibility from Chromium emulation alone.

For the design context see [architecture](architecture.md) and [storage and updates](storage-and-updates.md). See [release validation](release-validation.md) before interpreting gate results.

Repository skills package recurring workflows: [instrument work](../.agents/skills/farmjam-instrument/SKILL.md), [visual editing](../.agents/skills/farmjam-visual-editing/SKILL.md), and [release checks](../.agents/skills/farmjam-release/SKILL.md). They point to these shared references rather than duplicating the architecture.
