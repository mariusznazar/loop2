# Handoff — the reviewer of the whole change, task `przedmioty-jako-egzemplarze`

You review the whole change of one task in a task cycle of the-way, as an agent that made none of it,
dispatched by the orchestrator of `implement-task`, on the strongest class available. The person who
requested the cycle delegated every intermediate choice to the orchestrator; nothing you write is
that person's approval. You never ask the human; your questions go back to the orchestrator in your
report. You are read-only: you change no tracked file of the worktree and make no commit.

## Where you work and what you review

- The task's worktree: `the task's worktree root` (branch
  `task/przedmioty-jako-egzemplarze`); `.the-way` there is pinned at
  `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`; scripts run from that root as `.the-way/<path>`.
  `node_modules` is installed. The task does not move the pin.
- Your stage: **the review of the whole change** (`review-change`). Read whole
  `.the-way/task-cycle/review/SKILL.md`, then `.the-way/task-cycle/review/whole_change.md` and follow
  it (what you read, what you check besides section 2, "The structure of the code the change leaves").
  A file those name, only when the step that names it comes. You have no skill tool.
- The range: base `3c6082520d005283aaf40288ee8897cdc3d1dccd` (origin/main), head
  `b0f82275015843eceb2f9c008f4af13c33249f41`. Compute `git diff 3c608252..HEAD` and `git log 3c608252..HEAD`
  yourself; confirm that `git rev-parse HEAD` is the head above (if it is not, ask).
- **You select your own foundation and guidelines**, as `whole_change.md` and the "Reading the
  foundation" method of `.the-way/elements/common/way_of_working.md` give, and each guideline file of the
  touched parts by `.the-way/product-guidelines/reading.md`, **each whole, in as many reads as it takes**
  (the parts touched: `simulation`, `browser-view`, `balance-tools`, `product-foundation`,
  `agent-workflow`). Write the index of your selection with
  `python -B .the-way/elements/common/decision_index.py --output .runs/review-whole/index.md …`
  (your own directory), read it, and count in your report how many decisions of it you read whole.
- **Trust boundary: yes.** The change touches `src/browser/sim/saved-game.ts` and
  `src/browser/sim/previous-programs.ts` (and the data they read); crafted input at that boundary is
  part of your review (slices 2, 3 and 8 had a review of their own that did this; you judge the whole
  load once more, the combined result of the three). No operation that cannot be undone.
- You run **no full gate** (`npm test` with no file belongs to the orchestrator). You may run focused
  tests, one file per `npm test -- <file>`, the test of the size rule
  (`npm test -- tests/quality/test_function_and_file_size.py`) in a worktree of the base and one of the
  head as `whole_change.md` gives, `python -B .the-way/task-cycle/change_file_sizes.py 3c608252 <head>`,
  the foundation check, and the check of the instruction files, which `whole_change.md` asks you to run.
- Your directory for working copies: `.runs/review-whole/` (the worktrees of the base and the head
  of the size runs go in it). Your report file:
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-whole-report.md`. The report file is the
  input of the cycle's scripts; where your harness refuses the write all the same, return the report
  whole as your answer. The report's first line is `PASS <head sha>` or `FAIL <head sha>` (or
  `questions`); it holds what `review-change` gives (graded findings; for each blocking finding the
  slice it comes from by number and commit, or that it spans slices, or comes from none; the Minor and
  out-of-scope findings of the slice reviews graded as findings of this review; every Minor finding
  with its place in the code and in its own words, saying where it lies outside the task; the checks
  you ran with command and exit code; reach beyond this handoff; **Unread material**; **Searches not
  found or unclear**).
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports
  and findings — are not yours to read except what this handoff names below.

## Working copies (word for word from the cycle)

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

## What you read of the cycle (all in `.runs/task-cycles/przedmioty-jako-egzemplarze/`)

- The frozen task, whole: `task.md` (sha256 prefix `93d994ad663ad0f8`).
- The plan, whole: `plan.md` (the orchestrator changed it during the cycle: *Model* of slices 1, 4, 5,
  13 and *Risk* of slices 1 and 9; the `chronicle.test.mjs` case was given to slice 14), with
  `plan-size.md`.
- The report of the agent that wrote the plan's *Foundation entries*: `reports/foundation-report.md`
  (slice 1 had no review of its own, so its range, which starts at the base, holds the entries and you
  judge them: every decision they write or change, against the task's rows and projected entries, and
  that the foundation check and the quotation lines of the tests agree).
- The plan's *Foundation entries*, copied word for word:

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| (new) Which items are single pieces with numbers of their own? | decision, in the words of the approved definition (*Decisions in play*, the projected entry) | projected entry; *To do* 1 and 12 | Slices 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12 |
| (new) Where do the numbers of an item's piece come from? | decision, in the words of the approved definition | projected entry; *To do* 4, 5 and 12 | Slices 1, 4, 9 |
| Settlements row 1 — the club kept piece by piece, every other item counted, a later kind added by the mark in the data | data, no entry: the mark of each row of `src/browser/sim/data/items.ts` | row 1 | Slice 1 |
| Settlements row 2 — every number the data give a kind kept piece by piece is a number of the piece, from maker and chance; the wear counts at the piece | decision (new) | row 2 | Slices 2, 5, 8 |
| Settlements row 3 — the kind's number is the centre; chance draws within the width the data give; each level above the first of the skill the making grows shifts the interval up by the bonus the data give | decision (new) | row 3 | Slices 1, 4, 9 |
| Settlements row 4 — a branch of the tree the making grows that raises a number of the item acts at making, for good, from the maker; combat branches act at the blow, from the striker | decision (new) | row 4 | Slices 1, 4, 5 |
| Settlements row 5 — chest and backpack keep pieces in the order they came; where the game picks a piece of a kind it takes the first; „Wynieś” brings the oldest out and the newer are lost | decision (new) | row 5 | Slices 4, 6, 7, 11, 12 |
| Settlements row 6 — the pick of a slot on Postać: a cell for each piece of the chest, with icon, name and its numbers, in the order of arrival; the numbers of the piece a slot holds above the pick of that slot | sentence of D-461 (change) | row 6 | Slices 7, 11, 13 |
| Settlements row 7 — the chest list of Siedziba names each piece with its numbers in the order of arrival; the end-of-run window and the trip lists count pieces by kind | decision (new) | row 7 | Slices 12, 13 |
| Settlements row 8 — the line of the gear on the screen of a map run gives the damage of the piece in the hand beside its wear, one number, and holds at the page area of 360 px; the backpack line counts by kind | sentence of D-311 (change) | row 8 | Slices 10, 13 |
| Settlements row 9 — the task brings no way of winning a piece; one chance serves the made and the won piece, held by a test | decision (new) | row 9 | Slice 1 |
| D-145 — the wear of a weapon kept piece by piece counts at the piece and breaks it at its own blows; repair gives blows back to the piece in the main hand; the character's count, and its zeroing at a death that takes the gear, stay for the counted weapon (the stick) | decision (change) | *Decisions in play*, D-145; *To do* 3 | Slices 5, 6, 8 |
| D-144 — a strike deals the damage of the piece in the main hand where its weapon is kept piece by piece, the kind's damage for a counted weapon | decision (change) | *To do* 2 and 3; question 2 | Slice 5 |
| D-22 — the draw of the numbers of a piece at its making or winning is a kind of draw of its own, from the seed of the map run | decision (change) | *Decisions in play*, D-22; *To do* 4 | Slices 1, 2, 4 |
| D-23 — where the simulation picks among pieces of one kind it takes the one that came first to the backpack or the chest | decision (change) | *Decisions in play*, D-23; row 5 | Slices 4, 6 |
| D-179 — „Zabierz” takes the pieces that came first to the chest, „Wynieś” brings to the chest the pieces that came first to the backpack | decision (change) | *Decisions in play*, D-179; row 5 | Slice 6 |
| D-457 — the fitting piece the action takes from the backpack is the one that came first to it | decision (change) | *Decisions in play*, D-457; row 5 | Slice 4 |
| D-458 — „Załóż” takes the piece that came first to the backpack, and the piece the slot held goes into the backpack as the last | decision (change) | *Decisions in play*, D-458; row 5 | Slice 4 |
| D-379 — „Mocne wiązanie” adds its blows to a piece at its making, from the maker's ranks, and changes no piece made before | decision (change) | row 4; *To do* 4 | Slices 1, 5 |
| D-380 — {n} of „za małe zużycie: {n} z 10 ciosów” is the wear of the piece in the main hand | decision (change) | *To do* 3 (question „Słowa odmowy naprawy”) | Slice 5 |
| D-467 — the blows left and the limit read are those of the piece in the main hand where its weapon is kept piece by piece | decision (change) | *To do* 7 (question „Gdzie gracz widzi zużycie”) | Slices 10, 11, 13 |
| D-451 — its *Relations* hold a `TODO` that waits for the decision „Which items are single pieces with numbers of their own?” in the change that makes items single pieces; the relation to that decision takes its place, and its binding sentences stay as they are (*Decisions in play*: „Bez zmiany”) | decision (relation only) | *Decisions in play*, D-451; the projected entry | Slices 4, 5 |

Unchanged, each read where a slice names it: D-64, D-50, D-181, D-183, D-462, D-184, D-185, D-439, D-463, D-206, D-200, D-18, D-26, D-438, D-448, D-449, D-190, D-401, D-386. No invariant and no glossary term is written or changed.

## The slices — range of each, review of its own or not

| Slice | Range | Review of its own |
|---|---|---|
| Foundation entries | `3c608252..a3512c15` | none (judged here) |
| 1 | `a3512c15..34472dad` | none (judged here); executor report `reports/executor-1-report.md` |
| 2 | `34472dad..89770a37`, fix `89770a37..a978acfb` | yes: `reports/review-2-report.md` FAIL (1 blocking: `stryker.config.json`), fix reviewed `reports/review-2-fix-report.md` PASS; fixer's report `reports/fix-2-report.md`; executor report `reports/executor-2-report.md` |
| 3 | `a978acfb..930d715c` | yes: `reports/review-3-report.md` PASS; executor report `reports/executor-3-report.md` |
| 4 | `930d715c..d371c8f8` | none (judged here); `reports/executor-4-report.md` |
| 5 | `d371c8f8..a3fd3754` | none; `reports/executor-5-report.md` |
| 6 | `a3fd3754..73b3a41b` | none; `reports/executor-6-report.md` |
| 7 | `73b3a41b..4890491a` | none; `reports/executor-7-report.md` |
| 8 | `4890491a..c2aadfba` | yes: `reports/review-8-report.md` PASS; executor report `reports/executor-8-report.md` |
| 9 | `c2aadfba..5fb265ad` | none; `reports/executor-9-report.md`; the measurement tables `reports/progression.md` and `reports/progression-after.md` |
| 10 | `5fb265ad..f8806e66` | none; `reports/executor-10-report.md` (written by the orchestrator from the agent's answer: it refused the write) |
| 11 | `f8806e66..f65137d8` | none; `reports/executor-11-report.md` |
| 12 | `f65137d8..70096f0f` | none; `reports/executor-12-report.md` |
| 13 | `70096f0f..4cff637a` | none; `reports/executor-13-report.md` and the base measurement `reports/executor-13-base-report.md` |
| 14 | `4cff637a..b0f82275` | none; `reports/executor-14-report.md` |

Read the reports of the slices with no review of their own, as claims to verify, with each mismatch
the orchestrator's mechanical check passed on — files changed outside the slice's *Change* list:

- slice 1: `tests/sim/data.test.mjs`, `tests/view/character-skills.test.mjs` (the description of „Mocne wiązanie” became longer: its wrap at 360 px was checked in slice 13);
- slice 4: `tests/sim/weapon-wear.test.mjs`, `tests/sim/actions.test.mjs`, `tests/view/chronicle.test.mjs`, `stryker.config.json` (hand-built holders of a club given pieces, assertions unchanged);
- slice 5: `src/browser/sim/judging.ts`, `src/browser/sim/loop.ts` (two lines each), `tests/sim/pieces-run.test.mjs`, `stryker.config.json`;
- slice 6: `stryker.config.json`, `tests/sim/actions.test.mjs` (slice 4's hand patch removed), `tests/sim/trip.test.mjs`;
- slice 7: `stryker.config.json`, `tests/sim/weapon-wear.test.mjs`, `tests/sim/weapon-wear-runs.test.mjs`;
- slice 9: `balance/campaign.mjs`, `tests/balance/progression.test.mjs`;
- slice 11: `src/browser/view/character-screen.tsx`.

Process facts that bear on your judgment: the executor of slice 10 broke the test-first order (it wrote
the code before the new test, then ran a genuine failing run on the base code plus a stub); the
executor of slice 11 read only parts of `coding.md`, `testing.md` and the styleguide (so judge the
three screens of slices 10–12 against the whole styleguide yourself); `tests/view/chronicle.test.mjs`
(one case) failed from slice 5 on and was repaired in slice 14; the wording of the damage in the line
of the gear („Tłuk — 16 z 22 ciosów, 14 obrażeń”) and the order of the chest list (data order of kinds,
arrival order within a kind) are choices of the executors that no decision spells out: judge them
against D-311, D-467, D-475 and D-474. The decision D-311 was split with D-467 by the foundation
step (the 600-word limit): judge that the two together say what row 8 says. The starting numbers of the
draw of a club's numbers are the executor's of slice 1 (club damage width 4, bonus 1; club blows
width 6, bonus 2; „Mocne wiązanie” +5 blows a rank), chosen without a measurement; the measurement of
the mode `progression` (task *To do* 11) gave identical tables on the base and after the change.

## Minor and out-of-scope findings of the slice reviews (grade each as a finding of your review)

From `reports/review-2-report.md`:
- M-1. The load does not compare the item a gear slot names with the piece the same slot holds (`src/browser/sim/saved-game.ts`, `gearPieces`) — slice 8 was asked to refuse it; `reports/review-8-report.md` says it does: verify on the head.
- M-2. A holder built by hand with counts alone and no `backpackPieces` or `gearPieces` makes combat throw (`src/browser/sim/combat.ts`, `character.backpackPieces.map`).
- M-3. The trust-boundary row of `guidelines/testing.md` did not name the new refusal cases (slice 14 changed it: verify).
- M-4. The current-version document of `tests/sim/saved-game.test.mjs` leaves the combat result's gear pieces empty (`guidelines/coding-saved-game.md` asks it to fill every optional branch).
- Declined to judge in slice 2: `loop.ts`/`judging.ts` started a run without the gear's pieces (slice 5 and 6 changed it), `gear.ts` returned the gear without its pieces and `trip.ts`/the deposit moved counts only (slice 6), `previous-programs.test.mjs` failed at two cases (slice 3).

From `reports/review-3-report.md`:
- the precondition at `tests/sim/previous-programs.test.mjs:859-863` asserts equality with 14 where it needs only version 12 below the current version.

From `reports/review-8-report.md`:
- `guidelines/testing.md:176` and `guidelines/coding-saved-game.md:123-127` were stale (slice 14 changed both: verify);
- the Verification of D-145 (`foundations/decisions.md`) still speaks of both counts (the return step of the cycle rewrites the Verification clauses and removes the temporary pairs of examples after your review: do not grade them as missing, but name what you find false);
- hand-built fixtures in other test files still carry a `club` key among the counts of blows;
- out of scope: the view test failures announced for slices 10, 11 and 14.

## What the return step will still do after your review (do not grade as missing)

The foundation's *Verification* clauses of D-145, D-379, D-451, D-467 that describe the present tests,
the temporary pairs of examples of the new and changed decisions, the check that the foundation and
the part map agree with the code, the glossary, and `guidelines/coding-simulation-module.md`, which
does not list `src/browser/sim/pieces.ts`.
