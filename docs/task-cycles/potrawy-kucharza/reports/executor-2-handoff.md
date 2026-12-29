# Handoff — executor-2

Stage: a slice, or the retry of a slice. Slice 2 of the plan.
Agent directory for working copies: .runs/executor-2/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-2-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 2 — the two dishes as things of the game

- **Goal:** The data hold two new things, `berrySoup` „Zupa jagodowa” and `mossBrew` „Gorący wywar z mchu”, in a file of their own, `src/browser/sim/data/item-rows-dishes.ts`, taken in by `items.ts` as the clothes are, since `items.ts` holds 681 lines. Each is of the group „Jedzenie” (`food`), is counted and takes one place, holds no numbers of its own, and gives as food the soup 50 satiety in 5 minutes and the brew 10 satiety in 5 minutes. A new property of a thing's row, `dish`, says what it is cooked of (3 berries; 3 moss), what it slows (the fall of satiety by 50 % for 180 game minutes; the cooling of the body by 25 % for 240 game minutes) and the short word of its note, „zupa” or „wywar”. `dish` stands beside `recipe` and is not one, so „Wytwórz” does not offer a dish and no code that reads recipes meets it. `dish` also becomes a property that can give an action its targets. A dish is revealed by the meeting of the cook. „Zjedz” takes a dish as any food. Both dishes name their icon files `cauldron` (soup) and `teapot-leaves` (brew), with the titles that the facts of Foundation entries, row 17 give; the files come with Slice 5. The base has a list of things written out by hand in several tests; they gain the two dishes.
  Left failing: until Slice 5 the tests that ask for the icons' files and credits, `tests/view/icons.test.mjs`, `tests/view/icon-credits.test.mjs`, `tests/view/login-card.test.mjs`, `tests/view/login-card-focus.test.mjs`, `tests/view/accounts-screen.test.mjs`, `tests/view/headquarters-screen.test.mjs`, `tests/view/own-save-page.test.mjs`, `tests/view/owner-panel.test.mjs`, `tests/view/previous-save.test.mjs`, `tests/view/refused-load-mark.test.mjs` and `tests/view/reset-unknown.test.mjs`; until Slice 12, which writes the documents of the new save version, `tests/sim/saved-game.test.mjs`, `tests/sim/saved-game-camp.test.mjs`, `tests/sim/saved-game-meal.test.mjs`, `tests/sim/saved-game-extracted-here.test.mjs`, `tests/sim/saved-game-made-here.test.mjs`, `tests/sim/enchanted-piece.test.mjs` and `tests/sim/furnace-walk.test.mjs`; until Slice 20 `tests/view/program-editor.test.mjs`, `tests/view/action-suggestion.test.mjs`. Until Slice 5 a dish has no picture, so no screen shows it whole: Slice 5 takes over the walk of the dishes in the list of things and in the pick of „Zjedz”, task item 2 (task.md lines 32-36).
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/data/item-rows-dishes.ts` · `tests/sim/data.test.mjs` · `tests/sim/content-identifiers.test.mjs` · `tests/sim/former-names.test.mjs` · `tests/sim/dishes-data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/potrawy-kucharza/task.md:32-36` To do, item 2 · `.runs/task-cycles/potrawy-kucharza/task.md:54-54` To do, item 8 · `.runs/task-cycles/potrawy-kucharza/task.md:58-58` To do, item 12 · `src/browser/sim/data/item-rows-clothing.ts` · `foundations/decisions.md:7443-7460` D-68 · `foundations/decisions.md:12128-12150` D-1018 · `foundations/invariants.md:236-245` content-identifiers · `foundations/invariants.md:1438-1446` former-identifiers · Foundation entries, rows 1, 3, 5 and 17
- **Model:** cheaper
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/dishes-data.test.mjs` (both things whole; „Wytwórz” takes no dish; „Zjedz” takes both). `npm run build`; `node --test --test-concurrency=2 tests/sim/dishes-data.test.mjs tests/sim/data.test.mjs tests/sim/content-identifiers.test.mjs tests/sim/former-names.test.mjs tests/sim/catalog-food-fire.test.mjs tests/sim/eating-time.test.mjs tests/balance/craftwork.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Foundation entries, rows 1, 3, 5 and 17

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Działa tylko ostatnio zjedzona potrawa. — D-1023
- Settlements to record, row 3 — Potrawy liczy się w sztukach i nie mają własnych liczb, więc gałęzie kucharza zmieniają gotowanie, a nie potrawę. — D-1025
- Settlements to record, row 5 — Spotkanie kucharza odsłania gotowanie i obie pierwsze potrawy. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — „How does one dish differ from another?”: the two dishes, their numbers and the rule that only the dish eaten last works — D-1023
- Foundation entries, row 3 — Dishes are counted and hold no numbers of their own — D-1025
- Foundation entries, row 5 — D-121 and D-1017: the meeting of the cook reveals the cooking, both dishes and the condition — D-121 — D-1017
- Foundation entries, row 17 — The titles of the icons `camp-cooking-pot`, `cauldron` and `teapot-leaves` on their pages — game-icons-camp-cooking-pot-title, game-icons-cauldron-title, game-icons-teapot-leaves-title

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-68 — `foundations/decisions.md:7453-7470`
- D-1018 — `foundations/decisions.md:12241-12263`
- content-identifiers — `foundations/invariants.md:236-245`
- former-identifiers — `foundations/invariants.md:1438-1446`
- D-1023 — `foundations/decisions.md:7676-7695`
- D-1025 — `foundations/decisions.md:7714-7727`
- D-1017 — `foundations/decisions.md:9584-9599`
- game-icons-camp-cooking-pot-title — `foundations/environment_facts.md:1512-1516`
- game-icons-cauldron-title — `foundations/environment_facts.md:1518-1522`
- game-icons-teapot-leaves-title — `foundations/environment_facts.md:1524-1528`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.
