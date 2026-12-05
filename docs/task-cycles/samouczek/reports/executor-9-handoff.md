# Handoff: executor of slice 9, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the executor of slice 9 of the plan: you make that slice and nothing else, and commit it on the branch by path.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`; the slice's base is `0a0e347a3958a682967442d6b1fdee4da63edee0` (the head now).
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant in its table is "a slice, or the retry of a slice". Read a file it names only when its step comes. You have no skill tool: a skill is read as a file.
- Frozen task: `.runs/task-cycles/samouczek/task.md` — the passages your slice needs are copied below; read more of it only where you need it, and name the reach.
- Plan: `.runs/task-cycles/samouczek/plan.md` — your section is copied below. Spec: none.
- Report: `.runs/task-cycles/samouczek/reports/executor-9-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-9/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read.
- Run only the focused checks your section names and others you need as focused test files. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle. The worktree has its `node_modules` and its `.the-way`.

## Your section of the plan, word for word

### Slice 9 — Tests of the hints of the screen of a map run: 2, 3 and 6

- **Goal:** `tests/view/hints-run-screen.test.mjs` (new), failing until Slice 10, builds the screen of a map run as `tests/view/run-screen.test.mjs` builds it, with `hints`, a tracker of Slice 8 (`createHintTracker` of `src/browser/view/hint-tracker.ts`), among the controls of the screen (Choice C6), and holds: in the first minute of a manual map run, while the character waits with a copy holding no rule, hint 2's frame right under the header and hint 3's right under „Teraz” (Choice C20: „Hint 3's moment begins in a manual map run that has not ended while the character waits as „Teraz” writes it, „Czeka — żadna reguła nie pasuje” (`WAIT_TEXT` of `src/browser/view/now-lines.ts`, read from the pick of the simulation), and the copy holds no rule; once begun it lasts until the copy gets its first rule — from the player or from the game at the first chill (D-123) — or the run ends, also through minutes in which the character fights and does not wait.”), each with its words from the data and in a place of its own; hint 6's frame right under the four cells of the body row while the character is chilled, and under the explanation of a value while one stands open; no frame of these three after the end of the map run; while the end-of-run window stands, no frame reported as stood; „✕” telling the tracker `closed`; the screen hidden (another screen shown) drawing no frame and telling the tracker nothing that ends a moment, and the frame back on return; a screen built with controls that carry no `hints` drawing no hint (Choice C6). Each case names its fault; `decision:` lines quote the new decision of row 1. One thing of an earlier slice stands here too: `python -B .the-way/elements/common/foundation_check.py` reports `tests/view/hint-frame.test.mjs` around line 156, whose `decision:` quotation of D-288 does not begin a sentence of that entry; make the line quote a sentence of D-288 that holds what the case holds, from its beginning, or another entry whose sentence does.
- **Change:** `tests/view/hints-run-screen.test.mjs` · `tests/view/hint-frame.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task.md:27-35` To do · `.runs/task-cycles/samouczek/task.md:57-66` Questions to settle · Foundation entries, row 1 · `foundations/invariants.md:1198-1206` document-test-memory-limit · `foundations/part_map.md:3-32` browser-view · `tests/view/run-screen.test.mjs:1-230` · `foundations/decisions.md:10097-10231` D-288
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/hints-run-screen.test.mjs`, failing until Slice 10 · `npm test -- tests/view/hint-frame.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 8

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Podpowiedź mówi, co widać na ekranie i jak działa tam gra — co grzeje, co zużywa ognisko, który przycisk co robi — a nie mówi, co postać ma robić ani jaką regułę napisać.

## What the section's *Read* names

Guideline files, each whole, and other files and ranges (where an earlier slice changed a file, find the range again by what stands in it):

- `guidelines/styleguide-browser-view.md`
- `guidelines/coding.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`
- `tests/view/run-screen.test.mjs:1-230`

Foundation entries, each whole, by identifier, with their ranges in the worktree as it stands now:

- `foundations/invariants.md:1198-1207` document-test-memory-limit
- `foundations/part_map.md:3-33` browser-view
- `foundations/decisions.md:10097-10231` D-288
- `foundations/decisions.md:13974-14055` D-482
- `foundations/decisions.md:59-230` D-04
- `foundations/decisions.md:3981-4068` D-207

#### Plan, section *Foundation entries*, the rows the *Read* names

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. (new) How does the game teach a new player? — with its *Relations* and *Verification*, its *Scope* `browser-view · simulation` (Choice C1), and the sentences of Settlements rows 1, 2, 7, 8, 9 and 11 | decision | projected entry of the definition carried in *Decisions in play*; To do 9; Settlements rows 1, 2, 7, 8, 9, 11 | Slices 1, 2, 4, 5–15 |

The foundation entries are written (commits f698edb4, 8cec8673): row 1 is D-482, with D-04 and D-207 changed beside it; rows 2 to 8 are the changes of the entries they name, D-42 beside D-40.

#### Plan, section *Choices*, the choices the section names

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| C6. A screen draws hints only through the tracker its controls carry as `hints`; the entries give it in the game, and the existing tests that build controls without one keep their screens without hints | hints drawn by every screen from the game state alone — every existing test of the run screen, the program panel and Mapy on a new game meets frames and „✕” it never asked for | a screen built without a tracker shows no hint; the walks and the tests of the entries guard it |
| C20. „Hint 3's moment begins in a manual map run that has not ended while the character waits as „Teraz” writes it, „Czeka — żadna reguła nie pasuje” (`WAIT_TEXT` of `src/browser/view/now-lines.ts`, read from the pick of the simulation), and the copy holds no rule; once begun it lasts until the copy gets its first rule — from the player or from the game at the first chill (D-123) — or the run ends, also through minutes in which the character fights and does not wait.” | the moment as the copy holding no rule alone — the table of question 1 starts it where the character waits, and the hint's words say it waits; the moment ending when the character stops waiting — the table ends it at the copy's first rule | the tracker keeps the start of one more moment |

#### Task, To do (`.runs/task-cycles/samouczek/task.md:27-35`)

1. Gra pokazuje osiem podpowiedzi samouczka z tabeli w odpowiedzi na pytanie 1, każdą w jej miejscu, od początku do końca jej chwili i z jej treścią; podpowiedź 5 ma treść z odpowiedzi na pytanie 11: „Postać bierze pierwszą od góry regułę, której warunek jest spełniony i którą może teraz wykonać; grupę reguł pomija, gdy nie jest spełniony warunek grupy.” Podpowiedź mówi, co widać na ekranie i jak działa tam gra, a nie mówi, co postać ma robić ani jaką regułę napisać (pytanie 7). Kolumny chwil tabeli czyta się tak:
   - Koniec przejścia to minuta śmierci postaci albo ukończenia mapy albo zatrzymanie przejścia przez gracza (słownik, „map run”: „until a completion, the character's death or the player stopping it”; `mapRunEnded` w `src/browser/sim/run.ts`). Każda podpowiedź przejścia, także 3, 4, 6 i 7, kończy się najpóźniej wtedy, więc żadna nie stoi na odsłoniętym ekranie zakończonego przejścia — po śmierci z zimna ciało zostaje poniżej progu, a „Teraz” mówi „Mag zamarzł” (D-334).
   - Podpowiedź 1: dopóki drużyna jest pusta, sekcja „Kto idzie” nie ma listy „Program:”, tylko zdanie „Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.” (D-51, D-329), więc podpowiedź nie stoi, a jej chwila zaczyna się przy pierwszym otwarciu karty mapy z postacią. Stoi jedna, przy liście „Program:” pierwszej postaci w kolejności D-54, na karcie dowolnej otwartej mapy, a kończy ją „Wejdź” dowolnej postaci na dowolnej mapie; „Puść w pętlę” stoi tylko przy mapie rozwiązanej (`src/browser/view/maps-screen.tsx`), więc przed pierwszym „Wejdź” nie wchodzi w grę.
   - Podpowiedź 5: dwie reguły liczy się w całej kopii, we wszystkich grupach, razem z regułą dopisaną przez grę (D-123). Stoi przy jedynej liście reguł pod „sprawdzane od góry” (`src/browser/view/rule-list.tsx`). Jej początek jest stanem, nie zdarzeniem: zaczyna ją także start przejścia, którego kopia ma już dwie reguły.
   - Podpowiedź 8: zmiana kopii to każda zmiana, po której kopia różni się od swojego programu — ta sama miara co linia „Niezapisane zmiany w kopii.” (D-171, `copyHasUnsavedChanges` w `src/browser/sim/programs.ts`); reguła dopisana przez grę zmianą nie jest (D-123). Koniec „Zapisz w programie” obejmuje każdy krok, po którym kopia znów nie różni się od programu: także „Porzuć zmiany”, „Zapisz jako nowy program” i przełączenie postaci na inny program. Podpowiedź nie stoi, gdy program kopii zniknął z listy, bo „Zapisz w programie” wtedy nie ma (D-168).

   Każda podpowiedź leży w ramce nad ekranem, przy elemencie, którego dotyczy, nad tym, co stoi obok, i niczego nie przesuwa; zakrywa część tego, co pod nią, aż jej chwila minie albo gracz ją zamknie „✕” (pytanie 9). Ramka nie jest obszarem ekranu przejścia, więc zdanie D-311 o tym, co obszar świata trzyma od góry, się nie zmienia. To, nad czym ramka leży, jest poza zasięgiem klawiatury i myszy, dopóki ona stoi, tak jak D-288 daje to wierszom, nad którymi leży okno reguły („the rows it lies over are out of the reach of the keyboard and the mouse while it stands”), a „✕” ramki jest w zasięgu klawiatury, myszy i dotyku.
2. Treść każdej podpowiedzi stoi w danych gry, nie w kodzie ekranów (wpis „How does the game teach a new player?”, D-18); tak samo w danych stoi każda rzecz treści gry, od której zależy chwila podpowiedzi, na przykład ognisko w podpowiedzi 7 i czynności ogniska, przy których podpowiedź 7 staje w oknie reguły po przywróceniu (punkt 4), bo kod ekranów nie nazywa treści gry jej identyfikatorem (niezmiennik `content-identifiers`).
3. Podpowiedź stoi od początku swojej chwili do jej końca, a gracz może zamknąć ją wcześniej przyciskiem „✕”. Pokazana raz nie wraca w tej grze, na żadnym urządzeniu, bo pokazane podpowiedzi zapisuje stan gry; raz na grę, nie na postać, tak jak Zrozumienie jest jedno dla gracza (D-119). Zmiana kształtu zapisanego stanu gry podnosi wersję zapisu, więc gra odrzuca każdy zapis wcześniejszej wersji i zaczyna od nowa (D-206, niezmiennik `save-version`) (pytanie 4). Podpowiedź liczy się jako pokazana, gdy kończy się jej chwila albo gracz ją zamknie, i tylko wtedy, gdy choć raz stała na ekranie; do tego czasu gracz, który zszedł z ekranu jej miejsca i wrócił, widzi ją znowu. Chwila, która minęła, zanim podpowiedź stanęła na ekranie — przy szybkim tempie albo gdy w minucie odkrycia przejście się kończy i okno końca stoi zamiast paska odkrycia (D-122) — podpowiedzi nie zużywa; tak samo chwila, przez którą miejsce podpowiedzi było cały czas zakryte, na przykład przez okno końca przejścia.

#### Task, Questions to settle (`.runs/task-cycles/samouczek/task.md:57-66`)

    | # | Miejsce | Początek chwili | Koniec chwili | Treść |
    |---|---|---|---|---|
    | 1 | Sekcja „Kto idzie”, przy liście „Program:” | Pierwsze otwarcie karty mapy, gdy żadna postać nie weszła jeszcze na mapę | Pierwsza postać wchodzi na mapę („Wejdź”) | „Nie sterujesz postacią bezpośrednio. Piszesz jej program z reguł, wysyłasz ją na mapę i patrzysz, jak sobie radzi.” |
    | 2 | Przy pasku „Passa” w nagłówku przejścia | Pierwsza minuta pierwszego przejścia | Koniec tego przejścia | „Passa liczy minuty bez utraty zdrowia od zimna i głodu. Pełna passa rozwiązuje mapę, a zimno, głód i zmiana programu ją zerują.” |
    | 3 | Przy wierszu „Teraz” | Postać czeka, a kopia programu nie ma żadnej reguły | Kopia dostaje pierwszą regułę — od gracza albo od gry przy pierwszym wychłodzeniu (D-123) | „Postać czeka, bo jej program nie ma jeszcze żadnej reguły. Regułę dodaje przycisk „+ reguła” w programie.” |
    | 4 | Przy pasku odkrycia | Pasek pierwszego odkrycia | Pasek tego odkrycia znika („Wznów”) | „Przy każdym odkryciu gra staje, żebyś mógł dopisać regułę z tym, co postać poznała. Co leży na odkrytych polach, pokazuje zakładka „Teren”.” |
    | 5 | Przy liście reguł kopii | Kopia pierwszy raz ma dwie reguły | Koniec tego przejścia | „Postać bierze pierwszą od góry regułę, której warunek jest spełniony i którą może teraz wykonać; grupę reguł pomija, gdy nie jest spełniony warunek grupy.” — z odpowiedzi na pytanie 11. |
    | 6 | Przy komórce temperatury w wierszu ciała | Pierwsza minuta, w której postać marznie | Postać przestaje marznąć | „Postać marznie i traci zdrowie. Grzeje ją na przykład ogień, a ognisko postać poznaje, gdy zbierze pierwszy patyk.” — „na przykład”, bo zadania 11 i 12 proponują inne sposoby na zimno (pytanie 7). |
    | 7 | Przy pasku odkrycia | Pasek odkrycia, który nazywa ognisko | Pasek tego odkrycia znika („Wznów”) | „Ognisko najpierw się wytwarza, potem zapala, a gdy się dopala — zasila. Każdy z tych kroków coś zużywa; co i ile, podaje panel reguły przy czynności.” — bez cen i bez nazwy opału, bo podaje je panel reguły, a zadanie 11 proponuje nowy opał (pytanie 7). |
    | 8 | Przy panelu kopii | Pierwsza zmiana kopii w przejściu — przed końcem, a nie po nim | „Zapisz w programie” albo koniec tego przejścia | „Zmieniasz kopię programu tego przejścia. Program na liście zmieni się dopiero po „Zapisz w programie”.” |

## Notes of the orchestrator

- The tracker of slice 8 is `createHintTracker` of `src/browser/view/hint-tracker.ts`; read it for its members. `standing(facts)` gives `{ id, place }`; a screen calls `closed`, `ended` and `sent` from event handlers, never while it draws; `standing` and `stood` change no game state.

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
