# Handoff: executor of slice 13b, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the executor of slice 13b of the plan: you make that slice and nothing else, and commit it on the branch by path.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`; the slice's base is `b64d83732994b9f937aaf72d3c2007da0d8ed32b` (the head now).
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant in its table is "a slice, or the retry of a slice". Read a file it names only when its step comes. You have no skill tool: a skill is read as a file.
- Frozen task: `.runs/task-cycles/samouczek/task.md` — the passages your slice needs are copied below; read more of it only where you need it, and name the reach.
- Plan: `.runs/task-cycles/samouczek/plan.md` — your section is copied below. Spec: none.
- Report: `.runs/task-cycles/samouczek/reports/executor-13b-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-13b/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read.
- Run only the focused checks your section names and others you need as focused test files. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle. The worktree has its `node_modules` and its `.the-way`.

## Your section of the plan, word for word

### Slice 13b — Tests of „Pokaż podpowiedzi od nowa”

- **Goal:** Tests, failing until Slice 15, hold, in `tests/view/menu-hints.test.mjs` (new), built as `tests/view/menu-bar.test.mjs` builds the bar: „Pokaż podpowiedzi od nowa” a shared plain button at every account, after „Wyślij ponownie” where it stands and right above „Wyloguj”, which stays last, enabled always, also while „Wyloguj” waits; its click calling the bar's new callback `onRestoreHints` (an option of `createMenuBar` beside `onLogout`) once, the menu staying open and „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” standing under the item in `text-secondary`, as the bar's sentences of an outcome stand, until the menu closes, gone when it opens again; and, in `tests/view/menu-bar.test.mjs`, the case „the controls of the open menu stand after „Konto” in the order Tab walks them” holding „Pokaż podpowiedzi od nowa” between „Wyślij ponownie” and „Wyloguj”, its name saying so (row 6, a reason from the requirement). Each case names its fault; `decision:` lines quote the entries of rows 6 and 7 as the foundation step wrote them. The names of cases around the lines 256 and 398 of `tests/view/menu-bar.test.mjs` give the content or the order of the open menu without the new button (D-280): bring them along.
- **Change:** `tests/view/menu-bar.test.mjs` · `tests/view/menu-hints.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task.md:36-37` To do · Foundation entries, rows 6 and 7 · `foundations/part_map.md:3-32` browser-view · `tests/view/menu-bar.test.mjs:1-110` · `tests/view/menu-bar.test.mjs:396-414`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/menu-hints.test.mjs` and `npm test -- tests/view/menu-bar.test.mjs`, failing on the new cases until Slice 15 · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1

Rows of the task's *Settlements to record* that the section above names:
- row 6 — Osiem podpowiedzi samouczka stoi w miejscach, w chwilach i z treścią z tabeli odpowiedzi na pytanie 1, a podpowiedź 5 — z treścią z odpowiedzi na pytanie 11.
- row 7 — Zmiana, która czyni zdanie podpowiedzi nieprawdą albo niecałą prawdą o grze, poprawia to zdanie w tej samej zmianie.

## What the section's *Read* names

Guideline files, each whole, and other files and ranges (where an earlier slice changed a file, find the range again by what stands in it):

- `guidelines/styleguide-browser-view.md`
- `guidelines/coding.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`
- `tests/view/menu-bar.test.mjs:1-110`
- `tests/view/menu-bar.test.mjs:396-414`

Foundation entries, each whole, by identifier, with their ranges in the worktree as it stands now:

- `foundations/part_map.md:3-33` browser-view
- `foundations/decisions.md:4558-4653` D-280
- `foundations/decisions.md:4732-4786` D-285

#### Plan, section *Foundation entries*, the rows the *Read* names

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 6. D-280 — the menu „Konto” holds „Pokaż podpowiedzi od nowa”, after „Wyślij ponownie” and right above „Wyloguj”, which stays last, for every account; it brings back every hint | decision (change) | Settlements row 3; To do 4 | Slices 1, 13b, 15 |
| 7. D-285 — after a click on „Pokaż podpowiedzi od nowa” the menu stays open and „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” stands under the item in `text-secondary` until the player closes the menu; the item is always active | decision (change) | Settlements row 10; To do 4 | Slices 1, 13b, 15 |

The foundation entries are written (commits f698edb4, 8cec8673): row 1 is D-482, with D-04 and D-207 changed beside it; rows 2 to 8 are the changes of the entries they name, D-42 beside D-40.

#### Task, To do (`.runs/task-cycles/samouczek/task.md:36-37`)

4. Menu „Konto” ma pozycję „Pokaż podpowiedzi od nowa”, która przywraca wszystkie podpowiedzi, także te, które gra już pokazała albo które gracz zamknął (pytanie 5; zmienia D-280). Pozycja jest zwykłym wspólnym przyciskiem, jak „Wyloguj” (styleguide, reguła paska menu i menu „Konto”), u każdego konta, i stoi po „Wyślij ponownie”, tuż nad „Wyloguj”, które zostaje ostatnie; odnośnik „Panel właściciela” zostaje po adresie (D-280). Menu rysuje osobny korzeń (`createMenuBar` w `src/browser/view/menu-bar.tsx`), więc przywrócenie dochodzi do niego od strony gry jako nowe wywołanie.
   - Po kliknięciu menu zostaje otwarte, a pod pozycją staje zdanie „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” w roli `text-secondary`, aż gracz menu zamknie; pozycja jest zawsze aktywna (pytanie 10; D-285 dostaje to zdanie).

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
