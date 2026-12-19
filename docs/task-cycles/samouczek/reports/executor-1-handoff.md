# Handoff — executor of slice 1 (stage: make-change, variant "a slice, or the retry of a slice")

You make one slice of a task cycle of the-way. The orchestrator has delegated the intermediate choices of the cycle to itself; nothing here is the human's approval of a choice.

## Where you work
- Worktree (your working directory and the root of relative paths): `the worktree of the task (the repository root)`, branch `task/samouczek`, the slice's base commit `110a0406`; pinned the-way `.the-way` at `0a0ec260`. Dependencies are installed (`node_modules`).
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow its variant "a slice, or the retry of a slice"; read a file it names (`slice.md`, `walkthrough.md`, `ui_check.md`, `fix.md`) only when the step that names it comes. You have no skill tool: a skill a file names by name alone is the `SKILL.md` whose frontmatter `name:` is that name, read as a file under `.the-way` (for example `the-way-maintain-testing-guidelines` is `.the-way/product-guidelines/…`; find it by that `name:` line).
- Stage boundary: this slice only (its section below). You commit it by path (`git add <path> …`, never `git add -A`, `.` or `commit -a`), in messages in English in the repository's style (`feat: :sparkles: …`, `test: :white_check_mark: …`, `refactor: :recycle: …`, `docs: :card_file_box: …`), never skip hooks, do not push. You write no foundation entry unless the slice says so: the foundation entries of the task (D-482, D-518 to D-530 and others) are already written on the branch by the earlier foundation step; read the ones named under *Read* whole.
- Frozen task: `.runs/task-cycles/samouczek/task-frozen.md` (binding). Plan: `.runs/task-cycles/samouczek/plan.md` — do not open it; your section is copied below. There is no spec on this route.
- Answers of the orchestrator's step 4: trust boundary **yes** (`src/browser/sim/saved-game.ts`); irreversible operation **yes** (the raise of the saved-game version, which makes the server discard earlier saves once deployed; the cycle never deploys). This slice's *Risk*: none
- `cycle.md` and the other files of `.runs/task-cycles/samouczek/` (other agents' handoffs, reports, findings) are not yours to read, except the files named here.
- No agent of the cycle runs the full gate (`npm test` without a file argument): its run is the orchestrator's or CI's. You run your slice's focused checks: `npm test -- <one test file>` takes exactly one file (D-77); and, where the slice names it, `python -B .the-way/elements/common/foundation_check.py`. A check that is long (over 15 minutes) is named in the report with its time.
- Your directory for working copies: `.runs/executor-1/`. Report: `.runs/task-cycles/samouczek/reports/executor-1-report.md` — its first line is yours; the report file is the input of the cycle's scripts (`task-cycle/remarks_check.py`), the case the note on report file names leaves open.
- Guidelines: read each guideline file named under *Read* whole (`guidelines/…`), and `src/browser/AGENTS.md` where named. Where your work reaches a part the selection did not cover, read that part's guidelines yourself and name the reach in the report.
- Walks: where the section says the slice walks the running product, follow `.the-way/task-cycle/change/walkthrough.md` and `.the-way/task-cycle/change/ui_check.md`, running the product as `.claude/skills/loop2-play/SKILL.md` gives (sections named under *Read*). A screenshot shown to the human goes where `ui_check.md` and that skill say; the record's copy keeps no image.

## Working copies (copied word for word from the cycle's skill)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason.

Before you return remove your copy (a worktree with `git worktree remove --force`, then `git worktree prune`), by its path written out in full, never through a shell variable, and state in the report where each stood and that it was removed.

## Your slice (copied word for word from the plan)

### Slice 1 — the screens stop drawing the old hints

- **Goal:** The game shows no hint frame of the old tutorial anywhere: the entries of the screen Mapy (`maps-entry.ts`), of the screen of a map run (`run-entry.ts`) and of the program panels (`program-panel-acts.ts`) stop giving their screens the store's tracker of the hints, so each screen draws no hint, as a screen given none already does (the task's *To do*, item 1, last bullet: today's hint frame and its code go). The store still makes its tracker, and the code of the frame, of the tracker and of the hints in the screens stays for Slices 2 to 11, which delete it with no change a player sees. In `tests/view/account-screen.test.mjs`, the case „a send leads to the screen of the map run and „Zakończ” to the screen Postać …” loses its part on the hints counted at „Zakończ” (its line `decision: D-207` on a hint counted as shown goes with it; a save after a hint counts comes back in Slice 21). Tests that expected a hint drawn through an entry are taken out with the hint, each with its cause named, as the rule *Changing an existing test* of the testing guidelines asks. The walk: on the page of a map with a character, on the screen of a map run and in its program column, at 1280 × 720 and at 360 px with touch, no frame with „✕” stands.
- **Change:** `src/browser/view/maps-entry.ts` · `src/browser/view/run-entry.ts` · `src/browser/view/program-panel-acts.ts` · `tests/view/account-screen.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `tests/view/account-screen.test.mjs:4587-4654` the case of a send and „Zakończ” · `.runs/task-cycles/samouczek/task-frozen.md:42-42` To do, item 1, last bullet · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:597-613` End the check
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/account-screen.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` · `npm test -- tests/view/run-screen.test.mjs` · `npm test -- tests/view/program-panel.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` (its reports of quotations in the files of the old tutorial named under *Foundation entries* stand until Slice 11)
- **Depends on:** Foundation entries, row 1

## Notes of the orchestrator for this slice
- Your work starts from HEAD `110a0406`, which holds the foundation entries; the slice's range for review starts at `31b454d7` so that its review also covers them.
- Walk: the slice's section says "The walk"; run the product as `.claude/skills/loop2-play/SKILL.md` gives and check at 1280 x 720 and 360 px with touch that no frame with "✕" stands. This walk runs the product as `task-cycle/change/walkthrough.md` gives.
- Foundation entries of the task are written; `foundation_check.py` still reports errors (about 98) that are stale quotations of the old tutorial in files Slices 2 to 11 delete or rewrite: name them in the report, do not fix files outside this slice's *Change*.


## Report
Full report to the path above, as the method gives it: status, commits, each check with its command and exit code, each failing test with its result on the slice's base, **Other places that state what changed**, your own-work check, **Unread material** (each file, entry or passage this handoff names that you did not read whole or read in part, or `none`), **Searches not found or unclear** (or `none`), each reach beyond the handoff, **Defects left uncorrected** where you correct, working copies. Return: status, commits, a one-line check result naming what failed or did not run, the report path.
