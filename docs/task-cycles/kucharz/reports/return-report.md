# Return step (stage `return-step`)

- **Status:** done with concerns (two readings of the descriptions' rule and one new sentence of D-71, under *Choices*).
- **Commit:** `84b4dcb39` on `task/kucharz`, on top of `85b407596`. Not pushed. 8 files, +52 -75: `foundations/decisions.md`, and `decision:` lines alone in `tests/sim/craftsman-run.test.mjs`, `tests/sim/lantern-burning.test.mjs`, `tests/sim/lantern-fire.test.mjs`, `tests/sim/lantern.test.mjs`, `tests/view/archetype-band.test.mjs`, `tests/view/camp-lines.test.mjs`, `tests/view/lantern-scene.test.mjs` (per file: `git show --numstat 84b4dcb39`).

## What was changed

- **Minor 12, D-71.** A paragraph of its own: "A lantern in the backpack of a map run (D-1016) loses its minute in every game minute, those of combat and that of death included, before the ending action takes effect." With it `derives from D-1016`, a sentence of *Rationale*, "what was weighed is unknown" in *Rejected*, and `decision:` lines at three tests of `lantern-burning.test.mjs` (fight, death, made in the run). D-121 and D-467 got no binding sentence.
- **Minor 13, *Verification*** of the entries the change writes, matched against the `decision:` lines:
  - now `none`: D-344, D-380, D-992, D-1004, D-1017;
  - lantern part removed, the rest as before: D-120, D-290, D-318, D-451, D-479, D-471, D-560 (which now names the lighting outside combat as unchecked);
  - narrowed: D-467 (the backpack counting lanterns alone), D-469 (no tool, no mark), D-1016 (only that the numbers are a start).
- **Descriptions `tests:` removed** from entries whose holding tests the change altered: D-541, D-542, D-142 (all now `none`), D-64 and D-482 (their unchecked remainders kept with their pairs).

## Settlements and where they went

| Settlement | Place |
|---|---|
| Rows 1 to 3 of *Settlements to record*, and the projected entries | already written by the foundation step (D-560, D-479, D-1017 with D-121, D-1016, D-1004, D-992) |
| When a lantern burns within a game minute (slice 11) | the log: D-71 |
| The camp wears the piece its check asks for; the event carries the item (fix) | the code; no entry |
| The cook's figure reaches past the envelope of columns 20 to 44 | comments in the data and tests; no entry |
| The sentence "Kucharz jeszcze nie gotuje…" | data of the archetype; no entry, as the plan's *Choices* gives (it leaves with the next task) |

Environment facts: nothing beyond the two icon titles already written. Glossary: no entry; the item's name is used as other items' names are. Part map: the foundation check reports 0 errors; no further change.

## Parts and their checks

| Part | Held by, or unchecked |
|---|---|
| D-71, the lantern's minute in a fight, at death, before the ending action | `lantern-burning.test.mjs` (lines added) |
| D-120, an action kept for archetypes with no nature energy | `archetype-condition.test.mjs`, `lantern-fire.test.mjs` |
| D-121, pointer to D-1017 | `lantern-fire.test.mjs`, `lantern.test.mjs` (lines of D-1017) |
| D-290, place in „Ogień” | `data.test.mjs`, `lantern-fire.test.mjs` |
| D-318, walk to the campfire | `lantern-scene.test.mjs` (line added) |
| D-344, „Latarenka zgasła” | `lantern-words.test.mjs`; the event itself in `lantern-burning.test.mjs` |
| D-380, order of reasons | `lantern-fire.test.mjs` |
| D-451, lantern of the backpack | `lantern-fire.test.mjs` (line added) |
| D-455, sticks from the backpack and none from the gear | stick of the main hand alone: unchecked (unchanged) |
| D-467, words of a lantern; backpack counts alone | words: `lantern-words.test.mjs`; count: unchecked |
| D-469, lantern piece by piece, one number, no tool, no mark | one number: lines of its second paragraph; the rest: unchecked |
| D-471, fixed minutes | `lantern.test.mjs` |
| D-479, making grows „Płomyk” | `lantern.test.mjs` (line added), `craftwork.test.mjs` |
| D-539, third script; D-640, the cook of parts | D-539: `cook-sprites.test.mjs`; D-640: unchecked (unchanged) |
| D-560, lantern lighting; flint only the craftsman; camp | `lantern-fire.test.mjs`, `camp-lantern.test.mjs`; which archetype strikes the flint, and outside combat: unchecked |
| D-992, closed list | `camp-lantern.test.mjs`, `camp-programs.test.mjs` |
| D-1004, camp lighting, energy of a making, nothing for nothing | `camp-lantern.test.mjs`, `camp-energy.test.mjs`, `camp-lines.test.mjs` (line added) |
| D-1016 | `lantern*.test.mjs`, `camp-lantern.test.mjs`; "a start and no requirement": unchecked |
| D-1017 | `lantern-fire.test.mjs`, `lantern.test.mjs` |
| D-541, creation picks any held archetype; the band | `craftsman-run.test.mjs`, `archetype-band.test.mjs` (lines added) |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| D-71's sentence is the cycle's own, shown at the merge | No entry, the code alone | One paragraph to take out |
| A description is removed also where the change to a holding test is small: D-142 (a figure in the asserted data of Las — głębiej) and D-64 (a backpack count of 19 for 18) | Keeping both, reading "what the test checks" as the sentence's behaviour alone | Two fields to restore from `85b407596` |
| For D-142, D-64 and D-482 a part counts as held where a test quoting the sentence covers it by its name; the test bodies were not all reread | Rereading every test of the three | A part reads as checked that no assertion checks |
| Lines added at tests that already assert a part, in place of naming it unchecked | Naming them unchecked | Seven files touched for comments |
| D-541's first sentence counts as held by the existing line at `archetypes.test.mjs:17`, whose test asserts names and no new game; I found no assertion of a new game's archetypes by search | Naming that part unchecked | One part of D-541 reads as checked and may not be |

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors), before and after the commit |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| Prettier `--check` and ESLint on the seven test files | 0 |
| through the queue: `npm run build`; `node --test --test-concurrency=2` on the seven test files; `test_function_and_file_size` | 0; 0 (42 pass); 0 |

Not run: `npm test` whole (CI on the pull request is the gate), the other tests, a browser. No command ran longer than 15 minutes.

**Own-work check:** the likeliest miss was a *Verification* that calls checked what no test holds. I compared each entry's sentences with the quoting lines; where a line was missing for an asserted part I added it. The weak spot left is the fourth and fifth rows of *Choices*.

**Walk:** none; the change alters no behaviour a user sees.

## Other places that state what changed

Searched over the tracked files: "both/two archetypes, characters, lightings", "mage and the craftsman" and the Polish forms, with line breaks allowed; in `foundations/` the glossary, invariants and part map for `cook`, „kucharz”, „latarenka”, and the decisions for `lantern`, „latarenk”, `cook`. Nothing found that states the old thing; the hits left speak of two named characters, of the measured archetypes or of session cookies.

**Defects left uncorrected:** `src/browser/headquarters.css:492`, the comment over the shared rule says "With them" with no referent (N1 of `review-fix-report.md`).

## Reaches, copies, unread material

- **Reaches beyond the dispatch:** the reports of the slices, the fix, its review, the foundation step and the after-merge stage (searched or read for what to settle); `.the-way/elements/decisions/template.md`.
- **Working copies:** `.runs/return-step/` (scripts and logs), removed.
- **Unread material:** `.the-way/elements/decisions/skill/SKILL.md` and the files it names were not read (the handoff's method names the skills under `.the-way/elements/`; the entries were edited by the template alone). `plan.md`: *Foundation entries*, *Coverage* and *Choices* read, the slices not. The reports were read in part as searched.
- **Searches not found or unclear:** whether an expected value changed by a new fixture item counts as a change of "what the test checks" (second row of *Choices*).

## Fix of the review of the return step (finding I1)

- **Status:** done. **Commit:** `4edc6d72d`, on top of `84b4dcb39`, not pushed; `foundations/decisions.md`, D-542 *Verification* alone.
- **I1, D-542 — fixed.** The field names the unchecked part again (a wall other than Zbocze — grań, an archetype other than the craftsman) with its pair; the examples the test holds stay out. This replaces "now all `none`" for D-542 above.
- **Parts and their checks, D-542:** the order for Zbocze and Zbocze — grań in `tests/sim/archetype-meeting.test.mjs`; the rule for any other wall or archetype unchecked.
- **Checks:** `foundation_check.py` exit 0 (0 errors); `check_instructions.py` 0 error, 0 warn. No test run: no test or code changed.
- **Other places that state what changed:** none; no other file states what D-542's *Verification* holds.
- **Defects left uncorrected:** M1, M2 and M3 of `review-return-report.md`, left as the coordinator asked; `src/browser/headquarters.css:492` as above.
- **Working copy:** `.runs/return-fix/` (the edit script), removed. **Unread material:** none. **Searches not found or unclear:** none.
