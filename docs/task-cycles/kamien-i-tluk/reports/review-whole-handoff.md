# Handoff - reviewer of the whole change (stage `review-change`)

**Your stage.** The review of the whole change of the task by an agent that made none of it: method `.the-way/task-cycle/review/SKILL.md` (`review-change`) - read it whole; you are read-only (no commit, no file of the product changed). **Range to review:** `71cb1f1c..cdf9ec55` on the branch `task/kamien-i-tluk` (46 commits, 125 files, +8002 -932). **Model class asked:** strongest (opus). **Your directory for working copies:** `.runs/review-whole/`. **Your report path:** `.runs/task-cycles/kamien-i-tluk/reports/review-whole-report.md`; its first line `PASS <sha>` or `FAIL <sha>`.

**What you get (the planned route).** The frozen task `.runs/task-cycles/kamien-i-tluk/task-frozen.md`; no spec; the plan `.runs/task-cycles/kamien-i-tluk/plan.md` (28 slices, plus Slice 29 added in the plan review; read its *Coverage* and *Choices*). The task's answers at start are in the common part below. You select your own foundation and guidelines and judge: every item of the task's *To do* (1-18), every row of *Settlements to record* (1-17, 22, 23), the projected entry D-136, the question carried to the cycle, source fidelity (the numbers, the sentences and the words the task gives word for word), the foundation entries the cycle wrote (commits `3b95cc34`, `14b879ea`, `dea58c3d`; the report of the agent that wrote them, `.runs/task-cycles/kamien-i-tluk/reports/foundation-report.md`, because Slice 1 had no review of its own), and every slice that had no review of its own. For each blocking finding name the slice it comes from, or that it comes from none (a gap of the plan). Judge the guideline files the change touched (`guidelines/styleguide-browser-view.md` changed by Slices 18, 21, 22, 25) against `.the-way/product-guidelines/styleguide/SKILL.md` as the plan's note said.

**Slices: ranges, and which had a review of its own.** Report of each executor: `.runs/task-cycles/kamien-i-tluk/reports/executor-<N>-report.md`; reviews: `review-<N>-report.md`.

| Slice | Range | Own review |
|---|---|---|
| foundation entries | `71cb1f1c..dea58c3d` | none (judged by you; report `foundation-report.md`) |
| 1 | `dea58c3d..64c0c8fa` | none |
| 2 (icons) | `64c0c8fa..650a7ecc` | PASS (0 Minor) |
| 3 | `650a7ecc..0a0a1ce7` | none |
| 4 (strike) | `0a0a1ce7..ad04985d` | PASS, 1 Minor: `src/browser/sim/program.ts:617-622` `otherInHand` checks an empty hand that cannot reach that line |
| 5 (reader of previous save) | `ad04985d..e7b97a11` | FAIL then fix PASS (`review-5-report.md`, `review-5-findings.md`, `review-5-fix-report.md`); and a repair after Slice 12's report, `5dbd86b5..14e53521` (the literal `stick` moved to `FORMER_ACTION_ITEMS` in the data) with NO review of its own |
| 6, 7, 8, 9, 10 | `e7b97a11..8353fe4c`, `8353fe4c..41737214`, `41737214..22c41642`, `22c41642..1403ea2b`, `1403ea2b..39fe7ad2` | none |
| 11 | `39fe7ad2..176fc89b` | none |
| 12 | `176fc89b..5dbd86b5` | PASS, 3 Minor (see the report: `blowLimit` typed for any item (taken by Slice 13); `coding-saved-game.md` list lacks the limit of blows; no `__proto__` case) |
| 13, 14, 15 | `14e53521..4869d5b1`, `4869d5b1..d532a9eb`, `d532a9eb..8ee67cb0` | none |
| 16 | `8ee67cb0..a1af2366` | PASS, 2 Minor |
| 17 | `a1af2366..8747c3a7` | none |
| 18 (fox, sprites) | `8747c3a7..ac5a4000` | PASS, 3 Minor |
| 19, 20, 29 | `ac5a4000..93aa6a0c`, `93aa6a0c..77ab16e1`, `77ab16e1..7f059db1` | none |
| 21, 22, 23, 24, 25, 26 | `7f059db1..b6154d93`, `b6154d93..7545a468`, `7545a468..e54597bc`, `e54597bc..8cb681ba`, `8cb681ba..8c14b56f`, `8c14b56f..0588c760` | none |
| 27 | `0588c760..bfda011f` | none |
| 28 | `bfda011f..cdf9ec55` | none |

The Minor findings of the slice reviews are kept for the request unless your report lists one among yours (then it is fixed). The order of the slices in the history is the order of this table by time (Slice 29 ran after Slice 20, Slice 5's repair after Slice 12).

**Mismatches of the mechanical checks and choices that the orchestrator passes to you (judge each; none is declared acceptable here):**
- Files changed outside a slice's *Change* list: Slice 3 (`tests/sim/trip|gear-state|gear-wear.test.mjs`, `tests/invariants/test_content_identifiers.py`), Slice 11 (`src/browser/sim/run.ts`, `src/browser/view/item-target-pick.ts`, `tests/sim/data|team|tending.test.mjs`, `tests/view/program-editor.test.mjs`), Slice 12 (six test files with whole-object expectations), Slice 14 (`tests/sim/loop.test.mjs`, `team.test.mjs`), Slice 15 (`tests/sim/data.test.mjs`), Slice 18 (`tests/view/scene-picture.test.mjs`), Slice 20 (`tests/invariants/test_map_run_tiles.py`, `test_content_identifiers.py`), Slice 24 (`src/browser/view/chronicle.ts`), Slice 25 (`world-area.tsx`, `character-screen.css`, `character-gear-pick.test.mjs`).
- The style guide was read only in part by the executors of Slices 11, 18, 23 and 9 (all of it by the reviewers of Slices 2 and 18 and by those of 21, 22, 24, 25, 26): judge the changes of browser-view files against the whole guide.
- Slice 6 fitted the D-145 `decision:` lines to the wear sentence instead of dropping them; judge the link.
- Slice 17: a rung row that gives `backpackItem` replaces the whole object (D-464 says a rung changes numbers alone): judge whether a guard is needed.
- The words of the branch „Mocniejszy cios” (Slice 11 was to say the weapon, not the stick), the preview words of the two new branches (the executor's), the wording of the branch „Naprawa” („Sznur cofa 10 ciosów zużycia tłuka.”, the executor's), the credit line of the fox's pack (Slice 19).
- Slice 25's choices: the form joins the place words in brackets; the line on the screen Postać reads the character's own wear (D-467 as the foundation step wrote it).
- Slice 28: the jar asks for 2 beaten foxes instead of 5 (the smallest change that made it solvable, the task's item 14; the task's two sentences of the jar follow the data); Zbocze is solved by 4.2 % of seeds; the comparison with and without the club shows the club program at 3.2 % against 6.4 % because the club program never gets a stone (the instrument's manual runs on Zbocze bring none out): judge whether the report states this honestly and whether anything in the change is wrong rather than only unlucky; the numbers of the maps already in the game did not move (`reports/executor-28-tables/`).
- The claim of the task's item 17 that a version-12 save "would never get" the new tree is false for this tree (Slice 16's review confirmed it); the raise of the version stands on the shape change.
- The foundation step left pairs of examples marked as holding only until a later slice's test and the *Verification* clauses of D-327, D-290, D-363 and the others it listed that say no test holds a rule; the return step (later) removes or corrects them: do not report that as a finding now, but do report an entry that the code contradicts.
- Entries marked "the cycle's" (D-467, D-468, the five icon facts, `icon-credits`, the extended licence fact, D-363, D-466, D-443, and consequential edits of D-143, D-310, D-187, D-121): judge that each is written as its own method gives and goes beyond no source.

**Do not run** the product's full gate (`npm test`). Focused checks and StrykerJS on changed lines are yours to run (the earlier reviewers could not run Stryker for failing files; the failing files are now repaired except where the report says).

## Common part of every handoff of this cycle

**Delegation.** The person who requested this cycle has delegated intermediate choices to the orchestrator (me). Nothing I answer is that person's approval. The human's only contact in this cycle is the pull request, so you ask the human nothing; a question goes to me in your report with status `questions`.

**Worktree.** Work from the root of the task's worktree, `the task's worktree`, branch `task/kamien-i-tluk`, base `71cb1f1c` on `main`. The pinned the-way is its `.the-way` (commit `6ed3cb364adedacea214d2a0df690cea32f2e72f`; verified). Read your stage's method by its path under `.the-way/task-cycle/`, whole; read a file it names, one beside it included, only when the step or variant that names it comes. Run the-way's scripts from the worktree's root as `.the-way/<path>`. Dependencies are installed (`npm ci` done). Read the product's `AGENTS.md` (it names the guidelines and skills for each kind of work).

**The task.** The frozen task is `.runs/task-cycles/kamien-i-tluk/task-frozen.md` (a copy of the task document, Polish; its `Status: ready for cycle`, approved 2026-11-29). Its sections *To do*, *Questions to settle* (S1–S4, Q1–Q13, the joint question), *Decisions in play*, *Settlements to record* and *Out of scope* bind. Reports, code comments and commit messages are in English; strings the game shows stay in Polish as the task gives them.

**The two answers at start.** (1) Trust boundary: yes — `assets/icons/**` and `assets/sprites/**` (the change adds game-icons.net icons and the pictures of the fox from a pack of free licence) and `src/browser/sim/previous-programs.ts`, `src/browser/sim/saved-game.ts` (programs and saved game from the server). Crafted input at these boundaries is to be considered. (2) Irreversible operation: no.

**Route.** Planned slices (orchestrator's judgment). No spec exists: the task leaves no open design choice. A decision-sized choice that you meet and that the task, the foundation and its sources do not settle is returned as `returned` with no code (see your method), never made silently.

**The foundation you read.** You select your own, by the parts the change touches (`.the-way/elements/common/way_of_working.md`, "Reading the foundation"; `.the-way/product-guidelines/reading.md`); the index of decisions `.runs/orchestrator/decision-index.md` is made for the sections and parts of this task and may be used.

**Working copies.** An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Before you return, remove each working copy by its full path (a worktree with `git worktree remove --force`, then `git worktree prune`), keep in `reports/` what the report needs, and state in the report where each copy stood and that it was removed.

**Files of the cycle.** `cycle.md` and the other files of `.runs/task-cycles/kamien-i-tluk/` — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.

**The gate.** Do not run the product's full gate (`npm test`): its run is mine or CI's. Run the focused checks your review needs (read-only for the product's files; a StrykerJS run on changed lines is allowed where your method asks for it) (a single test file, the type check, the linter on the files you changed). Windows, Git Bash and PowerShell are both available; before you write any script read `a note of the author's vault`.

**Your report.** Write the full report to the path named below. The file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); its name begins with your role as required. Its last parts are **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear** (each thing you looked for and did not find or found unclear, or `none`). Return to me: your status, your commits, a one-line check result naming what failed or did not run, the report's path, your questions and concerns, each reach beyond this handoff. Never start the next stage.
