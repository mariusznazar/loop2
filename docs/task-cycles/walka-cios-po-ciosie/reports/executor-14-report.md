# Report - executor of slice 14

**Status:** done

## Commit and files

Commit 99e2e923.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/scene-fight-plan.ts` | 385 | 68 |
| `src/browser/view/scene-turn-looks.ts` | 7 | 1 |
| `tests/view/scene-fight-plan-changes.test.mjs` | 551 | 0 |
| `tests/view/scene-turn-looks.test.mjs` | 17 | 0 |

## What the next slices take

- `planFightAnew(before, { turns, leftMs, pace }, now)` makes the plan anew. Call it at every reading of a fight at which time goes on, not at a stop: where neither the pace nor what the turns show changed, it gives back the very same object. `turns` is empty where the map is solved first.
- `FightTurn` has an optional `flashesAtMs`, one for each step: `startsAtMs` of the spell's flash, or null. A caller that leaves it out gets no flash.
- A step of the plan has `flashFrom`: the flash is drawn only where it is not null. Its time in the step's own length is `ms - startsAtMs`, as for the steady picture. The caller draws no flash under reduced motion.
- `flashesShown(plan, now)` gives the flashes that still bear on the limit; pass it to `planFight` as its fourth argument `flashed` at the next fight, and at a plan made after a return to the screen where the old one is at hand.
- `wait` and `threat` can now stand after the steps of a turn too.

## Checks

`heavy` stands for `python the shared queue script of the main checkout --`.

| Command | Exit |
|---|---|
| `node --test --test-concurrency=2 tests/view/scene-fight-plan-changes.test.mjs tests/view/scene-turn-looks.test.mjs`, the two new functions empty: 27 of 45 fail, each on an assertion. The case "another rule number alone" passed, since the empty function gives the plan back | 1 |
| `node --test --test-concurrency=2 tests/view/scene-fight-plan.test.mjs tests/view/scene-fight-plan-changes.test.mjs`, final: 49 pass | 0 |
| `node --test --test-concurrency=2 tests/view/scene-turn-looks.test.mjs`, final | 0 |
| `npm run typecheck`, final | 0 |
| `npm run build`, final | 0 |
| `heavy npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `heavy npm test -- tests/quality/test_quality_invariants.py` | 0 |
| `npx prettier --check` and `npx eslint` on the four files, final | 0 |
| `python -B .the-way/elements/common/foundation_check.py`, after `git add`, final: 0 errors | 0 |

After the two runs of `tests/quality` only comments changed (two lines in the plan, six `decision:` lines in the tests); Prettier and ESLint ran again on the final files, the size test did not. The plan file has 584 lines of at most 800. Typecheck and build ran outside the queue, as the handoff gives, but in the foreground; 8 GB was free before the first. Not run: the full `npm test`, since CI is the gate; a browser, since nothing on the screen changes; the isolation test, since nothing in `src/browser/sim/` changed. No check ran longer than 15 minutes.

## Own-work check

The requirement most likely missed: a blow plays once and to its end through any run of changes, and never more than three flashes begin in 1000 ms. The probe `executor-14-probe.mjs` beside this report plays 6000 times two random fights, with 20942 plans made anew by a change of the pace, of the program or of the map solved first. At each new plan it looks for a jump, a blow played back, cut short or slower than its length, a threat that starts again and a wrong end; over the whole it counts the flashes begun. To run it again, copy it to a directory directly under `.runs/` and build first.

- Result: 0 wrong, 14807 flashes begun.
- To see that it can fail, the built file was broken twice for a moment and restored: a limit of four flashes gave 2030 breaches; steps that begin at the change gave jumps and blows played back.
- The probe of slice 13 run on the new code: 0 of 1314356 instants wrong.

## Walk

None: nothing calls the plan yet, so the change alters no behaviour a user sees.

## Choices

1. **A passed-over turn that is under way when the pace falls stays a threat**, also where it would now be long enough. The spec shows "turns not begun" and D-831 never makes up for one. Cost: from 16x to 1x the threat can stand up to about one new turn long. Rejected: showing its blows in the time it has left. If wrong: one line of `pacedTurn`.
2. **A turn still in its threat is passed over where less than 160 ms is left of it**, not only where its whole new length is under 160 ms. Rejected: the whole length alone, by which blows could flash by in a few milliseconds. If wrong: one comparison.
3. **The least of 200 ms holds for the attack alone**, as the spec words it; a plan made anew takes the time that is left. If wrong: one line.
4. **A turn that begins exactly at the reading counts as not begun**, so a pace changed at the stop of the attack plans all turns anew.
5. **The threat runs on over a change:** after blows a slower pace left time behind, into the next turn, and into a map solved first and back. Only a blow or a lost turn that is cut starts it from 0.
6. **The 1000 ms count both their ends**, so a flash exactly a second after the third before it is left out. The limit counts scene time, which stands in a pause, so it is never looser than real time.
7. **A flash whose time is past when a plan is first made is left out**, as after a load in the middle of a spell.
8. **Under reduced motion the pictures under way go on where the same turn is passed over in motion** (`stillsShown`), since under that setting the turn's steps have begun with the turn. Rejected: the threat's still for the rest of the turn.
9. **The flash is told by the plan's step, not by `fightAt`**, so the tests of slice 13 hold unchanged.
10. **„Szron” takes the turn it is cast in** where the creature is not already stunned; the list `TAKES_TURNS` names the kinds of effect, not actions.

## Adaptations

- The section sends typecheck and build through the queue; the handoff's words were followed.

## Reaches beyond the dispatch

- `docs/task-cycles/walka-cios-po-ciosie/plan.md`: a search for the text of slice 15 printed rows 3-21 of the table of Foundation entries and the goals of slices 1 and 12. The plan is not mine to read; nothing of it was used.
- `src/browser/view/scene-memory.ts`, in part: how scene times and readings are kept.
- `src/browser/sim/combat-spells.ts`, in part, and the `leaves` rows of `src/browser/sim/data/actions.ts`: which effects take the turn they are cast in.
- `src/browser/sim/data/fight-effects.ts`: when a flash begins.
- `tests/quality/eslint-size-rules.mjs`, its beginning: the limits of size.

## Working copies

`.runs/executor-14/` (logs, the script of the edit, copies of the plan file and the probes): removed. The probe is kept beside this report.

## Other places that state what changed

Searched `planFight`, `scene-fight-plan` and `startsAtMs` in every file git lists outside `.the-way`: only the two test files of the plan, the row of the table in `guidelines/coding-browser-module.md`, which stays true, and `fight-effects.ts`, whose comment stays true. Nothing to change. Repeated code: none taken over.

Named, not changed: with „Rozbłysk”, „Zawierucha” cast at a creature whose turn an earlier „Szron” would take anyway is shown as the spell that takes the turn, so the creature stands still before it. `src/browser/view/scene-turn-looks.ts`, `characterStep`; it was so before this slice. Neither the record nor D-831 says which of the two causes counts there.

## Unread material

- `guidelines/testing.md`: "Trust boundaries" (lines 156-283) not read; the long cells of the tables and the longest lines of the recipes read only to their first 900 characters.
- `guidelines/coding-browser-module.md`: of the table of files only the rows that are no copy.
- `guidelines/styleguide-browser-view.md`, which `AGENTS.md` names before any change of the part `browser-view`: only its headings. The handoff does not name it, and the change draws nothing.

## Searches not found or unclear

none
