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

Stage: the executor of slice 1 of the plan, variant of `make-change`: "a slice, or the retry of a slice". Directory for working copies: `.runs/executor-1/`. Report: `.runs/task-cycles/przewodnik-reguly-ogolne/reports/slice-1-report.md`. Base of the slice: `87f0cb48`.

Your slice's section of the plan, copied word for word from `plan.md`:

### Slice 1 — the body row's sentences leave D-39, D-40 and D-44

- **Goal:** A new decision of the body row, marked `the cycle's` (D-337 has 593 of 600 words and cannot
  hold them), answers how the body row of a map run applies the roles, and names D-39 and D-40
  `narrows` and derives from D-337. It takes, with their reasons and rejected ways from the *Rationale*
  and *Rejected* of D-39, D-40 and D-44 and their tests and examples from *Verification*: the frame of
  the button of the temperature cell in `warming-frame` and `chill-zone` with its threshold (D-39,
  „The frame of the button of the temperature cell takes the role `warming-frame`…”); the number of a
  value of the body row below its threshold and the zone of overheating in `danger` with its threshold
  (D-39, „`danger` also stands as the number of a value of the body row below its threshold…”); the
  scale of temperature with its zones and marker in `chill-zone`, `safe-zone` and `scale-marker`
  (D-40, „On the scale of temperature the chill zone stands in the role `chill-zone`…”); the
  assignment of the values to the roles of the fill of the bar of a cell — health in `positive`,
  satiety in `satiety-fill`, nature energy in `text-strong` — which the screen makes
  (`src/browser/view/body-row-cells.tsx`, `FILL_ROLES`); and the names of places that leave D-44's
  paragraph on the button of a cell of the body row, „of which the cells of temperature, satiety and
  nature energy are built (D-337)” and „The health cell is of that kind too (D-337)”. D-39 and D-40
  keep what belongs to the shared button, worded about the bar of the button of a cell of the body
  row and its roles of fill, not about values; the task gives their wording as an example, D-39:
  „`positive` also stands as a fill of the bar of the button of a cell of the body row (D-44), on a
  track in `highlight`, with a contrast ratio of at least 3:1 against it at full opacity, and
  `warning` stands in no such bar: its orange fill takes the role `satiety-fill`, which means how
  much satiety the character has, on the same track and with the same ratio.”; D-40: „The bar of the
  button of a cell of the body row (D-44) has its track in `highlight`, and its fill in `text-strong`
  stands white, though it is no text.” D-40 keeps „The button of a cell of the body row (D-44) takes
  no background `highlight` under the pointer…” and D-44 keeps the kind of the button of a cell of
  the body row with its look. The invariant `design-token-contrast` adds the new decision to
  *Derives from* (the thresholds of `warming-frame` and of the zones and the marker of the scale
  now stand in it), through the skill `the-way-record-invariant` read as a file, and the new
  decision's *Verification* names it after `invariants:`. Every entry is written through the skill
  `the-way-record-decision` read as a file, as `.the-way/task-cycle/skill/foundation_step.md` gives;
  where a test of a later slice will hold a sentence, its *Verification* carries a pair of examples
  for now, as that skill gives. The decision of the body row is placed at the end of the log's
  section „Screen of a map run and the end-of-run window”. This slice leaves the foundation check
  reporting the lines `decision:` that quote the sentences it changes or moves — at the plan's base
  `tests/view/body-row-cells.test.mjs:174`, `:276`, `:277`, `:319`, `:320`, `:381`, `:382`, `:410`,
  `:468`, which Slice 15 repairs, and `tests/view/shared-controls.test.mjs:507`, `:561`, `:599`,
  `:852`, `:913`, `:1000`, which Slice 13 repairs; it changes no file outside `foundations/`.
- **Change:** `foundations/decisions.md` · `foundations/invariants.md`
- **Read:** `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:35-51` To do, item 6 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` To do, item 7 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:56-56` To do, item 11 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:86-112` Questions to settle ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:214-221` Settlements to record ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:223-228` Out of scope ·
  `.the-way/elements/decisions/template.md` · `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/skill/read.md` · `.the-way/elements/decisions/skill/decide_entry.md` ·
  `.the-way/elements/invariants/skill/SKILL.md` · `.the-way/elements/invariants/skill/decide_entry.md` ·
  `.the-way/elements/invariants/skill/write.md` · `.the-way/elements/invariants/template.md` ·
  `.the-way/task-cycle/skill/foundation_step.md` · `.the-way/elements/common/way_of_working.md` ·
  `.the-way/elements/common/rules.md` ·
  `foundations/decisions.md:5127-5155` D-39 · `foundations/decisions.md:5156-5178` D-40 ·
  `foundations/decisions.md:5194-5214` D-42 · `foundations/decisions.md:5230-5252` D-44 ·
  `foundations/decisions.md:12384-12512` D-337 · `foundations/decisions.md:12734-12810` D-450 ·
  `foundations/decisions.md:7778-7806` D-178 · `foundations/invariants.md:498-507` design-token-contrast ·
  Foundation entries, rows 1 and 2
- **Model:** same — it rewrites three general decisions and writes a new one under the template's
  limits and its rules for moving a sentence, more than carrying a settled pattern.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  but the lines `decision:` this *Goal* names as left, and none on the limits of a decision ·
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'On\s+the\s+scale\s+of\s+temperature\s+the\s+chill\s+zone'`
  and the same with `The\s+frame\s+of\s+the\s+button\s+of\s+the\s+temperature\s+cell` and
  `cells\s+of\s+temperature,\s+satiety\s+and\s+nature\s+energy\s+are\s+built` — reading the matches: in
  `foundations/decisions.md` only inside the new decision of the body row
- **Depends on:** Foundation entries, rows 1 and 2

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Lista przycisków niszczących widoku gry — „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj”, „Zacznij od zera”, „Odrzuć” pytania „Zapisać, odrzucić, wrócić?”, „Usuń z regułami”, „Usuń warunek” i „Usuń nawias” — stoi cała w decyzji własnego pytania „Which buttons of the browser view are destructive?”, z częścią *Rationale* D-44 o przyciskach niszczących i przykładami z jej *Verification*, a D-44 zostaje przy rodzaju przycisku niszczącego i jego wyglądzie.
- row 2 — Zdanie decyzji ogólnej widoku gry o wspólnej kontrolce z `src/browser/view/controls/` — o jej rodzaju, wyglądzie albo rolach — zostaje w tej decyzji, nawet gdy dziś używa tej kontrolki jedno miejsce; z decyzji ogólnej wychodzi tylko nazwa tego miejsca, a mówi ją decyzja miejsca. Zdanie o tym, co rysuje samo jedno miejsce, i przydział wartości do roli kontrolki, który robi jedno miejsce, są zastosowaniem i stoją w decyzji tego miejsca.


## Orchestrator's notes for this slice

- The *Foundation entries* stage is done at commit `87f0cb48`: D-507 (the list of destructive buttons) and D-508 (the criterion for a sentence about a shared control) now stand in `foundations/decisions.md`; D-44, D-173 and D-311 changed. Where the plan's ranges in `foundations/decisions.md` differ from the file now, the current ones hold: find each decision by its heading (`### D-<n>`). Read D-507 and D-508 whole; D-508 is the criterion this slice applies.
- Task row words of *Settlements to record*, rows 1 and 2: frozen task lines 218-221 (read them).
- Do not edit the lines `decision:` of any test in this slice; the plan says which slices do.
- Leave the foundation check red only on the `decision:` lines this *Goal* names and those the *Foundation entries* stage left (`tests/view/account-screen.test.mjs:2915`, `character-screen.test.mjs:1408`, `end-question.test.mjs:259`, `end-window.test.mjs:611`, `headquarters-screen.test.mjs:1584` and `:2209`, `program-list.test.mjs:112` and `:580`, `program-panel.test.mjs:1431`, `rule-editor.test.mjs:483`, `run-header.test.mjs:208` and `:209`, `trip-plan.test.mjs:505`, `condition-window.test.mjs:757`, `rule-window.test.mjs:540`). Report in your report which errors of the check remain and that each is one of these.
- Read the report of the earlier stage only if needed: `.runs/task-cycles/przewodnik-reguly-ogolne/reports/foundation-entries-report.md` (concerns 2 and 3 are the orchestrator's: „Zablokuj” stays out of D-507's list).
