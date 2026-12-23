# Handoff — executor of slice 6 (`make-change`, "a slice, or the retry of a slice")

Method: `.the-way/task-cycle/change/SKILL.md`, read whole.

## Your section of the plan, word for word

### Slice 6 — motion gives each cell its frame

- **Goal:** `src/browser/drawings/motion.ts` holds a pure function that takes a row, a time and whether the system asks for less motion, and gives the frame of each cell. The row is one motion of one figure or one state of one thing, with the present drawing and its variants, each with its number of frames, as the list of drawings of Slice 5 gives it in `src/browser/drawings/drawings-list.ts`, which the agent reads too. The tempos are the timeline's: `scene-timeline.ts` exports its constants and its functions for the frame, and the page holds only which motion takes which, as decision 6 of the spec gives: 160 ms a frame for the character's motions, a creature's idle and bite, the flames and the dust; all frames within 300 ms for a creature's run and death; 160 ms for a motion it does not know. A death rests one second on its last frame; every other motion repeats with no rest; all cells of a row share one clock and the longest period, a shorter one waiting on its last frame. Under reduced motion loops stand on their first frame and deaths on their last. The check of imports between parts learns that `dist/drawings/` is built from `src/browser/`. The slice changes no user interface, so the styleguide is not in its reading. Also: `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` fails at the base of this slice at two lines `decision: D-373` of `tests/view/scene-marks.test.mjs` (lines 69 and 212), whose quoted words do not begin a sentence of D-373; this slice mends those two comment lines so that each quotes D-373 from the start of a sentence, as the check asks, and changes no case.
- **Change:** `src/browser/drawings/motion.ts` · `src/browser/view/scene-timeline.ts` · `tests/view/drawings-motion.test.mjs` · `tests/invariants/test_cross_part_imports.py` · `tests/view/scene-marks.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:81-87` 6. Tempo and repetition · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:38-38` To do, item 4 · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:44-44` To do, item 8, the common start · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:111-111` Context, the two tempos · `foundations/decisions.md:13688-13777` D-317 · `foundations/decisions.md:13830-13864` D-319 · `foundations/invariants.md:1257-1265` cross-part-imports
- **Model:** cheaper
- **Risk:** none
- **Checks:** first a failing `npm test -- tests/view/drawings-motion.test.mjs`: the frames of each tempo at named times; two cells of different lengths starting together at every repetition; the rest after a death; reduced motion; an unknown motion · `npm test -- tests/view/scene-timeline.test.mjs` · `npm test -- tests/view/scene-timeline-effects.test.mjs` · `npm test -- tests/invariants/test_cross_part_imports.py` · `npx eslint src/browser` and `npx prettier --check` over the changed files · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` · `npm test -- tests/view/scene-marks.test.mjs`
- **Depends on:** Slice 3 · Slice 5

Read what its *Read* names. Read the passages of the spec and the task below in place of
opening their line ranges; the plan's other sections and the rest of the spec are not yours.

Foundation entries at their current ranges (where they differ from the plan's, these hold):

- D-317: `foundations/decisions.md:13706-13796`
- D-319: `foundations/decisions.md:13848-13883`
- cross-part-imports: `foundations/invariants.md:1277-1286`

Earlier commits of this branch changed these files that your *Read* names by ranges of the base; find the passages by name: `foundations/decisions.md`, `foundations/invariants.md`

Your *Read* leaves `guidelines/styleguide-browser-view.md` out on purpose, though the root `AGENTS.md` names it for any file of `browser-view`: the slice changes no look, and the two large guidelines do not fit one slice. The orchestrator accepted this.

Your working directory: `.runs/executor-6/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/executor-6-report.md`. The report file is the input of the cycle's scripts; where writing it is refused, return the report whole as your answer.

## Passages of the spec and the task

### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 81-87

### 6. Tempo and repetition

- Characters' motions, a creature's idle and bite, the flames and the dust: 160 ms a frame. A creature's run and death: all frames within 300 ms. These are the timeline's constants and its functions for the frame, which it exports; the page holds only which motion takes which. A motion the page does not know loops at 160 ms a frame.
- **The dust repeats at the tempo of a fight**, 160 ms a frame, at the place decision 2 gives. It is the only case in which the game repeats the dust. Rejected: 300 ms, which the game plays once and which would flicker without end.
- A death plays once, rests one second on its last frame and starts again. Every other motion repeats with no rest.
- All cells of a row share one clock and one period: that of the longest among them. A shorter one waits on its last frame. The task asks for a common start "także przy każdym powtórzeniu", and this is its literal reading; the cost is a short stop in a loop with fewer frames than its neighbour. Rejected: free loops that meet only now and then. Cost if wrong: one function.
- Under reduced motion loops stand on their first frame and deaths on their last, as in the scene.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 38-38

4. To, co w scenie się rusza, rusza się też na stronie i powtarza się bez końca, także ruch, który w grze gra raz, jak upadek po śmierci; to, co w scenie jest nieruchome, stoi. Postać i zwierzę ruszają się w miejscu: bieg nie przenosi ich przez krajobraz. Gdy system ma włączone ograniczenie ruchu, rysunki stoją, tak jak w scenie (D-317).
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 44-44

   - Strona pokazuje warianty w jednym rzędzie z rysunkiem, który gra ma dziś; ten sam ruch zaczyna się we wszystkich w tej samej chwili, także przy każdym powtórzeniu. Rząd, który nie mieści się na szerokość, przewija się w bok sam w sobie; rysunki się nie zmniejszają.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 111-111

- Ruchy mają w grze dwa tempa (`scene-timeline.ts:29`, `32`). Klatka ruchu, który trwa, i klatka upadku postaci stoją 160 ms. Bieg zwierzęcia, jego upadek i kurz po nieudanym zbieraniu mieszczą wszystkie klatki w 300 ms. Kurz walki powtarza się po 160 ms na klatkę, więc ten sam obłok ma oba tempa. Upadek postaci po śmierci scena rysuje w szarości (`scene-timeline.ts:473`).

## Common to every agent of this cycle

The person who requested the cycle has delegated intermediate choices to the orchestrator. Send your questions to the orchestrator by returning them; never to the human.

**The first argument of every Read, Edit and Write and every `cd` begins with ``. A session of yours may open in the main checkout `the main checkout`, where the same files exist: executors of this cycle have twice edited them there by mistake.**

Worktree (work from its root, never from the main checkout): `the task's worktree`, branch `task/strona-przegladu-rysunkow`, base `80866e7c`. Target branch: `main`. The pinned the-way is `.the-way` of the worktree.

The files of `.runs/task-cycles/strona-przegladu-rysunkow/` that this handoff does not name, `cycle.md` among them, are not yours to read.

Working copies, word for word from the cycle's method:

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

Rules of this computer and of the product:

- Memory is short on this computer today. Before every opening of a browser, check that at least 6 GB of memory is free (`powershell -NoProfile -Command "[math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB,1)"`); open one browser at a time and close it right after the check.
- Node tests may run in the background without asking, one run at a time. Do not run the full gate (`npm test`); CI on the pull request runs it. Run long commands with `run_in_background`.
- The strongest model allowed in this session is opus.
- Numbers of new decisions start at D-600: another cycle, running at the same time, numbers from D-560.
- Commit by explicit paths (`git add <file>`), never `git add -A` or `.`; commit messages in English in the style of the history. After your first commit check `git log -1 --format=%ae` ends with `users.noreply.github.com` or is the address the history of the branch uses.
- Code is in English; what the game or the page shows the user is in Polish.
- Every command, Read and Edit works on paths under the worktree. A path of the main checkout (`<file>` without `.runs/worktrees/strona-przegladu-rysunkow`) is never edited; before your first edit check that your shell stands in the worktree.
