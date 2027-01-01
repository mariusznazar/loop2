# Handoff: executor of slice 5

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (work from its root, never from another checkout): `.runs/wt-slice-5`
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slice 5 of the plan alone. Commit your work on the branch your worktree stands on; do not push, do not merge, do not start another slice.
- Base of the slice: `0c5b56a1c`
- Frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md` (the passages you need are copied below). Plan: `.runs/task-cycles/rekordy-i-wprawa/plan.md` (your section is copied below). No spec.
- Two questions at start: trust boundary — yes (the saved game readers of `src/browser/sim/`); irreversible operation — no.
- Directory for working copies: `.runs/executor-5/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/executor-5-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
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

It is a side worktree of the task on the branch `slice/rekordy-5`, made for your slice beside other executors. It has no dependencies yet: first run `npm ci` in it through the shared queue. Commit on that branch; the orchestrator moves your commits to the task branch. Do not touch the task worktree or another side worktree.

## Your section of the plan

### Slice 5 — the line of the records on the card in Siedziba

- **Goal:** The card of a character in Siedziba has the line „Podróże: najdalej 31 kafelków, z powrotem 18” once the
  character's `farthest` is above 0, and no such line before; 31 and 18 are examples of its `farthest` („Najdalej”) and
  `farthestReturn` („Najdalej z powrotem”), which Slice 2 put in the game state. The first number takes its noun from
  `tilesText` of `src/browser/view/journey-words.ts`, the second stands alone. The line stands under
  everything the card says of what the character does now, „Zatrzymaj” included, and above the report and the
  button at the bottom, in the role `text-secondary` in the size of a detail, and it wraps between words. The screen Postać gets no
  record. The tests of the card in Siedziba stand in a new file, `tests/view/journey-records-card.test.mjs`, and those of the line of the journey's practice in `tests/view/journey-practice-line.test.mjs`. The slice walks through its visible change itself, in the real game on a computer (1280 × 720 px) and in the phone layout (360 × 740 px, touch), on a composed game state, with the measures of the skill `loop2-play`: nothing scrolls to the side and no text leaves its place. The slice may be made beside Slices 3, 4, 6, 7, 8 and 9.
- **Change:** `src/browser/view/team-cards.tsx` · `src/browser/view/team-lines.ts` · `src/browser/headquarters.css` · `tests/view/journey-records-card.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:41-41` To do, item 6 · `.runs/task-cycles/rekordy-i-wprawa/task.md:71-75` Acceptance criteria · `.runs/task-cycles/rekordy-i-wprawa/task.md:79-83` Questions to settle, 1 · `.runs/task-cycles/rekordy-i-wprawa/task.md:178-178` Settlements to record, 1 · `.runs/task-cycles/rekordy-i-wprawa/task.md:185-185` Settlements to record, 8 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` ·
  `src/browser/headquarters.css:318-520` the card of a character · `src/browser/view/journey-words.ts` ·
  `.claude/skills/loop2-play/SKILL.md:31-115` sections Start the game and Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:186-362` section Check the phone layout · `.claude/skills/loop2-play/SKILL.md:498-572` section Compose a game state · `.claude/skills/loop2-play/SKILL.md:755-807` section Show a screenshot to the human · `.claude/skills/loop2-play/SKILL.md:865-881` section End the check ·
  Foundation entries, row 14
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing test comes first, in `tests/view/journey-records-card.test.mjs`: no line at 0, the line with both
  numbers and with 0 as the second, the forms of the noun at 1, 2, 5 and 22, and its place in the card between
  the state of a looping character and the report. Then `npm run build` and
  `node --test --test-concurrency=2 tests/view/journey-records-card.test.mjs tests/view/team-lines.test.mjs`, and alone
  `node --test tests/view/headquarters-screen.test.mjs`; `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, whose only errors may be those Slice 1 left; the walk. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 2 · Foundation entries, row 14

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 14 — D-447 — the line of the records in Siedziba, and none on Postać — D-447

## Entries the foundation step wrote for the rows of the plan

- row 14: D-447

## Current ranges of the foundation entries it names

Where these differ from the ranges in the plan, these hold.

- `foundations/decisions.md:5277-5305` D-447

## Passages of the task it names

#### task.md:41-41

6. **Karta postaci w Siedzibie** ma linię „Podróże: najdalej 31 kafelków, z powrotem 18”, gdy „Najdalej” postaci jest większe od 0. Linia stoi pod wszystkim, co karta mówi o bieżącym zajęciu postaci, z „Zatrzymaj” włącznie, a nad raportem i przyciskiem na dole. Liczba kafelków odmienia się jak na ekranie podróży. Na ekranie Postać rekordów nie ma.
#### task.md:71-75

### Acceptance criteria

- W prawdziwej grze, na komputerze i na telefonie 360 × 740: pierwszy powrót daje wprawę i rekord, powrót z bliższej podróży nie daje wprawy, a śmierć dalej niż „Najdalej” podnosi tylko „Najdalej”. Żaden z ekranów z punktów 6–10 nie przewija się w bok, a żaden napis nie wychodzi poza swoje miejsce.
- W prawdziwej grze postać z wolnym punktem kupuje stopień, gdy jej podróż idzie, a test pokazuje, że działa on w tej samej podróży. „Cofnij” jest wtedy nieaktywne, a ekran mówi dlaczego.
- Wprawa z przejścia mapy i z pętli oraz ich ekrany działają jak przed zmianą.
#### task.md:79-83

- 1. Kiedy i gdzie w Siedzibie widać rekordy postaci?
  - Answer: Jedna linia na karcie postaci, dopiero gdy postać była choć raz dalej niż obóz. Przyjęty koszt: gracz nie widzi liczb, zanim kogoś wyśle.
  - Not chosen:
    - ta sama linia u każdej postaci od otwarcia podróży, także z zerami — kilka kart z samymi zerami
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „1 a”.
#### task.md:178-178

| 1 | Karta postaci w Siedzibie mówi oba rekordy w jednej linii, dopiero gdy postać była choć raz dalej niż obóz. | sentence of D-447 | pytanie 1 | linię z zerami u każdej postaci |
#### task.md:185-185

| 8 | Ekran Postać rekordów podróży nie pokazuje. | sentence of D-447 | pytanie 6 | rekordy także w nagłówku ekranu Postać |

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
