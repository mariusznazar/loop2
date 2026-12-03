# Handoff — executor of slice 8, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`; the base of your slice: `7f110de17555569552f18c387b775bea47dc1cef`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; read a file it names only when the step or variant that names it comes.
- Your stage: make slice 8 of the plan and nothing of any other slice; commit your work by path on the task branch; return before review.
- The frozen task: `.runs/task-cycles/mapy-maga/task.md`; the reviewed spec: `.runs/task-cycles/mapy-maga/spec.md`; the plan: `.runs/task-cycles/mapy-maga/plan.md`. Read of them the passages copied below.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (slice 9).
- Irreversible operation: no.

## Your slice, word for word from the plan

### Slice 8 — The card names what the map suppresses

- **Goal:** the lines of the part „Odbiera” of the card of a map, which `capLines` in `src/browser/view/map-lines.ts` gives, hold after the lines of the caps one line „gasi: {umiejętność}” for each skill the map's data suppress, in the order of the data, with the skill's name from the data (such as „gasi: Rzucanie czaru Płomyk”), each in `warning` (D-327 as changed, row 5; *To do* 3, fourth bullet), so the card draws „Odbiera” also on a map with no cap that has such lines. The card already draws the part whenever the function gives a line, so `src/browser/view/map-card.tsx` stays as it is, and the function keeps its name, its doc comment saying what it now gives. No map, skill or archetype is named in the view's code (invariant content-identifiers). The failing test comes first, in `tests/view/map-lines.test.mjs` beside the case of the caps, on Martwa strefa from the game's data and on a map with caps and a suppressed skill; the test file changes by search within the lines its *Read* names. The case of `tests/view/maps-screen.test.mjs` „a map with no cap has no part „Odbiera”” stays as it stands: its map holds neither a cap nor a suppressed skill.
- **Change:** `src/browser/view/map-lines.ts` · `tests/view/map-lines.test.mjs`
- **Read:** `tests/view/map-lines.test.mjs:1-30` · `tests/view/map-lines.test.mjs:436-455` · `.runs/task-cycles/mapy-maga/task.md:30-34` To do, item 3 · `.runs/task-cycles/mapy-maga/task.md:225-225` Settlements to record, row 5 · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `foundations/decisions.md:10761-10808` D-327 · Foundation entries row D-327
- **Model:** same — its reading stands near the limit of reading (the styleguide and the testing guidelines whole), which the smallest class has the least room for.
- **Risk:** none
- **Checks:** `npm test -- tests/view/map-lines.test.mjs` (the new case written first, failing on the base of the slice) · `npm test -- tests/view/maps-screen.test.mjs` · `npm test -- tests/sim/rules.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Foundation entries row D-327

Rows of the task's *Settlements to record* that the section above names:
- row 5 — Karta mapy ma w części „Odbiera” wiersz „gasi: {umiejętność}”, jak karta starej gry. (written in D-327, see its range below)

## Passages your *Read* names, word for word


`.runs/task-cycles/mapy-maga/task.md:30-34` To do, item 3:

3. Wygaszanie umiejętności przez mapę (Q3): dane mapy wymieniają wygaszone umiejętności, a na tej mapie postać nie używa ich czynności ani gałęzi, choćby je miała, tak jakby nie stały wśród predyspozycji jej archetypu. Reguła z taką czynnością jest pomijana jak reguła spoza repertuaru (D-126) i w edytorze kopii przejścia ma powód „wygaszone na tej mapie”; karta mapy ma w części „Odbiera” wiersz „gasi: {umiejętność}”, jak karta starej gry. Zmienia to D-120, D-327 i zdania o powodach D-289, D-308 i D-310, jak podaje *Decisions in play*. Dalej, z rozstrzygnięć listy decyzji (`.runs/decisions-list/mapy-maga.md` repozytorium loop2, *Verdicts* V1–V4):
   - wygaszenie odbiera tylko użycie: odkrycie działa na tej mapie jak na każdej (D-119), a „ani gałęzi” obejmuje też bierne skutki wykupionych gałęzi wygaszonej umiejętności, jak w starej grze (`src/sim/focus.ts`: „wygaszenie drzewa zdejmuje jedno i drugie, nie tylko czynności, które ono hoduje”);
   - powód „wygaszone na tej mapie” bierze się z osobnego sprawdzenia mapy przejścia, nie z wyjęcia umiejętności z wiedzy, którą pokazuje edytor (`knownRepertoire` w `src/browser/sim/understanding.ts`), więc odkryta czynność wygaszonej umiejętności nigdy nie ma powodu „jeszcze nieodkryte”;
   - gdy reguła albo komórka panelu ma kilka powodów, stoją w kolejności starej gry, którą D-310 przyjmuje („the order is that of loop”; `whySilent` w `src/sim/focus.ts` starej gry): najpierw „jeszcze nieodkryte: {name}”, potem „gałąź niewykupiona”, na końcu „wygaszone na tej mapie”;
   - wiersze „gasi: {umiejętność}” podają nazwę umiejętności z danych (np. „Rzucanie czaru Płomyk”), każdy w `warning`, za wierszami pułapów, jak `src/components/probe/MapPage.tsx` starej gry; część „Odbiera” stoi też na mapie bez pułapów, gdy ma takie wiersze — dziś mapa bez pułapu nie ma tej części (`capLines` w `src/browser/view/map-lines.ts`; test „a map with no cap has no part „Odbiera”” w `tests/view/maps-screen.test.mjs`).

`.runs/task-cycles/mapy-maga/task.md:225-225` Settlements to record, row 5:

| 5 | Karta mapy ma w części „Odbiera” wiersz „gasi: {umiejętność}”, jak karta starej gry. | sentence of D-327 | Q3, odpowiedź „30 a”; *Not chosen* pod Q3 (droga c — bez wiersza „gasi:”) | czy i gdzie karta mówi o wygaszeniu; czy D-327 dalej wylicza brak „gasi:” wśród odejść od starej karty |

## Foundation entries to read, each whole, with their current ranges

- D-327: `foundations/decisions.md:10805-10859`
- D-327, as the foundation step wrote it: `foundations/decisions.md:10805-10859`

## Guidelines, code and tests to read

- `tests/view/map-lines.test.mjs:1-30`
- `tests/view/map-lines.test.mjs:436-455`
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `guidelines/styleguide-browser-view.md`
- `guidelines/testing.md`

On your base the foundation check reports one error, `tests/sim/suppression-reasons.test.mjs:185` (a quotation of D-289 that does not begin a sentence); a later slice owns it, so leave that file.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/executor-8/`.
- Report: `.runs/task-cycles/mapy-maga/reports/executor-8-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with each check's command and exit code, your own-work check, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status, your commits, a one-line check result and the report's path.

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

Never run `npm test` without a file, or any other full run of the product's test gate: the human asked that the full gate wait for a signal of the day's advisor, which only the orchestrator handles. A focused test runs with `npm test -- <one file>`, as your slice's *Checks* give.
