# Handoff — executor of slice 4 (`make-change`, "a slice, or the retry of a slice")

Method: `.the-way/task-cycle/change/SKILL.md`, read whole.

## Your section of the plan, word for word

### Slice 4 — the game draws the same pixels as before

- **Goal:** It is measured, once, that the scene of a map run looks the same as at the base commit after two changes of the drawing code: the stage takes its landscape from its host (Slice 2), and a flame or dust is known by a mark and not by its file (Slice 3). The game of the base and the game of the branch are run one after the other, the browser's clock is held at the same instants, and the canvas is compared pixel by pixel in both sizes, 336 × 152 and 672 × 304, with the campfire full, small and extinguished, with the dust and with the forest alone. No picture is kept in a test (D-554). Where pixels differ, the slice finds the cause and mends it in the files of *Change*; where they do not, it changes no file and its report holds the numbers. The copy of the base stands in the slice's own directory for working copies, with its own `npm ci`. A browser is opened only with 6 GB of memory free, one at a time.
- **Change:** `src/browser/view/stage-landscape.ts` · `src/browser/view/stage-light.ts` · `src/browser/view/stage-things.ts` · `src/browser/view/scene-timeline.ts`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:53-69` 3. The stage is told its landscape and 4. A thing says that it is a flame or dust · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:164-169` What tests and what is looked at · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:66-69` Acceptance criteria · `foundations/decisions.md:1284-1297` D-554 · `foundations/decisions.md:12737-12815` D-349
- **Model:** cheaper
- **Risk:** none
- **Checks:** the comparison of the canvas at each named state and size, its count of differing pixels 0 · where a file changed, `npm test -- tests/view/scene-marks.test.mjs` and `npm test -- tests/view/scene-stage-landscape.test.mjs`
- **Depends on:** Slice 2 · Slice 3

Read what its *Read* names. Read the passages of the spec and the task below in place of
opening their line ranges; the plan's other sections and the rest of the spec are not yours.

Foundation entries at their current ranges (where they differ from the plan's, these hold):

- D-554: `foundations/decisions.md:1284-1298`
- D-349: `foundations/decisions.md:12755-12834`

Earlier commits of this branch changed these files that your *Read* names by ranges of the base; find the passages by name: `foundations/decisions.md`

Your working directory: `.runs/executor-4/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/executor-4-report.md`. The report file is the input of the cycle's scripts; where writing it is refused, return the report whole as your answer.

## Passages of the spec and the task

### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 53-69

### 3. The stage is told its landscape

`StageParts` gets a landscape: its trees, each with picture, place and mirroring, and its tile of snow. `stage-landscape.ts` plants what it is given and `stage-light.ts` fits the shadows to it. The scene's host gives the landscape of the data, so the game draws the same.

Commit `810400e5` gives the reason of the present shape: "The sizes of the trees and the pattern of the snow come from scene-depth.ts, as in the still picture, so the forest stays in place where the scene takes over (D-552)." That stays: sizes still come from `scene-depth.ts` alone, and the host's landscape and that of `scripts/forest-scene.mjs` are the same data.

The data gets a list of landscapes in `src/browser/sim/data/scene-landscape.ts`: for now one, the forest, with its name, its tree pictures by key, its trees and its snow. The present exports may stay as its parts. The page's choice of a map and its group of backgrounds both read this list. `krajobrazy-map` widens it to maps; whoever merges later joins the two. Rejected: a switch by a map's identifier in the stage, which would need code for each landscape. Cost if wrong: one field and one list to rename at the merge.

### 4. A thing says that it is a flame or dust

`SceneThing` gets an optional mark: full flame, small flame or dust. The timeline sets it on the campfire, in the extinguished one too, and on the dust and the cloud of a scuffle; other things have none. The stage takes the light on the snow, the embers and the missing shadow from the mark and no longer from the file's address. Grey keeps its present meaning: no light, no embers, a shadow.

The reason of the present shape is recorded for the sibling case, the place of the glow, in `executor-29-report.md` of commit `6c6b35e6`: rejected was "a mark in the timeline of which thing is the character, which is outside the *Change*". It was a limit of that slice, not of the design. The glow's own recognition of the character by address stays, since the page draws no glow.

Rejected: giving the stage lists of addresses that shine, which leaves the meaning of a thing in two places. Cost if wrong: one optional field.

A known limit stays and the skill says it: the shader knows an ember by its strong red, so embers of a variant in another colour do not glow, on the page as in the game.
### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 164-169

### What tests and what is looked at

- Tests of code: the list, with the invented character and thing and with two variants in one row; gaps; the frames of motion, the common start and reduced motion; every picture of the scene on the list; the marks of the timeline; the page on jsdom with an injected stage; the reader of variants with each refusal.
- Tests of the commands: relative addresses, no fonts, credits and licence in the page's output; a picture named in the data with no file stops `npm run drawings` with its name; and the invariants below. The test of `application-build-drawings` runs the game's build with a probe that imports a page module, one that imports only a type of it and one that imports a variant's picture, and sees each refused with nothing left in `dist/`; it also sees a variant that nobody imports stay out of the output.
- Present invariant tests that know the kitchen-sink page by name must learn of the second page: `test_application_build_output.py` (sources left out of the game's configuration) and `test_cross_part_imports.py` (output directory to source). None is weakened.
- Looked at by an agent: the page at 360 px at the address the script opens, with two trial variants of the mage that do not stay; and the game before and after, at the same instants with the browser's clock held, in both sizes, with the campfire full, small and extinguished, the dust and the forest. The pixels are compared once and no screenshot is kept in a test (D-554).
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
