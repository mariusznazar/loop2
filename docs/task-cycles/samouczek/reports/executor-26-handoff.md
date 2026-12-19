# Handoff — executor of slice 26 (stage: make-change, variant "a slice, or the retry of a slice")

You make one slice of a task cycle of the-way. The orchestrator has delegated the intermediate choices of the cycle to itself; nothing here is the human's approval of a choice.

## Where you work
- Worktree (your working directory and the root of relative paths): `the worktree of the task (the repository root)`, branch `task/samouczek`, the slice's base commit `1930e45d`; pinned the-way `.the-way` at `0a0ec260`. Dependencies are installed (`node_modules`).
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow its variant "a slice, or the retry of a slice"; read a file it names (`slice.md`, `walkthrough.md`, `ui_check.md`, `fix.md`) only when the step that names it comes. You have no skill tool: a skill a file names by name alone is the `SKILL.md` whose frontmatter `name:` is that name, read as a file under `.the-way` (for example `the-way-maintain-testing-guidelines` is `.the-way/product-guidelines/…`; find it by that `name:` line).
- Stage boundary: this slice only (its section below). You commit it by path (`git add <path> …`, never `git add -A`, `.` or `commit -a`), in messages in English in the repository's style (`feat: :sparkles: …`, `test: :white_check_mark: …`, `refactor: :recycle: …`, `docs: :card_file_box: …`), never skip hooks, do not push. You write no foundation entry unless the slice says so: the foundation entries of the task (D-482, D-518 to D-530 and others) are already written on the branch by the earlier foundation step; read the ones named under *Read* whole.
- Frozen task: `.runs/task-cycles/samouczek/task-frozen.md` (binding). Plan: `.runs/task-cycles/samouczek/plan.md` — do not open it; your section is copied below. There is no spec on this route.
- Answers of the orchestrator's step 4: trust boundary **yes** (`src/browser/sim/saved-game.ts`); irreversible operation **yes** (the raise of the saved-game version, which makes the server discard earlier saves once deployed; the cycle never deploys). This slice's *Risk*: none
- `cycle.md` and the other files of `.runs/task-cycles/samouczek/` (other agents' handoffs, reports, findings) are not yours to read, except the files named here.
- No agent of the cycle runs the full gate (`npm test` without a file argument): its run is the orchestrator's or CI's. You run your slice's focused checks: `npm test -- <one test file>` takes exactly one file (D-77); and, where the slice names it, `python -B .the-way/elements/common/foundation_check.py`. A check that is long (over 15 minutes) is named in the report with its time.
- Your directory for working copies: `.runs/executor-26/`. Report: `.runs/task-cycles/samouczek/reports/executor-26-report.md` — its first line is yours; the report file is the input of the cycle's scripts (`task-cycle/remarks_check.py`), the case the note on report file names leaves open.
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

### Slice 26 — the window of the first skills on Postać

- **Goal:** The screen Postać puts the mark of the window of the first skills on an element that stands with the tab „Umiejętności” (the task's *To do*, item 6): the window stands at the entering of Postać on which that tab stands, after the steps of Slice 24 where both fall on one entering (Foundation entries, rows 27, 28), with „Nowe · Umiejętności”, „{imię} nabiera wprawy”, the three points and the note, the picture of Slice 16 at the top, and „Pokaż umiejętności”, which picks the tab „Umiejętności”; brought back, it stands at the next such entering (Foundation entries, row 40). This is the first slice that shows a window, so its walk covers what Slices 16 and 19 left to it — the task's *To do*, item 1, second, third and fourth bullets for the window, and Settlements to record, row 10: the window in the middle, its picture (the middle of the band of Siedziba, 96 px, the amber layer, the fire), out of reach and Escape as a step of a first visit, no scrolling to the side at 360 px. Walk at 1280 × 720 and at 360 px with touch, with a screenshot of the window in both layouts.
- **Change:** `src/browser/view/character-screen.tsx` · `tests/view/tutorial-skills-window.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task-frozen.md:36-38` To do, item 1, the window and its picture · `.runs/task-cycles/samouczek/task-frozen.md:51-51` To do, item 6 · `foundations/decisions.md:8026-8090` D-199 · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:401-472` Compose a game state · `.claude/skills/loop2-play/SKILL.md:487-539` Show a screenshot to the human · Foundation entries, rows 10, 27, 28, 34, 40
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-skills-window.test.mjs` (written first) · `npm test -- tests/view/character-screen.test.mjs`
- **Depends on:** Slices 16, 24

Rows of the task's *Settlements to record* that the section above names:
- row 3 — Okno pierwszych umiejętności staje przy pierwszym wejściu na ekran Postać, na którym stoi zakładka „Umiejętności” — razem z nią.
- row 4 — Gdy okno pierwszych umiejętności i kroki pierwszej wizyty Postaci przypadają na jedno wejście, najpierw stoją kroki, a okno staje po ostatnim kroku albo po „Pomiń”.
- row 10 — Obraz na górze okna samouczka, które otwiera nową część gry, to środek pasa Siedziby — polana, ognisko w środku, skrzynia po prawej, postać po lewej, w dwukrotnym rozmiarze pikseli, 96 px wysokości — pod bursztynową warstwą 12 % z makiety.
- row 17 — Przywrócone okno pierwszych umiejętności staje przy następnym wejściu na ekran Postać, na którym stoi zakładka „Umiejętności”, a okno pierwszego nawiasu przy następnej edycji reguły albo grupy reguł, w której stoi nawias — od razu, gdy taka edycja jest otwarta w chwili przywrócenia, a gdy menu „Konto” z przyciskiem przywrócenia stoi jeszcze otwarte, gdy gracz je zamknie, jeśli edycja z nawiasem wciąż jest otwarta.

## Notes of the orchestrator for this slice
- Your work starts from HEAD `1930e45d` (slices 1 to 25 made). Slices 24 and 25 made steps of Postać and Siedziba and walked them; read their walk sections for how (`.runs/task-cycles/samouczek/reports/executor-24-report.md`, `executor-25-report.md`).
- The window's drawings (the picture of slice 16, the note and points of the skills window) are drawn by the layer from the data: slice 23's layer draws no drawings yet, so your slice adds what the window of the first skills needs in `tutorial-layer.tsx`/`react-tutorial-window.tsx` (name the files you touch outside your *Change* in the report).
- The layer of 12 % over the whole picture, the character included, is the approved sample (`the sample picture (okna_warstwa) beside the task's note in the author's backlog`): compare the rendered window picture with it, and the rest of the window with the mockup `postac.html` (lines 148-160 and 252-264), and name each difference in the report. Walk the cases of the slice section, including the window and steps on one entering (steps first, window after), and „Pomiń” going to the window.
- Numbers of the decisions the foundation step wrote (cite them in lines `// decision: D-nnn` of tests you write): D-482 (whole, replaced), D-518 the animation of the pick (+ task rows 19, 24), D-519 the paused first map run, D-520 task rows 1 and 18 (when steps of a screen stand; return after the hints are brought back), D-521 task row 2 („Dalej” of step 1 of Mapy), D-522 task row 16 („Wyposażenie” picks its tab), D-523 task rows 3 and 4 (window of the first skills; order with steps of Postać), D-524 task row 5 (window of the first bracket), D-525 task row 6 (a step of a later moment and the first play stand only when their element is on the screen; D-517 withdrawn into it), D-526 task row 9 (one hint at a time), D-527 task rows 8 and 23 (rule that cannot start: amber bar), D-528 task rows 13 and 17 (a moment that lasts when hints are brought back; brought-back windows), D-529 task rows 20, 21, 22 (reach, Escape, scrolling), D-530 task row 12 (the name only in the nominative). D-501 holds the step and the window as shared controls, D-40/D-42/D-44/D-274/D-275/D-272/D-447/D-329/D-513/D-499/D-334/D-322/D-442/D-440 are rewritten as the task says. Read each decision you cite whole in `foundations/decisions.md`.
- Every test you write that carries a line `// decision: D-nnn` followed by a quotation must quote, from the beginning of a sentence, a binding sentence of that decision word for word: run `python -B .the-way/elements/common/foundation_check.py` before you finish; it must list nothing but the two lines of `guidelines/styleguide-browser-view.md` that name D-517 (slice 39 fixes them).


## Report
Full report to the path above, as the method gives it: status, commits, each check with its command and exit code, each failing test with its result on the slice's base, **Other places that state what changed**, your own-work check, **Unread material** (each file, entry or passage this handoff names that you did not read whole or read in part, or `none`), **Searches not found or unclear** (or `none`), each reach beyond the handoff, **Defects left uncorrected** where you correct, working copies. Return: status, commits, a one-line check result naming what failed or did not run, the report path.
