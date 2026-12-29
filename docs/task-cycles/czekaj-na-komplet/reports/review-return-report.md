FAIL c2e9d3216b52e3c7273d53ee12ba8ef7cb527230

# Review of the return step, 7559bba9c..c2e9d3216

One blocking finding, one Minor, none out of scope.

## Critical

none

## Important

### 1. D-287 now says no test checks what the screen Postać keeps active, while a test does

- **Place:** `foundations/decisions.md`, D-287, *Verification* (line 12779): "No invariant and no test checks what Siedziba and the screen Postać keep active."
- **What is wrong:** `tests/view/character-screen.test.mjs:739`, „Kup” is active beside a map run that waits in a pause and beside an ended one, asserts that „Kup” on the screen Postać is not disabled while the map run waits and after its end. It carries the D-287 line for exactly the sentence "Siedziba, the screen Postać and the screen Mapy keep active what the simulation allows" (line 740). The description this step removed named that part ("„Kup” on the screen Postać active while the map run waits and after its end"); the step dropped it and kept the unchecked part unqualified.
- **Why it matters:** the field exists to tell an agent and a reviewer which part no gate run checks (the decision template, "Verification": the part "that no invariant and no test checks"). The new sentence is false for one of the two screens it names. This is the same kind of fault the step says it searched for and did not find ("no further field says nothing checks something a test now checks").
- **Grade:** the entry the change writes does not agree with the tests, and the false sentence itself is the one a reader would read wrongly, so Important by the paragraphs of section 3 on WAY-263 and WAY-364. No behaviour of the game is affected.
- **Repair:** name only the unchecked part, for example "No invariant and no test checks what Siedziba keeps active, or what the screen Postać keeps active besides „Kup”." The pair can stay: it uses „Załóż” and „Zatrzymaj”, not „Kup”.
- **Evidence:** the test read whole, and run: it passes.

## Minor

### 2. D-287, the sentence of the link has no line `decision:` and is not named unchecked

- **Place:** D-287, "Wherever the sentence under „Wejdź jako {imię} →” stands, „Wróć do niego i je zakończ, żeby wysłać postać.” in it is a link to the screen of that manual map run …"; the tests `tests/view/send-card.test.mjs:647` and `:694`.
- **What is wrong:** both tests check the link and its address `#/postac/1/przejscie`, but no line quotes that sentence. The removed description named it. By the template a part whose test has no line reads as unchecked. The author's report says a D-287 line was added and removed because the check reads the sentence as part of the one before; it does not say which sentence that was, and the report leaves no trace of a part left without a line.
- **Why only Minor:** the sentence is not altered and its tests stand, so WAY-419 does not apply; line 695 covers the link where no character is picked ("the same sentence, its link included").
- **Repair:** quote from the start the check accepts, "Under the inactive „Wejdź jako {imię} →” of that card stands …", on through the sentence of the link.

## Declined to judge

- D-1022 needs its new number at the merge: the reconciliation's work, named by the author.
- D-447, first paragraph beside its last one on a waiting character: written before this range.

## What was checked and holds

- **The range:** decisions.md and comment lines of five test files only; HEAD is the head given.
- **D-545, `none`:** the first sentence is held in `carried-trees`; the second by the three new lines (the practice of 1 raised to 15 by the loop's payment keeps a tree whose tier needs 15; the renamed branch; the notice with names); the third in `carried-versions` 487 and 542. The removed pair's part, a tree that stays bought after a change of its data, has the lines of those two tests.
- **D-442:** each part of the removed description has a test with a line: `content-revision`, `program-list`, `tutorial`, `carried-programs`, `campaign`, `judging-record`, `saved-game`, `wait-switch`. Only the server's part has none, and the field names it.
- **D-490, `none`:** the start and its refusal, the load, and the button in the card all have tests with lines. The author's reading that the maps kept through a death are no part of its sentences is right, and that test stands.
- **D-287, the rest:** the inactive buttons, the pick, both sentences, the name, the card with no pick, the gear and the tab headings have tests with lines.
- **D-244, the new line:** the author only reasoned that the test fails if the game set things aside. A probe shows it: with the things of a waiting loop's list reserved from the camp, that test alone fails (12 of 13 pass).
- **The comment in `send-card.test.mjs`:** agrees with D-1022.
- **Other entries that should have lost their description:** each test block changed since the base was matched with its decisions by a script of my own. D-56, D-96, D-189, D-191, D-217, D-221, D-369, D-441 and D-501 still hold `tests:` and came up; the hunks show only a changed line of another decision, a comment, or a neighbouring test, so none was touched in the template's sense.
- No invariant or invariant test changed. No reserved choice. No screenshot in the range.
- The author's statement that no walk is due agrees with the change: comments and foundation text only.

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 2 warn |
| `git diff 7559bba9c..HEAD --check` | exit 0 |
| `node --test --test-concurrency=2` on `character-screen`, `send-card`, `carried-notice` (view), `carried-save`, `carried-trees`, `waiting-loop` (sim), on the `dist` standing in the worktree, built after the last change of `src` | 202 tests, 202 pass |
| Probe of D-244 on a copy of `dist` and `tests/sim`, unchanged | 13 pass |
| The same after `reports/review-return-probe-d244.py` | 1 fails, the expected one; 12 pass |

The exit codes of the two the-way scripts were not read apart from their pipe; the results are their printed totals. Not run: the full suite, StrykerJS and a build, as the handoff says. No command ran longer than 15 minutes.

The probe: in a directory holding copies of `dist`, `tests/sim` and `package.json` at `.runs/review-return/`, `python -B review-return-probe-d244.py` from the worktree root changes the copied `camp-minutes.js`; then `node --test tests/sim/waiting-loop.test.mjs` in that directory.

## Reaches beyond the dispatch

- D-179, D-244, D-1022, for the corrected comment and the new line; *Verification* of the nine entries listed above, to see whether a description should have gone.
- `.the-way/elements/decisions/template.md`, "Verification", and WAY-419: the rule the step carries out.
- `guidelines/testing.md`, for the changed test files.

## Working copies

`.runs/review-return/` (copies of `dist` and `tests/sim`, scripts): removed. The probe script is kept beside this report.

## Unread material

- `guidelines/testing.md`: read, but for a stretch of rows of the table of who may do what under "Trust boundaries" (accounts and the server), which the range does not reach. No rule of it is broken by the comment lines.
- *Rationale* and *Rejected* of D-244, D-179 and D-1022: not read.

## Searches not found or unclear

The dispatch names no foundation entries by identifier and no guideline file; I took the four entries the diff changes and those the changed comments name.
