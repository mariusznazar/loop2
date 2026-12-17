PASS 836f6ea97e121ab6a628eefcfbe731c092230f6d

# Review of correction 1 (review-change, variant: a correction for the human's remarks)

Range `014494ea..836f6ea9`, one commit, 5 files (`foundations/decisions.md`, `guidelines/styleguide-browser-view.md`, `tests/view/accounts-screen.test.mjs`, `tests/view/headquarters-screen.test.mjs`, `tests/view/run-header.test.mjs`). `git rev-parse HEAD` = `836f6ea97e121ab6a628eefcfbe731c092230f6d`, the head given. `.the-way` at `389d57f135b5a412c9eb4088675ea51271316711`, equal to the gitlink. Full diff read (`git diff 014494ea..836f6ea9`, `git log 014494ea..836f6ea9`).

Counts: 0 blocking, 2 Minor, 1 out of scope (Declined to judge).

## Findings

### Critical

none

### Important

none

### Minor

**m1. A code comment that lists the destructive buttons still lacks „Zablokuj” (WAY-420 sibling of the list the correction changed).** Place: `src/browser/styles.css:428-430`: „The destructive button: „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj”, „Usuń warunek” and „Usuń nawias” (D-507, D-44).” The correction added „Zablokuj” to D-507's list. This comment states the same list and cites D-507, but the correction did not change it. The correction's search for other places used `Przełącz\s+postać…„Zatrzymaj”`, which does not match here: the comment breaks the line between „na ten” and „program”, and the next line starts with ` * `. The comment was already incomplete at base: „Zacznij od zera”, „Odrzuć” and „Usuń z regułami” are missing too. So a reader takes it for examples sooner than for the list. Minor: it is a code comment, it cites D-507, which holds the whole list, and no behaviour depends on it. Fix: end the comment with the D-507 reference instead of a list („The destructive button, the buttons D-507 lists (D-507, D-44).”), or complete the list.

**m2. The clause the correction added to D-44 has no line `decision:` quoting it, though the test that held its meaning at base quoted it.** Place: `tests/view/headquarters-screen.test.mjs:2210`. The correction shortened the quote of D-44's first sentence so that it ends at „(D-39)”. The new clause „and is the plain button in all else” is quoted nowhere: a search for „plain button in all else” finds no hit in `tests/`. At `27e72a9e` this same test quoted „„Odbierz” is the plain button with its text in `positive` at rest and under the pointer (D-39).” The test still asserts that meaning: `:2232` `assert.equal(take.getAttribute("class"), "button positive")`. D-44's *Verification* also names „the button of the kind `positive` drawn as that kind”, which `tests/view/shared-controls.test.mjs:128-131` (`expectedClass: "button positive"`) holds. So the clause has a test, and WAY-419 is not reached. Only the line naming that test is missing. Minor. Fix: quote the full sentence at `:2210`, ending „… (D-39) and is the plain button in all else.”

## The remarks, made or not

- **Remark 1 (five stale references, plus the two places outside the scope): made.**
  - N1: made. `guidelines/styleguide-browser-view.md:231` „wobec toru” has no „(D-39)”, and `:234` reads „wobec `panel` (D-42)”. At head D-39 holds neither the badge's bar nor the plaque's frame (read at head).
  - N2: was already made at head, as the correction says. `src/browser/run-screen.css:1297-1298` cites „(D-365, D-43)” and `src/browser/styles.css:1631-1632` cites „(D-512, D-43)”. The same text stood at `014494ea` (`git show 014494ea:src/browser/styles.css`), from commit `c3a7488a`. `git grep "D-40, D-43" src/browser` finds no hit.
  - N3: made. The D-133 line in the test „after a completion the bar stands, met …” (`tests/view/run-header.test.mjs:677`) is dropped, and the met-requirement line stays. `:626` holds the track and the fill.
  - N-1: made. `:343` reads „Wciąganie…” (D-514), and D-514 holds it.
  - N-2: made. `:426` reads „(D-44, D-502)”.
  - `:357` „(D-44, D-222, D-279)”: left unchanged, and that is right on another ground than the correction gives. The correction says „No sentence left D-44 or D-222”. That is not so: at `27e72a9e` D-44 held „the answer to a request for a password-reset link (D-222) appears in that place in `text`, with a bar on its left in its own colour (D-279) and never in `positive`”, and at head that sentence stands in D-222. D-44 still holds „A form's server refusal and loss of connection appear as one sentence below the form in `warning`”, which is the place the styleguide sentence calls „w tym samym miejscu pod formularzem”. So the reference to D-44 still points at a sentence D-44 holds, and the other parts point at D-222 and D-279, which hold them. The reference is not stale, but the correction report misstates the fact. Its line has no consequence outside the report.
  - `:380` „(D-44, D-39)”: left unchanged, and that is right. D-44 holds the look of the destructive button at head as at base. D-39 holds the meaning of `danger` that the sentence uses. Neither sentence left.
- **Remark 2 (a fresh reading of the decisions the sentences moved between; its five findings fixed): made**, as checked under „The findings of the reading” below.
- **Remark 5 („Zablokuj” in the list of destructive buttons): made.** D-507 has a second paragraph: „„Zablokuj” of the list of accounts (D-411), which opens a confirmation, is a destructive button as well.” D-411 (read whole) says „„Zablokuj” is a destructive button and opens a confirmation”, so the two decisions agree.
  - **One list:** the first paragraph already continues its list with „… as well. So are …”. The new paragraph continues it the same way, with „as well”. The first paragraph holds three sentences, the most the template allows (`.the-way/elements/decisions/template.md:138-144`), so the new paragraph is the form the template leaves. The foundation check counts the limits and reports no error.
  - ***Verification***: it names „„Zablokuj” of the list of accounts drawn as the shared destructive button”. The test is `tests/view/accounts-screen.test.mjs:349`. It asserts `block.classList.contains("destructive")` on „Zablokuj”, opens the confirmation and checks its two buttons. The test existed before; its new line `decision: D-507` quotes the whole new sentence.
  - ***Rationale***: „blocks an account, which ends the player's sessions in every browser and which unblocking does not restore (D-411)” matches D-411's confirmation sentence and its rationale.
  - **Other places that state the list:** the styleguide (`:383-388`) already holds „Zablokuj” (D-411). D-44 names the list only by „(D-507)”. A code comment is left unchanged (m1).
- **Remark 3 (the slower local suite): nothing to do in this request**, as the remark says. Nothing was done.
- **Items 4 and 6-10: accepted**, nothing to do.

## The findings of the reading (`reports/correction-1-reading-findings.md`)

1. **D-511 scope (Important): fixed.**
   - The binding sentence now reads „In the program editor (D-288) the lines of a bracket of a condition — in the field „Warunek” of the window of a rule, in the row of a rule and in the header of a group — take the role `text-label` (D-40) …”. These are the places the CSS draws: `src/browser/program-panel.css:445-447` (`.rule-line-cell + .rule-line-cell`, the rule list; comment `:403-412` names the row and the header of a group) and `:809-811` (`.condition-bracket`, the window). D-511 now has the scope of D-510, the program editor.
   - `:846-847` (`.condition-deep`, the closing lines of a deep list in the window) is covered too, since it lies in the field „Warunek”.
   - The *Verification* `complies` example names all three places.
   - The *Rationale* claims no reason for a place where it does not hold. The first reason (the lines draw a shape and take the grey of the connective words) holds in all three places. The second (the confusion with `selected`) is stated as what was seen and is not claimed beyond that.
   - The styleguide `:1209-1212` and the comment references now agree with the decision.
2. **D-44 „plain button” (Minor): fixed.** „… has its text in `positive` at rest and under the pointer (D-39) and is the plain button in all else.” This gives back the base meaning („„Odbierz” is the plain button with its text in `positive` …”) without the name of the place, and adds nothing. „In all else” leaves only the text colour as the difference, as the base did. `react-button.tsx:13-14` and styleguide `:419` agree. The quote it shortened is m2.
3. **D-133 „in the header” (Minor): fixed.** „The bar of a requirement in the header has its track …” gives back the scope of the base sentences of D-39 and D-40 („… in the header”). The one test quote (`run-header.test.mjs:626`) follows. No other place quotes it (`grep "The bar of a requirement"` over `tests`, `src`, `guidelines` and `foundations`).
4. **D-512 *Rationale* (Minor): fixed.** It now says that D-43 gives the icon with no text beside it `text-strong`, which D-43's binding sentence at head says („where no text stands beside it — … in the drawing of the map — from `text-strong`”). It also says that D-512 names what that makes of the icons. True.
5. **Form (Minor): fixed.** D-514 reads „*Rejected:* unknown.”, and in D-509 `complies` ends with „;” and `violates` with „.”.

## Defects left uncorrected (the correction's own list)

`guidelines/styleguide-browser-view.md:419` („przycisk w `positive` (D-44, D-39)”) and `:1083` („(D-44, D-39, D-246)” for „Odbierz”). I judge these to be no defect. In both lines D-39 is cited for the role `positive`, whose meaning D-39 holds at head. D-44's own sentence about the button in `positive` cites „(D-39)” in the same way. `:1083` also cites D-246, which names „Odbierz”. Nothing remains to fix there. The earlier review of the return fix judged `:1084` (now `:1083`) true as well.

## Changed nothing it should not

- No product code changed. The test files changed only lines `decision:`: one added, one shortened and one dropped. No assertion and no expected value changed.
- No invariant test changed.
- No screen changes look or behaviour.

## Declined to judge

- The test of „Zablokuj” as a destructive button (`tests/view/accounts-screen.test.mjs:349`) carries no line `decision: D-411`, though D-411's binding sentence says the same. The line was missing before this correction, and D-411 is outside the remarks. Out of scope.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` (without `--skip-test-citations`): exit 0, „0 errors”.
- Positive control of the quotation check: in a scratch worktree of the head, I changed „(D-411)” to „(D-412)” in the new D-507 line of `tests/view/accounts-screen.test.mjs:350`. The foundation check then exited 1 and reported `accounts-screen.test.mjs:350`. So the check does compare each line `decision:` with the binding sentences, and its exit 0 on the head covers criterion (3).
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, „0 error, 0 warn, 136 info”.
- `node --check` on `tests/view/accounts-screen.test.mjs`, `headquarters-screen.test.mjs` and `run-header.test.mjs`: exit 0 each.
- `npm test -- tests/view/accounts-screen.test.mjs`: exit 0, 26 tests, 26 pass.
- `npm test -- tests/view/headquarters-screen.test.mjs`: exit 0, 66 pass.
- `npm test -- tests/view/run-header.test.mjs`: exit 0, 25 pass.
- These test runs took 16:26:29-16:26:59.
- Size of the five guideline files, counted as `.the-way/task-cycle/slice_size.py` counts (`read_text(encoding="utf-8")`, characters ÷ 2.5): 299 791 characters, 119 916.4 tokens. That is at most 120 000 and equals the correction's figure.
- Manual checks:
  - D-39, D-44 and D-222 compared at `27e72a9e` and at head, for `:357` and `:380`.
  - D-411, D-43 and D-510 read at head.
  - `git grep` for other places that state the D-507 list, which found m1.
  - A search for quotes of the D-44 and D-133 sentences, which found m2.
  - The `text-label` borders in `src/browser/*.css`, for D-511.
- Not run: the full gate (held back by the human's launch message) and any push. No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `foundations/decisions.md` at `27e72a9e` and at head:
  - D-39 and D-44, binding sentences.
  - D-222, whole up to *Rejected*, for `:357`.
  - D-40 at base, binding sentences, for D-511's old scope.
  - D-411 whole, for remark 5.
  - D-43 and D-512, binding sentences, for finding 4.
  - D-510 whole, for D-511's sibling scope.
  - D-133's fields at head.
- `src/browser/program-panel.css:403-416, 443-448, 750-755, 807-850`, for the places D-511 names.
- `src/browser/run-screen.css:1244-1300` and `src/browser/styles.css:425-434, 1355-1364, 1629-1634`, for N2 and m1.
- `tests/view/accounts-screen.test.mjs:340-369`, `tests/view/headquarters-screen.test.mjs:2209-2250` (and its `:2209-2210` at `27e72a9e`) and `tests/view/shared-controls.test.mjs:100-160`, for the quotes and assertions.
- `.the-way/elements/decisions/template.md:136-160`, for the paragraph limits.
- `reports/review-fix-report.md` (findings N1-N3, Declined to judge) and `reports/review-return-fix-report.md` (N-1, N-2, M-2, M-3 and its search note).

## Working copies

- `.runs\review-correction-1\` held:
  - copies of `foundations/decisions.md` at base and at head;
  - the checks' output files;
  - a detached scratch worktree `wt` of the head, with `.the-way` initialized, for the positive control.
- I removed the worktree with `git worktree remove --force` and `git worktree prune`, then removed the directory. No remainder.
- A word diff I first wrote to the session scratch directory (`a scratch file outside the repository`) was deleted at once, unread. I read the diff from `git diff` output instead.
- The reviewed worktree is clean, on `836f6ea9`.

## Unread material

- `reports/review-reading-report.md`: not read. The findings file `reports/correction-1-reading-findings.md` carried each finding with its evidence.
- `task-frozen.md`: read *To do* 1-11 (including items 6-9) and *Out of scope*. Not read: *Questions to settle*, *Context*, *Decisions in play* and *Settlements to record*.
- `reports/review-fix-report.md` and `reports/review-return-fix-report.md`: read only the lines of the findings named and the passages listed under „Reach beyond the dispatch”.

## Searches not found or unclear

- „plain button in all else” in `tests/`, `src/`, `guidelines/`: not found (m2).
- `D-40, D-43` in `src/browser`: not found (N2 already fixed).
- `a scratch file outside the repository`, the remainder the correction report names: not found. It is already gone.
