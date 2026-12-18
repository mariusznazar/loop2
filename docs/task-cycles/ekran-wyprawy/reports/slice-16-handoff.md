# Handoff — executor of Slice 16, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-16-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-16/`.
- `cycle.md` and other files of the record directory (other agents' handoffs, reports) are not yours to read unless this handoff names them.
- Commits: on the task branch, by path (`git add <paths>`, never `-A`, `.` or `-a`), messages in English in the repository's style (see `git log`), no push. Commit your work; leave a clean tree.
- Do not run the product's full gate (`npm test` with no file, or `python -B .the-way/gate/...`) — it is the orchestrator's or CI's (WAY-160); run the focused checks your slice's *Checks* name, and report each with its command and exit code. The mock-up the plan cites lies outside the repository, read-only, at `the folder of the mock-ups in the author's notes` (`przejscie.html`), its line numbers as the plan gives them.
- Your report holds your own-work check (WAY-164), **Other places that state what changed**, **Unread material**, **Searches not found or unclear**, the commands and exit codes of every check, for each failing test its result on your slice's base, and the working copies line.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository.

Remove your copies by full path before returning and say in the report where each stood and that it was removed.

## The walk

This slice alters what a user sees in the running product and its Goal names a walk: run the product as `.the-way/task-cycle/change/walkthrough.md` gives (read that file whole at the walk; read only the sections of `.claude/skills/loop2-play/SKILL.md` you need to run the game on this computer and to operate it in a browser, after you have read the code). The full gate (`npm test` without a file, the whole `npm test`) is held back and is not run by you; the walk is not held back. Where the Playwright MCP is unavailable, use the Playwright CLI as `loop2-play` gives. Screenshots go where `.the-way/task-cycle/change/ui_check.md` says; none stays in `reports/`.

## The foundation entries your slice reads, by identifier with the range as it stands now

- Foundation entries, row 17 = D-515 (the phone layout of the screen of a map run) (written by the foundation step, commit 33778b83)
- Foundation entries, row 30 = D-346 (written by the foundation step, commit 33778b83)
- D-339: `foundations/decisions.md:13013-13060` as it stands now
- D-346: `foundations/decisions.md:12614-12647` as it stands now
- D-383: `foundations/decisions.md:13373-13391` as it stands now
- D-425: `foundations/decisions.md:865-883` as it stands now
- D-515: `foundations/decisions.md:12961-12985` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:77-77` To do, point 12

12. Na telefonie (rzutowana decyzja o układzie telefonu; makieta, linie 142–148, 246 i 254) ekran ma jedną kolumnę: nagłówek, scena z ramką „Teraz / Potem”, wiersz ciała i otwarte objaśnienie wartości stoją nad zakładkami „Program”, „Kronika” i „Plecak”, którakolwiek jest wybrana, a pasek odkrycia (D-122) stoi nad zakładkami, pod wierszem ciała. „Program” trzyma program, „Kronika” kronikę, „Plecak” plecak, wyposażenie i wiersze pod nimi (D-186), rysunek mapy z linią kafelka i pod nim tabelę odkrytych kafelków. „Program” jest wybrany przy wysłaniu postaci na mapę i po przeładowaniu strony, a wybór trwa przez całe przejście, przez wyjście z ekranu i powrót i przez „Restart”. „Zakończ” z pytaniem D-173 i kliknięcie „Teraz” albo „Potem”, które nazywa regułę (D-336), najpierw wybierają „Program”. Pasek zakładek trzyma się góry okna, gdy treść pod nim się przewija (rzutowana D-276).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:80-80` To do, point 12

    - Każdy układ pamięta swój wybór zakładki osobno przez całe przejście: wybór „Kronika” albo „Teren” układu komputera (D-346) i wybór „Program”, „Kronika” albo „Plecak” układu telefonu. Gdy okno w trakcie przejścia przechodzi przez szerokość 1280 px, z układu komputera do układu telefonu albo odwrotnie, żaden wybór się nie zmienia, a stoi wybór nowego układu — w układzie, w którym gracz jeszcze nic nie wybrał, „Program” na telefonie i „Kronika” na komputerze (Q18, droga a). Licznik „Kronika” (punkty 13 i 14) liczy, póki kronika nie jest pokazana w obecnym układzie. Pamięć strony trzyma więc drugi wybór obok dzisiejszego (`src/browser/view/chronicle.ts`, typ `ChronicleTab`), test sprawdza zmianę szerokości w trakcie przejścia w obie strony, a D-346 dostaje o tym zdanie (wiersz 19 *Settlements to record*).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:87-88` To do, point 13

    - Licznik „Kronika” żyje w pamięci strony, obok samych wpisów kroniki (`src/browser/view/chronicle.ts`), i nie wchodzi ani do stanu gry i zapisu, ani do pamięci przeglądarki (Q1, droga 1 a; rzutowana D-04 i obecna D-339 bez zmian): nowy wpis, gdy zakładka „Kronika” nie jest pokazana, podbija go, pokazanie zakładki go zeruje, wysłanie postaci na mapę i „Restart” zerują go razem z wpisami, a po przeładowaniu strony startuje od zera razem z kroniką.
    - Gdy nowych wpisów nie ma, pod nazwą „Kronika” nie stoi nic (Q1, droga 2 a), a zakładka trzyma tę samą wysokość z licznikiem i bez, żeby pasek zakładek nie skakał.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:425-425` Settlements to record

| 1 | Licznik nowych wpisów pod zakładką „Kronika” jest częścią kroniki z D-339 i żyje z jej wpisami w pamięci strony, poza stanem gry, zapisem i pamięcią przeglądarki, więc D-339 i rzutowana D-04 zostają bez zmian: nowy wpis przy niepokazanej zakładce go podbija, pokazanie zakładki go zeruje, wysłanie postaci i „Restart” zerują go z wpisami, po przeładowaniu strony startuje od zera, a przy zerze pod nazwą zakładki nie stoi nic. | sentence of „How is the screen of a map run laid out in the phone layout?” (nowy wpis rzutowany; część czyni prawdziwą to zadanie, cały wpis zapisuje zadanie 5) | Q1 w *Questions to settle* (wybór człowieka, drogi 1 a i 2 a; *Not chosen* trzyma 1 a2, 1 b, 1 b2, 1 c, 2 a2 i 2 b); miejsce zmienione w turze 30 z `decision`, bo przy odczycie przyjętym w Q1 D-339 już mówi, gdzie licznik żyje („The chronicle lives in the memory of the page and enters neither the game state nor the save”), a co licznik liczy, mówi wpis o układzie telefonu | cykl zapisałby licznik w stanie gry albo w pamięci przeglądarki, gdzie przeżyłby wpisy, które liczy, albo pokazałby „+0” |

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:442-442` Settlements to record

| 19 | Ekran wyprawy pamięta przez całe przejście dwa osobne wybory zakładki, układu komputera i układu telefonu: zmiana szerokości okna przez 1280 px w trakcie przejścia nie zmienia żadnego z nich, a po niej stoi wybór nowego układu — w układzie, w którym gracz jeszcze nic nie wybrał, „Program” na telefonie i „Kronika” na komputerze — i licznik „Kronika” liczy, póki kronika nie jest pokazana w obecnym układzie. | sentence of D-346 | Q18 w *Questions to settle* (wybór człowieka, droga a; *Not chosen* trzyma b i c) | cykl wybrałby sam — jeden wybór przenoszony między zakładkami albo powrót do domyślnego — i nic by tego nie zapisało, więc recenzja porównałaby jego wybór tylko ze zdaniem „stays picked” |


## Your section of the plan (copied word for word)

### Slice 16 — the memory of the chronicle: the pick of the phone and the counter of new entries

- **Goal:** `src/browser/view/chronicle.ts` holds beside the pick of „Kronika” or „Teren” of the computer layout a second pick, of the phone layout, among „Program”, „Kronika” and „Plecak”: each holds through the whole map run, through leaving its screen and coming back and through „Restart”; a send picks „Program” on the phone and „Kronika” on the computer; a memory built after a reload starts with both; a change of the width of the window through 1280 px changes neither, and the pick of the new layout stands (Settlements to record, row 19; Foundation entries, row 30); the memory is told the layout by the screen (Slice 17). It counts the entries the chronicle gains while it is not shown in the current layout: an entry recorded then adds one, showing the chronicle zeroes the count, a send and „Restart” zero it with the entries, and it enters neither the game state, nor the save, nor the browser's storage (Settlements to record, row 1; D-339). Its snapshot carries the phone's pick and the count. `createChronicle` stands at 134 of the 200 lines of D-425 and grows by about 35. The cases stand in the new `tests/view/chronicle-picks.test.mjs`, written first. No change a player sees yet: Slices 17 and 19 show the tabs and the counters and walk them.
- **Change:** `src/browser/view/chronicle.ts` · `tests/view/chronicle-picks.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `tests/view/chronicle.test.mjs:1-60`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:77-77` To do, point 12 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:80-80` To do, point 12 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:87-88` To do, point 13 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:425-425` Settlements to record · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:442-442` Settlements to record
  · `foundations/decisions.md:12982-13028` D-339 · `foundations/decisions.md:13345-13358` D-383 · Foundation entries, row 30 · Foundation entries, row 17
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/chronicle-picks.test.mjs` (written first) · `npm test -- tests/view/chronicle.test.mjs` · `npm test -- tests/view/tabs-area.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `npx eslint src/browser/view/chronicle.ts tests/view/chronicle-picks.test.mjs` · `npx prettier --check src/browser/view/chronicle.ts tests/view/chronicle-picks.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, row 30 · Foundation entries, row 17

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Licznik nowych wpisów pod zakładką „Kronika” jest częścią kroniki z D-339 i żyje z jej wpisami w pamięci strony, poza stanem gry, zapisem i pamięcią przeglądarki, więc D-339 i rzutowana D-04 zostają bez zmian: nowy wpis przy niepokazanej zakładce go podbija, pokazanie zakładki go zeruje, wysłanie postaci i „Restart” zerują go z wpisami, po przeładowaniu strony startuje od zera, a przy zerze pod nazwą zakładki nie stoi nic. — D-515
- row 19 — Ekran wyprawy pamięta przez całe przejście dwa osobne wybory zakładki, układu komputera i układu telefonu: zmiana szerokości okna przez 1280 px w trakcie przejścia nie zmienia żadnego z nich, a po niej stoi wybór nowego układu — w układzie, w którym gracz jeszcze nic nie wybrał, „Program” na telefonie i „Kronika” na komputerze — i licznik „Kronika” liczy, póki kronika nie jest pokazana w obecnym układzie. — D-346

