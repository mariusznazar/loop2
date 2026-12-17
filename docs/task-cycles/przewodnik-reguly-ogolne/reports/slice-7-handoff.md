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

Stage: the executor of slice 7 of the plan, variant of `make-change`: "a slice, or the retry of a slice". Directory for working copies: `.runs/executor-7/`. Report: `.runs/task-cycles/przewodnik-reguly-ogolne/reports/slice-7-report.md`. Base of the slice: `3fd31ba2`.

Your slice's section of the plan, copied word for word from `plan.md`:

### Slice 7 — the screen Siedziba

- **Goal:** The three sections „The picture band of Siedziba”, „The section „Drużyna” of Siedziba”
  and „The section „Skrzynka” of Siedziba” become one section „The screen Siedziba”, the first of the
  screens' sections, right after the last of the product's further rules (today „Section headings,
  group headings and cards”). It has the form of a screen the code holds whole: *Decision* names
  every decision the screen carries out, the decisions of places Slices 1–5 moved sentences to among
  them (D-447, D-502, D-503, D-217 and others the three sections name), and the general ones it
  carries out (D-39, D-40, D-44); *Invariant* `none`; one line with the screen's files and what to
  look for in them; a short list of the rules of this screen that no decision and no general rule
  states — prohibitions „nie X, tylko Y” and commands — each with a short reason; *Good* and *Bad*,
  each in one line; in Polish, as the file's rules are. The description — what is seen, what it is
  built from, states with messages — leaves. A rule a decision or a general rule already states does
  not stay; a rule another screen's section holds as well moves to the general rules. Siedziba is a
  finished screen: no rule of its list is removed for length. To find what a decision states, run
  `python -B .the-way/elements/common/decision_index.py --output <your directory for working
  copies>/index.md --decision <ID> …` for the decisions the three sections name and read the index.
  The report names each rule dropped as stated elsewhere, with where it is stated.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:1-1401` Roles and Rules up to the screens ·
  `guidelines/styleguide-browser-view.md:2610-2889` The picture band of Siedziba, The section
  „Drużyna” of Siedziba, The section „Skrzynka” of Siedziba · `guidelines/testing.md` ·
  `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:28-33` To do, items 2–4 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:60-61` Acceptance criteria ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:120-125` Context ·
  `.the-way/product-guidelines/styleguide/template.md:17-73` Required form ·
  `.the-way/product-guidelines/styleguide/template.md:151-177` Sections of screens ·
  `foundations/decisions.md:11765-11785` D-502 · `foundations/decisions.md:11786-11813` D-503
- **Model:** same — it judges, against many decisions and the general rules, which rules of the
  screen no other place states.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  at `guidelines/styleguide-browser-view.md` · `rg -n '^### ' guidelines/styleguide-browser-view.md`
  — „The screen Siedziba” after the further rules and before „The screen Mapy”, and no heading „The
  picture band of Siedziba” or „The section …” of Siedziba
- **Depends on:** Slice 6


## Orchestrator's notes for this slice

- Done so far: the decisions stage (new D-507 to D-514 in `foundations/decisions.md`, commits up to `26e18f7d`) and slice 6 (`3fd31ba2`: the rule "Sections of screens", the table `## Roles`, D-38's example). Slice 7 starts from base `3fd31ba2`. Find decisions by heading (`### D-<n>`); to see where a sentence went, `git log --oneline 27e72a9e..HEAD` and `git show <commit> -- foundations/decisions.md`.
- Read the styleguide only in the ranges your *Read* names, found again by heading since slice 6 moved lines (the current line numbers hold).
- When a rule you delete from a screen's list is one a decision or a general rule already states, name that decision or rule in your report; when a rule applies to two screens or more it goes to the general rules (task item 4). Report every rule you remove outright, by name, for the request. Rules that concern a thing the rebuild of tasks 4-7 does not change and that you remove go in the section **Rules for the project's notes** of your report (rule's name, text, reason), where the orchestrator takes them from.
