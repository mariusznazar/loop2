FAIL 6f82141d039e5cc7714d4db50eb80ac21175faf4

# Review of slice 4 — saved game version 35 with the furnace

Range `ca455e5c..6f82141d`; HEAD confirmed `6f82141d`; `.the-way` at the pinned commit `bc3ad67e`.

Counts: 1 blocking (Important), 1 Minor, 0 out of scope.

## Important

### I-1. The strict load refuses a well-formed save for a number above a limit of the balance data (embers)

- **Place:** `src/browser/sim/saved-game.ts:1541` (`furnace`): `if (emberMinutesLeft > (minutesLeft > 0 ? 0 : FURNACE.emberMinutes)) refuse();`; `guidelines/coding-saved-game.md:173-174` ("minut żaru pieca jest najwyżej tyle, ile piec trzyma żar (D-995)").
- **What is wrong:** `FURNACE.emberMinutes` is a starting number of the game's data (D-995: "These numbers stand in the data ... and are starting values"). The load compares the save with it.
  - D-386: "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted"; the load admits every state the game's own functions make (violates: "a game state made by the game's own functions in a play that the load refuses").
  - D-213: the load "loads as it stands a well-formed game state that today's rules and data of the game would not make"; a further refusal "takes a change of this decision"; its example of a violation is "a new refusal of a well-formed game state that the load gains with no change of this decision". No slice of the plan changes D-213 or D-386.
  - The guideline's own rule "Odmowa zamiast wyjątku" gives as **Bad**: refusing a well-formed document "za liczbę ponad limitem z danych"; `guidelines/testing.md`, "Trust boundaries", says the same. The sentence this change adds to the guideline contradicts the paragraph above it (`coding-saved-game.md:109`, limits of balance are kept at the move).
- **Why it matters:** a later retune of the embers downward, with no raise of the version, makes the load refuse saves the game itself wrote. The reader then takes over: the manual map run and every earning loop of the player end. Probe: a save with 60 ember minutes loads; after `emberMinutes` is set to 45 the same save is `shape`, and `carriedSave` returns `rescued: true`, `outingEnded: true`, `run: null`, `loops: {}`.
- **Mandated by the plan** ("embers at most 60"), and it is still a defect: the plan carries no change of D-213 or D-386 that would allow it. The executor's concern 1 states the same conflict.
- **Fix:** drop the upper bound and keep "0 while the furnace burns" (an agreement of fields of one document, which D-213 allows); correct the clause of the guideline. The goal of slice 27 also asks for a test that the load refuses "embers over their bound", so that sentence of the plan has to change with it. The other course is a human's change of D-213 and D-386.
- **Evidence:** `reports/review-4-probe.mjs`. Run it from a directory two levels under the worktree root (`.runs/<dir>/probe.mjs`) after `npm run build`, with `node`.

## Minor

### M-1. The load also compares the furnace's tile with today's map data

- **Place:** `src/browser/sim/saved-game.ts:1538`.
- A furnace on another tile of the map is well formed, and the simulation follows the tile the state holds (`world.ts` reads `furnace.at`; only `run.ts` reads the data's tile, at the start of a run). By the wording of D-213 this is a state "today's data would not make": moving a furnace without a raise of the version would end the runs of saves made before. The closest precedent the task names, the figure on a fixed tile, is loaded without that comparison (`archetypeFigure`: on the map only).
- Minor and not blocking: the load already reads the layout of the board from the data (`tiles`: dimensions of the map), the plan and D-993 give one fixed tile, and a map's furnace is not a balance limit. `onMap(read.at)` would be the lenient form, if I-1 is decided by the rule and the same is wanted here. The check of null exactly on a map without a furnace I accept as the shape of the run.

## Checked and found as claimed

- Version 35; `furnace` is a required key of both the manual run and a loop's run; absent, another shape, extra key, off-map or null `at`, non-integer, string, NaN and huge minutes are all `shape`, with no exception thrown (probe).
- `DOCUMENT_OF_34` is deeply equal to `DOCUMENT` of the fixture at the merge base `3bbc8265` (version 34, no `furnace`); it is in all the lists of older versions and in the fields test.
- The reader reads no furnace: the runs end (D-206, D-546), so the carrying needs nothing new.
- Executor's concern 2 ("no slice holds the refusals on a map with a furnace") is not so: the goal of slice 27 holds them. Refusals on a map without a furnace are the goal of slice 5. This range itself has no test of a refused furnace; the plan splits it so.
- Executor's concern 3 holds: an action that lights a furnace at embers must set `emberMinutesLeft` to 0, else the load refuses the game's own save (the "0 while burning" check). A note for slices 12 and 16.
- Changed invariant tests: `tests/sim/carried-versions.test.mjs`, `tests/sim/carried-fields.test.mjs`, `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs`. The changes follow the raise of the version and weaken nothing.
- Walk: none, and the judgment agrees with the change (a user sees only the existing carrying of an older save).
- No reserved choice; no screenshot among the commits.

## Declined to judge

- None.

## Checks

| Check | Result |
| --- | --- |
| `npm test -- tests/sim/carried-fields.test.mjs` (through the heavy queue, no wait) | exit 0, 11 pass |
| `node --test --test-concurrency=2` on `carried-versions`, `carried-save`, `saved-game`, `saved-game-pieces`, `saved-game-spells`, `furnace` (`tests/sim/*.test.mjs`, on the build of the run above) | exit 0, 242 pass |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0 |
| ESLint and `prettier --check` on `saved-game.ts`, `tests/sim/carried-*.mjs`, `tests/sim/saved-game-*.mjs` | exit 0 |
| `node tests/quality/eslint-size-rules.mjs` | exit 0, 0 over a threshold |
| Probe of crafted input and of the retune | as above |
| Deep equality of `DOCUMENT_OF_34` with the fixture of `3bbc8265` | true |

A first combined `node --test` run was cut by my own `timeout 240` (exit 143); the row above is its complete rerun. Not run: the full suite (the cycle's run).

## Check command longer than 15 minutes

`npm test -- tests/sim/carried-fields.test.mjs`: started 01:06:35, ended 01:22:27 (15 min 52 s with the build; tests 937 s). One test file whose cases for the versions run one after another (72 to 90 s each for the last three), so I saw no parallel run within it; I did not measure the number of cores used. Each new carried version adds one such case.

## Reach beyond the dispatch

- `foundations/decisions.md` D-386, D-213, D-993, D-994, D-995, whole: the bounds and the tile of the furnace. A search by these identifiers also printed other lines that cite them.
- `foundations/invariants.md` over-limit-game-state: whether a test holds the limit case (it does not cover a refusal by the load for embers).
- `guidelines/coding-saved-game.md`, whole: the change writes it.
- `plan.md`: slices 5 and 27, and a search for D-213, D-386, D-206: who holds the missing refusals and whether a decision changes.
- `src/browser/sim/carried-outings.ts`, the head of `carried-save.ts`, lines of `world.ts`, `run.ts`: the reader and who follows the furnace's tile.

## Working copies

`.runs/review-4/` (probe, the fixture of `3bbc8265`, a test log): removed. The probe is kept as `reports/review-4-probe.mjs`. The run of the tests rebuilt `dist/` of the worktree, as the product's own command does.

## Unread material

`tests/sim/carried-document-34.mjs` was not read line by line; it was compared by deep equality as above. Everything else the handoff names was read whole in the passages it gives.

## Searches not found or unclear

None.
