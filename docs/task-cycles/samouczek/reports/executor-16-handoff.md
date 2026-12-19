# Handoff — executor of slice 16 (stage: make-change, variant "a slice, or the retry of a slice")

You make one slice of a task cycle of the-way. The orchestrator has delegated the intermediate choices of the cycle to itself; nothing here is the human's approval of a choice.

## Where you work
- Worktree (your working directory and the root of relative paths): `the worktree of the task (the repository root)`, branch `task/samouczek`, the slice's base commit `0f499d62`; pinned the-way `.the-way` at `0a0ec260`. Dependencies are installed (`node_modules`).
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow its variant "a slice, or the retry of a slice"; read a file it names (`slice.md`, `walkthrough.md`, `ui_check.md`, `fix.md`) only when the step that names it comes. You have no skill tool: a skill a file names by name alone is the `SKILL.md` whose frontmatter `name:` is that name, read as a file under `.the-way` (for example `the-way-maintain-testing-guidelines` is `.the-way/product-guidelines/…`; find it by that `name:` line).
- Stage boundary: this slice only (its section below). You commit it by path (`git add <path> …`, never `git add -A`, `.` or `commit -a`), in messages in English in the repository's style (`feat: :sparkles: …`, `test: :white_check_mark: …`, `refactor: :recycle: …`, `docs: :card_file_box: …`), never skip hooks, do not push. You write no foundation entry unless the slice says so: the foundation entries of the task (D-482, D-518 to D-530 and others) are already written on the branch by the earlier foundation step; read the ones named under *Read* whole.
- Frozen task: `.runs/task-cycles/samouczek/task-frozen.md` (binding). Plan: `.runs/task-cycles/samouczek/plan.md` — do not open it; your section is copied below. There is no spec on this route.
- Answers of the orchestrator's step 4: trust boundary **yes** (`src/browser/sim/saved-game.ts`); irreversible operation **yes** (the raise of the saved-game version, which makes the server discard earlier saves once deployed; the cycle never deploys). This slice's *Risk*: none
- `cycle.md` and the other files of `.runs/task-cycles/samouczek/` (other agents' handoffs, reports, findings) are not yours to read, except the files named here.
- No agent of the cycle runs the full gate (`npm test` without a file argument): its run is the orchestrator's or CI's. You run your slice's focused checks: `npm test -- <one test file>` takes exactly one file (D-77); and, where the slice names it, `python -B .the-way/elements/common/foundation_check.py`. A check that is long (over 15 minutes) is named in the report with its time.
- Your directory for working copies: `.runs/executor-16/`. Report: `.runs/task-cycles/samouczek/reports/executor-16-report.md` — its first line is yours; the report file is the input of the cycle's scripts (`task-cycle/remarks_check.py`), the case the note on report file names leaves open.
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

### Slice 16 — the tokens of the tutorial and the picture of a window

- **Goal:** `src/browser/tokens.css` holds the new tokens of the plan's *Choices*, each with its `Source:` — copied: „`--tutorial-picture-layer`, the amber layer of 12 % that the mockup draws at `postac.html` line 153; `--tutorial-step-dim`, the dimming the mockup draws under a step at `samouczek.html` line 167; `--tutorial-window-dim`, the dimming under a window at `samouczek.html` line 175; the shadows of the frame of a step and of a window at `samouczek.html` lines 169 and 178 where no token of the file holds the same value; Source: Mariusz's choice from the review of the mockups of 2026-12-11, the file and the line.” A new part `src/browser/view/tutorial-picture.tsx` draws the picture at the top of a window that opens a new part of the game (Foundation entries, rows 10 and 34): the middle of the band of Siedziba — the clearing, the campfire in the middle, the chest at the right, the character at the left — at twice the pixel size, 96 px high, as `campDrawing` of `camp-picture.ts` composes the band, under the amber layer, its fire burning as in the band and standing on one frame under the system's setting of reduced motion (the plan's *Choices*); its rules stand in a new stylesheet of the tutorial's parts, `src/browser/tutorial.css`, linked in `src/browser/index.html` after `/styles.css`. Nothing a player sees changes: no window stands yet. The walk of the picture is left to Slice 26, which shows it, with the requirements of the task's *To do*, item 1, third bullet (the picture of the window) and Settlements to record, row 10.
- **Change:** `src/browser/tokens.css` · `src/browser/tutorial.css` · `src/browser/index.html` · `src/browser/view/tutorial-picture.tsx` · `tests/view/tutorial-picture.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/tokens.css:140-175` the tokens of blocks and pictures · `src/browser/view/camp-picture.ts` · `src/browser/view/camp.tsx` · `foundations/decisions.md:5468-5531` D-272 · `foundations/decisions.md:11577-11650` D-389 · `.runs/task-cycles/samouczek/task-frozen.md:37-37` To do, item 1, the picture · `.runs/task-cycles/samouczek/task-frozen.md:273-274` Questions carried to cycle, the fire and the token · Foundation entries, rows 6, 10, 21, 34
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-picture.test.mjs` (written first) · `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_design_token_contrast.py`
- **Depends on:** Foundation entries, rows 10, 34

Rows of the task's *Settlements to record* that the section above names:
- row 10 — Obraz na górze okna samouczka, które otwiera nową część gry, to środek pasa Siedziby — polana, ognisko w środku, skrzynia po prawej, postać po lewej, w dwukrotnym rozmiarze pikseli, 96 px wysokości — pod bursztynową warstwą 12 % z makiety.

## Notes of the orchestrator for this slice
- Your work starts from HEAD `0f499d62` (slices 1 to 15 made).
- The picture of the window reuses `campDrawing` of `src/browser/view/camp-picture.ts`; this slice shows nothing yet (no window stands), so its walk is left to slice 26.
- Numbers of the decisions the foundation step wrote (cite them in lines `// decision: D-nnn` of tests you write): D-482 (whole, replaced), D-518 the animation of the pick (+ task rows 19, 24), D-519 the paused first map run, D-520 task rows 1 and 18 (when steps of a screen stand; return after the hints are brought back), D-521 task row 2 („Dalej” of step 1 of Mapy), D-522 task row 16 („Wyposażenie” picks its tab), D-523 task rows 3 and 4 (window of the first skills; order with steps of Postać), D-524 task row 5 (window of the first bracket), D-525 task row 6 (a step of a later moment and the first play stand only when their element is on the screen; D-517 withdrawn into it), D-526 task row 9 (one hint at a time), D-527 task rows 8 and 23 (rule that cannot start: amber bar), D-528 task rows 13 and 17 (a moment that lasts when hints are brought back; brought-back windows), D-529 task rows 20, 21, 22 (reach, Escape, scrolling), D-530 task row 12 (the name only in the nominative). D-501 holds the step and the window as shared controls, D-40/D-42/D-44/D-274/D-275/D-272/D-447/D-329/D-513/D-499/D-334/D-322/D-442/D-440 are rewritten as the task says. Read each decision you cite whole in `foundations/decisions.md`.


## Report
Full report to the path above, as the method gives it: status, commits, each check with its command and exit code, each failing test with its result on the slice's base, **Other places that state what changed**, your own-work check, **Unread material** (each file, entry or passage this handoff names that you did not read whole or read in part, or `none`), **Searches not found or unclear** (or `none`), each reach beyond the handoff, **Defects left uncorrected** where you correct, working copies. Return: status, commits, a one-line check result naming what failed or did not run, the report path.
