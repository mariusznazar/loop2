# Planner report — wiedza

- Status: done with concerns
- Plan: `.runs/task-cycles/wiedza/plan.md`
- Size report: `.runs/task-cycles/wiedza/plan-size.md` — 23 slices, every one `fits` or `fits by ranges of <file>` (exit 0); the largest reads about 146 806 tokens (Slice 22)
- Commits: none
- Check: `slice_size.py` passes for all 23 slices; no test, gate or foundation check was run (none is the planner's); the size rule's report (`tests/quality/eslint-size-rules.mjs`) was run read-only on the base: 0 functions and files over a threshold

## What the plan does

- Foundation entries: 16 rows — D-416, D-04, D-499, D-276 whole in their projected wording; D-184, D-327, D-331 with `narrows D-499`; the four projected new decisions (what is new on Wiedza, the memories of the view, the accent of the phone bar); Settlements to record, rows 1, 2, 5 as one new decision of the screen Wiedza, rows 4, 5 as a new decision of the tile of a thing, row 6 as an invariant with its check (`tests/sim/understanding-order.test.mjs`, Slice 3; foundation step under `--skip-test-citations`), rows 3, 8, 9 as code with no entry; row 7 rejected. A note under the table gives the re-pointing of `decision:` lines and the quotations of dropped D-416 sentences that the check of the foundation reports until Slices 18 and 21.
- Slices, in order: simulation and save (1–4: counts + version 24 + testing guidelines [trust boundary]; the other save tests read 24 [trust boundary]; the invariant test; 14 (a) [marked trust boundary, as the handoff asked]); shared controls and look (5 move of kitchen-sink samples for D-425; 6 the tile kind; 7 the tab dot; 8 tokens; 9 look + look test; 10 kitchen-sink samples, item 13); card parts (11 shared `ThingDetails`; 14 card facts; 15 the card); screen parts (12 trees moved out; 13 lines of tabs/new things; 16 the entering; 17 the new view, not yet drawn); three wirings, each walked (18 frame + grids; 19 card + sheet; 20 trees); 21 cleanup; 22 14 (b); 23 styleguide + coding-browser-module.
- *Model*: `same` for Slices 1, 3, 19, 22, 23 (reasons in the plan), `cheaper` elsewhere.
- Walks (WAY-406): Slices 4, 18, 19, 20, 22 walk; Slices 6, 7, 9, 15, 16, 17 name the slice that takes their walk over and the passages it covers.
- Order and the styleguide's example („Plan of a user-interface change”): followed — values (tokens), shared controls with the kitchen-sink page, then the screen and its states; the simulation comes first because the screen reads its counts, and the guidelines last (*Choices*).

## Why so many slices

The four guideline files of `browser-view` measure 126 997 tokens at the base (`styleguide-browser-view.md` 65 715, `testing.md` 41 694, `coding.md` 7 368, `coding-browser-module.md` 12 220 — more than the 124 410 the task measured at d2bed2fb, since tasks 5 and 6 merged). With `slice_size.py`'s limit of 150 000, every slice that changes a view file has about 23 000 tokens for everything else: its files, its passages and, where it walks, about 8 400 tokens of `loop2-play`. So the screen is built in components first and wired in three steps; one wiring with one walk would read about 155 000.

Two consequences the orchestrator should keep in view:
- Any growth of `testing.md` before the view slices would put every view slice over Q6's 127 000. Slice 1 therefore writes the version chain of the trust-boundary entry of `saved-game.ts` as one sentence (a *Choice*), and Slices 1, 2 and 23 check the four-file sum. This shortens a rule of `testing.md`, not of the styleguide as Q6 words it; the rejected ways are in *Choices*.
- `slice_size.py` measures files as they stand at the base: files that earlier slices create count 0 in later slices (e.g. `knowledge-kind-tab.tsx` in Slice 19, `knowledge-trees.tsx` in Slice 20, `knowledge-view.test.mjs` in Slice 18). Their real reading is a few thousand tokens more; Slices 18, 19, 20 and 22 stand at about 144 000–147 000 by the script.

## Concerns

1. Point 14 (a) and D-519. The fix (Slice 4: `restoreHints` takes `pausedForTutorial` off the map run) makes the first paragraph of D-519 and its sentence on reloads true for a map run started before the hints were brought back. But the second paragraph says the mark lasts „until „Wznów” or a game minute passed takes it out of that pause”, which now reads narrower than the code (the code already takes it off at „Restart” too, which D-519's *Verification* names). I judged this a how-to choice, not a new entry: no projected entry or settlement covers it, and none seems needed. Proposed answer: no entry; the review of the whole change or the return step may add „or the hints brought back” to D-519 if the orchestrator wants the sentence exact. If the orchestrator judges it an entry beyond the task, it is an open design choice for a spec, and only Slice 4 waits on it.
2. Task item 12 lists among new tests „linia `accent` na górze paska telefonu na stronie mapy przez prawdziwy arkusz stylów”. `tests/view/send-card.test.mjs` already holds it through the real stylesheet (case „the bar of the phone stands on panel with a line in accent at its top …”), and the dot in `accent` of a chosen tile's round mark, which D-499's *Verification* leaves as TODO, is held by `tests/view/shared-controls.test.mjs` („a pick cell in the look of a tile that is chosen is framed in selected, and its dot is in accent”). The plan names them through the foundation step and writes no duplicate (*Choices*). If the orchestrator reads item 12 literally, one small slice adding two cases is needed.
3. The card of Wiedza in the look of the chest's details (a 40 px square, the name at heading size), not the mockup's 44 px and 20 px, because it shares `ThingDetails` with the chest (answer to the second carried question; *Choices*). This departs from the mockup in sizes only; the task's item 5 asks for „jak w szczegółach przedmiotu skrzynki”.
4. The foundation step has more to do than writing entries: re-pointing `decision:` lines of D-416 and D-499 and adding the F4 lines in `tests/view/judging-cache-page.test.mjs` and `tests/view/descriptions-setting.test.mjs`, as in the samouczek cycle. The plan puts this in the note under the table.

## Guidelines found missing or uncertain

- No guideline is missing; metadata and the kind index of `coding.md` read without errors.
- Uncertain: `guidelines/coding-simulation-module.md`, *Files of this kind*, lists every simulation module; the new `src/browser/sim/knowledge-seen.ts` gets no row in this plan. `coding-browser-module.md` says a file added after the last audit has no row and is no exemplar; the simulation file says nothing on it. Proposed: leave as is, as for the view.
- Uncertain: Q6 limits the guideline text „na plikach, które kawałek czyta”, while `product-guidelines/reading.md` would spare `coding-browser-module.md` for a slice that changes only CSS, and `testing.md` for one that writes no test. The plan names all four for every view slice (the safe reading); the limit holds either way.

## Choices taken (all in the plan's *Choices*)

The testing guidelines' version chain written as one sentence; the field `knowledgeSeen` and module `knowledge-seen.ts`; the strict load (0 to length, above refused as `shape`); 14 (a) in `restoreHints`; the kitchen-sink move (D-425: `control-samples.tsx` at 784 of 800 lines of code; the new samples about 35 lines); the kind `thing-tile` and the class `plaque-new`; the tab field `fresh` and the class `tab-dot`; the tokens with mockup lines; the shared `ThingDetails`; the facts module; the files of the new view and their tests; the entering through `store.act`; focus after the sheet and a change of tab; the tile picked across a change of layout; existing tests named; the three wirings; the order. `game.ts` stands at 785 lines of code; Slice 1 adds about four (no move planned).

## Reaches beyond the dispatch

- `foundations/decisions.md` D-425 (lines 865–883) and the size report of `tests/quality/eslint-size-rules.mjs` plus an ESLint count of lines of code (`max-lines` with the rule's options), to apply the size bullet of the method (WAY-365): `control-samples.tsx` 784, `game.ts` 785, `types.ts` 347, `react-button.tsx` 305, `understanding.ts` 555, `react-tutorial-step.tsx` 418.
- `foundations/decisions.md` D-482 (14584–14604), D-518 and D-519 (14605–14636), because task item 14 (a) rests on D-519.
- `src/browser/AGENTS.md`, which `AGENTS.md` makes required for work in `src/browser/`, named in every view slice's *Read*.
- The mockup `makiety_interfejsu/wiedza.html` in the projects folder of the locations file (sha256 34e5a4213588, as the task gives), to put the values and lines of new tokens into *Choices*, since a slice's *Read* cannot name a file outside the repository.
- The plan of the samouczek cycle (`git show 1ea26751:docs/task-cycles/samouczek/plan.md` and its `plan-size.md`), for the product's conventions of slice sizes under the same limit.
- `.claude/skills/loop2-play/SKILL.md`, section headings and sizes only, to name the walk passages.
- Code read to cut slices: `knowledge-screen.tsx`, `knowledge-entry.ts`, `knowledge-lines.ts`, `item-details.tsx`, `item-details.css`, `over-screen.tsx`, `state-store.ts`, `hints.ts`, `tutorial.ts`, parts of `types.ts`, `game.ts`, `understanding.ts`, `saved-game.ts`, `tutorial-tracker.ts`, `react-tutorial-step.tsx`, `program-editor.ts`, `control-samples.tsx`, `sample-parts.tsx`, `tests/view/knowledge-screen.test.mjs` (outline), `tests/view/knowledge-facts.test.mjs` (lines 1–50), `tests/view/send-card.test.mjs` (lines 2885–2925), and the outline of `tests/view/shared-controls.test.mjs` and `tests/sim/saved-game.test.mjs`.

## Working copies

`.runs/planner/` (directly under the worktree's `.runs/`) held: the samouczek plan and its size report extracted from git, a range script, a line-count script for ESLint, measurement outputs and a token list. All removed before returning; the directory is gone.

## Unread material

- `foundations/decisions.md`: D-04, D-39, D-40, D-42, D-184, D-209, D-195, D-327, D-331, D-396, D-441, D-487 — not opened; I read their projected or quoted wording in the task's *Decisions in play* (and D-195 and D-441 only as quoted there). D-416, D-499, D-500, D-508, D-44, D-276, D-206, D-207, D-386, D-403, D-293, D-363, D-503, D-407, D-482, D-519 read whole.
- The projected entries in `definicja_projektu_4_loop2.md` itself: not read; I read the projected wording the task copies under *Decisions in play* (the task says the cycle reads each in the definition — the foundation step's work).
- Invariants: `save-version`, `simulation-inputs`, `loop-run-knowledge` read whole.
- The parts of `foundations/part_map.md`: read whole.
- Guidelines `coding.md`, `coding-browser-module.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `testing.md`, `styleguide-browser-view.md`: read whole.
- The frozen task: read whole.
- the-way's glossary and the product glossary: not read (no term of the plan is new beyond the task's).

## Searches not found or unclear

- No exported helper of open maps in the simulation; found `sendMaps` in `src/browser/view/map-lines.ts`, which the card facts slice uses.
- Whether the Wiedza mockup counts as one of the mockups of the review of 2026-12-11 (the Source form the token slice uses): the task's *Context* names the agreements file of the mockups but I did not open it. Proposed: the token slice's executor checks `ustalenia_makiet_interfejsu_loop2.md`, lines 104–110 (task, *Context*), if a reviewer asks.
- Whether a test of the kitchen-sink page's contents exists (`tests/view/kitchen-sink.test.mjs`, named by the samouczek plan): not found at this base; the kitchen-sink slices check the page in a browser and by `test_application_build_kitchen_sink.py`.

## Open questions with proposed answers

1. D-519's sentence on how long the mark lasts (Concern 1). Proposed: no entry in this cycle; Slice 4 stands as planned.
2. Item 12's „new test” of the phone bar line (Concern 2). Proposed: the existing case is named and no duplicate is written.
