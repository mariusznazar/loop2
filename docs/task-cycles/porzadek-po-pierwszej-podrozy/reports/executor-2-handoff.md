# Handoff — executor of slice 2

The person who requested this cycle delegated intermediate choices to the orchestrator.
- Your worktree: .runs/slice-2 (branch task/porzadek-po-pierwszej-podrozy--slice-2, base 62b15e56e). Work from its root; edit nothing outside it but your report.
- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your variant: "a slice, or the retry of a slice".
- Your report: .runs/task-cycles/porzadek-po-pierwszej-podrozy/reports/executor-2-report.md — write it even if your tool warns about report files: it is the input of the cycle's scripts.
- Your directory for working copies: .runs/executor-2/ (inside your worktree).
- Do not read cycle.md or other files of the record directory except those named here.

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

## Rules of this machine and of the human (they bind)
- Before any test or build, at least 5 GB of memory is free. Tests run in 2 processes (`--test-concurrency=2`). Wait for a result with a loop or a background notification, never a fixed sleep.
- `tests/quality`, `npm ci` and any larger batch of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Never run the whole of tests/sim or tests/view, nor all tests, nor the gate; run only the test files your section names (GitHub runs the rest).
- Break code on purpose only together with the test that should catch it.
- A browser: one at a time, only with at least 6 GB free, headless.
- The repository is public: no path of a private note and no absolute path in any committed file or commit message.
- Commit on your branch, by path; do not push. The saved-game version stays 52. New decisions, if one were needed, are numbered D-1610 to D-1619.
- Dependencies: node_modules resolve from the parent directory of your worktree; do not install.
- Ask nothing of the human; send a question back to the orchestrator in your report.

## Answers of step 4
Trust boundary: yes (src/browser/sim/saved-game.ts and what the plan marks). Irreversible operation: no.

## Your section of the plan (.runs/task-cycles/porzadek-po-pierwszej-podrozy/plan.md)

### Slice 2 — the rules and data of a journey in one place each

- **Goal:** Four things are true, with no change of how the game plays, of any text, of the shape of the saved game or of its version (52). (a) One place in the rules of the game says in which land the character of a journey stands and how many tiles it has to the camp; the header, the end window, the team lines, the menu bar's return entry, `surroundingsHere`, the count of the farthest distance in `game.ts` and the check of `journeyOf` in `saved-game.ts` only call it. (b) One list in `journey-opening.ts` says which actions and conditions the player learns with the journeys (today the action „Idź — obóz” alone); the solving of a map, the load of an older saved game, the reset of „Odkrycia” and the announcement of the discovery read it, so that adding an entry to the list is enough, which a test shows with a list of its own; the end window asks the same file whether a solved map opens the journeys. (c) The list of the lands of a journey in the player's order stands in `data/lands.ts`, and the views import it from there, with no re-export. (d) One list of the fields that belong to the outing and not to the whole game (the counts and marks of rules, the pause, the discovery, the carried time) serves every place in `outing.ts` and `journey-store.ts` that swaps the map run for the journey and back; a field that both the journey and the game state have and the list lacks is a type error.
- **Change:** `src/browser/sim/journey-tiles.ts` · `src/browser/sim/surroundings.ts` · `src/browser/sim/game.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/journey-opening.ts` · `src/browser/sim/map-recipe.ts` · `src/browser/sim/carried-save.ts` · `src/browser/sim/reset-scope.ts` · `src/browser/sim/data/lands.ts` · `src/browser/sim/outing.ts` · `src/browser/view/journey-store.ts` · `src/browser/view/tile-list.ts` · `src/browser/view/journey-page.tsx` · `src/browser/view/journey-strip.tsx` · `src/browser/view/map-card.tsx` · `src/browser/view/run-header.tsx` · `src/browser/view/end-window-lines.ts` · `src/browser/view/team-lines.ts` · `src/browser/view/screen-address.ts` · `tests/sim/journey-tiles.test.mjs` · `tests/sim/journey-opening.test.mjs`
- **Read:** `.runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md:32-35` To do · `.runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md:50-55` Acceptance criteria · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/coding-content-data.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-58` browser-view and simulation · `foundations/decisions.md:1029-1041` D-1040 · `foundations/decisions.md:9372-9408` D-118 · `foundations/decisions.md:17738-17764` D-1471 and D-1472 · `foundations/invariants.md:1618-1626` simulation-import-cycles · `foundations/invariants.md:227-235` simulation-inputs · `foundations/invariants.md:1438-1446` saved-game-reader · `src/browser/sim/game.ts:850-890` passMinutes · `src/browser/sim/saved-game.ts:2300-2345` journeyOf · `src/browser/sim/carried-save.ts:320-360` understood · `src/browser/sim/types.ts:940-968` GameJourney · `src/browser/sim/types.ts:1140-1200` GameState
- **Model:** same — it changes many files across the simulation and the view, and two of its answers have to hold by type and by saved-game reading
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`, `src/browser/sim/carried-save.ts`, `src/browser/view/screen-address.ts`
- **Checks:** write first the failing tests of (a) in `tests/sim/journey-tiles.test.mjs` and of (b) in `tests/sim/journey-opening.test.mjs`; then `npm run typecheck`, `npm run build`, `node --test tests/sim/journey-tiles.test.mjs tests/sim/journey-opening.test.mjs tests/sim/map-recipe.test.mjs tests/sim/reset-scope.test.mjs tests/sim/carried-save.test.mjs tests/sim/saved-game-journey.test.mjs tests/sim/surroundings.test.mjs tests/sim/outing.test.mjs tests/sim/journey-beside.test.mjs tests/sim/journey-run.test.mjs tests/sim/import-cycles.test.mjs tests/sim/saved-game.test.mjs`, `node --test tests/view/journey-page.test.mjs tests/view/journey-strip.test.mjs tests/view/journey-terrain.test.mjs tests/view/journey-end-window.test.mjs tests/view/end-window-lines.test.mjs tests/view/team-lines.test.mjs tests/view/journey-address.test.mjs tests/view/journey-links.test.mjs tests/view/journey-screen.test.mjs tests/view/run-header.test.mjs tests/view/screen-address.test.mjs` and `python -B tests/invariants/test_simulation_isolation.py`
- **Depends on:** none


The other two slices and the Foundation entries are made at the same time in other worktrees; change only your *Change*.

## Passages of the task (.runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md)

Lines 32-35:

2. **Kraina i odległość od obozu.** To, w jakiej krainie stoi postać podróży i ile kafelków ma do obozu, mówi jedno miejsce w zasadach gry. Ekrany, zapis i zasady tylko je wołają.
3. **Czego uczy otwarcie podróży.** Jedna lista w zasadach gry mówi, które czynności i warunki gracz poznaje razem z podróżami; dziś stoi na niej samo „Idź — obóz”. Korzystają z niej rozwiązanie mapy, wczytanie starszego zapisu i wyzerowanie „Odkryć”. Dopisanie czynności albo warunku do listy wystarcza, żeby gracz je poznał i żeby gra ogłosiła odkrycie. Okno końca pyta to samo miejsce, czy rozwiązana mapa otwiera podróże.
4. **Lista krain podróży** w kolejności dla gracza stoi w danych krain, a nie w pliku widoku.
5. **Co należy do wyprawy, a nie do całej gry.** Jedna lista pól (liczniki i znaki reguł, pauza, odkrycie, przeniesiony czas) służy wszystkim miejscom, które zamieniają przejście mapy na podróż i z powrotem. Pole, które mają i podróż, i stan gry, a którego na liście brakuje, to błąd typów.

Lines 50-55:

### Acceptance criteria

- Gra działa tak samo: to samo ziarno daje ten sam wynik i te same zdarzenia przejścia mapy i podróży, a wynik `sweep` przed zmianą i po niej jest identyczny.
- Kształt zapisu i numer jego wersji (52) się nie zmieniają, a zapis zrobiony przed zmianą wczytuje się tak samo.
- Poza powodem z punktu 6 żaden napis gry się nie zmienia, na mapach także ten powód.
- Test bierze podróż z walką złożoną w teście i sprawdza, że scena pokazuje jej tury.
