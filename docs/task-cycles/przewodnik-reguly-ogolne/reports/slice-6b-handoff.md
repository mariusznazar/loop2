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

Stage: a repair of slice 6, variant of `make-change`: "the fix of a review's findings" — here the finding is the orchestrator's mechanical-check finding below, not a review's. Directory for working copies: `.runs/executor-6b/`. Report: `.runs/task-cycles/przewodnik-reguly-ogolne/reports/slice-6b-report.md`. Base: `19b48dca` (HEAD). Change: `guidelines/styleguide-browser-view.md` only, the rule `### Sections of screens` (and nothing else).

**Finding (Important).** The rule `### Sections of screens` written by slice 6 (`guidelines/styleguide-browser-view.md`, heading `### Sections of screens`) says a screen's section describes "co na nim widać, z czego jest zbudowany, jakie ma stany z komunikatami" and its *Good* says "Sekcja Siedziby mówi, co na niej stoi, z czego jest zbudowana i jakie ma stany z komunikatami". That is the first form of the template's rule (the section while the code does not yet hold the screen). The task (frozen task, `To do` items 1 and 3: lines 27 and 29-32, read them) says every screen the code holds whole — and all screens of D-280 and the list of accounts are such — has the section of a built screen: in *Decision* the decisions the screen carries out; one line with the file of the screen and what to look for in it; a short list of rules of this screen that no decision and no general rule states, each with its short reason; no description of what is seen, what it is built from or its states. Slice 7 has already turned the Siedziba section that way (heading `### The screen Siedziba`; read it as the example).

Rewrite the text and the *Good* and *Bad* of the rule `### Sections of screens` so that it says what a section of a screen holds and when it changes, as the template's item gives it: `.the-way/product-guidelines/styleguide/template.md` lines 151-179, copied here word for word:

- **Sections of screens** — rule. Its text tells whoever changes the user interface what the
  section of a screen holds and when it changes, as this item gives it: the author of the change
  that finishes a screen reads the product's styleguide, not this template (WAY-213). *Decision*:
  the product's decision adopting this template. *Invariant*: `none` — the review of each change to
  a screen compares it with the rule and the screen's section (WAY-168).

  Each screen has a section of its own under `## Rules`, after the product's further rules, headed
  by the screen's name, with the fields of a rule, in one of two forms (WAY-422). Until the code
  holds the screen whole — also while it is built over several changes — the section is its description:
  what the user sees, the components it is built from, and its states with the messages the user
  reads. The change that finishes the screen turns the section, in that same change, into a few
  lines:
  - in *Decision*, the decisions the screen carries out;
  - one line with the file of the screen and what to look for in it, such as the layout of its
    areas and its cards;
  - a short list of the rules of this screen that no decision and no general rule states,
    prohibitions of the form "not X but Y" and commands alike, each with its short reason, such as
    a column at least 12em wide, so that the narrowest area holds two columns.

  The change that gives a second screen a rule of that list moves the rule to a general rule of the
  styleguide, so that each rule stands in one place. The code of a finished screen is a pattern to
  compare with, not its specification, as a mockup is: the agent that changes the screen or builds
  one like it reads the code, and so does the reviewer, while what binds is the decisions, the
  general rules and the screen's list. A description kept beside the code that shows the same grows
  the file with every screen and goes stale, and every agent reads the file whole. The *Decision*
  of a screen's section names the decisions the screen carries out, or reads `none`, and its
  *Invariant* reads `none`.
- **Mockups** — example. A mockup is a pattern a screen is compared against, not its
  specification: the meanings on a screen come from the styleguide, and its values from the file of

Requirements: text, reasons, *Good* and *Bad* in Polish (the file's convention), field names and headings in English; *Decision* D-38 and *Invariant* none stay; *Good* and *Bad* each in one line; the rule says that, until the code holds a screen whole, its section is its description, and that the change that finishes the screen turns it into the short form; the change that gives a second screen a rule of a screen's list moves that rule to a general rule; the code of a finished screen is a pattern to compare with, not a specification. Do not touch any other rule or section. Check: `python -B .the-way/elements/common/foundation_check.py` reports no error about the styleguide; report the other errors as left from the earlier stages (lines `decision:` of tests).
