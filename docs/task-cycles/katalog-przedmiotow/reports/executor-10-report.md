# Report — executor of slice 10: view tests of the chronicle and of the credits name the three verbs

**Status:** done

**Commit:** `c73c36f1` on `task/katalog-przedmiotow` (base `acaa322c`). Files added by path: `tests/view/chronicle.test.mjs`, `tests/view/icons.test.mjs`. No product file changed.

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/view/chronicle.test.mjs` | 13 | 13 |
| `tests/view/icons.test.mjs` | 5 | 5 |

Both files needed a change; no file of the slice's Change was left untouched.

What changed, in short:

- `tests/view/chronicle.test.mjs`: the six fixtures `{ kind: "eat" }` now carry their target, `{ kind: "eat", item: "berry" }` (lines 166, 278, 525, 543, 826, 861 before the edit; `berry` is the food item of `src/browser/sim/data/items.ts`, id `berry`, name „jagoda”). The seven expected texts `"Zjedz — jagoda"` now read `"Zjedz — Jagoda"`, the form `targetName` gives (`src/browser/view/item-target-pick.ts`).
- `tests/view/icons.test.mjs`: in `ACTION_ICONS` the three lines now name the action labels from `src/browser/sim/data/actions.ts`: `"Zapal — ognisko, Zapal"` (was `"Zapal — ognisko, Zapal — patyk"`), `"Zasil"` (was `"Zasil — ognisko"`), `"Zjedz"` (was `"Zjedz — jagoda"`). The test at line 337 gets the new name in its title (`after „Zjedz”`) and its assertion `/^Zjedz: /` (was `/^Zjedz — jagoda: /`).

## Checks

Each check ran in the foreground, one file per call.

1. `npm test -- tests/view/chronicle.test.mjs`, on the slice base (before my edit): exit 1, 27 pass, 6 fail (log of that run: `.runs/executor-10-chronicle-base.log`, now removed). All six failures are the same: `TypeError: Cannot read properties of undefined (reading 'name')` at `actionSentence` (`program-editor.js`), reached from `startWords` and `eventEntry`, because the fixture `eat` had no item. The six failing tests: "the start of an action gives its entry in the words of the rule's row…", "an attack places the paragraph…", "„Restart” clears…", "„Zakończ” clears…", "a filter's window holds its newest entries…", "the paragraph stands in the window of Wszystko…".
2. `npm test -- tests/view/chronicle.test.mjs`, after the edit: exit 0, 33 of 33 pass.
3. `npm test -- tests/view/icons.test.mjs`, on the slice base: exit 1, 44 pass, 3 fail. The failures: the Opatrz-after-Zjedz test (`'Zjedz: „Meal icon”…'` did not match `/^Zjedz — jagoda: /`), the order-of-actions test (names `Zapal — ognisko, Zapal` / `Zasil` / `Zjedz` against the old names), and the "each line of the section" test (`Zapal — ognisko, Zapal: …` against `Zapal — ognisko, Zapal — patyk: …`).
4. `npm test -- tests/view/icons.test.mjs`, after the edit: exit 0, 47 of 47 pass.
5. `python -B .the-way/elements/common/foundation_check.py`, after `git add` of the two files: exit 0, output `0 errors`.

No new test was written, so there is no test-first run to record. No invariant test was touched.

Not run, with reason:

- The full suite `npm test` with no file: not run, as the handoff's limits say (a full run waits for a start signal from outside the cycle; it needs several gigabytes).
- `python -B .the-way/instruction-files/check_instructions.py`: not one of this slice's checks; not run.

## Own-work check (section 3 of the method)

- **Requirement** (from the plan's Goal and the task's passage at `.runs/task-cycles/katalog-przedmiotow/task.md:44`): programs name the targets of the three verbs; a chronicle entry reads the rule's row, such as „Zjedz — Jagoda”; the credit of each action's icon names the actions by their labels „Zjedz”, „Zasil”, „Zapal”; each case checks what it checked.
- **Check:** the two files run alone, before and after the edit (checks 1 to 4 above), and the expected texts are the literal labels and targets from the data, not computed by the code under test.
- **What it showed:** on the base both files fail for the reason the requirement predicts (the verb has no target, and the label still has the old form). After the edit both pass in full, with the same number of cases (33 and 47), so no case was dropped or weakened.
- **Mutation I did not run:** I did not run a mutant of `actionSentence` that drops the target. By reading the expectations: if the target were dropped, the expected `"Zjedz — Jagoda"` would no longer match, so the chronicle test would catch it. This is a reading, not a run.
- **Gap, not closed:** `tests/view/chronicle.test.mjs` holds no case for the entries of „Zasil” or „Zapal” with their targets; its only verb with a target is „Zjedz” (plus the existing „Idź — Jagoda” and „Zbierz — Patyk”). The requirement says the three verbs; this file covers one of them. I did not add cases, because the Change says each case checks what it checked. The orchestrator should decide whether that gap belongs to this slice or to a later one.

## Choices made

- **Fixture target `berry`** for `eat` in the chronicle tests. Rejected: a different food. The only food the chronicle tests need is the berry; cost if wrong: none known, the expected words name it.
- **Credit line for the match icon keeps both labels**: `Zapal — ognisko, Zapal`. Rejected: dropping `Zapal — ognisko` from the line, which would hide a separate action label (D-443 keeps „Zapal — ognisko” as its own kind, since the campfire is no item). Cost if wrong: a reader would not see the campfire's label in the credits.
- **Renamed test title** at `tests/view/icons.test.mjs:337` to `after „Zjedz”`. No invariant, no decision quotation depends on it.
- No invariant test was changed. No decision quotation was changed.

## Reach beyond the dispatch

- `src/browser/view/chronicle-entries.ts` (`eventEntry`, `startWords` call) and `src/browser/view/now-lines.ts` (`startWords`), `src/browser/view/program-editor.ts` (`actionSentence`), `src/browser/view/credit-lines.ts`, `src/browser/sim/data/actions.ts` (labels of `lightCampfire`, `lightItem`, `feedCampfire`, `eat`), `src/browser/sim/data/items.ts` (`berry`): read to learn where the words come from and why the old fixture crashes. Why: the expected texts must be the data's labels, and the cause of the base failure had to be named.
- `tests/view/chronicle-entries.test.mjs` as changed by commit `71b9766a` (slice 6): read for the pattern of an earlier slice on the same verb. Why: to keep the same form for the target.
- `git grep` of the repository for the old labels (see the search below).

## Working copies

- The four run logs `.runs/executor-10-chronicle-base.log`, `.runs/executor-10-icons-base.log`, `.runs/executor-10-chronicle-after.log`, `.runs/executor-10-icons-after.log` and `.runs/executor-10-foundation.log` stood in `.runs/` of the worktree. The facts they showed are in this report. They are removed before return.
- `dist/` is the product's own build output of `npm test`, not a working copy of mine; it stays.
- No worktree, clone or screenshot was made. Nothing to remove beyond the logs.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1 to 517 of 2261 only. Lines 518 to 2261 are not read. Why this matters little: the slice changes two test files and no file of the styleguide's rules (no screen, no CSS, no token). The rest of the file holds rules for the look of screens and controls.
- `guidelines/testing.md`, `guidelines/coding.md`, `foundations/part_map.md` (lines 1 to 35), `foundations/decisions.md` D-340 (lines 12183 to 12254): read whole.
- `walkthrough.md` and `ui_check.md` of the method: not read. Why: section 3 of the method asks to read them only before a change that alters what a screen shows or a behaviour a user sees. This change alters neither (see below).

## Other places that state what changed

Search: `git grep` in the worktree (excluding `.the-way`) for the old forms `Zjedz — jagoda`, `Zasil — ognisko`, `Zapal — patyk`, `Zapal — ognisko, Zapal — patyk`, and for `chronicle.test` and `icons.test` as file names.

- Found, none of them stating what my change changed: `foundations/decisions.md` lines 4326, 4331, 4332, 8141, 8149, 8857 to 8862, 10523, 10532, 12847 and `guidelines/testing.md` line 177 and `tests/sim/previous-programs.test.mjs` (lines 873 to 1535): these name the former verbs as the old save's words, the translation inputs of D-401, or as history in a decision. They are records of earlier text and are outside my Change. Not changed by me.
- No file names the two test files I changed, so no place states the old expectation of them.
- My change alters no product text (the product already showed „Zjedz — Jagoda” since slice 1; I only aligned the tests), so no decision's Verification changes because of it.
- Nothing changed outside my Change.

**Searches not found or unclear:**

- The plan's *Read* gives D-340 at `foundations/decisions.md:12016-12074`. In this worktree D-340 stands at lines 12183 to 12254, which is the range the dispatch gives; I used the dispatch's range.
- The plan's Goal says the three verbs must be named as programs' targets. I found no case for „Zasil” or „Zapal” in `tests/view/chronicle.test.mjs` (see the own-work check).

## Walkthrough

This change alters no behaviour a user sees: it edits only expected texts and the fixtures of two view tests, and the product's words are unchanged. So no walk of `walkthrough.md` is made.

## Problems observed

- The base of the slice had the two files failing: 6 cases in the chronicle file and 3 in the icons file, all because of the earlier slices' change of `eat` and of the verb labels. This is the reason for the slice, not a new defect.
- No defect in the product found.
