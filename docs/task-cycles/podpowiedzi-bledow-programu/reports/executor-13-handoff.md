# Handoff: executor of slice 13, `podpowiedzi-bledow-programu`

The person who requested this cycle delegated intermediate choices to the orchestrator; nothing here is that person's approval.

- Worktree (your root): `the task's worktree`, branch `task/podpowiedzi-bledow-programu`.
- Your stage: a slice, or the retry of a slice. Read `.the-way/task-cycle/change/SKILL.md` whole and follow it, with the file it names for a slice.
- Frozen task: `.runs/task-cycles/podpowiedzi-bledow-programu/task.md`; plan: `plan.md` beside it (read only the passages your *Read* names). Spec: none.
- `node_modules` is installed. The foundation entries of the task are written (commits 6bde5350 and e9cdfe31); read them at the ranges given below.
- Your working-copy directory: `.runs/executor-13/`.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/executor-13-report.md`.

## Your section of the plan (copied word for word; ranges of the decision log are the current ones)

### Slice 13 — The advice stands as a hint of the tutorial

- **Goal:** After an editing is closed, the game advises once in a game to write the common condition in a group, by a step of the tutorial titled „Wspólny warunek” at the first of the rules it speaks of. The groups come from `src/browser/sim/shared-condition.ts` (Slice 11: the variant, the number, the first rule and the condition of each fitting group, from the top), the filled texts from `src/browser/view/shared-condition-words.ts` (Slice 12: it fills the placeholders `{reguły}` and `{warunek}`). What binds, from the task's To do 6 and Q7:
  - The data of the hints get the hint, with the identifier `sharedCondition`, the title, the three texts with the two placeholders — start: „{reguły} ten sam warunek: „{warunek}”. Możesz dodać nad nią grupę z tym warunkiem i przenieść je tam w tej samej kolejności. W samych regułach wystarczy wtedy „Zawsze”.”; end: the same with „pod nią”; whole: „{reguły} ten sam warunek: „{warunek}”. Możesz wpisać go w warunku grupy. W samych regułach wystarczy wtedy „Zawsze”.” — and a moment of its own. The tests of `tests/sim/hints.test.mjs` that count thirteen hints and that allow no placeholder but `{imię}` change for it, and no other test of theirs.
  - The moment begins when the editing of a rule or of a group closes and the program shown holds a fitting group; a drag alone and an entry to a screen begin none. It lasts while the program still holds that group and the panel stands; the rules in the middle of a group begin no moment and use up nothing.
  - Of the fitting groups the first unfolded one from the top takes the step; with all folded the step waits, as D-525 gives.
  - It stands on the screen of a map run that goes on and on the screen Programy, where no map run is needed. A panel that is not on the screen does not take away what the other one reported.
  - It counts as shown and comes back with „Pokaż podpowiedzi od nowa” as every other hint, one hint stands at a time (D-526), and it does not stop the map run.
  - `createTutorialTracker` in `src/browser/view/tutorial-tracker.ts` holds 193 of the 200 code lines the rule of size allows; what is new stands in functions outside it.
  The walk of this change in the running game, on both screens and in both layouts, is made by Slice 14 (moved by the orchestrator).
- **Change:** `src/browser/sim/data/hints.ts` · `src/browser/view/tutorial-moments.ts` · `src/browser/view/tutorial-tracker.ts` · `src/browser/view/tutorial-layer.tsx` · `src/browser/view/program-panel.tsx` · `src/browser/view/rule-row.tsx` · `tests/sim/hints.test.mjs` · `tests/view/tutorial-shared-condition.test.mjs`
- **Read:** `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:60-67` To do 6 · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:70-76` Acceptance criteria · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:112-117` Q7 · Foundation entries, rows 6 and 7 · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md:85-155` expected values, inputs, changing a test · `guidelines/testing.md:370-387` Tests on a document imitation · `guidelines/styleguide-browser-view.md:1-104` When to read, Roles, first rules · `guidelines/styleguide-browser-view.md:1598-1615` Hints of the tutorial · `foundations/decisions.md:15385-15405` D-482 · `foundations/decisions.md:15505-15517` D-525 · `foundations/decisions.md:15518-15530` D-526 · `foundations/decisions.md:15546-15560` D-528 · `foundations/decisions.md:15578-15592` D-530 · `foundations/invariants.md:1477-1485` function-and-file-size · `foundations/glossary.md:394-398` hint of the tutorial · `src/browser/view/rule-editing.tsx:100-140` report of a fact · `src/browser/view/open-rule.ts` · `tests/view/tutorial-copy-amber.test.mjs` · `.claude/skills/loop2-play/SKILL.md:1-256` start, operate and phone layout · `.the-way/task-cycle/change/ui_check.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`; first the failing `node --test tests/view/tutorial-shared-condition.test.mjs`; `node --test --test-concurrency=3 tests/sim/hints.test.mjs tests/sim/saved-game.test.mjs tests/view/tutorial-tracker.test.mjs tests/view/tutorial-moments.test.mjs tests/view/tutorial-layer.test.mjs tests/view/tutorial-copy-amber.test.mjs tests/view/program-panel.test.mjs tests/view/page-programs.test.mjs`; `python -B tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 10 · Slice 11 · Slice 12 · Foundation entries, rows 6 and 7

## Added by the orchestrator

- You make no walk in a browser: Slice 14 walks this change.
- The condition in the advice keeps its unit („36,5 °C”), as `sharedConditionAdvice` of `src/browser/view/shared-condition-words.ts` writes it.
- Work only in this worktree, ``: every file you write, your report included, takes its full path under it. Earlier agents wrote into the main checkout by mistake.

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


## Limits of this cycle, set by the person who requested it

- Work only in this worktree. Other worktrees and the main checkout: read only.
- Node tests in the background, at most 3 processes at once (`node --test --test-concurrency=3 <files>`). Do not run the full gate (`npm test`) locally; CI on the request is the final gate.
- `npm run build` and `npm run typecheck` run directly when at least 5 GB of memory are free. tests/quality, npm ci, stryker and larger batches of tests run in the background through the machine-wide queue: `python the heavy-command queue script of the main checkout -- <command>` (it runs up to three at a time, in order of arrival, and returns the command's exit code). A single test file and the browser do not go through it.
- A browser: one at a time, only when at least 6 GB of memory are free, headless.
- Tasks 11 and 8 of project 3 run in parallel in other sessions (new actions, new creature effects, the save version). Do not prepare for their code; take the save version from `main` as it is now.
- New decisions of this task get numbers D-810 to D-829.
- Never `git stash`.

A question of yours comes back to the orchestrator as your return status; do not ask the human.
Do not read `cycle.md` or the other files of `.runs/task-cycles/podpowiedzi-bledow-programu/` that this handoff does not name.
The report file you write is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it at the path given.
