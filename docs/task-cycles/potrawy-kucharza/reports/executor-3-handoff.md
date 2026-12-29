# Handoff — executor-3

Stage: a slice, or the retry of a slice. Slice 3 of the plan.
Agent directory for working copies: .runs/executor-3/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-3-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 3 — the two cooking actions and why they cannot start

- **Goal:** The game holds two new ordinary actions of the group „Żywność”: `cookDish` „Ugotuj — {potrawa}”, 15 minutes, and `cookPot` „Ugotuj garnek — {potrawa}”, 25 minutes. Neither is named `cook`, which is the identifier of the archetype and may stand outside the data in no code (content-identifiers). Both take a dish as their target, by the property `dish` that Slice 2 gave the two dishes, put what they make into the backpack, name the icon `camp-cooking-pot` with the title that Foundation entries, row 17 gives, and are revealed by the meeting of the cook. Their price in things is what `dish` says, three times that for the pot, and one count of portions, 1 and 3, stands in the data. A new file `src/browser/sim/cooking.ts` holds why a cooking cannot start: first the fire, „tu nie płonie ognisko”, unless a campfire burns on the character's tile, then the thing it lacks in the words of the other actions; a burning stick or torch is no campfire. `program.ts` only calls it, so that it stays under 800 lines. The words of the marks of a rule name the action „Gotowanie”. A character with no skill that grows by the action does not know how to carry it out, so for now nobody cooks; Slice 6 gives the cook the skill and Slice 14 what a finished cooking gives.
  Left failing: until Slice 4, which adds their tests, `tests/sim/data.test.mjs`, `tests/sim/item-sources.test.mjs`, `tests/sim/program-closed-lists.test.mjs`, `tests/sim/rule-pick-data.test.mjs` and `tests/sim/former-names.test.mjs`; until Slice 5 also `tests/view/scene-picture.test.mjs`; until Slice 8, which gives the cooking its movement, `tests/view/action-coverage.test.mjs` and `tests/view/doing-movements.test.mjs`; until Slice 22 `tests/view/drawings-list.test.mjs`. This slice changes no test, so that its reading stays within the limit; Slice 4 writes them. The icon of the action comes with Slice 5, which takes over the walk of the greyed „Ugotuj” with „robi to kucharz” in the pick, task item 1 (task.md lines 27-31).
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/program.ts` · `src/browser/sim/cooking.ts` · `src/browser/view/rule-fault-words.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `src/browser/sim/types.ts:84-176` Action · `.runs/task-cycles/potrawy-kucharza/task.md:27-31` To do, item 1 · `.runs/task-cycles/potrawy-kucharza/task.md:52-52` To do, item 7, „Duży garnek” · `foundations/decisions.md:9861-9886` D-380 · `foundations/invariants.md:236-245` content-identifiers · Foundation entries, rows 2, 5, 11 and 17
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck`; `npm run build`; `node --test --test-concurrency=2 tests/sim/content-identifiers.test.mjs tests/sim/rules.test.mjs tests/sim/actions.test.mjs tests/sim/action-targets.test.mjs tests/view/rule-fault-words.test.mjs`
- **Depends on:** Slices 1 and 2 · Foundation entries, rows 2, 5, 11 and 17

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Ogień musi się palić na początku każdego gotowania; wyjątkiem jest jedna próba na żarze na rozpalenie, do godziny po zgaśnięciu. — D-1024
- Settlements to record, row 5 — Spotkanie kucharza odsłania gotowanie i obie pierwsze potrawy. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — The fire of a cooking: it has to burn at the start of each cooking, with one try on embers for each lighting — D-1024
- Foundation entries, row 5 — D-121 and D-1017: the meeting of the cook reveals the cooking, both dishes and the condition — D-121 — D-1017
- Foundation entries, row 11 — D-289 and D-290: the two actions, the condition, their groups and places — D-289 — D-289, D-290
- Foundation entries, row 17 — The titles of the icons `camp-cooking-pot`, `cauldron` and `teapot-leaves` on their pages — game-icons-camp-cooking-pot-title, game-icons-cauldron-title, game-icons-teapot-leaves-title

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-380 — `foundations/decisions.md:9954-9979`
- content-identifiers — `foundations/invariants.md:236-245`
- D-1024 — `foundations/decisions.md:7697-7712`
- D-1017 — `foundations/decisions.md:9584-9599`
- D-289 — `foundations/decisions.md:11768-11818`
- D-290 — `foundations/decisions.md:11820-11850`
- game-icons-camp-cooking-pot-title — `foundations/environment_facts.md:1512-1516`
- game-icons-cauldron-title — `foundations/environment_facts.md:1518-1522`
- game-icons-teapot-leaves-title — `foundations/environment_facts.md:1524-1528`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.

## From the foundation step (binding)

„Ugotuj” and „Ugotuj garnek”, in this order, stand right after „Zjedz” (D-290).
