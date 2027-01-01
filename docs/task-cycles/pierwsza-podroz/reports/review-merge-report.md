PASS 051a51407bf313dfad7ef972a51ec059db5eb812

Review of the reconciliation with `main` (merge `051a51407`, parents `48d6b4d4c` and `822823192`).

## Findings

**Critical:** none. **Important:** none.

**Minor**

1. `tests/view/journey-body.test.mjs:101-103`: the merge put the new test of the stew between the comment „Catches a row of those fed that reads the data of a map a journey does not have.” and the test that comment belongs to („a journey has no row of those fed”). The stew test now carries two „Catches” lines, the first untrue of it, and the test of those fed has none. Effect: a reader is told the wrong reason for a test; the assertions are right. Evidence: the file at the head. Mend: move the first line down to its test.

## What holds the two sides together

- **Saved game.** The version is 52. A probe on the built head carried main's documents of 51 (`DOCUMENT`, `HEADQUARTERS`, `WITH_JOURNEY` at `822823192`), main's 50, this branch's 50, and a document of this branch's own shape under 51. The strict load refuses each as `version`; the reader carries each with nothing lost and no rescue; what it gives is saved as 52 and loads again. The pace is „1×” for the documents of main and of 50; the branch's unreleased 51 keeps its own „2×”, which harms nobody. A journey in them ends as a return.
- **Frozen documents.** `DOCUMENT_OF_51` equals main's `WITH_JOURNEY` by value. `DOCUMENT_OF_50` without its journey equals main's document of 50. Both claims of the merger are true.
- **Those fed.** The places main made read `MAPS[run.mapId]` for them are guarded in a journey: `fed.ts` (main's own guards), `fed-lines.ts`, `fed-row.tsx`, `scene-picture.ts`, `terrain-picture.ts`, `tile-list.ts`.
- **Body row.** „w każdej krainie” and main's one sentence of the working dish both stand; the stew shows under health in a journey, and its damage is added in the fight code that map runs and journeys share.
- **Rule panel.** The note of the streak stays off in a journey, and on a map names those fed there.
- **Send cards.** D-1331 warns on „Wyślij na wyprawę” alone; the card of a journey takes no warning, as the task asks.
- **Drawing.** The order of icons (campfire, archetype, furnace, those fed) is the same as in main's code.
- **Lands and scene.** „Las — wykrot” belongs to the land Las by its region. Its temperature (−6 °C) and its stick, berry, moss and fiber lie within the bounds of that land, so D-1161 holds with no change, and the new map stands after the first maps of Las, so the scene of a journey stays.
- **Foundation.** Compared entry by entry with both parents: each of the 738 decisions that one side alone changed stands as that side wrote it. Only D-368 was changed by both, and it keeps the changed lines of both. The glossary and the styleguide carry main's changes in full. No identifier stands twice. The merge itself altered no decision.

## Declined to judge

- D-1330, D-1331 and the numbers of „Las — wykrot” and „gulasz”: main's own content, outside this task.
- „passa się zeruje” in the explanation of satiety in a journey: it stood before the merge, so it is no matter of the reconciliation.

## Checks run

| Check | Result |
|---|---|
| `npm run typecheck`, `npm run build` in a worktree of the head | exit 0, 0 |
| `heavy.py -- node --test --test-concurrency=2` on 34 named files (carrying and saved game, journeys, those fed, data, body row, drawing, tile list, scene, send card) | exit 0; 829 pass, 0 fail; under 5 minutes |
| `node --test` on `land-bounds`, `map-landscapes`, `journey-opening`, `scene-host`, on a fresh build of the head | exit 0; 89 pass, 0 fail. A first run used the `dist/` that stands in the reviewed worktree, which is older than the merge (version 51, no „Las — wykrot”), and failed; its result says nothing of the head. Whoever runs tests in that worktree builds first. |
| Probe of the saves and of the frozen documents | as written above |
| Script comparing the decisions of the base, both parents and the head | no unexpected entry |
| The 83 quotations on lines `decision:` of `carried-journey`, `carried-versions`, `journey-run` and `journey-body` against the decisions | all found |
| `foundation_check.py`, `check_instructions.py` | 0 errors each, exit 0 |
| Comparison of the two copies of `loop2-scene-art` | the same |

The merge changed no file of `tests/invariants`. The tests that carry the lines `save-version` and `saved-game-reader` were raised to 52 and gained version 51.

**Not run:** the whole `npm test`, whole `tests/sim` and `tests/view`, the sweeps `carried-sweep-*` and `tests/quality` (limits of the handoff; CI runs them); browser tests and any look at a screen (the handoff allows no browser). So the merger's browser results, its one timeout included, are its claim and not verified here. The merger made no walk and says so.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- Main's diff of `src/browser/sim` and part of `src/browser/view`, and `body-row`, `send-card`, `send-lines`, `rule-panel` of the head against main: to see whether main's new reads meet a journey.

## Working copies

- `.runs/review-merge/` in the reviewed worktree: the worktree of the head is removed, its junction first; the folder with the probe and logs is removed too.
- **Remainder, for the human to delete:** `the system temporary folder` (a copy of main's `tests/sim`) and, in `the system temporary folder`, the files `main50.mjs`, `m50.mjs`, `m51.mjs`, `a`, `b`. A guard of the machine refuses to an agent the deletion outside the project. They hold only files of this repository and lists of their names.

## Unread material

- `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `guidelines/coding-simulation-module.md`, `foundations/glossary.md`: read only where main or the merge changed them.
- Main's diff of `src/browser/view`: read for the files named above and for `rule-editing`, `status-row`, `scene-timeline`, `knowledge-facts`; the rest not read.
- The two frozen documents: compared by value, not read.

## Searches not found or unclear

none
