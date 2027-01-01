# Handoff — slice 30 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 30.
- Worktree (work from its root and commit there, on its branch): .runs/slice-30
- Base of the slice: be85a2b1b8c3d232784d84478a6071b90b6a2458
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-30-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-30/.runs/executor-30/
- Do not read cycle.md or the other files of the record directory that this handoff does not name.
- New decision numbers D-1470 to D-1489 belong to this task. A new saved-game version is the next number of this branch (the plan's *Choices*).

## Limits of this computer

- Run focused test files only. Never run the whole `npm test`, nor the whole `tests/sim` or `tests/view`, and no full gate; whole runs are ordered in CI by the orchestrator.
- `node_modules` of this worktree is a junction to the task worktree's. Do not run `npm ci`, and never delete it, recursively or otherwise; the orchestrator removes the link.
- Before tests or a build check that at least 5 GB of memory is free; run tests in at most 2 processes (`LOOP2_INVARIANT_PROCESSES=2`). Several slices run beside yours.
- `tests/quality` and any larger pack of tests go in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`; wait for a result by a loop on the condition, not by a fixed sleep.
- Break code on purpose only with the test that is to catch it. No browser unless your slice's walk asks for one (this plan leaves the walks to Slice 25).
- Do not push and do not merge.

## Your section of the plan

### Slice 30 — the page of a journey takes the character of the switch of Mapy
- **Goal:** the page of a journey (`#/mapy/podroz`) ticks the character picked in the switch of characters of the screen Mapy, as the page of a map does; where that character cannot be sent, the card behaves exactly as the card of a map does — no new rule. Settled on question Q6 by the day's advisor, not confirmed by Mariusz; task.md:36-43. Find how the page of a map learns the character of the switch (`useCardPick`, `maps-screen.tsx`, `maps-entry.ts`) and give the page of a journey the same, sharing the state rather than copying it. A test that fails first: pick the second character in the switch, open the page of a journey, the second character is ticked.
- **Change:** `src/browser/view/journey-page.tsx` · `src/browser/view/journey-page-entry.ts` · `src/browser/view/maps-entry.ts` · `src/browser/view/maps-screen.tsx` · `src/browser/view/card-pick.ts` · `src/browser/view/game-view.ts` · `tests/view/journey-page.test.mjs`
- **Checks:** `npm test -- tests/view/journey-page.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` · `npm test -- tests/view/send-card.test.mjs` · `npm test -- tests/view/maps-who.test.mjs`
- **Risk:** trust boundary no.

## Passages of the task that your section names

task.md lines 36-43:

3. **Strona podróży** pod adresem `#/mapy/podroz`, z „← Mapy”: obrazek trzech krain z tytułem „Podróż” i zdaniem „Świat bez końca, za każdym razem nowy”, pod nim sekcja „Krainy” i karta „Wyślij w podróż”. Przed otwarciem podróży adres prowadzi do Siedziby, jak adres zamkniętej mapy.
   - „Krainy” mają trzy linie, z temperaturą z danych krain: „Las — 0 do −9 °C, patyki i jedzenie”, „Pustkowie — −13 do −22 °C, prawie nic”, „Martwa strefa — 37 °C, magia nie działa”.
   - Karta ma kafelki postaci, listę „Program” z tym samym programem na mapę, który postać ma na karcie wysyłania na mapę, „Wejdzie: …”, „Wyrusz jako {imię} →”, a przy „Czekaj na komplet” i brakach nieczynny przycisk z „Brakuje do kompletu: …” w miejscu „Wejdzie: …”.
   - Nie ma w niej oceny programu, pętli, linii o wprawie, żadnego z ostrzeżeń karty mapy ani listy reguł, których postać nie wykona. Przy „Restart” na ekranie podróży ostrzeżeń też nie ma.
   - Gdy żadnej postaci nie da się wybrać, przycisk na karcie i w pasku telefonu to nieczynne „Wyrusz →”, a reszta zachowuje się jak na karcie mapy.
   - Postać w podróży, w przejściu mapy albo w pętli ma kafelek przygaszony. W podróży jego linia brzmi „Podróż: {kraina}”, a po końcu „Podróż: {kraina} · postać zginęła” albo „ · postać wróciła”, tak samo na karcie wysyłania na mapę.
   - Gdy podróż trwa albo czeka na zakończenie, „Wyrusz jako {imię} →” jest nieczynny, a pod nim stoi „Podróż jest niezakończona. Wróć do niej i ją zakończ, żeby wysłać postać.”, w tym drugie zdanie jako odnośnik do niej. Przejście mapy innej postaci wyruszenia nie blokuje, a podróż nie blokuje wysłania innej postaci na mapę.
   - Na telefonie karta stoi pierwsza, a na dole pasek z postacią, programem i „Wyrusz →”.

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

none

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
