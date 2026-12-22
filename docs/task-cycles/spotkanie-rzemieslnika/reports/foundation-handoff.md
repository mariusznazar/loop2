# Handoff: the agent of the plan's *Foundation entries* (make-change, foundation step)

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human. Your stage is the foundation step, none of the rows of make-change's table of variants.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, base 6dfcbd7e, pin .the-way 52807c1d
- Method: `.the-way/task-cycle/skill/foundation_step.md` (read whole) and `.the-way/task-cycle/change/SKILL.md` for reading, the own-work check, commits and the report. Write each entry by the element's SKILL.md as foundation_step.md names it; you have no skill tool, read those files.
- Frozen task (read whole): `.runs/task-cycles/spotkanie-rzemieslnika/task.md`
- Reviewed spec: `.runs/task-cycles/spotkanie-rzemieslnika/spec.md` - *Foundation entries* and decision 8 (decision 8 overrides: the body strips are never committed)
- Projected entries, words: `the definition of the project in the author's private notes`, section "Projected foundation changes" (read only)
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/foundation-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md`, `plan.md` or other files of the record directory that this handoff does not name.
- Your directory for working copies: `.runs/foundation/`
- Commit by explicit paths, messages in English in the form of the repository's commits. Do not push.
- Do not run the full gate (`npm test` without an argument) or any `progression` measurement. Focused checks only.

## The plan's section, word for word

## Foundation entries

Each item of the task's *Settlements to record* stands under *From* as its row number there. The entries are written only through the project's own skills (`the-way-record-decision`, `the-way-record-invariant`, `the-way-record-glossary-term`, `the-way-record-environment-fact`, `the-way-update-part-map`); an agent without the skill tool reads their files.

| No. | Entry | Kind | From | Written by | What depends on it |
|---|---|---|---|---|---|
| 1 | new decision — which file is the exemplar of the kind `node-script` | decision | *Settlements to record*, row 14 | the foundation agent | slices 1, 2 |
| 2 | new decision — which file is the exemplar of the kind `python-script` | decision | *Settlements to record*, row 14 | the foundation agent | slice 1 |
| 3 | D-28, its *Verification* too | decision, changed | *Settlements to record*, row 14 | the foundation agent | slice 1 |
| 4 | new invariant — the rules of the kind `node-script`, marked `Violated: yes`; method `test`, check `tests/invariants/test_node_script_rules.py`, an expected failure | invariant | *Settlements to record*, row 18 | the foundation agent, the sentence; slice 1, the test | slices 1, 2, 3 |
| 5 | new invariant — the rules of the kind `python-script`, marked `Violated: yes`; method `test`, check `tests/invariants/test_python_script_rules.py`, an expected failure | invariant | *Settlements to record*, row 19 | the foundation agent, the sentence; slice 1, the test | slice 1 |
| 6 | new decision — „Where do the layers of a joined sprite lie, and what joins them?”, as decision 8 of the spec leaves it: the outfit layers in the repository, the body strips not | decision | spec, *Foundation entries*, and its decision 8 | the foundation agent | slices 2, 3 |
| 7 | D-271 — Where do the scene's pictures come from? | decision, changed | projected entry D-271; spec, *Foundation entries* | the foundation agent | slices 2, 3 |
| 8 | part map, `build-tools`: description, and *Depends on* gains `agent-workflow`; check `tests/invariants/test_cross_part_imports.py` | part map, changed | spec, *Foundation entries* | the foundation agent | slice 2 |
| 9 | part map, `browser-view`: *Files* gains `assets/sprite-sources/**`; *Trust boundary* stays | part map, changed | spec, *Foundation entries* | slice 3 | slice 3 |
| 10 | work frames 0–5 of the gathering sheet | data or code: `scripts/craftsman-sprites.mjs`, `assets/sprites/craftsman-bend.png` | *Settlements to record*, row 9 | slices 2 and 3 | slices 2, 3 |
| 11 | name „Rzemieślnik” and an icon other than the hammer | data or code: `src/browser/sim/data/archetypes.ts` | *Settlements to record*, row 7 | slice 4 | slice 4 |
| 12 | the archetype's word in the data | data or code: `src/browser/sim/data/archetypes.ts` | *Settlements to record*, row 15 | slice 4 | slice 4 |
| 13 | new environment fact `game-icons-<file name>-title` of the craftsman's icon | environment fact | task, *To do* 1 | slice 3b | slices 3b, 4 |
| 14 | `icon-credits`: *Rests on* gains the new fact, the sentence stays; check `tests/view/icon-credits.test.mjs` | invariant, changed | task, *To do* 1 | slice 3b | slices 3b, 4 |
| 15 | new decision — „Which figure does the scene show?” | decision | projected entry | the foundation agent | slices 22, 23 |
| 16 | D-04, D-39, D-40, D-43, D-291, D-318, D-349, D-366, D-389, D-445, D-446, and D-316 and D-322 for the same reason: only a sentence that cannot be read for the figure of every archetype; one that can stays as it is | decisions, changed where needed | projected entry „Which figure does the scene show?”, *Touched parts and decisions* | the foundation agent | none |
| 17 | D-213, its *Rationale* too, and the same sentence in `guidelines/coding-saved-game.md` | decision, changed · guidelines: coding | *Settlements to record*, row 20 | the foundation agent; slice 11, the sentence of the guideline file | slice 11 |
| 18 | D-175 | decision, changed | *Settlements to record*, row 11 | the foundation agent | slice 12 |
| 19 | D-178 | decision, changed | *Settlements to record*, row 10 | the foundation agent | slice 13 |
| 20 | D-337, D-311 and D-450, in the same sense as D-178 | decisions, changed | *Settlements to record*, row 10; task, *Decisions in play* | the foundation agent | slice 13 |
| 21 | D-196, its *Verification* too | decision, changed | *Settlements to record*, row 6; projected entry „How does an archetype come into the game?” | the foundation agent | slice 14 |
| 22 | D-310, and the sentence of D-120's *Verification* that quotes the old reason | decisions, changed | *Settlements to record*, row 13; task, *Decisions in play* | the foundation agent | slice 14 |
| 23 | D-289 | decision, changed | *Settlements to record*, row 12 | the foundation agent | slice 15 |
| 24 | D-334, D-368, D-344 with its *Verification*, and D-147's sentence on „Teraz” | decisions, changed | *Settlements to record*, row 16 | the foundation agent | slice 17 |
| 25 | the rows of the combat record | data or code: `src/browser/view/combat-line.ts` | *Settlements to record*, row 16 | slice 16 | slice 16 |
| 26 | `content-identifiers`: the word of an archetype too, also with a capital first letter; check `tests/sim/content-identifiers.test.mjs` | invariant, changed | *Settlements to record*, row 15 | the foundation agent, the sentence; slice 18, the test | slice 18 |
| 27 | D-122 and D-345: the band and the entry of the chronicle „Poznano: {archetyp}” | decisions, changed | projected entry „How does an archetype come into the game?” | the foundation agent | slice 19 |
| 28 | new decision — „How does an archetype come into the game?” | decision | projected entry | the foundation agent | slices 20, 24 |
| 29 | new decision — „Where does the player meet an archetype?” | decision | projected entry | the foundation agent | slice 20 |
| 30 | D-51, D-118 and D-128, where their sentences need the archetypes | decisions, changed | projected entry „How does an archetype come into the game?” | the foundation agent | slice 20 |
| 31 | D-531: the order holds for the archetypes too, the counts for Wiedza stay five | decision, changed | task, *To do* 12 | the foundation agent | slice 20 |
| 32 | `understanding-order`: six lists; check `tests/sim/understanding-order.test.mjs` | invariant, changed | task, *To do* 12 | the foundation agent, the sentence; slice 20, the test | slice 20 |
| 33 | glossary, „Understanding” | glossary term, changed | projected entry | the foundation agent | slice 20 |
| 34 | new decision — what the tile on which an archetype's figure stands shows: the archetype's icon in the map run of the meeting, nothing in later map runs | decision | *Settlements to record*, row 2, and *Settlements to record*, row 5 | the foundation agent | slices 20, 21 |
| 35 | the craftsman stands on Zbocze, „at the entrance” | data or code: `src/browser/sim/data/maps.ts` | *Settlements to record*, row 1, and *Settlements to record*, row 17 | slice 20 | slice 20 |
| 36 | D-322 | decision, changed | *Settlements to record*, row 3 | the foundation agent | slices 22, 23 |
| 37 | D-316 | decision, changed | *Settlements to record*, row 4 | the foundation agent | slices 22, 23 |
| 38 | D-52 | decision, changed | *Settlements to record*, row 8; projected entry „How does an archetype come into the game?” | the foundation agent | slice 24 |
| 39 | part map, `build-tools`: *Files* gains `tests/invariants/test_node_script_rules.py`, `tests/invariants/test_python_script_rules.py` and `tests/craftsman-sprites.test.mjs` | part map, changed | the files the change adds | slice 1, the two tests of the kinds; slice 2, the join's test | slices 1, 2 |

**The foundation agent**, the agent that runs after slice 1's base and before slice 1, writes each row the column *Written by* gives it: 1 to 8, 15 to 24, 26 to 34 and 36 to 38. The rows it does not write, and why:

- 9 and 39: a pattern of the part map must match a file git tracks, or the foundation check fails, so each stands in the slice that adds the file.
- 13 and 14: the fact holds the title of an icon that slice 3b picks, and `icon-credits` rests on that fact.
- 10, 11, 12, 25 and 35: the product's data and code, no entry, written in their place.
- The guideline part of 17 is slice 11's, written with the refusal it describes.

Notes for the foundation agent:

- The entries say what holds once the whole change is made, so they stand ahead of the code until the slice that makes each true.
- It ends with `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`, since the tests that cite the invariants of rows 4 and 5 come in slice 1. The same check without the switch passes after slice 1.
- Tests quote sentences of the decisions in lines `decision:`, and the check fails on a quotation whose sentence changed. The agent moves each such quotation to the new sentence, in whatever test file it stands, and changes nothing else of a test; no slice does it. At the base, sentences of D-118, D-128, D-175, D-178, D-196, D-310, D-311, D-337 and others of the changed decisions are quoted so; the check names each line.
- A decision nobody holds is an error too. A new decision, or a changed one no quotation holds, gets a pair of examples in its *Verification* and names the test the slice writes. The pair stays when that test comes, so no slice changes the log.
- In the rows of the decisions of the scene, 16 is written after 15, and 36 and 37 change D-322 and D-316 further; the report lists each entry of row 16 read, changed or not, with the reason. D-272 stays.
- It reads the task whole, the spec's *Foundation entries* with its decision 8, and each entry it changes; D-28, D-271 and the others are measured in no slice, so the orchestrator weighs that reading by itself.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.
