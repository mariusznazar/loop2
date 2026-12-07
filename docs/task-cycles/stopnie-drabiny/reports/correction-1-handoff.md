# Handoff: correction 1 for the human's remarks (task `stopnie-drabiny`)

You make a correction after the human's remarks on the open request, as the one agent of the correction (`make-change`, variant "a correction for the human's remarks"). The remarks bind; the person who
requested the cycle has delegated intermediate choices to the orchestrator, and nothing else here is that person's approval. If a remark does not pass your arithmetic, or a decision of the foundation stands against it, say so.

## Where and how

- Worktree: `the worktree's root` (branch `task/stopnie-drabiny`), head `1386b7da`; the code is that of `e71f3142` (the last two commits only add and remove a copy of the cycle's record). Pinned the-way: `.the-way`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), whole; your variant: "a correction for the human's remarks". Read a file it names only when the step that names it comes. You also take, for what you change,
  the duties of the return step (`.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/skill/foundation_step.md`: compare the foundation entries and the other places that state what you change with the code, correct what no longer matches in this change; a decision is written only through the project skill of decisions).
- The remarks, word for word: `.runs/task-cycles/stopnie-drabiny/reports/correction-1-remarks.md` (read it whole). Only item 3 (a) to (d) is yours; the other items need no code (item 2, the task for the speed-up, is the orchestrator's, and it will take item 3 (e)).
  The review text the Minor findings come from: `.runs/task-cycles/stopnie-drabiny/reports/review-return-report.md` (M-1 and M-2). Frozen task: `.runs/task-cycles/stopnie-drabiny/task.md`; the cycle's earlier reports you may read: `reports/executor-8-report.md`, `executor-9-report.md`, `executor-11-report.md`, `executor-14-report.md`, `return-step-report.md`, `review-whole-report.md`.
- Commit by path (`git add <file> ...`; never `git add -A`, `.`, or `commit -a`), messages in English like the repository's.
- Run the affected checks again (focused tests; `python -B .the-way/elements/common/foundation_check.py` and `python -B .the-way/instruction-files/check_instructions.py`, both exit 0 on what you leave); no full gate (CI is the final gate).
  Your directory for working copies: `.runs/correction-1/`. Report: `.runs/task-cycles/stopnie-drabiny/reports/correction-1-report.md` (the file the cycle's scripts read), with your checks (command and exit code), **Unread material**, **Searches not found or unclear**,
  **Other places that state what changed**, **Defects left uncorrected**, the own-work check, and, for item (a), the form you chose and why, what it costs in test time, and how you saw it fail.
- `cycle.md` and the other files of `.runs/task-cycles/stopnie-drabiny/` are not yours to read unless named here.
- `rg` is not installed on this computer: use the Grep tool or `git grep`.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason.

## What to read

- Each guideline file whole (use `offset` and `limit` until every line is read): `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` (for item (d)), `guidelines/coding-balance-instrument.md` (if you touch `balance/`), `src/browser/AGENTS.md`,
  `.claude/skills/loop2-balance/SKILL.md` (for item (b); its twin `.agents/skills/loop2-balance/SKILL.md` must stay byte for byte equal).
- Foundation: D-379 (the price of „Ucisk” and the thresholds), D-438, D-448, D-449, D-466, D-485, and the decisions of the sections "Balance measurement", "Screen Mapy and Siedziba" (find the ones about the catalog's view „Postęp” by a search), each whole in `foundations/decisions.md`;
  invariants whose test cites a map or the instrument (`instrument-game-agreement` among them) in `foundations/invariants.md`. Write the index of your selection with `python -B .the-way/elements/common/decision_index.py --output .runs/correction-1/index.md ...` as `.the-way/elements/common/way_of_working.md` "Reading the foundation" gives.

## The items you do (the remarks' words, with the cycle's reading)

- **(a)** "nothing holds the one-point margin of practice for „Ucisk” (11 against 10) — fix in this request. A rule that goes dead with every test green is the quiet failure we do not let in. Make it fail loudly: a test or a check of the instrument
  (your choice of form, the cheapest that really fails when the practice before Las — matecznik drops under the price threshold, or when the bandage in a pocket stops healing there). If no form costs less than a separate design, say so in the description
  with the reason, and put it into the task of item 2 as a point of its *To do* instead."
  The facts: the maps before Las — matecznik pay 11 practice of „Opatrywanie małych ran” by the reference programs `forestClearcut2Bandages` and `slopeBandages` (Slice 8, `executor-8-report.md`; „Ucisk” costs 1 point, its tree's first threshold is 10 practice); at 11 `forestLairClub` solves Las — matecznik in 81.2 % of 500 runs,
  and at a character without „Ucisk” 54.8 %. A full `progression` run takes 26 minutes and CI's whole gate 8 minutes, so a test that runs that measurement is not a cheap form. Search for what already pays practice or runs these programs in a short time (the instrument's `balance/progression.mjs` `measureProgression`, the stock runs; a narrowed run measures
  every map before the one named). The orchestrator wants the smallest thing that really fails when the premise breaks: say what you chose, measure its cost in seconds, and show that it fails when the premise is broken (a variant with a wolf number or a price changed, in a working copy, not committed). If the only honest forms cost a design of their own, change nothing for (a), say why with the numbers, and the orchestrator will put it into the task of item 2.
- **(b)** the timing sentence of the skill, both copies (the review's M-1): delete "a run naming" and say what the run was (a ladder of 31, the 28 maps of the data before Las — wataha III and three variants of it laid by an overlay), or keep "of the 29" for the data and drop "ladder"; check the claim against `executor-11-report.md` and the files the review names; copies stay byte for byte equal.
- **(c)** the comment above `forestClearcut2` in `src/browser/sim/data/maps.ts` (M-2): "fell from 168, its margin with this one rung, to 1 run of 500", with "on the data of that moment"; check against `executor-4-report.md`.
- **(d)** "the style guide says the view „Postęp” lists open maps first, the game lists them in the order of the data — fix in this request: make the style guide say what the game does. If a decision of the foundation requires open maps first, do not change anything and say which decision in the description."
  Find the passage (`guidelines/styleguide-browser-view.md` around lines 1040-1055) and the code (`src/browser/view/`, the catalog's view „Postęp”) and decide by the code and by the decisions of the foundation; D-466 is a decision about the order of the data. In your report name each decision you read for it and its words that settle or leave open the order.

Changes outside these four items need a reason in your report; a finding you do not fix goes under **Defects left uncorrected**.
