# Return step: „Idź” with several things

**Status:** done

**Commit:** `f424de47e501b27a098d9149854e73f435afe857`, on `bd8b07a63`. Not pushed.

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 2 | 8 |
| `src/browser/sim/data/actions.ts` (a comment) | 1 | 1 |
| `tests/sim/walk-feasibility.test.mjs` (comments) | 2 | 2 |
| `tests/sim/walk-target.test.mjs` (comments) | 8 | 8 |
| `tests/sim/walk-things.test.mjs` | 47 | 17 |
| `tests/view/walk-fields.test.mjs` (lines `decision:`) | 3 | 0 |

## Return step

- Foundation compared with code: D-26, D-310, D-1141, D-1230, D-1231, D-1232, `walk-target`, `walk-feasibility`; the entries the task names (D-131, D-206, D-289, D-306, D-340, D-547, D-988, D-989, D-1018); the decisions on variables D-1200 to D-1204 and D-1206 to D-1208; every line of `foundations/decisions.md` that names „Idź” or a target or resource of an action; the part map of `simulation` and `browser-view`. No binding sentence disagreed with the code. Two fields *Verification* were out of date and are corrected:
  - D-26 still held the clause `tests:`, though the change touched its binding sentences. I compared it with the tests: each described part has a test with a line `decision: D-26` in `tests/sim/campfire.test.mjs` or `tests/sim/world.test.mjs`. The clause is gone and no part moved to unchecked.
  - D-1231 said that only an action added later was unchecked, but no test had a line for D-1231 at all. A new test goes over every action of the data, so later ones are held too. *Verification* is now `none` and the pair of examples is gone.
- Decisions written or changed: in this step D-26 and D-1231, in *Verification* alone. In the whole change also D-310, D-1141, D-1230, D-1232.
- Invariants written or changed: none in this step. In the whole change `walk-target` and `walk-feasibility`, set by row 3 of the task.
- Environment facts: none; the change rests on no source outside the product.
- Glossary terms: none.
- Part-map changes: none in this step; the change had added `src/browser/sim/carried-elements.ts` to the trust boundary, and it still matches.
- Projected entries written whole or in part: none.
- Rows of *Settlements to record* written: 1 in D-1230, with a paragraph in D-26; 2 in D-1231; 3 in `walk-target` and `walk-feasibility`; 4 in D-310; 5 in D-1141; 6 in D-1232, not in D-306 as the row names, since D-306 has no room within 600 words (to be put before the human, as in `author-report.md`).

## A defect of my own tests, corrected

In `tests/sim/walk-things.test.mjs` the assertions that a saved game with a wrong „Idź” is refused proved nothing: the document had no time of its save, and the load refuses every such document, a right one too. I found it when the new test asked that a right program load. The documents now carry the time, and every refusal still holds, so the product needed no change. The reviews did not report it. `git grep` for `savedGame(gameWith` finds one other file, `tests/sim/condition-direction-check.test.mjs`, which sets the time itself.

In the same file the test of the order of the things used a map with the tile of both things alone, so it could not fail for a walk that reads the first thing only. It now uses the map with the nearer single things.

**Parts and their checks:**

| Part of a binding sentence | Held by |
|---|---|
| D-26: the thing „Idź” with several things points at is a tile with all of them | `walk-target`, `walk-feasibility` |
| D-310: the reason names all the things, both sentences | `walk-things.test.mjs`, „names all its things in the reason” |
| D-1141: each thing may be a variable, beside plain things and others; a variable once | `walk-things.test.mjs`, three tests; `walk-fields.test.mjs`, „in a function a variable stands in any field” |
| D-1141: a thing that stands twice counts once | `walk-things.test.mjs`, „a thing that stands twice” |
| D-1141: and stands once in its row | `walk-fields.test.mjs`, „a row names every thing” (line added now) |
| D-1230: one to three things | `walk-things.test.mjs`, „a program takes „Idź” with one to three different things” |
| D-1230: the nearest known tile with a piece of each | `walk-target`, `walk-feasibility`; `walk-things.test.mjs`, first test |
| D-1230: the order changes nothing | `walk-things.test.mjs`, first test (line added, case made stronger) |
| D-1230: the saved state holds all the things; an older „Idź” enters with its one | `carried-versions.test.mjs` |
| D-1231: „Idź” alone, every other action one | `walk-things.test.mjs`, „no other action takes a second thing” (new) |
| D-1232: a click changes the marked field, the button adds the next | `walk-fields.test.mjs`, first test and „the marked field alone changes” (line added) |
| D-1232: the frame in `accent`, twice as thick | unchecked, named in *Verification* |
| D-1232: a thing added or taken away ends the suggestions | `walk-fields.test.mjs`, „in a rule just added” |
| D-1232: the empty field changes no rule and goes | `walk-fields.test.mjs`, two tests |
| D-1232: with one thing no „✕” | `walk-fields.test.mjs`, first test (line added) |
| D-1232: „już na liście” | `walk-fields.test.mjs`, two tests |
| D-1232: it yields to „robi to {archetyp}” | unchecked, named in *Verification* |
| `walk-target`, `walk-feasibility`: one or several resources | their own tests |

## Checks

| Command | Exit |
|---|---|
| `npm run -s build` | 0 |
| `node --test --test-concurrency=2` on `walk-things`, `walk-target`, `walk-feasibility`, `campfire`, `world` in `tests/sim/` and `walk-fields` in `tests/view/` (81 pass) | 0 |
| `npm run -s typecheck` | 0 |
| `npx eslint` on the five code files | 0 |
| `npx prettier --check` on the five code files, `walk-things` again after its last edit | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 |
| `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 0 |

The tests seen failing: `node --test tests/sim/walk-things.test.mjs` with the built code broken on trial, each time exit 1, then restored and rebuilt:

- „Wyczuj” keeping a second thing: the new test of D-1231 fails.
- The walk reading its first thing alone: the first test and the test of the reasons fail.
- One thing allowed twice in „Idź”: three tests fail, that of the saved activity among them.

Two earlier runs of the new test failed with exit 1 while I wrote it. In the first, its precondition missed „Wyczuj”, whose data row names no targets; the second was the missing time of the save, above. Both were corrected in the test.

Not run: the whole `npm test`, `tests/browser/` and `tests/invariants/`, left to CI. `tests/sim/carried-fields.test.mjs` and the sweeps last ran with the save at version 47, not at 46, so CI is their first run at 46.

Check commands over 15 minutes: none.

This step alters no behaviour a user sees, so it has no walk: the only product file it changes, changes in a comment.

Reaches beyond the dispatch: `tests/sim/world.test.mjs` and `tests/sim/condition-direction-check.test.mjs`, read in part for the two comparisons above.

Working copies: `.runs/author/` held my edit scripts and copies of three built files; removed. No worktree was made.

**Other places that state what changed:** searched `src`, `balance`, `scripts`, `.claude`, `guidelines`, `foundations`, `README.md` and the files `AGENTS.md` for „Idź”, `walkTo`, `besides`, `namedResources`, `.resource` and the wordings "a resource", "its target", "the thing it names". Changed: the comment on `status` in `src/browser/sim/data/actions.ts`, and the head comments of `tests/sim/walk-target.test.mjs` and `tests/sim/walk-feasibility.test.mjs`, which still spoke of one resource. Every other place found is still true.

**Unread material:** in this step I read D-340, D-989, D-1018 and the decisions on variables without their *Rationale* and *Rejected*, and of D-131, D-206, D-289, D-306, D-547 and D-988 only the passages the task quotes and the lines my searches gave; I had worked with them while making the change.

**Searches not found or unclear:** none
