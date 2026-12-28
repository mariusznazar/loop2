# Fix of the findings of the whole-change review

Status: done. One commit, `ff063972`, on `caf00d7b`.

## Findings

**Blocking, D-306 and „Dołóż do pieca” — fixed.** D-306 now lists „Dołóż do pieca” among the actions that take their targets from the backpack and „Przekuj” among those that count as neither (what the product does). The four words put the binding sentences at 604 of 600, so I dropped ", so their targets take no note" from the same sentence; the next sentence already says that at a target of any other action a target stands with no note. A *Rejected* line says what was weighed is unknown. The five quoting `decision:` lines follow, the comment in `rule-picks.ts` names „Przekuj”, `rule-picks` asserts no note at „Przekuj”, and the fuel note test of `furnace-pick` now quotes D-306. Check: `foundation_check.py` 0 errors; tests pass.

**Minor 1 — fixed.** New case in `tests/sim/reforge.test.mjs`: a flint worn past half before the sword stays, and beside a sword worn little the refusal names the sword's wear. Each of the two `piece.kind === item` mutations, applied to the built `furnace.js`, makes the file fail.

**Minor 2 — fixed.** Second assertion with a threshold on fiber that still stands with „Przekuj” in the program. The mutation `reforge !== undefined` in the built `rule-faults.js` makes the file fail.

**Minor 3 — not changed, left to the return step.** `.the-way/task-cycle/skill/return_step.md`: where a test holds part of a sentence, the return step "removes that part from the pair and from the part *Verification* names as unchecked". The reviewer says the same and that no part is left unnamed (WAY-419). This holds for D-622 too, which this fix edited.

**Minor 4 — fixed.** The comments saying no map holds a furnace are reworded in the eleven files listed, and in `furnace.test.mjs`, `furnace-terrain.test.mjs` and `scene-furnace.test.mjs`.

**Minor 5 — fixed.** `saved-game-documents.mjs` has a document with the manual run and the loop's run on Zbocze — stary piec, one furnace lit and one in embers; `saved-game.test.mjs` loads it; the two furnace rows left `EMPTY_IN_EVERY_SAVE`; the sentence of the fixture now says where the furnace is filled.

**Minor 6 — fixed.** The head comment of `furnace.ts` no longer says „Przekuj” pays no price.

**Minor 7 — fixed.** `balance/engine.mjs` counts a burning furnace in `firstFire` (embers do not count), and the trace line gains `furnace={minutes}` on a map with a furnace. `trace.test.mjs` asserts both.

**Minor 8 — fixed.** D-622 gains: "A far strip, drawn behind everything that stands, may reach into that place." and the *Rejected* line.

**Minor 9 — fixed.** `scene-props.test.mjs` bounds the overlap below half the width of the furnace.

**Minor 10 — fixed.** `furnace-walk.test.mjs` asserts a refusal, not its words.

**Minor 11 — not changed.** The reviewer's own finding is "nothing to fix for the merge"; I did not look at the two images.

**Minor 12 — nothing to change.** `tests/browser/credits-window.test.mjs` opens the window „Autorzy grafiki”, whose list comes from `creditLines()` with the furnace's line, in the computer and the phone (360 × 740) layouts: 2 pass. It checks that „✕” lies on no text; nobody judged the two lines by eye.

## Foundation entries (both `the cycle's`, edited in place)

- D-306. English: "Dołóż do pieca" targets show what the backpack holds and "Przekuj" targets show no note. Polish: Cele „Dołóż do pieca” pokazują, ile jest w plecaku, a cele „Przekuj” nie mają dopisku.
- D-622. English: a far strip of the backdrop may reach into the furnace's place. Polish: Daleki pas tła może wchodzić w miejsce pieca.

Method: `the-way-record-decision`, read as files. No new entry, no pair of examples added.

## Files (added/removed lines)

`balance/engine.mjs` 2/1, `balance/trace.mjs` 2/1, `foundations/decisions.md` 4/4, `src/browser/sim/furnace.ts` 2/2, `src/browser/view/rule-picks.ts` 2/2, `tests/balance/trace.test.mjs` 12/2, `tests/sim/carried-fields.test.mjs` 0/3, `tests/sim/forge|furnace-conditions|furnace-embers|furnace-fire|furnace-walk|furnace.test.mjs` 1/1 each, `tests/sim/furnace-discovery.test.mjs` 1/2, `tests/sim/reforge.test.mjs` 25/1, `tests/sim/saved-game-documents.mjs` 31/0, `tests/sim/saved-game-fixture.mjs` 2/1, `tests/sim/saved-game.test.mjs` 13/2, `tests/view/furnace-pick.test.mjs` 2/1, `tests/view/furnace-status|scene-furnace.test.mjs` 1/2 each, `tests/view/furnace-terrain|rule-pick-view|spells-pick.test.mjs` 1/1 each, `tests/view/rule-picks.test.mjs` 9/2, `tests/view/scene-props.test.mjs` 2/1.

## Checks

- `npm run build` — 0.
- `node --test` through `heavy.py` on the balance trace and engine, forge, furnace, reforge, saved-game and carried sim files and the furnace, scene, rule-pick, spells-pick, extraction-pick and layout view files — 0; 583 pass, 0 fail. The first run, before this, had one failure in the new load test (the document was refused); the document was corrected.
- `node --test tests/browser/credits-window.test.mjs` — 0; 2 pass.
- `python -B .the-way/elements/common/foundation_check.py` — 0 errors.
- `python -B -m unittest tests/quality/test_function_and_file_size.py` — 0; 2 tests.
- `python -B .the-way/instruction-files/check_instructions.py` — 0 errors, 0 warnings.
- ESLint and Prettier on the changed files other than `decisions.md` — 0.
- Not run: the full gate, the other quality tests, the other browser tests.

## Own work

No walkthrough, as the method of a fix says. No subagent. Working copies under `.runs/fix-whole/` removed.

## Choices

- Words dropped from D-306 rather than a new decision split off: a split would move about a dozen quoting lines. Cost: "neither" actions take no note by the next sentence, not by their own clause.
- The furnace document stands in `saved-game-documents.mjs`, built from `DOCUMENT` with tiles from a new map run, not written into `DOCUMENT` itself, which would mean rewriting a run's tiles and places by hand. The furnace values are written out, so a change of their shape is refused at load. `guidelines/coding-saved-game.md` speaks of the test of the saved document filling each optional branch; here it does so through the second document. Cost: the carried-fields test walks one more document; I did not measure how much longer it runs.

**Other places that state what changed:** the doc comment of `lineOf` in `balance/trace.mjs`, updated; the fixture's and the test's comments on the furnace, updated. A search of `.claude/skills/loop2-balance/SKILL.md` for the trace's columns and `firstFire` found none.

## Reach beyond the findings

The assertion and the quote added to `rule-picks.test.mjs` and `furnace-pick.test.mjs` for the altered D-306 sentence.

## Unread, unclear

`examples.md` of the decisions element was not read.

**Defects left uncorrected:**
- The *Verification* fields of the decisions of Minor 3, D-622 among them, still say no test checks what tests now hold; for the return step.
- Minor 11: the two images of „Uderz” with the same arms.
- `foundations/decisions.md` fails `prettier --check`; it did before this fix too.
