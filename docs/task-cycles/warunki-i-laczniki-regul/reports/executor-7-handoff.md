# Handoff: executor-7, slice 7

You are the executor of slice 7 in a task cycle of the-way on the product loop2. The person who requested this cycle has delegated its intermediate choices to the orchestrator; no choice or go-ahead of the orchestrator is that person's approval.

- Worktree (work from its root): the task's worktree, branch `task/warunki-i-laczniki-regul`. Your slice's base, the head as you start: `fc2e8aea51e97b9ae48d29e3272c63885b65464f`. Dependencies are installed (`npm ci` done); Ruff for a changed Python file is `.runs/quality-venv/Scripts/ruff.exe` (`check` and `format --check`).
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), variant "a slice, or the retry of a slice".
- Stage and boundary: your slice alone, as the section below gives it; commit on the branch and return before review. Do not push.
- Trust boundary: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`. The cycle prepares the rise of the saved game's version and never deploys it.
- Limits on checks (they hold back no walk through the running game): never run `npm test` without a file, which is the whole gate; run one test file as `npm test -- <file>`. Never run the full `progression` measurement.
- `foundation_check.py` reads only the files git tracks: run it after your commit (or after `git add`), so that its verdict covers a new test file. A new test file of `tests/sim/` is listed in `stryker.config.json`.
- Frozen task: `.runs/task-cycles/warunki-i-laczniki-regul/task.md`; plan: `.runs/task-cycles/warunki-i-laczniki-regul/plan.md`. Read of them what this handoff copies below; open more only where your slice needs it, and name the reach in your report.
- Your directory for working copies: `.runs/executor-7/`.
- Report: `.runs/task-cycles/warunki-i-laczniki-regul/reports/executor-7-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, commits, a one-line check result and the report's path.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, beyond the ones this handoff names.
- Your slice changes what a user sees: walk it in the running game as `.the-way/task-cycle/change/walkthrough.md` gives, with `.claude/skills/loop2-play/SKILL.md`.

## Your slice, copied word for word from the plan

### Slice 7 — the saved game's version rises

- **Goal:** `SAVED_GAME_VERSION` rises from 20 to 21, because the condition of a rule and of a group changed its shape (Slice 5) and because a saved game in which the first piece of an ingredient had already come would never get „Mam co najmniej” (Slice 2), as the rule "Wersja podnoszona razem z kształtem" of `guidelines/coding-saved-game.md` gives. In `tests/sim/saved-game.test.mjs` the document of the current version becomes that of version 21, holding in its programs, its copy and its base and the program of an earning loop a rule and a group with a joined condition, a bracket among its parts, and a condition „Mam co najmniej”, and loads into the state it describes; the document of version 20 stays and is refused as another version (a case „the document of version 20 is refused as version, whatever its game holds”); crafted documents of the current version holding an empty list, a top list of one condition of the closed list, a connective outside the data, a list over the bound of Choice „depth bound” ("The check refuses a condition whose lists stand more than 100 deep, the top list counting as the first, with the error of the check and never another; the bound is one exported constant of `src/browser/sim/programs.ts`, and an edit of the editor that would cross it changes nothing.") and an unlisted kind in a list are each refused whole as shape; and no such value, a list far deeper than the bound included, throws out of the load. In `tests/sim/previous-programs.test.mjs` the reader reads a document of each version from 1 to 21; a program of a document of version 20 is read and appended with exactly its content, its conditions taken as they stand (Choice „no D-401 sentence”: "An old condition is a condition of the closed list, which the shape takes as it stands, so the reader of a previous save translates no condition and D-401 gets no sentence; settlement 12 is met by a test, and the request says so (To do 8)."); a program of the current version holding a joined condition is read as it stands; a program whose condition is over the bound is skipped and named, and nothing throws. `src/browser/sim/previous-programs.ts` stays as it is. The rows of `src/browser/sim/saved-game.ts` and `src/browser/sim/previous-programs.ts` in the table of the rule "Trust boundaries" of `guidelines/testing.md` name the new cases, „od wersji 21 także przypadek „the document of version 20 is refused as version, whatever its game holds”” and the documents „od 1 do 21, a 21 jest bieżącą”. The report says for the request that saved games of version 20 are discarded after the merge, which deploys (D-206), and that D-401 needed no sentence. The walk: a player with a saved game of version 20 starts anew with the sentence of D-206; where no such saved game can be made in a local start the case stays unchecked with that reason, the tests of the boundary showing it.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game.test.mjs` ·
  `tests/sim/previous-programs.test.mjs` · `guidelines/testing.md`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:54-54` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:113-117` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:156-156` Context ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:162-162` Context ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:228-228` Settlements to record ·
  Foundation entries, row 14 · `foundations/decisions.md:3896-3947` D-206 · `foundations/decisions.md:4306-4323` D-401 ·
  `foundations/decisions.md:699-742` D-213 · `foundations/invariants.md:1048-1056` save-version ·
  `foundations/invariants.md:1378-1386` previous-save-programs-reader · `src/browser/sim/previous-programs.ts` ·
  `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` ·
  `tests/sim/saved-game.test.mjs:181-343` · `tests/sim/saved-game.test.mjs:2085-2180` ·
  `tests/sim/saved-game.test.mjs:2444-2470` · `tests/sim/saved-game.test.mjs:2794-2830` ·
  `tests/sim/saved-game.test.mjs:3060-3075` · `tests/sim/saved-game.test.mjs:5365-5398` ·
  `tests/sim/saved-game.test.mjs:5936-6071`
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`, and the tests of the boundary `src/browser/sim/previous-programs.ts` · cannot be undone — after the merge, which deploys, every saved game of version 20 is discarded and its player starts anew (D-206)
- **Checks:** the failing tests of the version first: the new document and the case of version 20 before the constant rises ·
  `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` ·
  `npm test -- tests/sim/saved-game-spells.test.mjs` · `npm test -- tests/sim/saved-game-spells-cast.test.mjs` ·
  `npm test -- tests/sim/saved-game-suppression.test.mjs` · `npm test -- tests/sim/previous-programs.test.mjs` ·
  `npm test -- tests/view/previous-save.test.mjs` · `npm test -- tests/invariants/test_program_closed_lists.py` ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Slice 5

Rows of the task's *Settlements to record* that the section above names:
- row 12 — Czytnik programów poprzedniego zapisu bierze każdy dawny warunek reguły i grupy jako warunek z jednego warunku, o ile kształt warunku tego wymaga. (entry D-401 gets no sentence: the stored shape takes an old condition as it stands)

## Current ranges

The entries and files moved since the plan was written; these ranges hold.

- `foundations/decisions.md:3896-3947` of the plan is now `foundations/decisions.md:3896-3948`
- `foundations/decisions.md:4306-4323` of the plan is now `foundations/decisions.md:4306-4324`
- `foundations/decisions.md:699-742` of the plan is now `foundations/decisions.md:699-743`
- `foundations/invariants.md:1048-1056` of the plan is now `foundations/invariants.md:1048-1057`
- `foundations/invariants.md:1378-1386` of the plan is now `foundations/invariants.md:1378-1387`

## Rows of the plan's *Foundation entries* your section names

The foundation step has written rows 1, 3 to 11 and 13 (commit be8dff7a); the new decision is D-491.

- row 14 (none): | D-401 — no sentence: the shape of Choice „one stored form” takes an old condition as it stands, so the reader translates none | none written | *Settlements to record*, row 12 | Slice 7 shows it by a test; the request says it (To do 8) |

## Passages of the task your *Read* names, word for word

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 54-54:

8. Przycisk „Wciągnij programy z poprzedniego zapisu” (D-401) wciąga po zmianie także programy zapisane przed nią: czytnik bierze każdy dawny warunek reguły i grupy jako warunek z jednego warunku, a D-401 dostaje zdanie o tym tłumaczeniu, obok tłumaczenia przemianowanych czynności. Gdy kształt warunku wybrany przez cykl przyjmuje dawny warunek bez tłumaczenia, zdanie D-401 jest zbędne; cykl stwierdza to przy kodzie i mówi o tym w opisie prośby o scalenie (pytanie 9).

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 113-117:

- Pytanie 9: czy przycisk „Wciągnij programy z poprzedniego zapisu” (D-401) wciąga po zmianie programy zapisane przed nią?
  - Answer: tak — czytnik bierze każdy dawny warunek reguły i grupy jako warunek z jednego warunku, tak jak dziś tłumaczy przemianowane czynności. Koszt: zdanie D-401 o tym tłumaczeniu i test czytnika. Słaby punkt, który pytanie podało: zależnie od kształtu warunku, który wybierze cykl, dawny warunek może przejść bez żadnego tłumaczenia — wtedy zdanie D-401 jest zbędne, co cykl stwierdzi przy kodzie.
  - Not chosen:
    - nie — „Koszt: nic w kodzie; programów sprzed zmiany nie wciągnie nikt, także ty. Cofnięcie później: zero.”
  - Source: doradca dnia w imieniu Mariusza, 2026-12-10, jak przy pytaniu 1 — tego pytania (T6 Q9) nie ma wśród wyjątków, więc przyjęta droga polecana a.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 156-156:

- Zmiana kształtu programu zmienia kształt zapisu gry: zapis innej wersji gra odrzuca w całości i zaczyna od nowa (D-206), a migracji zapisu projekt nie robi (definicja, „Out of scope”: „Migracje zapisu gry: po wdrożeniu zmiany kształtu zapisu gra dalej zaczyna się od nowa.”).

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 162-162:

- Zapis gry przyjmuje program tylko wtedy, gdy jest dokładnie tym, co sprawdzenie programu z niego odbuduje (`checkProgram`, potem `matches`, `src/browser/sim/saved-game.ts:306-315`); błąd inny niż `ProgramCheckError` sprawdzenie rzuca dalej (`saved-game.ts:312-313`, `src/browser/sim/previous-programs.ts:215-217`).

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 228-228:

| 12 | Czytnik programów poprzedniego zapisu bierze każdy dawny warunek reguły i grupy jako warunek z jednego warunku, o ile kształt warunku tego wymaga. | sentence of D-401 | pytanie 9 (*Not chosen* trzyma brak wciągania) — wybór człowieka | czy programy sprzed zmiany wciągają się, czy są pomijane jako nieczytelne |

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
