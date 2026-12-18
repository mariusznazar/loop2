# Handoff — the agent of the plan's *Foundation entries* (make-change, foundation step), task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing
the orchestrator answers is that person's approval. You never ask the human; questions go back to the
orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`, base `13b1327b`, `.the-way` at `389d57f1`.
- Stage: the foundation step of a planned change — you write the plan's *Foundation entries* (below) before any slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` (variant: the agent of the plan's *Foundation entries*, no row of its table) and whole `.the-way/task-cycle/skill/foundation_step.md`; then, as it gives, the `SKILL.md` of each element when you write an entry of it (`.the-way/elements/decisions/skill/SKILL.md`, `.../invariants/skill/SKILL.md`, `.../glossary/skill/SKILL.md`, `.../part-map/skill/SKILL.md`; `.the-way/elements/decisions/template.md`). You have no skill tool: a skill a file names by name alone is the `SKILL.md` whose frontmatter `name:` is that name, read as a file.
- Frozen task (whole): `.runs/task-cycles/ekran-wyprawy/frozen-task.md`; its *Settlements to record* table is at lines 421-443 and its *Decisions in play* at lines 310-417. Plan: `.runs/task-cycles/ekran-wyprawy/plan.md` (do not read slices; only the section below).
- Approved project definition holding the projected entries (outside the repository, read-only, read each entry whole by searching its heading): `the approved definition of project 4 in the author's notes` (sha256 d4c0265fe124). Write the projected entries whole as approved, or the part the plan names; the task names each with its heading and a line hint.
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/foundation-entries-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/foundation-entries/`.
- `cycle.md` and the other files of the record directory are not yours to read.
- Commits: on the task branch, by path (`git add <paths>`, never `-A`/`.`/`-a`), messages in English in the repo's style (`docs: :memo: ...`, see `git log`). Do not push. Do not run the full gate (`npm test`); run the checks the skills give for foundation entries: `python -B .the-way/elements/common/foundation_check.py` (without `--skip-test-citations`) must exit 0 at the end, and `python -B .the-way/instruction-files/check_instructions.py`.
- Settled by the orchestrator (answers, not the human's approval): the row 13 of *Settlements to record* is already written in the current D-40, no second entry; the three current decisions D-346, D-368, D-370 get only their sentence; the sentence of D-42 on `on-accent` over `selected` and the wordings of the thresholds of the body row go as the plan says.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository.

Remove your copies by full path before returning, state in the report where each stood and that it was removed.

## The plan's *Foundation entries* (copied word for word from plan.md)

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| (1) D-130, whole | decision, changed | projected D-130 (definicja, „D-130 — Where does the player pick the pace, and with which control?”, ok. linii 1091), without the sentence on the text of the button in force, which Q15 struck | Slices 2, 5, 8a, 23 |
| (2) D-132, whole | decision, changed | projected D-132 (ok. linii 1816) | Slice 8a |
| (3) D-43, whole, in one change with (4) | decision, changed | projected D-43 (ok. linii 2220); To do 19 | Slices 10, 20, 26 |
| (4) D-322, the sentence on the icon of the plaque of a discovery with its pair of examples, its reason and `narrows D-40` | decision, changed in part | projected D-322 (ok. linii 3432), the part To do 19 names | Slice 26 |
| (5) D-64, whole | decision, changed | projected D-64 (ok. linii 2480) | Slices 12, 13, 15b |
| (6) D-21, whole | decision, changed | projected D-21 (ok. linii 2511) | Slice 8a |
| (7) D-320, whole | decision, changed | projected D-320 (ok. linii 2638); To do 19 | Slices 10, 20 |
| (8) D-335, whole | decision, changed | projected D-335 (ok. linii 2684); Settlements to record, row 11 | Slices 9, 11a, 11b, 20 |
| (9) D-343, whole | decision, changed | projected D-343 (ok. linii 2749) | Slices 4, 7 |
| (10) D-467, whole | decision, changed | projected D-467 (ok. linii 2788) | Slices 12, 13, 15a |
| (11) D-62, whole | decision, changed | projected D-62 (ok. linii 2807) | Slice 8a |
| (12) D-455, whole | decision, changed | projected D-455 (ok. linii 3325) | Slices 12, 13 |
| (13) D-456, whole | decision, changed | projected D-456 (ok. linii 3344) | none |
| (14) D-509, whole | decision, changed | projected D-509 (ok. linii 3618); To do 19 | Slices 4, 7 |
| (15) design-token-contrast, whole | invariant, changed; check: `tests/invariants/test_design_token_contrast.py` | projected design-token-contrast (ok. linii 3675); Settlements to record, row 7 | Slice 1 |
| (16) badge of an item | glossary term, new | projected „badge of an item” (ok. linii 3781) | Slices 2, 5, 13 |
| (17) the phone layout of the screen of a map run, the part this change makes true | decision, new | projected „(new) — How is the screen of a map run laid out in the phone layout?” (ok. linii 1068), all but the editing of a rule (D-288); Settlements to record, row 1 | Slices 8b, 16, 17, 18, 22, 23, 27 |
| (18) D-311, the part this change makes true | decision, changed | projected D-311 (ok. linii 949), all but the editing of a rule in place of the list (D-288) | Slices 12, 13, 21, 27 |
| (19) D-334, the part this change makes true | decision, changed | projected D-334 (ok. linii 1113), all but „Czeka — pauza”; Settlements to record, rows 12 and 17 | Slices 9, 11a, 11b, 20, 26, 27 |
| (20) D-308, the sentence of the bar of the running rule in `running` | decision, changed | projected D-308 (ok. linii 2555), the part To do 6 names | Slices 11b, 27 |
| (21) D-501, the switch of joined buttons, the button „⋯” and the badge of an item | decision, changed | projected „(new) — Which shared controls besides the button, the fields and the pick cell do the screens build on?” (ok. linii 2865), its part of these three; Settlements to record, row 16 | Slices 2, 3, 5, 6, 26, 28 |
| (22) D-276, the part this change makes true | decision, changed | projected D-276 (ok. linii 323), the tabs of the phone and of the area under the world; Settlements to record, row 3 | Slices 2, 4, 19, 22, 26 |
| (23) D-274, „Pauza” or „Wznów” drawn by its sign alone in the header of the phone | decision, changed | projected D-274 (ok. linii 295), that part | Slice 8b |
| (24) D-44, „Zakończ” destructive in every layout, the menu „⋯” of the phone included | decision, changed | projected D-44 (ok. linii 272), that part | Slice 8b |
| (25) D-40, the part this change makes true | decision, changed | projected D-40 (ok. linii 226), the part *Decisions in play* names; Settlements to record, rows 8 and 13 — 13 tied to the sentence the current D-40 already holds, no second entry | Slices 4, 5, 6, 7, 26 |
| (26) D-499, the line of the chosen tab of the phone in `accent` | decision, changed | projected D-499 (ok. linii 184), that part | Slice 22 |
| (27) rule-state-from-pick, the rows that carry the plaques | invariant, changed; check: review | projected rule-state-from-pick (ok. linii 3687), that part | Slice 11a |
| (28) D-42, the threshold of `on-accent` on `selected` | decision, changed | Settlements to record, row 9 | Slices 1, 26 |
| (29) D-282, its examples, and D-474, the sentence of its *Rationale* | decisions, changed | projected D-282 (ok. linii 576) and D-474 (ok. linii 3543), the parts To do 22 names | none |
| (30) D-346, the sentence of the two picks | decision, changed | Settlements to record, row 19 | Slices 16, 17 |
| (31) D-368, the sentence of the pieces of „Na co poszedł czas” with `narrows D-40` | decision, changed | Settlements to record, row 18; To do 20 | Slices 23, 27 |
| (32) D-370, the sentence of the menu „⋯” that closes | decision, changed | Settlements to record, row 20 | Slices 3, 8b, 18 |
| (33) guidelines, general rules | guidelines: styleguide, written by Slice 26, no entry | Settlements to record, rows 2 and 4 | Slice 26 |
| (34) guidelines, the section „The screen of a map run” | guidelines: styleguide, written by Slice 27, no entry | Settlements to record, rows 5, 10, 14 and 15 | Slice 27 |

The agent of these entries writes (1)–(32) before any slice, each through the skill of its element, and, in the same step:

- updates every line `decision:` of a test whose quotation stops standing in the binding sentences of a decision it changes, found by `git grep` with „decision: D-<n>” for each decision above, so that the check of the foundation without a switch passes (a quotation is not skipped by `--skip-test-citations`); the line then quotes the sentence of the new wording that holds the same requirement, and its report names each test whose new quotation the test holds whole only once a later slice rewrites it, with that slice;
- adds to the case of the pieces `.end-window-time-piece` in `tests/view/end-window.test.mjs` the line `decision: D-368` that quotes the new sentence of (31) (To do 20);
- gives a decision whose test a later slice writes a pair of examples until that test stands (the decisions' skill, step 3), and writes the two wordings of the thresholds of the body row, in D-42 and in D-509, that the human accepted (To do 19).

## Foundation entries not for you

Rows (33) and (34) are guidelines written by slices 26 and 27; do not write them. Write rows (1)-(32) and the two extra jobs under the table.

## Report

Per `foundation_step.md`: per entry one sentence of its meaning in English and one in Polish, marked `row <n>`, `projected` or `the cycle's`, any added pair word for word, each test whose new quotation holds whole only after a later slice, with that slice; its status; your commits; the checks with commands and exit codes; your questions and concerns, each reach beyond this handoff; **Unread material**; **Searches not found or unclear**; the working copies line. Also say which decisions you changed so the orchestrator can list them.
