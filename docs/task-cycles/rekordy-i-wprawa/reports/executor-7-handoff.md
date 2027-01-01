# Handoff: executor of slice 7

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (work from its root, never from another checkout): `.runs/wt-slice-7`
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slice 7 of the plan alone. Commit your work on the branch your worktree stands on; do not push, do not merge, do not start another slice.
- Base of the slice: `0c5b56a1c`
- Frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md` (the passages you need are copied below). Plan: `.runs/task-cycles/rekordy-i-wprawa/plan.md` (your section is copied below). No spec.
- Two questions at start: trust boundary — yes (the saved game readers of `src/browser/sim/`); irreversible operation — no.
- Directory for working copies: `.runs/executor-7/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/executor-7-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except the ones named here.
- The repository is public: no path and no title of a private note in any committed file or commit message. Do not write such a path into your report either.
- Commit messages in English, in the style of `git log`; `git add` by path, never `git add -A`.

## Limits of the user on this computer

- No run of the full set of tests, no run of the whole directories `tests/sim` or `tests/view`, no full gate. GitHub Actions runs them.
- Before any test or build, check that at least 5 GB of memory is free. Tests run in 2 processes (`--test-concurrency=2`).
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script> -- <command>`. Wait for a result with a loop that checks it, never with a fixed sleep.
- Code broken on purpose to try a test runs only with the test that has to catch it.

## The walk

Where your change alters what a user sees, walk through it in the running product as `.the-way/task-cycle/change/walkthrough.md` gives; no limit on checks below holds your walk back. The user's limits on the browser: headless only, never a window; one browser at a time on this computer, and only with at least 6 GB of memory free. Other agents and sessions work beside you: before you start a browser, take the lock by `mkdir .runs/browser.lock` in a loop that waits while it exists, and remove that directory by its full path as soon as your browser is closed.

## Your worktree

It is a side worktree of the task on the branch `slice/rekordy-7`, made for your slice beside other executors. It has no dependencies yet: first run `npm ci` in it through the shared queue. Commit on that branch; the orchestrator moves your commits to the task branch. Do not touch the task worktree or another side worktree.

## Your section of the plan

### Slice 7 — the practice on the screen of a journey and in the window of its end

- **Goal:** Where the screen of a map run has „Wprawa w tym przejściu: …”, the screen of a journey says „Wprawa
  dopiero dalej niż 18 kafelków od obozu.” while the journey holds no practice, the number being the
  `practiceFrom` of the journey, also after its end, and nothing at 0; then „Wprawa w tej podróży: Eksploracja +3 · …”, the practice
  the journey holds, until „Restart” or „Zakończ”, after a death too, in the role `text`; the first sentence is in
  `text-secondary`. The window „Koniec podróży” adds to „Najdalej w tej podróży: 24 kafelki od obozu” after a return „ · nowy rekord
  powrotu”, where the `farthest` of the journey is above its `practiceFrom`, and after a death „ · nowy rekord”, where it is above its `farthestBefore`.
  After a return, beside the line of the loot, stands „Wprawa: Eksploracja +3 · …”, or, where the journey holds no practice,
  „Bez wprawy: liczy się tylko to, co postać zrobi dalej niż 18 kafelków od obozu.”, at a `practiceFrom` of 0 „Bez wprawy: liczy się tylko to, co
  postać zrobi poza obozem.”; after a death no line of the practice and no word of a zeroed record. The window says the same after the
  page is loaded anew, since it reads only saved numbers. What Slice 2 brought: `Character` in `src/browser/sim/types.ts` gets two whole numbers, `farthest` („Najdalej”) and `farthestReturn` („Najdalej z powrotem”), both 0 at creation. `GameJourney` keeps its `farthest` („Najdalej w tej podróży”) and gets two numbers bound at its start and never changed: `practiceFrom`, the character's `farthestReturn` at the start, which is the threshold of practice, and `farthestBefore`, the character's `farthest` at the start. Slice 4, which may be
  made at the same time, keeps in the `practice` of a journey only what a return pays; until it stands, a real journey shows here the
  practice of every tile, so the executor walks on a composed state, and the walk of a journey played from its start is left to Slice 11: the
  requirements of `.runs/task-cycles/rekordy-i-wprawa/task.md:71-75` (Acceptance criteria) and `.runs/task-cycles/rekordy-i-wprawa/task.md:53-60` (To do, items 9-10). The numbers take their nouns from
  `src/browser/view/journey-words.ts`. The view of the window, `EndWindowView`, has about 180 lines of the 200 a function may
  have and grows by about 5; what the lines say is worked out in `src/browser/view/end-window-lines.ts`. The tests of the card in Siedziba stand in a new file, `tests/view/journey-records-card.test.mjs`, and those of the line of the journey's practice in `tests/view/journey-practice-line.test.mjs`. The slice walks through its visible change itself, in the real game on a computer (1280 × 720 px) and in the phone layout (360 × 740 px, touch), on a composed game state, with the measures of the skill `loop2-play`: nothing scrolls to the side and no text leaves its place.
  The slice may be made beside Slices 3, 4, 5, 6, 8 and 9. The comment „A journey has no line of the practice.” in `src/browser/view/world-area.tsx` (near line 179) is no longer true and goes.
- **Change:** `src/browser/view/world-area.tsx` · `src/browser/view/end-window.tsx` · `src/browser/view/end-window-lines.ts` · `tests/view/journey-practice-line.test.mjs` · `tests/view/journey-end-window.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:53-60` To do, items 9-10 · `.runs/task-cycles/rekordy-i-wprawa/task.md:71-75` Acceptance criteria · `.runs/task-cycles/rekordy-i-wprawa/task.md:90-101` Questions to settle, 3 and 4 · `.runs/task-cycles/rekordy-i-wprawa/task.md:180-181` Settlements to record, 3 and 4 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` ·
  `src/browser/view/end-window.tsx:218-398` EndWindowView · `src/browser/view/journey-words.ts` ·
  `src/browser/view/character-skills.ts:180-197` practiceText · `src/browser/run-screen.css:215-235` the class run-practice ·
  `.claude/skills/loop2-play/SKILL.md:31-115` sections Start the game and Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:186-362` section Check the phone layout · `.claude/skills/loop2-play/SKILL.md:498-572` section Compose a game state · `.claude/skills/loop2-play/SKILL.md:755-807` section Show a screenshot to the human · `.claude/skills/loop2-play/SKILL.md:865-881` section End the check ·
  Foundation entries, rows 12 and 13
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests come first, in `tests/view/journey-practice-line.test.mjs` (a threshold of 0 and one above it with no practice, some practice, the
  same after the return and after the death, a map run as before) and in `tests/view/journey-end-window.test.mjs` (each of the two records
  reached, equalled and missed; the three lines after a return; a death that took everything; the same words from a state saved and loaded).
  Then `npm run build` and
  `node --test --test-concurrency=2 tests/view/journey-practice-line.test.mjs tests/view/journey-end-window.test.mjs tests/view/world-area.test.mjs tests/view/end-window-lines.test.mjs`, then
  `node --test --test-concurrency=2 tests/view/end-window.test.mjs tests/view/journey-screen.test.mjs`; `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, whose only errors may be those Slice 1 left; the walk. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 2 · Foundation entries, rows 12 and 13

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 12 — D-201 — what the screen of a journey says of its practice — D-201
- Foundation entries, row 13 — D-368 — the new record and the practice in the window of the end — D-368 — D-368 (unchanged: the new sentence stands in D-1533)

## Entries the foundation step wrote for the rows of the plan

- row 12: D-201

## Current ranges of the foundation entries it names

Where these differ from the ranges in the plan, these hold.

- `foundations/decisions.md:8873-8889` D-201

## Passages of the task it names

#### task.md:71-75

### Acceptance criteria

- W prawdziwej grze, na komputerze i na telefonie 360 × 740: pierwszy powrót daje wprawę i rekord, powrót z bliższej podróży nie daje wprawy, a śmierć dalej niż „Najdalej” podnosi tylko „Najdalej”. Żaden z ekranów z punktów 6–10 nie przewija się w bok, a żaden napis nie wychodzi poza swoje miejsce.
- W prawdziwej grze postać z wolnym punktem kupuje stopień, gdy jej podróż idzie, a test pokazuje, że działa on w tej samej podróży. „Cofnij” jest wtedy nieaktywne, a ekran mówi dlaczego.
- Wprawa z przejścia mapy i z pętli oraz ich ekrany działają jak przed zmianą.
#### task.md:53-60

9. **Ekran podróży** ma linię o wprawie tam, gdzie ekran przejścia mapy ma „Wprawa w tym przejściu: …”:
   - dopóki żadna czynność się nie policzyła, „Wprawa dopiero dalej niż 18 kafelków od obozu.”, a przy progu 0 nic. Liczba to próg z początku tej podróży, a zdanie zostaje także po jej końcu;
   - potem „Wprawa w tej podróży: Eksploracja +3 · …”, tylko z tym, co powrót wypłaci. Linia zostaje po końcu podróży, do „Restart” albo „Zakończ”, także po śmierci, jak na mapie.
10. **Okno końca podróży:**
    - do „Najdalej w tej podróży: 24 kafelki od obozu” dochodzi po powrocie „ · nowy rekord powrotu”, gdy podróż zaszła dalej niż próg z jej początku, a po śmierci „ · nowy rekord”, gdy zaszła dalej niż „Najdalej” sprzed podróży;
    - po powrocie przy linii o łupie dochodzi linia „Wprawa: Eksploracja +3 · …”, a gdy nic się nie policzyło, „Bez wprawy: liczy się tylko to, co postać zrobi dalej niż 18 kafelków od obozu.”, przy progu 0 „Bez wprawy: liczy się tylko to, co postać zrobi poza obozem.”;
    - po śmierci linii o wprawie nie ma, a gdy śmierć skasowała całą wprawę, okno nie mówi o wyzerowanym rekordzie;
    - okno mówi to samo po odświeżeniu strony i wczytaniu gry.
#### task.md:90-101

- 3. Co ekran podróży mówi o wprawie w trakcie?
  - Answer: Najpierw zdanie o progu, a od pierwszej liczonej czynności listę tego, co powrót wypłaci. Przyjęty koszt: w drodze powrotnej, bliżej niż próg, lista stoi w miejscu bez wyjaśnienia.
  - Not chosen:
    - sama lista — gracz przez pół podróży nie wie, czemu wprawa nie rośnie
    - dodatkowa linia z wprawą, która się nie liczy — dwie podobne listy i dwa liczniki w zapisie
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „3 a”.
- 4. Co okno końca podróży mówi o rekordzie i wprawie?
  - Answer: Dopisek o nowym rekordzie, a po powrocie linię o wprawie albo o jej braku. Przyjęty koszt: okno po przejściu mapy wprawy nie pokazuje, więc oba okna się różnią.
  - Not chosen:
    - sam dopisek o rekordzie — po bliskim powrocie gracz nie wie, czemu nie dostał wprawy
    - nic nowego — gracz porównuje liczby sam, na innym ekranie
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „4 a”.
#### task.md:180-181

| 3 | Ekran podróży mówi, od jakiej odległości liczy się wprawa, a potem wymienia tylko tę, którą powrót wypłaci. | sentence of D-201 | pytanie 3 | listę całej zebranej wprawy |
| 4 | Okno końca podróży mówi o nowym rekordzie, a po powrocie także o wprawie albo o tym, czemu jej nie ma. | sentence of D-368 | pytanie 4 | samą odległość, bez porównania |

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
