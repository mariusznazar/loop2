# Handoff — the return step, task `przedmioty-jako-egzemplarze`

You take the return step of a task cycle of the-way, as a fresh agent of the type that makes a change
(the change was made in slices by other agents; there is no one author), dispatched by the
orchestrator of `implement-task`. The person who requested the cycle delegated every intermediate
choice to the orchestrator; nothing you write is that person's approval. You never ask the human;
your questions go back to the orchestrator in your report.

## Where you work and what you make

- The task's worktree: `the task's worktree root`, branch
  `task/przedmioty-jako-egzemplarze`; head at the start `2a125608a3ae9196ba6282d5697678b3949c6b55`,
  your range runs from it. The task's base is `3c6082520d005283aaf40288ee8897cdc3d1dccd`; `.the-way` is pinned
  at `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`; scripts run from the root as `.the-way/<path>`.
  `node_modules` is installed.
- Your stage: **the return step**. Read whole `.the-way/task-cycle/change/SKILL.md` (how a change is
  committed and reported), then whole `.the-way/task-cycle/skill/return_step.md` and
  `.the-way/task-cycle/skill/foundation_step.md`; for each entry you write or change, the `SKILL.md`
  of its element by the path `foundation_step.md` gives (`.the-way/elements/decisions/skill/SKILL.md`,
  `.the-way/elements/glossary/skill/SKILL.md`, `.the-way/elements/part-map/skill/SKILL.md` and so on);
  you have no skill tool, so a skill those files name by name alone is the `SKILL.md` whose
  frontmatter `name:` is that name.
- You run **no full gate**; run the foundation check (`python -B .the-way/elements/common/foundation_check.py`),
  the check of the instruction files (`python -B .the-way/instruction-files/check_instructions.py`),
  and, one file per `npm test -- <file>`, the focused tests that quote or hold the sentences you change.
  Commits by path (`git add <path> …`), messages in English in the repository's style
  (`docs: :memo: …`).
- The frozen task, whole: `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md`. The plan, whole:
  `.runs/task-cycles/przedmioty-jako-egzemplarze/plan.md`. The report of the agent that wrote the
  entries: `reports/foundation-report.md` (the decisions it wrote and changed, with their line ranges at
  `a3512c15`, the temporary pairs of examples and the concerns it left to you). Read these three whole.
- Your directory for working copies: `.runs/return-step/`. Your report file:
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/return-step-report.md` (the file is the input
  of the cycle's scripts; where your harness refuses the write, return the report whole as your
  answer). The report's first line is your status; it holds your commits, each check with command and
  exit code, your own-work check, **the place each settlement went to** as the record's *Return step*
  gives it (see below), the reach beyond this handoff, **Unread material** and **Searches not found or
  unclear** (`none` where none).
- `cycle.md` and the other files of the cycle's record directory are not yours to read unless this
  handoff names them.

## What the change is (the whole range `3c608252..2a125608`, 26 commits in 14 slices and their fixes)

Items of a kind the data mark `keeping: "piece-by-piece"` (today the club alone) are held as pieces with
numbers of their own: `src/browser/sim/pieces.ts` (the type `Piece`, `drawPiece`, `pieceOfKind`,
`putOn`, `madeInBackpack`, `movedToBackpack`, `movedToChest`, `samePiece` …), the team's `chestPieces`,
the characters' `gearPieces`, the run's `backpackPieces`, `pieceRandom` (the stream `piece`), the saved
game of version 14 with a strict load, the strike, the wear and the repair at the piece in the main
hand, „Mocne wiązanie” at the making, the trip and the ends of a run carrying pieces, the pick of
Postać by piece, the chest list of Siedziba by piece, the line of the gear with the piece's damage,
the balance instrument with pieces, the styleguide, the testing and saved-game guidelines.

## What to compare, write and correct

Do what `return_step.md` gives, by a search of the foundation by the names and words the code adds
(`piece`, `pieces`, `keeping`, `piece-by-piece`, `chestPieces`, `gearPieces`, `backpackPieces`,
`pieceRandom`, `drawPiece`, `pieceOfKind`, `putOn`, `blowLimit`, `wearWords`, `pieceWords` and the like) and by
the part map of the touched parts. In particular:

1. **The *Verification* clauses and the temporary pairs of examples** of the eight decisions D-469 to
   D-476 and of the thirteen decisions the foundation step changed (D-22, D-23, D-144, D-145, D-179,
   D-311, D-379, D-380, D-451, D-457, D-458, D-461, D-467): `foundation_report.md` says which carry a
   pair kept only until a test holds the sentence. Where a test of this change now holds a part of a
   sentence, remove that part from the pair and name the test by the clause `tests:` of the decision's
   *Verification*; leave a pair only for a part no test holds. The reviews found false: D-145's
   *Verification* („the strike that reaches the weapon's limit breaking the piece, the main hand empty
   and the count of its kind at 0”, „each strike losing one blow of the kind of weapon it strikes
   with”) is false for the club; D-467's („a club worn by 6 blows reading „Tłuk — 14 z 20 ciosów””,
   „the count following the limit the character's bought ranks give”) is false for the club (its limit
   is its piece's, ranks add nothing to a counted weapon either, after the fix of the whole-change
   review); D-451's („which binds only once items are kept piece by piece and which no test can hold
   before they are”) is stale. Correct every such clause, the `tests:` clauses of D-145, D-379 and D-467
   included. D-451's binding sentences, *Rationale* and *Rejected* stay as they are.
2. **The glossary** (the review of the whole change, the addendum's finding 7, lines 36-40 of
   `reports/review-whole-addendum.md`, which you may read): the word „piece” has two meanings in the code
   and in the foundation — one unit of any item, counted (`Chest.pieces`, `pieceCount`, D-64), and one
   piece of a kind kept piece by piece with numbers of its own (`Piece`, `chestPieces`, D-469). Decide,
   by WAY-95 and `elements/glossary/skill/SKILL.md`, whether the word needs entries, and write what it
   asks (a term for the second meaning and where the first stands, as the glossary skill gives); if the
   skill asks for a question to the human, return `questions` with your recommendation.
3. **`guidelines/coding-simulation-module.md`** lists the files of `src/browser/sim/` by kind and does not
   name `src/browser/sim/pieces.ts`: add it as the guideline's own rules give (that file is written by
   the orchestrator's cycle as a coding guideline of the product: change it as `return_step.md` allows —
   "corrects in the same change whatever no longer matches").
4. **The part map**: compare the touched parts' entries (`simulation`, `browser-view`, `balance-tools`,
   `agent-workflow`, `product-foundation`) with the files the change added (`src/browser/sim/pieces.ts`,
   the new tests under `tests/sim`, `tests/view`, `tests/balance`) and with the parts' files and
   responsibilities; correct what no longer matches, or say none.
5. **The rows of *Settlements to record* (1–9) and the two projected entries**: say in your report, for
   each, the entry it went to (D-469 … D-476, the sentences of D-461, D-311 and D-467, the data of row 1)
   or the place the rule of the place gives.
6. **A choice that binds after the merge** (WAY-36): the orchestrator found these choices in the slices
   — the chest's pieces stand on the team beside the chest (`Team.chestPieces`); the draw starts with club
   damage width 4 / bonus 1 and club blows width 6 / bonus 2 (these are *data* chosen by the cycle, to be
   shown in the request, not entries); a number is a whole number drawn evenly from the interval
   `centre + (level − 1) × bonus ± width/2`, binding added after the draw; the load checks a piece by the
   ranges of the types, not by the draw's interval; the order of the chest list is the data's order of
   kinds and, within a kind, the arrival order. Decide by `return_step.md` which of them bind after the
   merge and where each goes (a decision, or a row of the questions table of the record — say which);
   write nothing for a choice the task excludes or that stays a row.

Report, for each of the first four, what you found false or missing and what you changed, or `none`.
The record's *Return step* has these lines, which your report fills in so that the orchestrator copies
them: *Foundation compared with code*, *Decisions written or changed*, *Invariants written or changed*,
*Environment facts*, *Glossary terms*, *Part-map changes*, *Projected entries written whole or in part*,
*Rows of Settlements to record written*.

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
