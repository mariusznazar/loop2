# Report: slice 18, executor

**Status:** done with concerns

The three tests of the old scene are deleted in one commit, after the two missing requirements got their new home, as the orchestrator answered Q1 to Q3 of the first run (Q1 and Q2 as recommended, *Change* widened; Q3 accepted).

Concerns:

1. The order „frost over the tint” (`D-372`, „The frost lies over the layer of the tint”, `foundations/decisions.md:14021`) has no test. By the orchestrator's answer it belongs to the slice that draws the overlay (`stage-overlay.ts`), which checks it in the browser; the commit message says so.
2. `python -B .the-way/elements/common/foundation_check.py` still exits 1 with one error, outside this slice's *Change*: `tests/view/scene-frost-contrast.test.mjs:41`, a `D-271` quotation that stands in no binding sentence. It was there on the base.

## Files and commits

Commit `22846494`, `test: :fire: drop the tests of the old scene, each kept case in its new home` (base 0e916070).

| File | Added | Removed |
|---|---|---|
| `tests/view/scene.test.mjs` (deleted) | 0 | 2944 |
| `tests/view/scene-otulina.test.mjs` (deleted) | 0 | 211 |
| `tests/view/scene-archetype-figure.test.mjs` (deleted) | 0 | 169 |
| `tests/view/scene-timeline.test.mjs` | 16 | 0 |
| `tests/view/scene-view.test.mjs` | 14 | 3 |
| `tests/view/body-row-motion.test.mjs` | 1 | 1 |
| `tests/view/world-area.test.mjs` | 1 | 1 |

- `scene-timeline.test.mjs:246`: new case, no walk at „Otul”, „Wyczuj — stick”, „Odnów — club”, with the long `D-318` line.
- `scene-view.test.mjs:233`: asserts `var(--text-strong)` on the icon of the flying plaque, with the `D-365` line; the helper `computed` is split out of `filterOf`.
- `scene-view.test.mjs:309` (pause): the `D-122` line.

No product code changes.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/scene-timeline.test.mjs` | 0 | 31 pass |
| `npm test -- tests/view/scene-view.test.mjs` | 0 | 10 pass |
| `npm test -- tests/view/body-row-motion.test.mjs` | 0 | 9 pass |
| `npm test -- tests/view/world-area.test.mjs` | 0 | 20 pass |
| `npm test -- tests/view/scene-timeline-effects.test.mjs` | 0 | 33 pass (first run, file unchanged since) |
| `npm test -- tests/view/scene-timeline-moments.test.mjs` | 0 | 25 pass (first run, file unchanged since) |
| `npm test -- tests/view/scene-host.test.mjs` | 0 | 43 pass (first run, file unchanged since) |
| `npm test -- tests/view/scene-host-failures.test.mjs` | 0 | 32 pass (first run, file unchanged since) |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 1 error (concern 2); no report names a file of *Change* (8 errors on the base, 7 of them in `scene.test.mjs`) |
| `prettier --check` on the four changed test files | 0 | |
| `eslint` on `scene-timeline.test.mjs` and `scene-view.test.mjs` | 0 | |

The two new checks were seen failing once, the product broken for a moment and restored with `git checkout -- src` before the commit:

- `goalOf` in `src/browser/view/scene-actions.ts` sending `wrap`, `sense`, `renew` to the clearing: `npm test -- tests/view/scene-timeline.test.mjs` exit 1, only the new case failing (30 pass, 1 fail).
- `color: var(--text)` on the plaques in `src/browser/run-screen.css`: `npm test -- tests/view/scene-view.test.mjs` exit 1, only the page-elements case failing (9 pass, 1 fail).

Not run: the full gate and `progression` (the handoff forbids both). No check ran longer than 15 minutes.

## Own-work check

Requirement most likely not met: „every case that names Slice 10, 11, 12, 15, 16 or 17 stands there with the same requirement and its `decision:` line”. Check: a script that took each `decision:` line of the three old files and looked for it in the six new files and then in the rest of `tests/`, plus a reading of the six files case by case. It showed the two gaps (no walk at three actions; the colour on the plaque), both closed in this commit; the two mutations above show the new assertions catch them.

## Fate of each old case

`T` = scene-timeline, `E` = scene-timeline-effects, `M` = scene-timeline-moments, `H` = scene-host, `F` = scene-host-failures, `V` = scene-view (all `tests/view/*.test.mjs`). Numbers are the lines of the case's `test(`, the new ones as after the commit; the old ones as in the plan's table.

| Old case | New home | Note |
|---|---|---|
| scene 123 | T:60, T:152, T:179 | background picture: gone with the old element (spec: the canvas draws sky, ground, trees); its data is held by scene-picture:265 |
| 165 | T:60, T:133 | |
| 185 | T:133 | |
| 213 | V:185 | |
| 250 | V:215, T:413 | |
| 275 | T:88, T:100, T:108 | |
| 321 | V:61 | |
| 354 | T:108, T:363, V:309 | |
| 394 | V:61, V:334 | |
| 430 | V:334 | |
| 466 | V:112, T:445 | |
| 545 | T:133 | |
| 560 | T:169, T:191, T:214 | |
| 588 | T:273 | |
| 622 | T:262, T:225 | |
| 650 | T:225, T:214 | |
| 700 | T:376, T:393, E:176, M:308 | |
| 731 | V:281 | „starts empty” is not asserted as 0; a bar of its own is |
| 776 | removed; no walk on a redraw: T:287 | |
| 814 | Slice 22 | |
| 903, 933 | T:312 | |
| 963 | T:341 | |
| 984 | E:77, V:233 | |
| 1036, 1053 | E:117, E:128 | |
| 1081, 1109, 1132 | E:137, E:150, E:117 | |
| 1146, 1195 | E:157, E:176 | |
| 1243 | E:98, E:109 | |
| 1272, 1295, 1316 | E:198, E:207, E:215 | |
| 1410 | T:341 | |
| 1490 | E:536 (things), V:233 (page elements) | CSS layer order removed; frost over tint: concern 1 |
| 1552 | T:401, V:233 | |
| 1584, 1602, 1637, 1664 | M:392, M:402 and M:414, M:423, M:444 | |
| 1700 | removed | |
| 1715, 1747 | M:464 | |
| 1763 | T:119, T:108 | |
| 1785 | removed | |
| 1800 | V:309 | |
| 1874, 1895 | M:269, M:287, M:139, M:213, M:67 | |
| 1926 | M:92, M:139, F:449, F:493 | |
| 1985 | M:287, H:537 (flight, tint, walk) | dust, wolf and figure share `runsEnded`; creature and figure cut also at scene-memory:268-277 |
| 2074 | M:299 | |
| 2091, 2142, 2155 | M:67 and M:92, M:109, M:117 | 2142 „stays in colour”: T:363, V:309 |
| 2191, 2225, 2249, 2287, 2319, 2332 | M:139, M:176, M:195, M:213, M:242, M:308 | order of cold layer and specks against the tint: drawing side, the D-315 sentences no longer stand |
| 2377 | removed | |
| 2389 | Slice 22 | |
| 2450, 2509, 2537 | E:287 (and E:312), E:329, E:334 | |
| 2571, 2620, 2649, 2691 | E:346 and E:363, E:374, E:385, E:397 | |
| 2738 | E:427, E:442, E:455 | |
| 2822, 2858, 2919 | E:502, E:516, E:412 | |
| otulina 112, 135, 148, 160 | M:482 (and M:505) | |
| otulina 192 | T:246 | new |
| figure 107, 127, 146 | E:583, E:596, E:608 | |

`decision:` lines held by none of the six files but by another test: `D-320` solid `panel` (scene-badge-words, world-look), `D-132` (scene-picture). `D-317` „The scene shows no flash of its whole area” (case 2377) is held by no test, the case being removed by the plan's table. The `D-315` and `D-271` quotations of the old file stand in no binding sentence any more.

## Walk

The slice alters no behaviour a user sees: it changes tests only.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md`: named by the method for a slice.
- The old test files and the six new ones, whole: for the case-by-case check.
- `spec.md:53-83`; `plan.md`, the *Goal* lines of Slices 9 to 22: for the background picture of case 123 and which slice owes what.
- `foundations/decisions.md`, by search for the quoted sentences; `src/browser/view/scene-memory.ts` (`runsEnded`) and `src/browser/view/scene-actions.ts`: for case 1985 and the mutation.
- `tests/view/body-row-motion.test.mjs`, `world-area.test.mjs`: the two comments, added to *Change* by the orchestrator.

## Working copies

`.runs/executor-18/` (a probe script, its output and check logs; no worktree), made in both runs and removed. The two temporary edits of `src/` were restored in the worktree itself.

## Other places that state what changed

Searched `scene.test`, `scene-otulina.test`, `scene-archetype-figure.test` across the repository without `.the-way`, `.runs`, `node_modules` and `dist`. Found two comments, `tests/view/body-row-motion.test.mjs:469` and `tests/view/world-area.test.mjs:635`; both changed (outside the first *Change*, added by the orchestrator). No other place names the deleted files.

## Unread material

none

## Searches not found or unclear

- The plan's table gives case 123 the fate „moves: Slice 10” with the background among its parts, but the description of Slice 10 has no background picture and the spec replaces it with sky, ground and trees.
- The plan's table says of case 1490 that „D-315 no longer has” the order of CSS layers, while D-372 still states that the frost lies over the layer of the tint.
