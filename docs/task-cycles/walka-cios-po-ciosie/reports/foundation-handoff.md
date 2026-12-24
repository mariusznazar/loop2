# Handoff - agent of the plan's Foundation entries

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`, head `14a5fb05`.
- Your stage: the foundation step of the plan. Read `.the-way/task-cycle/skill/foundation_step.md` whole and write entries as it gives. You take no row of the variants table of make-change.
- Write rows 1 to 18 of the table below, committed on this branch. Rows 19 to 22 are written later by slices 27, 10 and 29: do not write them. New decision numbers: D-830 to D-849, in the order of the rows.
- Frozen task, read whole: `docs/task-cycles/walka-cios-po-ciosie/task.md` (Polish). Reviewed spec, read whole: `docs/task-cycles/walka-cios-po-ciosie/spec.md`.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/foundation-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file. Give each entry its row as `Foundation entries, row <n>`.
- Your directory for working copies: `.runs/foundation/`.
- `cycle.md` and the other files of the record directory are not yours to read.
- Choices already made: with „Rozbłysk” a creature that the spell hits and takes its turn shows the loss from the spell on, standing still before it.
- Foundation check: after your entries it stays red on quotations in test files until slice 1 repairs them; name those findings in your report.
- You run no build and no test of the product. Commit by path, message in English.

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. new: What does the scene show of a fight? | decision | spec, new decision 1; projected entry „What does the scene show of a fight?” | Slice 12, Slice 13, Slice 14, Slice 21, Slice 24 |
| 2. new: How does the scene give a turn of a fight its time? | decision | spec, new decision 2; Settlements to record 1 and 5 | Slice 13, Slice 14, Slice 20 |
| 3. new: What does the character hold in a blow or while it dresses a wound? | decision | spec, new decision 3; Settlements to record 2 and 11 | Slice 6, Slice 7, Slice 8, Slice 15 |
| 4. new: How is one blow or spell of a fight told from another? | decision | spec, new decision 4; Settlements to record 6 | Slice 8, Slice 9, Slice 12, Slice 15 |
| 5. new: In what form do the data hold an animal's movements? | decision | spec, new decision 5 | Slice 3, Slice 4, Slice 5 |
| 6. new: How does the camera of the scene come closer? | decision | spec, new decision 6 | Slice 17, Slice 18, Slice 20, Slice 23 |
| 7. D-720 — How does the scene show what the character does? | decision, changed | projected entry, the part on fights and animals; the exception of „Załóż” and „Ucisk” while task 8 is out | Slice 8, Slice 27 |
| 8. D-316 — What does the scene show, and from what does it draw? | decision, changed | projected entry; Settlements to record 3 | Slice 1, Slice 21, Slice 22, Slice 25, Slice 26 |
| 9. D-317 — How long do the scene's effects last? | decision, changed | projected entry; Settlements to record 10 | Slice 14, Slice 21 |
| 10. D-322 — What does the scene show while time stands still? | decision, changed | projected entry; Settlements to record 9 | Slice 20, Slice 22, Slice 23 |
| 11. D-349 — What size is the scene on the screen of a map run? | decision, changed | projected entry; Settlements to record 8 | Slice 17, Slice 18, Slice 23 |
| 12. D-532 — Which memories outside the game state does the browser view draw the game from? | decision, changed | projected entry | Slice 20, Slice 24 |
| 13. D-141 — When do combat turns take effect? | decision, changed: rationale | projected entry | Slice 24 |
| 14. D-271 — its mention of the scuffle | decision, changed: no binding sentence | task, Decisions in play | Slice 25, Slice 26 |
| 15. D-147 — one item of *Rejected* | decision, changed: no binding sentence | spec | Slice 9 |
| 16. D-315 — *Verification*: the held things, spells and signs for the cloud | decision, changed: no binding sentence | spec | Slice 19, Slice 25 |
| 17. D-320 — no badge while the camera goes back from a fight | decision, changed: one sentence | spec, choice 8 | Slice 23 |
| 18. D-711 — an animal moves by a description of its own | decision, changed | spec, choice 1 | Slice 1, Slice 3 |
| 19. scene-picture-coverage | invariant, changed | projected entry; checked by `tests/view/scene-props.test.mjs`, `tests/view/fight-coverage.test.mjs` and `tests/view/action-coverage.test.mjs`. Slice 27 writes the sentence together with its tests (WAY-69), so it is not among the entries written before the code | Slice 27 |
| 20. part map: `src/browser/drawings/*.png` leaves the *Trust boundary* of `browser-view` | part map | spec; written by Slice 10 | Slice 10 |
| 21. Settlements to record 4: no action without its own picture | code: the test of the whole | Settlements to record 4 | Slice 27 |
| 22. Settlements to record 7: the picture does not shake | guidelines: styleguide | Settlements to record 7; written by Slice 29 | Slice 29 |

## Working copies (copied from the cycle's rules)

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

