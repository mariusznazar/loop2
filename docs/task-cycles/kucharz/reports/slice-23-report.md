# Slice 23 report: the lighting with the lantern on the scene

## Status

done with concerns

1. `tests/view/icons.test.mjs` fails: 44 pass, 14 fail. The same 14 lines fail on the slice base 5eaa364c6 (measured in a base worktree, the diff of the failing lines was empty), so this slice did not cause it. CI on the pull request would fail on it.
2. The grip of the slanted lantern differs from the row the handoff gave (see Choices).

## Commit and files

Commit 42aa3e203 (`feat: :sparkles: show the lighting with the lantern on the scene`) on task/kucharz, base 5eaa364c6. Not pushed. `git status` is clean.

| File | + | - |
| --- | --- | --- |
| src/browser/sim/data/movements-doings.ts | 4 | 0 |
| src/browser/sim/data/things-doings.ts | 5 | 0 |
| src/browser/view/scene-actions.ts | 1 | 0 |
| src/browser/view/scene-gathering.ts | 3 | 1 |
| tests/view/drawings-list.test.mjs | 1 | 0 |
| tests/view/lantern-scene.test.mjs (new) | 78 | 0 |

- `lanternCampfire` plays `strikeOverHearth` with `{ near: "lantern" }`; the flint lighting keeps the fire steel.
- The campfire is the goal of the action, and `lanternCampfire` is in `USES_BACKPACK` (the finding of the review of Slice 10), with a test.
- `tests/view/drawings-list.test.mjs` is outside the plan's Change list. Its expected row labels of the mage gained „Rozpal latarenką — ognisko”: the new play gives the drawings page a new row (required behaviour).
- In the Change list but not changed: `held-things.ts` (the label „latarenka” comes from the item's name, `drawings/clip-rows.ts:320`; `HELD_LABELS` is for things that are no item), `doing-movements.test.mjs` and `action-coverage.test.mjs` (both pass unchanged).

## Checks

All commands run in the task worktree, with at least 5 GB free.

| Command | Result |
| --- | --- |
| `npm test -- tests/view/lantern-scene.test.mjs`, before the code | exit 1: 4 of 4 fail (movement not set, no lantern picture, goal `stays`, dust effect where none is expected) |
| `npm test -- tests/view/lantern-scene.test.mjs` | exit 0, 4/4 |
| `npm test -- tests/view/held-things.test.mjs`, with the handoff's grip | exit 1, 4/5 (the lantern's grip is a transparent pixel) |
| `npm test -- tests/view/held-things.test.mjs` | exit 0, 5/5 |
| `npm test -- tests/view/doing-movements.test.mjs` | exit 0, 9/9 |
| `npm test -- tests/view/weapon-hand.test.mjs` | exit 0, 12/12 |
| `npm test -- tests/view/scene-figure.test.mjs` | exit 0, 29/29 |
| `npm test -- tests/view/action-coverage.test.mjs` | exit 0, 1/1 |
| `npm test -- tests/view/drawings-list.test.mjs`, before the list update | exit 1, 34/35 |
| `npm test -- tests/view/drawings-list.test.mjs` | exit 0, 35/35 |
| `npm test -- tests/view/icons.test.mjs`, head and base | exit 1, 44 pass, 14 fail on both |
| `npm test -- tests/view/scene-picture.test.mjs`, `furnace-work`, `drawings-page`, `drawings-unit` (one file a run), with the first grip | exit 0: 88/88, 6/6, 13/13, 30/30 |
| `npm test -- tests/sim/content-identifiers.test.mjs` | exit 0, 6/6 |
| `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` | exit 0, 2 tests, before and after the commit |
| `python -B .the-way/elements/common/foundation_check.py`, after the commit | exit 0, 0 errors |
| `npm run typecheck` | exit 0 |
| `npx prettier --check` and `npx eslint` on the changed files | pass (prettier first warned on the new test, fixed with `--write`) |

Not run:

- the full gate `npm test`, left to CI as the common handoff says;
- Stryker: in `sim` the change is data only.

No command took more than 15 minutes.

## Own work

The diff was checked with the commands above and read against the coding, testing, browser-module and styleguide guidelines. No finding beyond the ones in this report.

## Walk of the running product

Windows 11, headless Chromium (playwright-cli 0.1.22), local start at https://127.0.0.1:65394, desktop 1280x720; phone 360x740 with touch. States were composed with the simulation's functions and sent by `PUT /api/saved-game`.

| # | Case | What was seen | Verdict |
| --- | --- | --- | --- |
| 1 | Mage makes a lantern on the map, enough energy | backpack „1 × latarenka”, sticks and fibre gone, the casting practice +1, chronicle „Wytwórz — Latarenka” | pass |
| 2 | The same, too little energy | „brak energii natury: 26 z 40”, „Wykonano 0×”, 6 sticks and 2 fibres untouched | pass |
| 3 | Page reloaded | „1 × latarenka” still there | pass |
| 4 | Cook in fibre clothing lights a campfire on the map | kneels over the hearth, lantern in the near hand (straight and slanted), dry grass in the far one, cap in place of the scarf, cook figure on the map scene | pass |
| 5 | Craftsman, the same | the same movement with the lantern | pass |
| 6 | Attack during the lighting (Las — głębiej) | „Walczy z wilkiem”, chronicle „Napada wilk”, sticks not spent | pass |
| 7 | Lantern burns out | chronicle „Latarenka zgasła”, the lighting still finishes, no lantern left | pass |
| 8 | Cook lights a campfire at the camp (absence) | lantern tile „300/360 min”, sticks 8 to 6 | pass |
| 9 | Mage makes a lantern at the camp (absence) | „zrobione latarenki ×1”, chest tiles 300/360 and 360/360 | pass |
| 10 | Mage at the camp without energy (absence) | „praca stoi: brak energii natury”; report „praca stała 10 min: brak energii natury”; ingredients untouched | pass |
| 11 | Mage's camp program [lighting with the lantern, eat a berry] | passes the lighting over and eats; sticks and lantern untouched | pass |
| 12 | Cook's sentence on Postać (tab Umiejętności) | „Kucharz jeszcze nie gotuje. Potrawy dojdą w jednej z następnych zmian gry.” above the trees | pass |
| 13 | Phone: before and at the meeting | „Ktoś tu jest” on the page of Las — głębiej; band „Poznano: kucharz.” with the cook on the scene; `phone-measure.js` on the meeting: no sideways scroll, no scrolling frames, no text over a frame, no touch area under 48 px | pass |
| 14 | Side observation | the meeting needs the entrance tile revealed by exploration: with no exploration in the program, 7 minutes passed with the character waiting at the entrance and no meeting. Guess: intended or older than this slice, not checked | observed |

Screenshots, in `.runs\show\`:

| File | Shows |
| --- | --- |
| slice-23-kucharz-latarenka.png | enlarged: the cook in the cap, lantern straight and slanted |
| slice-23-kucharz-scena.png | the scene, the cook lighting with the lantern |
| slice-23-rzemieslnik-latarenka.png | enlarged: the craftsman with the lantern |
| slice-23-rzemieslnik-scena.png | the scene, the craftsman lighting with the lantern |
| slice-23-postac-kucharza.png | screen Postać with the sentence that the cook does not cook yet |
| slice-23-oboz-po-nieobecnosci.png | camp cards after an absence, the mage made one lantern |
| slice-23-telefon-ktos-tu-jest.png | phone 360 px, map page with „Ktoś tu jest” |
| slice-23-telefon-spotkanie.png | phone, the band of the meeting and the cook on the scene |

What I did not check:

- the camp lighting and making by live ticking (seen through absence only);
- the craftsman lighting at the camp;
- the phone layout of the lighting scene, also the styleguide's rule that a figure stays readable on a phone at night;
- reduced motion, Firefox, Edge;
- the label „latarenka” on the drawings page in a browser;
- „Zabierz”, „Wynieś”, „Wyrzuć” with a lantern and the greyed reasons of other archetypes (outside this slice's goal).

No requirement of the slice is left to a later slice.

## Reach beyond the dispatch

Read, not changed, to compose the walk states and to check other places: the map data, the meeting and revealing events, `game.ts`, `loop.ts`, the camp, program and branch modules, `types.ts`, `items.ts`, test fixtures, `drawings/clip-rows.ts`, D-318 and D-720, and the walk and phone sections of the loop2-play skill and the UI check file.

## Working copies

All removed, checked with a listing of `.runs/`:

- `.runs\executor-23\` (walk scripts, shots, the base worktree `base`, removed with `git worktree remove --force` and `git worktree prune`);
- `.runs\executor-23-px.mjs`;
- `.runs\executor-23-lantern.png`.

The screenshots in `.runs/show/` are kept on purpose. The browser is closed and the local start is stopped. The product tools' own files under `.runs/local-start/` and `.playwright-cli/` were left.

## Other places that state what changed

- D-318 already names „Rozpal latarenką — ognisko” as walking to the campfire; D-720 holds as written.
- `view/scene-actions.ts` and the doc comment in `view/scene-gathering.ts`: updated.
- The comment of the movement in `movements-doings.ts` names only the flint lighting, though the movement is shared (it already was, with „Rozpal — piec”): left.
- `tests/view/drawings-list.test.mjs`: updated.
- `docs/task-cycles/kucharz/reports/drawing-figure-data.ts.txt` still gives the slanted grip (0,5): a record of the cycle, left.

## Unread material

None of the named material.

## Searches not found or unclear

None.

## Choices

- **Slanted grip (2,4) in place of the handoff's (0,5).** (0,5) is a transparent pixel of cell 1, and `held-things.test.mjs` requires a filled one. (2,4) is the nearest filled pixel of the handle, so the slanted lamp is drawn 2 px further back and 1 px lower than the drawing stage meant. In the browser it sits in the hand; on the craftsman the slanted lamp touches the ground. Rejected: repainting the approved drawing; (3,4) or (3,2). Cost if wrong: one data row. Guess on the cause: the drawing stage's report lists no run of `held-things.test.mjs`.

## Problems observed

- `tests/view/icons.test.mjs` fails 14 tests on the base and on the head; the first failure is `82 !== 80` in the tests of the icon credits. Observed: earlier commits of this task (198624f2f, 42e2056ff, c2725fd01, 817ca86c1) touch that test or `assets/icons/`, and `chef-toque.svg` and `lantern-flame.svg` are new since main. Guess, not verified: an added icon changed the credits and the test's numbers were not updated with it. It needs a fix before the pull request.
