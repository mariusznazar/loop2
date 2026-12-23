# Report — slice 6: today's standing, walking and bending go through the one place

**Status:** done

## Commits and files

- `16859adc` refactor: pick the character's movement in the scene from the data of movements (base `2173c9a8`)

| File | Added | Removed |
|---|---|---|
| `src/browser/view/scene-gathering.ts` | 8 | 28 |
| `src/browser/view/scene-movement.ts` | 3 | 0 |
| `src/browser/view/scene-picture.ts` | 37 | 17 |
| `src/browser/view/scene-timeline.ts` | 19 | 6 |
| `tests/view/scene-picture.test.mjs` | 54 | 11 |

## What changed

- The drawing carries `mage.doing: SceneDoing | null` (`{ kind, target, endMinute }`; `SceneDoing` stands in `scene-movement.ts`). `bending`, `bendFacing`, `bendingOf`, `bendFacingOf` are gone.
- `characterThing` asks `chooseMovement(MOVEMENTS, PLAYS, doing, way|place, ...)` and draws the sheet it names; where it says `turnsToProp`, the character faces `propSide(target)` (new, in `scene-gathering.ts`, names no kind).
- `badgeOf` and `doingOf` read one new `actionUnderWay(run)` for the condition (not waiting, in combat or ended), which `bendingOf` had repeated from `badgeOf`.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/scene-picture.test.mjs`, red (moved and new cases against an empty `doing: null` and `propSide` returning null) | 1 — 81 pass, 3 fail on their assertions: the bending case, the facing case, the new case of the doing. The "neither bends" case of „Wytwórz” and „Opatrz” expects false, so it passes against the stub too |
| same, after the change | 0 — 84 pass |
| `npm test -- tests/view/scene-timeline.test.mjs` (unchanged) | 0 — 31 pass |
| `npm test -- tests/view/scene-timeline-effects.test.mjs` (unchanged) | 0 — 33 pass |
| `npm test -- tests/view/scene-timeline-moments.test.mjs` (unchanged) | 0 — 25 pass |
| `npm test -- tests/view/scene-archetype.test.mjs` | 0 — 8 pass |
| `npm test -- tests/sim/content-identifiers.test.mjs` | 0 — 6 pass |
| also: `scene-movement`, `scene-memory`, `scene-view`, `gear-words` tests | 0 — 21, 13, 10, 9 pass |
| `npx eslint` over the five changed files | 0 |
| `npx prettier --check` over the five changed files | 0 |
| `npm run typecheck` | 0 |
| `git grep -nE "bendingOf\|bendFacing\|\.bending" -- src tests` | 1, prints nothing |

Not run: the full gate (the handoff forbids it; CI runs it), so the foundation check, the instruction-file check and the quality tests (size of files among them) did not run. `scene-timeline.ts` is 731 lines, under 800.

## Own-work check

Requirement: "No picture, frame or place of the game changes." `reports/slice-6-probe.mjs` (argument: repository root; needs `dist/` built) hashes everything `sceneAt` shows over every ordered pair of 31 states (gathering kinds by resource, other actions, waiting, combat, death, completion), with and without reduced motion, every 80 ms for 1.6 s: 35322 instants. Base `2173c9a8` and the change give the same hash `6805a5da…c4935f`. Positive control: with the turn to the prop removed from the built timeline the hash changed (`d2e8caaa…`), and went back after restoring the file. The probe compares the timeline's data, not pixels; the pixel comparison of the Constraints is the cycle's one comparison, not made here.

The first build of the base copy failed (exit 1: `scripts/build.mjs` looks for the compiler under the copy's own `node_modules`); its `tsconfig.sim.json` and `tsconfig.browser.json` were then compiled with the worktree's compiler, both exit 0.

## Walk

None: the change alters no behaviour a user sees; the scene shows the same data as before. No browser was used.

## Choices

- Until the scene draws a figure, the timeline tells `chooseMovement` that every described movement is lacked (`() => true`) and casts the result to `SheetMovement`. Rejected: a fallback branch for a described movement, which would repeat the rule of `chooseMovement` in code nothing reaches. Cost if wrong: the slice that draws figures has to replace both, the argument and the cast; if it replaced only the argument, the cast would hide a described movement from the type check.
- The end in the doing is `endMinute`, the action's own game minute. Rejected: a time already converted to milliseconds, which needs the pace and belongs to the slice that gives a movement its time.
- The turn to the prop is `propSide` in `scene-gathering.ts`, beside `PROPS`. Rejected: inline in the timeline, which would leave the test of facing to copy the lookup.
- The moved cases ask `chooseMovement` at the phase "place" over `sceneDrawing(...).mage.doing`; facing is `turnsToProp` then `propSide`. Same expected values as before.
- One case added: the doing's kind, target and end minute, and null while waiting, in combat and after death or completion.

## Other places that state what changed

Searched the repository without `.the-way` (`rg -U`, whitespace as `\s+`) for `bendingOf|bendFacing|mage\.bending`, "mage bends where", "bending where it gathers", "bending of the mage", `scene-gathering.ts`. Changed, all inside *Change*: the header of `scene-gathering.ts`, the comment of `characterThing`, the comments of the removed fields. Only hit left: the row of `scene-gathering.ts` in `guidelines/coding-browser-module.md:89`, a file table that states nothing changed here.

`goalOf` in `scene-actions.ts` still picks the mage's place by the kind of action; that is the place of walking, not the choice of movement, and outside this slice.

## Working copies

- `.runs/executor-6/base` (worktree of `2173c9a8`): removed with `git worktree remove --force`, then pruned.
- `.runs/executor-6/` (edit scripts, logs, probe): removed; the probe is kept as `reports/slice-6-probe.mjs`.

## Reach beyond the dispatch

- `src/browser/view/scene-actions.ts`, parts of `scene-memory.ts`, `namesResource`/`namesItem` in `rule-sentence.ts` and `item-target-pick.ts`, parts of `tests/view/scene-movement.test.mjs`: to see who reads the drawing's `mage` and how a target is read from an action.
- `scripts/build.mjs`, by search: to build the base copy.

## Unread material

- `guidelines/testing.md`: read the header, levels, rules up to the start of "Trust boundaries", the sections from "AI in tests" to the end. Of "Trust boundaries" (its two large tables of server and file boundaries) only the first lines; the slice touches no trust boundary.
- `guidelines/coding-browser-module.md`: whole but lines 46-79, rows of the file table.
- `guidelines/coding.md`: whole.
- The other files, ranges and entries the *Read* names: read.

## Searches not found or unclear

none
