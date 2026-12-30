# Handoff — slice 4, executor

The person who requested the cycle has delegated intermediate choices to the orchestrator; you never ask the human.

- Worktree (work from its root): .runs/worktrees/zmienne-w-funkcjach
- Method (read it whole, and a file it names only when its step comes): .the-way/task-cycle/change/SKILL.md, variant "a slice, or the retry of a slice"
- A foundation entry you write (only where your section says so) goes by the SKILL.md of its element at .the-way/elements/<element>/skill/SKILL.md.
- Commit by path on the task branch, message in English in the form of the repository's commits. Do not push.
- Spec: none. Task branch base: 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6. Trust boundary of the task: the saved game and program-check.ts.
- Do not read .runs/task-cycles/zmienne-w-funkcjach/cycle.md, plan.md, task.md or other agents' handoffs and reports unless this handoff names them.
- Report path (write it as a file; the cycle's scripts read it): .runs/task-cycles/zmienne-w-funkcjach/reports/executor-4-report.md
- Your directory for working copies: .runs/executor-4/

## Your section of the plan (.runs/task-cycles/zmienne-w-funkcjach/plan.md:68-76)

Where a range of lines in it differs from a current range below, the current one holds; a range of code or tests may have moved with earlier slices — the identifier or name after it is the address.

### Slice 4 — version 45 of the saved game

- **Goal:** `SAVED_GAME_VERSION` is 45. Before anything else the full document of version 44, `DOCUMENT` as `tests/sim/saved-game-fixture.mjs` holds it at the start of this slice, is kept whole and frozen in `tests/sim/carried-document-44.mjs` in the form of `tests/sim/carried-document-43.mjs`. Then the full current document holds functions with variables of both kinds, marks in a condition, in a joined condition and in an action, uses with values, a thing gone from the game among them, in the list, the copy and its base (Slices 1-3 brought these optional keys and their load). The tests that write the number 44 as the current version write 45. This slice leaves red, for Slice 5 to make green: `tests/sim/carried-fields-versions.test.mjs`, which asks for the file of version 44, `tests/sim/carried-versions.test.mjs` and `tests/sim/carried-fields-43.test.mjs`, whose fixture reads the current documents. If `main` holds a higher version by the time this slice starts, the number is the next one after it, and the slice says so in its report.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-document-44.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `src/browser/sim/saved-game.ts:125-165` SAVED_GAME_VERSION · `src/browser/sim/saved-game.ts:640-690` functionList · `tests/sim/carried-document-43.mjs:1-30` DOCUMENT_OF_43 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:54-54` To do, item 15 · `foundations/invariants.md:1088-1097` save-version · `foundations/decisions.md:4129-4180` D-206
- **Model:** same — the change is mechanical, but its reading of about 141 000 tokens is too much for a cheaper class
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts` reads saved games from outside
- **Checks:** `npm run build`, `node --test --test-concurrency=2 tests/sim/saved-game-pieces.test.mjs tests/sim/saved-game-spells.test.mjs tests/sim/saved-game-functions.test.mjs tests/sim/saved-game.test.mjs`, `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3

## Foundation entries it names, at their current ranges (read each whole)

- D-206 — foundations/decisions.md:4129-4179
- invariant save-version — foundations/invariants.md:1088-1096

## Passages of the task your section names (they bind where the section says less)

From .runs/task-cycles/zmienne-w-funkcjach/task.md:54-54

15. Zapis gry przechowuje zmienne i wartości, a numer wersji zapisu rośnie. Funkcje i użycia ze starszego zapisu wchodzą bez zmian. Rzecz, której gra już nie ma, stoi w użyciu jako „nie działa w tej wersji: {nazwa}”; pomijane są tylko reguły funkcji, w których ona stoi, a gracz wybiera inną.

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

- Slices 1-3 brought `ProgramFunction.variables?`/`nextVariableId?`, `FunctionUse.values?`, the marks `thingVariable?`/`numberVariable?`, their check (`variable-check.ts`) and their load (`functionList` of `saved-game.ts`). `tests/sim/saved-game-functions.test.mjs` holds round trips of them.
- `origin/main` still holds version 44 at the time of this dispatch.
