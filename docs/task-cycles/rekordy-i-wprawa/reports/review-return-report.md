FAIL 3a3b7bf76c16ac633e5da4f20dc9c717d6dab447

Review of the return step, range `219366eed..3a3b7bf76`, against the task and the entries the step writes or corrects.

## Critical

None.

## Important (blocking)

### 1. D-1532 is marked as held by a test that changes no program through the game

- **Place:** `tests/sim/journey-practice.test.mjs:267` (the added line `decision: D-1532`), `foundations/decisions.md:18147` (*Verification* of D-1532).
- **What is wrong:** the test puts another program into `journey.copy` by hand with the fixture `withJourney`. It calls neither `setProgram`, nor `switchProgram`, nor `inJourney`, the code through which the player changes the program on a journey. What it asserts of the change is therefore true by the fixture's own construction. Besides, it checks the practice only with `>=`, so practice added by a change would pass too. The step nevertheless marks the sentence as held, and narrows *Verification* to the loot alone. The pair of the foundation step, "a switch of the program during a journey that empties what the journey has gathered", becomes one of the backpack alone.
- **Why it matters:** point 4 of the task, "Zmiana programu w trakcie podróży nie zmienia ani rekordów, ani wprawy, ani łupu", now reads as tested for records and practice, while nothing would show it broken. No pair tells an agent or a reviewer to look (WAY-419).
- **Evidence:** in a copy of the build I changed `inJourney` in `dist/browser/sim/outing.js` so that an act which changes the copy of a journey sets `practice: {}` and `practiceFrom: 0`. `journey-practice.test.mjs`: 10 of 10 pass. Also green with that fault: `outing`, `journey-faults`, `journey-pace`, `saved-game-journey`, `journey-run`, `journey-beside` in `tests/sim/` (111 of 111) and `journey-program`, `journey-chronicle`, `journey-screen`, `journey-practice-line` in `tests/view/` (42 of 42).
- **Fix:** let the test edit with `inJourney(state, (shown) => setProgram(shown, …))` and switch with `switchProgram`, and compare the practice, threshold, records and backpack for equality right after each. Then the loot is held too and *Verification* can be `none`. Otherwise remove the line, and name records, practice and loot as unchecked, with the former pair. The product code itself keeps these today; only the check is missing.

### 2. D-447 loses the pair for a part that no test holds: the screen Postać gives no records

- **Place:** `foundations/decisions.md:5298-5299`.
- **What is wrong:** the foundation step (`ac5ee845a`) gave this part the violating example "the records in the header card of the screen Postać", and it stood until `219366eed`. This step removes the pair and only names the part unchecked. I found no test of it: no test in `tests/view/` of the screen Postać gives a character records and looks for their absence, and every D-447 line on the records stands at a test of the card in Siedziba or of its line.
- **Why it matters:** this is row 8 of *Settlements to record* and point 6 of the task. Naming a part unchecked is not enough where the foundation step gave it a pair (section 3 of the method, WAY-419); "Verification" of the decisions template also keeps a pair for a part no test holds.
- **Fix:** a test that draws the screen Postać of a character with records 31 and 18 and finds neither, with a line D-447; or the pair put back for that part.

### 3. D-200 says that no test checks a part that a test holds

- **Place:** `foundations/decisions.md:8864-8871`, and the same claim in the return step's report.
- **What is wrong:** *Verification* says no test checks "that a rank bought for a travelling character after its journey has ended acts from its next start", and gives a violating example for it. `tests/sim/journey-beside.test.mjs:194` checks exactly that and carries a line for that sentence of D-200: after the return it buys a rank, asserts the ended journey unchanged, and finds the rank in the next journey and in the next map run.
- **Why it matters:** the entry states something false about the repository, and the template allows a pair only for a part no test holds. The consequence is small and errs on the safe side; I grade it Important because the content of an entry that disagrees with the code keeps that grade (WAY-364).
- **Evidence:** with `journeyGoing` in the copied `branch-ranks.js` made true for an ended journey too, that test fails ("a rank is bought in a journey going on, paused or ended, and acts from the next start").
- **Fix:** take the part and its violating example out. The other two parts, no purchase in the map-run view and the map run that closes the purchases of a travelling character, stay.

## Minor

### 4. D-1530: the part named unchecked is exercised by tests without its line

- **Place:** `foundations/decisions.md:18112-18117`.
- The fixture `aboutToEnter` ends a „Wędruj” on the tile of the camp, and `tests/sim/journey-purchases.test.mjs` and `tests/sim/journey-beside.test.mjs` go on from such a return; the former asserts the completion as a precondition. By the template a test counts only by its line, so the entry is not wrong in form. One short test with a line D-1530, asserting the completion and the loot, would remove the part and the pair.

## What holds

- D-368 and D-931 are word for word those of `origin/main`.
- The binding sentences are unchanged in the range. The other new lines stand at tests that hold the part they quote: D-1530 (the return with its loot; „Zakończ” and „Restart”), D-1531 (seven lines), D-1533 (two lines). I opened each.
- The pairs removed from D-190, D-287, D-492, D-1013, D-1470, D-1531 and D-1533 concern parts that tests with a line hold; D-1530's removed example of „Zakończ” is held too.
- No product code, no invariant test, no reserved choice, no trust boundary and no screenshot in the range. No walk is due, as the report says.
- The author's own-work check (each quotation word for word) fits the form of the lines. It cannot catch findings 1 to 3, which concern what the tests do.

## Declined to judge

- Whether the unchecked parts of D-368 on `origin/main` are right: text of the target branch, which the task does not change.

## Checks

- `git rev-parse HEAD`: the head given; the worktree clean before and after.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, exit 0.
- The 7 changed test files, `node --test --test-concurrency=2`, in my copy: 111 of 112 pass. The one failure, a test of the stylesheet in `journey-records-card.test.mjs`, came of my copy, which lacked `src/`; the same file run in the worktree: 9 of 9 pass.
- `journey-beside`, `journey-purchases`, `journey-practice`, `outing` unbroken: 51 of 51 pass.
- The two deliberate faults of findings 1 and 3, as described there.
- Not run: the full set and whole directories (the user's limit); `check_instructions.py`, since the range touches no instruction file.
- No command ran longer than 15 minutes.

## Reach beyond the dispatch

- `guidelines/testing.md`, whole: the range changes test files.
- `.the-way/elements/decisions/template.md`, "Verification" and its neighbours: the rule the step applies.
- The binding sentences and *Verification* of the 14 decisions the branch changes, and the invariant `journey-practice`, by script from git: to compare each part with its tests.
- `src/browser/sim/outing.ts`, `branch-ranks.ts`, `journey-records.ts`, `wander.ts`, parts of `programs.ts`, `game.ts` and `journey-store.ts`, and the tests with lines of these decisions: to see what they hold.

## Working copies

- `.runs/review-return/w` (copies of `dist`, `tests`, `package.json`): removed with `.runs/review-return`.

## Unread material

- *Rationale* and *Rejected* of the changed decisions, read in part; the range does not change them.

## Searches not found or unclear

- A test that the screen Postać gives no records: not found (finding 2).
- A test that a change of the program through the game leaves the practice and the records of a journey: not found (finding 1).
