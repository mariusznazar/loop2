# Handoff — executor of slice 3 (`make-change`, "a slice, or the retry of a slice")

Method: `.the-way/task-cycle/change/SKILL.md`, read whole.

## Your section of the plan, word for word

### Slice 3 — a thing says that it is a flame or dust

- **Goal:** `SceneThing` gets an optional field `mark` with the values `full-flame`, `small-flame` and `dust`. The timeline sets it on the campfire, `full-flame` in the extinguished one too, and on the dust of a miss and the cloud of a scuffle; no other thing has it. The timeline may tell the small flame from the full one by the picture the data give. The stage takes the light on the snow, the embers and the missing shadow from the mark and no longer from the address of the file; grey keeps its meaning: no light, no embers, a shadow. The stage's recognition of the character by address, for the glow of Otulina, stays. So a campfire or dust under another address, which Slice 8 brings, shines as the present one. The slice changes no user interface, so the styleguide is not in its reading; that the game looks the same is measured in Slice 4.
- **Change:** `src/browser/view/scene-timeline.ts` · `src/browser/view/stage-things.ts` · `src/browser/view/stage-light.ts` · `tests/view/scene-marks.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:61-69` 4. A thing says that it is a flame or dust · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:109-109` Context, the campfire and the dust known by address · `tests/view/scene-timeline-fixture.mjs` · `tests/view/scene-timeline.test.mjs:1-80` head and first cases · `src/browser/sim/data/scene.ts:166-226` the dust and the campfire · `foundations/decisions.md:13511-13551` D-315 · `foundations/decisions.md:7488-7526` D-373 · `foundations/decisions.md:14170-14183` D-553
- **Model:** cheaper
- **Risk:** none
- **Checks:** first a failing `npm test -- tests/view/scene-marks.test.mjs`: the marks of a burning, a low and an extinguished fire, of the dust, of the cloud and of the other things; a full and a small flame under a made-up address lighting the snow, the grey one not; a flame and dust of a made-up address throwing no shadow · `npm test -- tests/view/scene-timeline.test.mjs` · `npm test -- tests/view/scene-timeline-effects.test.mjs` · `npm test -- tests/view/scene-timeline-moments.test.mjs` · `npm test -- tests/view/scene-host.test.mjs` · `npx eslint src/browser` and `npx prettier --check` over the changed files
- **Depends on:** Slice 2

Read what its *Read* names. Read the passages of the spec and the task below in place of
opening their line ranges; the plan's other sections and the rest of the spec are not yours.

Foundation entries at their current ranges (where they differ from the plan's, these hold):

- D-315: `foundations/decisions.md:13529-13570`
- D-373: `foundations/decisions.md:7506-7545`
- D-553: `foundations/decisions.md:14188-14202`

Earlier commits of this branch changed these files that your *Read* names by ranges of the base; find the passages by name: `foundations/decisions.md`

Your *Read* leaves `guidelines/styleguide-browser-view.md` out on purpose, though the root `AGENTS.md` names it for any file of `browser-view`: the slice changes no look, and the two large guidelines do not fit one slice. The orchestrator accepted this.

Your working directory: `.runs/executor-3/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/executor-3-report.md`. The report file is the input of the cycle's scripts; where writing it is refused, return the report whole as your answer.

## Passages of the spec and the task

### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 61-69

### 4. A thing says that it is a flame or dust

`SceneThing` gets an optional mark: full flame, small flame or dust. The timeline sets it on the campfire, in the extinguished one too, and on the dust and the cloud of a scuffle; other things have none. The stage takes the light on the snow, the embers and the missing shadow from the mark and no longer from the file's address. Grey keeps its present meaning: no light, no embers, a shadow.

The reason of the present shape is recorded for the sibling case, the place of the glow, in `executor-29-report.md` of commit `6c6b35e6`: rejected was "a mark in the timeline of which thing is the character, which is outside the *Change*". It was a limit of that slice, not of the design. The glow's own recognition of the character by address stays, since the page draws no glow.

Rejected: giving the stage lists of addresses that shine, which leaves the meaning of a thing in two places. Cost if wrong: one optional field.

A known limit stays and the skill says it: the shader knows an ember by its strong red, so embers of a variant in another colour do not glow, on the page as in the game.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 109-109

  - ognisko i kurz poznaje po adresie pliku z danych (`stage-things.ts:44`–`54`, `stage-light.ts:51`–`52`). Wariant ogniska pod własnym adresem nie świeciłby na śnieg, jego żar by nie jaśniał, a płonące ognisko i kurz rzucałyby cień;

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
