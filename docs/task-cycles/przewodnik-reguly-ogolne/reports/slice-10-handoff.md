# Handoff

The person who requested this cycle has delegated intermediate choices to the orchestrator; never label an answer as that person's approval. You ask questions of the orchestrator only through your report (status `questions`); you do not ask the human.

- Worktree (work only here): ``, branch `task/przewodnik-reguly-ogolne`, `.the-way` at `389d57f135b5a412c9eb4088675ea51271316711`. Run the-way's scripts from that root as `.the-way/<path>`.
- Method: read `.the-way/task-cycle/change/SKILL.md` (`make-change`) whole, in the variant named below, and a file it names only when the step or variant that names the file comes. The product's `AGENTS.md` (loaded in your context) rules apply: read `guidelines/coding.md` before changing product code, `guidelines/testing.md` before changing a test, `guidelines/styleguide-browser-view.md` before changing a file of `browser-view` (a slice's *Read* says in which ranges), `src/browser/AGENTS.md` for `src/browser/`.
- Frozen task: `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md` (Polish; sha256 86445e30426f). Plan: `.runs/task-cycles/przewodnik-reguly-ogolne/plan.md`. No spec. Read of the task and plan: only what your *Read* names.
- Answers of step 4: trust boundary: no; irreversible operation: no. No screen changes look or behaviour; no walk through the running product is needed.
- **Held back by the human's launch message: the full gate.** Run no `npm test` without a file and no other full gate until the orchestrator tells you the start signal has come. Focused checks named in your *Checks* are yours to run. A check that needs `npm ci` — run it once in the worktree, as the product's rules give, only where your *Checks* name it.
- Commit your work in the worktree, by path (`git add <path> …`, never `git add -A`, `.` or `commit -a`), messages in English in the style of the repository's history (`git log --oneline -10`). Never force-push; do not push.
- `cycle.md` and the other files of `.runs/task-cycles/przewodnik-reguly-ogolne/` — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository.

Remove each copy before you return (`git worktree remove --force`, then `git worktree prune`, for a worktree; a directory by its full path written out, never through a shell variable), keep in `reports/` beside your report what it needs, and state in the report where each copy stood and that it was removed; name any remainder with its full path and reason.

The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it in full to the path below. Its sections include **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), and, under `make-change`, your own-work check, **Other places that state what changed** and, for a fix, **Defects left uncorrected**. Return: status, commits, a one-line check result naming what failed or did not run, and the report's path.

## This dispatch

Stage: the executor of slice 10 of the plan, variant of `make-change`: "a slice, or the retry of a slice". Directory for working copies: `.runs/executor-10/`. Report: `.runs/task-cycles/przewodnik-reguly-ogolne/reports/slice-10-report.md`. Base of the slice: `341087e2`.

Your slice's section of the plan, copied word for word from `plan.md`:

### Slice 10 — the editor, the window of a rule, the hints, Programy, Wiedza and the list of accounts

- **Goal:** „Program editor”, „The window of a rule and of a rule group” and „Hints of the tutorial”
  describe parts on more than one screen: each becomes one general rule under its present heading,
  with the fields of a rule (*Good* and *Bad* each in one line), placed among the product's further
  rules right before „The screen Siedziba”; its description — what is seen, what it is built from —
  leaves, and a rule another general rule or a decision states does not move into it (the decisions
  of the state bar and of the lines of a bracket, which Slice 2 wrote, among them). A new section
  „The screen Programy” stands right after „The screen Mapy”, in the form of a screen the code holds
  whole, its line of files naming the files of the program editor and of the window of a rule with
  what to look for in them. „The screen Wiedza” takes that form and stands right after „The screen
  Programy”; „The list of accounts” takes it and stays the last section. Each *Decision* names the
  decisions the screen carries out, the general ones (D-39, D-40, D-44) included; *Invariant* `none`;
  in Polish. A rule that a section written by Slices 7–9 also holds moves to the general rules and
  leaves both. To find what a decision states, run
  `python -B .the-way/elements/common/decision_index.py --output <your directory for working
  copies>/index.md --decision <ID> …` for the decisions the sections name. The report names each rule
  dropped as stated elsewhere, with where it is stated.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:1-1401` Roles and Rules up to the screens ·
  `guidelines/styleguide-browser-view.md:1480-1560` The screen Wiedza ·
  `guidelines/styleguide-browser-view.md:1802-2182` Program editor, The window of a rule and of a rule
  group, Hints of the tutorial · `guidelines/styleguide-browser-view.md:3038-3089` The list of accounts ·
  `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:28-34` To do, items 2–5 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:60-61` Acceptance criteria ·
  `.the-way/product-guidelines/styleguide/template.md:151-177` Sections of screens ·
  `foundations/decisions.md:4527-4624` D-280
- **Model:** same — it judges which rules of three shared parts and three screens no other place
  states, and places them.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  at `guidelines/styleguide-browser-view.md` · `rg -n '^### ' guidelines/styleguide-browser-view.md`
  — „Program editor”, „The window of a rule and of a rule group”, „Hints of the tutorial” before „The
  screen Siedziba”, and „The screen Mapy”, „The screen Programy”, „The screen Wiedza” in this order,
  „The list of accounts” last under `## Rules`
- **Depends on:** Slice 9


## Orchestrator's notes for this slice

- Done so far: the decisions stage (new D-507 to D-514, commits up to `26e18f7d`); slice 6 (`3fd31ba2`) and its repair (`0fe9a41b`: the rule "Sections of screens" now states the short form of a built screen's section); slices 7, 8 and 9 (`19b48dca`, `3f509d9d`, `341087e2`: the sections "The screen Siedziba", "The screen Postać" and "The screen Mapy" in the short form — read them as your examples — and the general rules they added). Slice 10 starts from base `341087e2`. Find decisions by heading (`### D-<n>`) and the styleguide's sections by heading (line numbers moved).
- Read the styleguide only in the ranges your *Read* names. A rule you drop because a decision or a general rule states it: name that decision or rule in your report. A rule that two screens now have goes to the general rules. Report every rule you remove outright, by name, for the request; rules that concern a thing the rebuild of tasks 4-7 does not change and that you remove go in a section **Rules for the project's notes** of your report (name, text, reason).
- Where the old text gave a rule no reason and you write one, say so in the report (list them): do not invent a reason the sources do not support; where none is found, write what the rule's own layout dimension or the decision's sentence gives and say that no other reason was found.
- The rules of the three shared parts ("Program editor", "The window of a rule and of a rule group", "Hints of the tutorial") go to the general rules, one rule per part under the present heading, with the fields of a rule, as the task's item 5 gives; a rule that another general rule or a decision already states does not move. Each screen's line of files names the file of a part it has (item 5). Where your slice also turns the sections Programy, Wiedza and the list of accounts, the plan says how.
