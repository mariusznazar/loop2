# Slice 1 — report

**Status:** done

## Files and commit

Commit `892dda948672e87fb9bfc7de34bcd5575cdec7a4` (base 3f2c62c4).

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/movements.ts` (new) | 139 | 0 |
| `src/browser/view/scene-movement.ts` (new) | 186 | 0 |
| `tests/view/scene-movement.test.mjs` (new) | 266 | 0 |
| `guidelines/coding-content-data.md` | 1 | 0 |
| `guidelines/coding-browser-module.md` | 1 | 0 |

## What the later slices use

- `movements.ts`: `MOVEMENTS` (`stand`, `run`, `bend`, all sheets), `PLAYS` (`gather`, `patrol`), `DOING_KINDS` (28: 26 actions, `hitTaken`, `hitHeldOff`), types `DescribedMovement`, `MovementImage`, `ThingPose`, `Movements`, `Plays`, `ThingId`, `Hand`.
- `scene-movement.ts`: `movementImage(movement, passedMs | null, givenMs = null)` (a null `passedMs` gives the still image); `chooseMovement(movements, plays, doing | null, phase, lacks)` returning `{ movement, held, turnsToProp }`; `playedMovements(movements, plays)` returning `{ id, movement, held, by: [{ kind, target, phase }] }[]`.

## Checks

- Failing run first, on stubs: `npm test -- tests/view/scene-movement.test.mjs`, exit 1, 21 tests, 20 failed on assertions. The one that passed on the stub ("what the figure lacks is asked with the things...") did so because the stub always returns standing; it was not seen failing.
- Same command after the code: exit 0, 21 of 21. After that I changed the pair case so that the movements' own `when` differs from the slot; it passed (21 of 21) and that new form was not seen failing.
- `npm test -- tests/sim/content-identifiers.test.mjs`: exit 0, 6 of 6.
- `npm test -- tests/invariants/test_simulation_isolation.py`: exit 0, 6 tests.
- `npx eslint` and `npx prettier --check` on the three code files: exit 0 (run again on the test file after its last edit).
- `npm run typecheck`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 0, 0 errors.
- Not run: the full gate (the handoff leaves it to CI); a browser (the Goal asks none); Stryker (`browser-view` has none, and the `simulation` run is the reviewer's).

## Own-work check

- Requirement most at risk: "The view names no kind of doing". `grep -nE "gather|patrol|explore|hitTaken|hitHeldOff" src/browser/view/scene-movement.ts`: no match.
- Probe on the built data: `gather` and `patrol` give `run` on the way and `bend` turned to the prop at the place; `explore` gives `run` and `idle`; `playedMovements(MOVEMENTS, PLAYS)` is empty, so today's data name no described movement.

## Walk

The slice alters no behaviour a user sees: nothing in the game imports either new module.

## Choices (each with the way rejected)

- A sheet movement holds only `sheet` and `when`; its 160 ms beat, repetition and first still frame are said in its comment and stay counted by the timeline. Rejected: writing them into each row, a second copy of the timeline's constant. Cost if wrong: Slice 6 adds the fields.
- The run and the standing sheet are the movements `stand` and `run` of the table passed in (the type `Movements` requires both). Rejected: the view building them itself.
- In a play with one movement for the way and one for the place, the slot decides the phase and the movements' `when` is not read. A single movement whose `when` leaves out the phase gives run or standing.
- `lacks` is asked only for described movements, with the things the hands hold.
- `turnsToProp` is true only at the place and only where the play's movement is the one chosen.
- Time given of 0 or less gives the last image, for a repeating movement too.
- A target row appears in `by` only where it gives a movement or things that the general row of that play does not.
- The states' identifiers are `hitTaken` and `hitHeldOff`, their names „Przyjęty cios” and „Zatrzymany cios” (my wording; the spec gives none in Polish). Cost if wrong: two strings.

## Other places that state what changed

Searched the tracked files (without `.the-way`) for the lists that name sibling files (`scene-moments.ts`, `sim/data/figure-parts.ts`): only the two guideline tables, both changed. The slice alters no other statement.

## Reach beyond the dispatch

- `guidelines/coding-content-data.md`, whole: a file of my *Change*.
- D-711 (`foundations/decisions.md`, after D-710): to see what the listing serves. D-710 is row 1 of the section.
- `scene-gathering.ts`, `scene-actions.ts`, `scene-sprite.ts`, the character part of `scene-timeline.ts`, `tests/view/drawings-motion.test.mjs`, `tests/view/archetype-words.test.mjs`, `scripts/test.py`: to fit today's bend and the form of view tests.

## Working copies

None. Two temporary test logs (`.runs/executor-1-t.log`, written and removed in turn, directly under `.runs/` and not in `.runs/executor-1/`) are gone.

## Unread material

none

## Searches not found or unclear

none
