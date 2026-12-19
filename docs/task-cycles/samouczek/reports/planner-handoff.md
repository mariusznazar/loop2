# Handoff — planner of the task "samouczek" (stage: plan-task)

You are the planner of one task cycle of the-way. The orchestrator has delegated the intermediate
choices of the cycle to itself; nothing you read here is the human's approval of a choice.

## Where you work

- Worktree (your working directory and the root of every relative path): `the worktree of the task (the repository root)`
  on branch `task/samouczek`, base `31b454d725190b758055dc05fa42faeade186e1d` (= `origin/main`).
  Dependencies are installed (`node_modules`). Work from that root; the pinned the-way is `.the-way`
  at `0a0ec260aa37f28f1bb379df6ab8ecebaf06c116` (the gitlink agrees).
- Stage and boundary: you write the plan and its size report and return **before any slice is made**.
  You write no code, no test and no foundation entry, and you never ask the human.
- Your method: read `.the-way/task-cycle/plan/SKILL.md` whole and follow it. Read a file it names
  (for example `too_large.md`) only when the step that names it comes. You have no skill tool: a
  skill the method or a file names is the `SKILL.md` whose frontmatter `name:` is that name, read as
  a file under `.the-way`.
- Files you write (only these):
  - plan: `.runs/task-cycles/samouczek/plan.md`
  - size report: `.runs/task-cycles/samouczek/plan-size.md`
  - your report: `.runs/task-cycles/samouczek/reports/planner-report.md` (the first line of the report
    is yours; the report file is the input of the cycle's scripts — `task-cycle/remarks_check.py`
    reads it — the case the note on report file names leaves open)
- `cycle.md` and the other files of `.runs/task-cycles/samouczek/` — other agents' handoffs, reports
  and findings — are not yours to read, except the files this handoff names.
- Your directory for working copies: `.runs/planner/` (see the paragraph below).

## Working copies (copied word for word from the cycle's skill)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason.

Before you return, remove your copy (a worktree with `git worktree remove --force`, then `git
worktree prune`), by its path written out in full in the command, never through a shell variable,
and state in the report where each copy stood and that it was removed.

## The task

- Frozen task (whole, binding; there is no spec on this route):
  `.runs/task-cycles/samouczek/task-frozen.md` (a frozen copy of the human's task document
  `samouczek_projekt_4_loop2.md`, status `ready for cycle`; sha256 prefix `c0becd7b8896`).
  Read it whole: points 1–14 of *To do*, the acceptance criteria, the answered questions Q1–Q21,
  *Questions carried to cycle*, *Decisions in play* and the 24 rows of *Settlements to record*.
- The pin was not moved by this task: no checks to carry from a move of the pin.
- Answers of the cycle's step 4:
  - Trust boundary: **yes** — `src/browser/sim/saved-game.ts` (a trust boundary of part `simulation`,
    part map) changes: the list of shown hints holds new identifiers and the saved-game version
    is raised (D-206). Mark every slice that touches it `trust boundary` in *Risk*; reviews check crafted input there.
  - Irreversible operation: **yes** — raising the saved-game version makes the server discard
    saved games of the earlier version once deployed (D-206; the human accepted the loss, Q11).
    The cycle only changes the code and never deploys: mark the slice that raises the version with
    `cannot be undone`, naming this.
  - Open design choice: none judged by the orchestrator; the questions "carried to cycle" (animation
    tempo and reduced motion, placement of the step frame and scrolling to the element, fire of the
    window image burning or one frame, name and place of the new token of the amber layer, which
    words stand in `text-strong`, focus target and dialog role) are choices of how to make what the
    task settles: make them in the plan under *Choices*. If your own reading finds a genuine open
    design choice (WAY-135) return `returned` as the method gives.
  - Route: planned slices (the change is too large for one agent). Q9 sets the limit of guideline
    text: 127 000 tokens over all guideline files a slice reads, counted as
    `task-cycle/slice_size.py` counts; the task's *Context* says the view work and the data/simulation/
    save work must be separate slices. Check this limit with the size script.
- Entries the change carries: all projected entries under *Decisions in play* "Zapisuje zadanie 6 —
  cały wpis" and the part of D-499 under "Realizuje część", plus rows 1–24 of *Settlements to record*
  (row 15 was rejected and has no entry). The task also says what to keep from earlier decisions
  and where sentences move (points 12–14). List them all under *Foundation entries*, with the
  limits the task gives (D-482's binding sentences are at 596 of 600 words, so rows go to new decisions).

## Sources outside the repository you may read (read-only)

- The approved project definition, which carries the projected entries in full:
  `the approved project definition in the author's private notes`
  (`Status: approved 2026-12-19`, fingerprint `ad7c9e91`). The task document cites fingerprint
  `51aa1916` and line numbers of that older version: **find every entry by its heading**, never by
  line number (lines from D-482 on moved by about 17–19). Read each entry in full there.
  The definition also changed `D-04` and added a decision about memories outside the game state
  between the two fingerprints (task 7 writes them); the third paragraph of projected D-04 names
  the memory of the tutorial hints — read it, and say in your report whether it bears on this task.
- The plan of the project: `the project plan in the author's private notes`
  (the rows 6 and the projected-entries table).
- The mockups the task cites: folder `the mockups folder in the author's private notes: `
  (`samouczek.html`, `siedziba.html`, `postac.html`, `mapy.html`) and the agreed mockup notes
  `ustalenia_makiet_interfejsu_loop2.md` in the folder above it.
  They are in the author's private notes: never copy their paths or text into the plan except as
  the citation form the task already uses.

## What you read in the repository

- Foundation (by identifier; read the entry whole): the index of the orchestrator's selection is
  `.runs/task-cycles/samouczek/reports/decision-index.md` (about 170 KB; sections Tutorial, Browser
  view screens and code, Look of the browser view, Screen Mapy and Siedziba, Screen of a map run,
  Saving the game state, parts `browser-view` and `simulation`, and the decisions of *Decisions in
  play*). Open whole, from `foundations/decisions.md`, the decisions the change changes or goes
  against, as "Reading the foundation" (`.the-way/elements/common/way_of_working.md`) gives:
  D-482 (current), D-40, D-42, D-44, D-274, D-275, D-272, D-334, D-322, D-442, D-440, D-447,
  D-329, D-513, D-501, D-499, D-509, D-508, D-288, D-123, D-122, D-21, D-280, D-206, D-308, D-51,
  D-330, D-199, D-515. Also: `foundations/part_map.md`, the invariants of parts `browser-view`
  and `simulation` (at least `rule-state-from-pick`, `player-map-run-pace`,
  `loop2-container-sprites`, `design-token-contrast`) in `foundations/invariants.md`, and the glossary
  terms the change uses in `foundations/glossary.md`.
- Guidelines, each file **whole** (Q9; `.the-way/product-guidelines/reading.md`): `guidelines/coding.md`
  (read its kind index first), `guidelines/styleguide-browser-view.md` (with its order-of-work example),
  `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-simulation-module.md`,
  `guidelines/coding-content-data.md`, `guidelines/coding-saved-game.md`. Also `src/browser/AGENTS.md`.
  The task's *Context* measured these at about 124 000–136 000 tokens together, so no single slice
  may read all of them: say in your plan which slice reads which, and use the size script.
- Code: the files the task names in its *Context* (`src/browser/sim/data/hints.ts`,
  `src/browser/sim/hints.ts`, `src/browser/sim/saved-game.ts`, `src/browser/view/hint-moments.ts`,
  `hint-tracker.ts`, `hint-reading.ts`, `controls/react-hint.tsx`, `menu-bar.tsx`,
  `kitchen-sink/hint-samples.tsx`, the screens of Siedziba, Postać, Mapy and of a map run, the
  tests under `tests/sim/` and `tests/view/` that the task lists) and what you need to name each
  slice's files. Task 5 (edycja reguły) is merged on this base: the editing of a rule exists.
- Rules to watch while planning: the rule of size of the coding guidelines (WAY-365, step "Where a slice
  adds to a function or a file that stands over the threshold…"); one slice per judgable goal;
  slices that change what a user sees leave no walk of the running product to a later slice that
  cannot show it (WAY-406); no slice runs the product's gate — slices name focused checks only.
  The cycle's final gate is CI on the request; **no agent runs `npm test` (the full gate)**.

## What to put in your report

The method's section 5, with the final size-report path, the guidelines found missing or uncertain,
the relation of your order to the styleguide's order-of-work example, each reach beyond this
handoff (what, where, why), each working copy, **Unread material** and **Searches not found or
unclear** (each as the method gives them, `none` where none), and open questions with proposed
answers. Return the status, the plan's path, a one-line check result and the report's path.
