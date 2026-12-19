# Handoff — executor of slice 25 (stage: make-change, variant "a slice, or the retry of a slice")

You make one slice of a task cycle of the-way. The orchestrator has delegated the intermediate choices of the cycle to itself; nothing here is the human's approval of a choice.

## Where you work
- Worktree (your working directory and the root of relative paths): `the worktree of the task (the repository root)`, branch `task/samouczek`, the slice's base commit `b4702131`; pinned the-way `.the-way` at `0a0ec260`. Dependencies are installed (`node_modules`).
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow its variant "a slice, or the retry of a slice"; read a file it names (`slice.md`, `walkthrough.md`, `ui_check.md`, `fix.md`) only when the step that names it comes. You have no skill tool: a skill a file names by name alone is the `SKILL.md` whose frontmatter `name:` is that name, read as a file under `.the-way` (for example `the-way-maintain-testing-guidelines` is `.the-way/product-guidelines/…`; find it by that `name:` line).
- Stage boundary: this slice only (its section below). You commit it by path (`git add <path> …`, never `git add -A`, `.` or `commit -a`), in messages in English in the repository's style (`feat: :sparkles: …`, `test: :white_check_mark: …`, `refactor: :recycle: …`, `docs: :card_file_box: …`), never skip hooks, do not push. You write no foundation entry unless the slice says so: the foundation entries of the task (D-482, D-518 to D-530 and others) are already written on the branch by the earlier foundation step; read the ones named under *Read* whole.
- Frozen task: `.runs/task-cycles/samouczek/task-frozen.md` (binding). Plan: `.runs/task-cycles/samouczek/plan.md` — do not open it; your section is copied below. There is no spec on this route.
- Answers of the orchestrator's step 4: trust boundary **yes** (`src/browser/sim/saved-game.ts`); irreversible operation **yes** (the raise of the saved-game version, which makes the server discard earlier saves once deployed; the cycle never deploys). This slice's *Risk*: none
- `cycle.md` and the other files of `.runs/task-cycles/samouczek/` (other agents' handoffs, reports, findings) are not yours to read, except the files named here.
- No agent of the cycle runs the full gate (`npm test` without a file argument): its run is the orchestrator's or CI's. You run your slice's focused checks: `npm test -- <one test file>` takes exactly one file (D-77); and, where the slice names it, `python -B .the-way/elements/common/foundation_check.py`. A check that is long (over 15 minutes) is named in the report with its time.
- Your directory for working copies: `.runs/executor-25/`. Report: `.runs/task-cycles/samouczek/reports/executor-25-report.md` — its first line is yours; the report file is the input of the cycle's scripts (`task-cycle/remarks_check.py`), the case the note on report file names leaves open.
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

### Slice 25 — the steps of the first visit of Siedziba

- **Goal:** Siedziba (`headquarters.tsx`, `team-cards.tsx`) puts the marks of its three steps (the task's *To do*, item 2): the content of the tab „Drużyna”, the button of the tab „Skrzynka” and „Wybierz mapę →” on the card of the first character at the camp. With an empty team Siedziba stands with no step, with „Drużyna nie ma jeszcze postaci.” and the open field of the name with „Załóż”; the steps stand right after „Załóż” of the first character (Foundation entries, row 25, through the tracker of Slice 22). The walk at 1280 × 720 and at 360 px with touch goes from a new game through „Załóż” to the three steps, takes a screenshot of each step in both layouts, and checks that no step covers its element, the menu bar or the row of warnings.
- **Change:** `src/browser/view/headquarters.tsx` · `src/browser/view/team-cards.tsx` · `tests/view/tutorial-headquarters.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task-frozen.md:43-43` To do, item 2 · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:487-539` Show a screenshot to the human · `.claude/skills/loop2-play/SKILL.md:597-613` End the check · Foundation entries, rows 15, 25
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-headquarters.test.mjs` (written first) · `npm test -- tests/view/headquarters-screen.test.mjs`
- **Depends on:** Slice 23

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Kroki pierwszej wizyty Siedziby, Postaci i Map stają przy pierwszej wizycie — a po przywróceniu podpowiedzi przy następnej — w której każdy z nich może stanąć tak, jak daje go makieta (na Siedzibie i na Mapach, gdy w obozie jest postać; na Postaci, gdy w obozie jest postać, którą ekran pokazuje), i w trakcie wizyty, gdy to zacznie być prawdą; póki nie stoją, nie liczą się jako pokazane.

## Notes of the orchestrator for this slice
- Your work starts from HEAD `b4702131` (slices 1 to 24 made; slice 24 made the three steps of Postać with `data-tutorial` marks and a walk; the step frame is now `position: fixed`, see slice 18's fix).
- During the fix walk of slice 18, after „Załóż” of the first character on Siedziba no step of Siedziba appeared although D-520 says they stand right after „Załóż”: this is the main thing your slice must make true and walk (new game -> „Załóż” -> the three steps). Find out whether the registry/tracker (slices 21, 22) or the screen is at fault; if the fault is in a file outside your *Change* (`tutorial-tracker.ts`, `screen-registry.ts`, `game-view.ts`), report it and make the smallest fix there, with a test, naming those files in your report as changed outside your *Change*.
- Walk as slice 24's report did: read only its walk section for the way it ran the game and took screenshots (`.runs/task-cycles/samouczek/reports/executor-24-report.md`).
- Compare each step's look with the mockup `siedziba.html` (private notes: the mockups folder in the author's private notes: siedziba.html) and name each difference in the report.
- Numbers of the decisions the foundation step wrote (cite them in lines `// decision: D-nnn` of tests you write): D-482 (whole, replaced), D-518 the animation of the pick (+ task rows 19, 24), D-519 the paused first map run, D-520 task rows 1 and 18 (when steps of a screen stand; return after the hints are brought back), D-521 task row 2 („Dalej” of step 1 of Mapy), D-522 task row 16 („Wyposażenie” picks its tab), D-523 task rows 3 and 4 (window of the first skills; order with steps of Postać), D-524 task row 5 (window of the first bracket), D-525 task row 6 (a step of a later moment and the first play stand only when their element is on the screen; D-517 withdrawn into it), D-526 task row 9 (one hint at a time), D-527 task rows 8 and 23 (rule that cannot start: amber bar), D-528 task rows 13 and 17 (a moment that lasts when hints are brought back; brought-back windows), D-529 task rows 20, 21, 22 (reach, Escape, scrolling), D-530 task row 12 (the name only in the nominative). D-501 holds the step and the window as shared controls, D-40/D-42/D-44/D-274/D-275/D-272/D-447/D-329/D-513/D-499/D-334/D-322/D-442/D-440 are rewritten as the task says. Read each decision you cite whole in `foundations/decisions.md`.
- Every test you write that carries a line `// decision: D-nnn` followed by a quotation must quote, from the beginning of a sentence, a binding sentence of that decision word for word: run `python -B .the-way/elements/common/foundation_check.py` before you finish; it must list nothing but the two lines of `guidelines/styleguide-browser-view.md` that name D-517 (slice 39 fixes them).


## Report
Full report to the path above, as the method gives it: status, commits, each check with its command and exit code, each failing test with its result on the slice's base, **Other places that state what changed**, your own-work check, **Unread material** (each file, entry or passage this handoff names that you did not read whole or read in part, or `none`), **Searches not found or unclear** (or `none`), each reach beyond the handoff, **Defects left uncorrected** where you correct, working copies. Return: status, commits, a one-line check result naming what failed or did not run, the report path.
