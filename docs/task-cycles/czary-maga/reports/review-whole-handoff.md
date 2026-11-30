# Handoff — the reviewer of the whole change of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report.

## What you review
- The whole change by `review-change` (`.the-way/task-cycle/review/SKILL.md`, read it whole) with its variant for the whole change: read `.the-way/task-cycle/review/whole_change.md` and follow it (what you read, what you check besides section 2, the structure of the code the change leaves). You did not make it; you are read-only: you change no tracked file and make no commit.
- The range: base `6ee55e7ece37a1d31af87c46a0ed7ac9dc65234b` (the target branch `main` after `git fetch`), head `407cbdb14dc248d433965173be949778578e4974`. Compute the diff yourself (`git diff 6ee55e7e..407cbdb14dc248d433965173be949778578e4974`, `git log 6ee55e7e..407cbdb14dc248d433965173be949778578e4974`); confirm that `git rev-parse HEAD` is `407cbdb14dc248d433965173be949778578e4974`. The worktree: `the task's worktree` (branch `task/czary-maga`); pinned the-way: its `.the-way` (`45802dc2`). The change: 48 commits, 87 files, +6821 −553.
- Your report: `.runs/task-cycles/czary-maga/reports/review-whole-report.md`; its first line is `PASS 407cbdb1…` or `FAIL 407cbdb1…` (the full head sha) or `questions`; findings graded as the method gives; for each blocking finding the slice it comes from (by number and commit) or that it spans slices (name them) or comes from none (a gap of the plan, or the plan's *Foundation entries*), and the mark `Contradiction: yes|no` of a contradiction with the settlements of the task; each Minor finding with its place in the code and its own words, and say where a Minor finding lies outside the task. The report is the input of the cycle's scripts: its name begins with the role; if the harness refuses the write, return the report whole as your answer. Return its first line, its path and a one-line result of the checks you ran. Count and report how many decisions of your index you read whole (WAY-150).
- Your directory for working copies: `.runs/review-whole/` of the worktree (the two worktrees of the sizes: of the base `6ee55e7e` and of the head, each with `.the-way` populated and `node_modules` as a directory junction to `the main checkout of the repository/node_modules`; remove the junction FIRST with `rmdir` on the link itself, never a recursive removal, then `git worktree remove --force` and `git worktree prune`).
- `cycle.md` and the other files of the record directory are not yours to read, except those named in the table below and here.
- Never run the product's full gate (`npm test`, or `python -B scripts/test.py` with no file); the human asked that no full run starts before a signal. Run focused checks: `npm run build` then `node scripts/test-node-file.mjs <file>`, or `python -B scripts/test.py <file>` (one file), the foundation check (`python -B .the-way/elements/common/foundation_check.py`), the instruction-files check as `whole_change.md` says (the command `.the-way/installation/README.md` gives: `python -B .the-way/instruction-files/check_instructions.py` from the root; the orchestrator's last run gave 0 errors, 0 warnings), the test of the rule of size (`python -B scripts/test.py tests/quality/test_function_and_file_size.py`) in the worktrees of base and head, `python -B .the-way/task-cycle/change_file_sizes.py 6ee55e7e 407cbdb14dc248d433965173be949778578e4974`; StrykerJS on a changed range only where a finding needs it.
- Trust boundary: **yes** (`src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`): check crafted input at that boundary across the whole change. No irreversible operation.

## Working copies (word for word from the process)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## What you read (you select your own foundation and guidelines)
- The frozen task whole: `.runs/task-cycles/czary-maga/task.md`; the reviewed spec whole: `.runs/task-cycles/czary-maga/spec.md`; the plan whole: `.runs/task-cycles/czary-maga/plan.md` (amended in place by the orchestrator: slices 1, 6, 7, 13, 15 got files and failing tests as owners, slice 24 was added after slice 10: the record of each decision is `cycle.md`'s table of questions, which you do not read; the amendments are marked inside the slices' *Goal* sections).
- The foundation: select by "Reading the foundation" in `.the-way/elements/common/way_of_working.md` (the parts the change touches: simulation, browser-view, product-foundation, agent-workflow, and balance-tools for the two reference programs) with the script `.the-way/elements/common/decision_index.py` (write the index of your whole selection in your directory; run the run through the questions of the decisions outside the change's topic sections where the method gives it); the invariants, the part-map entries and the glossary entries you select are read whole. The foundation entries the change itself writes (25 decisions, 6 environment facts, the invariant `icon-credits`, the glossary term „combat turn”: commits `58718f34`, `50511556`, `b00bdf42`; the report of their agent `reports/foundation-report.md`) — judge them: do they say what the code does? (The *Verification* fields of D-140, D-141, D-142, D-144, D-146, D-150 and D-71 still say that no test holds parts which tests now hold, and the *Verification* of D-379 and D-337 stand at the word limit: the return step follows this review and compares and corrects those fields: mention them as a note, never blocking.)
- The guidelines of the touched parts, each whole (`product-guidelines/reading.md`): `guidelines/coding.md` (with its index), `coding-content-data.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `coding-browser-module.md`, `coding-balance-instrument.md`, `styleguide-browser-view.md`, `testing.md`, `src/browser/AGENTS.md`.

## Slices: ranges, reviews, reports

| Slice | Range (base..head) | Review of its own | Report(s) in `.runs/task-cycles/czary-maga/` |
|---|---|---|---|
| Foundation entries | `6ee55e7e..b00bdf42` | none: judged here (slice 1's range starts at the base so it covers the entries) | `reports/foundation-report.md` |
| 1 | `b00bdf42..32ea4a97` | none: judged here | `reports/executor-1-report.md` |
| 2 | `32ea4a97..a506dce8` | own review PASS (reports/review-2-report.md) | `reports/executor-2-report.md` |
| 3 | `a506dce8..0475148a` | none: judged here | `reports/executor-3-report.md` |
| 4 | `0475148a..5acc081f` | none: judged here | `reports/executor-4-report.md` |
| 5 | `5acc081f..c0ecb393` | own review FAIL then fix c0ecb393 then PASS (reports/review-5-report.md, review-5-fix-report.md) | `reports/executor-5-report.md, reports/fix-5-report.md` |
| 6 | `c0ecb393..f01ba35e` | own review PASS (reports/review-6-report.md) | `reports/executor-6-report.md` |
| 7 | `f01ba35e..ce44ab0c` | own review PASS (reports/review-7-report.md; 4 Minor) | `reports/executor-7-report.md` |
| 8 | `ce44ab0c..e5693ae0` | none: judged here | `reports/executor-8-report.md` |
| 9 | `e5693ae0..5a583e24` | none: judged here | `reports/executor-9-report.md` |
| 10 | `5a583e24..9feeb556` | none: judged here | `reports/executor-10-report.md` |
| 24 (Rozbłysk; made after slice 10) | `9feeb556..3202930d` | own review FAIL then fix 3202930d then PASS (reports/review-24-report.md, review-24-fix-report.md) | `reports/executor-24-report.md, reports/fix-24-report.md` |
| 11 | `3202930d..c2f4e14b` | none: judged here | `reports/executor-11-report.md` |
| 12 | `c2f4e14b..00cf9268` | none: judged here | `reports/executor-12-report.md` |
| 13 | `00cf9268..0c302d73` | none: judged here | `reports/executor-13-report.md` |
| 14 | `0c302d73..64d0f13c` | none: judged here | `reports/executor-14-report.md` |
| 15 | `64d0f13c..c0dd2ea6` | none: judged here | `reports/executor-15-report.md` |
| 16 | `c0dd2ea6..351ceb4b` | none: judged here | `reports/executor-16-report.md` |
| 17 | `351ceb4b..d674d269` | none: judged here | `reports/executor-17-report.md` |
| 18 | `d674d269..d8ebcb72` | none: judged here | `reports/executor-18-report.md` |
| 19 | `d8ebcb72..59f1e1da` | none: judged here | `reports/executor-19-report.md` |
| 20 (measurement; no commit) | `59f1e1da..59f1e1da` | none: no tracked change; judged here | `reports/executor-20-report.md, reports/progression.md` |
| 21 | `59f1e1da..c1ef10e7` | none: judged here | `reports/executor-21-report.md` |
| 22 | `c1ef10e7..407cbdb1` | none: judged here | `reports/executor-22-report.md` |
| 23 (browser check; no commit) | `407cbdb1..407cbdb1` | none: no tracked change; judged here | `reports/executor-23-report.md` |

The slices with no review of their own are judged by you as a slice is judged (their executors' reports above, with their mismatches that the orchestrator's mechanical check passed: each report's own list; the orchestrator's decisions on them are in the plan's amended *Goal* sections and the list below).

## The Minor and out-of-scope findings of the slice reviews (grade each as a finding of this review)
- Slice 5's review (`reports/review-5-report.md`): M-1 (the new bounds of Otulina read from the data not yet named in the saved-game guidelines: slice 22 wrote them: check), M-2 (the maximum minutes of Otulina assume a fresh count on each cast: check slice 8's behaviour), M-3 (the load accepts an Otulina of blows or 100 minutes for a character without the matching skills; a lost turn and a character unable to cast „Zawierucha”), M-4 (a flight and a lost turn from a save read wrongly in the combat record: slice 15 fixed the words: check).
- Slice 7's review (`reports/review-7-report.md`): M1 (combat spells in a program before slice 10: slice 10 made them act: re-run the probe `reports/review-7-probe-combat-spells.mjs`), M2 (a crafted turn of „Podmuch” or „Zawierucha” dealing 12 damage loads, as „Odskocz” already does), M3 (payment with the ranks of „Tańsza otulina” untested: slice 8), M4 (no test that „Otul” has no world reason to refuse: a mutant survives).
- Slice 24's review: O1 (D-140's *Verification*: the return step).

## Gaps the orchestrator carries to you (things an executor did not read, or did not do)
- The agent of the foundation entries read D-416's *Verification* end only in part and did not read the index or the plan.
- The executor of slice 1 did not read D-18, D-120, D-195, D-128, the invariant `content-identifiers` and the part map; the executors of slices 3, 12, 13, 18, 19 did not read the rule bodies of the styleguide (test-only slices); the executors of slices 11, 14, 16, 21 read it in part; the executor of slice 14 did not read D-337 and D-39 whole; the executor of slice 8 did not check the phone layout. Judge these slices against the whole.
- The walk of the running product was not performed in slices 11 and 14 (slice 23 did the screens' check on the built game with composed states: `reports/executor-23-report.md`, 16 screenshots in the screenshots repository `github.com/mariusznazar/screenshots`, commit `2d6de05af8c962d21c01ab7a0506ba7634a1150f`).
- Task points: *To do* 16 dropped (the tutorial hints of task 22 stand nowhere at this base: `reports/executor-20-report.md`); *To do* 14: the measurement (`reports/progression.md`, `reports/executor-20-progression-base.md`, `reports/executor-20-progression-after-old-programs.md`): no number changed; the margin of Las against Skraj lasu is thin (99.4% against 100%): judge whether the slice applied the task's stop rules as the task gives them; *To do* 17: slice 23; *To do* 18: the sentence at D-451 and slice 9.
- Facts the human's request will show: the unit „4 ciosów” (a known wording error of the task, Q8); the look of Otulina's glow (the human judges it, D-415); the layer's own element has no place of its own and is `display: none`, the glow being the `::before` of the mage's box (slice 17, concern 1): judge whether this meets *To do* 11 and D-316/D-317.

## What you return
The report as the method gives it (checks you ran with command and exit code, the sizes and what the change pushed over a threshold, reaches beyond this handoff, working copies and their removal, **Unread material:** and **Searches not found or unclear:**, each or `none`, and the count of the decisions of your index read whole).
