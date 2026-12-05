# Handoff: executor of slice 10, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the executor of slice 10 of the plan: you make that slice and nothing else, and commit it on the branch by path.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`; the slice's base is `fa3c1495c8f19f6a0283ee67cd3495503c054ce0` (the head now).
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant in its table is "a slice, or the retry of a slice". Read a file it names only when its step comes. You have no skill tool: a skill is read as a file.
- Frozen task: `.runs/task-cycles/samouczek/task.md` — the passages your slice needs are copied below; read more of it only where you need it, and name the reach.
- Plan: `.runs/task-cycles/samouczek/plan.md` — your section is copied below. Spec: none.
- Report: `.runs/task-cycles/samouczek/reports/executor-10-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-10/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read.
- Run only the focused checks your section names and others you need as focused test files. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle. The worktree has its `node_modules` and its `.the-way`.

## Your section of the plan, word for word

### Slice 10 — The screen of a map run shows hints 2, 3 and 6

- **Goal:** The run screen's entry, `src/browser/view/run-entry.ts`, gives the screen the store's tracker as `hints` among its controls, and the screen draws with `ReactHints` of Slice 6, from `standing` of the tracker, hint 2 right under its header, hint 3 right under „Teraz” and hint 6 right under the four cells of the body row or under the open explanation, as Slice 9's tests ask, each telling the tracker `stood` and `closed`; frames under the end-of-run window, which hides the screen, are not shown and do not count as stood; a screen left for another draws no frame and tells the tracker nothing that ends a moment, and the frame stands again on return while its moment lasts (Choice C21). Hints of one area standing at once lie in one stack (Choice C13): 3 and 6 together stand in the stack at 3's place. No screen's function grows over 200 lines: `run-entry.ts`'s `build` stands at 172. Walk the change in the running game as the method of a slice gives, in both layouts (1280 × 720 and 360 px with touch), on a new account through its first map run: hints 2 and 3 at minute 0, ✕, the frame over what it covers with nothing under it reachable, hint 6 at the first chill and with the explanation of temperature open, a reload before a hint's moment ends showing it again and none after, the frame inside the page width with its text inside its frame and „✕” at 48 × 48 px; this walk covers too what Slices 6 and 8 left to it: `.runs/task-cycles/samouczek/task.md:33-33` To do, `.runs/task-cycles/samouczek/task.md:35-35` To do, `.runs/task-cycles/samouczek/task.md:42-42` To do. Hint 2 lies right under the header and hint 3 right under „Teraz” as two places: walk that at 360 px neither frame lies over the other in the first minute, and say it in the report if one does. Slice 6 left two things of the shared control, which this slice finishes: where „✕” closes the only hint of a stack, the focus falls to the page, against the rule of the styleguide „Focus does not fall to the page” — keep it from falling, in `src/browser/view/controls/react-hint.tsx` or in the screen; and the kitchen-sink page shows no state of „✕” of a hint at focus, which its rule asks. The walk checks also that a frame, standing or going, moves nothing on the screen — measure the box of what stands under its place with and without it, a gap of the layout around the empty place included — that the frame lies over what stands under it and not behind it, and looks at the samples of the hint on the kitchen-sink page; the executor of Slice 6 saw none of this in a browser.
- **Change:** `src/browser/view/run-entry.ts` · `src/browser/view/run-screen.tsx` · `src/browser/view/run-header.tsx` · `src/browser/view/now-rows.tsx` · `src/browser/view/world-area.tsx` · `src/browser/view/body-row-cells.tsx` · `src/browser/view/controls/react-hint.tsx` · `src/browser/kitchen-sink/hint-samples.tsx` · `src/browser/kitchen-sink/kitchen-sink.css`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/samouczek/task.md:27-35` To do · `.runs/task-cycles/samouczek/task.md:42-42` To do · Foundation entries, row 1 · `foundations/invariants.md:1428-1436` function-and-file-size · `foundations/part_map.md:3-32` browser-view
- **Model:** same — the places of three hints across the components of one screen, with the stack and the cover of what lies under a frame
- **Risk:** none
- **Checks:** `npm test -- tests/view/hints-run-screen.test.mjs` · `npm test -- tests/view/run-screen.test.mjs` · `npm test -- tests/view/run-header.test.mjs` · `npm test -- tests/view/world-area.test.mjs` · `npm test -- tests/view/body-row-cells.test.mjs` · `npm test -- tests/view/body-row-explanation.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 6 · Slice 8 · Slice 9

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Podpowiedź mówi, co widać na ekranie i jak działa tam gra — co grzeje, co zużywa ognisko, który przycisk co robi — a nie mówi, co postać ma robić ani jaką regułę napisać.

## What the section's *Read* names

Guideline files, each whole, and other files and ranges (where an earlier slice changed a file, find the range again by what stands in it):

- `guidelines/styleguide-browser-view.md`
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `src/browser/AGENTS.md`
- `.claude/skills/loop2-play/SKILL.md`

Foundation entries, each whole, by identifier, with their ranges in the worktree as it stands now:

- `foundations/invariants.md:1428-1437` function-and-file-size
- `foundations/part_map.md:3-33` browser-view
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
| C21. „A moment ends only by the event the task names for it, never by the player leaving the screen of its place, which only stops its frame being drawn; the frame stands again on return while the moment lasts. The moments of 2, 4, 6, 7 at the band and 8 are states of the game state, read by `observe()` after each result. The moments of 3 and 5 begin at a state of the game state and, once begun in a map run, last in the tracker's page memory until their end — 3 until the copy's first rule or the run's end, 5 until the run's end. The moment of 1 begins when a card of an open map with a character is drawn, which the screen Mapy tells by `standing({ mapCard: true })`, and lasts until the next „Wejdź” of any character on any map, which the store's `send` tells the tracker by `sent()` — also after the hints are brought back, when characters entered maps before. The second place of 7 begins at the window's pick (`began(id)`) and ends at the window's close (`ended(id)`). A reload empties the page memory: a hint not yet counted as shown stands again at the next start of its moment.” | the end of a moment read from the frame no longer drawn — leaving the screen would count the hint as shown, against To do 3 („gracz, który zszedł z ekranu jej miejsca i wrócił, widzi ją znowu”); hint 1 ended by the game state holding a map run — after the hints come back the run of an earlier „Wejdź” would end it before the next one | the store's `send` calls the tracker; a reload restarts a moment held in page memory |
| C13. Hints standing at once in one area lie in one stack at the place of the topmost, never one over another | each at its own place — two frames overlapping, the lower one's text hidden | the drawing of a stack |

#### Task, To do (`.runs/task-cycles/samouczek/task.md:27-35`)

1. Gra pokazuje osiem podpowiedzi samouczka z tabeli w odpowiedzi na pytanie 1, każdą w jej miejscu, od początku do końca jej chwili i z jej treścią; podpowiedź 5 ma treść z odpowiedzi na pytanie 11: „Postać bierze pierwszą od góry regułę, której warunek jest spełniony i którą może teraz wykonać; grupę reguł pomija, gdy nie jest spełniony warunek grupy.” Podpowiedź mówi, co widać na ekranie i jak działa tam gra, a nie mówi, co postać ma robić ani jaką regułę napisać (pytanie 7). Kolumny chwil tabeli czyta się tak:
   - Koniec przejścia to minuta śmierci postaci albo ukończenia mapy albo zatrzymanie przejścia przez gracza (słownik, „map run”: „until a completion, the character's death or the player stopping it”; `mapRunEnded` w `src/browser/sim/run.ts`). Każda podpowiedź przejścia, także 3, 4, 6 i 7, kończy się najpóźniej wtedy, więc żadna nie stoi na odsłoniętym ekranie zakończonego przejścia — po śmierci z zimna ciało zostaje poniżej progu, a „Teraz” mówi „Mag zamarzł” (D-334).
   - Podpowiedź 1: dopóki drużyna jest pusta, sekcja „Kto idzie” nie ma listy „Program:”, tylko zdanie „Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.” (D-51, D-329), więc podpowiedź nie stoi, a jej chwila zaczyna się przy pierwszym otwarciu karty mapy z postacią. Stoi jedna, przy liście „Program:” pierwszej postaci w kolejności D-54, na karcie dowolnej otwartej mapy, a kończy ją „Wejdź” dowolnej postaci na dowolnej mapie; „Puść w pętlę” stoi tylko przy mapie rozwiązanej (`src/browser/view/maps-screen.tsx`), więc przed pierwszym „Wejdź” nie wchodzi w grę.
   - Podpowiedź 5: dwie reguły liczy się w całej kopii, we wszystkich grupach, razem z regułą dopisaną przez grę (D-123). Stoi przy jedynej liście reguł pod „sprawdzane od góry” (`src/browser/view/rule-list.tsx`). Jej początek jest stanem, nie zdarzeniem: zaczyna ją także start przejścia, którego kopia ma już dwie reguły.
   - Podpowiedź 8: zmiana kopii to każda zmiana, po której kopia różni się od swojego programu — ta sama miara co linia „Niezapisane zmiany w kopii.” (D-171, `copyHasUnsavedChanges` w `src/browser/sim/programs.ts`); reguła dopisana przez grę zmianą nie jest (D-123). Koniec „Zapisz w programie” obejmuje każdy krok, po którym kopia znów nie różni się od programu: także „Porzuć zmiany”, „Zapisz jako nowy program” i przełączenie postaci na inny program. Podpowiedź nie stoi, gdy program kopii zniknął z listy, bo „Zapisz w programie” wtedy nie ma (D-168).

   Każda podpowiedź leży w ramce nad ekranem, przy elemencie, którego dotyczy, nad tym, co stoi obok, i niczego nie przesuwa; zakrywa część tego, co pod nią, aż jej chwila minie albo gracz ją zamknie „✕” (pytanie 9). Ramka nie jest obszarem ekranu przejścia, więc zdanie D-311 o tym, co obszar świata trzyma od góry, się nie zmienia. To, nad czym ramka leży, jest poza zasięgiem klawiatury i myszy, dopóki ona stoi, tak jak D-288 daje to wierszom, nad którymi leży okno reguły („the rows it lies over are out of the reach of the keyboard and the mouse while it stands”), a „✕” ramki jest w zasięgu klawiatury, myszy i dotyku.
2. Treść każdej podpowiedzi stoi w danych gry, nie w kodzie ekranów (wpis „How does the game teach a new player?”, D-18); tak samo w danych stoi każda rzecz treści gry, od której zależy chwila podpowiedzi, na przykład ognisko w podpowiedzi 7 i czynności ogniska, przy których podpowiedź 7 staje w oknie reguły po przywróceniu (punkt 4), bo kod ekranów nie nazywa treści gry jej identyfikatorem (niezmiennik `content-identifiers`).
3. Podpowiedź stoi od początku swojej chwili do jej końca, a gracz może zamknąć ją wcześniej przyciskiem „✕”. Pokazana raz nie wraca w tej grze, na żadnym urządzeniu, bo pokazane podpowiedzi zapisuje stan gry; raz na grę, nie na postać, tak jak Zrozumienie jest jedno dla gracza (D-119). Zmiana kształtu zapisanego stanu gry podnosi wersję zapisu, więc gra odrzuca każdy zapis wcześniejszej wersji i zaczyna od nowa (D-206, niezmiennik `save-version`) (pytanie 4). Podpowiedź liczy się jako pokazana, gdy kończy się jej chwila albo gracz ją zamknie, i tylko wtedy, gdy choć raz stała na ekranie; do tego czasu gracz, który zszedł z ekranu jej miejsca i wrócił, widzi ją znowu. Chwila, która minęła, zanim podpowiedź stanęła na ekranie — przy szybkim tempie albo gdy w minucie odkrycia przejście się kończy i okno końca stoi zamiast paska odkrycia (D-122) — podpowiedzi nie zużywa; tak samo chwila, przez którą miejsce podpowiedzi było cały czas zakryte, na przykład przez okno końca przejścia.

#### Task, To do (`.runs/task-cycles/samouczek/task.md:42-42`)

7. Podpowiedzi, powód z punktu 5 i objaśnienie zdrowia stoją w obu układach (D-396): w układzie telefonu przy obszarze strony 360 px nie przewijają niczego w bok, ramka podpowiedzi mieści się w szerokości ekranu, także w oknie reguły, które w tym układzie zajmuje szerokość ekranu (D-288), i żaden ich tekst nie wychodzi poza ramkę, a każda ich kontrolka, „✕” podpowiedzi i komórka zdrowia też, ma cel dotyku co najmniej 48 × 48 px.

## Notes of the orchestrator

- The tracker of slice 8 is the `hints` member of the state store (`createHintTracker` of `src/browser/view/hint-tracker.ts`); read it for its members. `standing(facts)` gives `{ id, place }`; a screen calls `closed`, `ended` and `sent` from event handlers, never while it draws; `standing` and `stood` change no game state.
- Slice 9's tests (`tests/view/hints-run-screen.test.mjs`) take „right under” as the frame, or its `.hint-place`, being the next element sibling of its anchor and holding only that hint. Make the screen as they ask; where a case asks something the product cannot or should not hold, say so in your report rather than working around it.
- The walk runs the game on this computer and in a real browser as `.claude/skills/loop2-play/SKILL.md` gives; end the local start and remove the browser's files when done.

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
