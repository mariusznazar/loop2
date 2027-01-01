# Handoff: executor of slice 8

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (work from its root, never from another checkout): `.runs/wt-slice-8`
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slice 8 of the plan alone. Commit your work on the branch your worktree stands on; do not push, do not merge, do not start another slice.
- Base of the slice: `2efc9e328`
- Frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md` (the passages you need are copied below). Plan: `.runs/task-cycles/rekordy-i-wprawa/plan.md` (your section is copied below). No spec.
- Two questions at start: trust boundary — yes (the saved game readers of `src/browser/sim/`); irreversible operation — no.
- Directory for working copies: `.runs/executor-8/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/executor-8-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except the ones named here.
- The repository is public: no path and no title of a private note in any committed file or commit message. Do not write such a path into your report either.
- Commit messages in English, in the style of `git log`; `git add` by path, never `git add -A`.

## Limits of the user on this computer

- No run of the full set of tests, no run of the whole directories `tests/sim` or `tests/view`, no full gate. GitHub Actions runs them.
- Before any test or build, check that at least 5 GB of memory is free. Tests run in 2 processes (`--test-concurrency=2`).
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script> -- <command>`. Wait for a result with a loop that checks it, never with a fixed sleep.
- Code broken on purpose to try a test runs only with the test that has to catch it.

## Your worktree

It is a side worktree of the task on the branch `slice/rekordy-8`, made for your slice beside other executors. It has no dependencies yet: first run `npm ci` in it through the shared queue. Commit on that branch; the orchestrator moves your commits to the task branch. Do not touch the task worktree or another side worktree.

The main branch was merged into the task branch after the plan was written (the attacks of the lands on a journey), so the line ranges of code and tests the plan gives may have moved; find the places by their names.

## Your section of the plan

### Slice 8 — the journey closed by the carrying and by the reset

- **Goal:** A new version of the game ends a going journey as a return for the records and the practice too, and a reset
  does not. A going journey of any carried document is closed as a return: its character's „Najdalej” rises to the distance the journey reached, its „Najdalej z powrotem” likewise, and the practice the document holds at the journey is paid whole. No version is compared: a document from before this change holds the practice of every tile, the camp tile included, and that is the one exception the task names. A record the document does not hold reads as 0, and a value that cannot be read as 0 too; a `farthestReturn` above `farthest` raises `farthest` to it, so that the strict load admits the carried game. `closedOutings` of `src/browser/sim/closed-outings.ts`, which the carrying and the reset share, is told by its caller which of the two closes the journey: the carrying pays the practice and raises „Najdalej z powrotem”, the reset does neither. „Najdalej” needs nothing at a reset, since it rose during the journey. A journey that ended and was not closed gives neither record
  nor practice, and a death nobody settled is settled first, with its zeroing. The
  practice paid counts where the trees of a carried character are judged, and a skill of the
  practice that today's data no longer hold is named as lost as it is for a loop. The practice of a character that was itself lost is paid to
  nobody. The sentence „Podróż zakończyła się bezpiecznym powrotem do obozu.” stays as it is. A reset of „Mapy” alone leaves
  both records; „Postacie” and „Wszystko” take them with the characters. What earlier slices brought: `Character` in `src/browser/sim/types.ts` gets two whole numbers, `farthest` („Najdalej”) and `farthestReturn` („Najdalej z powrotem”), both 0 at creation. `GameJourney` keeps its `farthest` („Najdalej w tej podróży”) and gets two numbers bound at its start and never changed: `practiceFrom`, the character's `farthestReturn` at the start, which is the threshold of practice, and `farthestBefore`, the character's `farthest` at the start.
  Slice 4 put the raising of „Najdalej z powrotem” and the rule of what counts in
  `src/browser/sim/journey-records.ts`; this slice uses it. In the table of `tests/sim/carried-fields-fixture.mjs` the practice
  and the `farthest` of a journey become carried. The quotations of D-546 in the three test files below get its new words
  (Foundation entries, row 7). The slice may be made beside Slices 5, 6, 7, 9 and 10. The test `tests/sim/journey-practice.test.mjs` does not yet cover the end of a journey by the carrying of the saved game state, which the invariant `journey-practice` names: add that case to `tests/sim/carried-journey.test.mjs`, with its line `invariant: journey-practice`, over a journey begun after this change.
- **Change:** `src/browser/sim/closed-outings.ts` · `src/browser/sim/carried-closing.ts` · `src/browser/sim/carried-outings.ts` · `src/browser/sim/carried-save.ts` · `src/browser/sim/reset-scope.ts` · `tests/sim/carried-fields-fixture.mjs` · `tests/sim/carried-journey.test.mjs` · `tests/sim/closed-outings.test.mjs` · `tests/sim/reset-scope.test.mjs` · `tests/sim/carried-versions.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:37-40` To do, item 5 · `.runs/task-cycles/rekordy-i-wprawa/task.md:61-61` To do, item 11 · `.runs/task-cycles/rekordy-i-wprawa/task.md:102-109` Questions to settle, 5 and 6 · `.runs/task-cycles/rekordy-i-wprawa/task.md:182-182` Settlements to record, 5 ·
  `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` ·
  `tests/sim/carried-versions.test.mjs:1-120` the head and its imports · `tests/sim/carried-versions.test.mjs:1430-1560` the documents of versions 50 to 52 ·
  `src/browser/sim/types.ts:940-970` GameJourney · `src/browser/sim/skills.ts:325-373` practiced to paidPractice ·
  `foundations/decisions.md:4130-4180` D-206 · `foundations/decisions.md:709-781` D-213 · `foundations/decisions.md:4571-4590` D-402 · `foundations/decisions.md:4623-4634` D-545 · `foundations/decisions.md:17783-17794` D-1450 · `foundations/decisions.md:17796-17809` D-1451 ·
  Foundation entries, rows 1-2, and Foundation entries, rows 6-8 ·
  `foundations/invariants.md:1438-1446` saved-game-reader · `foundations/invariants.md:1088-1096` save-version · `foundations/invariants.md:1118-1126` death-settled-once
- **Model:** same — the closing is shared by two callers that now differ, over the reader of older documents
- **Risk:** trust boundary — the saved game documents that `src/browser/sim/carried-outings.ts`, `src/browser/sim/carried-closing.ts` and `src/browser/sim/carried-save.ts` read
- **Checks:** the failing tests come first, in `tests/sim/carried-journey.test.mjs` and `tests/sim/closed-outings.test.mjs`: a going journey of the documents of versions
  50, 51 and 52 and of the current one pays and raises both records; one returned, one dead and settled and one dead and not settled do not; a journey whose
  character is lost; practice and a distance that cannot be read; a rank kept because the paid practice reaches its tier; and in
  `tests/sim/reset-scope.test.mjs` a reset of „Mapy” with a going journey, with no practice, no return record and „Najdalej” as it rose. Then `npm run build` and
  `node --test --test-concurrency=2 tests/sim/carried-journey.test.mjs tests/sim/closed-outings.test.mjs tests/sim/reset-scope.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-team.test.mjs`, then
  through the shared queue
  `node --test --test-concurrency=2 tests/sim/carried-fields.test.mjs tests/sim/carried-fields-50.test.mjs tests/sim/carried-fields-51.test.mjs tests/sim/carried-fields-52.test.mjs tests/sim/carried-version-groups.test.mjs tests/sim/carried-outings.test.mjs tests/sim/carried-save.test.mjs tests/sim/carried-trees.test.mjs tests/sim/carried-waiting-loop.test.mjs`;
  `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, whose only errors may be the broken quotations of D-200 that Slice 9 repairs. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 3 · Slice 4 · Foundation entries, rows 1-2, and Foundation entries, rows 6-8

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — new decision, its identifier from D-1530 on — What does a journey pay, and what does its end cost? — D-1530
- Foundation entries, row 2 — new decision — Which records of its journeys does a character keep? — D-1531
- Foundation entries, row 6 — D-206 — both records are carried — D-206 — D-206 (unchanged: the new sentence stands in D-1531)
- Foundation entries, row 7 — D-546 — a carried journey pays its practice and raises both records; the exception of an older save — D-546
- Foundation entries, row 8 — D-402 — a reset of „Mapy” alone leaves both records — D-402 — D-402 (unchanged: the new sentence stands in D-1531)

## Entries the foundation step wrote for the rows of the plan

- row 1: D-1530
- row 2: D-1531
- row 6: D-206 (unchanged: the new sentence stands in D-1531)
- row 7: D-546
- row 8: D-402 (unchanged: the new sentence stands in D-1531)

## Current ranges of the foundation entries it names

Where these differ from the ranges in the plan, these hold.

- `foundations/decisions.md:709-782` D-213
- `foundations/decisions.md:4130-4181` D-206
- `foundations/decisions.md:4571-4591` D-402
- `foundations/decisions.md:4623-4635` D-545
- `foundations/decisions.md:4636-4660` D-546
- `foundations/decisions.md:8856-8874` D-200
- `foundations/decisions.md:17804-17816` D-1450
- `foundations/decisions.md:17817-17831` D-1451
- `foundations/decisions.md:18053-18071` D-1530
- `foundations/decisions.md:18072-18090` D-1531
- `foundations/invariants.md:1088-1097` save-version
- `foundations/invariants.md:1118-1127` death-settled-once
- `foundations/invariants.md:1438-1447` saved-game-reader
- `foundations/invariants.md:1648-1657` journey-practice

## Passages of the task it names

#### task.md:37-40

5. **Nowa wersja gry i wyzerowanie gry.**
   - Podróż, która trwa, gdy nowa wersja gry przenosi zapis, kończy się jak powrót także dla rekordów i wprawy: oba rekordy się liczą, a wprawa jest wypłacona jak w punkcie 3. Postacie zachowują oba rekordy. Zdanie „Podróż zakończyła się bezpiecznym powrotem do obozu.” zostaje bez dopisku.
   - Wyzerowanie gry, które zamyka podróż, nie daje wprawy ani „Najdalej z powrotem”.
   - Wyzerowanie samych „Map” nie kasuje rekordów. „Postacie” kasują je razem z postaciami.
#### task.md:61-61

11. **Numer wersji zapisu** rośnie do następnego. Postacie ze starszego zapisu zaczynają od 0 i 0, a podróż, która w nim trwa, kończy się jak powrót: liczy oba rekordy i wypłaca całą zebraną w niej wprawę, także tę z kafelka obozu, bo starszy zapis nie mówi, gdzie ją zebrano. Podróż już zakończona, ale niezamknięta, nie daje ani rekordu, ani wprawy.
#### task.md:102-109

- 5. Czy wyzerowanie samych „Map” kasuje rekordy podróży?
  - Answer: Nie, oba zostają. Przyjęty koszt: mapy po takim wyzerowaniu znów płacą wprawę od początku, a podróż dopiero za dotychczasowym progiem.
  - Not chosen:
    - zerują się oba — postać z całą swoją wprawą dostaje ją za te same kafelki drugi raz, a „Najdalej” znika
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „5 a”.
- 6. Czy pasują rzeczy przyjęte bez wariantów?
  - Answer: Tak: „Najdalej” rośnie od razu i zostaje po każdym końcu podróży; sekcja „{imię} w podróży” jak na makiecie; rekordów nie ma na ekranie Postać; okno śmierci nie mówi o wyzerowanym rekordzie; starszy zapis zaczyna od 0 i 0, a trwająca w nim podróż kończy się jak powrót; zdanie po nowej wersji gry bez dopisku.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „6 tak dla wszystkich liter” i „jeśli przeniesienie wprawy z podróży starszego zapisu okaże się drogie, wystarczy bezpieczny powrót bez wprawy, bo podróży jeszcze nikt nie gra”. Tego ustępstwa „To do” nie bierze: definicja każe wypłacić wprawę, a starszy zapis już ją przy podróży trzyma.
#### task.md:182-182

| 5 | Wyzerowanie samych „Map” zostawia postaciom oba rekordy podróży. | sentence of D-402 | pytanie 5 | zerowanie, bo mapy po nim znów płacą wprawę |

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
