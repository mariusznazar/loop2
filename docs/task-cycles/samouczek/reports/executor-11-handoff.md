# Handoff — executor of slice 11 (stage: make-change, variant "a slice, or the retry of a slice")

You make one slice of a task cycle of the-way. The orchestrator has delegated the intermediate choices of the cycle to itself; nothing here is the human's approval of a choice.

## Where you work
- Worktree (your working directory and the root of relative paths): `the worktree of the task (the repository root)`, branch `task/samouczek`, the slice's base commit `81c188ca`; pinned the-way `.the-way` at `0a0ec260`. Dependencies are installed (`node_modules`).
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow its variant "a slice, or the retry of a slice"; read a file it names (`slice.md`, `walkthrough.md`, `ui_check.md`, `fix.md`) only when the step that names it comes. You have no skill tool: a skill a file names by name alone is the `SKILL.md` whose frontmatter `name:` is that name, read as a file under `.the-way` (for example `the-way-maintain-testing-guidelines` is `.the-way/product-guidelines/…`; find it by that `name:` line).
- Stage boundary: this slice only (its section below). You commit it by path (`git add <path> …`, never `git add -A`, `.` or `commit -a`), in messages in English in the repository's style (`feat: :sparkles: …`, `test: :white_check_mark: …`, `refactor: :recycle: …`, `docs: :card_file_box: …`), never skip hooks, do not push. You write no foundation entry unless the slice says so: the foundation entries of the task (D-482, D-518 to D-530 and others) are already written on the branch by the earlier foundation step; read the ones named under *Read* whole.
- Frozen task: `.runs/task-cycles/samouczek/task-frozen.md` (binding). Plan: `.runs/task-cycles/samouczek/plan.md` — do not open it; your section is copied below. There is no spec on this route.
- Answers of the orchestrator's step 4: trust boundary **yes** (`src/browser/sim/saved-game.ts`); irreversible operation **yes** (the raise of the saved-game version, which makes the server discard earlier saves once deployed; the cycle never deploys). This slice's *Risk*: none
- `cycle.md` and the other files of `.runs/task-cycles/samouczek/` (other agents' handoffs, reports, findings) are not yours to read, except the files named here.
- No agent of the cycle runs the full gate (`npm test` without a file argument): its run is the orchestrator's or CI's. You run your slice's focused checks: `npm test -- <one test file>` takes exactly one file (D-77); and, where the slice names it, `python -B .the-way/elements/common/foundation_check.py`. A check that is long (over 15 minutes) is named in the report with its time.
- Your directory for working copies: `.runs/executor-11/`. Report: `.runs/task-cycles/samouczek/reports/executor-11-report.md` — its first line is yours; the report file is the input of the cycle's scripts (`task-cycle/remarks_check.py`), the case the note on report file names leaves open.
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

### Slice 11 — the hint frame and its sample are deleted

- **Goal:** `src/browser/view/maps-screen.tsx` no longer imports `focusClearOfHints` from `react-hint.tsx` (lines about 33, 179 and 350): where it called it, it gives the focus to the control itself, as Slice 10 did in `rule-list.tsx` and `open-rule.ts`, and no file but the deleted ones imports `react-hint.tsx` afterwards (the orchestrator added this after Slice 10's report found the use; `send-card.tsx` keeps its `hint` prop and must hold no import of the frame, check it with a search before deleting). `src/browser/view/controls/react-hint.tsx` is deleted, with its test `tests/view/hint-frame.test.mjs`, its sample on the kitchen-sink page (`src/browser/kitchen-sink/hint-samples.tsx`, and its group in `kitchen-sink.tsx`) and the section „the hint of the tutorial (D-482)” of `tests/view/shared-controls.test.mjs` (lines 3384–3511), whose quotation of D-44's dropped sentence goes with it. The rules `.hint`, `.hint-place` and their comments in `src/browser/styles.css` stay for Slice 17, which puts the step's rules in their place, and the rules of the hint samples in `src/browser/kitchen-sink/kitchen-sink.css` stay for Slice 20; both are then rules of no element. After this slice no file of the product imports the frame, and the check of the foundation reports no quotation of the old tutorial's sentences.
- **Change:** `src/browser/view/maps-screen.tsx` · `src/browser/view/controls/react-hint.tsx` · `src/browser/kitchen-sink/hint-samples.tsx` · `src/browser/kitchen-sink/kitchen-sink.tsx` · `tests/view/hint-frame.test.mjs` · `tests/view/shared-controls.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `tests/view/shared-controls.test.mjs:3380-3515` the section of the hint frame · `.runs/task-cycles/samouczek/task-frozen.md:41-42` To do, item 1, the kitchen-sink page and the removal
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 9, 10

## Notes of the orchestrator for this slice
- Your work starts from HEAD `81c188ca` (slices 1 to 10 made). Report paths are relative to the worktree root `the worktree of the task (the repository root)` — never write under `the ignored `.runs/` directory of the main checkout `.
- Reading budget: you do not need to read whole the files you delete (`react-hint.tsx`, `hint-samples.tsx`, `tests/view/hint-frame.test.mjs`): search them for what other files import from them. The new item of your *Change*, `src/browser/view/maps-screen.tsx`, uses `focusClearOfHints` near lines 33, 179 and 350 — replace those calls by giving the focus to the control itself (as slice 10 did in `rule-list.tsx`; see that commit `81c188ca`).
- Before deleting `react-hint.tsx`, run a search over `src/` and `tests/` for every import of it and of its exports (`ReactHints`, `focusClearOfHints`, …); `send-card.tsx` must hold none; fix any other importer inside your *Change* only, and report any importer outside it.


## Report
Full report to the path above, as the method gives it: status, commits, each check with its command and exit code, each failing test with its result on the slice's base, **Other places that state what changed**, your own-work check, **Unread material** (each file, entry or passage this handoff names that you did not read whole or read in part, or `none`), **Searches not found or unclear** (or `none`), each reach beyond the handoff, **Defects left uncorrected** where you correct, working copies. Return: status, commits, a one-line check result naming what failed or did not run, the report path.
