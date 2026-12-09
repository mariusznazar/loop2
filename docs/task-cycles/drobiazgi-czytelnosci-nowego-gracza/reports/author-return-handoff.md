# Handoff — the return step (stage: the return step, step 11 of the cycle)

You are the one author, resumed, for the return step. The person who requested this cycle delegated
intermediate choices to the orchestrator; its answers are not the human's approval.

- Worktree: `the task's worktree (the repository root)`, branch
  `task/drobiazgi-czytelnosci-nowego-gracza`, head now `7dade0a9994432c94ef3229f9844cafb64df4230` (the review of
  the whole change passed, its Minor findings are fixed and the fix passed its review).
- Read whole: `.the-way/task-cycle/skill/return_step.md` and, since the return step writes as the foundation
  step writes, `.the-way/task-cycle/skill/foundation_step.md`; read the `SKILL.md` of an element, at the path
  that file gives, when you write an entry of that element. Method of the code you may touch:
  `.the-way/task-cycle/change/SKILL.md` (section 1 gives "other places that state what changed").
- The frozen task: `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/task.md` (its *Settlements to record*
  rows 1-4, *Decisions in play*, the acceptance criterion).
- What the return step does here: compare with the code the entries the change wrote or changed (D-39, D-40,
  D-42, D-121, D-122, D-128, D-280, D-306, D-313 withdrawn, D-447, the invariant `design-token-contrast`), the
  decisions the task names (also D-482), and the part map of the touched parts (`browser-view`, `simulation`);
  make one search of the foundation by the names and words the code adds (`hint` as a background role,
  `ingredientCollected`, `usedByARecipe`, `inCamp`, `character-screen-maps-link`, "Wybierz mapę →") and by the
  words the change removed ("Dodaj regułę z tym", `ADD_RULE_REASON`, `discovery-rule`); correct in the same
  change whatever no longer matches, every other place that still states as true what the change altered
  included (a comment, a test case name, a guideline), leaving the records of earlier cycles, *Rationale* and
  *Rejected* of decisions, quotations of the old text and the pinned `.the-way` as they are. Check the glossary
  for a word the change uses in a meaning WAY-95 gives an entry (for example the word "hint" or "camp") and the
  environment facts for a source outside the product the change rests on (the palette of Tailwind read for the
  value of `--hint`: say whether it is held already). Report for each row of *Settlements to record* where it
  went (rows 1-4: D-122/D-313, D-40, D-447, D-121 — confirm each is written as the row says) and for each other
  entry written by the change its mark.
- Run the checks your return step affects (focused; not the full `npm test`):
  `python -B .the-way/elements/common/foundation_check.py`,
  `python -B .the-way/instruction-files/check_instructions.py`, and the tests of any file you change.
- Commit by path, English messages, nothing uncommitted, no push. If it changes nothing, say so in the report
  and make no commit.
- Report: `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/reports/author-return-report.md` with the
  sections the record's *Return step* gives (foundation compared with code; decisions, invariants, environment
  facts, glossary terms, part-map changes, projected entries and rows written), your checks with command and
  exit code, the own-work check, **Unread material**, **Searches not found or unclear**, **Other places that
  state what changed**, **Defects left uncorrected**, the working copies line. The report file is the input of
  the cycle's scripts (`task-cycle/remarks_check.py` reads it). Your directory for working copies stays
  `.runs/author/`.
- Files of the record other than those named here are not yours to read.

## Working copies (word for word from the cycle's skill)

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
