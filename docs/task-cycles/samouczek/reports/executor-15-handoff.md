# Handoff: executor of slice 15, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the executor of slice 15 of the plan: you make that slice and nothing else, and commit it on the branch by path.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`; the slice's base is `79de8d874d6a25869a87c2646b8fa8db0f2c69da` (the head now).
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant in its table is "a slice, or the retry of a slice". Read a file it names only when its step comes. You have no skill tool: a skill is read as a file.
- Frozen task: `.runs/task-cycles/samouczek/task.md` — the passages your slice needs are copied below; read more of it only where you need it, and name the reach.
- Plan: `.runs/task-cycles/samouczek/plan.md` — your section is copied below. Spec: none.
- Report: `.runs/task-cycles/samouczek/reports/executor-15-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-15/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read.
- Run only the focused checks your section names and others you need as focused test files. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle. The worktree has its `node_modules` and its `.the-way`.

## Your section of the plan, word for word

### Slice 15 — „Pokaż podpowiedzi od nowa” in the menu „Konto” brings the hints back

- **Goal:** `src/browser/view/menu-bar.tsx` draws „Pokaż podpowiedzi od nowa” and its sentence as Slice 13b's tests of `tests/view/menu-hints.test.mjs` and `tests/view/menu-bar.test.mjs` ask, calling the new `onRestoreHints` of `createMenuBar`'s options, the bar knowing nothing of the game (`AccountMenu` stands at 165 lines of 200: the item and its sentence go into a component of their own); `src/browser/view/page-places.ts` takes `onRestoreHints` among its options and gives it to the bar; `src/browser/view/app.ts` gives it the game's act; `src/browser/view/game-view.ts` gives the page `restoreHints()`, which runs `restoreHints` of Slice 4 through the store's `act`, a moment of saving. Walk it in both layouts: the item and the sentence, the menu open after the click, a hint whose moment holds standing at once, hint 1 back at the next card of a map, and hint 7 in the window of a rule after the click. The agent of the foundation entries named the comment of `src/browser/view/game-view.ts` around lines 176 to 178, which lists what is a moment of saving: it gains the hint that comes to count as shown (D-207). `guidelines/coding-browser-module.md` around lines 294 to 302 still gives the boundary of the menu bar without the new call (`createMenuBar({ client, onLogout, props })`): it gains `onRestoreHints` with its item. The sentence of `guidelines/coding-browser-module.md` that lists the shared controls of `src/browser/view/controls/` lacks `ReactHints`, which Slice 6 made: add it there.
- **Change:** `src/browser/view/menu-bar.tsx` · `src/browser/view/page-places.ts` · `src/browser/view/app.ts` · `src/browser/view/game-view.ts` · `guidelines/coding-browser-module.md`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/samouczek/task.md:36-39` To do · `.runs/task-cycles/samouczek/task.md:42-42` To do · Foundation entries, rows 1, 6 and 7 · `foundations/decisions.md:4707-4747` D-285 · `foundations/invariants.md:1428-1436` function-and-file-size · `foundations/part_map.md:3-32` browser-view
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/menu-hints.test.mjs` · `npm test -- tests/view/menu-bar.test.mjs` · `npm test -- tests/view/account-screen.test.mjs` · `npm test -- tests/view/owner-panel.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 4 · Slice 12 · Slice 13b · Slice 14

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Podpowiedź mówi, co widać na ekranie i jak działa tam gra — co grzeje, co zużywa ognisko, który przycisk co robi — a nie mówi, co postać ma robić ani jaką regułę napisać.
- row 6 — Osiem podpowiedzi samouczka stoi w miejscach, w chwilach i z treścią z tabeli odpowiedzi na pytanie 1, a podpowiedź 5 — z treścią z odpowiedzi na pytanie 11.
- row 7 — Zmiana, która czyni zdanie podpowiedzi nieprawdą albo niecałą prawdą o grze, poprawia to zdanie w tej samej zmianie.

## What the section's *Read* names

Guideline files, each whole, and other files and ranges (where an earlier slice changed a file, find the range again by what stands in it):

- `guidelines/styleguide-browser-view.md`
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `src/browser/AGENTS.md`
- `.claude/skills/loop2-play/SKILL.md`

Foundation entries, each whole, by identifier, with their ranges in the worktree as it stands now:

- `foundations/decisions.md:4732-4786` D-285
- `foundations/invariants.md:1428-1437` function-and-file-size
- `foundations/part_map.md:3-33` browser-view
- `foundations/decisions.md:13974-14055` D-482
- `foundations/decisions.md:59-230` D-04
- `foundations/decisions.md:3981-4068` D-207
- `foundations/decisions.md:4558-4653` D-280

#### Plan, section *Foundation entries*, the rows the *Read* names

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. (new) How does the game teach a new player? — with its *Relations* and *Verification*, its *Scope* `browser-view · simulation` (Choice C1), and the sentences of Settlements rows 1, 2, 7, 8, 9 and 11 | decision | projected entry of the definition carried in *Decisions in play*; To do 9; Settlements rows 1, 2, 7, 8, 9, 11 | Slices 1, 2, 4, 5–15 |
| 6. D-280 — the menu „Konto” holds „Pokaż podpowiedzi od nowa”, after „Wyślij ponownie” and right above „Wyloguj”, which stays last, for every account; it brings back every hint | decision (change) | Settlements row 3; To do 4 | Slices 1, 13b, 15 |
| 7. D-285 — after a click on „Pokaż podpowiedzi od nowa” the menu stays open and „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” stands under the item in `text-secondary` until the player closes the menu; the item is always active | decision (change) | Settlements row 10; To do 4 | Slices 1, 13b, 15 |

The foundation entries are written (commits f698edb4, 8cec8673): row 1 is D-482, with D-04 and D-207 changed beside it; rows 2 to 8 are the changes of the entries they name, D-42 beside D-40.

#### Task, To do (`.runs/task-cycles/samouczek/task.md:36-39`)

4. Menu „Konto” ma pozycję „Pokaż podpowiedzi od nowa”, która przywraca wszystkie podpowiedzi, także te, które gra już pokazała albo które gracz zamknął (pytanie 5; zmienia D-280). Pozycja jest zwykłym wspólnym przyciskiem, jak „Wyloguj” (styleguide, reguła paska menu i menu „Konto”), u każdego konta, i stoi po „Wyślij ponownie”, tuż nad „Wyloguj”, które zostaje ostatnie; odnośnik „Panel właściciela” zostaje po adresie (D-280). Menu rysuje osobny korzeń (`createMenuBar` w `src/browser/view/menu-bar.tsx`), więc przywrócenie dochodzi do niego od strony gry jako nowe wywołanie.
   - Po kliknięciu menu zostaje otwarte, a pod pozycją staje zdanie „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” w roli `text-secondary`, aż gracz menu zamknie; pozycja jest zawsze aktywna (pytanie 10; D-285 dostaje to zdanie).
   - Przywrócona podpowiedź wraca przy następnej swojej chwili, czytanej bez słowa „pierwszy” w kolumnie początku: 1 przy następnym otwarciu karty mapy, aż do następnego „Wejdź”; 2 w następnym przejściu; 4 przy następnym pasku odkrycia; 3, 5, 6 i 8 przy swoim stanie (kopia bez reguły, dwie reguły, marznięcie, zmiana kopii); podpowiedź, której chwila trwa w chwili przywrócenia, staje od razu (pytanie 8). Gdy na otwartych mapach nie zostało nic do odkrycia, podpowiedź 4 nie wraca — słaby punkt przyjęty z tą drogą.
   - Pasek odkrycia, który nazywa ognisko, gra pokazuje raz na grę (D-121), więc podpowiedź 7 po przywróceniu staje też w drugim miejscu: w oknie reguły, od chwili, gdy gracz wybierze w nim czynność wytwarzania, zapalania albo zasilania ogniska — jakkolwiek nazywa się jej cel — aż okno zamknie; tam panel reguły podaje ceny, do których podpowiedź odsyła (D-363). Okno reguły stoi przy programie kopii w przejściu i przy programie na ekranie Programy (D-288, `program-panel.tsx` na obu ekranach), a odpowiedź nie zawęża miejsca, więc drugie miejsce działa na obu. Przed przywróceniem drugie miejsce nie działa. Po przywróceniu podpowiedź 7 staje tam, gdzie jej chwila przyjdzie pierwsza — przy pasku odkrycia ogniska albo w oknie reguły — i pokazana w jednym miejscu liczy się jako pokazana (punkt 3), więc w drugim już nie staje.

#### Task, To do (`.runs/task-cycles/samouczek/task.md:42-42`)

7. Podpowiedzi, powód z punktu 5 i objaśnienie zdrowia stoją w obu układach (D-396): w układzie telefonu przy obszarze strony 360 px nie przewijają niczego w bok, ramka podpowiedzi mieści się w szerokości ekranu, także w oknie reguły, które w tym układzie zajmuje szerokość ekranu (D-288), i żaden ich tekst nie wychodzi poza ramkę, a każda ich kontrolka, „✕” podpowiedzi i komórka zdrowia też, ma cel dotyku co najmniej 48 × 48 px.

## Notes of the orchestrator

- The tracker of slice 8 is `createHintTracker` of `src/browser/view/hint-tracker.ts`, the `hints` member of the state store; read it for how it takes a result that brings the hints back. `restoreHints` is in `src/browser/sim/hints.ts` (slice 4).
- Where your reading tool caps a page, read the following pages until each file your section names whole is read whole.
- The walk runs the game on this computer and in a real browser as `.claude/skills/loop2-play/SKILL.md` gives; take the screenshots `.the-way/task-cycle/change/ui_check.md` asks for; end the local start and remove the browser's files when done.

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
