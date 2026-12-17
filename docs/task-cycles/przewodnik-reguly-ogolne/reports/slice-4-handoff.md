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

Stage: the executor of slice 4 of the plan, variant of `make-change`: "a slice, or the retry of a slice". Directory for working copies: `.runs/executor-4/`. Report: `.runs/task-cycles/przewodnik-reguly-ogolne/reports/slice-4-report.md`. Base of the slice: `b1d7af23`.

Your slice's section of the plan, copied word for word from `plan.md`:

### Slice 4 — the sentences of Siedziba, Mapy, Postać and „Odbierz” leave D-39, D-40 and D-44

- **Goal:** Each sentence moves with its reasons, rejected ways, tests and examples, written through
  the skill `the-way-record-decision` read as a file, as `.the-way/task-cycle/skill/foundation_step.md`
  gives, each decision that takes a departure naming the general decision `narrows`: the frame of the
  circle of a solved map and the fill of the bar of the solved maps of a region in `positive` (D-39)
  go to D-331; the frame of a character's card on Siedziba and the dot „●” before the line of what it
  does in `positive` (D-39) go to D-447, and D-329's reference „so no dot „●” stands before it (D-39)”
  and its counterpart in *Rationale* name D-447, the number alone changing (D-329 has 599 of 600
  words); the bar of the practice of a tree on the screen Postać (D-40) goes to a new decision marked
  `the cycle's`, since D-199 (529 words) cannot hold it, and the invariant `design-token-contrast`
  adds that decision to *Derives from* (its 2:1 track) through the skill `the-way-record-invariant`
  read as a file, the new decision's *Verification* naming it after `invariants:`. The sentence of
  D-39 „`positive` also stands as the text of the button „Odbierz”…” drops whole as a use that keeps
  the answer; D-39's *Verification* loses the test „„Odbierz” drawn as the button of the kind
  `positive`” and the example „the text of „Odbierz” in `positive` under the pointer too”, the test
  going to D-246's *Verification* (`tests:`), whose sentence „with „Odbierz” in `positive` where
  practice waits” holds it. In D-44 „Odbierz” leaves and the look of the kind stays as a sentence of
  the kind, as the task's example gives: „the button in `positive` has its text in `positive` at rest
  and under the pointer (D-39)”. From D-44's paragraph on the tile of a slot and the buttons of kinds
  of their own only the names of places leave: „the closed „+ nowa postać” after the cards of the
  team on Siedziba” to D-502, which takes the kind too, as the task's example gives: „with the closed
  „+ nowa postać”, the dashed button (D-44), after them”; „the tile of an item in the chest of
  Siedziba (D-503)” to D-503 and „the plaque of the resurrection (D-217)” to D-217, each only where
  that decision does not say it yet; the tile of a slot of the gear keeps its name, which is the
  name of a kind. This slice leaves the foundation check reporting the lines `decision:` that quote the
  sentences it changes — at the plan's base `tests/view/character-screen.test.mjs:1362` and `:1564`
  (Slice 16), `tests/view/headquarters-screen.test.mjs:726`, `:1747`, `:2209`, `:2210`, `:2364`,
  `:2366` (Slice 14), `tests/view/shared-controls.test.mjs:148`, `:1254`, `:4051`, `:4107`, `:4203`,
  `:4252`, `:4328` (Slice 13) and `tests/view/send-card.test.mjs:301` and `:424` (Slice 17).
- **Change:** `foundations/decisions.md` · `foundations/invariants.md`
- **Read:** `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:35-51` To do, item 6 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` To do, item 7 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54-54` To do, item 9 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:56-56` To do, item 11 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:86-99` Questions to settle ·
  `.the-way/elements/decisions/template.md` · `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/skill/read.md` · `.the-way/elements/decisions/skill/decide_entry.md` ·
  `.the-way/elements/invariants/skill/SKILL.md` · `.the-way/elements/invariants/skill/decide_entry.md` ·
  `.the-way/elements/invariants/skill/write.md` · `.the-way/elements/invariants/template.md` ·
  `.the-way/task-cycle/skill/foundation_step.md` · `.the-way/elements/common/way_of_working.md` ·
  `.the-way/elements/common/rules.md` ·
  `foundations/decisions.md:5127-5155` D-39 · `foundations/decisions.md:5156-5178` D-40 ·
  `foundations/decisions.md:5194-5214` D-42 · `foundations/decisions.md:5230-5252` D-44 ·
  `foundations/decisions.md:11631-11647` D-331 · `foundations/decisions.md:5005-5031` D-447 ·
  `foundations/decisions.md:11587-11611` D-329 · `foundations/decisions.md:7965-8030` D-199 ·
  `foundations/decisions.md:8357-8371` D-498 · `foundations/decisions.md:10215-10338` D-246 ·
  `foundations/decisions.md:11765-11785` D-502 · `foundations/decisions.md:11786-11813` D-503 ·
  `foundations/decisions.md:6802-6832` D-217 · `foundations/decisions.md:14320-14340` D-461 ·
  `foundations/invariants.md:498-507` design-token-contrast · Foundation entries, row 2
- **Model:** same — it rewrites D-39, D-40 and D-44 and seven decisions of places, one of them new,
  under the template's limits.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  but the lines `decision:` named as left and those earlier slices left, and none on the limits of a
  decision · `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'text\s+of\s+the\s+button\s+„Odbierz”'`
  and the same with `bar\s+of\s+the\s+practice\s+of\s+a\s+tree` and
  `the\s+closed\s+„\+\s+nowa\s+postać”\s+after\s+the\s+cards` — reading the matches: none in the
  binding sentences of D-39, D-40 or D-44
- **Depends on:** Slice 3

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Zdanie decyzji ogólnej widoku gry o wspólnej kontrolce z `src/browser/view/controls/` — o jej rodzaju, wyglądzie albo rolach — zostaje w tej decyzji, nawet gdy dziś używa tej kontrolki jedno miejsce; z decyzji ogólnej wychodzi tylko nazwa tego miejsca, a mówi ją decyzja miejsca. Zdanie o tym, co rysuje samo jedno miejsce, i przydział wartości do roli kontrolki, który robi jedno miejsce, są zastosowaniem i stoją w decyzji tego miejsca.


## Orchestrator's notes for this slice

- Done so far: D-507, D-508 (`87f0cb48`), D-509 (`ef4be9f1`), D-510 and D-511 (`e0b3f980`), D-512 and the moves into D-320, D-365, D-133, D-322 (`b1d7af23`). Slice 4 starts from base `b1d7af23`. Find every decision by its heading (`### D-<n>`); the plan's ranges are stale. Read D-508 whole.
- Task row words of *Settlements to record*: frozen task lines 218-221.
- **Carried from slice 3 (task item 11):** slice 3 moved contrast thresholds of the badge over the mage's head (D-320), the bar of a requirement in the header (D-133) and the frame of the plaque of a discovery (D-322) out of D-39/D-40 and did not touch `design-token-contrast`. Item 11 requires that each decision a condition's sentence moved to is named in the invariant's *Derives from* and names `design-token-contrast` in its own *Verification* `invariants:`. Do that for D-320, D-133, D-322 (and D-512 if it holds a threshold) together with the conditions of your own *Goal*, through the skill `the-way-record-invariant` read as a file; your *Change* holds `foundations/invariants.md`. Name it in your report as work carried from slice 3.
- Do not edit the lines `decision:` of tests. The foundation check stays red only on the lines `decision:` of tests; list which remain and that each belongs to the earlier lists (`reports/foundation-entries-report.md`, `slice-1-report.md` … `slice-3-report.md`) or to this slice's *Goal*.
- Where the plan says the slice confirms a receiver by its own search of the foundation (WAY-33), do that search and write the result in your report.
