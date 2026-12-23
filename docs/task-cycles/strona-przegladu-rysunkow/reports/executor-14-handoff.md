# Handoff — executor of slice 14 (`make-change`, "a slice, or the retry of a slice")

Method: `.the-way/task-cycle/change/SKILL.md`, read whole.

## Your section of the plan, word for word

### Slice 14 — the page credits the authors and says when it cannot draw

- **Goal:** At the foot of the page stand the credits of `PACK_CREDITS`, in the form the game gives them, and a link to the text of the licence of three.js that the build writes beside the page; no credit of an icon is there. Where no context can be had, a stage cannot open, fails or loses its context, or a picture does not load, all drawings go and one Polish sentence says that the drawings cannot be shown now; after a regained context they come back, and the still picture of the forest is never used. `drawing-unit.ts` tells the page of these cases. The page is then whole, so this slice walks the acceptance of the task: opened at the address with its subdirectory at a page area 360 px wide, with two trial variants of the mage beside the present one in one row; the trial variants are removed afterwards.
- **Change:** `src/browser/drawings/drawings-page.tsx` · `src/browser/drawings/drawings-foot.tsx` · `src/browser/drawings/drawings.css`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-play/SKILL.md:62-241` Operate the game with Playwright CLI and Check the phone layout · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:96-98` 7. The page, the foot and the sentence · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:28-33` To do, item 2 · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:58-58` To do, item 12 · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:66-69` Acceptance criteria · `src/browser/view/credits.ts:1-90` the credits of the packs · `src/browser/view/credits-section.tsx` · `foundations/decisions.md:14136-14151` D-551 · `foundations/invariants.md:1317-1325` sprite-credits · `foundations/invariants.md:477-485` browser-view-token-values
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run drawings -- --build-only` · the walk of the *Goal*, with 6 GB of memory free and one browser at a time: rows, motion, credits and licence at 360 px, a context lost and regained by the browser's own extension for it, and a browser with WebGL switched off · `git status --short assets/sprite-variants` empty at the end · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npx eslint src/browser` and `npx prettier --check` over the changed code files
- **Depends on:** Slice 13

Read what its *Read* names. Read the passages of the spec and the task below in place of
opening their line ranges; the plan's other sections and the rest of the spec are not yours.

Foundation entries at their current ranges (where they differ from the plan's, these hold):

- D-551: `foundations/decisions.md:14154-14170`
- sprite-credits: `foundations/invariants.md:1337-1346`
- browser-view-token-values: `foundations/invariants.md:477-486`

Earlier commits of this branch changed these files that your *Read* names by ranges of the base; find the passages by name: `foundations/decisions.md`, `foundations/invariants.md`

## The walk, and notes of earlier slices

Your *Change* alters what a user sees: take the walk of your *Goal* and *Checks* as `.the-way/task-cycle/change/walkthrough.md` gives, running the page with `npm run drawings`. The limit on the full gate does not hold back the walk or its browser.

From the executor of slice 8 (`src/browser/drawings/drawing-unit.ts`): the page loads the pictures itself and tells of one that does not load; the page writes the console line when the unit reports `failed`; the backgrounds take the same tint of the streak as the figures. After a loss and a return of a WebGL context it saw Chromium warnings `WebGL: INVALID_OPERATION: delete: object does not belong to this context` after `dispose` (its guess: three.js deleting objects of the lost context).

The drawing of whole frames for everything in sight has not been measured for speed: say in your report how the page behaves while it scrolls, on the computer and at the phone width.

Your working directory: `.runs/executor-14/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/executor-14-report.md`. The report file is the input of the cycle's scripts; where writing it is refused, return the report whole as your answer.

## Passages of the spec and the task

### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 96-98

- At the foot: the credits of `PACK_CREDITS`, in the form the game gives them, and a link to the text of the licence of three.js. Credits of icons are not there, since no icon is.
- Where no context can be had, a stage cannot open, fails or loses its context, or a picture does not load, all drawings go and one Polish sentence says that the drawings cannot be shown now. After a regained context they come back. The still picture of the forest is not used.
- Page code stands in `src/browser/drawings/`. Outside it, it imports only modules the game uses. It is written in React as the kitchen-sink page.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 28-33

2. To, co zbuduje polecenie, da się bez przeróbek wrzucić na lab Mariusza (`lab.mariusznazar.com`) i otworzyć tam linkiem na telefonie:
   - strona działa także pod adresem z podkatalogiem;
   - przy obszarze strony szerokim na 360 px wszystko na niej da się obejrzeć bez przewijania całej strony w bok;
   - strona podaje autorów obrazków z paczek, których licencje tego wymagają (dziś wilk, niedźwiedź, lis i obłok kurzu), i niesie treść licencji biblioteki three.js.

   Samo polecenie niczego nigdzie nie wysyła.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 58-58

12. Gdy przeglądarka nie umie narysować rysunków, strona mówi to jednym zdaniem i nie podstawia niczego w ich miejsce.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 66-69

- Test dopisuje do danych zmyśloną postać i zmyśloną rzecz i znajduje obie na liście tego, co strona pokazuje, bez zmiany kodu strony.
- Na stronie, w której miejsce wariantów włożono na próbę dwa warianty maga, stoją w jednym rzędzie obecny mag i oba warianty; próbne warianty nie zostają w repozytorium.
- Agent obejrzał zbudowaną stronę w przeglądarce, podaną na tym komputerze pod adresem z podkatalogiem, przy obszarze szerokim na 360 px: rysunki się wczytały i ruszają. Na lab nic przy tym nie trafia.
- Po scaleniu gra wygląda i działa tak jak przed nim.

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
- Another cycle (`krajobrazy-map`) works from commit `62c32fa5` of this branch: never rebase, amend or reset commits up to it. A change of `stage-landscape.ts`, `scene-host.ts`, `stage-light.ts` or `scene-landscape.ts` is named in your report with its commit.
- Other cycles stand on commits of this branch: never rebase, amend or reset any commit already made; a fix is a new commit.
- Memory rule of the day's advisor (binding from now): run Node tests with at most 3 processes (`--test-concurrency=3`) and Stryker with `--concurrency 3` — the same tests, fewer side by side; before a full set of tests, mutations or a browser check free memory and, under 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no failed test, run it again later.
