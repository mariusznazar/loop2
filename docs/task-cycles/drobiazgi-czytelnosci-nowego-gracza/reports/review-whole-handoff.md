# Handoff — the review of the whole change

## Delegation and boundary

The person who requested this task cycle has delegated intermediate choices to the orchestrator.
Send your questions to the orchestrator, never to the human; return at your boundary and start no
next stage. Your stage: **the review of the whole change** (`review-change`), read-only. You made
none of the change.

- Worktree (your working directory, the repository root): the task's worktree
  `the task's worktree (the repository root)`
- Branch: `task/drobiazgi-czytelnosci-nowego-gracza`; range to review:
  `214ed124e42e8e5c03ba7a1c0131da8728fe823d..f34b0d7a24d930e2a95f276449a7ea535359ee7a` (nine commits by
  the one author; no slice, no plan, no spec; no review of a slice stood before this one)
- Method, read whole: `.the-way/task-cycle/review/SKILL.md` (pinned the-way `1c4e3df4`); its
  `whole_change.md` and any other file it names, when the step that names it comes
- Frozen task, read whole: `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/task.md`
- Author's report, read whole (claims to verify, not evidence):
  `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/reports/author-report.md`
- You select your own foundation entries and guidelines by the parts of the change (the product's
  `AGENTS.md` names the guidelines; the part map is `foundations/part_map.md`; the parts are
  `browser-view` and `simulation`)
- Report path: `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/reports/review-whole-report.md`.
  The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so the
  note of Claude Code about files whose names begin with `report` does not apply to it.
- Your directory for working copies: `.runs/review-whole/`

`cycle.md` and the other files of the cycle's record directory are not yours to read, save the files
named above (the probes `reports/author-probe_*` beside the author's report are the author's evidence
and you may read and rerun them).

## Answers of the start

- Trust boundary: no (no file of the change is on the trust-boundary list of `browser-view` or
  `simulation` in `foundations/part_map.md`; check that this holds for the files the change touches).
- Irreversible operation: no (check that no saved-game format or stored value changes).
- The task moved no pin; no earlier-failing check is carried (the base's last CI run was green).

## Checks and the full gate

Do **not** run the full `npm test`: on this computer the full test gate starts only on a signal of
the human's advisor, and the final gate of this cycle is the CI run on the request. Run focused checks
only: the Node test files the change touches, ESLint, Prettier,
`python -B .the-way/elements/common/foundation_check.py`,
`python -B .the-way/instruction-files/check_instructions.py`, the invariant tests the change bears on,
and, where `guidelines/testing.md` gives it for the files of the change, the mutation check (StrykerJS)
on a limited set of files. The worktree's dependencies are installed (`npm ci` ran there).

## Points the orchestrator wants judged (they do not narrow your review)

1. Point 4 of the task, the code that makes "Wytwórz" enter: `ingredientCollected` in
   `src/browser/sim/understanding.ts` and `src/browser/sim/data/revelations.ts`. Every route by which an
   item of a recipe enters a backpack (gathering, the patrol, loot of a beaten creature, anything else
   that fills the backpack) and every route where it does not enter (a piece lost for want of room,
   D-480); whether the first moss still brings the bandage and "Opatrz" still follows the crafted
   bandage; whether a saved game, an earlier save or the Understanding of a character already past the
   first moss is changed by the new event.
2. Point 1: the author chose the hue of the new background `hint` itself (fuchsia-950, `#4b004f`),
   with thin margins (3.08:1 on the frame, 4.52:1 on `text-label`). `src/browser/AGENTS.md` says that
   where there is no human a changed token value is named in the report and not chosen; the styleguide
   lets the task leave a value to the agent. Judge whether the choice stands under those two texts and
   whether the new role is complete in the roles table, D-39, D-40, D-42, the invariant
   `design-token-contrast`, its test, the kitchen-sink page and the styleguide ("Hints of the tutorial",
   "Every background with its text", "Contrast of every pair").
3. The author edited D-40 to 599 of its 600 words by taking out two clauses "with meaning kept";
   it marked entries `the cycle's` where no row of *Settlements to record* carries them (D-42, D-39,
   D-280, D-128, the invariant, the pair of examples of D-40). Judge each against the task's
   *Settlements to record*, *Decisions in play* and the foundation's rules for entries.
4. Point 5: the stack of hints now stands after the name field. Judge whether that meets "the player
   types the name without closing the hint" for every state of the panel (also the phone layout), whether
   D-482's "a hint lies in a frame over the screen, at the element it speaks of, and moves nothing" still
   holds and whether the hint now covers something the player needs where the field opens.
5. Point 3: the removal is complete and no test now passes vacuously or lost its requirement (three
   files deleted, many tests rewritten); nothing of the game's text, data or styleguide still names the
   button or its reason; D-313 withdrawn the way the log requires, and every reference to it fixed.
6. Point 2: the link "Wybierz mapę →" stands only where the frame says "W obozie", last in the frame,
   under the stop line; not on the card of Siedziba; touch target and keyboard order.
7. The acceptance criterion: whether the table of "what the earlier Wytwórz changes in the course of the
   game" in the author's report is right (the author's probes are in `reports/`); the request's
   description will quote it.
8. What the author did not read (the report's **Unread material**): the indexes by `--part
   browser-view` and `--part simulation`, parts of the styleguide between its lines 606–1596 and
   1672–2252, D-120, D-128, D-287, D-331, D-368 and D-480 in the log itself, and no glossary entry.
   Read what bears on the change from them.

## Working copies (copied word for word from the skill of the cycle)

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
