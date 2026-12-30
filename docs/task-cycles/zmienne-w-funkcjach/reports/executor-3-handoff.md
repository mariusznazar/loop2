# Handoff — slice 3, executor

The person who requested the cycle has delegated intermediate choices to the orchestrator; you never ask the human.

- Worktree (work from its root): .runs/worktrees/zmienne-w-funkcjach
- Method (read it whole, and a file it names only when its step comes): .the-way/task-cycle/change/SKILL.md, variant "a slice, or the retry of a slice"
- A foundation entry you write (only where your section says so) goes by the SKILL.md of its element at .the-way/elements/<element>/skill/SKILL.md.
- Commit by path on the task branch, message in English in the form of the repository's commits. Do not push.
- Spec: none. Task branch base: 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6. Trust boundary of the task: the saved game and program-check.ts.
- Do not read .runs/task-cycles/zmienne-w-funkcjach/cycle.md, plan.md, task.md or other agents' handoffs and reports unless this handoff names them.
- Report path (write it as a file; the cycle's scripts read it): .runs/task-cycles/zmienne-w-funkcjach/reports/executor-3-report.md
- Your directory for working copies: .runs/executor-3/

## Your section of the plan (.runs/task-cycles/zmienne-w-funkcjach/plan.md:58-66)

Where a range of lines in it differs from a current range below, the current one holds; a range of code or tests may have moved with earlier slices — the identifier or name after it is the address.

### Slice 3 — the load of a saved game takes variables and values

- **Goal:** `src/browser/sim/saved-game.ts` writes and loads a game whose functions have variables and whose uses have values, in the player's list, in the copy of a map run and in its base, and refuses whole every document whose variables or values are not well formed. (Slice 1 brought the optional keys of a function, a mark and a use; Slice 2 made `checkStoredProgram` and `checkStoredFunctionContent` judge them, so the loader only passes them on and checks what the program check does not see.) The optional keys follow the rule of optional keys in `guidelines/coding-saved-game.md`: the keys of the variables of a function stand together or none does. A copy may hold variables the list does not have, and the list ones the copy does not. The version number stays 44 here; Slice 4 raises it and puts variables into the full document. No screen makes a variable before Slice 12, so no saved game is written between the two. A crafted document — a mark without its variable, a value of a prototype key, eleven variables, a huge name — is refused or loaded, never thrown on; nothing a document holds reaches the game unchecked. Also: the section "Funkcje i numery ich reguł" of `guidelines/coding-saved-game.md` says that a stored function holds its variables and a use its values. Slice 2 left: `functionList` of `saved-game.ts` reads five keys only, so a function with variables is refused by the load until it takes `variables` and `nextVariableId`; the variable reading lives in `src/browser/sim/variable-check.ts`, part of the same trust boundary. The trust boundary `variable-check.ts` needs a permanent refusal test marked `invariant: saved-game-reader` and seen failing (guidelines/testing.md, "Trust boundaries"): a saved game with ill-formed variables is that case.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-functions.test.mjs` · `guidelines/coding-saved-game.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `src/browser/sim/types.ts:40-190` Condition, Action, GonePart · `src/browser/sim/types.ts:190-310` FunctionUse, ProgramFunction, ProgramCopy · src/browser/sim/function-variables.ts (made by an earlier slice) · `tests/sim/function-fixture.mjs` · `tests/sim/saved-game-fixture.mjs:75-100` DOCUMENT · `tests/sim/saved-game-fixture.mjs:385-445` the functions of DOCUMENT · `tests/sim/saved-game-fixture.mjs:1540-1600` the copy of DOCUMENT · `.runs/task-cycles/zmienne-w-funkcjach/task.md:51-51` To do, item 12 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:54-54` To do, item 15 · `foundations/invariants.md:1088-1097` save-version · `foundations/invariants.md:1438-1447` saved-game-reader · `foundations/decisions.md:4129-4180` D-206 · Foundation entries, rows 1, 10 and 13
- **Model:** same — a trust boundary on the player's save
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts` reads saved games from outside
- **Checks:** first the failing round trip of a game with a filled use in `tests/sim/saved-game-functions.test.mjs`; then `npm run build`, `node --test --test-concurrency=2 tests/sim/saved-game-functions.test.mjs tests/sim/saved-game.test.mjs`, `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Funkcja może mieć najwyżej dziesięć zmiennych, każda z nazwą; zmienna jest rzeczą albo liczbą, nigdy czarem, czynnością, warunkiem ani miejscem wyposażenia. — D-1200, D-1140
- Settlements to record, row 10 — Zmienna z liczbą należy do jednego rodzaju warunku i ma jego jednostkę i zakres. — D-1205
- Settlements to record, row 13 — Rzecz, której gra już nie ma, stoi w użyciu jako „nie działa w tej wersji: {nazwa}”, a pomijane są tylko reguły funkcji, w których ona stoi. — D-547

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — what a variable of a function is: at most ten, named, a thing or a number, and what is none — D-1200, D-1140
- Foundation entries, row 10 — a number belongs to one kind of condition — D-1205
- Foundation entries, row 13 — a thing the game no longer has as a value — D-547

## Foundation entries it names, at their current ranges (read each whole)

- D-206 — foundations/decisions.md:4129-4179
- D-547 — foundations/decisions.md:10193-10217
- D-1140 — foundations/decisions.md:10566-10579
- D-1200 — foundations/decisions.md:10744-10760
- D-1205 — foundations/decisions.md:10833-10847
- invariant save-version — foundations/invariants.md:1088-1096
- invariant saved-game-reader — foundations/invariants.md:1438-1446

## Passages of the task your section names (they bind where the section says less)

From .runs/task-cycles/zmienne-w-funkcjach/task.md:51-51

12. Użycie ma zawsze dokładnie te zmienne, które ma jego funkcja. Gdy zapis z przejścia doda funkcji zmienną, użycia w innych programach dostają jej wartość początkową, a wartość zmiennej, której funkcja już nie ma, znika.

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


## What earlier slices left, which your slice stands on (from their executors)

- `types.ts`: `VariableId`, `FunctionVariable` (`{ id, name, kind: "thing", initial }` or `{ id, name, kind: "number", condition, initial }`), `ProgramFunction.variables?` and `nextVariableId?`, `FunctionUse.values?` (by the variable's number), `VariableValue` (a thing, `{ gone }` or a number). Marks `thingVariable?` beside `item` or `resource`, `numberVariable?` beside `value`.
- `function-variables.ts`: `MOST_VARIABLES`, `variablePlaces`, `thingsFitting`, `filledRule`, `unfitRules`.
- `variable-check.ts` holds the check's reading of variables, marks and values (part of the trust boundary); `program-check.ts` calls it. A function that lost its last variable (`variables: []`) takes a use with `values: {}` or none; a function that never had one gives a use without the field.
