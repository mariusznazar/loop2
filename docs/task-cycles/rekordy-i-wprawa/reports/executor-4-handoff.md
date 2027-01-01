# Handoff: executor of slice 4

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (work from its root, never from another checkout): `.runs/wt-slice-4`
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slice 4 of the plan alone. Commit your work on the branch your worktree stands on; do not push, do not merge, do not start another slice.
- Base of the slice: `0c5b56a1c`
- Frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md` (the passages you need are copied below). Plan: `.runs/task-cycles/rekordy-i-wprawa/plan.md` (your section is copied below). No spec.
- Two questions at start: trust boundary — yes (the saved game readers of `src/browser/sim/`); irreversible operation — no.
- Directory for working copies: `.runs/executor-4/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/executor-4-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except the ones named here.
- The repository is public: no path and no title of a private note in any committed file or commit message. Do not write such a path into your report either.
- Commit messages in English, in the style of `git log`; `git add` by path, never `git add -A`.

## Limits of the user on this computer

- No run of the full set of tests, no run of the whole directories `tests/sim` or `tests/view`, no full gate. GitHub Actions runs them.
- Before any test or build, check that at least 5 GB of memory is free. Tests run in 2 processes (`--test-concurrency=2`).
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script> -- <command>`. Wait for a result with a loop that checks it, never with a fixed sleep.
- Code broken on purpose to try a test runs only with the test that has to catch it.

## Your worktree

It is a side worktree of the task on the branch `slice/rekordy-4`, made for your slice beside other executors. It has no dependencies yet: first run `npm ci` in it through the shared queue. Commit on that branch; the orchestrator moves your commits to the task branch. Do not touch the task worktree or another side worktree.

## Your section of the plan

### Slice 4 — the practice beyond the threshold, the payment of a return and the zeroing by a death

- **Goal:** The rules of the records and of the practice hold in the simulation. The practice of a minute enters the journey only when the tile the character stands on at the end of that minute's effects is farther from the camp than `practiceFrom`; otherwise `practice` stays as it stood before the minute. So the saved `practice` of a journey always equals what a return pays, on the screen and in the window too. The rule stands in the new file `src/browser/sim/journey-records.ts`, and `passMinutes` of `src/browser/sim/game.ts` calls it for a journey once a minute, after the minute is finished and before the next one begins; it reads the tile the character stood on when the effect came, since an activity that moves it gives no practice. A
  blow or a dodge of a fight counts by the same rule. In the minute of the return the practice of the journey
  is paid once to its character and its „Najdalej z powrotem” rises to the `farthest` of the journey
  where that is larger; a death, „Zakończ” and „Restart” before the return pay nothing, and the practice stays in the
  journey for its screen. What Slice 2 brought: `Character` in `src/browser/sim/types.ts` gets two whole numbers, `farthest` („Najdalej”) and `farthestReturn` („Najdalej z powrotem”), both 0 at creation. `GameJourney` keeps its `farthest` („Najdalej w tej podróży”) and gets two numbers bound at its start and never changed: `practiceFrom`, the character's `farthestReturn` at the start, which is the threshold of practice, and `farthestBefore`, the character's `farthest` at the start. „Najdalej” rises in `advanceJourney`, with the journey's own `farthest`, at the end of each span of minutes, so after every call the character's `farthest` is not below the `farthest` of its journey. A death that takes all the
  practice of a character sets its `farthestReturn` to 0 and leaves `farthest`, in `teamAfterDeath` of
  `src/browser/sim/resurrection.ts`, which the map run, the loop and the journey share; a death after which the practice stays, and that
  of a character with none, changes no record. A change of the program on the way changes none of this.
  The revealing events of lighting and kindling read the effect itself, the fire that burns after the minute and did not before, and no longer the growth of the practice; `practised` of `src/browser/sim/revealing-events.ts` goes away. The new file `src/browser/sim/journey-records.ts` holds pure functions and gets its
  entry in the table of files of `guidelines/coding-simulation-module.md`; `src/browser/sim/game.ts` stands at 774 of the 800 lines
  of code a file may have and grows here by about 8, so nothing is moved out of it. The main branch will
  bring a change of the same place of `passMinutes`, which counts the farthest tile after every
  minute in another way, so the call added here is one statement beside that one. The slice may be made beside Slices 3, 5, 6 and 7.
  It leaves the „Restart” of a journey with the skills of the journey, and the quotations of D-200 in
  `tests/sim/journey-run.test.mjs`, to Slice 9. Two cases of `tests/sim/journey-run.test.mjs` fail since Slice 2 because they expect the characters of the start while „Najdalej” now rises (near lines 93 and 169; the same assertion near lines 211 and 241 passes only while the character stays at the camp): they expect the new records.
- **Change:** `src/browser/sim/journey-records.ts` · `src/browser/sim/game.ts` · `src/browser/sim/journey.ts` · `src/browser/sim/resurrection.ts` · `src/browser/sim/revealing-events.ts` · `guidelines/coding-simulation-module.md` · `tests/sim/journey-practice.test.mjs` · `tests/sim/journey-discoveries.test.mjs` · `tests/sim/journey-run.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:25-36` To do, items 1-4 · `.runs/task-cycles/rekordy-i-wprawa/task.md:117-133` Context ·
  `guidelines/coding.md` · `guidelines/testing.md` ·
  `src/browser/sim/run.ts:265-545` the landings of an activity, where practice is added · `src/browser/sim/run.ts:763-830` finishMinute ·
  `src/browser/sim/types.ts:845-970` OutingRun to GameJourney · `src/browser/sim/types.ts:1063-1110` Character ·
  `src/browser/sim/skills.ts:290-373` targetItem to paidPractice ·
  `src/browser/sim/journey-tiles.ts:195-214` tilesToCamp and journeyStanding ·
  `src/browser/sim/understanding.ts:845-983` discover ·
  `tests/sim/journey-fixture.mjs` · `tests/sim/furnace-discovery.test.mjs` ·
  `tests/sim/team.test.mjs:386-433` the tests of a death that takes everything ·
  `foundations/decisions.md:7322-7340` D-190 · `foundations/decisions.md:8716-8729` D-193 · `foundations/decisions.md:8731-8747` D-194 · `foundations/decisions.md:8991-9024` D-489 · `foundations/decisions.md:7574-7589` D-1010 · `foundations/decisions.md:17699-17712` D-1166 ·
  Foundation entries, rows 1-5 ·
  `foundations/invariants.md:1118-1126` death-settled-once · `foundations/invariants.md:1638-1646` journey-tiles · `foundations/invariants.md:1388-1396` loop-practice-payment · `foundations/invariants.md:568-576` minute-span-split · `foundations/invariants.md:215-225` simulation-isolation · `foundations/invariants.md:1618-1626` simulation-import-cycles · `foundations/invariants.md:1498-1506` function-and-file-size ·
  `foundations/glossary.md:211-215` practice · `foundations/glossary.md:236-240` resurrection · `foundations/glossary.md:461-465` journey
- **Model:** same — the rule reaches the shared minute of map runs and journeys, the death and the discoveries
- **Risk:** none
- **Checks:** the failing tests come first. `tests/sim/journey-practice.test.mjs` holds the test of the invariant
  `journey-practice` (Foundation entries, row 4) over journeys that end by a return, a death, „Zakończ” and
  „Restart”, with the expected sum counted by the test from the effects and the tiles the events of the minutes give; then a threshold of 0 with the camp tile, a tile at the threshold and one beyond
  it, on the way out and back, a blow of a fight built in the state, the next journey with a raised threshold, a change of the
  program on the way, one span and the same span minute by minute, and the zeroing by a death of a journey,
  a map run and a loop. `tests/sim/journey-discoveries.test.mjs` shows that a fire lit, struck or brought by the lantern nearer than
  the threshold reveals what it reveals beyond it. Then `npm run build` and
  `node --test --test-concurrency=2 tests/sim/journey-practice.test.mjs tests/sim/journey-discoveries.test.mjs tests/sim/journey-run.test.mjs tests/sim/journey-pace.test.mjs tests/sim/death.test.mjs`,
  then `node --test --test-concurrency=2 tests/sim/loop.test.mjs tests/sim/skills.test.mjs tests/sim/furnace-discovery.test.mjs tests/sim/mushrooms-with-berries.test.mjs tests/sim/import-cycles.test.mjs`,
  which show that map runs and loops pay as before; `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, whose only errors may be the broken quotations Slice 1 left;
  through the shared queue `python -B -m unittest tests.quality.test_function_and_file_size` or, where that form does not run,
  `npm test -- tests/quality/test_function_and_file_size.py`.
  The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 2 · Foundation entries, rows 1-5

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — new decision, its identifier from D-1530 on — What does a journey pay, and what does its end cost? — D-1530
- Foundation entries, row 2 — new decision — Which records of its journeys does a character keep? — D-1531
- Foundation entries, row 3 — new decision — What does a change of the program during a journey do to its result? — D-1532
- Foundation entries, row 4 — `journey-practice` — journey-practice
- Foundation entries, row 5 — D-190 — a death that takes all practice also zeroes „Najdalej z powrotem” — D-190

## Entries the foundation step wrote for the rows of the plan

- row 1: D-1530
- row 2: D-1531
- row 3: D-1532
- row 4: journey-practice
- row 5: D-190

## Current ranges of the foundation entries it names

Where these differ from the ranges in the plan, these hold.

- `foundations/decisions.md:7327-7350` D-190
- `foundations/decisions.md:7583-7599` D-1010
- `foundations/decisions.md:8725-8739` D-193
- `foundations/decisions.md:8740-8757` D-194
- `foundations/decisions.md:8854-8872` D-200
- `foundations/decisions.md:8998-9032` D-489
- `foundations/decisions.md:17714-17728` D-1166
- `foundations/decisions.md:17993-18011` D-1530
- `foundations/decisions.md:18012-18030` D-1531
- `foundations/decisions.md:18031-18045` D-1532
- `foundations/invariants.md:215-226` simulation-isolation
- `foundations/invariants.md:568-577` minute-span-split
- `foundations/invariants.md:1118-1127` death-settled-once
- `foundations/invariants.md:1388-1397` loop-practice-payment
- `foundations/invariants.md:1498-1507` function-and-file-size
- `foundations/invariants.md:1618-1627` simulation-import-cycles
- `foundations/invariants.md:1638-1647` journey-tiles
- `foundations/invariants.md:1648-1657` journey-practice

## Passages of the task it names

#### task.md:25-36

1. **Dwa rekordy każdej postaci.**
   - „Najdalej” to największa odległość od obozu kafelka, na którym postać kiedykolwiek stała w podróży. Rośnie od razu w trakcie podróży i zostaje po każdym jej końcu: po powrocie, śmierci, „Zakończ”, „Restart” i wyzerowaniu gry, po którym postać zostaje.
   - „Najdalej z powrotem” to największe „Najdalej w tej podróży” z podróży, z których postać wróciła do obozu. Rośnie w minucie powrotu.
   - Nowa postać ma obie liczby równe 0.
2. **Zerowanie.** Śmierć, która kasuje całą wprawę postaci, ustawia „Najdalej z powrotem” na 0, a „Najdalej” zostawia. Tak samo działa taka śmierć w podróży, w ręcznym przejściu mapy i w pętli. Śmierć, po której wprawa zostaje, rekordów nie zmniejsza.
3. **Wprawa z podróży.**
   - Powrót do obozu wypłaca postaci wprawę za te czynności, które dały efekt na kafelku dalej od obozu niż jej „Najdalej z powrotem” na początku tej podróży, w drodze tam i z powrotem. Liczy się kafelek, na którym postać stoi w chwili efektu, a nie cel czynności. Liczą się te same czynności co na mapie, także ciosy i uniki w walce.
   - Kafelek w odległości równej progowi się nie liczy. Przy progu 0 liczy się wszystko poza kafelkiem obozu.
   - Śmierć, „Zakończ” i „Restart” przed powrotem nie dają żadnej wprawy.
   - Następna podróż, także po „Restart”, bierze próg z rekordu, jaki postać ma w chwili wyruszenia.
   - Czynność zrobiona bliżej niż próg odkrywa nowe rzeczy i drzewa umiejętności tak samo jak dziś, choć wprawy nie daje.
4. **Zmiana programu w trakcie podróży** nie zmienia ani rekordów, ani wprawy, ani łupu.
#### task.md:117-133

## Context

- Cel w planie: „Postać ma „Najdalej” i „Najdalej z powrotem” w Siedzibie i tam, skąd wysyła się ją w podróż, a powrót płaci wprawę tylko za to, co zrobiła dalej niż ten drugi rekord.”
- Definicja projektu, „In scope”, punkty 10, 17, 18, 30 i 33.
- Kierunek Mariusza: najpierw mechanika i podstawowe przykłady, bez komplikowania.
- Wzór wyglądu pasa i strony podróży: `a file in the author's private notes`, wybrany przez Mariusza; liczby są przykładowe.
- Zachowanie gry odczytane 2027-01-01 z gałęzi `task/pierwsza-podroz`, commit `300cfd0d3`. Zadanie 6 (porządek) może przesunąć miejsca w kodzie, więc cykl szuka ich po zachowaniu:
  - „Najdalej w tej podróży” liczy i zapisuje już gra, po każdej minucie;
  - podróż zbiera dziś wprawę za każdą czynność, bez względu na odległość, i nigdy jej nie wypłaca;
  - gra poznaje niektóre odkrycia po tym, że w danej minucie wzrosła zebrana wprawa (`practised` w `src/browser/sim/revealing-events.ts`). Samo niedoliczenie wprawy bliżej niż próg zgubiłoby te odkrycia, stąd ostatni podpunkt „To do” 3;
  - śmierć w podróży, w przejściu mapy i w pętli rozlicza jedna wspólna zasada (`teamAfterDeath` w `src/browser/sim/resurrection.ts`);
  - podróż zamyka i nowa wersja gry, i wyzerowanie gry; dziś oba bez wprawy.
- Okno końca porównuje podróż z rekordami sprzed niej, a rekordy postaci są już wtedy podniesione.
- Zadanie podnosi numer wersji zapisu, więc nie idzie naraz z żadnym innym, które go podnosi, w tym z zadaniem 8. Przepis: `guidelines/coding-saved-game.md`, „Wersja podnoszona razem z kształtem”.
- Zadanie zmienia, jak gra się toczy, ale nie dodaje mapy, więc przed scaleniem nie ma pomiaru.
- Po tym zadaniu gra nie poznaje żadnego odkrycia po wzroście zebranej wprawy, tylko po samym skutku czynności; termin w tabeli „Znane powtórzenia” w `ramy_mechanik_loop2.md` (doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza).
- Nowe decyzje tego zadania biorą numery od D-1530 do D-1549.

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
