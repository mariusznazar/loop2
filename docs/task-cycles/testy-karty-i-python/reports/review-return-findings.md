# Findings of the review of the return step (range acf19245..8bc58654), in the reviewer's words: 3 blocking, then 3 Minor within the task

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
