# Report: executor-4, Slice 4 (obraz-obozu)

**Status:** done with concerns (two small repeats left unmerged, outside the slice's *Change*).

## Commit and files

`3f6d0b3d7` feat: :sparkles: work out who stands where on the camp picture and draw figure layers on a canvas (not pushed).

| File | added | removed |
|---|---|---|
| src/browser/view/camp-figures.ts (new) | 272 | 0 |
| src/browser/view/figure-canvas.ts (new) | 65 | 0 |
| src/browser/view/standing-strip.ts | 5 | 41 |
| tests/view/camp-figures.test.mjs (new) | 353 | 0 |
| tests/view/figure-canvas.test.mjs (new) | 75 | 0 |
| tests/view/waiting-character.test.mjs | 8 | 3 |

## For the next slices (the interface)

- `readCamp(memory, state, screen, nowMs)` with `screen` = `"entered" | "shown" | "hidden"`, starting from `NO_CAMP_MEMORY`.
- `campFigures(memory, nowMs, { reducedMotion })` returns `{ id, archetypeId, gear, place, x, y, faces, movement, held, ms, stopped }[]` in the order of the team; `[]` after a hidden reading. Draw order by `y` is the drawer's.
- `movement` is a `Movement`: a described one (work, `CAMP_SITTING`) or a sheet one (`run` and `stand` of the walk), which the drawer lays with `readyFrame` from the `idle`/`run` columns of `SCENE_MAGES`; `ms` counts from the start of the movement or of the walk's leg.
- `drawLayers(pen, layers, pictures, left = 0, top = 0)` sets `imageSmoothingEnabled = false` and leaves the pen with no transform.

## Checks

- Tests first: `npm run build`, then `node --test tests/view/camp-figures.test.mjs tests/view/figure-canvas.test.mjs` on empty stubs: the cases failed on their assertions (25 listed as failing; "a reading leaves the game state as it was" and "stays inside the picture" pass trivially on an empty result). The exit code was not captured (piped). "a walk goes on across readings" was in this run too.
- First run on the code: one failure, "a lighting by the spell walks only where it takes sticks" (actual 159, expected 130): the test set the branch in the wrong field of `skills`. Fixed in the test (`skills.flameSpell.ranks.cleanFlame`), then passing.
- `npm run build` exit 0; `npm run typecheck` exit 0.
- `node --test --test-concurrency=2` on camp-figures, figure-canvas, standing-figure, waiting-character, weapon-hand: exit 0, 50 of 50. After the last edit (a quotation in a test comment), camp-figures alone: exit 0, 18 of 18.
- `npx eslint` on the six changed files: exit 0. `npx prettier --check`: clean.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 26 errors, none names a file of this slice; `waiting-character.test.mjs` is no longer named. On the base `98815f93c`: exit 1, 27 errors, the same per file plus that one. The 26 are in camp-picture, character-screen, headquarters-screen, scene-picture, tutorial-picture and tutorial-skills-window tests.
- Not run: `tests/quality` (the size test among them). Not in *Checks*; the files are 272 and 353 lines, under the thresholds of D-425 by reading. My direct call of `eslint-size-rules.mjs` with wrong arguments failed (exit 2) and shows nothing.
- No mutation run: the testing guidelines adopt the tool for `simulation` only; checked by reading.

## Own-work check

Requirement most likely missed: the mark agrees with the line „praca stoi” and is not read from its words. One-off script over every stop kind and cause, with and without a camp program, with and without an action under way, with and without a dish: 80 cases, 0 mismatches against `campLine(...).includes("praca stoi")`.

## Walk

No user-visible behaviour changes: the new part is used by no screen yet, and the strip draws by the same calls (standing-figure tests pass). Not looked at in a browser.

## Choices (way rejected; cost if wrong)

- `screen` is given by the caller; a fresh or hidden memory also counts as nothing to compare with (rejected: deriving "entering" from the memory alone, which misses a leave and return between two readings; cost: the later slice must pass `"entered"` on each entering of Siedziba).
- Reduced motion is a setting of the query, not of the reading; `ms` is 0, the first image as the plan says, although `movementImage(movement, null)` would give the `still` image (pass `ms`, not `null`).
- A walk under way ends at once where no action is under way any more (the character is at its place and sits), and goes on where a new action that takes nothing from the chest starts. Rejected: finishing the walk with no action, which would walk against the line „praca stoi”. Cost: a jump of at most 3 s of walk in that rare case. No sentence of the plan or task settles it.
- A character that comes to the camp with an action under way, on a reading other than the first after an entering, walks (its action was not under way in the reading before).
- A freed place: the lowest free number goes to the newcomer.
- Points of further rounds are clamped to the picture; walking points are rounded to whole pixels.

## Other places that state what changed

- Searched `TURNED`, `drawStanding`, `standing-strip` over `src`, `tests`, `guidelines`, `foundations`, `scripts`, `.claude`: the only statement found is the row of `standing-strip.ts` in `guidelines/coding-browser-module.md:136`, which still holds. The new files are claimed by `src/browser/view/**` in the part map. Nothing changed.
- `campDrawing` (`src/browser/view/camp-picture.ts`) stays in use by the strip; not touched.
- Repeats named, not merged (their sources are outside the *Change*):
  1. `workStands` in `src/browser/view/camp-figures.ts` repeats the condition of `campWork` in `src/browser/view/camp-lines.ts` (a stop with nothing under way, save hunger with no food and no camp program). A change of one without the other makes the mark disagree with the line. Merge: export the condition from `camp-lines.ts` and use it in both.
  2. `targetOf` in `camp-figures.ts` repeats the item branch of `doingOf` in `src/browser/view/scene-picture.ts` (camp actions name no resource, so that branch is left out).

## Reaches beyond the dispatch

D-447, D-1002, D-1004, D-1690, D-1691 (entries, for the quotations of the tests); `item-target-pick.ts`, `scene-picture.ts` (`doingOf`), `scene-sprite.ts`, movement data, `sim/types.ts` (camp types), `loop-state.ts` (`isAtCamp`), `tests/sim/camp-fixture.mjs`, `standing-figure.tsx`: to build on what exists. `.the-way/task-cycle/change/slice.md` as the method names it.

## Working copies

`.runs/executor-4/stops.mjs` (the own-work script) and `.runs/executor-4/base` (worktree of `98815f93c` for the foundation check). Both removed, the worktree with `git worktree remove --force` and `git worktree prune`, then `.runs/executor-4/`. Short-lived output files under `.runs/` and `/tmp` were removed.

## Unread material

- `guidelines/styleguide-browser-view.md` (170 KB): read only the opening, parts of the roles and the sections of the screens Siedziba and Postać. The slice has no style and no screen.
- `guidelines/testing.md`: read whole save "Not tested on purpose" and what follows it; part of it was read after the commit.
- `walkthrough.md`, `ui_check.md`: not read, no screen or behaviour a user sees changes.

## Searches not found or unclear

none

## Addendum: the two repeats merged, as the orchestrator asked

**Status now: done.** This replaces "done with concerns" and the "Repeats named, not merged" item above.

Commit `9e597a84b` refactor: :recycle: take the stopped work and the target of an action from their source files (not pushed).

- `src/browser/view/camp-lines.ts` (changed outside my *Change*, +19 -6): exports `workStands(state, characterId)`; `campWork` tells „głód” from „praca stoi” by it.
- `src/browser/view/scene-picture.ts` (changed outside my *Change*, +8 -5): exports `targetOf(action)`, both branches (resource and item); `doingOf` uses it.
- `src/browser/view/camp-figures.ts` (+5 -21): imports both; its own copies are gone.

No change of what either screen shows is intended: same conditions, same order.

Checks: `npm run build` exit 0; `npm run typecheck` exit 0; `node --test --test-concurrency=2` on camp-lines, camp-figures, scene-picture, waiting-character: exit 0, 118 of 118; `npx eslint` on the three files exit 0; prettier left them unchanged; `foundation_check.py`: 26 errors, as before this commit. The one-off script of the own-work check was not run again (removed); the mark and the line now call the same function.
