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

Stage: the executor of slice 2 of the plan, variant of `make-change`: "a slice, or the retry of a slice". Directory for working copies: `.runs/executor-2/`. Report: `.runs/task-cycles/przewodnik-reguly-ogolne/reports/slice-2-report.md`. Base of the slice: `ef4be9f1`.

Your slice's section of the plan, copied word for word from `plan.md`:

### Slice 2 — the program editor's sentences leave D-39 and D-40

- **Goal:** Two new decisions, each marked `the cycle's` (D-288 has 598 of 600 words): one takes from
  D-39 the state bar of a program rule and of a rule group („`positive` and `warning` also stand as
  the state bar of a program rule and of a rule group…”) and names D-39 `narrows`; one takes from
  D-40's definition of `text-label` the lines of a bracket of a condition („and the lines of a
  bracket of a condition”) and names D-40 `narrows`, while the meaning of `text-label` („the name of
  a field, a date, or a word joining conditions, or a condition to an action, „i”, „lub” or „→””)
  stays in D-40. Each takes from the old entry the reasons, rejected ways, tests and examples that
  speak of its place; neither names D-279 `narrows` (D-279 is only quoted to say the bar is no frame
  at a text). Both stand at the end of the log's section „Program editor”, written through the
  skill `the-way-record-decision` read as a file, as `.the-way/task-cycle/skill/foundation_step.md`
  gives, with a pair of examples where a later slice's test will hold the sentence. This slice
  leaves the foundation check reporting the lines `decision:` that quote the first paragraph of D-40
  with the lines of a bracket — at the plan's base `tests/view/item-details.test.mjs:102` and
  `tests/view/resurrection-plaque.test.mjs:27`, which Slice 13 repairs.
- **Change:** `foundations/decisions.md`
- **Read:** `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:35-51` To do, item 6 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:214-221` Settlements to record ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:223-228` Out of scope ·
  `.the-way/elements/decisions/template.md` · `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/skill/read.md` · `.the-way/elements/decisions/skill/decide_entry.md` ·
  `.the-way/task-cycle/skill/foundation_step.md` · `.the-way/elements/common/way_of_working.md` ·
  `.the-way/elements/common/rules.md` ·
  `foundations/decisions.md:5127-5155` D-39 · `foundations/decisions.md:5156-5178` D-40 ·
  `foundations/decisions.md:5674-5689` D-279 · `foundations/decisions.md:10506-10696` D-288 ·
  `foundations/decisions.md:11243-11327` D-308 · `foundations/decisions.md:10978-10995` D-423 ·
  Foundation entries, row 2
- **Model:** same — it writes two decisions that narrow general ones, with their reasons moved, under
  the template's limits.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  but the lines `decision:` named as left and those earlier slices left ·
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'also\s+stand\s+as\s+the\s+state\s+bar\s+of\s+a\s+program\s+rule'`
  and the same with `and\s+the\s+lines\s+of\s+a\s+bracket\s+of\s+a\s+condition` — reading the matches:
  none inside D-39 or D-40 of `foundations/decisions.md`
- **Depends on:** Slice 1

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Zdanie decyzji ogólnej widoku gry o wspólnej kontrolce z `src/browser/view/controls/` — o jej rodzaju, wyglądzie albo rolach — zostaje w tej decyzji, nawet gdy dziś używa tej kontrolki jedno miejsce; z decyzji ogólnej wychodzi tylko nazwa tego miejsca, a mówi ją decyzja miejsca. Zdanie o tym, co rysuje samo jedno miejsce, i przydział wartości do roli kontrolki, który robi jedno miejsce, są zastosowaniem i stoją w decyzji tego miejsca.


## Orchestrator's notes for this slice

- Done so far: D-507 and D-508 (commit `87f0cb48`) and D-509, the body row (commit `ef4be9f1`; it changed D-39, D-40, D-44 and `design-token-contrast`). Slice 2 starts from base `ef4be9f1`. Find every decision by its heading (`### D-<n>`) — the plan's ranges are stale. Read D-508 whole (the criterion for where a sentence goes) and, for an example of a split already made, D-509 and the changes of commit `ef4be9f1` to D-39/D-40 (`git show ef4be9f1 -- foundations/decisions.md`).
- Task row words of *Settlements to record*: frozen task lines 218-221.
- Do not edit the lines `decision:` of tests; the plan says which slice does. The foundation check stays red only on the lines `decision:` of tests; list in your report which remain and that each belongs to the lists of the earlier stages (`reports/foundation-entries-report.md`, `reports/slice-1-report.md` name them) or to this slice's *Goal*.
