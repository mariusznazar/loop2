# Handoff — executor of Slice 5

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your stage: make Slice 5 of the plan, commit it on the task branch and return before review.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso. Your slice's base is `git rev-parse HEAD` as you find it.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md` (read the passages copied below; more only where the slice needs it). Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. No spec.
- Report: `docs/task-cycles/tusze-i-mieso/reports/executor-5-report.md`. The report file is the input of the cycle's scripts; writing it is wanted.
- Your directory for working copies: `.runs/executor-5/`. `cycle.md`, other handoffs and reports of the record directory are not yours to read unless named here. `.runs/proof/`, `.runs/orchestrator/` are not yours.
- Entries of the foundation are written already (commit 14227a1ff); find an entry by its number.
- Commit by path, never `git add -A`; commit messages in English in the style of the repository's log. Do not push.
- Where a test of your slice now holds a sentence that the *Verification* of an entry gives as unchecked, give the test its `decision:` line and take that part out of the field, by `.the-way/elements/decisions/template.md`; commit it with your slice and name the file in your report.

The change alters what a user sees: your walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives, with `.claude/skills/loop2-play/SKILL.md`.

## How checks run on this machine (binding)

Before any test run or build check that at least 5 GB of memory is free. Tests in 2 processes. Wait for a result with a loop, never a fixed long sleep. `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`. A trial break of code runs only with the test meant to catch it. No full gate. One headless browser at a time, only with at least 6 GB free, and closed at the end.

## Your section of the plan, word for word

### Slice 5 — the screens count places

- **Goal:** The counters of the backpack and the bar of the chest show places, with `places.ts` of Slice 4, which gives what a set of counts takes together: the chest on Siedziba, its lines, and the room of the chest in the report after an absence. The backpack's counters already read `backpackCount`, which returns places. The warning on the screen of the trip says „mapa wpuszcza najwyżej {n} miejsc” in place of „sztuk”, in the right Polish form for each number; the tests that hold the old words are changed by a replacement script of the executor in its own working directory, run once over `tests/view/`, and not by hand; the same words in `tests/sim/` stand in titles or comments and are changed only if they speak of this sentence. The executor walks the warning, the counter of the backpack and the bar of the chest in the running game, which shows all three; how they look with a carcass is left to Slice 18, since none can be had before Slice 12: the third sentence of To do, 1.
- **Change:** `src/browser/view/trip-lines.ts` · `src/browser/kitchen-sink/run-control-samples.tsx` · `src/browser/view/chest-lines.ts` · `src/browser/view/headquarters.tsx` · `src/browser/view/away-report.ts` · `tests/view/*.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `src/browser/sim/trip.ts` · `tests/view/chest-lines.test.mjs` · `docs/task-cycles/tusze-i-mieso/task.md:27-30` To do, 1 · `foundations/decisions.md:11186-11199` D-184 · `foundations/decisions.md:11241-11259` D-187 · `foundations/decisions.md:11261-11276` D-188 · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check
- **Model:** same — the orchestrator runs on Sonnet, so the cheaper class is Haiku, not trusted with a slice that reads this much of the code and the guidelines
- **Risk:** none
- **Checks:** written first, failing: a case of the bar of the chest with a thing of 5 places in `tests/view/chest-lines.test.mjs`, laid through the data of the test; before each build or test at least 5 GB of memory free; `npm test -- tests/view/chest-lines.test.mjs`; `npm test -- tests/view/headquarters-screen.test.mjs`; `npm test -- tests/view/away-report.test.mjs`; `npm test -- tests/view/entry-warnings.test.mjs`; `npm test -- tests/view/order-maker-warning.test.mjs`; `npm test -- tests/view/run-header.test.mjs`; `npm test -- tests/view/run-header-phone.test.mjs`; `npm test -- tests/view/send-card.test.mjs`; `npm test -- tests/view/end-window.test.mjs`; `npm test -- tests/view/trip.test.mjs`; `git ls-files -z -- src tests | xargs -0 rg -U -n 'wpuszcza\s+najwyżej[^\n]*sztuk'` finds nothing; `python -B .the-way/elements/common/foundation_check.py`; one headless browser with at least 6 GB of memory free
- **Depends on:** Slices 3 and 4 · Foundation entries, rows 22-25

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 22 — 22. D-184 — D-184 — D-184
- Foundation entries, row 23 — 23. D-187 — D-187 — D-187
- Foundation entries, row 24 — 24. D-188 — D-188 — D-188
- Foundation entries, row 25 — 25. D-311 — D-311 — D-311

## Rows of the plan's *Foundation entries* that your section names

| 22. D-184 | decision | Decisions in play: places instead of pieces | Slice 5 | entry: D-184
| 23. D-187 | decision | Decisions in play: places instead of pieces | Slices 4, 5 | entry: D-187
| 24. D-188 | decision | Decisions in play: places instead of pieces | Slice 5 | entry: D-188
| 25. D-311 | decision | Decisions in play: places instead of pieces | Slices 4, 5 | entry: D-311

## Passages of the task that your *Read* names

### task.md:27-30 To do, 1

1. **Miejsca.** Plecak i skrzynka liczą zajęte miejsca, a nie sztuki. Tusza zajmuje 5 miejsc, każda inna rzecz 1.
   - Tak samo liczą się: wolne miejsca przy zbieraniu, łupie, wytwarzaniu i gotowaniu, listy „Zabierz” i „Wynieś”, limity wejścia i wyjścia mapy, komplet przy „Czekaj na komplet” oraz warunek „Wolne miejsca w plecaku”.
   - Tusza mieści się cała albo wcale. Gdy tusza z listy się nie mieści, następne pozycje listy dalej zajmują to, co zostało.
   - Liczniki plecaka i skrzynki oraz pasek zapełnienia skrzynki pokazują zajęte miejsca. Szczegóły tuszy mówią „zajmuje 5 miejsc”. „Zapas” i „Zapas w skrzynce” dalej liczą sztuki. Ostrzeżenie o limicie wejścia brzmi „mapa wpuszcza najwyżej {n} miejsc”.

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
