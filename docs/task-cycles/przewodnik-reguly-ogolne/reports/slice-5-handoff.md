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

Stage: the executor of slice 5 of the plan, variant of `make-change`: "a slice, or the retry of a slice". Directory for working copies: `.runs/executor-5/`. Report: `.runs/task-cycles/przewodnik-reguly-ogolne/reports/slice-5-report.md`. Base of the slice: `75020707`.

Your slice's section of the plan, copied word for word from `plan.md`:

### Slice 5 — the forms' sentences leave D-44

- **Goal:** From D-44's paragraph on waiting and refusal: the texts the buttons read while they wait
  — „Logowanie…”, „Zakładanie konta…”, „Wysyłanie…” and „Ustawianie…” of the forms „Zaloguj się”,
  „Załóż konto”, „Nie pamiętam hasła” and „Ustaw nowe hasło”, „Wysyłanie…” of „Wyślij ponownie” and
  „Wciąganie…” of „Wciągnij programy z poprzedniego zapisu” (D-401) — go whole to a new decision of
  their own question, marked `the cycle's`, placed at the end of the log's section „Look of the
  browser view: styleguide, controls, pictures and fonts”; D-157's reference „the shared button
  reads „Wysyłanie…” while it waits (D-44)” names it, the number alone changing. The answer to a
  request for a password-reset link, in `text` with a bar on its left in its own colour and never in
  `positive`, goes to D-222, whose own references to D-44 („in the look D-44 gives that answer” and
  in *Verification* „as D-44 gives that answer”) take a new wording, not a number; D-279's reference
  „the bar of the answer to a request for a password-reset link (D-44)” names D-222. The sentence on
  the kitchen-sink page („the kitchen-sink page shows the waiting and refusal states of every form,
  and the form „Nie pamiętam hasła” with that answer”) goes to D-45. The example „„Zacznij od zera”
  while its reset waits for the server among them” drops as a use that keeps the answer. D-44 keeps
  „A control awaiting a server response is disabled with text in `text-disabled`”, „and that form's
  fields are disabled” and the sentence on a form's refusal under every form. Each sentence moves
  with its reasons, rejected ways, tests and examples, written through the skill
  `the-way-record-decision` read as a file, as `.the-way/task-cycle/skill/foundation_step.md` gives.
  This slice leaves the foundation check reporting the lines `decision:` that quote the sentences it
  changes — at the plan's base `tests/view/account-screen.test.mjs:655`, `:701`, `:890`, `:959`,
  `:961`, `:1309`, `:1660`, `:6525`, `:6594`, `:6723`, `:6755`, `:6757`, `:6843` (Slice 12),
  `tests/view/shared-controls.test.mjs:1525` (Slice 13), `tests/view/program-list.test.mjs:216`
  (Slice 20) and `tests/view/menu-bar.test.mjs:471` and `tests/view/previous-save.test.mjs:1041`
  (Slice 25).
- **Change:** `foundations/decisions.md`
- **Read:** `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:35-51` To do, item 6 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54-54` To do, item 9 ·
  `.the-way/elements/decisions/template.md` · `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/skill/read.md` · `.the-way/elements/decisions/skill/decide_entry.md` ·
  `.the-way/task-cycle/skill/foundation_step.md` · `.the-way/elements/common/way_of_working.md` ·
  `.the-way/elements/common/rules.md` ·
  `foundations/decisions.md:5230-5252` D-44 · `foundations/decisions.md:3536-3598` D-222 ·
  `foundations/decisions.md:5674-5689` D-279 · `foundations/decisions.md:3449-3461` D-157 ·
  `foundations/decisions.md:4307-4325` D-401 · `foundations/decisions.md:5253-5267` D-45 ·
  `foundations/decisions.md:3315-3327` D-381 · `foundations/decisions.md:5745-5759` D-501 ·
  Foundation entries, row 2
- **Model:** same — it writes a new decision and moves sentences into three others under the
  template's limits.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  but the lines `decision:` named as left and those earlier slices left ·
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'reads\s+„Logowanie…”'` and the same with
  `kitchen-sink\s+page\s+shows\s+the\s+waiting\s+and\s+refusal` — reading the matches: in
  `foundations/decisions.md` none inside D-44
- **Depends on:** Slice 4

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Zdanie decyzji ogólnej widoku gry o wspólnej kontrolce z `src/browser/view/controls/` — o jej rodzaju, wyglądzie albo rolach — zostaje w tej decyzji, nawet gdy dziś używa tej kontrolki jedno miejsce; z decyzji ogólnej wychodzi tylko nazwa tego miejsca, a mówi ją decyzja miejsca. Zdanie o tym, co rysuje samo jedno miejsce, i przydział wartości do roli kontrolki, który robi jedno miejsce, są zastosowaniem i stoją w decyzji tego miejsca.


## Orchestrator's notes for this slice

- Done so far: D-507, D-508 (`87f0cb48`), D-509 (`ef4be9f1`), D-510, D-511 (`e0b3f980`), D-512 and moves into D-320, D-365, D-133, D-322 (`b1d7af23`), D-513 and moves into D-331, D-447, D-502, D-503, D-217, D-246 and the invariant `design-token-contrast` (`75020707`). Slice 5 starts from base `75020707`. Find every decision by its heading (`### D-<n>`); the plan's ranges are stale. Read D-508 whole.
- Slice 4's report names, as not done and outside its Goal: D-44's form sentences — the waiting texts of the forms, the answer to a request for a link (D-222) and the sentence of the kitchen-sink page. They are this slice's Goal; confirm they all leave D-44 as the task's item 6 gives.
- Task row words of *Settlements to record*: frozen task lines 218-221.
- Do not edit the lines `decision:` of tests. The foundation check stays red only on the lines `decision:` of tests; list which remain and that each belongs to the earlier lists (`reports/*-report.md` of the earlier stages) or to this slice's *Goal*.
