# Handoff — executor of slice 32 (stage: make-change, variant "a slice, or the retry of a slice")

You make one slice of a task cycle of the-way. The orchestrator has delegated the intermediate choices of the cycle to itself; nothing here is the human's approval of a choice.

## Where you work
- Worktree (your working directory and the root of relative paths): `the worktree of the task (the repository root)`, branch `task/samouczek`, the slice's base commit `ef3c62bf`; pinned the-way `.the-way` at `0a0ec260`. Dependencies are installed (`node_modules`).
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow its variant "a slice, or the retry of a slice"; read a file it names (`slice.md`, `walkthrough.md`, `ui_check.md`, `fix.md`) only when the step that names it comes. You have no skill tool: a skill a file names by name alone is the `SKILL.md` whose frontmatter `name:` is that name, read as a file under `.the-way` (for example `the-way-maintain-testing-guidelines` is `.the-way/product-guidelines/…`; find it by that `name:` line).
- Stage boundary: this slice only (its section below). You commit it by path (`git add <path> …`, never `git add -A`, `.` or `commit -a`), in messages in English in the repository's style (`feat: :sparkles: …`, `test: :white_check_mark: …`, `refactor: :recycle: …`, `docs: :card_file_box: …`), never skip hooks, do not push. You write no foundation entry unless the slice says so: the foundation entries of the task (D-482, D-518 to D-530 and others) are already written on the branch by the earlier foundation step; read the ones named under *Read* whole.
- Frozen task: `.runs/task-cycles/samouczek/task-frozen.md` (binding). Plan: `.runs/task-cycles/samouczek/plan.md` — do not open it; your section is copied below. There is no spec on this route.
- Answers of the orchestrator's step 4: trust boundary **yes** (`src/browser/sim/saved-game.ts`); irreversible operation **yes** (the raise of the saved-game version, which makes the server discard earlier saves once deployed; the cycle never deploys). This slice's *Risk*: none
- `cycle.md` and the other files of `.runs/task-cycles/samouczek/` (other agents' handoffs, reports, findings) are not yours to read, except the files named here.
- No agent of the cycle runs the full gate (`npm test` without a file argument): its run is the orchestrator's or CI's. You run your slice's focused checks: `npm test -- <one test file>` takes exactly one file (D-77); and, where the slice names it, `python -B .the-way/elements/common/foundation_check.py`. A check that is long (over 15 minutes) is named in the report with its time.
- Your directory for working copies: `.runs/executor-32/`. Report: `.runs/task-cycles/samouczek/reports/executor-32-report.md` — its first line is yours; the report file is the input of the cycle's scripts (`task-cycle/remarks_check.py`), the case the note on report file names leaves open.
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

### Slice 32 — the later steps at the unsaved changes and at an amber bar

- **Goal:** The program puts the marks of the later step of the change of the copy on the line „Niezapisane zmiany.” with „Zapisz w programie” (`program-head.tsx`) and of the rule that cannot start on the amber bar of each rule of the copy (`rule-row.tsx`); the step stands at the highest amber bar on the screen and stays at it while it is amber, then moves to the highest other amber bar, the moment lasting while any bar is amber; a rule whose action goes on while another wins starts no moment; a rule hidden in a folded group, under the editing or under another tab of the phone gives no step until it comes back (Foundation entries, rows 30, 32, 46; the task's *To do*, item 8). Walk at 1280 × 720 and at 360 px with touch with a program of two amber rules, with a screenshot of each step in both layouts.
- **Change:** `src/browser/view/program-head.tsx` · `src/browser/view/rule-row.tsx` · `tests/view/tutorial-copy-amber.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task-frozen.md:57-60` To do, item 8, the copy and the amber bar · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:401-472` Compose a game state · `.claude/skills/loop2-play/SKILL.md:487-539` Show a screenshot to the human · Foundation entries, rows 30, 32, 46
- **Model:** same — it chooses the one amber bar a step follows and keeps it as bars change
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-copy-amber.test.mjs` (written first) · `npm test -- tests/view/rule-plaques.test.mjs` · `npm test -- tests/view/program-panel.test.mjs`
- **Depends on:** Slices 21, 30

Rows of the task's *Settlements to record* that the section above names:
- row 6 — Krok późniejszej chwili i pierwsze odtworzenie animacji wyboru stoją tylko wtedy, gdy ich element jest na ekranie; póki element jest schowany, nie stoją i nie liczą się jako pokazane, a stają, gdy element wraca, jeśli chwila wciąż trwa — animacja, gdy wraca lista programu, a kopia wciąż ma dwie reguły, i wtedy wyprawa staje w pauzie.
- row 8 — Reguła, której czynność trwa, gdy wygrywa już inna, nie zaczyna chwili „reguła, która nie może ruszyć”: krok tej chwili stoi tylko przy bursztynowym pasku, a taka reguła zaczyna chwilę, gdy jej czynność się skończy, a jej pasek stanie bursztynowy.
- row 23 — Krok chwili reguły, która nie może ruszyć, stoi przy najwyższym bursztynowym pasku na ekranie i zostaje przy nim, póki ten pasek jest bursztynowy, a gdy przestaje, przechodzi do najwyższego innego bursztynowego paska na ekranie; chwila trwa, póki jakikolwiek pasek jest bursztynowy.

## Notes of the orchestrator for this slice
- Your work starts from HEAD `ef3c62bf` (slices 1 to 31 made). Slices 30 and 31 reports show how marks and walks are done (`.runs/task-cycles/samouczek/reports/executor-31-report.md`, walk section).
- Programs with two amber rules: compose the game state as `.claude/skills/loop2-play/SKILL.md` gives (a rule of the copy that the map of the run suppresses or whose action cannot be carried out); the amber bar is the bar D-308 gives a rule that cannot start.
- Reuse the test harness of `tests/view/tutorial-first-run-steps.test.mjs` and `tutorial-band-chill.test.mjs` by import if a helper exists, or keep your own short one.
- Numbers of the decisions the foundation step wrote (cite them in lines `// decision: D-nnn` of tests you write): D-482 (whole, replaced), D-518 the animation of the pick (+ task rows 19, 24), D-519 the paused first map run, D-520 task rows 1 and 18 (when steps of a screen stand; return after the hints are brought back), D-521 task row 2 („Dalej” of step 1 of Mapy), D-522 task row 16 („Wyposażenie” picks its tab), D-523 task rows 3 and 4 (window of the first skills; order with steps of Postać), D-524 task row 5 (window of the first bracket), D-525 task row 6 (a step of a later moment and the first play stand only when their element is on the screen; D-517 withdrawn into it), D-526 task row 9 (one hint at a time), D-527 task rows 8 and 23 (rule that cannot start: amber bar), D-528 task rows 13 and 17 (a moment that lasts when hints are brought back; brought-back windows), D-529 task rows 20, 21, 22 (reach, Escape, scrolling), D-530 task row 12 (the name only in the nominative). D-501 holds the step and the window as shared controls, D-40/D-42/D-44/D-274/D-275/D-272/D-447/D-329/D-513/D-499/D-334/D-322/D-442/D-440 are rewritten as the task says. Read each decision you cite whole in `foundations/decisions.md`.
- Every test you write that carries a line `// decision: D-nnn` followed by a quotation must quote, from the beginning of a sentence, a binding sentence of that decision word for word: run `python -B .the-way/elements/common/foundation_check.py` before you finish; it must list nothing but the two lines of `guidelines/styleguide-browser-view.md` that name D-517 (slice 39 fixes them).
- Steps and windows stand in any test game that has a character in the camp, take the focus and add a save. Before you finish run, one by one, `npm test -- tests/view/screen-focus.test.mjs`, `tests/view/account-screen.test.mjs` and the test files of the screens your slice touches; a game a case builds only as a setting gets the tutorial hints as shown (fixtures only, never an assertion changed to pass).
- Also run `npm test -- tests/invariants/test_browser_view_token_values.py` (a bare `window` string literal in `src/browser/view/` is read as a colour: use `WINDOW_KIND` of `src/browser/sim/data/hints.ts`) and `npm test -- tests/quality/test_function_and_file_size.py` before you finish.
- The first map run of a game starts paused under the window „Jak myśli {imię}” (slice 29): to get a running map run in a walk or a test, click „Pomiń samouczek” then „Wznów”, or give the game the hints as shown.


## Report
Full report to the path above, as the method gives it: status, commits, each check with its command and exit code, each failing test with its result on the slice's base, **Other places that state what changed**, your own-work check, **Unread material** (each file, entry or passage this handoff names that you did not read whole or read in part, or `none`), **Searches not found or unclear** (or `none`), each reach beyond the handoff, **Defects left uncorrected** where you correct, working copies. Return: status, commits, a one-line check result naming what failed or did not run, the report path.
