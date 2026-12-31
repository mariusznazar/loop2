# Handoff — executor of Slice 3

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your stage: make Slice 3 of the plan, commit it on the task branch and return before review.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso. Your slice's base is `git rev-parse HEAD` as you find it.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md` (read the passages copied below; more only where the slice needs it). Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. No spec.
- Report: `docs/task-cycles/tusze-i-mieso/reports/executor-3-report.md`. The report file is the input of the cycle's scripts; writing it is wanted.
- Your directory for working copies: `.runs/executor-3/`. `cycle.md`, other handoffs and reports of the record directory are not yours to read unless named here. `.runs/proof/`, `.runs/orchestrator/` are not yours.
- Entries of the foundation are written already (commit 14227a1ff); find an entry by its number.
- Commit by path, never `git add -A`; commit messages in English in the style of the repository's log. Do not push.
- Where a test of your slice now holds a sentence that the *Verification* of an entry gives as unchecked, give the test its `decision:` line and take that part out of the field, by `.the-way/elements/decisions/template.md`; commit it with your slice and name the file in your report.

The change alters what a user sees: your walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives, with `.claude/skills/loop2-play/SKILL.md`.

## How checks run on this machine (binding)

Before any test run or build check that at least 5 GB of memory is free. Tests in 2 processes. Wait for a result with a loop, never a fixed long sleep. `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`. A trial break of code runs only with the test meant to catch it. No full gate. One headless browser at a time, only with at least 6 GB free, and closed at the end.

## Your section of the plan, word for word

### Slice 3 — the view reads from the price what an action takes from the backpack

- **Goal:** The fourth doubled rule of To do, 6 goes, and what the player sees does not change. The lists `TAKE_FROM_BACKPACK` in `rule-picks.ts` and `USES_BACKPACK` in `scene-gathering.ts` are no longer written by hand: both are computed from the price of each action, read with no skills bought, and from the field `addsToBackpack` of its data. An action takes its target from the backpack where its price names that target, it is no action of a fight and does not give the thing back or take it apart; the scene keeps the backpack for an action that takes from it or adds to it. A test holds that the computed sets equal the two lists as they stand on the base. The executor walks one pick of a rule and one scene of making in the running game, since the product shows both.
- **Change:** `src/browser/view/rule-picks.ts` · `src/browser/view/scene-gathering.ts` · `tests/view/rule-picks.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `src/browser/sim/action-price.ts` · `docs/task-cycles/tusze-i-mieso/task.md:51-53` To do, 6 · `foundations/decisions.md:12514-12566` D-289 · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game · `.claude/skills/loop2-play/SKILL.md:756-772` End the check
- **Model:** same — the orchestrator runs on Sonnet, so the cheaper class is Haiku, not trusted with a slice that reads this much of the code and the guidelines
- **Risk:** none
- **Checks:** written first: the case that compares the computed sets with the lists of the base, copied into the test as expected values, seen failing on one name taken out; before each build or test at least 5 GB of memory free; `npm test -- tests/view/rule-picks.test.mjs`; `npm test -- tests/view/scene-picture.test.mjs`; `npm test -- tests/view/cooking-scene.test.mjs`; `npm test -- tests/view/program-editor.test.mjs`; one headless browser with at least 6 GB of memory free
- **Depends on:** Slice 1

## Rows of the plan's *Foundation entries* that your section names

none

## Passages of the task that your *Read* names

### task.md:51-53 To do, 6

6. **Pierwszy kawałek, bez zmiany gry.** Zanim dojdzie oprawianie, znikają cztery zasady zapisane podwójnie. Dwie pierwsze to lista rzeczy, które czynność w obozie zabiera (`waited-things.ts` powtarza cenę z `actionPrice` w `program.ts`), i pytanie, czy wynik zmieści się w skrzynce (osobno w wytwarzaniu i w gotowaniu). Dwie następne odłożył do tego zadania przegląd po mapie kucharza (the author's note ramy_mechanik_loop2, „Znane powtórzenia”); po naprawie ich wiersze stamtąd znikają:
   - Ręczna lista rzeczy, których nie wolno wnieść na mapę z karmieniem (`keepsOut` w `src/browser/sim/data/map-rows-cook.ts`), i taka sama lista na dwóch mapach, które wymagają potrawy („Las — młodnik” w `map-rows-orders.ts`, „Zbocze — hala” w `map-rows-ore.ts`). Listę wylicza kod z danych rzeczy albo sprawdzenie w `src/browser/sim/data/map-checks.ts` pilnuje każdej takiej mapy. Samo „jest jedzeniem” nie wystarczy, bo zakaz obejmuje też tusze i surowe mięso (punkt 2). Zmienia to D-1092 i D-1290, które dziś każą dopisywać jedzenie ręcznie.
   - Dwie ręczne listy czynności, które biorą rzecz z plecaka: `TAKE_FROM_BACKPACK` w `src/browser/view/rule-picks.ts` i `USES_BACKPACK` w `src/browser/view/scene-gathering.ts`. Widok czyta to z ceny czynności (`src/browser/sim/action-price.ts`) albo z tabeli, w której brak wpisu jest błędem typów. Bez tego „Opraw” trzeba by dopisać w obu, a pominięcia nic nie zgłosi.

## Copied word for word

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
