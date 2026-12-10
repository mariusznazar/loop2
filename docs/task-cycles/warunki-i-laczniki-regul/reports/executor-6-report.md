# Executor-6 report: slice 6, D-23 hands its part to the new entry

**Status:** done

**Commit:** `fc2e8aea` on `task/warunki-i-laczniki-regul`, on base `f1072dd2`. Not pushed.

**Check result:** `foundation_check.py` 0 errors (the 5 base errors are gone); `npm test` on the six named files all exit 0, with `tests/quality/test_mutation_test_selection.py` passing. Nothing failed; no check left unrun from the slice's *Checks*.

## Files changed

| File | +/- |
|---|---|
| `foundations/decisions.md` | +10 / -18 |
| `stryker.config.json` | +1 / 0 |
| `tests/invariants/test_program_closed_lists.py` | +107 / -13 (as `git show --stat` counts 120 changed lines, formatting included) |
| `tests/invariants/test_program_rule_pick.py` | +69 / 0 |
| `tests/sim/program.test.mjs` | +1 / -1 |
| `tests/view/item-at-least-editor.test.mjs` | +5 / -5 |

Total: 6 files, 186 insertions, 44 deletions.

## What changed

**D-23 (`foundations/decisions.md`, the entry at about line 8656).** Written by hand, following `.the-way/elements/decisions/skill/SKILL.md` and `template.md`; the `the-way-record-decision` skill was not callable from this stage.
- Binding sentence: "Conditions are chosen from a closed list, never written as expressions, rule groups stand one level deep, and the player has no way..." became "Rule groups stand one level deep, and the player has no way...".
- *Verification*: removed the clause on decisions binding which kinds the closed list holds, and the examples of the condition picker, of the 36.5 temperature, of the text field and of the formula. The remaining complies/violates examples are the hatchet, eating and campfire ones. The invariant names and `tests:` clause are unchanged.
- *Rationale*: "two conditions joined, since the condition of a rule is single" was rewritten to "one condition over several rules, which holds or fails for all of them together". "and the conditions are chosen from a list, never written as expressions" was removed.
- *Rejected*: "conditions written as expressions — the player starts writing queries instead of arranging behaviour" was removed; D-491's *Rejected* already holds it.

**Quotations (the five foundation-check errors and the slice's own quote).**
- `tests/sim/program.test.mjs:306` quotes D-23 with the new binding sentence "Rule groups stand one level deep, and the player has no way to carry out a character's action by hand". The quotation must start a sentence, so the test quotes the whole sentence. The test itself checks program identities, so it holds the groups part only loosely; the quotation was kept as the handoff asked.
- `tests/view/item-at-least-editor.test.mjs`:
  - line 66 and line 80: D-423 quotation replaced by the binding sentence "A new condition „Mam co najmniej” starts with Patyk, beside the number 1, where the character knows Patyk, and else with the first item the character knows, in the order of the game's data."
  - line 150: D-423 quotation replaced by "Its targets are the items of the backpack that the character knows, as those of „Zapas poniżej”."
  - line 190: D-290 quotation replaced by the binding sentence's prefix up to "Tu leży".
  - line 207: no binding sentence of D-376 states the row sentence "Mam co najmniej 5 szt. · Patyk". See choices below.

**Invariant tests.**
- `tests/invariants/test_program_closed_lists.py`: added lists of listed kinds and of unlisted kinds at the top and in a bracket, for rules and for groups; a `JOINED` program with valid lists taken in as offered; a valid joined group. The module docstring gained a bullet for this. Ruff `format` was applied to this file, which changed some lines outside my additions, in formatting only.
- `tests/invariants/test_program_rule_pick.py`: two new cases. A rule with `all` of ALWAYS and STOCK, and a group with `any` of ALWAYS and STOCK, both passed over when the stick is outside the repertoire, each with a control where the stick is known. Docstring gained a paragraph.
- `stryker.config.json`: added `tests/sim/item-at-least.test.mjs` after `hints.test.mjs`.

## Own-work check

- **Requirement:** after the change, the closed-list invariant must refuse an unlisted kind inside a list, and the rule-pick invariant must pass over a rule or group whose joined condition has a part outside the repertoire, while the foundation check and the quotations stay valid.
- **Check:** temporary source mutations, each reverted before commit (`git diff --stat -- src` is empty at the commit):
  1. `src/browser/sim/understanding.ts`, `joinedConditionInRepertoire`: checks only the first part. Run `npm test -- tests/invariants/test_program_rule_pick.py`. First version of the group case (`any` of NEVER and STOCK) did not catch it, because NEVER (`hereBelow` on stick) is itself outside the repertoire when stick is lacking. I changed the group case to `any` of ALWAYS and STOCK. With that, both the rule case and the group case fail under the mutation (exit 1, two FAIL lines). Restored: exit 0.
  2. `src/browser/sim/programs.ts`, `checkConditionList`: parts are not checked. Run `npm test -- tests/invariants/test_program_closed_lists.py`: exit 1 with three FAIL lines (saved-game load, group conditions, programs with unlisted kinds). Restored: exit 0.
- **Rerun after revert:** both invariant files exit 0 (run logs under `.runs/executor-6/`).
- Ruff `check` and `format --check` on the two invariant files: pass.

## Commands run

| Command | Exit | Note |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (base, before edits) | 1 | 5 errors, as the handoff gives |
| `python -B .the-way/elements/common/foundation_check.py` (after edits) | 0 | "0 errors"; also after `git add` and at the commit |
| `npm test -- tests/sim/program.test.mjs` | 0 | 19 pass |
| `npm test -- tests/view/item-at-least-editor.test.mjs` | 0 | 10 pass |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | base failure now passes |
| `npm test -- tests/invariants/test_program_closed_lists.py` | 0 | 4 pass; with mutation 2, exit 1 |
| `npm test -- tests/invariants/test_program_rule_pick.py` | 0 | 10 pass; with mutation 1, exit 1 |
| `.runs/quality-venv/Scripts/ruff.exe check` on the two invariant files | 0 | |
| `.runs/quality-venv/Scripts/ruff.exe format --check` on the two invariant files | 0 | after formatting the closed-lists file |

Not run: `npm test` without a file (the handoff forbids it as the whole gate), the full `progression` measurement (forbidden). No walk: the slice changes no user-visible behaviour.

Run times: each `npm test` file ran in 3 to 20 seconds; none was long.

## Choices

- **Line 207 of `item-at-least-editor.test.mjs`** cited D-376 with a sentence that is in no binding paragraph of D-376. I changed the citation to D-288 with its binding sentence "A rule's row reads as a sentence and the window of the rule changes it", which is the closest binding sentence on the row. Rejected: keep D-376 and drop the line, which would leave a test holding the sentence without a line; and add the row sentence to D-376's binding text, which is a new decision meaning outside this slice. Cost if wrong: a reviewer who thinks the row formatting belongs to D-376 would move the line; a one-line change.
- **Rationale rewrite** "one condition over several rules, which holds or fails for all of them together" replaces "two conditions joined, since the condition of a rule is single". Rejected: to say nothing about conditions joining, which leaves the rule-group reason vague. Cost: low, Rationale is not binding.
- **Rule-pick group case** uses `any` of ALWAYS and STOCK rather than NEVER and STOCK, because NEVER is itself outside the repertoire when the stick is lacking, so it could not isolate the second part. Cost: none, the test is stronger.
- **Program identities test (`program.test.mjs:306`)** keeps the D-23 quotation with the new full sentence. Rejected: removing the line, since the handoff asked for the line to go with the words.
- Decision-skill step 4.4 (neighbours of a changed binding sentence): no invariant text needed editing. `program-rule-pick` and `program-closed-lists` still derive from D-23, and D-23's *Verification* still names both. D-491 derives from D-23 and names both invariants. No further decision narrows D-23 by quoting the changed sentence.

## Reach beyond the dispatch

- Read `.the-way/elements/decisions/skill/SKILL.md` steps 1 to 4, and `template.md` lines 265 to 300 and the binding-sentence rules, for the decision write and quotation rule. Read `.the-way/elements/common/foundation_check.py` lines 70 to 110 (the quotation and binding-sentence rules, only the part that defines them).
- Read the `src/browser/sim/understanding.ts` repertoire functions (lines 180 to 230 and 290 to 305), and `src/browser/sim/programs.ts` `checkConditionList` (around lines 216 to 240), `src/browser/sim/types.ts` (the `ConditionList` type), `src/browser/sim/program.ts` (lines 320 to 350 and 878 to 900), `src/browser/sim/data/conditions.ts` (connectives) — to design the test shapes and the mutations. Reading only, no edits outside the mutations, both reverted.
- Read the global rules file `a note in the author's private notes` before the commit (hook-delivered).

## Working copies

No worktree, clone or script copy was made. Test output logs are in `.runs/executor-6/` (`program-test.log`, `editor-test.log`, `mutation-test.log`, `closed-lists.log`, `rule-pick.log`, the `*-mutant*` and `*-final*` logs). They are the output of the product's own test runs; the directory is ignored by `.gitignore` under `.runs/`. The mutations were source edits in the worktree, not copies, and were reverted.

## Other places that state what changed

Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` for "never written as expressions", "two conditions joined", "conditions are chosen", "one level deep", and "text field taking".

Found and handled:
- `foundations/decisions.md` D-23: changed as above.
- `foundations/decisions.md` D-491 (binding sentence and Verification/Rationale/Rejected): already states the moved text; no change needed, as the entry was written by the foundation step.
- `tests/sim/condition-tree.test.mjs:100`: quotes D-491's binding "Conditions are chosen from a closed list, never written as expressions." It still matches; no change.
- `tests/sim/program.test.mjs:306`: changed as above.
- `.agents/skills/loop2-balance/SKILL.md:268` and `.claude/skills/loop2-balance/SKILL.md:268`: "one level deep" about balance-measurement runs, not the rule-group sentence. Not related; no change.
- `foundations/decisions.md` D-477 and the Rationale of D-477 (line 13604 and 13633): "one level deep" about fed attempts. Not related; no change.

Nothing outside my *Change* was changed.

## Defects left uncorrected

None observed in my area. The base run of `foundation_check.py` showed only the five quotation errors, now fixed.

## Unread material

- `.runs/task-cycles/warunki-i-laczniki-regul/task.md` and `plan.md`: read only through the passages the handoff copies; not opened further.
- `foundations/invariants.md` lines 248-263 (program-rule-pick) and 364-374 (program-closed-lists): read as the handoff's *Read* gives; not changed.
- `foundations/glossary.md` (`program rule`, lines 53-58): not read, not in this slice's *Change* (the glossary is another slice's work).
- `.the-way/elements/decisions/read.md`, `decide_entry.md`, `template.md` beyond the parts above, and `elements/common/way_of_working.md`: not read whole; the decision was written by the rules of the copied SKILL steps and the lines above.
- `tests/invariants/program_fixture.py`: read whole.
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-simulation-module.md`: named in the handoff's *Read*, not opened by me; I followed the test patterns already in the files I edited.

## Searches not found or unclear

- The handoff quotes line 207 of `item-at-least-editor.test.mjs` as D-376's binding sentence. No binding paragraph of D-376 states the row sentence "Mam co najmniej 5 szt. · Patyk" (the sentence appears only in D-288's *Verification* and in D-288's *Rationale*). The cause is that the test cites a sentence that no decision states yet; the test's expectation is probably a later decision's text. Changed to D-288, see choices.
- None else. The connectives sit in `src/browser/sim/data/conditions.ts` (`CONNECTIVES`, line 58), as the slice's *Choice* gives; I did not change that file.
