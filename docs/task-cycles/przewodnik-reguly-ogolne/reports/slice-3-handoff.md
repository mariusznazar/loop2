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

Stage: the executor of slice 3 of the plan, variant of `make-change`: "a slice, or the retry of a slice". Directory for working copies: `.runs/executor-3/`. Report: `.runs/task-cycles/przewodnik-reguly-ogolne/reports/slice-3-report.md`. Base of the slice: `e0b3f980`.

Your slice's section of the plan, copied word for word from `plan.md`:

### Slice 3 — the scene's and the header's sentences leave D-39 and D-40

- **Goal:** The sentences of D-39 and D-40 on single places of the screen of a map run move to the
  decisions of those places, each with its reasons, rejected ways, tests and examples, each receiving
  decision naming the general decision whose use it departs from `narrows`, written through the skill
  `the-way-record-decision` read as a file, as `.the-way/task-cycle/skill/foundation_step.md` gives:
  the fill of the progress bar over the mage's head in `positive` with its threshold (D-39) and the
  badge on `panel`, the track of its bar in `highlight` and its icon in `text-strong` (D-40) go to
  D-320; „`warning` stands in no progress bar” stays in D-39, since it speaks of every progress bar;
  the icon flying to the mage on its plaque in `panel` (D-40) goes to D-365; the icons of the drawing
  of the map on `tile-revealed` (D-40) go to the decision that answers the look of the drawing of the
  map, which the writer's search (WAY-33) finds, and where none does, to a new decision marked `the
  cycle's` that names D-40 `narrows`; the bar of a requirement of the solving condition in the header
  — its track in `highlight`, its fill in `positive` with its threshold once met (D-39) and in `text`
  while not met (D-40) — goes to D-133; the frame of the plaque of a discovery in the scene in
  `discovery` with its threshold (D-39) goes to D-322. D-271's reference „the threshold the badge's
  bar keeps (D-39)” names D-320, the number alone changing. No decision of D-42, D-43, D-46, D-274,
  D-499 or D-500 changes, a sentence of D-43 on icons in `text-strong` included. This slice leaves the
  foundation check reporting the lines `decision:` that quote the moved sentences — at the plan's base
  `tests/view/run-header.test.mjs:626`, `:627`, `:679`, which Slice 24 repairs, and
  `tests/view/scene.test.mjs:987` and `tests/view/world-area.test.mjs:750`, which Slice 23 repairs.
- **Change:** `foundations/decisions.md`
- **Read:** `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:35-51` To do, item 6 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54-54` To do, item 9 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:223-228` Out of scope ·
  `.the-way/elements/decisions/template.md` · `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/skill/read.md` · `.the-way/elements/decisions/skill/decide_entry.md` ·
  `.the-way/task-cycle/skill/foundation_step.md` · `.the-way/elements/common/way_of_working.md` ·
  `.the-way/elements/common/rules.md` ·
  `foundations/decisions.md:5127-5155` D-39 · `foundations/decisions.md:5156-5178` D-40 ·
  `foundations/decisions.md:5215-5229` D-43 · `foundations/decisions.md:13613-13659` D-320 ·
  `foundations/decisions.md:13767-13781` D-365 · `foundations/decisions.md:11859-11914` D-19 ·
  `foundations/decisions.md:6112-6151` D-133 · `foundations/decisions.md:13681-13751` D-322 ·
  `foundations/decisions.md:5313-5453` D-271 · Foundation entries, row 2
- **Model:** same — it moves sentences into five decisions of places and judges by the foundation's
  search where the icons of the drawing of the map belong.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  but the lines `decision:` named as left and those earlier slices left ·
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'progress\s+bar\s+over\s+the\s+mage'`
  and the same with `requirement\s+of\s+the\s+solving\s+condition\s+in\s+the\s+header` and
  `plaque\s+of\s+a\s+discovery\s+in\s+the\s+scene` — reading the matches: none in the binding
  sentences of D-39 or D-40
- **Depends on:** Slice 2

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Zdanie decyzji ogólnej widoku gry o wspólnej kontrolce z `src/browser/view/controls/` — o jej rodzaju, wyglądzie albo rolach — zostaje w tej decyzji, nawet gdy dziś używa tej kontrolki jedno miejsce; z decyzji ogólnej wychodzi tylko nazwa tego miejsca, a mówi ją decyzja miejsca. Zdanie o tym, co rysuje samo jedno miejsce, i przydział wartości do roli kontrolki, który robi jedno miejsce, są zastosowaniem i stoją w decyzji tego miejsca.


## Orchestrator's notes for this slice

- Done so far: D-507, D-508 (`87f0cb48`), D-509 the body row (`ef4be9f1`), D-510 and D-511 the program editor (`e0b3f980`). Slice 3 starts from base `e0b3f980`. Find every decision by its heading (`### D-<n>`); the plan's ranges are stale. Read D-508 whole, and `git show ef4be9f1 e0b3f980 -- foundations/decisions.md` as examples of splits already made.
- Task row words of *Settlements to record*: frozen task lines 218-221.
- Do not edit the lines `decision:` of tests. The foundation check stays red only on the lines `decision:` of tests; list which remain in your report and that each belongs to the earlier stages' lists (`reports/foundation-entries-report.md`, `slice-1-report.md`, `slice-2-report.md`) or to this slice's *Goal*.
- Where the plan says the slice decides a receiver by its own search of the foundation (WAY-33), do that search and write the result in your report.
