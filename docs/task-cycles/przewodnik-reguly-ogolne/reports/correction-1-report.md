# Correction 1 report

**Status:** done

**Commit:** `836f6ea9` (on `014494ea`). Not pushed.

Files changed (added / removed lines):
- `foundations/decisions.md` +12 / -10 (D-507, D-44, D-511, D-512, D-133, D-514, D-509)
- `guidelines/styleguide-browser-view.md` +4 / -5
- `tests/view/accounts-screen.test.mjs` +1 / -0
- `tests/view/headquarters-screen.test.mjs` +1 / -1
- `tests/view/run-header.test.mjs` +1 / -2

## The remarks, as made, and how

1. **Five stale references (fix in this request).**
   - N1: `guidelines/styleguide-browser-view.md` „Contrast of every pair”: „(D-39)” removed after D-320's „wobec toru”; „(D-39, D-42)” became „(D-42)” after D-322's „wobec `panel`”.
   - N2: `src/browser/run-screen.css` (flying icon) and `src/browser/styles.css` (icons of the drawing): at head both already cite „(D-365, D-43)” / D-512 (done by the earlier fix, commit `c3a7488a`); nothing to change. Checked by `rg "D-40, D-43"` over `src/browser/*.css`: no hit.
   - N3: `tests/view/run-header.test.mjs` line 678 (test „after a completion the bar stands, met …”): the D-133 line that quoted the track and the unmet fill is dropped; the test loads no stylesheet. The line quoting D-133's met-requirement sentence stays. `:626` (stylesheet test) holds the track and the fill.
   - N-1: styleguide „Wciąganie…” now cites „(D-514)” in place of „(D-401)” (same length).
   - N-2: styleguide closed „+ nowa postać” now cites „(D-44, D-502)”.
   - The two places outside the task's scope, found by their words and checked against `git show 27e72a9e:foundations/decisions.md`:
     - „(D-44, D-222, D-279)” (the answer to a request for a reset link in `text` with a bar): D-222 holds the answer in `text` with the bar „(D-279)”; D-44 still holds „A form's server refusal and loss of connection appear as one sentence below the form in `warning`” unchanged, and the base had the same citation. No sentence left D-44 or D-222: left as it is.
     - „(D-44, D-39)” after „wyłączony wygląda jak każdy wyłączony przycisk”: the citation is the same at base; the disabled-button sentence is in D-44 („A control awaiting a server response is disabled with text in `text-disabled`”, unchanged) and D-40's `text-disabled`; the base D-39 did not hold it either, so no sentence of D-39 left. Left as it is. (This citation of D-39 was not exact at base either; it is not an effect of the move.)
2. **„Zablokuj” in the destructive list.** D-507 got a second paragraph: „„Zablokuj” of the list of accounts (D-411), which opens a confirmation, is a destructive button as well.” A paragraph of its own, since the first already holds three sentences (the limit) and the first sentence is quoted by about twenty test lines. *Verification* `tests:` names „Zablokuj” of the list of accounts drawn as the shared destructive button; the test is `tests/view/accounts-screen.test.mjs` („„Zablokuj” is a destructive button, and the confirmation's two buttons …”), which asserts the class `destructive` on „Zablokuj”; it now carries `decision: D-507` for the new sentence (the test existed; none invented). *Rationale*: the sentence on which buttons are destructive now names blocking an account, with D-411's own reason (ends the player's sessions in every browser, unblocking does not restore). The styleguide rule „States of shared controls” (the sentence that begins „Są nim …”, line 384-388) already lists „Zablokuj” with D-411; D-44's text names the list only by „(D-507)”; no other list found.
3. **The findings of the reading.**
   - 1 (blocking): D-511 now reads „In the program editor (D-288) the lines of a bracket of a condition — in the field „Warunek” of the window of a rule, in the row of a rule and in the header of a group — take the role `text-label` (D-40) …”; the *Verification* complies line names the three places; the *Rationale* reasons are true for all three (the lines draw a shape, the `text`/`selected` confusion); the styleguide's and the comment's references to D-511 stay as they were.
   - 2: D-44 first paragraph ends „… under the pointer (D-39) and is the plain button in all else.” (a continuation after the quoted prefix, so the 33 test quotes of that sentence stay true; one quote in `tests/view/headquarters-screen.test.mjs` ended with the full stop after „(D-39)” and now ends at „(D-39)”). D-246 not changed (the task accepted it).
   - 3: D-133 paragraph 2 reads „The bar of a requirement in the header has its track …”; the quote at `tests/view/run-header.test.mjs:626` follows.
   - 4: D-512 *Rationale* now says D-43 gives the icon with no text beside it `text-strong`, and that this decision names what that makes of the icons of the drawing.
   - 5: D-514 „*Rejected:* unknown.”; D-509's `complies` and `violates` lines end in `;` and `.`.
4. Remarks 3 and 4 of the human's list: nothing to do.

## Foundation compared with code
- D-507 / D-411 / `tests/view/accounts-screen.test.mjs` / `src/browser/view/accounts-screen.tsx` (class `destructive` on „Zablokuj”): agree. The styleguide list agrees.
- D-511 / `src/browser/program-panel.css:445-447, 809-811` and its comments `:403-408, :752-753` / styleguide `:1209-1212`: the three places the CSS draws now sit under the decision; agree.
- D-44 / `src/browser/view/controls/react-button.tsx:13-14` („the plain button with its text in `positive`”) / styleguide `:420`: agree after the added clause.
- D-133 / `src/browser/run-screen.css`, `tests/view/run-header.test.mjs`: agree. D-512 / D-43 / `src/browser/styles.css`: agree.

## Decisions written or changed
D-507 (new paragraph, *Verification*, *Rationale*), D-511 (binding sentence, *Verification*), D-44 (one clause), D-133 (two words), D-512 (*Rationale*), D-514 and D-509 (punctuation). No new decision. Each by the skill's rules (template limits: foundation check shows no excess), edited in place. Meaning accepted: the human's remarks 2 and 3 of the list; marked as the cycle's for the request description: D-511's wider scope and D-507's new sentence.

## Invariants written or changed
none

## Checks
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, „0 errors”.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, „0 error, 0 warn, 136 info”.
- Size of the five guideline files (characters ÷ 2.5, UTF-8): 299 791 characters = **119 916.4** tokens, at most 120 000.
- `node --check` on `tests/view/run-header.test.mjs`, `headquarters-screen.test.mjs`, `accounts-screen.test.mjs`: exit 0 each.
- `npm test -- tests/view/<file>.test.mjs`, one per call, for the same three files: exit 0 each (16:21:57-16:22:26).
- Not run: the full gate (held back), any push.

## Own-work check
Requirement most likely not met: the quotation of a changed sentence in a test no longer stands in the decision (D-44, D-133). Check: the foundation check, which compares each line `decision:` with the binding sentences, exit 0 after the edits; a second: `rg` of the D-507 list in other places found none beyond the styleguide. The three test files pass.

## Other places that state what changed
Searches (POSIX shell, `rg -U` with `\s+`, over `git ls-files`, `.the-way` left out): the D-507 list (`Przełącz\s+postać…„Zatrzymaj”`): the styleguide (already holds „Zablokuj”), the decision itself, test quotes of the first sentence (unchanged); „D-40, D-43” in CSS: none; „field „Warunek” of the program editor”: only D-511; the quotes of D-133 and D-44: changed as above. Changed outside the findings: none.

## Defects left uncorrected
- `guidelines/styleguide-browser-view.md:420` („przycisk w `positive` (D-44, D-39)”) and `:1074` („(D-44, D-39, D-246)” for „Odbierz”): D-39 no longer holds the sentence about the button „Odbierz” (it moved to D-246 / D-44); outside the five findings and the two named places, so only named. D-44 itself also cites „(D-39)” for it, as the task's own example wording does.

## Unread material
none (D-411, D-507, D-44, D-511, D-512, D-133, D-514, D-509, D-39, D-510 read as far as their binding sentences, *Verification* and *Rationale*; D-44's *Rejected* and the whole of D-133's and D-509's *Rationale* only in part).

## Searches not found or unclear
none

## Reach beyond the dispatch
`git show 27e72a9e:foundations/decisions.md` (named in the handoff) for D-39, D-44 and D-222; `.the-way/elements/decisions/template.md` and the decision skill's `read.md`, `decide_entry.md` for the limits. `reports/review-fix-report.md` and `reports/review-return-fix-report.md`: only the findings N1-N3 and N-1, N-2.

## Working copies
none made. The scratch files were in the session's scratch directory (`a scratch file outside the repository` and the system `$TEMP` copy of the base `decisions.md`, `old.md`), which the handoff's rule did not allow for working copies of the repository; the base text is a read-only copy of one file. Remainder: `a scratch file outside the repository` (copy of `27e72a9e:foundations/decisions.md`), left; the orchestrator may delete it.

## Choices
- D-507's new sentence in a second paragraph, not in the first sentence: the other way would have changed the quoted sentence at about twenty test lines and shortened nothing. Cost if wrong: none beyond a paragraph.
- D-44's clause appended after the quoted prefix, not placed inside it, so the quotations stay.
