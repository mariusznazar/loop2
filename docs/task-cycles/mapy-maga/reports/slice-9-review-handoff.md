# Handoff — reviewer of slice 9 (trust boundary), task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`, HEAD `8b3ce975`.
- Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`), the review of a planned slice: slice 9. Read it whole; read a file it names only when the step that names it comes.
- The range you review: `a603d0b0..8b3ce975`. Read-only: you change nothing tracked.
- The task: `.runs/task-cycles/mapy-maga/task.md`; the reviewed spec: `.runs/task-cycles/mapy-maga/spec.md`; the plan: `.runs/task-cycles/mapy-maga/plan.md`. Judge the slice against the passages of the task below, not the plan alone.
- The executor's report, a set of claims to verify: `.runs/task-cycles/mapy-maga/reports/executor-9-report.md` (with `executor-9-sweep.mjs`, `executor-9-trace-build.mjs`, `executor-9-sweep.log`, `executor-9-walk-states.mjs` beside it).

## Answers of the two questions at start

- Trust boundary: yes — this slice changes the load of a saved game, `src/browser/sim/saved-game.ts`, which takes in data from the network and the browser's storage. Check crafted input at that boundary.
- Irreversible operation: no.

## The slice you review, word for word from the plan

### Slice 9 — The load of a saved game on the new maps and on a suppressing map

- **Goal:** the load of a saved game admits the game states the game's own functions make on Pustkowie and on Martwa strefa (D-386): a manual map run and a map run of an earning loop on each, going on and ended, load back from their saved documents as they were. It refuses whole, as `shape`, a map run — manual or of an earning loop — and a combat result on a map whose data suppress a skill, where it holds what only the actions or the branches of that skill give there and the simulation would carry it on: such as an activity of a suppressed spell going on, an Otulina, a turn of a suppressed spell of combat, or the order of the turns with the character first that only „Rozbłysk” gives. The slice settles the set from what Slices 4 and 5 let the game make and from what `src/browser/sim/saved-game.ts` reads today, and names it in its report. No value a document can hold at those places throws out of the load. The shape of the game state does not change, so the version of the saved game does not rise. The foundation check reports `tests/sim/suppression-reasons.test.mjs:185` since slice 6: the quotation of D-289 there does not begin a sentence; the slice quotes it from the start of a binding sentence of D-289, changing no assertion, so the check passes. The failing tests come first, in a new file `tests/sim/saved-game-suppression.test.mjs`, building their documents from the game's own saves as `tests/sim/saved-game-spells-cast.test.mjs` does.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-suppression.test.mjs` · `tests/sim/suppression-reasons.test.mjs`
- **Read:** `tests/sim/saved-game-spells-cast.test.mjs` · `.runs/task-cycles/mapy-maga/task.md:28-35` To do, items 1–4 · `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `foundations/decisions.md:4269-4287` D-386 · `foundations/decisions.md:3918-3970` D-206 · `foundations/decisions.md:688-732` D-213 · `foundations/decisions.md:7914-7944` D-120 · `foundations/decisions.md:7013-7067` D-140 · `foundations/decisions.md:7696-7719` D-200 · `foundations/invariants.md:1048-1057` save-version · `foundations/decisions.md:10272-10336` D-289 · `tests/sim/suppression-reasons.test.mjs:1-40` · `tests/sim/suppression-reasons.test.mjs:178-191` · Foundation entries row D-120
- **Model:** same — the refusals of a trust boundary have to match what the game can and cannot make on a suppressing map, or the game discards its own saves (D-386).
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`, the load of a saved game
- **Checks:** `npm test -- tests/sim/saved-game-suppression.test.mjs` (written first, failing on the base of the slice) · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs` · `npm test -- tests/sim/saved-game-spells-cast.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/weapon-wear.test.mjs` · `npm test -- tests/sim/suppression-reasons.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Slice 5

## Passages the slice's *Read* names, word for word


`.runs/task-cycles/mapy-maga/task.md:28-35` To do, items 1–4:

1. Pustkowie staje w danych gry jako cała mapa (nie stopień — D-464), otwierana przez Las (Q1), w nowym regionie „Pustkowie”, ostatnim na liście regionów (Q4), w miejscu kolejności danych, które daje D-466. Pyta o czar Otul z zadania 12 (Q2): mróz, ani jednego patyka na mapie i pułap tego, co się wnosi, jak w starej grze; bez Otula przechodzi się ją wniesionym drewnem. Identyfikator mapy to `wasteland`, jak w nakładce i w programie `wastelandCleanFlame`. Na liście zasobów stoją same jagody — bez patyków i bez kamienia, który leży tylko na Zboczu (tabela szkieletu, wiersz 6); na start pułap wnoszenia 10 sztuk i bez pułapu wynoszenia, jak w starej grze (*Context*).
2. Martwa strefa staje w danych gry jako cała mapa, otwierana przez Las — jar (Q1), w regionie „Pustkowie” (Q4), w miejscu kolejności danych, które daje D-466. Pyta o program bez czarów (Q3): wygasza wszystkie drzewa czarów maga — Płomyk i drzewa, które wnosi zadanie 12: Otulinę, Iskrę, Podmuch (z gałęzią Zawierucha), Wyczucie i drzewo czaru „Odnów” („Rzucanie czaru Odnowa”) — i jest na tyle ciepła, że da się ją przeżyć bez ognia; wynik poprawiają tłuk, opatrunki i umiejętności wspólne. Drzewa i ich nazwy biorą się z odpowiedzi „9 a” i „22 b” (niżej, pytania wspólne z zadaniami 9 i 12). Identyfikator mapy to `deadZone`, jak w nakładce i w programie `deadZoneNoFire`. Zasoby to zasoby Lasu — patyki, jagody, mech i włókno, jak w nakładce `balance/overlays/dead-zone.json` — bez kamienia; bez pułapów wnoszenia i wynoszenia, jak w starej grze. Rozwiązuje ją passa razem z pokonanymi napaściami wilka (na start trzy), a nie same napaści jak w starej grze: odcień światła sceny „follows the streak” (D-316), a na mapę bez passy żadna decyzja go nie daje (`src/browser/view/scene-picture.ts`, komentarz funkcji `tintOf`: „No map asks for no streak today; no decision gives the tint of a map that does”), test danych wymaga, żeby zdanie warunku rozwiązania każdej mapy zaczynało się od minut jej passy (`tests/sim/data.test.mjs`, test „the sentence of each map's solving condition begins with the minutes of the map's own streak”), a zadanie nie niesie zmiany D-316. Tak samo loop2 dało passę obok napaści Lasowi — głębiej, który w starej grze rozstrzygała sama walka (D-388: „solved by a streak of 540 game minutes together with two beaten attacks”). Długość passy to liczba wolna (punkt 6).
3. Wygaszanie umiejętności przez mapę (Q3): dane mapy wymieniają wygaszone umiejętności, a na tej mapie postać nie używa ich czynności ani gałęzi, choćby je miała, tak jakby nie stały wśród predyspozycji jej archetypu. Reguła z taką czynnością jest pomijana jak reguła spoza repertuaru (D-126) i w edytorze kopii przejścia ma powód „wygaszone na tej mapie”; karta mapy ma w części „Odbiera” wiersz „gasi: {umiejętność}”, jak karta starej gry. Zmienia to D-120, D-327 i zdania o powodach D-289, D-308 i D-310, jak podaje *Decisions in play*. Dalej, z rozstrzygnięć listy decyzji (`.runs/decisions-list/mapy-maga.md` repozytorium loop2, *Verdicts* V1–V4):
   - wygaszenie odbiera tylko użycie: odkrycie działa na tej mapie jak na każdej (D-119), a „ani gałęzi” obejmuje też bierne skutki wykupionych gałęzi wygaszonej umiejętności, jak w starej grze (`src/sim/focus.ts`: „wygaszenie drzewa zdejmuje jedno i drugie, nie tylko czynności, które ono hoduje”);
   - powód „wygaszone na tej mapie” bierze się z osobnego sprawdzenia mapy przejścia, nie z wyjęcia umiejętności z wiedzy, którą pokazuje edytor (`knownRepertoire` w `src/browser/sim/understanding.ts`), więc odkryta czynność wygaszonej umiejętności nigdy nie ma powodu „jeszcze nieodkryte”;
   - gdy reguła albo komórka panelu ma kilka powodów, stoją w kolejności starej gry, którą D-310 przyjmuje („the order is that of loop”; `whySilent` w `src/sim/focus.ts` starej gry): najpierw „jeszcze nieodkryte: {name}”, potem „gałąź niewykupiona”, na końcu „wygaszone na tej mapie”;
   - wiersze „gasi: {umiejętność}” podają nazwę umiejętności z danych (np. „Rzucanie czaru Płomyk”), każdy w `warning`, za wierszami pułapów, jak `src/components/probe/MapPage.tsx` starej gry; część „Odbiera” stoi też na mapie bez pułapów, gdy ma takie wiersze — dziś mapa bez pułapu nie ma tej części (`capLines` w `src/browser/view/map-lines.ts`; test „a map with no cap has no part „Odbiera”” w `tests/view/maps-screen.test.mjs`).
4. Każda z dwóch map nie odmawia wejścia ani rozwiązania z braku rzeczy, o którą pyta: dane mapy nie dostają warunku wejścia ani warunku rozwiązania, który by tej rzeczy wymagał, ani znacznika ściany (D-448: „A wall never refuses to be entered or solved for the lack of the thing it asks for.”).

## Foundation entries to read, each whole, with their current ranges

- D-386: `foundations/decisions.md:4269-4287`
- D-206: `foundations/decisions.md:3918-3970`
- D-213: `foundations/decisions.md:688-732`
- D-120: `foundations/decisions.md:7914-7958`
- D-140: `foundations/decisions.md:7013-7067`
- D-200: `foundations/decisions.md:7696-7719`
- save-version: `foundations/invariants.md:1048-1057`
- D-289: `foundations/decisions.md:10272-10336`
- D-120, as the foundation step wrote it: `foundations/decisions.md:7914-7958`

## Guidelines, code and tests to read

- `tests/sim/saved-game-spells-cast.test.mjs`
- `guidelines/coding.md`
- `guidelines/coding-saved-game.md`
- `guidelines/testing.md`
- `tests/sim/suppression-reasons.test.mjs:1-40`
- `tests/sim/suppression-reasons.test.mjs:178-191`

An earlier slice's executor (slice 5) saw that `src/browser/sim/saved-game.ts` still admits, for a map run on Martwa strefa, `characterFirst: true` for a character with „Rozbłysk”, and an Otulina up to the ranks' most; what the game now makes there (`characterFirst: false`) loads. Slice 4 added `suppressedOn` and `skillsOn` to `src/browser/sim/understanding.ts`.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/review-slice-9/`.
- Report: `.runs/task-cycles/mapy-maga/reports/slice-9-review-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, its first line `PASS 8b3ce975` or `FAIL 8b3ce975`, with the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return the first line and the report's path.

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

## A rule of this session

Never run `npm test` without a file, or any other full run of the product's test gate: the human asked that the full gate wait for a signal of the day's advisor, which only the orchestrator handles. A focused test runs with `npm test -- <one file>`.
