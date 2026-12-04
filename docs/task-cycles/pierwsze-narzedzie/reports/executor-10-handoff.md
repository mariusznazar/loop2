# Handoff: executor of slice 10, task pierwsze-narzedzie

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human, and never label an answer as the human's approval. Your stage is the executor of one slice: make this slice alone, commit it by path, and return before any review.

- Worktree: `the task's worktree` — work from its root. Branch `task/pierwsze-narzedzie`.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant: "a slice, or the retry of a slice".
- Slice 10. Base of the slice: `946cbfe0985b62d038b777c7ebb83ef937dc95a6`. Head you start from: `946cbfe0985b62d038b777c7ebb83ef937dc95a6`.
- Frozen task: `docs/task-cycles/pierwsze-narzedzie/task.md` (sha256 8e29635210a1200e). Plan: `docs/task-cycles/pierwsze-narzedzie/plan.md`. Spec: none. Read of both only what stands below or what *Read* names.
- Trust boundary of the task: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`. The plan marks no risk on this slice.
- Operation that cannot be undone: none.
- Report: `docs/task-cycles/pierwsze-narzedzie/reports/executor-10-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-10/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.
- This computer is low on memory. Run the focused checks of the slice, one command at a time; never the whole suite (`npm test` with no file), and no test in the background beside another.
- The dependencies of the worktree are installed.

## Notes of the orchestrator

- **Read before you edit.** Read every file and range under *Read* before the first change of a file; the earlier slices that skipped it were sent back.
- The entries your goal makes true (D-467 and D-340) stand as the foundation step wrote them; you write no foundation entry. D-467 gives the words of a hatchet: „{Przedmiot} — {n}/{limit} użyć, {m} min szybciej”, and in the line of the gear of a map run „{rzecz} pod ręką ({Przedmiot} — {n}/{limit} użyć)”.
- Slices 1 to 9 are made. The toporek's row stands in `src/browser/sim/data/items.ts` under the identifier `stoneHatchet` (its icon is `hatchet`); no code outside the data names it. The numbers of its piece are `shortening` and `uses`. Slice 8 returns the event of a break, `{ kind: "pieceBroke", minute, item }` in `src/browser/sim/run.ts`, after `activityFinished` of its gathering. Slice 9 made the program editor show the shortened time.
- At the head you start from, `python -B .the-way/elements/common/foundation_check.py` exits 0 with 0 errors; keep it so.
- **The walk of the running product** covers, beside your own requirements, what the earlier slices left; *Places a slice left* in your section lists them from slices 3, 7 and 8. Slice 9 made no walk either; walk its cases too, during a map run: (1) with a toporek of 4 minutes in a pocket the row of the rule „Zbierz — Patyk” reads „6 min”; (2) the panel of that rule, with „Zbierz — Patyk” chosen, reads „6 min”; (3) „Zbierz — Jagoda” reads „10 min” in its row and panel, and so does the bare cell „Zbierz” of the pick of actions; (4) with no toporek, „Zbierz — Patyk” reads „10 min”.
- A state for the walk is composed as `.claude/skills/loop2-play/SKILL.md` gives; a composed saved game state of version 17 may hold a piece of the toporek in a pocket or the chest; „Wytwórz” is revealed by a gathered moss; the first gathered stone reveals the toporek.
- This computer is low on memory: one focused check at a time, and stop the local start (`npm run local:stop`) and close the browser when the walk ends.

## Your section of the plan, word for word (from `plan.md`)

### Slice 10 — the words of a toporek on the screens and the entry of its break

- **Goal:** Makes true D-467 (row 8) and D-340 (row 4), standing as written before Slice 1.
  - **The words of a tool piece** are „{Przedmiot} — {n}/{limit} użyć, {m} min szybciej”, such as „Toporek — 24/30 użyć, 4 min szybciej” (Choices, row 7). {n} is the uses left, {limit} the uses of the piece, and {m} its minutes of shortening.
    - `pieceWords` in `src/browser/view/gear-lines.ts` gives them, so they stand in the cells of the pick of a slot and above the pick of a held slot on the screen Postać, and in the chest list of Siedziba.
  - **On the screen Postać:**
    - the lines under the tiles hold, after „Nogi”, one line for each pocket that holds a piece, in the order of the pockets, in those words;
    - the tile of such a pocket carries them in the name a screen reader reads, and keeps its icon alone (Choices, row 8).
  - **In the line of the gear of a map run:**
    - each piece of a pocket stands on its own as „{rzecz} pod ręką ({Przedmiot} — {n}/{limit} użyć)”, with no minutes, in the order of the pockets;
    - the counted items of the pockets stay grouped as today, such as „Wyposażenie: patyk w ręku, toporek pod ręką (Toporek — 24/30 użyć), 2 × opatrunek pod ręką”.
  - **The chronicle:** the event of the break of Slice 8 gives the entry „{Przedmiot} pękł”, here „Toporek pękł”, with no actor, at its game minute.
  - **Tests:** the tests named in *Change* that quote a sentence of D-467 or D-340 quote it as it stands.
  - **Styleguide:** the rules „The screen Postać”, „The body row of a map run” and the section „Skrzynka” of Siedziba follow the change, by the method of the styleguide.
  - **Walk:** it covers *To do* 9 and 10, and the requirements Slice 3 and Slice 8 leave to it, among them the entry „Toporek pękł” at the game minute its gathering ends (*To do* 6).
  - **Places the foundation step left:** `src/browser/view/gear-lines.ts` (about line 37), `src/browser/view/character-gear.tsx` (about lines 9 and 104) and `src/browser/view/chronicle-entries.ts` (about line 476) state the words of a piece and the entry of a break as before D-467 and D-340 gained the toporek.
  - **Places a slice left:** the comment of `src/browser/view/gear-lines.ts` (about line 41) states the wear of a piece as blows or minutes (`wearLimit`), while slice 2 made it uses too, for a tool.
  - **Places a slice left:** slice 3 left unwalked the pick of the target of „Wytwórz” listing the toporek, which its state held no revealed craft verb for; the walk of this slice covers it.
  - **Places a slice left:** the walk of the pick of the target of „Wytwórz” is reachable with a gathered moss in the composed state, which reveals „Wytwórz”.
  - **Places a slice left:** slice 7 walked the reasons of „Załóż — Toporek” and of „Ucisk” at full pockets on the built simulation alone; the walk of this slice reads them at the rule rows in the browser: „już założone: toporek” and „kieszenie pełne”.
  - **Places a slice left:** slice 8 made no walk of the running product. The walk of this slice covers its requirements too: a gathering of sticks with a toporek in a pocket shorter than without it, the toporek gone from its pocket after it breaks, and the wear going on from one map run to the next.
  - **Places a slice left:** slice 9 made no walk of the running product; the walk of this slice covers the time of „Zbierz — Patyk” and „Zbierz — Jagoda” in the row and the panel during a map run, with a toporek in a pocket and with none.
- **Change:** `src/browser/view/gear-lines.ts` · `src/browser/view/character-gear.tsx` · `src/browser/view/chronicle-entries.ts` · `tests/view/gear-lines.test.mjs` · `tests/view/character-gear-pieces.test.mjs` · `tests/view/chest-pieces.test.mjs` · `tests/view/chronicle-entries.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:1203-1367` The screen Postać · `guidelines/styleguide-browser-view.md:1762-1946` The body row of a map run · `guidelines/styleguide-browser-view.md:2033-2097` The section „Skrzynka” of Siedziba · The chronicle of a map run · `guidelines/styleguide-browser-view.md:2272-2279` Plan of a user-interface change ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:32-32` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:35-36` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:202-203` Settlements to record · `docs/task-cycles/pierwsze-narzedzie/task.md:207-207` Settlements to record · `docs/task-cycles/pierwsze-narzedzie/task.md:211-211` Settlements to record ·
  `foundations/decisions.md:13617-13631` D-467 · `foundations/decisions.md:12210-12288` D-340 · `foundations/decisions.md:12134-12160` D-338 · `foundations/decisions.md:12455-12504` D-348 · `foundations/decisions.md:11408-11575` D-311 · `foundations/decisions.md:13572-13586` D-461 · `foundations/decisions.md:13773-13787` D-475 · `foundations/decisions.md:13760-13772` D-474 ·
  `foundations/invariants.md:236-247` content-identifiers · `foundations/glossary.md:266-270` chronicle · `foundations/part_map.md:3-32` browser-view ·
  `.the-way/product-guidelines/styleguide/SKILL.md` · `src/browser/sim/run.ts:88-125` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — it carries the walks of the running product that slices 3, 7 and 8 left, beside its own
- **Risk:** none
- **Checks:** the failing cases first in `tests/view/gear-lines.test.mjs` and `tests/view/chronicle-entries.test.mjs`, then `npm test -- tests/view/gear-lines.test.mjs` · `npm test -- tests/view/character-gear-pieces.test.mjs` · `npm test -- tests/view/chest-pieces.test.mjs` · `npm test -- tests/view/chronicle-entries.test.mjs` · `npm test -- tests/view/hand-piece-words.test.mjs` · `npm test -- tests/view/wearable-words.test.mjs` · `npm test -- tests/view/world-area.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 9 · D-467 · D-340

Rows of the task's *Settlements to record* that the section above names:
- row 4 — Pęknięcie toporka daje wpis kroniki „Toporek pękł” w minucie gry, w której kończy się zbieranie, które zabrało mu ostatnie użycie.
- row 7 — Bez toporka w kieszeni „Zbierz — Patyk” zbiera jak dziś i nie bierze toporka z plecaka; toporek trafia do kieszeni tylko regułą „Załóż — Toporek” albo na ekranie Postać.
- row 8 — Kafelek kieszeni na ekranie Postać i wiersz wyposażenia na ekranie przejścia mówią przy toporku pod ręką, ile użyć mu zostało, np. „Toporek — 24 z 30 użyć”.

Where your section writes „Choices, row N” (N: 7, 8), it means that row of the plan's *Choices* below, not the row of *Settlements to record* with the same number; the check adds the words of a settlement row by the number alone.

## The plan's *Choices* your section names, word for word

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| 7. The words of a tool piece: „{Przedmiot} — {n}/{limit} użyć, {m} min szybciej”, in the gear line of a map run „{rzecz} pod ręką ({Przedmiot} — {n}/{limit} użyć)” | „…, −{m} min zbierania” — a word of the action written in the view, wrong for a later tool; „{n} z {limit} użyć” — D-467 rejects „z” | a change of the words and their tests |
| 8. On the screen Postać the lines of pockets that hold a piece stand after „Nogi”, in the order of the pockets | the pockets before the clothing | a reorder of lines and tests |

## Read, with the current ranges

Where a range below differs from the one in the section above, the range below holds. A file marked whole is read whole.

- `guidelines/coding.md` — whole
- `guidelines/coding-browser-module.md` — whole
- `guidelines/testing.md` — whole
- `src/browser/AGENTS.md` — whole
- `guidelines/styleguide-browser-view.md:1203-1367` The screen Postać
- `guidelines/styleguide-browser-view.md:1762-1946` The body row of a map run
- `guidelines/styleguide-browser-view.md:2033-2097` The section „Skrzynka” of Siedziba
- The chronicle of a map run
- `guidelines/styleguide-browser-view.md:2272-2279` Plan of a user-interface change
- `foundations/decisions.md:13641-13656` D-467
- `foundations/decisions.md:12219-12299` D-340
- `foundations/decisions.md:12143-12169` D-338
- `foundations/decisions.md:12467-12516` D-348
- `foundations/decisions.md:11417-11583` D-311
- `foundations/decisions.md:13596-13609` D-461
- `foundations/decisions.md:13804-13817` D-475
- `foundations/decisions.md:13791-13802` D-474
- `foundations/invariants.md:236-246` content-identifiers
- `foundations/glossary.md:266-270` chronicle
- `foundations/part_map.md:3-32` browser-view
- `.the-way/product-guidelines/styleguide/SKILL.md` — whole
- `src/browser/sim/run.ts:88-125`
- `.claude/skills/loop2-play/SKILL.md` — whole

## Passages of the task, word for word (from `task.md`)

### `task.md:32-32` To do

6. Każde ukończone „Zbierz — Patyk” z toporkiem w kieszeni, udane albo chybione (D-66), zabiera egzemplarzowi jedno użycie. Wytrzymałość to liczba rodzaju w danych, środek 30 użyć. Gdy zużycie egzemplarza dojdzie do jego wytrzymałości, toporek pęka i znika z kieszeni, a kronika dostaje wpis „Toporek pękł” w minucie gry, w której kończy się to zbieranie. Zużycie trwa z przejścia na przejście (pytanie 2, punkt 5).

### `task.md:35-36` To do

9. Gracz widzi liczby egzemplarza toporka — minuty skrócenia i wytrzymałość — tam, gdzie zadanie 10 stawia liczby egzemplarza: w komórce wyboru miejsca na ekranie Postać, nad wyborem zajętego miejsca i w liście skrzynki Siedziby (dokument zadania 10, *To do* 7). Jego zużycie widzi tam, gdzie zużycie broni: na kafelku kieszeni na ekranie Postać i w wierszu wyposażenia na ekranie przejścia, przy toporku „pod ręką”, na przykład „Toporek — 24 z 30 użyć”, a w tamtych trzech miejscach liczb egzemplarza — tak, jak zadanie 10 pokaże w nich zużycie tłuka; nad wyborem zajętego miejsca zadanie 10 je pokazuje („kafelek i liczby nad wyborem zajętego miejsca pokazują egzemplarz takim, jaki trzyma stan gry, a nie zużycie, które dokłada mu trwające przejście”, dokument zadania 10, *Decisions in play*, D-462). Wiersz wyposażenia na ekranie przejścia podaje przy toporku samo zużycie, bez minut skrócenia: punkt 7 stawia liczby egzemplarza („minuty i wytrzymałość”) w komórkach wyboru miejsca i nad wyborem zajętego miejsca, a wiersz „bez zmiany D-311”, z przykładem „Toporek — 24 z 30 użyć”; obrażenia obok zużycia dokłada temu wierszowi zadanie 10 tylko przy egzemplarzu w ręku (dokument zadania 10, *To do* 7). Dokładne brzmienie wybiera cykl według styleguide'u (pytanie 2, punkt 7). Styleguide `guidelines/styleguide-browser-view.md` idzie za zmianą w regułach „The screen Postać” (kafelek kieszeni) i „The body row of a map run” (przykłady wiersza wyposażenia, dziś „Wyposażenie: patyk w ręku, 2 × opatrunek pod ręką”).
10. Toporek ma wiersz w danych przedmiotów z nazwą „toporek”, trzema formami nazwy przy liczbach, które wybiera cykl, ikoną i tytułem ikony (D-444); ikonę z game-icons.net, którą wybiera cykl, w `assets/icons/` z wpisem w sekcji „Autorzy grafiki” (D-27); i zdarzenie, które odsłania go graczowi — pierwszy zebrany kamień — w danych obok przedmiotu (D-128) (pytanie 2, punkty 1 i 8).

### `task.md:202-203` Settlements to record

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|

### `task.md:207-207` Settlements to record

| 4 | Pęknięcie toporka daje wpis kroniki „Toporek pękł” w minucie gry, w której kończy się zbieranie, które zabrało mu ostatnie użycie. | sentence of D-340 | Pytanie 2, punkt 5 a (Not chosen tam) — wybór Mariusza | w której minucie stoi wpis pęknięcia poza starciem, skoro pęknięcie broni stoi w minucie ciosu |

### `task.md:211-211` Settlements to record

| 8 | Kafelek kieszeni na ekranie Postać i wiersz wyposażenia na ekranie przejścia mówią przy toporku pod ręką, ile użyć mu zostało, np. „Toporek — 24 z 30 użyć”. | sentence of the entry that the cycle of task 9 writes from row 9 of its *Settlements to record* („Kafelek ręki na ekranie Postać i wiersz wyposażenia na ekranie przejścia mówią, ile ciosów zostało broni w ręce głównej […]”) | Pytanie 2, punkt 7 — ustawienie domyślne bez weta, wybór Mariusza („2 bez weta”; „2.7 nie dotyczy”, bo przy kieszeni punkt nie miał wyboru) | czy zużycie toporka widać tylko po wpisie kroniki przy pęknięciu |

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
