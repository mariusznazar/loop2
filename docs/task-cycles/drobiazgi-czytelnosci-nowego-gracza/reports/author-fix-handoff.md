# Handoff — the fix of the review's Minor findings (variant: the fix of a review's findings)

You are the one author, resumed. The person who requested this cycle delegated intermediate choices
to the orchestrator; its answers are not the human's approval.

- Worktree: `the task's worktree (the repository root)`, branch
  `task/drobiazgi-czytelnosci-nowego-gracza`, head to fix from: `f34b0d7a24d930e2a95f276449a7ea535359ee7a`.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the fix of a review's findings", and
  `.the-way/task-cycle/change/fix.md` (read it whole now).
- Findings file: `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/reports/fix-findings.md` — the
  Minor findings 1–7 of the review of the whole change (`reports/review-whole-report.md` holds the review;
  you may read it). The review passed with no blocking finding; the findings are Minor and within the task,
  fixed in one round (WAY-161). Contradiction with the settlements: no.
- What each asks (the finding's own words rule):
  1. a test with a laid recipe row (as `tests/sim/discovery.test.mjs` lays a loot row on the wolf) that
     kills the mutant `some` → `every` at `src/browser/sim/understanding.ts:420`;
  2. `statusLine` calls `inCamp` (one copy of the condition) in `src/browser/view/character-status.ts`;
  3. move the comment of the "← Siedziba" test back above that test in `tests/view/character-screen.test.mjs`;
  4. one clause in D-447's *Rejected* and in D-280's *Rationale* (`foundations/decisions.md`) so that the
     entries no longer read as refusing the link "Wybierz mapę →" — keep the meaning the binding sentences
     give; write it through the decisions skill's rules as in the first round; mark the entries as you did
     (`the cycle's` where no row carries the change);
  5. the clause after the comma in the rule "Hints of the tutorial" of `guidelines/styleguide-browser-view.md`
     (the earlier state is a reason and belongs to D-40's *Rationale*, where it already stands);
  6. the pair of examples of D-40: "on `hint`" without the colour's name, so the example stays true for any
     value within the bound (mind the 600-word limit of D-40);
  7. concerns your report, not the code: correct the *Before* column of the table "What "Wytwórz" now changes
     in the course of the game" in `reports/author-report.md` for fibre, herb, stone and wolf's loot (before
     the change the crafting trees came at the later of the first moss and the first piece of their item;
     your probe `author-probe_effect.out`, base Las, shows it) and re-derive from the probe whatever
     sentence of the report's paragraph for the request depends on it; keep that paragraph's figures that are
     right; say in your fix report what you changed in it.
- Make each fix as small as the finding asks; change the other places that state what your fix altered
  (section 1 of the method), nothing more. Run the checks the fix affects again (focused: the changed test
  files, `npm run typecheck`, ESLint and Prettier on the changed files, the invariant tests and the checks
  of the foundation: `python -B .the-way/elements/common/foundation_check.py`,
  `python -B .the-way/instruction-files/check_instructions.py`); do **not** run the full `npm test`.
  A finding you hold wrong is contested in the report with evidence.
- Commit by path with English messages in the style of the repository's log; leave no uncommitted file;
  do not push; commit the correction of your own report? No — `reports/` is ignored and uncommitted.
- Report: `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/reports/author-fix-report.md`, in the form
  `make-change` gives for a fix, with each finding of the file as fixed (how, and the check) or contested, **Defects left
  uncorrected**, the own-work check, **Unread material**, **Searches not found or unclear**, **Other places that
  state what changed**, the working copies line. Your directory for working copies stays `.runs/author/`.
  The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- The files of the record other than the ones named here are not yours to read.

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
