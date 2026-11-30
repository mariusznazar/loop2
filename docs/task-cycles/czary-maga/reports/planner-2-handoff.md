# Handoff — the second planner of the task `czary-maga` (after a reviewed spec)

You are the planner of this task cycle: dispatched with the method `plan-task`. You write the plan of
the change, divided into slices; you write no code, no test and no foundation entry, and you never ask
the human (your questions go back to the orchestrator in your report).

## The delegation

The person who requested this cycle has delegated the intermediate choices of the cycle to the
orchestrator. Answers the orchestrator gives are never the human's approval.

## Where you work

- The worktree, the root of everything you read and write: `the task's worktree`
  (branch `task/czary-maga`, base commit `6ee55e7ece37a1d31af87c46a0ed7ac9dc65234b`). Work from its root.
- The pinned the-way is the worktree's `.the-way` (commit `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`).
- Your method: `.the-way/task-cycle/plan/SKILL.md` (`plan-task`). Read it whole; read `too_large.md` beside it
  only if its step comes (it does not: this is the first plan).
- Your stage and its boundary: you write the plan and its size report and return before any slice is made.
  Plan: `.runs/task-cycles/czary-maga/plan.md`. Size report: `.runs/task-cycles/czary-maga/plan-size.md`
  (run `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/czary-maga/plan.md`, as the method gives).
- Your report: `.runs/task-cycles/czary-maga/reports/planner-2-report.md`. That file is the input of the
  cycle's scripts (`task-cycle/remarks_check.py` reads it): the report's name begins with the role, not with
  `report`, so that your write is not refused; if the harness refuses it all the same, return the report whole
  as your answer.
- Your own directory for working copies: `.runs/planner-2/` of the worktree.
- `cycle.md` and the other files of the cycle's record directory (other agents' handoffs, reports and findings)
  are not yours to read unless this handoff names them.

## Working copies (word for word from the process)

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

Note for this worktree: it has no `node_modules` of its own (the main checkout at `the main checkout of the repository` has). A command that
needs dependencies is run in a way the product's rules give (`AGENTS.md`, `guidelines/coding.md`); you
need none to write a plan, but the size script and reading the code do not.

## The answers of step 4 of the cycle

- Trust boundary: **yes** — `src/browser/sim/saved-game.ts` and `src/browser/sim/previous-programs.ts` (part
  simulation) and `assets/icons/**` (part browser-view) are named by the part map as trust boundaries, and the
  change raises the version of the saved game's shape and adds fields to the load and six icon files. Mark every
  slice that changes one of those files `trust boundary — <which>`; such a slice gets a review of its own.
- Irreversible operation: **no**.
- Open design choice: the first planner returned two (the frame of the temperature cell under Otulina; the energy of the combat spells in the minute of the turns); the spec settles them, with a third gap and the list of entries; the spec was reviewed and passed. If reading the code shows another, return it (section 2 of your method).
- Reserved choice: none.
- Route: planned slices.
- Classes of model: the orchestrator's class is `same`; the strongest class available is `opus`. A slice that
  needs design (the engine's new states: the cloak on the body, the lost turns and the flight of the encounter,
  the mending of a piece, the saved game) is `strongest`; a slice that carries settled rows into data, text, an
  icon, tests from existing examples is `cheaper`. Every class other than `cheaper` carries its reason.

## What you read

0. **The spec, whole:** `.runs/task-cycles/czary-maga/spec.md` (reviewed: `PASS`). It binds where it settles more than the task; the task binds where they differ. Its *Foundation entries* list is the base of your plan's *Foundation entries* (plus every accepted row of the task's *Settlements to record*); its *Left to the maker* and *Decisions* (D1–D5) bind the slices. Nothing of an earlier plan binds: there is none.
   **The first planner's report** (`.runs/task-cycles/czary-maga/reports/planner-report.md`): read its §2 (where the change lands in the code, the rule of size and its margins — `run.ts` 768 of 800 lines of code, `game.ts` 776 — which says new engine code goes into a module of its own, the facts only later work shows) and §3 (guidelines found missing or uncertain) as material; its §1 is settled by the spec. Verify what you rely on in the code.
1. The frozen task whole: `.runs/task-cycles/czary-maga/task.md` (265 lines; read every line: its outcome,
   *To do* 1–18, the answered questions Q1–Q8 and the common questions, *Questions carried to cycle*,
   *Human actions*, *Decisions in play*, the 27 rows of *Settlements to record* — 20 accepted, 7 rejected —
   and *Out of scope*). No spec exists. The task document binds.
2. Reading rules: `.the-way/product-guidelines/reading.md` was applied by the orchestrator; the parts the task touches are
   **simulation** (`src/browser/sim/**`, `tests/sim/**`), **browser-view** (`src/browser/view/**`, `assets/icons/**`,
   `tests/view/**`), **product-foundation** (`foundations/**`), **agent-workflow** (`guidelines/**`, `.claude/**` — only if a
   guideline file or a skill has to change), and **balance-tools** (`balance/**`, only if the instrument has to change;
   the measurement itself is a run of the instrument, not a change of it). The part map: `foundations/part_map.md` (read it whole).
3. Guidelines — each whole (WAY-213):
   - `guidelines/coding.md` (with its kind index), `guidelines/coding-content-data.md`,
     `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`,
   - `guidelines/styleguide-browser-view.md` (the screens Postać and Wiedza, the rule panel, the body row, the scene, the combat line;
     read its order-of-work example and follow it or explain the departure),
   - `guidelines/testing.md`,
   - `guidelines/coding-balance-instrument.md` only if a slice of yours changes a file of `balance/` (then whole).
   Name in your report what you find missing or uncertain in them. The slice that adds the pictures of the scene
   reads `.claude/skills/loop2-scene-art/SKILL.md`; the slice that measures the maps reads
   `.claude/skills/loop2-balance/SKILL.md`; the slice that checks the game in a real browser reads
   `.claude/skills/loop2-play/SKILL.md` and `.the-way/task-cycle/change/ui_check.md`.
4. The decisions. The orchestrator's index of the decisions this change touches: `.runs/orchestrator/index-plan-2.md`
   (written by `.the-way/elements/common/decision_index.py` with `--part simulation --part browser-view`, eleven sections —
   Team body death and resurrection; Combat; Character skills and nature energy; Discovery and the Understanding; How a program runs;
   Rule panel and the signs of a rule; Scene; Balance measurement; Saving the game state; Gear of a character; Items kept piece by piece —
   and `--decision` for each decision of the task's *Decisions in play*, those of the spec's list (D-71, D-39, D-40, D-42, D-425) and D-22, D-23, D-461, D-467, D-474 to D-476).
   Read the index. Open whole (the entry from its heading to the next heading, with its rationale and *Rejected*) each decision the
   change changes or goes against — those the spec names for change, D-71 and D-141 among them, besides the task's: the 20 *Obecne decyzje, które zadanie zmienia* of the task — D-379, D-177, D-58, D-337, D-144, D-140,
   D-146, D-142, D-150, D-25, D-289, D-145, D-380, D-121, D-143, D-290, D-199, D-416, D-316, D-317, D-318 — and D-451, D-120, D-195, D-310,
   D-206, D-448, D-438, D-449. Read the others of the index by their binding sentences and open one whole only where its
   sentences leave open what a slice must do. The log is `foundations/decisions.md` (1.6 MB: never read it whole; read an entry by
   searching its heading `D-<n>` and reading to the next heading).
5. The invariants the change reaches: `program-closed-lists`, `content-identifiers`, `instrument-game-agreement`, `save-version`,
   `simulation-randomness`, `first-map-balance`, `new-account-first-pass`, `exploring-reveal` (each whole, in `foundations/invariants.md`),
   and any other whose *Part* names simulation, browser-view or `every` that a slice's change may make false (search the file for `Part`).
   The glossary: `foundations/glossary.md` (short; whole).
6. The code and the tests the change touches, as far as you need to name each slice's files and what each slice's agent reads:
   `src/browser/sim/` (data: `skills.ts`, `actions.ts`, `archetypes.ts`, `items.ts`; engine: `body.ts`, `combat.ts`, `run.ts`,
   `program.ts`, `hex.ts`, `saved-game.ts`; the world state and the state of the game), `src/browser/view/` (Postać, Wiedza,
   the rule panel, the body row, `combat-line.ts`, the scene), `assets/icons/`, the credits section, `tests/sim/reference-programs.mjs`.

## What the plan must do beyond its method

- Cover every item of *To do* (1–18), every accepted row of *Settlements to record* (rows 1–20; the rejected rows 21–27 write no entry,
  but *To do* 8, 10, 12–14 and 16 still carry their data and tests), and the questions carried to the cycle. List the foundation entries
  of the rows as *Foundation entries* (a decision's sentence changed by a row is `sentence of D-<n>` as the task gives it; the plan names the entries, it never words them).
- *To do* 17 (the check in a real browser, on the built game, of the club's road from making to mending) and *To do* 14 (the measurement of
  every map in the game with the balance instrument's mode `progression`, with the two new reference programs, tables kept for the
  request's description, and the stop rules of the task) are work of slices of their own, after the code they check. They are not the
  product's gate (the orchestrator runs that, or CI does); a slice's *Checks* never name the gate. The measurement runs the instrument:
  it is a focused check of the balance and may take minutes (about 4.5 minutes for all maps before this change).
- The cycle's human has asked that no full run of the product's gate (`npm test`) starts until a signal; therefore **no slice's *Checks* may
  run `npm test` or its full gate**: only focused commands (one test file by `node --test`/`npx` as `guidelines/testing.md` and
  `AGENTS.md` give, the foundation check `python -B .the-way/elements/common/foundation_check.py`, the type check, a focused invariant test).
- A slice that adds to a function or file over the threshold of the rule of size (WAY-365): read the product's rule in the coding guidelines
  and the decision it names, and apply the move-first slice as the method gives. Run the rule's test only in a worktree of your own directory
  (`.runs/planner-2/`) if you need the sizes (the main checkout's `node_modules` can be linked per the product's rules; if you cannot run it, say so).
- The change touches the browser; order the slices by the styleguide's example of the order of work, or explain.
- The return step (foundation compared with code) and the whole-change review are the cycle's, not slices of yours. The foundation entries
  are written before any code by the agent of the plan's *Foundation entries* (slice 1's base), as the method gives.
- Where the task's *To do* 14, 16 and 18 depend on facts that only the finished code and measurement can show (the tutorial hints of task 22
  are or are not in the data at the base; D-451's sentence), give them a slice or a step in a slice that checks and acts as the task says,
  and say in *Coverage* which.

## What you return

Under the cycle's file-transfer contract: your status (`done`, `done with concerns`, `questions`, `returned` for an open design choice or
`reserved`), the plan's path, a one-line check result naming failed or unchecked work (the size script's result), and your report's path.
Your report holds, besides what the method gives: guidelines found missing or uncertain, the order's relation to the styleguide example, every
reach beyond this handoff, your working copies and their removal, **Unread material** (every file, entry or passage this handoff names that
you did not read whole, with what you read of it, or `none`) and **Searches not found or unclear** (or `none`).
