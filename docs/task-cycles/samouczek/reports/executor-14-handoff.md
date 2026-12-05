# Handoff: executor of slice 14, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the executor of slice 14 of the plan: you make that slice and nothing else, and commit it on the branch by path.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`; the slice's base is `86a0461184be78678ea65409cfddb232c54d158b` (the head now).
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant in its table is "a slice, or the retry of a slice". Read a file it names only when its step comes. You have no skill tool: a skill is read as a file.
- Frozen task: `.runs/task-cycles/samouczek/task.md` — the passages your slice needs are copied below; read more of it only where you need it, and name the reach.
- Plan: `.runs/task-cycles/samouczek/plan.md` — your section is copied below. Spec: none.
- Report: `.runs/task-cycles/samouczek/reports/executor-14-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-14/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read.
- Run only the focused checks your section names and others you need as focused test files. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle. The worktree has its `node_modules` and its `.the-way`.

## Your section of the plan, word for word

### Slice 14 — The card of a map shows hint 1

- **Goal:** `src/browser/view/maps-entry.ts` gives the screen Mapy the store's tracker as `hints` among its controls, and `src/browser/view/maps-screen.tsx` draws hint 1 with `ReactHints` of Slice 6 above the list „Program:” of the first character of „Kto idzie”, on the card of any open map, with `mapCard` true among the facts it gives `standing`, its moment ending only at the next „Wejdź”, never when Mapy is left (Choice C21), as Slice 13a's tests of `tests/view/hints-maps-screen.test.mjs` ask; the frame lies over the character's name and lines and leaves „Wejdź” uncovered (Choice C12). `CharacterRow` stands at 165 lines and `MapsView` at 167 of 200: the hint goes into a component of its own. Walk it in both layouts on a new account: the sentence of the empty team with no hint, the first character and its card with the hint, the hint again after leaving Mapy and coming back, „Wejdź” reachable, the hint gone on Mapy after the first map run.
- **Change:** `src/browser/view/maps-entry.ts` · `src/browser/view/maps-screen.tsx`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/samouczek/task.md:27-29` To do · `.runs/task-cycles/samouczek/task.md:42-42` To do · Foundation entries, row 1 · `foundations/decisions.md:11076-11104` D-329 · `foundations/invariants.md:1428-1436` function-and-file-size · `foundations/part_map.md:3-32` browser-view
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/hints-maps-screen.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 6 · Slice 8 · Slice 13a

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

- `foundations/decisions.md:11130-11159` D-329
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
| C12. The places: „1 — above the list „Program:” of the first character of „Kto idzie”, over the character's name and its lines, so that „Wejdź” stays uncovered; 2 — right under the header of the screen of a map run, over the top of the world; 3 — right under „Teraz”, over „Potem” and the body row; 6 — right under the four cells of the body row, or under the explanation of a value while one stands open, over the backpack and the lines below; 4 and 7 (at the band), 8 and 5 — in one stack in the column of the program, right under the heading of the copy and its line „Niezapisane zmiany w kopii.” with its buttons, before „sprawdzane od góry”, over the list of rules, in the order 4, 7, 8, 5; 7 in its second place — in the window of a rule, right under its header and the sentence of D-302, over its fields.” | every hint under its element alone — 1 would cover „Wejdź”, 6 the open explanation, and 4, 7, 8 and 5 would lie one over another at the top of the program; 4 and 7 right under the band — they would cover „Zapisz w programie”, which hint 8 points to; 7 in the window under its action — the place lies in `RulePanelView`, 184 lines of 200 | the place of a frame in its component |

#### Task, To do (`.runs/task-cycles/samouczek/task.md:27-29`)

1. Gra pokazuje osiem podpowiedzi samouczka z tabeli w odpowiedzi na pytanie 1, każdą w jej miejscu, od początku do końca jej chwili i z jej treścią; podpowiedź 5 ma treść z odpowiedzi na pytanie 11: „Postać bierze pierwszą od góry regułę, której warunek jest spełniony i którą może teraz wykonać; grupę reguł pomija, gdy nie jest spełniony warunek grupy.” Podpowiedź mówi, co widać na ekranie i jak działa tam gra, a nie mówi, co postać ma robić ani jaką regułę napisać (pytanie 7). Kolumny chwil tabeli czyta się tak:
   - Koniec przejścia to minuta śmierci postaci albo ukończenia mapy albo zatrzymanie przejścia przez gracza (słownik, „map run”: „until a completion, the character's death or the player stopping it”; `mapRunEnded` w `src/browser/sim/run.ts`). Każda podpowiedź przejścia, także 3, 4, 6 i 7, kończy się najpóźniej wtedy, więc żadna nie stoi na odsłoniętym ekranie zakończonego przejścia — po śmierci z zimna ciało zostaje poniżej progu, a „Teraz” mówi „Mag zamarzł” (D-334).
   - Podpowiedź 1: dopóki drużyna jest pusta, sekcja „Kto idzie” nie ma listy „Program:”, tylko zdanie „Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.” (D-51, D-329), więc podpowiedź nie stoi, a jej chwila zaczyna się przy pierwszym otwarciu karty mapy z postacią. Stoi jedna, przy liście „Program:” pierwszej postaci w kolejności D-54, na karcie dowolnej otwartej mapy, a kończy ją „Wejdź” dowolnej postaci na dowolnej mapie; „Puść w pętlę” stoi tylko przy mapie rozwiązanej (`src/browser/view/maps-screen.tsx`), więc przed pierwszym „Wejdź” nie wchodzi w grę.

#### Task, To do (`.runs/task-cycles/samouczek/task.md:42-42`)

7. Podpowiedzi, powód z punktu 5 i objaśnienie zdrowia stoją w obu układach (D-396): w układzie telefonu przy obszarze strony 360 px nie przewijają niczego w bok, ramka podpowiedzi mieści się w szerokości ekranu, także w oknie reguły, które w tym układzie zajmuje szerokość ekranu (D-288), i żaden ich tekst nie wychodzi poza ramkę, a każda ich kontrolka, „✕” podpowiedzi i komórka zdrowia też, ma cel dotyku co najmniej 48 × 48 px.

## Notes of the orchestrator

- The tracker of slice 8 is `createHintTracker` of `src/browser/view/hint-tracker.ts`; read it for its members. A screen calls `closed`, `ended`, `began` and `sent` from event handlers, never while it draws. The store already calls `sent()` from its `send`.
- The shared control `src/browser/view/controls/react-hint.tsx` was changed by slices 10 and 12; read it. The screen of a map run (`run-screen.tsx`, `run-entry.ts`) shows how a screen takes the tracker.
- Where your reading tool caps a page, read the following pages until each file your section names whole is read whole.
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
