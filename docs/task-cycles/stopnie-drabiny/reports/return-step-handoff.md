# Handoff: the return step of the task `stopnie-drabiny` (step 11)

You take the return step of a planned change in a task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is that
person's approval. If a source contradicts the change, say so.

## Where and how

- Worktree: `the worktree's root` (branch `task/stopnie-drabiny`), head `2692586f` (the reviewed head: the whole change, the fix of its findings
  and the review of the fix all passed). The pinned the-way is `.the-way`.
- Method: `.the-way/task-cycle/skill/return_step.md` (it names `.the-way/task-cycle/skill/foundation_step.md`: read both whole) and `.the-way/task-cycle/change/SKILL.md` (`make-change`), section 1
  for the return step of a planned change; read the rest of `SKILL.md` only where the step that names it comes. Entries are written only through the project skills of the-way, by the paths
  `foundation_step.md` gives (the decisions skill is `.the-way/elements/decisions/skill/SKILL.md`).
- Frozen task: `.runs/task-cycles/stopnie-drabiny/task.md` (read whole); plan: `.runs/task-cycles/stopnie-drabiny/plan.md`; no spec. Reports you may read: every `executor-*-report.md`,
  `foundation-report.md`, `fix-1-report.md` and `review-whole-report.md`, `review-fix-1-report.md` in `.runs/task-cycles/stopnie-drabiny/reports/` (the places they name as standing outside a slice's *Change* are your input).
- Commit by path (`git add <file> ...`; never `git add -A`), messages in English like the repository's. If you change nothing, say so and commit nothing.
- Run the affected checks again (focused tests; `python -B .the-way/elements/common/foundation_check.py`, which must exit 0 on the tree you leave); no full gate. Your directory for working copies: `.runs/return-step/`.
  Report: `.runs/task-cycles/stopnie-drabiny/reports/return-step-report.md` (the file the cycle's scripts read), as the method gives and as the record's *Return step* lists: the foundation compared with
  code, decisions written or changed, invariants, environment facts, glossary terms, part-map changes, projected entries, rows of *Settlements to record* written; plus your checks (command and exit code),
  **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, **Defects left uncorrected**.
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

## What the change wrote or changed in the foundation (compare each with the code)

- New D-485 (a line of rungs that grows from a wall or from a map with a new rule in its solving condition has from one to three rungs): the foundation step, row 1 of *Settlements to record*.
- A sentence added to D-449 (a map already in the game keeps its numbers when a new map overturns its check): row 2.
- D-482 *Rejected*, the reason of the way with a covered „✕”: row 4.
- D-379: the price of „Ucisk” is 1 (Slice 9; row 3's sentence). D-448 and D-438: the exception of Pustkowie is gone; D-466: the order of the maps of the data, its second sentence and its *Verification* (Slice 17 and fix 1).
- The code and data: 14 rungs (`forestClearcut2`, `wastelandDen2`, `wasteland2`, `wasteland3`, `slopeRidge2`, `slopeRidge3`, `slope2`, `slope3`, `deadZone2`, `deadZone3`, `forestRavine2`, `forestRavine3`,
  `forestPack2`, `forestPack3`) making 29 maps; Pustkowie at -5 degrees; two reference programs (42 in all); `forestLairClub` with bandages; the wolves of Zbocze II and III; the price of „Ucisk”.

## What the review left that is yours

- Minor finding N-1 of `reports/review-fix-1-report.md`: the second *complies* example of D-466 names Las — głębiej V, a rung D-485 lists as a violation. Correct it (words only) so D-466's examples agree with D-485.
- Minor finding N-2 of the same report: the skill's description of Slice 11's 19 min 25 s run ("four of the last maps of the 29") is loose: it measured one rung and three variants added by an overlay;
  correct the sentence in both copies of `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md` (byte for byte equal), or drop the figure.
- The rest of the review's report names nothing more for you; read it.

## Your own search

One search by the names and words the code adds (the rung identifiers and names, "Pustkowie" with its temperature, `forestClearcut2Bandages`, `slopeBandages`, 42 programs, 29 maps, price 1 of „Ucisk”),
in every file git tracks (the product's `guidelines/`, `foundations/`, skills of `.claude/` and `.agents/`, `README.md`, comments, names of test cases); correct every place that states as
what holds today what the change altered; leave the *Rationale* and *Rejected* of decisions, quotations of old text and the pinned `.the-way` as they are.

The choices of the cycle that may bind after the merge (decide, by `return_step.md`, which if any is an entry and which stays a row of the questions table of the decisions template):
the lines of Las — wyręb and Pustkowie — legowisko have one rung because a second cut the margin of a later map to 1 run of 500 (D-449's new sentence is the rule that did it); the price of „Ucisk” is 1 because
the maps before Las — matecznik pay 11 practice and its first threshold is 10; Pustkowie's frost is -5 degrees; rungs of Zbocze keep 10 stones.
