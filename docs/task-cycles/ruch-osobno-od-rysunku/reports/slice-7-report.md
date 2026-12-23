# Report — slice 7: the scene plays a described movement

**Status:** done

## Commits and files

- `82a97b6e` feat: play a described movement of the character in the scene (base `16859adc`)

| File | Added | Removed |
|---|---|---|
| `src/browser/view/scene-memory.ts` | 81 | 10 |
| `src/browser/view/scene-movement.ts` | 75 | 3 |
| `src/browser/view/scene-picture.ts` | 22 | 1 |
| `src/browser/view/scene-timeline.ts` | 43 | 32 |
| `tests/view/scene-described-movement.test.mjs` | 446 | 0 |
| `tests/view/scene-timeline-fixture.mjs` | 16 | 3 |

## What changed

- `scene-movement.ts`: `movementNow` gives the movement of a phase with its start and the time it is given; `MovementData` (movements, plays, things) with `GAME_MOVEMENTS`; `DoingKept`; `WALK_MS` moved here from the timeline.
- `scene-memory.ts`: `SceneMemory.doing` keeps the doing, its start, its end in scene time and the repeating movement that goes on from the doing before; `Shown.arrives` keeps the arrival. `advanceMemory` takes the data as its last argument, the game's by default.
- `scene-picture.ts`: the drawing carries the archetype's `figure` and `leftMs`, the real time left of the doing at the pace of the state.
- `scene-timeline.ts`: the character is a sheet or a `SceneFigure`; `sceneAt` takes the data as its last argument. The `() => true` and the cast to `SheetMovement` of slice 6 are gone.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/scene-described-movement.test.mjs`, red: the plumbing in place, but every described movement told as lacked, as on the base | 1 — 23 of 25 cases fail on assertions; "the same instant asked twice" and "a figure that lacks a drawing" pass, since both hold for the sheets too |
| same, on the final code | 0 — 27 pass |
| `npm test -- tests/view/scene-memory.test.mjs`, unchanged | 0 — 13 pass |
| `npm test -- tests/view/scene-timeline.test.mjs`, unchanged | 0 — 31 pass |
| `npm test -- tests/view/scene-timeline-moments.test.mjs`, unchanged | 0 — 25 pass |
| `npm test -- tests/view/scene-timeline-effects.test.mjs`, unchanged | 0 — 33 pass |
| `npm test -- tests/view/scene-host.test.mjs` | 0 — 45 pass |
| `npx eslint` and `npx prettier --check` over the six files | 0, 0 |
| `npm run typecheck` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py`, first run | 2 errors, both on `decision:` lines of the new test whose quotation did not begin a sentence |
| same, after quoting from the start of the sentence | 0 errors |
| also, before the last touches (key order in `characterThing`, comments, two tests added): `scene-movement`, `scene-figure`, `scene-picture`, `scene-archetype`, `scene-stage-figure`, `scene-view`, `scene-host-page`, `tests/sim/content-identifiers.test.mjs`, `tests/invariants/test_simulation_isolation.py` | 0 each |

Not run: the full gate (forbidden by the handoff; CI runs it).

## Own-work check

- **Requirement most at risk: the player sees no change.** `reports/slice-6-probe.mjs` hashes all that `sceneAt` shows over 35322 instants. The change gives `6805a5da…c4935f`, the hash slice 6 reported for its base and its own commit. An earlier run gave another hash; the cause was the order of the keys of the character's object, which JSON keeps: with the old order of keys restored, and nothing else changed, the hash is equal. The probe compares data, not pixels.
- **The time rules.** `reports/slice-7-mutations.py` (run from the worktree's root with `dist/` built) breaks the built code in 16 places, one at a time, and runs the new test. The first run left 3 unnoticed (a walk between two doings for a movement of `both`; a map run started; a continued movement lending its start to the other movement of its play). Two tests were added and one sharpened; now all 16 are caught.

## Walk

None: no play of the game names a described movement, so nothing a user sees changes. No browser was used.

## Choices

- **Start on arrival is decided by whether the same movement already played on the way**, not by reading `when` again. For a play with one movement this is the rule of the spec word for word. For a play with one for the way and one for the place, its slot says when each plays, as `chooseMovement` already holds: a movement of `both` in the place's slot starts on arrival, and one movement named in both slots goes on over the arrival. Rejected: `when` alone, by which a movement of `both` in the place's slot could be over before the character arrives. Cost if wrong: one condition in `movementNow`.
- **A walk later in one doing** plays the way's movement counted from the start of the doing, as the spec says, not from the start of that walk. A way's movement that plays once would then stand on its last image on the second walk. No doing of the game walks twice yet.
- **The arrival is known when the walk starts** (start + 640 ms) and is set anew where the character is placed or stopped. A walk cut because the scene is hidden keeps it, so a scene shown again within those 640 ms stands on the first image until then. Rejected: giving `runsEnded` the time. Cost if wrong: less than 640 ms, seen only at once after a return.
- **A doing is told from the next by kind, target and end minute.** The simulation sets the end once, and the next doing of the same kind ends later. Rejected: adding the start minute to the drawing, which would change expected values in `scene-picture.test.mjs`.
- **`leftMs` stands beside `doing` in the drawing**, for the same reason, and so the memory reads only the drawing.
- **A doing that ends before the character arrives** never shows its movement of the place, as follows from the arrival rule at a fast pace.
- `characterThing` throws where a chosen movement gives no layers. The choice rules that out; an empty figure would hide a fault.
- The fixture's `drawn` option gives a drawing no state of the game brings yet: a state that is no action, a second walk in one doing, a figure without an arm.

## Other places that state what changed

Searched without `.the-way` (`rg -U`) for `WALK_MS`, "length of a walk", "length of a movement", "draws no figure" and the names of the three modules. Changed: the comment of `walkSettled` ("the memory knows no length of a movement") and the headers in the files of *Change*. The rows of the file table in `guidelines/coding-browser-module.md` state nothing changed. No code was taken over.

Named only, outside *Change*, both stale after this slice:

- `guidelines/styleguide-browser-view.md:176-178` — says where the times of the scene's movements stand and names `scene-timeline.ts`; the length of a walk now stands in `scene-movement.ts`.
- `tests/view/scene-picture.test.mjs:123` — the comment says "the scene draws no figure yet"; it does now. The case itself still holds, since the game's plays name only sheets.

## Working copies

`.runs/executor-7/` (edit scripts, logs, the mutation script): removed; the script is kept as `reports/slice-7-mutations.py`. No worktree was made.

## Reach beyond the dispatch

- `scene-host.ts` (its readings), `scene-actions.ts`, parts of `scene-gathering.ts`, `stage-things.ts` (by search): how the memory is advanced, where a doing leads, how `sink` is read.
- `endMinute`, `pace` and `realMsCarry` in `src/browser/sim/`, by search: that an end never changes and how real time becomes game minutes.
- `scene-memory.test.mjs`, parts of `scene-movement`, `scene-figure`, `scene-timeline`, `scene-archetype` and `scene-stage-figure` tests: what they compare whole.
- `reports/slice-6-report.md` whole and `reports/slice-6-probe.mjs`: the handoff names only its *Choices*; the probe served the own-work check.

## Unread material

- `guidelines/testing.md`: read from "Rules" to the end, but not "Trust boundaries"; the slice touches none.
- The rest the *Read* names: read.

## Searches not found or unclear

none
