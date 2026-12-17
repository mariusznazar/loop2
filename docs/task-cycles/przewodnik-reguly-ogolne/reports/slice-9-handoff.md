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

Stage: the executor of slice 9 of the plan, variant of `make-change`: "a slice, or the retry of a slice". Directory for working copies: `.runs/executor-9/`. Report: `.runs/task-cycles/przewodnik-reguly-ogolne/reports/slice-9-report.md`. Base of the slice: `3f509d9d`.

Your slice's section of the plan, copied word for word from `plan.md`:

### Slice 9 — the screen Mapy

- **Goal:** „The screen Mapy” keeps its heading (D-466 cites „the rule of the screen Mapy”), takes the
  form of a screen the code holds whole and stands right after „The screen Postać”: *Decision* names
  every decision the screen carries out, as its list does today, D-331 and D-447 among them;
  *Invariant* `none`; one line with the screen's files and what to look for in them, the file of the
  hint of the tutorial among them; a short list of the rules of this screen that no decision and no
  general rule states, each with a short reason, the rule of the order of „Co daje” that D-466 cites
  included; *Good* and *Bad*, each in one line; in Polish. The description leaves. A rule a decision or
  a general rule already states does not stay; a rule that „The screen Siedziba” or „The screen
  Postać” (a few lines each, written by Slices 7 and 8) also holds moves to the general rules and
  leaves both lists. Mapy is a finished screen: no rule of its list is removed for length. To find
  what a decision states, run `python -B .the-way/elements/common/decision_index.py --output <your
  directory for working copies>/index.md --decision <ID> …` for the decisions the section names. The
  report names each rule dropped as stated elsewhere, with where it is stated.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:1-1401` Roles and Rules up to the screens ·
  `guidelines/styleguide-browser-view.md:1402-1479` The screen Mapy · `guidelines/testing.md` ·
  `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:28-33` To do, items 2–4 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:60-61` Acceptance criteria ·
  `.the-way/product-guidelines/styleguide/template.md:151-177` Sections of screens ·
  `foundations/decisions.md:6458-6472` D-466 · `foundations/decisions.md:11631-11647` D-331
- **Model:** same — it judges, against some forty decisions and the general rules, which rules of the
  screen no other place states.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  at `guidelines/styleguide-browser-view.md` · `rg -n '^### ' guidelines/styleguide-browser-view.md`
  — „The screen Siedziba”, „The screen Postać”, „The screen Mapy” in this order
- **Depends on:** Slice 8


## Orchestrator's notes for this slice

- Done so far: the decisions stage (new D-507 to D-514, commits up to `26e18f7d`); slice 6 (`3fd31ba2`) and its repair (`0fe9a41b`: the rule "Sections of screens" now states the short form of a built screen's section); slices 7 and 8 (`19b48dca`, `3f509d9d`: the sections "The screen Siedziba" and "The screen Postać" in the short form — read them as your examples — and the general rules they added). Slice 9 starts from base `3f509d9d`. Find decisions by heading (`### D-<n>`) and the styleguide's sections by heading (line numbers moved).
- Read the styleguide only in the ranges your *Read* names. A rule you drop because a decision or a general rule states it: name that decision or rule in your report. A rule that two screens now have goes to the general rules. Report every rule you remove outright, by name, for the request; rules that concern a thing the rebuild of tasks 4-7 does not change and that you remove go in a section **Rules for the project's notes** of your report (name, text, reason).
- Where the old text gave a rule no reason and you write one, say so in the report (list them): do not invent a reason the sources do not support; where none is found, write what the rule's own layout dimension or the decision's sentence gives and say that no other reason was found.
- The rule of the screen Mapy that D-466 cites ("the rule of the screen Mapy in `guidelines/styleguide-browser-view.md`") stays, on the screen's list or in the general rules; the heading "The screen Mapy" stays.
