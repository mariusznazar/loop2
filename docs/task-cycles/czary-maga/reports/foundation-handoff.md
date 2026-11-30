# Handoff — the agent of the plan's *Foundation entries* (the foundation step) of the task `czary-maga`

You write the foundation entries the plan lists, before any slice's code. You are dispatched with `make-change` (`.the-way/task-cycle/change/SKILL.md`) in the stage **the foundation step**: your handoff names the stage, not a row of its table of variants.

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (status `blocked` or `questions`).

## Where you work
- The worktree: `the task's worktree` (branch `task/czary-maga`); the base of this stage, written before the dispatch: `6ee55e7ece37a1d31af87c46a0ed7ac9dc65234b` (the head of the branch now). Pinned the-way: the worktree's `.the-way` (`45802dc2`). Work from the worktree's root; commit on this branch, by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), with English messages in the form of the repository's own (`docs: :memo: ...`).
- Your methods, each read whole when its step comes: `.the-way/task-cycle/change/SKILL.md` (read it whole first; you are the foundation step, not an author of code), `.the-way/task-cycle/skill/foundation_step.md` (whole; it says how each entry is written, and which `SKILL.md` of an element you follow per entry: `.the-way/elements/decisions/skill/SKILL.md`, `.the-way/elements/invariants/skill/SKILL.md`, `.the-way/elements/glossary/skill/SKILL.md`, `.the-way/elements/part-map/skill/SKILL.md`, `.the-way/elements/environment-facts/skill/SKILL.md`; read each one when you write an entry of its kind, and a skill such a file names by name alone as a file).
- Your boundary: the entries, and the quotation anew of the lines `decision:` of the tests that quote a sentence the entries rewrite (the plan says which: see the note under the table below); no other code, no test assertion changes. You return before slice 1.
- Your report: `.runs/task-cycles/czary-maga/reports/foundation-report.md` (the report is the input of the cycle's scripts; if the harness refuses the write, return it whole as your answer). Your directory for working copies: `.runs/foundation/`.
- `cycle.md` and other files of the record directory are not yours to read, except those named here.
- You run no gate: never `npm test`, `npm test -- ...` or the whole of `scripts/test.py` (the human has asked that no full gate start before a signal). Your checks are focused: `python -B .the-way/elements/common/foundation_check.py` (exit code and result), and a test file you touched, as `guidelines/testing.md` and `AGENTS.md` give (`npm run build`, then `node scripts/test-node-file.mjs <file>`, or `python -B scripts/test.py <file>`).

## Working copies (word for word from the process)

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

## The answers of step 4
Trust boundary: yes (the saved game's load and the six icon files; the entries concern them: D-206, the invariant `icon-credits`). Irreversible operation: no. A spec exists and was reviewed (`PASS`).

## What you read
1. The frozen task whole: `.runs/task-cycles/czary-maga/task.md` (265 lines). The rows you write are those of its *Settlements to record* (lines 226-258): rows 1-20 accepted, 21-27 rejected (write nothing for them).
2. The reviewed spec whole: `.runs/task-cycles/czary-maga/spec.md`. It binds where it settles more than the task: its *Decisions* D1-D5, its *Foundation entries* (each entry the change writes or changes, with its meaning) and *Left to the maker*, and its notes for the foundation step (the glossary term „combat turn”, the *Rejected* of D-140 about Rozbłysk, the „about 27 rows” of D-199 and D-416, the quotes of the task older than the base: read an entry from the base's wording).
3. The plan's *Foundation entries*, copied word for word from `.runs/task-cycles/czary-maga/plan.md`, section *Foundation entries* (below). The plan names the entries; you word them. Each is an entry or a sentence of a decision the foundation step writes; the slices that depend on it are in the last column.
4. The foundation: for each entry, read the entry you change whole (from its heading to the next heading, with its rationale and *Rejected*) in `foundations/decisions.md` (1.6 MB: never read it whole; search `D-<n>`), the decisions, invariants and facts it links to as far as you need (*Relations*, *Based on*, *Verification*), the glossary whole (`foundations/glossary.md`), the part map whole (`foundations/part_map.md`; no part-map change is expected: say so if you find one). The orchestrator's index of the decisions of this change: `.runs/orchestrator/index-plan-2.md`.
5. The environment facts: read `foundations/environment_facts.md` for the entry of an icon already there (`game-icons-auto-repair-title`, lines near 277-281) as the pattern; for each of the six new icons read its page on game-icons.net (fetch the page; the title and the author come from the page, never from memory) and write the fact as the pattern gives; the invariant `icon-credits` (`foundations/invariants.md`, lines near 331-341) gains the six facts in its *Rests on*. Where a page cannot be fetched, return `blocked` naming it.
6. The tests that quote a rewritten sentence: the plan's note under the table names them; check each with a search for the lines `decision:` of the decisions you change (the foundation check names a test that quotes a sentence no longer in the entry); quote the new sentence in the same commit; change no assertion.

## The plan's *Foundation entries* (word for word)

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| D-379 — five more spell trees with the thresholds, branches, effects and prices of row 1; fifteen character skills in all (the base reads „ten”) | decision (change) | row 1; *To do* 8, 15; spec | Slices 1, 8, 9, 10, 18, 20 |
| D-150 — „Iskra” grows „Rzucanie czaru Iskra”; „Podmuch” and „Zawierucha” grow „Rzucanie czaru Podmuch” | decision (change) | rows 2, 3; spec | Slices 1, 10 |
| D-177 — every spell carried out while the energy reaches the price from the data, the energy leaving when the spell takes place, with less the rule passed over and kept, reading „brak energii natury: {ma} z {trzeba}” | decision (change) | row 4; spec | Slices 7, 8, 9, 10 |
| D-58 — Otulina: +0,1 °C a game minute wherever the character stands, 60 minutes from „Otul”, gone with the map run, with „Druga skóra” passing not with time but breaking after 3 blows | decision (change) | row 5; spec | Slices 5, 8, 10, 20 |
| D-337 — Otulina's note in place of „bez ognia {n} min” in the order and with the {n} of spec D4, and the frame amber while something burns on the tile or Otulina lasts, also at 37,0 °C; its rationale on loop's wrap note | decision (change) | row 6; spec D1, D4 | Slices 8, 14, 21 |
| D-39 — `warming-frame` stands while something burns on the character's tile or Otulina lasts; its meaning stays | decision (change) | spec D1 | Slices 14, 21 |
| D-71 — the body warms in its step by what burns on its tile and by Otulina, one minute of Otulina passing there, an „Otul” landing in a minute warming from the next; Otulina stands still in combat; in the last combat minute the turns take the energy of the combat spells and the creature's blows count against Otulina with „Druga skóra”; „the game having no combat spell today” goes | decision (change) | spec D2, D3, D5 | Slices 8, 10 |
| D-141 — the turns take in M+5 the energy of the spells they carry out, each turn reading what the turns before it left; Otulina stands still in M+1 to M+5 and the creature's blows count against Otulina with „Druga skóra” in M+5 | decision (change) | spec D2, D3 | Slices 5, 10 |
| D-144 — in combat the mage also uses „Iskra” (6 damage, +2 a rank of „Mocniejsza iskra”), „Podmuch” and „Zawierucha”, with no target | decision (change) | row 7; spec | Slices 1, 7, 10, 20 |
| D-140 — after „Zawierucha” the creature loses its next two turns and the encounter goes on; with „Rozbłysk” the character acts first in every turn, also when attacked; its *Rejected* on loop's Rozbłysk reconciled | decision (change) | row 8; *To do* 5, 8; spec note | Slice 10 |
| D-146 — „Podmuch” ends the encounter with no beaten creature, the attack unbeaten, a result of its own in the record | decision (change) | row 9; *To do* 5; spec | Slices 5, 10, 15 |
| D-142 — after a flight by „Podmuch” the next attack may come once more than half the map's cooldown has passed since the end of that encounter | decision (change) | row 10; spec | Slices 5, 10 |
| D-25 — „Wyczuj — {rzecz}” reveals the nearest unrevealed tile within 2 steps holding the thing, the character's tile included, with the discoveries of exploring; carried out where any unrevealed tile lies within the radius; one that found nothing takes the energy and gives no practice | decision (change) | row 11; spec | Slices 7, 9 |
| D-289 — the target of „Wyczuj” is only a thing that lies on maps | decision (change) | row 12; spec | Slices 7, 11 |
| D-145 — „Odnów — {rzecz}” works outside combat on the piece in the main hand whose kind the data mark for repair, today the club, and takes back 4 blows of its wear; not carried out with no such piece in the hand or one not worn | decision (change) | row 13; spec | Slices 7, 9 |
| D-451 — „Odnów — {rzecz}” renews the piece the main hand holds | decision (sentence) | *To do* 18; row 13; spec | Slice 9 |
| D-380 — „otulina trwa”, „wokół wszystko odkryte”, „nic do naprawy”, and „brak energii natury: {ma} z {trzeba}” for every spell | decision (change) | rows 14, 4; spec | Slices 7, 8 |
| D-121 and D-143 — „Otul” with the first chill, „Wyczuj” with the first finished exploration, „Odnów” with the first club crafted, „Iskra” and „Podmuch” with the first wolf attack, „Zawierucha” with its tree | decision (change) | row 15; spec | Slices 1, 4 |
| D-290 — a sixth group „Czary” after „Wytwarzanie” with „Otul”, „Wyczuj” and „Odnów”; „Iskra”, „Podmuch” and „Zawierucha” in „Żywność i walka” after „Odskocz”, before „Ucisk”; Płomyk stays in „Ogień” (the base already holds „Napraw” in „Wytwarzanie”) | decision (change) | row 16; *To do* 10; spec | Slices 1, 11, 12, 13 |
| D-316 — while Otulina lasts the scene shows its lasting effect around the mage; the combat spells stay in the scuffle with no flash | decision (change) | row 17; spec | Slices 16, 17, 21 |
| D-317 — Otulina's effect is no effect of an ordinary event and lasts while Otulina lasts | decision (change) | row 18; spec | Slices 16, 17, 21 |
| D-318 — at „Otul”, „Wyczuj — {rzecz}” and „Odnów — {rzecz}” the mage stays where it stands | decision (change) | row 19; spec | Slice 16 |
| D-199 and D-416 — „Druga skóra”, „Rozbłysk” and „Zawierucha” join the branches with no number; the counts in their rationales become fifteen trees and thirty branches (about 45 rows in the *Rejected*) | decision (change) | *To do* 8, 15; spec | Slice 18 |
| Row 20 — the five trees among the predispositions of the elemental mage | data, no entry: `src/browser/sim/data/archetypes.ts` with its test | row 20 | Slice 1 |
| icon-credits — its *Rests on* gains the six facts of the new icons' titles | invariant (change) | spec | Slices 2, 3 |
| game-icons-heat-haze-title · game-icons-spark-spirit-title · game-icons-wind-slap-title · game-icons-whirlwind-title · game-icons-radar-sweep-title · game-icons-glowing-hands-title | environment facts (new), each from a read of its page on game-icons.net | spec | Slices 1, 2, 3 |
| combat turn — whether its early ends gain the flight by „Podmuch” with „Rozbłysk” | glossary term, weighed by the foundation step through `the-way-record-glossary-term` (spec, notes for the foundation step) | spec | Slice 10 |

Unchanged, each read where a slice names it: D-18, D-22, D-23, D-26, D-27, D-59, D-60, D-63, D-120, D-128, D-147, D-175, D-193, D-195, D-206, D-213, D-271, D-291, D-310, D-340, D-363, D-386, D-401, D-415, D-427, D-428, D-438, D-448, D-449, D-388, D-398. The glossary gets no term „spell” (row 26 rejected). The rows 21–27 write no entry.

The agent of the foundation entries quotes anew, in the same commit as the entries, every line `decision:` of a test that quotes a sentence the entries rewrite (such as D-290's „five named groups” in `tests/sim/actions.test.mjs`, `tests/sim/pressure.test.mjs`, `tests/sim/gear-wear.test.mjs`, `tests/view/pressure-pick.test.mjs`, `tests/view/repair-pick.test.mjs` and `tests/view/rule-editor.test.mjs`), so that `python -B .the-way/elements/common/foundation_check.py` passes before slice 1; it changes no assertion of a test.

## What you write per entry
As `foundation_step.md` gives: each entry whole, its meaning the row's or the spec's and its wording yours; one sentence of its meaning in English and one in Polish, each entry marked `row <n>`, `projected` or `the cycle's` in your report. Numbers of the decisions stay as they are (no renumbering: nothing new is created with a number, save an environment fact id). Where a measurement of the maps later changes a number an entry states (D-58, D-144, D-379), the orchestrator will have the entry rewritten: write the numbers of the task now.
Commit the entries in as few commits as keep them reviewable (by kind is fine); before you return, `git status` clean, and run the foundation check (exit code and result in the report).

## What you return
The status (`done`, `done with concerns`, `questions`, `blocked`), your commits, a one-line check result naming what failed or did not run, and the report's path. The report holds: for each entry one sentence in English and one in Polish and its mark; the own-work check as `change/SKILL.md` gives it (the requirement you judge weakest and the check you made); every reach beyond this handoff; the working copies and their removal; **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`); **Searches not found or unclear:** (each, or `none`).
