FAIL e498ea6f0434cb54fec76bd2fb47e4c884eed9a2

# Review of the return step, 86f05b280..e498ea6f0

One blocking finding, three Minor, none out of scope. The question on To do 11 does not block: the entries say what the code does, and the player loses nothing.

## The question on To do 11

**Judgement: narrowing the entries to the code is right; the human confirms it at the merge.**

- To do 11 taken literally ("Zmiana wartości w użyciu jest zmianą reguły") covers every variable. The same point leaves everything standing after a change "po której reguły z wpisanymi wartościami zostają te same", and answer 5 gives the reason: "bo program robi dalej to samo". A value that no rule of the function holds changes no written-in rule, so that reason covers it, though the literal first sentence does not.
- The four sentences (D-93, D-131, D-440, D-442) match the code: `sameRules` and `sameUse` in `src/browser/sim/function-uses.ts`, `contentDiffers` in `src/browser/sim/programs.ts`.
- The author read this and did not run it. I ran it (`reports/reviewer-return-probe.mjs`), with a function whose one variable no rule holds.

| Act | What happens |
| --- | --- |
| Value changed in a map run | streak 10, beaten attacks 1 and the counts stay; no event |
| The copy after it | has unsaved changes, so "Niezapisane zmiany.", „Zapisz w programie” and „Porzuć zmiany” are there, and „Zakończ” asks its question |
| „Zapisz w programie” | the new value is on the list, the content revision stays 0, the judging stays at 12, and the state loads back |
| „Zapisz jako nowy program” | the new program holds the new value |
| „Porzuć zmiany” | the old value returns, the progress stays |
| Copy kept when the map run is closed by something else (`keepCopy`) | kept as „Las (z wyprawy)” with the new value |
| Value changed on Programy | written; revision 0, judging 12 |

So the change can be kept and is never dropped without a word: `copyDiffers` compares the program as written, values included, and not by its effect. The screen parts of row 2 I read in `program-head.tsx`, `run-entry.ts` and `end-question.tsx`; I did not click through them.

**For the human:** a value of an unused variable, once a rule takes that variable again, changes the rules, and then everything resets as at any change of a rule. Holding To do 11 literally would cost the streak and the judging for a change that alters nothing the character does.

## Critical

None.

## Important

1. **D-1208 and D-1147: the look of a variable lost its only check, and *Verification* no longer says it is unchecked** (`foundations/decisions.md`, *Verification* of D-1208 and D-1147). Blocking.
   - **D-1208** binds the name of a variable to `text-strong` on the background `variable-field`. At 86f05b280 its *Verification* named as unchecked "where a screen uses the two roles", with the pair "„Zbierz —” followed by the name „surowiec” on `variable-field`" against "the name of a variable on `plate-function`". The step removed both. It now names only that `variable-field` stands for nothing else, and `variable-place`.
   - The author's table gives `tests/view/function-variable-rows.test.mjs` as the check of "name on its field". That test reads the class `.rule-variable-name` and its text, never a colour. `design-token-contrast` compares the values of the tokens, not where they are used.
   - **Evidence:** in a copy of the head I set `.rule-variable-name` and `.variable-choice-place.chosen > .button` to `var(--plate-function)`, in `src` and in `dist/public`. That is the exact case the removed pair called a violation. All 315 tests of eight view files passed (function-variable-rows, variable-choice, variable-list, variable-picks, shared-controls, icons, gone-part-lines, over-screen), and so did `test_design_token_contrast.py` and `test_design_token_sources.py`. No file in `tests/` names `program-functions.css` or a background of these classes.
   - **D-1147**, "written in and underlined", has the same gap. The base named "the values … in the unfolded rules" as unchecked; the step dropped it. The test checks the class `.rule-variable-value`, not the underline.
   - **Why it matters:** the turquoise field is the human's own choice (M3, settlement row 16). With `none` in its place, no later review is told to look at it. WAY-419 grades both cases Important: a part that had a pair and has neither pair nor test, and a part neither checked nor named.
   - **Fix:** either name the parts again as unchecked and restore the pair (`variable-field` against `plate-function`; a value of a use underlined against one with no line), or add a check of the stylesheet, as `tests/view/icons.test.mjs:522` does for `plate-function`.

## Minor

1. **D-440 and D-442, the pairs:** "such a value changed and nothing reset" was copied from D-131. These entries speak of judgings erased and of a revision raised, so the pair should say that.
2. **D-131, *Rationale*:** "A changed value makes the character do something else" is now wider than the sentence it explains. None of the four entries says that the exception for an unheld value is the agent's choice, awaiting the human.
3. **D-1148, the list of variables:** the new `decision:` line at `tests/view/variable-list.test.mjs:178` quotes „rzecz” or „liczba”, but the test shows only variables that are things. A number in the list would complete it.

## What I compared and found right

- **Corrected sentences against the code:** D-164, D-292, D-293, D-547, D-988 (named unchecked), D-1148 (gone thing), D-1201 (map run, second use), D-1204 (value that stays, and the save that passes by no thing for the map), and the glossary entry "content revision".
- **D-293, "the time for the value of that use":** with the row reading the time of the rule without its value, the test fails, so it holds the part.
- **Removed pairs of D-126, D-164, D-289, D-310, D-547, D-990, D-992, D-1140 to D-1143, D-1148, D-1200 to D-1207 and D-1209:** each has a test with its `decision:` line. I read the bodies for most of them; for D-1200 (names), D-1205 and D-1209 I went by the quotation and the title in part.
- **Tests:** only `decision:` lines and one title changed; no assertion changed. No invariant test changed. No product code changed. No reserved choice taken.
- **The author's own-work check** named the right risk, a `decision:` line beside a test that does not hold the sentence. Finding 1 is that risk, at an older line.

## Declined to judge

none

## Checks

| Check | Result |
| --- | --- |
| `foundation_check.py` | exit 0, 0 errors |
| `check_instructions.py` | 0 errors, 0 warnings |
| The 13 changed test files, 2 processes, through heavy.py | exit 0, 173 of 173 |
| Probe of the unheld value | exit 0, table above |
| Stylesheet changed to `plate-function`, 8 view test files | exit 0, 315 of 315: nothing notices |
| The same, two contrast and source invariants | exit 0, 0 |
| Time read without the value of the use | exit 1, one test fails, as it should |

- `test_browser_view_token_values.py` and `test_browser_view_framework.py` could not judge the changed stylesheet: they fail in the copy also without the change, having no git index and no `node_modules` of its own there. The first passes in the worktree. Whether either would catch the change is unverified.
- Not run: the full gate (handoff), a browser walk (no behaviour changed).
- No command ran longer than 15 minutes.

## Reaches beyond the dispatch

`plan.md`, `cycle.md`, `foundation-report.md`: a search for unheld variables. D-40 and D-88: what they say of roles and of checks by hand. `src/browser/sim/` (function-uses, function-copy, function-acts, programs, game, kept-copy), the views named above, `program-functions.css`, `return_step.md`: to judge the entries against the code.

## Working copies

One, `.runs/reviewer-return/`, with a copy of the head; removed. The probe stands in `reports/reviewer-return-probe.mjs`.

## Unread material

- `guidelines/testing.md`: only its opening; the changes to tests are comment lines and one title.
- The changed decisions outside the variables' sentences: the passages in the diff, not each entry whole.

## Searches not found or unclear

none

# Review of the fix, e498ea6f0..6df0623af

PASS 6df0623afdd8e18f4beb475ad467c4c4c1af32ec

This verdict replaces the FAIL at the top, which stands for e498ea6f0.

- **Important 1 (D-1208, D-1147): fixed.** One new case in `tests/view/function-variable-rows.test.mjs` reads the game's stylesheets as the page links them, and holds the background and the text colour of a variable's name, in the rules and at a chosen place, and the solid underline of a value. The *Verification* of both entries is true again as it stands, so leaving `foundations/decisions.md` unchanged is right.
- **New Critical or Important findings in the fix:** none. The diff is that one test file; no product code and no entry changed. The case takes no value from the code it judges.

I broke the stylesheet myself in a copy of the head, one place at a time:

| Break | Result of the test file |
| --- | --- |
| none | exit 0, 10 of 10 |
| `.rule-variable-name` on `plate-function` | exit 1, the new case alone |
| the chosen place on `plate-function` | exit 1, the new case alone |
| `.rule-variable-name` in `text` | exit 1, the new case alone |
| the chosen place in `text` | exit 1, the new case alone |
| `.rule-variable-value` with no underline | exit 1, the new case alone |

**Limits, blocking nothing:**
- The case does not see a later rule that overrides these, as the author says. I searched the stylesheets: today no other rule changes the background, the text colour or the line of these classes, save the underline a chosen place gets under the pointer.
- It holds the look of the class `chosen`, not that the screen gives the class to a chosen place; no test names that class.

**Still open from the first review:** its three Minor findings, which the author lists as left uncorrected.

**Checks:** `foundation_check.py` 0 errors; the runs above through heavy.py with 2 processes, 15 GB free. Not run: the full gate, a browser walk.
**Working copies:** `.runs/reviewer-return/`, removed.
**Reaches beyond the dispatch:** `tests/view/game-stylesheets.mjs`, `program-functions.css`, to see what the case reads.
**Unread material:** none. **Searches not found or unclear:** none.
