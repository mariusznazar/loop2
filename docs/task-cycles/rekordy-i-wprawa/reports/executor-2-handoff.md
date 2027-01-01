# Handoff: executor of slice 2

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (work from its root, never from another checkout): `the task worktree`
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slice 2 of the plan alone. Commit your work on the branch your worktree stands on; do not push, do not merge, do not start another slice.
- Base of the slice: `ac5ee845a`
- Frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md` (the passages you need are copied below). Plan: `.runs/task-cycles/rekordy-i-wprawa/plan.md` (your section is copied below). No spec.
- Two questions at start: trust boundary — yes (the saved game readers of `src/browser/sim/`); irreversible operation — no.
- Directory for working copies: `.runs/executor-2/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/executor-2-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except the ones named here.
- The repository is public: no path and no title of a private note in any committed file or commit message. Do not write such a path into your report either.
- Commit messages in English, in the style of `git log`; `git add` by path, never `git add -A`.

## Limits of the user on this computer

- No run of the full set of tests, no run of the whole directories `tests/sim` or `tests/view`, no full gate. GitHub Actions runs them.
- Before any test or build, check that at least 5 GB of memory is free. Tests run in 2 processes (`--test-concurrency=2`).
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script> -- <command>`. Wait for a result with a loop that checks it, never with a fixed sleep.
- Code broken on purpose to try a test runs only with the test that has to catch it.

## Your section of the plan

### Slice 2 — the new numbers in the state, the strict load and the reader

- **Goal:** The game state holds the two records of every character and the two numbers a journey binds at its
  start; „Najdalej” rises during a journey; the strict load reads the new numbers and refuses impossible
  ones; the reader of the characters of an older document gives them. The version number of the save
  does not change here: Slice 12 sets it to 56 after the merge of the main branch. `Character` in `src/browser/sim/types.ts` gets two whole numbers, `farthest` („Najdalej”) and `farthestReturn` („Najdalej z powrotem”), both 0 at creation. `GameJourney` keeps its `farthest` („Najdalej w tej podróży”) and gets two numbers bound at its start and never changed: `practiceFrom`, the character's `farthestReturn` at the start, which is the threshold of practice, and `farthestBefore`, the character's `farthest` at the start.
  „Najdalej” rises in `advanceJourney`, with the journey's own `farthest`, at the end of each span of minutes, so after every call the character's `farthest` is not below the `farthest` of its journey. The strict load checks only what every game state the rules make keeps: each of the four numbers is a whole number from 0 up to the largest safe one; `farthestReturn` is not above `farthest`; `practiceFrom` is not above `farthestBefore`; and the character of the journey, which the team holds, has a `farthest` neither below `farthestBefore` nor below the `farthest` of the journey. It does not compare `practiceFrom` with the character's present `farthestReturn`, which a death may have set to 0, nor the practice of the journey with the distance. In this slice nothing raises „Najdalej z powrotem” and no practice is paid: Slice 4
  brings both, and Slice 8 the closing of a carried journey. The reader of the characters
  (`src/browser/sim/carried-team.ts`) gives a record the document does not hold, or that cannot be read, as 0,
  and where `farthestReturn` is above `farthest` raises `farthest` to it, so that the carried game passes the
  strict load. `guidelines/coding-saved-game.md` names the new checks of one number against another
  in its rule „Odmowa zamiast wyjątku” and the two numbers bound at the start in its section
  „Podróż po wczytaniu”. The new shape is made in two slices: the code with its own test of whole games made by the game, then the kept documents and the older tests that read them. So the slice leaves failing every test that reads
  `tests/sim/saved-game-fixture.mjs` or compares a whole created character, which Slice 3 makes pass:
  `tests/sim/team.test.mjs`, `tests/sim/saved-game.test.mjs`, `tests/sim/saved-game-journey.test.mjs`,
  `tests/sim/saved-game-camp.test.mjs`, `tests/sim/saved-game-dish.test.mjs`, `tests/sim/saved-game-extracted-here.test.mjs`,
  `tests/sim/saved-game-fed.test.mjs`, `tests/sim/saved-game-fight.test.mjs`, `tests/sim/saved-game-functions.test.mjs`,
  `tests/sim/saved-game-made-here.test.mjs`, `tests/sim/saved-game-meal.test.mjs`, `tests/sim/saved-game-waiting.test.mjs`,
  `tests/sim/journey-size.test.mjs`, `tests/sim/enchanted-piece.test.mjs`, `tests/sim/furnace-walk.test.mjs`,
  `tests/sim/carried-fields.test.mjs`, the files `tests/sim/carried-fields-26.test.mjs` to
  `tests/sim/carried-fields-52.test.mjs`, `tests/sim/carried-functions.test.mjs`, `tests/sim/carried-journey.test.mjs`,
  `tests/sim/carried-save.test.mjs`, the files `tests/sim/carried-sweep-1.test.mjs` to `tests/sim/carried-sweep-4.test.mjs`, `tests/sim/carried-versions.test.mjs`,
  `tests/sim/carried-version-groups.test.mjs` and `tests/sim/carried-waiting-loop.test.mjs`. The slice may be made beside
  no other slice: every later one reads the new fields.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/game.ts` · `src/browser/sim/journey.ts` · `src/browser/sim/carried-team.ts` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game-records.test.mjs` · `tests/sim/carried-team.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:25-28` To do, item 1 · `.runs/task-cycles/rekordy-i-wprawa/task.md:37-40` To do, item 5 · `.runs/task-cycles/rekordy-i-wprawa/task.md:61-61` To do, item 11 ·
  `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` ·
  `src/browser/sim/saved-game.ts:140-165` SAVED_GAME_VERSION and SavedGame · `src/browser/sim/saved-game.ts:857-918` team · `src/browser/sim/saved-game.ts:1900-1925` JOURNEY_KEYS · `src/browser/sim/saved-game.ts:2300-2345` journeyOf · `src/browser/sim/saved-game.ts:2778-2945` game ·
  `tests/sim/journey-fixture.mjs` ·
  `foundations/decisions.md:4130-4180` D-206 · `foundations/decisions.md:4450-4508` D-212 · `foundations/decisions.md:709-781` D-213 · `foundations/decisions.md:17699-17712` D-1166 ·
  Foundation entries, rows 2 and 6 ·
  `foundations/invariants.md:1088-1096` save-version · `foundations/invariants.md:1438-1446` saved-game-reader · `foundations/invariants.md:215-225` simulation-isolation · `foundations/invariants.md:1498-1506` function-and-file-size
- **Model:** same — one shape read and written in five files, with the checks of a trust boundary
- **Risk:** trust boundary — the saved game document that `src/browser/sim/saved-game.ts` and `src/browser/sim/carried-team.ts` read
- **Checks:** the failing test comes first, in `tests/sim/saved-game-records.test.mjs`: a game made by the game
  itself (a created character, a journey started and passed minute by minute, paused, after a death, after
  „Zakończ”) saves and loads with the same numbers, a new character has 0 and 0, „Najdalej” follows the journey at
  once and stays after „Zakończ” and a death, and each impossible number and each key left out is
  refused as `shape`, each refusal seen failing once with its check removed. Then `npm run build` and
  `node --test --test-concurrency=2 tests/sim/saved-game-records.test.mjs tests/sim/carried-team.test.mjs tests/sim/journey-pace.test.mjs tests/sim/journey-run.test.mjs`;
  `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, whose only errors may be the broken quotations and the missing test that Slice 1 left.
  The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 1 · Foundation entries, rows 2 and 6

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — new decision — Which records of its journeys does a character keep? — D-1531
- Foundation entries, row 6 — D-206 — both records are carried — D-206 — D-206 (unchanged: the new sentence stands in D-1531)

## Entries the foundation step wrote for the rows of the plan

- row 2: D-1531

## Current ranges of the foundation entries it names

Where these differ from the ranges in the plan, these hold.

- `foundations/decisions.md:709-782` D-213
- `foundations/decisions.md:4130-4181` D-206
- `foundations/decisions.md:4450-4509` D-212
- `foundations/decisions.md:17714-17728` D-1166
- `foundations/decisions.md:18012-18030` D-1531
- `foundations/invariants.md:215-226` simulation-isolation
- `foundations/invariants.md:1088-1097` save-version
- `foundations/invariants.md:1438-1447` saved-game-reader
- `foundations/invariants.md:1498-1507` function-and-file-size

## Passages of the task it names

#### task.md:25-28

1. **Dwa rekordy każdej postaci.**
   - „Najdalej” to największa odległość od obozu kafelka, na którym postać kiedykolwiek stała w podróży. Rośnie od razu w trakcie podróży i zostaje po każdym jej końcu: po powrocie, śmierci, „Zakończ”, „Restart” i wyzerowaniu gry, po którym postać zostaje.
   - „Najdalej z powrotem” to największe „Najdalej w tej podróży” z podróży, z których postać wróciła do obozu. Rośnie w minucie powrotu.
   - Nowa postać ma obie liczby równe 0.
#### task.md:37-40

5. **Nowa wersja gry i wyzerowanie gry.**
   - Podróż, która trwa, gdy nowa wersja gry przenosi zapis, kończy się jak powrót także dla rekordów i wprawy: oba rekordy się liczą, a wprawa jest wypłacona jak w punkcie 3. Postacie zachowują oba rekordy. Zdanie „Podróż zakończyła się bezpiecznym powrotem do obozu.” zostaje bez dopisku.
   - Wyzerowanie gry, które zamyka podróż, nie daje wprawy ani „Najdalej z powrotem”.
   - Wyzerowanie samych „Map” nie kasuje rekordów. „Postacie” kasują je razem z postaciami.
#### task.md:61-61

11. **Numer wersji zapisu** rośnie do następnego. Postacie ze starszego zapisu zaczynają od 0 i 0, a podróż, która w nim trwa, kończy się jak powrót: liczy oba rekordy i wypłaca całą zebraną w niej wprawę, także tę z kafelka obozu, bo starszy zapis nie mówi, gdzie ją zebrano. Podróż już zakończona, ale niezamknięta, nie daje ani rekordu, ani wprawy.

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
