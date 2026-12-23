# Handoff — slice 13

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku. Your slice's base: d9e8e0d9. Merge commits of task/strona-przegladu-rysunkow on the branch are another task's work.
- Method: .the-way/task-cycle/change/SKILL.md, read whole; your variant: "a slice, or the retry of a slice" (it names task-cycle/change/slice.md).
- Below is your section of the plan, word for word, with today's ranges of the decisions. Read what its *Read* names. Task, spec and plan are in .runs/task-cycles/ruch-osobno-od-rysunku/ (task.md, spec.md, plan.md); do not read cycle.md or other files there beyond those named.
- Where the root AGENTS.md asks for the styleguide whole, your *Read* names the part meant; a guideline file not named there is not needed.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-13-report.md
- Task 2 is merged into this branch up to its current head; line ranges may have moved: find passages by their names.
- Your walk runs the product as .the-way/task-cycle/change/walkthrough.md gives. Check free memory right before each browser (at least 6 GB free, else wait and check each minute); one browser at a time, closed at once; other sessions on this machine use browsers too. the three.js trial copy beside the repository is read only.
- Screenshots for the pull request description: keep them as the play skill and ui_check.md say (the place the foundation settles, never in the record directory); name each with what it shows in your report.
- A weak spot the earlier art reviews named (reports/review-slice-3-report.md, review-slice-4-report.md, *Minor*): look at those postures.
- Stage files by explicit paths, never `git add -A`; temporary files only under your directory.
- Your directory for working copies: .runs/executor-13/
- Memory on this machine is scarce: Node tests at most 3 processes at once (--test-concurrency=3), never the full gate (CI runs it); a command killed for lack of memory is not a test failure, rerun it later; a browser only where your Goal asks, one at a time, with at least 6 GB free, closed at once.

### Slice 13 — the trial movement stands on the page and is looked at

- **Goal:** This slice starts only once the branch holds task 2's page, its server and the checks of its builds, committed on task 2's branch and merged into this one; where the names in the merged code differ from those given here, the merged code holds. `src/browser/drawings/trial-movement.ts` holds the trial movement, its play and its thing, and `src/browser/drawings/trial-thing.png` the thing: an oblong picture whose two ends differ in shape and colour, in the drawings `straight` and `slanted`. The movement imitates no action, plays once and uses everything the list of decision 8 of the spec names. One place of the page hands it to the list, and a comment there says that whichever of tasks 6, 7 and 8 first gives both characters a real movement removes the trial. The page that `npm run drawings` opens shows its row, labelled as a trial, at the mage and at the craftsman in both sizes, and the labelled gap at a variant. The slice then walks through the page itself, and its walk also covers what Slices 3, 4, 7, 11 and 12 left to it: items 2 and 4 of the task's To do and its second acceptance criterion. It looks at both characters, at both sizes, in normal and in reduced motion, facing both ways: the thing in the hand in every image that holds it, equal pixels of figure and thing, no painted arm beside a new one, the far arm and the shadow in their places, the feet on the ground. For the gap it uses a made-up variant that does not stay in the repository. Its screenshots go where the play skill says, for the description of the request. Weak pixels, points or boxes are mended in the pictures and the data of *Change*. One browser at a time, only with at least 6 GB of memory free, closed at once. The entry of the page may stand in another file of the merged task 2 than named here.
- **Change:** `src/browser/drawings/trial-movement.ts` · `src/browser/drawings/trial-thing.png` · `src/browser/drawings/drawings-page.tsx` · `tests/view/drawings-page.test.mjs` · `src/browser/sim/data/figures.ts` · `assets/sprites/mage-bodies.png` · `assets/sprites/mage-arms.png` · `assets/sprites/craftsman-bodies.png` · `assets/sprites/craftsman-arms.png`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1715-1758` The screen of a map run · `.claude/skills/loop2-scene-art/SKILL.md` · `.claude/skills/loop2-play/SKILL.md:62-103` Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:466-505` Check the look of the scene, the browser and its card · `.claude/skills/loop2-play/SKILL.md:626-752` Show a screenshot to the human, to End the check · `.the-way/task-cycle/change/ui_check.md` · `.the-way/task-cycle/change/walkthrough.md` · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:12-20` Words used below, in Intent · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:71-103` 2. A described movement is a list of images that name part drawings · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:127-147` 4. Arms and armless bodies of today's characters · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:179-197` 6. A thing in the hand has two drawings and quarter turns · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:206-224` 8. The trial movement lives with the drawings page · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:225-242` 9. The page shows every described movement by itself · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:36-40` To do, item 2 · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:45-49` To do, item 4 · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:62-64` Acceptance criteria · `src/browser/sim/data/figure-parts.ts` · `foundations/decisions.md:6092-6110` D-600 · `foundations/decisions.md:12786-12865` D-349 · `foundations/decisions.md:14159-14175` D-415 · Foundation entries, rows 1, 2 and 7
- **Model:** strongest — the trial is designed here and the drawings are judged by eye in motion
- **Risk:** trust boundary — assets/sprites/**, and the picture of the trial that the page's command takes
- **Checks:** first a failing case in `npm test -- tests/view/drawings-page.test.mjs`: the trial's row at both characters · `npm run drawings -- --build-only` · the walk of the *Goal* · a one-time script that prints, for the trial, every drawing, turn and field of decision 8 as used · `npm test -- tests/view/scene-figure.test.mjs` · `npm test -- tests/view/drawings-list.test.mjs` · `npm test -- tests/invariants/test_application_build_drawings.py` · `git status --short assets/sprite-variants` empty at the end · `npx eslint` and `npx prettier --check` over the changed code files · `npm run typecheck`
- **Depends on:** Slice 10 · Slice 11 · Slice 12

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Ruch postaci jest opisany w danych gry osobno od rysunku, więc jeden opis porusza każdą postacią, a nowa postać przejmuje go bez pisania ruchu od nowa. — D-710

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-710 — how a character's movement is described — D-710
- Foundation entries, row 2 — D-711 — how the scene draws a described movement — D-711
- Foundation entries, row 7 — application-build-drawings

## Working copies (word for word from the cycle's rules)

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
