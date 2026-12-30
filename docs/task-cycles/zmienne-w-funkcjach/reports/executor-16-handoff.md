# Handoff — slice 16, executor

The person who requested the cycle has delegated intermediate choices to the orchestrator; you never ask the human.

- Worktree (work from its root): .runs/worktrees/zmienne-w-funkcjach
- Method (read it whole, and a file it names only when its step comes): .the-way/task-cycle/change/SKILL.md, variant "a slice, or the retry of a slice"
- A foundation entry you write (only where your section says so) goes by the SKILL.md of its element at .the-way/elements/<element>/skill/SKILL.md.
- Commit by path on the task branch, message in English in the form of the repository's commits. Do not push.
- Spec: none. Task branch base: 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6. Trust boundary of the task: the saved game and program-check.ts.
- Do not read .runs/task-cycles/zmienne-w-funkcjach/cycle.md, plan.md, task.md or other agents' handoffs and reports unless this handoff names them.
- Report path (write it as a file; the cycle's scripts read it): .runs/task-cycles/zmienne-w-funkcjach/reports/executor-16-report.md
- Your directory for working copies: .runs/executor-16/

## Your section of the plan (.runs/task-cycles/zmienne-w-funkcjach/plan.md:188-196)

Where a range of lines in it differs from a current range below, the current one holds; a range of code or tests may have moved with earlier slices — the identifier or name after it is the address.

### Slice 16 — one reading of a use brought to its function

- **Goal:** `withUsesOf` and `usesGoneValue` of `src/browser/sim/carried-programs.ts` do nearly what `programBroughtTo` of `src/browser/sim/function-uses.ts` and the helper of `src/browser/sim/gone-parts.ts` for a gone value of a use do. One of each stands, and the reader of older saves behaves as before; where the two differ in behaviour, the difference stays and the report says why they cannot be one. The comment of `setProgram` in `src/browser/sim/game.ts` says that what a copy differs in is judged on the rules with the values written in. Slice 8 also repeats `use.values?.[variable.id] ?? variable.initial` in `valueWords` of `src/browser/view/variable-words.ts` beside `valueOf` of `src/browser/sim/function-variables.ts`: one stands. Slice 11 repeats `valueWords` of `variable-words.ts` in `plainWords` of `variable-choice.tsx` and a private `partAt` of `variable-edits.ts`: one of each stands where the two do the same. Slice 12 repeats the name of a new function (`freeName` with the set of taken names, `UNNAMED_FUNCTION`) in `useFunctionMaking` of `rule-panel.tsx` and in `madeOfGroup` and its callers in `src/browser/sim/function-acts.ts`: one function of the simulation stands and both use it.
- **Change:** `src/browser/sim/carried-programs.ts` · `src/browser/sim/function-uses.ts` · `src/browser/sim/gone-parts.ts` · `src/browser/sim/game.ts` · `src/browser/sim/function-variables.ts` · `src/browser/view/variable-words.ts` · `src/browser/view/variable-choice.tsx` · `src/browser/sim/variable-edits.ts` · `src/browser/view/rule-panel.tsx` · `src/browser/sim/function-acts.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · src/browser/sim/function-uses.ts (made by an earlier slice)
- **Model:** same — a small move on the reader of older saves
- **Risk:** trust boundary — `src/browser/sim/carried-programs.ts` reads saved games from outside
- **Checks:** `npm run build`, `node --test --test-concurrency=2 tests/sim/carried-functions.test.mjs tests/sim/carried-versions.test.mjs tests/sim/function-uses.test.mjs tests/sim/function-copy.test.mjs tests/sim/import-cycles.test.mjs`
- **Depends on:** Slice 5 · Slice 6

## Foundation entries it names, at their current ranges (read each whole)


## Passages of the task your section names (they bind where the section says less)



## Working copies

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


## Limits of this computer (from the human, bind every agent)

- Before every test run and every build check that at least 5 GB of memory are free. Run tests in 2 processes.
- Wait for a result with a loop that checks for it, never with a fixed sleep.
- `tests/quality`, `npm ci` and any larger batch of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Break code on purpose only with the one test that must catch it.
- Do not run the full gate (`npm test`) locally; CI on the pull request is the gate.
- A browser: one at a time on this computer, with at least 6 GB free, headless.
- Other sessions work on this computer and repository: a fight with announced attacks changes `types.ts`, `program-check.ts` and the save version on its own branch; do not touch other worktrees.
- Model ceiling: opus. Naming in game texts, decisions and glossary: „zmienna”, never „puste miejsce”.


## What earlier slices left

- Slice 15 added `useText(use, ...)` to `variable-words.ts` (name and all values as one string; `rule-editing.tsx` builds the same as pieces). `variable-words.ts` also holds `useVariableWords` (Slice 14) and `showVariable`, `valuePieces`.
- `carried-programs.ts` is near the file size limit of 800 lines.
- Check the 5 GB of free memory before every test run and build. Name test files one by one; never a directory pattern. Run `tests/quality` scripts, the size rules among them, only through the shared queue, and run them: your change moves code. Do not read other agents' reports.
