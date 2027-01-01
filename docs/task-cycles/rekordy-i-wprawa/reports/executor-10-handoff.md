# Handoff: executor of slice 10

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (work from its root, never from another checkout): `.runs/wt-slice-10`
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slice 10 of the plan alone. Commit your work on the branch your worktree stands on; do not push, do not merge, do not start another slice.
- Base of the slice: `2efc9e328`
- Frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md` (the passages you need are copied below). Plan: `.runs/task-cycles/rekordy-i-wprawa/plan.md` (your section is copied below). No spec.
- Two questions at start: trust boundary — yes (the saved game readers of `src/browser/sim/`); irreversible operation — no.
- Directory for working copies: `.runs/executor-10/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/executor-10-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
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

It is a side worktree of the task on the branch `slice/rekordy-10`, made for your slice beside other executors. It has no dependencies yet: first run `npm ci` in it through the shared queue. Commit on that branch; the orchestrator moves your commits to the task branch. Do not touch the task worktree or another side worktree.

The main branch was merged into the task branch after the plan was written (the attacks of the lands on a journey), so the line ranges of code and tests the plan gives may have moved; find the places by their names.

## Your section of the plan

### Slice 10 — the tab „Umiejętności” during a journey

- **Goal:** On the screen Postać „Kup” works at a character on a journey during the whole journey and „Cofnij” is inactive until it ends. In the
  tab „Umiejętności” stands, while the journey goes on, paused or not, „Postać jest w podróży. Kupiony stopień działa od razu, a cofnąć go można dopiero po
  podróży.”; after its end neither this sentence nor the former one stands. The sentence of the tab „Wyposażenie” and those of a map run stay. What Slice 9
  brought: Taking a rank back gets its own question beside `purchaseOpen`, `takeBackOpen` in `src/browser/sim/skills.ts`: closed while the journey of that character goes on, paused or not, open once it ended, and in every other case the answer of `purchaseOpen`. „Kup” asks `purchaseOpen` as before. Slice 9 removed the unused character parameter of `purchaseOpen` and changed the one call of it in `src/browser/view/character-screen.tsx` for that. Where a button with the focus turns inactive by itself, the focus goes to
  the other button of its tile, as the styleguide says. The passage of `guidelines/coding-browser-module.md` about „Kup” and „Cofnij” on the
  screen Postać says the same. The slice walks through its visible change itself, in the real game on a computer (1280 × 720 px) and in the phone layout (360 × 740 px, touch), on a composed game state, with the measures of the skill `loop2-play`: nothing scrolls to the side and no text leaves its place. The walk shows too that a rank bought while the journey goes on acts on it. The slice may be made beside Slice 8, and beside Slices 5, 6 and 7 if they still go on.
- **Change:** `src/browser/view/character-screen.tsx` · `src/browser/view/character-trees.tsx` · `guidelines/coding-browser-module.md` · `tests/view/journey-elsewhere.test.mjs` · `tests/view/journey-skills-tab.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:63-69` To do, item 13 · `.runs/task-cycles/rekordy-i-wprawa/task.md:71-75` Acceptance criteria ·
  `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` ·
  `src/browser/view/character-screen.tsx:277-411` CharacterView · `src/browser/sim/skills.ts:373-390` purchaseOpen and takeBackOpen ·
  `tests/view/character-screen.test.mjs:740-800` the tests of „Kup” beside a map run ·
  `.claude/skills/loop2-play/SKILL.md:31-115` sections Start the game and Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:186-362` section Check the phone layout · `.claude/skills/loop2-play/SKILL.md:498-572` section Compose a game state · `.claude/skills/loop2-play/SKILL.md:755-807` section Show a screenshot to the human · `.claude/skills/loop2-play/SKILL.md:865-881` section End the check ·
  Foundation entries, rows 9-11
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests come first: in the new `tests/view/journey-skills-tab.test.mjs` „Kup” and „Cofnij” in a going, a paused and an ended journey, the purchase through the screen and the sentence;
  in `tests/view/journey-elsewhere.test.mjs` the sentence of the tab. Then `npm run build` and
  `node --test --test-concurrency=2 tests/view/journey-skills-tab.test.mjs tests/view/journey-elsewhere.test.mjs`, and alone `node --test tests/view/character-screen.test.mjs`;
  `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, whose only errors may be the broken quotations of D-546 that Slice 8 repairs; the walk. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 9 · Foundation entries, rows 9-11

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 9 — D-200 — a rank bought on a journey acts at once; „Restart” takes the present skills — D-200
- Foundation entries, row 10 — D-492 — no take-back while the journey goes on — D-492
- Foundation entries, row 11 — D-287 — the sentence of the tab „Umiejętności” during a journey — D-287

## Entries the foundation step wrote for the rows of the plan

- row 9: D-200
- row 10: D-492
- row 11: D-287

## Current ranges of the foundation entries it names

Where these differ from the ranges in the plan, these hold.

- `foundations/decisions.md:4636-4660` D-546
- `foundations/decisions.md:8856-8874` D-200
- `foundations/decisions.md:9035-9051` D-492
- `foundations/decisions.md:13879-13945` D-287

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
