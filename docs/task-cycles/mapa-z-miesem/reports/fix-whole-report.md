# Fix of the review of the whole change

**Status:** done

Reviewed head c59f9109f; head after the fix 35a2a7c4b. Nothing pushed.

## Findings

| Finding | Verdict | How, and the check that shows it |
|---|---|---|
| Blocking 1 (two *Rejected* fields cut) | fixed | In D-133 and D-19 the cut sentence is whole again ("the player would not read how / many game minutes...", "the player would write that condition / without seeing the number it compares"), and each added clause stands, word for word, at the end of its field. `git diff c59f9109f..HEAD -- foundations/decisions.md` shows the four lines; `foundation_check.py` 0 errors. |
| Minor 1 (`guidelines/testing.md`, versions up to 49) | fixed | The sentence now also says that the reader treats a journey of version 50 as one of the current version. The same statement in the comments of `tests/sim/saved-game-documents.mjs` (`JOURNEY_DOCUMENTS`) and `tests/sim/carried-fields-fixture.mjs` (`withJourneys`) is changed with it. |
| Minor 2 (no full document with a stew the reader takes to the chest) | fixed | `goingOn` in `tests/sim/saved-game-documents.mjs` puts 1 stew into the map run's backpack. A one-off probe carried each full document with such a stew with `carriedSave`: `kind` carried, chest stew 3 (2 held before), `lost` empty, in the three documents it picked (names below). `carried-journey.test.mjs` reads `DOCUMENT` and `WITH_JOURNEY` of the fixture, not these documents, so its count of 19 things does not change. |
| Minor 3 (two new colours) | contested, left | The colours come from the grids the task names ("Ikony", point 9, `ikony.py`) and the human chose the icons (question 8, "Source: autor, 2026-12-30, a"). Changing them would change a picture the human accepted. The reviewer would keep them too. |
| Minor 4 (86 % in `loop2-balance`) | fixed | 86 % to 84 %, and the opener's best share 91 % to 68 %; 29 % stays. Read from the result file of run 53080730621 (artifact `progression`): `Las — rozstaje, 84 %, opener Las — głębiej 68 %, with the opener's character 29 %`. One copy edited the same way as the other; `git diff --no-index` of the two: no difference. |
| Minor 5 (long or uneven comment lines) | fixed | Rewrapped in `body-row.ts`, `tile-list.ts`, `catalog-lines.ts`, `rule-editing.tsx` (the comment of `fedCopyNote`, which I took to be the note comment meant) and `map-checks.ts`. Comments only; Prettier and ESLint exit 0. |
| Minor 6 ("the log first") | fixed | `scene-timeline.ts`: "still pictures, in the order of the drawing." |

## Commits

- 9e2313743 docs(foundation): restore the two cut Rejected sentences of D-133 and D-19
- 4d9df24aa test(saved-game): hold a stew in the backpack of a run and say how a journey of version 50 is checked
- 9e5f0b2d2 docs(skills): give the measured shares of Las — rozstaje and its opener
- 35a2a7c4b style: wrap the comments of those fed and name no log of the lynxes

12 files: `decisions.md` +4/-4; each copy of `loop2-balance` +2/-2; `testing.md` +2/-1; `map-checks.ts` +2/-2; `body-row.ts` +2/-1; `catalog-lines.ts` +4/-3; `rule-editing.tsx` +4/-1; `scene-timeline.ts` +1/-1; `tile-list.ts` +3/-2; `carried-fields-fixture.mjs` +1/-1; `saved-game-documents.mjs` +3/-2.

## Checks

| Command | Result |
|---|---|
| `npm run build` | exit 0 |
| `python heavy.py -- node --test --test-concurrency=2 --test-reporter=dot <files>` | exit 0; run on the content that was then committed |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 3 tests, OK |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors, before and after the commits |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `prettier --check` on the changed `.ts`, `.tsx`, `.mjs` | exit 0 |
| `eslint` on the same files | exit 0 |
| `git diff --check` | exit 0 |

The files of the node run: every `tests/sim/carried-fields*.test.mjs`, `carried-version-groups`, `carried-versions`, `carried-journey`, `journey-size`, `saved-game-fed`, `saved-game-journey`, `saved-game`, `feed`; `tests/view/body-row*`, `furnace-status`, `over-limit-lines`, `mushrooms-dish`, `stew-dish`, `fed-group-words`, `fed-terrain`, `furnace-terrain`, `terrain-drawing-numbers`, `tile-list`, `catalog-lines`, `extraction-words`, `fed-map-lines`, `maps-who`, `order-page`, `gone-part-lines`, and every view test that imports `scene-timeline-fixture.mjs`.

Not run: the full set and `tests/quality` (the CI run on the request gives them); StrykerJS (no rule of the game changed). Test files that only cite `decisions.md` in comments or lines `decision:` were not run; `foundation_check.py` compares those quotations. No check took over 15 minutes, and no measurement is left to the orchestrator.

**Own-work check:** the requirement most likely missed is "change nothing of their meaning beyond restoring it". A word diff of `decisions.md` against the parent of 2b1479352 shows the two clauses of that commit for D-133 and D-19 as additions at the ends of their fields; the restored sentences show no change against the parent.

## Other places that state what changed

- Versions that hold no journey: searched `bo wersje do`, `earlier version holds no journey`, `current version alone` over `src`, `tests`, `guidelines`, `foundations`, `.claude`, `.agents`, `README.md`. Found and changed the three places of Minor 1. `tests/sim/carried-document-50.mjs` already states it rightly.
- Shares of the cook on Las — rozstaje: searched `86 %`, `91 %`, `86 percent` in `.claude/skills/loop2-balance/SKILL.md` and `foundations/decisions.md`; only the two lines changed, and their copy.
- "the log first": searched `log first` over the same directories; one place, changed.

## Defects left uncorrected

None.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/skill/SKILL.md` and `template.md`: the handoff names `.the-way/elements/decisions/SKILL.md`, which does not exist.
- The artifact of run 53080730621, to confirm the figures of Minor 4.

## Working copies

`.runs/fix-whole/` in the task's worktree (edit, selection and probe scripts, the test log, the downloaded artifact): removed. The stew probe picked the full documents whose map run holds a stew, ran `carriedSave(structuredClone(doc), 1760000100000)` on each and printed the chest's stew and `report.lost`; its documents were "a run by the furnace of its map and a loop by one", "a run with those fed on its map and a loop with them" and "a run going on with unsaved changes of its copy and a loop".

## Unread material

`guidelines/styleguide-browser-view.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md` and `src/browser/AGENTS.md` were not read: the product code changed in comments only. `guidelines/coding.md`, `guidelines/testing.md`, the task, the findings and the review were read whole.

## Searches not found or unclear

- `.the-way/elements/decisions/SKILL.md` (above).

## Choices

- The stew goes into the derived documents (`goingOn`) and not into `DOCUMENT` of the fixture. Rejected: the fixture, which would move the counts of `carried-journey.test.mjs`. Cost if wrong: small, the documents of `JOURNEY_DOCUMENTS` and `WITH_JOURNEY` hold no stew.
- No assertion of its own for the stew: the finding asked for coverage by a full document, and the test of the fields carries each of these documents.
