FAIL 8bc5865411c50ea9cbda52a1f0690c11f287d9e3

# Review of the return step — acf19245..8bc58654

Range: f33fd018 (D-268) and 8bc58654 (D-536, D-501, D-482), both `foundations/decisions.md` only (+29 −16). `git rev-parse HEAD` = 8bc58654, the head given.

Counts: 3 blocking (Important), 3 Minor, 0 out of scope.

## Important

### 1. D-268's rationale gives the wrong count of files for the base measurement: 105 and "sixteen more", where the measured base held 111, ten fewer than the head

Place: `foundations/decisions.md`, D-268 *Rationale*, "peaked at about 5.4 to 5.7 GiB summed with 105 test files on an imitation" and "sixteen more files left the sum within a noise of about 300 MiB".

What is wrong: the base runs (`.runs/measure/base-node-memory.txt`, `base-node-memory-perfile.txt`) ran in `.runs/base`, whose `git rev-parse HEAD` is b6e03ef6 (the merge base with `main`), not be1c3c1c. Counted the same way at both ends — files `tests/**/*.test.mjs` that name `page-document.mjs`:
- `git grep -l 'page-document.mjs' be1c3c1c -- 'tests/*.test.mjs'` → 105 (the task's number, at the commit the task was written on);
- the same at b6e03ef6 → 111, and `grep -rl` in the `.runs/base` tree → 111;
- at HEAD → 121, and the head runs (16:48–17:00) came after the last commit that adds test files.

So the measured step was 111 → 121, ten files, not 105 → 121, sixteen. The 105 was taken from the task (point 19 cites it "przy `be1c3c1c`") and not from the tree that was measured.

Why it matters: point 19 and Settlements row 3 ask D-268 to say what really holds the limit today, from the measurement. The rationale is where the next author reads how many files the 5.4–5.7 GiB went with and how many files added changed nothing. Both numbers are wrong as written.

Fix: "with 111 test files on an imitation" and "ten more files".

Contradiction: no

### 2. D-268's rationale calls 644 MiB the largest file of tests on the head, but in another head run a test file of the same stage peaked at 1959 MiB

Place: `foundations/decisions.md`, D-268 *Rationale*, "at about 5.1 to 5.5 GiB with 121 files, the largest at 644 MiB, the one case that grows to the limit on purpose aside each time" (and, for the base, "the largest file of tests at 1279 MiB").

What is wrong: 1279 and 644 come only from the two per-file runs (`base-node-memory-perfile.txt`, `head-node-memory-perfile.txt`), with `tests/view/page-document.test.mjs`, the on-purpose case, left out. The same stage measured on the head in `head-node-memory-run2.txt` has `peak_largest_process_MiB=1959`, and the command line it records is `... tests\sim\saved-game.test.mjs`. The first head run (`head-node-memory.txt` = `head-node-memory-run1.txt`) has 2024 MiB, but its process is not recorded, so it may be the on-purpose case. Read as it stands — "the largest [file of tests]", only the on-purpose case set aside — the sentence says every other file stayed under 644 MiB. One of the three head runs shows otherwise. The return report knows this (its *Defects left uncorrected*) but left it out of the entry.

Why it matters: D-268's own binding sentence names "memory running away in a test on none" as what reopens how the limit is held. The rationale is the record of the measurement this decision rests on, and as written it hides the one measured peak that bears on that trigger. A later author sizing the limit or judging a run would take 644 MiB as the measured ceiling of the stage.

Fix: limit the claim to what was measured, "the largest file on an imitation at 644 MiB" (1279 for the base), and add that a test on no imitation, `tests/sim/saved-game.test.mjs`, peaked at 1959 MiB in one of three head runs and far lower in another. Whether that is running away stays the request's question, as the return report proposes.

Contradiction: no

### 3. D-536's new clause `tests:` claims a test of the fallback scroll that no test has, and two parts of D-536 are now covered by neither a test nor an agent's comparison

Place: `foundations/decisions.md`, D-536 *Verification*: "…then nearest the middle, or the element's top to the top of the window where no scroll holds the frame whole; the scroll of a step of a later moment only where most of its element or its frame stands out of the window…". Code: `src/browser/view/controls/react-tutorial-step.tsx:260-264` (the fallback of `standingScroll`) and `:276-279` (`laterScroll`'s rule of half, `Math.min(element.bottom - element.top, area.height) / 2`).

What is wrong:
- (a) Sentence 4, "where no scroll does so, it scrolls the element's top to the top of the window, below each zone fixed or stuck to the top of the window", has no test. The clause says it does ("or the element's top to the top of the window where no scroll holds the frame whole"). The only test about a top at the top of the window, `tests/view/tutorial-step-place.test.mjs:100`, is a case where a scroll does hold the frame whole beside the element (its comment: "The frame stands at its left, 8 px from the top of the window"), so it takes the first branch. Probe: in a worktree of 8bc58654, `return Math.min(high, Math.max(low, Math.round(element.top - freeTop)));` was replaced by `return 0;`. Then `npm test -- tests/view/tutorial-step-place.test.mjs` exited 0 (5 pass) and `npm test -- tests/view/tutorial-step.test.mjs` exited 0 (30 pass). Logs: `.runs/review-return/mutA-tutorial-step-place.test.mjs.log` and `mutA-tutorial-step.test.mjs.log`. No other test file calls `standingScroll` or `laterScroll`, and none of the tutorial view test files asserts a scroll besides these two (searched for `scrollTo|scrollY|recordScrolls|scrolls`).
- (b) Sentence 5's "or less than half of the window's height for an element taller than the window" has no test either. The clause does not claim it, but nothing else covers it now. Probe: `const wanted = (element.bottom - element.top) / 2;` in place of the `Math.min` line, and both files again exited 0 (5 and 30 pass). Logs: `mutB-tutorial-step-place.test.mjs.log`, `mutB-tutorial-step.test.mjs.log` in the same directory.

Why it matters: the base Verification of D-536 was "an agent compares a change with the decision", which covered the whole decision, with its pair as examples. The new Verification is a `tests:` clause only. So both parts above now have neither a test nor a pair, and a change that breaks either is seen by no test and by no reviewer who trusts the clause (WAY-419, Important whatever the form). `return_step.md` lets the step drop the pair only for the parts a test holds and keep a pair "for a part no test holds". On top of that, the clause states for (a) something the tests do not do.

Fix: drop "or the element's top to the top of the window where no scroll holds the frame whole" from the clause, or name a test that holds it. Keep an agent's comparison with a pair for the parts no test holds: the fallback scroll below the zones fixed at the top, and a later moment's half of the window for an element taller than the window. The other way is a test for each of them.

Contradiction: yes — D-536, its *Verification* written by this change (the clause says tests hold a part the tests do not hold).

## Minor

- D-268 *Rationale*, "within a noise of about 300 MiB": the summed peaks spread 5517–5863 MiB on the base (346) and 5222–5666 MiB on the head (444). The noise the record shows is about 350–450 MiB. The conclusion stands, since the head sums lie at or under the base sums, but "about 300" understates the spread.
- D-268 *Rationale*, "So the limit on each process, and not the number of files, is what keeps the memory of a run in bounds": in none of the five runs did the limit fire. What kept those runs at 5.1–5.9 GiB was each file's own size (≤ 1279 MiB besides the on-purpose case) and the number of processes at once. The measurement shows that no count of files is needed. It does not show that the limit did the bounding. The binding sentence, that the limit and no count protects the machine, is a fair statement of the design. The "So" in the rationale draws more from the data than the data give.
- D-536 *Verification*, "only where most of its element or its frame stands out of the window": the sentence says "where that place gives its frame no room whole in the window". A frame partly out of the window has no room whole even when most of it stands in. The test at `tests/view/tutorial-step.test.mjs:843` holds the sentence's version, so only the wording of the clause is off.

## Verified as claimed

- D-268's binding sentence: the threshold of forty files is gone. In its place: the per-process limit, not a count of files, keeps the files on an imitation from the machine's memory, and a file killed though no case of it runs away, or memory running away in a test on none, reopens how the limit is held. This meets Settlements row 3, question 6 (the middle way) and point 19. The way the limit is held and the harness are not reopened: `tests/view/memory-limit.mjs` and `tests/view/page-document.mjs` are unchanged in the range and since the merge base b6e03ef6 (`git diff --stat b6e03ef6..HEAD` on both: empty). The invariant `document-test-memory-limit` and `guidelines/testing.md` "Tests on a document imitation" still agree with the decision. Neither states a threshold.
- The sums in GiB: 5517/1024 = 5.39, 5863/1024 = 5.73 → "5.4 to 5.7". 5666/1024 = 5.53, 5437/1024 = 5.31, 5222/1024 = 5.10 → "5.1 to 5.5": right. "No file was killed": `Memory limit` appears 0 times in all ten `*.stdout`/`*.stderr` under `.runs/measure/`; Node reports 5420/5420 (base) and 5515/5515 (head) passing in each run. Every 500 ms, as the script samples: right. The two `*perfile.txt` in `reports/` are byte-identical to those in `.runs/measure/`.
- The pair of D-268, as reworded, and its *Rejected* (questions 6 a/c and b) follow the task. The old measurement (24 files, 2.9 GiB, 1076 MiB) stays, so the comment at `tests/view/memory-limit.mjs:9-12` still gives a true reason for 2048 MiB.
- The binding sentences of D-536, D-501 and D-482 are unchanged. The diff touches only D-268's third sentence and the *Verification* lines of D-536, D-501 and D-482.
- D-536's six sentences are each cited by `decision: D-536` lines (21 in `tests/view/tutorial-step.test.mjs`, 8 in `tests/view/tutorial-step-place.test.mjs`). The places, the distances, the zones (header :741, a given zone :759, the menu „Konto” :864, the pinned bar :918), the fallback placement (:155, :172, :199, place:19, place:42), the first scroll (:219, :242, :779, place:78, place:100), the later scroll (:808, :843, place:123) and the scroll only once (:779) are held, except the two parts of finding 3.
- D-501's clause, cut at "off its element", is held by `tutorial-step-place.test.mjs:19` and `:42`. Both cite D-501 and assert the frame beside its element, off it. D-501's sentences say nothing of zones. D-482's clause, "the open menu „Konto” standing over its dimming", is held by `tutorial-step.test.mjs:864`, which cites D-482 and asserts `lifted > hole`. D-482's sentences say nothing of the frame's place. Neither clause claims what D-536 holds.
- Marks: `the cycle's` is right for all four entries. D-268's binding sentence carries row 3's meaning, but the trigger (a file killed though none of its cases runs away) and the reworded pair are parts the row does not give (`foundation_step.md`). D-536, D-501 and D-482 change in *Verification* with no row.
- Nothing else to correct: no tracked file outside `.the-way` names any of the 24 files deleted since b6e03ef6 (the 23 Python files and `tests/view/account-screen.test.mjs`), nor `account-screen` or `account_screen` (positive control: `test_simulation_isolation` found in `foundations/part_map.md` and `guidelines/testing.md`). Each of the 23 invariants cited by the deleted Python files is cited by an `invariant:` line in a test that exists at HEAD. Every non-glob path in `foundations/part_map.md` exists. `README.md` names only `tests/invariants/test_account_server_default_address.py` (exists) and describes the simulation and view tests as Node's. `foundations/glossary.md` and `foundations/invariants.md` say nothing of Python tests or `tests/invariants/`. No tracked file outside D-268's *Rejected* still speaks of forty files on an imitation.

## Declined to judge

- Whether `tests/sim/saved-game.test.mjs`'s 1959 MiB peak is memory running away in a test on none, which under D-268 would reopen how the limit is held. Its tests are out of the task's scope (group A, *Out of scope*), and point 19 gives a real memory problem to the request to name. Finding 2 asks only that the entry not hide the figure.
- The return report's own attribution of the 2024 MiB of the first head run to `saved-game.test.mjs`: `head-node-memory.txt` records no command for that run, so the attribution is unverified. It is a claim of the report, not of the files, and belongs in the request's wording.

## Checks run

- `git rev-parse HEAD` → 8bc58654 (matches). `git log acf19245..8bc58654`, `git diff acf19245..8bc58654`: read.
- `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree): exit 0, `0 errors`, no warning line (log `.runs/review-return/fc.log`).
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, `0 error, 0 warn, 134 info`.
- `.the-way` at fad4c659, which the gitlink records.
- Baseline in a worktree of 8bc58654: `npm test -- tests/view/tutorial-step-place.test.mjs` → exit 0, 5 pass.
- Mutation A (fallback of `standingScroll` → `return 0;`): `npm test -- tests/view/tutorial-step-place.test.mjs` → exit 0 (5 pass); `npm test -- tests/view/tutorial-step.test.mjs` → exit 0 (30 pass).
- Mutation B (`laterScroll`'s half without the window's height): the same two files → exit 0 (5 pass), exit 0 (30 pass).
- File counts on an imitation at be1c3c1c (105), b6e03ef6 (111), the `.runs/base` tree (111), HEAD (121); `git -C .runs/base rev-parse HEAD` → b6e03ef6. File times of the measurements compared with `git log` (head runs 16:48–17:00, after 1f546bc5; later commits only modify test files).
- Arithmetic of every MiB figure in D-268's rationale against the six `*node-memory*.txt` files in `.runs/measure/`.
- Not run: the full gate and the whole of `tests/invariants`, as the handoff forbids. Nothing but the cycle runs the full gate before the merge. No other test file was run, since the range changes `foundations/decisions.md` only, and the foundation check compares its `decision:` quotations.

## Reaches beyond the dispatch

- `.the-way/task-cycle/skill/foundation_step.md:20-60` and `.the-way/task-cycle/skill/return_step.md` (whole): to judge the marks and the rule on pairs a test holds.
- `.runs/measure/*` (the base and head runs, their stdout/stderr, `peak-memory.ps1`), beyond the two per-file files in `reports/`. The handoff's "other `*node-memory*.txt` in `reports/`" are not in `reports/`, and these are their originals.
- `src/browser/view/controls/react-tutorial-step.tsx:226-290`: to see which branches the tests of D-536 reach.
- `tests/view/tutorial-step.test.mjs:215-257, 640-719, 770-950` and `tests/view/tutorial-step-place.test.mjs` (whole): to check each part of D-536 against its tests.
- `foundations/invariants.md` `document-test-memory-limit`, `guidelines/testing.md:345-365` ("Tests on a document imitation"), D-501 (its sentences), D-482 (searched for zones, „Konto”, reach): to check the corrected clauses and the consistency of D-268.
- `README.md` (lines naming Python and `tests/invariants/`), `foundations/part_map.md` (paths), `foundations/glossary.md`/`invariants.md`/`environment_facts.md` (searched): for the return step's claim that nothing else needs correcting.

## Working copies

- `.runs/review-return/wt`: a worktree of 8bc58654 with `.the-way` initialized at fad4c659 and `node_modules` linked by a junction to the reviewed worktree's (no install). The junction was removed first, then the worktree (`git worktree remove --force`, `git worktree prune`). Removed.
- Remain, as evidence, in `.runs/review-return/`: `mutA-tutorial-step-place.test.mjs.log`, `mutA-tutorial-step.test.mjs.log`, `mutB-tutorial-step-place.test.mjs.log`, `mutB-tutorial-step.test.mjs.log`, `fc.log`, `ci.log`, `deleted.txt`, `invs.txt`, `d482.txt`.
- The reviewed worktree, its index and branch are unchanged (`git status --short`: only `.runs-npm.log`, there before).

## Unread material

- `foundations/decisions.md`: read whole D-268, D-536 and D-501. D-482 was read only through a search for its words on zones, „Konto” and reach, plus the changed *Verification* line. The rest of the log was not read.
- `.runs/task-cycles/testy-karty-i-python/task.md`: read *To do*, *Questions to settle*, *Context*, *Questions carried to cycle*, *Decisions in play*, *Settlements to record*, and the first line of *Out of scope*. Not read: the title block and *Need* (lines 1-27) and the rest of *Out of scope*.
- `reports/return-handoff.md`: not read. The return report and the range were enough to judge the step.
- `guidelines/testing.md`: read lines 345-365 only.

## Searches not found or unclear

- The handoff names "the other `*node-memory*.txt` in `reports/`": `reports/` holds only `base-node-memory-perfile.txt` and `head-node-memory-perfile.txt`. The others are in `.runs/measure/`.
- Which process gave `peak_largest_process_MiB=2024` in the first head run, and 1703 in the first base run: neither file records a command (the script added that line later), so whether it was the on-purpose case or another file is unknown.
- A test that reaches the fallback of `standingScroll` (`react-tutorial-step.tsx:260-264`) or `laterScroll`'s rule of half for an element taller than the window: none found (searched `standingScroll|laterScroll|ReactTutorialStep|react-tutorial-step` in `tests/` and `src/`, and scroll assertions in every `tests/view/tutorial-*.test.mjs`; the mutation probes confirm).
