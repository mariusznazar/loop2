# Handoff — review of the whole change (`review-change`)

You review, as an agent that made none of it, the whole change of one task cycle of the-way. Method: read `.the-way/task-cycle/review/SKILL.md` (`review-change`) whole, and a file it names only when the step or variant that names the file comes. Variant: the whole change. You are read-only: you change no file in the worktree, you run no full gate (the human's launch message holds back every full gate, `npm test` without a file included; a focused check your method asks for is yours to run, and `python -B .the-way/elements/common/foundation_check.py` and `python -B .the-way/instruction-files/check_instructions.py` are allowed).

- Worktree: ``, branch `task/przewodnik-reguly-ogolne`, `.the-way` at `389d57f135b5a412c9eb4088675ea51271316711`. Range to review: base `27e72a9ea4331e85530c3e609c7380b2562de215` to head `f33157f7` (`git diff 27e72a9e f33157f7`; 40 files, 673 insertions, 1929 deletions). Read the full diff of the range.
- Frozen task (read whole): `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md` (Polish). Plan: `.runs/task-cycles/przewodnik-reguly-ogolne/plan.md`. No spec. No move of the pin.
- Answers of step 4: trust boundary: no; irreversible operation: no. No screen changes look or behaviour (acceptance criteria): a change to any file that draws or computes something in `src/browser/` other than a comment is a blocking finding.
- Foundation and guidelines: select your own, by the parts of the change (`browser-view`, `agent-workflow`, `product-foundation`), as `.the-way/elements/common/way_of_working.md` "Reading the foundation" and `.the-way/product-guidelines/reading.md` give. The styleguide `guidelines/styleguide-browser-view.md` is now ~84 000 tokens and the five guideline files must total at most 120 000 (acceptance criterion): read it as your method asks.
- Working copies: only in `.runs/review-whole/` under the ignored `.runs/` of the worktree (never the system temporary directory); remove each before you return, as the method says, and state in your report where each stood and that it was removed. Report: `.runs/task-cycles/przewodnik-reguly-ogolne/reports/review-whole-report.md`; its first line is `PASS <sha>` or `FAIL <sha>` or `questions`; it holds **Unread material** and **Searches not found or unclear**.
- `cycle.md` and files of the record directory not named here are not yours to read.

## What the cycle did (route: planned slices; every slice had NO review of its own — you judge them all)

Commits of the range, in order (`git log --reverse 27e72a9e..f33157f7`):

- `87f0cb48` docs: :memo: the destructive buttons stand in D-507 of their own question, with their reasons, rejected ways and tests, D-44 keeping the destructive button a
- `ef4be9f1` docs: :memo: the sentences of the body row of a map run leave D-39, D-40 and D-44 for D-509, which narrows D-39 and D-40, while they keep the roles of the fi
- `e0b3f980` docs: :memo: the state bar of a program rule and the lines of a bracket of a condition leave D-39 and D-40 for D-510 and D-511, which narrow them, while D-40
- `b1d7af23` docs: :memo: the sentences of the badge over the mage's head, the icon flying to the mage, the bar of a requirement in the header and the plaque of a discove
- `75020707` docs: :memo: the sentences of the circle and the bar of the solved maps, the card of a character on Siedziba, the bar of the practice of a tree and „Odbier
- `26e18f7d` docs: :memo: the waiting texts of the forms leave D-44 for D-514, the answer to a request for a password-reset link for D-222 and the sentence of the kitchen
- `3fd31ba2` docs: :memo: the rule "Sections of screens" stands after the kitchen-sink page under D-38, the stylesheet rule moves behind it, and the table of roles follow
- `19b48dca` docs: :memo: the three sections of Siedziba become the section "The screen Siedziba" after the further rules, with its decisions, its files and the rules no 
- `0fe9a41b` docs: :memo: the rule "Sections of screens" says that the section of a finished screen holds its decisions, its file and the rules no decision states, and th
- `3f509d9d` docs: :memo: the section "The screen Postać" becomes the short form of a finished screen, stands after "The screen Siedziba", and the rule that the picture 
- `341087e2` docs: :memo: the section "The screen Mapy" becomes the short form of a finished screen after "The screen Postać", and the rule that a screen is entered by a
- `8a38c9fc` docs: :memo: the rules "Program editor", "The window of a rule and of a rule group" and "Hints of the tutorial" become general rules before "The screen Siedz
- `039d2650` docs: :memo: the four sections of the map run become the section "The screen of a map run" with the order of the layers of the scene, to which the skill "loo
- `cd394caa` test: :memo: the decision lines of the account screen test quote the sentences where they now stand, the waiting texts of the forms at D-514, the destructive
- `8c4d53ed` test: :memo: the decision lines of the shared controls, item-details and resurrection-plaque tests quote the sentences where they now stand, the D-44 paragra
- `c4685bb8` test: :memo: the decision lines of the Siedziba screen test quote the sentences where they now stand, the frame of the card and the dot at D-447, the destruc
- `23cb89e3` test: :memo: the decision lines of the body row test quote the sentences where they now stand, the health cell and the frame of the temperature cell at D-509
- `8c813632` test: :memo: the decision lines of the character screen test quote the sentences where they now stand, the destructive buttons at D-507 and D-44, the frame o
- `395276be` test: :memo: the decision lines of the card Wyślij na wyprawę test quote the sentence of the tile's line at D-447, and the comment on the warning over „P
- `fa523b5e` test: :memo: the comments of the stylesheet of Mapy, of the screen's tsx and of the hint test cite the rules where their sentences now stand
- `20e5675c` test: :memo: the comments of the program panel's stylesheet, of the hint control and of the run screen cite the rules where their sentences now stand
- `b228eb0a` test: :memo: the decision lines of the program list and trip plan tests quote the destructive buttons at D-507 and the waiting texts at D-514, and the commen
- `af96e333` test: :memo: the decision lines of the rule editor, rule window and end window tests quote the destructive buttons at D-507, and the sentence of the kinds of
- `550eaaaf` test: :memo: the decision lines of the program panel and end question tests quote the destructive buttons at D-507, and the sentence of the kinds of the butt
- `115cbb2a` test: :memo: the decision lines of the scene and the drawing of the map tests quote the flight at D-365 and the icons of the drawing at D-512, and the commen
- `bd80b55e` test: :memo: the decision lines of the header and condition window tests quote the destructive buttons at D-507, the bar of a requirement at D-133 and the he
- `f33157f7` test: :memo: the decision lines of the previous save and menu bar tests quote the awaiting control at D-44's new sentence, and the form buttons' texts at D-5

Stages and reports (full report of each executor, in `.runs/task-cycles/przewodnik-reguly-ogolne/reports/`; read them as the method says, each with its **Other places that state what changed**, **Unread material** and own-work check):
- Foundation entries (D-507, D-508): commit `87f0cb48`, `foundation-entries-report.md`.
- Slices 1-5 (decisions; D-509 to D-514 and the moves of sentences out of D-39, D-40, D-44): `slice-1-report.md` … `slice-5-report.md`; commits ef4be9f1, e0b3f980, b1d7af23, 75020707, 26e18f7d.
- Slices 6, 6b (repair of the rule "Sections of screens"), 7, 8, 9, 10 (styleguide): `slice-6-report.md`, `slice-6b-report.md`, `slice-7-report.md` … `slice-10-report.md`.
- Slice 11: the first executor returned `blocked` (146 012 tokens; `slice-11-first-report.md`, branch reset, its commit kept as `refs/cycle-backup/slice-11-failed`); the retry (`slice-11-retry-report.md`, commit 039d2650) brought the five files to 119 860 tokens by shortening the wording of the finished screens' lists and removing 64 rules of the rebuilt parts, whose texts the orchestrator wrote outside the repository (`a file of the project's notes outside the repository` and four points in `prowadzenie-projektu-4-uwagi.md`, both ignored by git, outside the worktree) as the task's item 3 gives.
- Slices 12-25 (lines `decision:` of tests and comments): `slice-12-report.md` … `slice-25-report.md`.

## What to check beyond the method (the orchestrator's own doubts; judge them yourself, do not take them as settled)

1. Every item (1-11) of *To do*, both rows of *Settlements to record*, both *Questions carried to cycle*, the acceptance criteria and *Out of scope*, against the diff. Source fidelity: nothing in the new decisions, the styleguide rules and the removed-rule notes may rest on a reason the sources do not give. Slices 7-9 write "reasons" where the old text gave none (their reports list them) — judge them; the task's source discipline says a gap is a result, not something to fill.
2. Each moved sentence: its reasons, rejected ways and examples moved with it (task item 6, "Żaden sens zdań wiążących nie ginie"); the receiving decision's `narrows` relation named correctly (task item 6 second bullet) or not named where nothing collides (third bullet); D-508 states the criterion of row 2; D-507 holds the whole list of row 1; D-513 has *Rejected* `unknown`; the invariant `design-token-contrast` *Derives from* and the `invariants:` fields of the decisions it names (task item 11).
3. The line `decision:` of the test of „Odbierz” (`tests/view/headquarters-screen.test.mjs`, around line 2210): the plan's *Choices* said a line quoting D-246's sentence; slice 14 quoted D-44's sentence of the kind in `positive`. Judge which the task requires.
4. The table `## Roles` after slice 6: rows of moved roles name the carrying decision first, then the places' decisions (task item 8); slice 6's executor did not read all the new decisions whole.
5. The rule "Sections of screens", the sections of screens (decisions, one line with files, short list with reasons, *Good*/*Bad* each one line), headings kept ("The screen Mapy", "The screen Postać", "The screen Wiedza", "The list of accounts"), the rule D-466 cites kept, rules two screens share moved to general rules, the three shared parts as general rules (task items 1-5). The removal of 64 rules for length: only of the parts the task lets the cycle cut (task item 3).
6. D-38's example "ten required rules" (item 10); D-38's binding sentence untouched.
7. No product code changed: `src/browser/` files are comment-only (diff each); the two copies of the skill `loop2-scene-art` are byte-identical.
8. Run the foundation check and `check_instructions.py` and report their results; the five guideline files' size with `python -B .the-way/task-cycle/slice_size.py` or a count of characters ÷ 2.5.
