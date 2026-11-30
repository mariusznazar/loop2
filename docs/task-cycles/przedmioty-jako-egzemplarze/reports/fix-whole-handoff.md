# Handoff — the fix of the Minor findings of the review of the whole change, task `przedmioty-jako-egzemplarze`

You fix the Minor findings of the review of the whole change in a task cycle of the-way, as a fresh
agent of the type that makes a change, dispatched by the orchestrator of `implement-task` (the
change has no one author: it was made in slices by other agents). The person who requested the cycle
delegated every intermediate choice to the orchestrator; nothing you write is that person's
approval. You never ask the human; your questions go back to the orchestrator in your report.

## Where you work and what you make

- The task's worktree: `the task's worktree root`, branch
  `task/przedmioty-jako-egzemplarze`. The head under review is `b0f82275015843eceb2f9c008f4af13c33249f41`;
  your fix range runs from it. `.the-way` there is pinned at `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`;
  scripts run from that root as `.the-way/<path>`. `node_modules` is installed.
- Your stage: **the fix of a review's findings** (`make-change`): read whole
  `.the-way/task-cycle/change/SKILL.md` and, for this variant, `.the-way/task-cycle/change/fix.md`.
- The findings file (the reviewer's words, six Minor findings within the task, none blocking):
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/fix-whole-findings.md`. Read it whole. The two
  reviews it quotes (`reports/review-whole-report.md`, `reports/review-whole-addendum.md`) you may
  read for the context of a finding; you need not.
- The task, whole, is `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md` (the source where the
  reviewer's words and the code disagree).
- You run **no full gate** (`npm test` with no file belongs to the orchestrator). Run the focused
  checks of what you change, one file per `npm test -- <file>`, `npm run typecheck`,
  `python -B .the-way/elements/common/foundation_check.py`, and
  `npm test -- tests/quality/test_function_and_file_size.py` where you touch a source file; where you
  add a test file under `tests/sim/`, list it in `stryker.config.json` and run
  `npm test -- tests/quality/test_mutation_test_selection.py` and
  `npm test -- tests/quality/test_node_test_selection.py`.
- Read each guideline file the change reaches whole before you change a file of its kind:
  `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`
  (finding 1 touches the load) and `guidelines/testing.md` (findings 3 to 6 touch tests; read it in as
  many reads as it takes). Name any you did not read in your report. Commits: by path
  (`git add <path> …`), messages in English in the repository's style (`fix: :bug: …`,
  `test: :white_check_mark: …`, `refactor: :recycle: …`).
- Your directory for working copies: `.runs/fix-whole/`. Your report file:
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/fix-whole-report.md` (the file is the input of the
  cycle's scripts; the cycle's rule allows the write; where the tool still refuses, return the report
  whole as your answer). The report's first line is your status; it holds your commits, each check with
  command and exit code, your own-work check, for each finding what you changed or, where you hold it
  wrong, the evidence, the reach beyond this handoff, **Unread material** and **Searches not found or
  unclear** (`none` where none).
- `cycle.md` and the other files of the cycle's record directory are not yours to read unless this
  handoff names them.

## What to do with each finding — the orchestrator's directions

1. **One rule for the limit of blows of a weapon counted in pieces.** The foundation settles it:
   D-145 (sentence 2) says a counted weapon breaks at the limit of blows the data of the item give, and
   D-473 says the branch „Mocne wiązanie” acts at the making of a piece, not at the strike. Make
   `blowLimit` (`src/browser/sim/wear.ts`), the load (`src/browser/sim/saved-game.ts`), the words of the
   view (`wearWords` in `src/browser/view/gear-lines.ts`) and `guidelines/coding-saved-game.md` agree
   with `struck` (the data's blows alone for a counted weapon), and type `wearWords` and `blowLimit`
   to the counted weapons (`CountedWeaponId`). Keep every sentence of the foundation as it stands
   (the decisions are not yours to write: where a decision must change for this, return `questions`
   instead). Tests change only where their expected value follows from the rule.
2. **A holder built by hand with counts alone makes combat and „Załóż” throw.** The reviewer offers
   two ways: narrow the sentence of the plan's slice 2 *Goal*, or a tolerant copy. The orchestrator's
   direction: do **not** add a tolerant copy (it would hide a run character with no list of pieces,
   which the type forbids and the load refuses). The finding is met by narrowing: say in your report that the
   goal's sentence reads as „a holder built by hand with counts alone keeps working where the code
   reads counts” and give the evidence (every run character comes from `newMapRun`; the load refuses a
   document without the keys; the tests were given pieces). Change no code for this finding unless you
   find a place that reads a count of a counted kind through the pieces' lists.
3. **The current-version document of the saved-game test** (`tests/sim/saved-game.test.mjs`,
   `LAST_COMBAT_14.result.gearPieces`): fill the optional branch with a piece, as
   `guidelines/coding-saved-game.md` asks, keeping the document's gear and counts consistent (the load
   refuses a gear that names no such kind); change the expected values that follow.
4. **The precondition at `tests/sim/previous-programs.test.mjs:859-863`**: assert only what the case needs
   (`SAVED_GAME_VERSION` above 12), as its message says.
5. **Hand-built fixtures with a count of blows of the club** (`tests/sim/actions.test.mjs:549`, `:873`,
   `:916`, `:1007`, `:1030`, and any other place a search for `club: 0` among the counts of blows finds):
   take the `club` key out of the fixtures and out of the assertions on the character's counts; the
   assertions on the piece in the hand stay.
6. **Two cases take their expected club from `drawPiece`** (`tests/sim/pieces-run.test.mjs:175`,
   `:283-287`): write the expected club out as literal numbers (measured once from the seed and the
   skills of the case; name in a comment that they are the numbers of that seed), keeping the bounds
   the first case already checks and the control run of the second.

The finding 7 of the addendum (the word „piece” in two meanings; no glossary entry) is **not yours**:
the return step writes the glossary.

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
