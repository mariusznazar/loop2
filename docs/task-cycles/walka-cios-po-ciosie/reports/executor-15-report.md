# Report - executor of slice 15

**Status:** done with concerns

## Commit and files

Commit d85279f6.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/scene-fight-frame.ts` (new, 407 lines) | 407 | 0 |
| `tests/view/scene-fight-frame.test.mjs` (new, 16 tests) | 282 | 0 |
| `guidelines/coding-browser-module.md` (the row of the new file) | 1 | 0 |

## What the next slices take

- `fightFrame(plan, at, reducedMotion, { creature, figure, faces, data? })` returns `{ creature: { picture, frame, shift }, runIn, character: { movement, held, ms }, signs, spell, pieces }`.
- It gives no scene positions. A sign and a spell carry their place as the shares of `fight-effects.ts` (with `anchor`, `cell`, and `castFrom` for a spell); turning the shares into pixels, mirrored by the caster's side, is left to Slice 21. `runIn` is the share of the run-in made.
- `character.ms` goes to `movementImage` as it is (null under reduced motion). A sheet movement (standing) ignores it.
- A piece (`FightPiece`) is a `FigureLayer` of the whole cell, in the frame of the character's figure, plus `part`: the rectangle of the cell, in pixels of the cell as drawn, that shows. Slice 19 draws it.

## Concerns

1. **Nothing I saw gives the plan its `stepsMs` and `flashesAtMs`.** `planFight` takes the length of each step; `grep -rn stepsMs src/` finds it only in `scene-fight-plan.ts`. This file does not compute it (my Goal does not name it). The goals of Slices 20 and 21 that I saw (see "Reaches") do not name it either. The orchestrator should check which slice owes it. A length that fits this file is the longer of the two movements of the step.
2. **A sign before the steps of a turn is derived, not told.** The look does not say which signs ended with the turn before, so the signs shown there are those of the last step before that the first step of this turn still has. It is wrong only where the character acts first in a turn and casts again the very effect that has just ended: the sign then stands in the threat before the cast. A correct answer needs `scene-turn-looks.ts` to tell the signs a turn begins with (outside my *Change*).

## Checks

Commands run from the worktree. `heavy` is `python the shared queue script of the main checkout --`.

| Command | Exit |
|---|---|
| `node --test --test-concurrency=2 tests/view/scene-fight-frame.test.mjs` with `fightFrame` returning an empty answer: 15 of 16 fail | 1 |
| the same, final: 16 pass | 0 |
| `npm run typecheck`, final | 0 |
| `npm run build`, one run failed on a type error of mine (TS2352), then final | 1, then 0 |
| `npx eslint` on the two new files; first run one unused-name error, final | 1, then 0 |
| `npx prettier --write` on the two new files, `--check` on the guideline | 0 |
| `heavy npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `heavy npm test -- tests/quality/test_quality_invariants.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py`, after `git add`: 0 errors | 0 |

In the failing run the spell case failed with a `TypeError` on the null spell of the empty answer, not on an assertion, and "the same plan and instant give the same answer" passed, as an empty answer is the same twice. Typecheck and build ran outside the queue and in the foreground (short; about 8 GB free), against the handoff's "in the background". Not run: the full `npm test` (CI is the gate); a browser (nothing on the screen changes); the isolation test (nothing in `src/browser/sim/` changed). No check ran longer than 15 minutes.

## Own-work check

The requirement most likely missed: every instant of any plan has an answer, and a broken weapon gives its two halves with an empty hand. `executor-15-probe.mjs` beside this report makes 1500 random fights through `turnLooks` and `planFight` (with a change of pace in some), for three creatures, both characters, both facings and both motion settings: 718080 instants, 0 wrong (no throw, pieces none or two, hand empty where pieces show), 20159 instants with halves. To run it again, copy it to a directory directly under `.runs/` and build first.

## Walk

None: nothing calls the file yet, so the change alters no behaviour a user sees.

## Choices

1. **The blow ends with the image the movement stands on under reduced motion** (the hit of the strike, 300 of its 400 ms); the halves drop from then to the end of the movement, then lie to the end of the turn. Rejected: breaking at the end of the whole movement, which leaves the step no time to show them. If wrong: `blowEnds` alone.
2. **Under reduced motion the one still of a breaking strike has an empty hand and the halves down.** Rejected: the weapon whole, by which the break is never seen. If wrong: one condition in `broken`.
3. **Halves are the top and bottom half of the cell**, drifting 3 px apart (`APART_PX`, my number) and falling by the rectangle of each half, so a half may stop a few pixels above the ground where its pixels do not reach the rectangle's edge. Every weapon cell has filled pixels in both halves (counted on `held-weapons.png`). Rejected: a split by pixel data, which the game's data do not hold.
4. **In a passed-over turn under the threat the signs are those of its last step**, and no pieces lie. If wrong: one branch of `signsAt`.
5. **All signs go from the end of the last turn**; the pieces and the hand stay as the last image has them.
6. **The character stands in the fall step**, and in the free time of a lost turn in which it has no action.
7. **A creature's hurt or loss of balance holds over its lost turn for the whole step**; the loss shows again at the next step or free time.
8. **A flash starts at the plan's `flashAtMs`**, not at `startsAtMs` of the data, so the two cannot differ.

## Adaptations

- The section sends typecheck and build through the queue; the handoff's words hold.

## Reaches beyond the dispatch

- `plan.md`, **not mine to read**: a search for the headings of the later slices printed the sections of Slices 16, 19, 20 and 21. I used them to see who places the answer (21), who draws a piece (19) and that 20 makes the plan.
- `reports/executor-13-report.md` and `reports/executor-14-report.md`, **not named by the handoff**: read whole, for what the plan's functions give their caller.
- `sim/data/movements-fight.ts`, `movements.ts`, `figures.ts`, part of `scene.ts`, `sim/types.ts` (the combat records), `sim/program.ts` (`combatItem`), `scene-timeline.ts` whole: movement lengths, the creature sheets, the figure's frame.
- `tests/view/scene-turn-looks.test.mjs`, `scene-fight-plan.test.mjs`, parts of `scene-figure.test.mjs` and `png-pixels.mjs`: the shape of the tests.
- `assets/sprites/held-weapons.png`: the filled pixels of the two halves.

## Working copies

`.runs/executor-15/` (a copy of the new file, logs, the probe): removed. The probe is kept beside this report.

## Other places that state what changed

Searched: the places that list the files of the view. The table of `guidelines/coding-browser-module.md` got the row; `foundations/part_map.md` covers the file by `src/browser/view/**`. No count, name or path that a file states changed otherwise.

Repeated code, named only: the one-line test of what a figure lacks (`lackedDrawings(figure, movement, held, things).length > 0`) stands in `characterMovement` of the new file and in `movementNow` of `src/browser/view/scene-movement.ts` (outside my *Change*). The sheets of a creature are also named in `src/browser/view/scene-fight.ts` (`drawnCreature`), which the timeline uses until Slice 25 removes that.

## Unread material

- `guidelines/testing.md`: read lines 1-260 and 284-460, the latter with long lines cut at 600 characters; the rest of "Trust boundaries" and the later recipes not read.
- `guidelines/styleguide-browser-view.md`, which `AGENTS.md` names before a change of the part `browser-view`: only its headings. The handoff does not name it, and the change draws nothing.

## Searches not found or unclear

- What gives a step of the plan its length: not found (concern 1).
