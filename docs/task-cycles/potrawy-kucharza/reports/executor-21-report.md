# Executor-21 report: Slice 21 — „Ugotuj garnek” in the pick of a camp program

**Status:** done with concerns

- The change is made and committed. The handoff's focused command now exits 0 (64 of 64), after the coordinator's fix below.
- Changed outside my Change, on the coordinator's instruction: `tests/view/camp-programs.test.mjs`, commit `5225ba037`. Its stale expectation at line 114 is repaired: the camp pick now expects „Ugotuj” and „Ugotuj garnek” (greyed, since no branch is bought in that state) in „Żywność”, and „Działanie potrawy” in „Ciało”, with D-992 quoted. The product output already matched D-992; no product code was changed for it.
- Concern 2: one walk case (the reset "Zacznij od nowa" in the running UI) stayed unchecked; see the walk.
- Concern 3: I wrote a change into the main checkout `the main checkout` by mistake and reverted it (see Working copies and Problems).

## Coordinator's fix: checks after `5225ba037`

- `node --test --test-concurrency=2` on the camp and pick view files (every `tests/view/*` file whose name contains camp, pick, lantern, spells, item-, thing, branch, rule-, program-editor or lines; 776 tests, including helper `.mjs` files that node runs): exit 0, 776 pass, 0 fail.
- The handoff's focused command: exit 0, 64 pass, 0 fail.
- `npx prettier --check tests/view/camp-programs.test.mjs`: exit 0.
- `npx eslint tests/view/camp-programs.test.mjs`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py` after the commit: exit 0, "0 errors".

## Commits and files changed

- `6ece13b15` feat: :sparkles: open the camp's pot to any character that bought its branch
  - `src/browser/view/rule-picks.ts`: +24 / -3 (new `actionBranchBought`; the closed-action reason in `ownCellReason` now uses it and gives „gałąź niewykupiona” for camp programs). File is now 607 lines against the 800-line limit of D-425; the new function is far under the 200-line function limit.
- `a9b0aab0d` test: :white_check_mark: quote the sentences of D-196 and D-992 that the camp pot test holds
  - `tests/view/camp-cooking-pick.test.mjs`: new file, 105 lines, 6 tests. The first commit's decision-line quotes did not match the decision text, and `foundation_check.py` rejected them; this commit fixes only the quotes and the prettier layout.

## Checks (command and exit code)

- Test written first, before the code: `node --test tests/view/camp-cooking-pick.test.mjs` exit 1 with 4 assertions failing for the expected reasons (wrong reason text: got "wybierzesz w przejściu postaci, która ją kupiła", expected "gałąź niewykupiona"; and greyed true where open was expected for the one- and two-character cases). The map-program reason test and the „Ugotuj” test already passed before the code.
- `npm run build`: exit 0 (before the code, after it, and after the test commit).
- `node --test --test-concurrency=2 tests/view/camp-cooking-pick.test.mjs tests/view/rule-picks.test.mjs tests/view/branch-picks.test.mjs tests/view/camp-programs.test.mjs tests/view/thing-pick.test.mjs tests/view/lantern-pick.test.mjs`: exit 1. 64 tests, 63 pass, 1 fail: `camp-programs.test.mjs:114` („the picks of a camp program hold the closed lists of the camp alone…”).
- The same failing test on the base (`94cedeba9`, before my commits): the committed `rule-picks.ts` from `git show HEAD:` was built, then `node --test tests/view/camp-programs.test.mjs` exit 1 (16 pass, 1 fail). Restored my version and rebuilt (exit 0). The failure is pre-existing: it expects a camp pick without „Ugotuj” and „Ugotuj garnek”, while D-992 puts both cookings on the lists. My change does not alter `cookDish` or the greyed state of `cookPot` for a team without the branch, so the output of that test is the same except for the reason text, which that test does not read.
- `node --test tests/view/camp-cooking-pick.test.mjs` alone, after the quote fix: exit 0, 6 pass.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1 after the first commit (4 errors, all on quotes in my test); exit 0 after `a9b0aab0d` ("0 errors").
- `npx prettier --check src/browser/view/rule-picks.ts tests/view/camp-cooking-pick.test.mjs`: exit 0 (after the prettier write on the test).
- `npx eslint src/browser/view/rule-picks.ts tests/view/camp-cooking-pick.test.mjs`: exit 0.
- Size rule: not run as its own check (the size config is a separate ESLint run that I could not call on single files; my attempt printed "No files matching the pattern" and exit 2). By reading: 607 lines is under 800, and the new function is short.
- `npm test`: not run; not one of this slice's checks, and the cycle's full run is the place for it.

## Own-work check (section 3)

- Requirement that my work most likely misses: in a camp program, „Ugotuj garnek” must be open once any team character has the branch, not only the one in a map run, and must show „gałąź niewykupiona” (not the map reason) until then.
- Check: the six unit tests above, plus the browser walk below on the real page.
- Result: the unit tests pass for the one- and two-character purchases, for the reset state, for „Ugotuj” with zero, one and two characters, and for the map program's reason. The browser walk agreed on desktop and phone.

## Walk (walkthrough.md)

What the change alters for the player: in a camp program's pick the „Ugotuj garnek” cell gets the reason „gałąź niewykupiona” when nobody bought the branch, and opens when any character bought it. Shared code touched: `ownCellReason` for camp programs only; `addedRuleAction` (the „+ reguła” starter) iterates the camp actions and could now start with „Ugotuj garnek” if no earlier camp action is open. The earlier actions, such as „Zjedz”, are always open, so this is not reached in practice.

Environment: local game at `https://127.0.0.1:64261` (the `npm run local` start of this checkout; stopped at the end with `npm run local:stop`). Browser: Playwright CLI 0.1.22, headless, one session at a time. Account: a made-up address at `example.test`. States: composed with the simulation's own functions (a team of „Kucharz” (cook) and „Rzemieślnik” (craftsman), a camp program, all actions discovered), sent with the page's save request. The bought state had „Duży garnek” at rank 1 for the cook, checked in the composer.

| Case | By what | Verdict |
|---|---|---|
| 1. Camp program, no branch bought: „Ugotuj garnek” is greyed with „gałąź niewykupiona” | desktop 1280 × 720 session, DOM of the rule's action pick | pass: `button "Ugotuj garnek gałąź niewykupiona" [disabled]` |
| 2. Same state: „Ugotuj” is open | desktop, DOM | pass: `button "Ugotuj"` enabled |
| 3. Same state, phone 360 × 740 with touch | phone session, DOM and `phone-measure.js` | pass: same as case 1; measure `scrollsToTheSide: false`, `framesThatScrollToTheSide: []`, `textOverItsFrame: []`, `touchAreasSmallerThan48: []` |
| 4. Cook bought „Duży garnek”: „Ugotuj garnek” is open | desktop, DOM after sending the bought state and reloading | pass: `button "Ugotuj garnek"`, no reason text |
| 5. Same as case 4 on phone | phone, DOM and `phone-measure.js` | pass: open; measure clean (same fields as case 3) |
| 6. Second character buys it (open) | unit test only | not walked in the UI; the unit test passes |
| 7. Reset „Zacznij od nowa” takes the branch; rule stays and cell greyed again | UI not reached: the reset control did not appear in Programy in the composed state, and I did not trace what shows it | unchecked in the UI; pick level covered by the unit test „after the branches are taken…” |
| 8. Map program outside a run keeps „wybierzesz w przejściu…” | unit test only | not walked in the UI; the unit test passes |
| 9. Side observation | the first snapshot's page summary said "Console: 1 errors" before sign-in; the console saves show no messages after the session change | not investigated |

What I did not check: the reset flow in the UI (case 7), the second character's purchase in the UI (case 6), the map program's pick in the UI (case 8), and Firefox or Edge (not in this walk). I did not look at other screens. The side observation (case 9) has no bearing on the task as far as I can tell.

Console saves: `.runs/checks/slice21-desktop-console.txt` and `.runs/checks/slice21-phone-console.txt` (both report 0 messages at the time of saving). The browser tool also left `.runs/checks/console-2026-12-29T02-24-22-342Z.log`; I did not create it deliberately. Kept until the end of the cycle.

## Reaches beyond the dispatch (section 1)

- Read `guidelines/styleguide-browser-view.md` only in part: its role table, the rule „Program editor and the editing of a rule” and „A change is checked in both layouts”. The file has 1372 lines and the rest did not bear on this change (no colour, size or layout change).
- Read `guidelines/coding-browser-module.md` only in part: its file table and the rule „TypeScript i DOM”.
- Read `src/browser/AGENTS.md` to line 80 only.
- Read D-196 and D-992 whole, as the dispatch gives them by range.
- Read `.claude/skills/loop2-play/SKILL.md` sections the dispatch names, and the section „Save the console and the chronicle” (not named by the dispatch, needed for the console save).

## Working copies (section 3 and common.md)

- `.playwright-cli/` (composer `compose-cook.mjs`, the two state documents, the two send files, the make-send script): removed. Nothing kept there.
- Local game and browser session: stopped and closed.
- `.runs/checks/slice21-desktop-console.txt`, `.runs/checks/slice21-phone-console.txt`: kept until the end of the cycle.

## Other places that state what changed

- Searched tracked files (outside `.the-way`) for „Ugotuj garnek” and for „wybierzesz w przejściu” / „gałąź niewykupiona”. Found `foundations/decisions.md:11801`, the statement for camp programs: „In the pick of a camp program „Ugotuj garnek”, while it may not be picked there (D-196), stands greyed with „gałąź niewykupiona” and not with „wybierzesz w przejściu…””. It already states the new behaviour, so no change. D-196's *Verification* also says „Ugotuj garnek” picked in a camp program of any character once one character bought „Duży garnek” is compliant, and it matches.
- Named, not changed: `tests/view/camp-programs.test.mjs:114` (see Problems).
- None other: `PICK_REASONS.branchWithoutRun` appears only in `rule-picks.ts` and in `tests/view/branch-picks.test.mjs` and `tests/view/program-editor.test.mjs`, where it is about map programs, which I did not change.

## Choices (section 6)

- The camp reason is `PICK_REASONS.branchNotBought` in `ownCellReason`, and the map program keeps `branchReason(state)`. Rejected: changing `branchReason` for all programs. That would change the map program's reason outside a run, which the Goal says stays. Cost if wrong: none seen.
- For a camp program the „bought” test is `branchActionAvailable({}, kind)` (true when no branch opens the action) or any team character's `branchActionAvailable(character.skills, kind)`. It relies on `branchActionAvailable` being true for an action no branch opens, which is the existing semantics. Cost if the semantics change: „Ugotuj” could grey in a camp program with no characters; the unit test for zero characters would catch that.
- Conditions are not changed: `closedConditionReason` still uses `branchReason(state)`. No camp condition is opened by a branch, so this does not reach the camp pick; a future camp condition opened by a branch would show the map reason and would need the same change.

## Problems (as observed)

- `tests/view/camp-programs.test.mjs:114` was stale: its expected camp pick lacked the cooking cells and „Działanie potrawy”, which D-992 puts in the lists. Repaired in `5225ba037` as the coordinator asked (see the section above); the product was not at fault.
- Mistake: at one point I edited `src/browser/view/rule-picks.ts` (the main checkout) instead of the worktree path, inserting my 20-line function there. I checked that the main checkout held only that insertion (`git diff --stat`: 20 insertions) and restored it with `git checkout -- src/browser/view/rule-picks.ts`. `git status` in the main checkout is now clean. No other file in the main checkout was touched.

## Searches not found or unclear

- The reset control „Zacznij od nowa” did not appear on Programy in the composed state; I did not find the condition that shows it (its component is in `src/browser/view/saved-game-controls.tsx`, and `reset === null` hides it). Not traced further.
- `src/browser/AGENTS.md`, the styleguide and `coding-browser-module.md` were read in part (see Reaches). Unread parts are the rest of those files.

## Unread material (section 6)

- `src/browser/AGENTS.md` after line 80; `guidelines/styleguide-browser-view.md` except the parts listed above; `guidelines/coding-browser-module.md` except the parts listed above.
