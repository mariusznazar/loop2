# Handoff: executor of slice 9

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (work from its root, never from another checkout): `.runs/wt-slice-9`
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slice 9 of the plan alone. Commit your work on the branch your worktree stands on; do not push, do not merge, do not start another slice.
- Base of the slice: `cefb572e2`
- Frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md` (the passages you need are copied below). Plan: `.runs/task-cycles/rekordy-i-wprawa/plan.md` (your section is copied below). No spec.
- Two questions at start: trust boundary — yes (the saved game readers of `src/browser/sim/`); irreversible operation — no.
- Directory for working copies: `.runs/executor-9/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/executor-9-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except the ones named here.
- The repository is public: no path and no title of a private note in any committed file or commit message. Do not write such a path into your report either.
- Commit messages in English, in the style of `git log`; `git add` by path, never `git add -A`.

## Limits of the user on this computer

- No run of the full set of tests, no run of the whole directories `tests/sim` or `tests/view`, no full gate. GitHub Actions runs them.
- Before any test or build, check that at least 5 GB of memory is free. Tests run in 2 processes (`--test-concurrency=2`).
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script> -- <command>`. Wait for a result with a loop that checks it, never with a fixed sleep.
- Code broken on purpose to try a test runs only with the test that has to catch it.

## Your worktree

It is a side worktree of the task on the branch `slice/rekordy-9`, made for your slice beside other executors. It has no dependencies yet: first run `npm ci` in it through the shared queue. Commit on that branch; the orchestrator moves your commits to the task branch. Do not touch the task worktree or another side worktree.

## Your section of the plan

### Slice 9 — the purchases during a journey and its „Restart”

- **Goal:** In the simulation the player buys ranks for a character during its whole journey. While a journey of the character goes on, paused or not, `buyBranch` also gives the character of the journey the bought rank, so it acts from the next game minute, and the faults of the rules of the journey are judged again with it. The purchase is open at that character during the whole journey. While a manual map run of any character goes on, neither paused nor ended, purchases stay closed for everybody, the traveller included, as today.
  Taking a rank back gets its own question beside `purchaseOpen`, `takeBackOpen` in `src/browser/sim/skills.ts`: closed while the journey of that character goes on, paused or not, open once it ended, and in every other case the answer of `purchaseOpen`. „Restart” of a journey, and the line that says what it misses, always take the traits and skills the character of the team has at that moment; after every death that is what the character was left with. `Traveller` and the choice between the journey and the team in `restartOf` of `src/browser/sim/journey.ts` go away. The practice gathered on the way gives no points before the return. After the return the skills of the team hold both the
  rank bought on the way and the practice paid, once each. Buying at the characters on a map and in a loop does not change. Slice 2 put the
  records and the threshold in the state and Slice 4 pays the practice of a return. The quotations of D-200 in the two
  test files get its new words (Foundation entries, row 9), and the tests whose behaviour the entry changes are changed on that ground. The
  slice may be made beside Slices 5, 6, 7 and 8. The comment in `src/browser/sim/journey.ts` (near line 265) on „Restart” taking the skills of the journey, and the test names and the comment with the old rule in `tests/sim/journey-beside.test.mjs` (near line 194) and `tests/sim/journey-run.test.mjs` (near lines 192 and 510), are brought to the new rule.
- **Change:** `src/browser/sim/branch-ranks.ts` · `src/browser/sim/skills.ts` · `src/browser/sim/journey.ts` · `tests/sim/journey-purchases.test.mjs` · `tests/sim/journey-beside.test.mjs` · `tests/sim/journey-run.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:63-69` To do, item 13 · `.runs/task-cycles/rekordy-i-wprawa/task.md:71-75` Acceptance criteria · `.runs/task-cycles/rekordy-i-wprawa/task.md:110-115` Questions to settle, 7 · `.runs/task-cycles/rekordy-i-wprawa/task.md:186-186` Settlements to record, 9 ·
  `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` ·
  `src/browser/sim/outing.ts` · `tests/sim/journey-fixture.mjs` ·
  `src/browser/sim/fault-marks.ts:61-130` noFaults to faultSearch · `src/browser/sim/fault-marks.ts:290-327` rejudgedFaults and rejudgedAfterBranch · `src/browser/sim/game.ts:783-905` passMinutes ·
  `tests/sim/take-back.test.mjs:60-130` the tests of an open and a closed take-back ·
  `foundations/decisions.md:11341-11363` D-183 · `foundations/decisions.md:11261-11280` D-179 · `foundations/decisions.md:8731-8747` D-194 · `foundations/decisions.md:9056-9070` D-494 ·
  Foundation entries, row 1, and Foundation entries, rows 9-10 ·
  `foundations/invariants.md:215-225` simulation-isolation · `foundations/invariants.md:1618-1626` simulation-import-cycles · `foundations/invariants.md:568-576` minute-span-split
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing test comes first, in `tests/sim/journey-purchases.test.mjs`: a rank bought in a going and in a paused journey acts from
  the next minute of that journey, shown by a number the branch changes; the take-back refused in both and taken after the end; a purchase for a character at the camp beside another's
  journey; the refusals of the points and of a map run that goes on; a rule marked as not to be carried out that loses its mark with the bought rank; „Restart” after a
  return, in the middle and after a death that took everything; the save of a journey with a bought rank loads. Then `npm run build` and
  `node --test --test-concurrency=2 tests/sim/journey-purchases.test.mjs tests/sim/journey-beside.test.mjs tests/sim/journey-run.test.mjs tests/sim/take-back.test.mjs tests/sim/skills.test.mjs`, then
  `node --test --test-concurrency=2 tests/sim/strong-back.test.mjs tests/sim/loop.test.mjs tests/sim/fault-marks-kept.test.mjs tests/sim/journey-practice.test.mjs tests/sim/import-cycles.test.mjs`;
  `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, whose only errors may be the broken quotations of D-546 that Slice 8 repairs. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 4 · Foundation entries, row 1, and Foundation entries, rows 9-10

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — new decision, its identifier from D-1530 on — What does a journey pay, and what does its end cost? — D-1530
- Foundation entries, row 9 — D-200 — a rank bought on a journey acts at once; „Restart” takes the present skills — D-200
- Foundation entries, row 10 — D-492 — no take-back while the journey goes on — D-492

## Entries the foundation step wrote for the rows of the plan

- row 1: D-1530
- row 9: D-200
- row 10: D-492

## Current ranges of the foundation entries it names

Where these differ from the ranges in the plan, these hold.

- `foundations/decisions.md:4636-4660` D-546
- `foundations/decisions.md:8740-8757` D-194
- `foundations/decisions.md:8854-8872` D-200
- `foundations/decisions.md:9033-9049` D-492
- `foundations/decisions.md:9067-9082` D-494
- `foundations/decisions.md:11272-11292` D-179
- `foundations/decisions.md:11352-11375` D-183
- `foundations/decisions.md:17993-18011` D-1530
- `foundations/invariants.md:215-226` simulation-isolation
- `foundations/invariants.md:568-577` minute-span-split
- `foundations/invariants.md:1618-1627` simulation-import-cycles
- `foundations/invariants.md:1648-1657` journey-practice

## Passages of the task it names

#### task.md:63-69

13. **Umiejętności w trakcie podróży.**
   - „Kup” na ekranie Postać działa u podróżującej postaci przez całą podróż, także bez pauzy, za punkty, które postać już ma. Kupiony stopień działa w tej podróży od następnej minuty gry.
   - „Cofnij” u tej postaci jest nieaktywne, dopóki podróż trwa, także w pauzie; po jej końcu działa jak dotąd.
   - Wprawa zebrana w tej podróży dalej przychodzi dopiero po powrocie, jak w punkcie 3, więc nie daje punktów w drodze.
   - „Restart” podróży wyrusza z umiejętnościami, które postać ma w tej chwili, z kupionymi po drodze stopniami i wypłaconą wprawą.
   - Zdanie w zakładce „Umiejętności” mówi podczas trwającej podróży: „Postać jest w podróży. Kupiony stopień działa od razu, a cofnąć go można dopiero po podróży.” Po jej końcu tego zdania nie ma.
   - Kupowanie u postaci na mapie i w pętli się nie zmienia.
#### task.md:71-75

### Acceptance criteria

- W prawdziwej grze, na komputerze i na telefonie 360 × 740: pierwszy powrót daje wprawę i rekord, powrót z bliższej podróży nie daje wprawy, a śmierć dalej niż „Najdalej” podnosi tylko „Najdalej”. Żaden z ekranów z punktów 6–10 nie przewija się w bok, a żaden napis nie wychodzi poza swoje miejsce.
- W prawdziwej grze postać z wolnym punktem kupuje stopień, gdy jej podróż idzie, a test pokazuje, że działa on w tej samej podróży. „Cofnij” jest wtedy nieaktywne, a ekran mówi dlaczego.
- Wprawa z przejścia mapy i z pętli oraz ich ekrany działają jak przed zmianą.
#### task.md:110-115

- 7. Czy umiejętności kupione w trakcie podróży działają w tej podróży?
  - Answer: Tak, od razu, za punkty, które postać już ma; „Cofnij” dopiero po podróży. Przyjęty koszt: opłaca się trzymać punkty na trudne miejsce, zamiast wydać je przed wyjściem.
  - Not chosen:
    - także wprawa z drogi liczona od razu — na listę pomysłów, bo trzeba ustalić śmierć i próg wprawy
    - stopień działający dopiero od następnego wyjścia — gracz nie może odpowiedzieć na to, co spotkało postać
  - Source: Mariusz, 2027-01-01: „a na teraz, b na listę pomysłów”. „Restart” z obecnymi umiejętnościami i treść zdania dobrał doradca dnia, niepotwierdzone przez Mariusza.
#### task.md:186-186

| 9 | W trwającej podróży gracz kupuje stopnie za punkty, które postać ma, i działają one od razu; cofnąć je może po podróży, a „Restart” podróży wyrusza z obecnymi umiejętnościami postaci. | sentence of D-200, D-287 i D-492 | pytanie 7 | zakup tylko w pauzie, działający od następnej podróży |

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
