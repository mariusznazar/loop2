# Handoff — correction 1 after the human's remarks (variant: a correction for the human's remarks)

You are the one author, resumed. The person who requested this cycle delegated intermediate choices
to the orchestrator; its answers are not the human's approval. The remarks below are the human's (given by
the day advisor in the human's name) and bind.

- Worktree: `the task's worktree (the repository root)`, branch
  `task/drobiazgi-czytelnosci-nowego-gracza`, head to correct from `21b2ba7ad2c1fff174bee42fc9738b90f2d7a77d`
  (the request #206 is open; `origin/main` has not moved, so nothing was merged).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a correction for the human's remarks" (read `fix.md`
  too if the method names it for a correction). The foundation step and, where it applies, the return step
  are yours again for what the correction changes: `.the-way/task-cycle/skill/foundation_step.md` and
  `.the-way/task-cycle/skill/return_step.md`.
- The remarks, word for word: `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/reports/correction-1-remarks.md`.
  Of them, only item 2 asks for work; item 1 and the findings "let through" ask for none; "You accept by merging
  3-7: accepted" asks for none. The frozen task is `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/task.md`.
- What to do:
  1. The field "Nazwa programu" (the name field that "Zapisz jako nowy program" opens): Enter saves the name,
     the same as "Zapisz". Add a test that fails without the fix (name it by the requirement; show its failing
     run before the code). Then **check** whether the other name fields of the game ("Zmień nazwę" on the screen
     Programy, the name of a team's character if there is one, and any other field in which the player types a
     name) behave the same way; make them so where they do not, with a test each. Name every field you checked
     and its result in the report. Mind the foundation: find the entries and the styleguide rules that say how a
     name field is confirmed (search by "Zapisz", "Zmień nazwę", "Enter", "nazwa programu", the name fields), read
     them whole, and where one says Enter does something else (or nothing) in such a field, report it as a
     question instead of going against it silently; where the correction makes an entry untrue, correct the
     entry in the same change through the foundation step.
  2. `src/browser/AGENTS.md:9` and the styleguide rule it points to (`guidelines/styleguide-browser-view.md`,
     the rule "Every value with its source", lines about 541-552 and 569-571) must say the same thing in one
     place, the other pointing to it: an agent without a human chooses a value only where the accepted task
     leaves that value to it, and names it in the request; otherwise it names the missing value instead of
     choosing. Keep the rule in one place; let the other point to it. Read both whole; do not widen or narrow the
     rule beyond that sentence. If `src/browser/AGENTS.md` is checked by `python -B .the-way/instruction-files/check_instructions.py`,
     run it.
- Make the correction as small as the remarks ask; change the other places that state what you altered
  (section 1 of the method). Run the checks it affects (focused, never the full `npm test`): the changed and
  affected `node --test` files (`tests/view/*.test.mjs`), `npm run typecheck`, ESLint and Prettier on the changed
  files, `node tests/quality/eslint-size-rules.mjs`, the invariant tests the change bears on,
  `python -B .the-way/elements/common/foundation_check.py`, `python -B .the-way/instruction-files/check_instructions.py`.
  For a change of what a screen does, make the walk (`.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`
  as the method gives them) for the fields you changed, in Chromium; a screenshot you show goes where the
  foundation settles screenshots (the same place as your first round), never into the repository.
- Commit by path, English messages, nothing uncommitted, no push. Do not touch the task's line in the backlog.
- Report: `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/reports/author-correction-report.md`, the sections
  as `make-change` gives them for a correction (each remark as done or contested with evidence, own-work check,
  **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, **Defects left
  uncorrected**, the working copies line); the report file is the input of the cycle's scripts
  (`task-cycle/remarks_check.py` reads it). Your directory for working copies stays `.runs/author/`.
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
