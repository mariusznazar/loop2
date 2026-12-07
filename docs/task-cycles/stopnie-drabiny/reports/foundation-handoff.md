# Handoff: the foundation step before Slice 1 (the plan's *Foundation entries*, rows 1, 2 and 4)

You write three foundation entries of one task cycle of the-way, on the task branch. The person who
requested the cycle has delegated intermediate choices to the orchestrator; no word below is that
person's approval beyond what the accepted task document says. If a row's meaning cannot hold, or a
value is missing, return `blocked` or `questions` as `foundation_step.md` gives instead of fitting
the entry.

## Worktree, method, boundary

- Worktree: `the worktree's root` (branch `task/stopnie-drabiny`,
  base `e322afab`, which is also the base of Slice 1). Work from its root. Pinned the-way: `.the-way`.
- Your stage: the foundation step. Read `.the-way/task-cycle/skill/foundation_step.md` whole, then, for
  a decision, the `SKILL.md` of the element: `.the-way/elements/decisions/skill/SKILL.md`, and each file
  it names when the step that names it comes. A skill that a file names by its name alone is read as a
  file by its `name:` in a `SKILL.md` (you have no skill tool).
- You write the entries the three rows below carry, nothing else: not the rows 3, D-448, D-438 and
  D-466 (later slices write them), no code, no test. Make one commit for the entries, by path
  (`git add foundations/decisions.md`), with a message in English like the repository's (`docs:
  :card_file_box: …`). Run no gate. Run `python -B .the-way/elements/common/foundation_check.py
  --skip-test-citations` as `way_of_working.md` step 4.3 gives and fix what the entries broke.
- Working directory for copies: `.runs/foundation/` (name: `foundation`).
- Report: `.runs/task-cycles/stopnie-drabiny/reports/foundation-report.md`, the file the cycle's
  scripts read (`task-cycle/remarks_check.py`); it holds, besides what the method gives, for each entry
  one sentence of its meaning in English and one in Polish, its mark (`row <n>`, `projected` or `the
  cycle's`), **Unread material** and **Searches not found or unclear** (each `none` or a list).
- `cycle.md` and the other files of `.runs/task-cycles/stopnie-drabiny/` are not yours to read unless
  named here.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason.

## What to read

- The frozen task `.runs/task-cycles/stopnie-drabiny/task.md`: *Settlements to record* (lines 122-131),
  *Questions to settle* 1, 2 and 4 (lines 47-58 and 68-72), *Decisions in play* (lines 105-120), To do
  2, 3 and 7 (lines 27-39), *Out of scope*.
- The plan's *Foundation entries* section: `.runs/task-cycles/stopnie-drabiny/plan.md` lines 7-26.
- Foundation entries: D-449 (the decision that gets a sentence), D-482 (its *Rejected*), D-464, D-465,
  D-466 (the decisions row 1 stands beside), D-438 and D-448 (the rows' neighbours), each whole in
  `foundations/decisions.md`; the decision index of the orchestrator's selection,
  `.runs/orchestrator/decision-index.md`, for the section *Maps: their content, time and solving* and
  the decisions that name rungs; the glossary entries `wall` and `rung` in `foundations/glossary.md`.
- The decisions' log is long; read by `way_of_working.md` "Reading the foundation" and do the search of
  the whole foundation (WAY-33) for each row, as the method gives, before you write.

## The three rows (the words of the accepted task, copied)

**Row 1** (goes to: decision; source Q1 and the adviser's words of 2026-12-06):
"Za każdą ścianą i każdą mapą z nową regułą w warunku rozwiązania stoi od 1 do 3 stopni." — written in
the foundation **only in its durable part, the shape of the ladder**. The adviser's words, in the
accepted task: "w Settlements to record wiersz 1 zapisz w fundamencie tylko w części trwałej, czyli
w kształcie drabiny […]. „Las — matecznik bez stopni" i „około 30 map" dotyczą tylko tego zadania.
Zostają w To do i Out of scope, a do decyzji fundamentu nie trafiają, bo inaczej następny projekt
drabiny dostałby ograniczenie, którego nikt nie postanowił na stałe." *What the cycle would otherwise
guess:* long lines of rungs in two or three places. *Not chosen* (Q1, from the task): b — long lines in
two or three places (cheaper tuning, but a monotonous ladder and no wall every few maps); c — the
cycle spreads the rungs itself, bound only by the sum of about 30.

The orchestrator's answer to the planner's concerns about this row (autonomous choice, recorded in the
cycle's record): word the entry as the **length of a line of rungs**, not as a demand for a line behind
every wall: "a line of rungs that grows behind a wall or a map with a new rule in its solving condition
has from one to three rungs". A wall without its line yet (Las — matecznik at this merge) then does not
stand against the entry, and Las — głębiej with its three rungs (II–IV) stands inside it. The words
"Las — matecznik" and "about thirty" do not enter the entry. Where you find that this wording changes
what row 1 means, or cannot hold, return the question as `foundation_step.md` gives; do not widen it.

**Row 2** (goes to: sentence of D-449; source Q2): "Mapa, która już stoi w grze, zachowuje swoje liczby,
gdy nowa mapa przewraca jej sprawdzenie; przestraja się albo skraca nową mapę." *What the cycle would
otherwise guess:* making an old map harder only as far as its check needs. *Not chosen* (Q2, from the
task): a — the cycle changes the numbers of the old map only as far as the check needs and lists every
change (old maps change, against the adviser's remark to the first version of task 14); c — the cycle
stops and asks in a blocked request. The row adds one sentence to D-449's binding sentences. The task's
exceptions (Pustkowie, Pustkowie — legowisko) are of this task and do not enter the sentence unless
D-449's own text needs a place for "unless a decision names the map". Keep D-449's existing sentences.

**Row 4** (goes to: sentence of D-482; source Q4): "Drogę z „✕" ukrytym pod oknem odrzucono, bo przycisk,
który widać, ma działać, a ukrycie go chowa graczowi zamknięcie podpowiedzi, którą wciąż widać."
*What the cycle would otherwise guess:* another reason or removing the way from *Rejected*. In
`foundations/decisions.md` D-482 *Rejected*, the way "a „✕" out of reach under a window over any part of
its frame and not shown while it is so, in place of one that works while it is seen — no cost to the
product known." gets, in the place of "no cost to the product known", the reason of this row. No other
sentence of D-482 changes (its binding sentence "While the frame stands, … save where a window of a
program rule or of a rule group covers that „✕" whole, which takes it out of reach" stays).

## Rules that bind

- State what holds now; no account of how it was reached (the entries describe the present).
- Entries are written only through the decisions skill of the-way (its file above); never edit
  `foundations/decisions.md` otherwise. Number and placement as the skill gives (the log's end for a
  new decision; mind the renumbering rule the orchestrator applies at the merge: your number may be
  changed later by the cycle, so no other file may quote it yet).
- Language of the entries: English, as the log's.
- Your task is these three entries; say in the report where the task or a source contradicts itself.
