# Fix of the review of the whole change (stage `fix-whole`)

**Status:** done with concerns (Minor 7 fixed in its comments only, Minor 14 contested; part of Minor 11 contested).

**Commit:** `85b407596` on `task/kucharz`, on top of `8e2ba6ed4`. 31 files; per file (added/removed): `git show --numstat 85b407596`. Not pushed.

## Findings

**I1. Prettier — fixed.** `tests/view/lantern-words.test.mjs`, `lantern-pick.test.mjs`, `archetype-note.test.mjs` rewritten by Prettier with `--no-config --no-editorconfig`. Each `decision:` comment still stands whole on its line. `test_quality_invariants` exit 0; the foundation check exit 0.

**Minor 1 — fixed.** `tests/sim/camp-lantern.test.mjs`, "the end of other work of the camp takes nothing from a lantern in the chest" (a finished „Zasil” and a finished „Wytwórz — torch”). Seen failing with the condition of `camp-landing` made always true.

**Minor 2 — fixed.** `tests/sim/lantern.test.mjs`, "the making of a lantern lasts 10 game minutes". Seen failing with 11 in the built data.

**Minor 3 — fixed.** `tests/mage-sprites.test.mjs` runs the three layer tests for the cook (18 frames; standing columns 16-47). Seen failing: the cook given the craftsman's layers (ready frames and part cells), and a depth taken off the legs (the placement test). The sentences that said a pixel outside its place is not caught for the cook are updated in `README.md` step 7 and in the header of `scripts/craftsman-sprites.mjs`.

**Minor 4 — fixed.** Both copies of the scene-art skill, identical.

**Minor 5 — fixed** at every place the finding names: `revelations.ts` (`kindled` names the lantern), `skills.ts`, `skills.test.mjs` (comment and test name), `scene-clothes.test.mjs`, `scene-figure.test.mjs`, `mage-sprites.test.mjs`, `styleguide-browser-view.md:456`, `testing.md:489` (two places in the line). Left in that line: „obu archetypów” of `progression-archetype.test.mjs`, since the instrument measures two archetypes.

**Minor 6 — fixed.** The finding's `src/browser/view/scene.ts` does not exist; `SCENE_FIGHT` stands in `src/browser/sim/data/scene.ts`. Corrected there, in `scene-archetype.ts`, and in two further places stating the same envelope claim: the doc of `ScenePropSpot` and the comment of `FIGURE` in `tests/view/scene-props.test.mjs`.

**Minor 7 — comments made true, positions not changed.** Moving `beside()` or `across.mageAt` would change what a picture shows, which the handoff rules out, and -14 is set by the two-thirds rule of the prop. The comments of `beside()` (cook cut by up to 4 columns) and of `SCENE_PROPS` (whole in starting clothes standing, gathering and running; a carried thing or a fall may pass the edge) now say so. My measure of the layer pictures at -14 (`fix-probe-cuts.mjs`, held weapons not included) differs from the reviewer's: dying, cook 3 (4 mirrored), craftsman 2, mage 1 (6 mirrored); running, cook 1-2, the others 0. The comments therefore give no numbers for the fibre.

**Minor 8 — fixed.** `maps.ts`, `landing.ts`, `types.ts`, and two places in `actions.ts` that said the same (the doc of `needsInBackpack`, the comment of `lanternCampfire`).

**Minor 9 — fixed.** Reflowed in `actions.ts`, `landing.ts`, `program.ts`, the doc of `SCENE_MAGES`, `cook-sprites.test.mjs`. That test file now has three `decision:` lines of D-539.

**Minor 10 — fixed.** The event `lanternWentOut` carries `item`; `burned` returns the items (`wentOut: ItemId[]`); the chronicle takes the name and the verb's gender from that item (no empty name); the camp wears the first piece of `ACTIONS.lanternCampfire.needsInBackpack`, the item its check asks for. The words the game shows are unchanged. Changed expectations, cause: the event now names its item (`lantern-burning.test.mjs`, two events and the empty `wentOut`; `lantern-words.test.mjs`, the event given). Seen failing: the event naming `flint`; the feminine form broken. No test holds the camp's choice by kind apart from the choice by lamp mark, since the data hold one lamp.

**Minor 11 — CSS fixed, script contested.** `.team-add-archetype, .team-add-note` share their three declarations; computed styles are the same (read, no browser look). The frame of `scripts/cook-sprites.mjs` is left: `guidelines/coding-node-script.md`, "Kod, który pliki rodzaju powtarzają celowo", lists the direct-run guard, `UsageError`, `readArguments` and the closing block as repeated on purpose in every command without arguments. The rest of the file is its own header, usage line and a one-line `makeSprites`.

**Minor 14 — contested, unchanged.** In the slanted cell of `held-lantern.png` (`fix-probe-lantern.mjs`) the handle's loop takes rows 0-4 and the grip (2,4) is already on its lowest row; the lowest pixel of the lantern is row 11. A grip higher on the handle would hang the lantern lower, and no filled handle pixel lies under row 4 as I read the drawing, so only repainting would lift it.

Minor 12 and 13: left to the return step.

## Checks

| Command | Result |
|---|---|
| Prettier `--check` on every `.ts`, `.tsx`, `.mjs` of `git diff --name-only 7c87b2e14...HEAD` and of the fix | 0 |
| ESLint on the same files | 0 |
| `npm run build`, `npm run typecheck` | 0, 0 |
| `node --test --test-concurrency=2` on 22 files (sim: camp-lantern, lantern, lantern-burning, lantern-fire, skills, camp-landing, camp-pick; view: lantern-words, lantern-pick, lantern-scene, archetype-note, archetype-choice, headquarters-screen, chronicle-entries, scene-clothes, scene-figure, scene-archetype, scene-props; mage-, cook-, craftsman-sprites, ready-hands), through the queue | **1**: 364 pass, 2 fail, both new tests of mine |
| `lantern.test.mjs` and `camp-lantern.test.mjs` after mending those two tests | 0; 17 pass |
| `scene-props`, `lantern-burning`, `camp-lantern` after the last edit | 0; 30 pass |
| `test_quality_invariants` whole, last run on the committed content | 0 |
| `test_function_and_file_size`, `test_guideline_tables`, `test_styleguide_length` | 0 |
| `test_node_script_rules`, `test_browser_view_token_values` | 0 |
| `foundation_check.py`, `check_instructions.py` | 0, 0 |
| Breaks of the built game (`fix-probe-breaks.py`, six runs over two passes, the built file restored after each) | each test exit 1 |

The two failures of the first run: the camp test's „Wytwórz” lacked fibre in the chest (`{ kind: 'missing', item: 'fiber' }`), and the 10-minute test read `run.current` as null because it stepped a run that had no activity to end. Both were faults of the tests, not of the product.

Not run: `npm test` whole (CI on the pull request is the gate, and nothing else has run it); the rest of `tests/sim` and `tests/view`; StrykerJS; a browser. No command ran longer than 15 minutes.

**Own-work check:** the requirement most at risk was that what the game does and shows stays the same after Minor 10. The words „Latarenka zgasła” are held by `lantern-words.test.mjs`, the burning by `lantern-burning.test.mjs` and `camp-lantern.test.mjs`; all pass. No file under `assets/` changed.

**Walk:** none; a fix reports no walk.

**Other places that state what changed:** searched for `wentOut`, `lanternWentOut`, `burnedFirstLantern` (code, tests, balance: all changed places are in the commit; balance has none); for the two-character wordings (`both|two archetypes|characters`, „obu postaci”, „obu archetypów”, "cook once") with line breaks allowed; for "asked for as it starts", "only asked for", "each character standing", "keep clear of the frame". Changed as listed above. Left: "either archetype" in the balance skill and `balance/progression.mjs`, which speak of the two measured archetypes.

**Defects left uncorrected:** none met beside the findings.

**Choices:** the item in the event and a gender table in `chronicle-entries.ts`, over a test that only asserts the data hold one lamp (cost if wrong: one field and one table to take out).

**Reaches beyond the dispatch:** `.the-way/task-cycle/change/ui_check.md` (first lines, in passing); `guidelines/coding-node-script.md` (Minor 11); D-539 and D-542 in `foundations/decisions.md` (Minor 8 and 9); the user's rules for scripts and git, which the session requires.

**Working copies:** `.runs/fix-whole/` (scripts and logs); removed. The three probes are kept beside this report: `fix-probe-cuts.mjs`, `fix-probe-lantern.mjs` (run with `node <path>`), `fix-probe-breaks.py` (`python -B <path>` after `npm run build`, through the queue).

**Unread material:** none of the handoff's files; `guidelines/testing.md`, `plan.md`, `task.md`, `review-whole-report.md` and the findings whole. `guidelines/styleguide-browser-view.md` read only around line 456; no other guideline of the browser view or the simulation module was read, the edits there being comments and the lantern's event.

**Searches not found or unclear:** `src/browser/view/scene.ts` (Minor 6) does not exist; the reviewer's cut widths of Minor 7 I could not reproduce.
