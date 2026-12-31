# Author merge report — `zasady-z-kafelka`

**Status:** done. No file changed, no commit made. Checked: the merge commit `092ce3bf2` of `origin/main` (`abdc759a4`).

## What both sides touched

- Two files: `src/browser/sim/waited-things.ts` (code) and `guidelines/coding-simulation-module.md` (one row of a table from each side).
- The merged-in changes hold no use of a name or a parameter this task changed (`suppressedOn`, `skillsOn`, `mapCooling`, `suppressedActionOn`, `backpackCap`, `backpackRoom`, `powerOf`, `lootBeaten`, `extractionRefusal`, `programOf`, `gearBadges`, `backpackBadges`, `suppressedPair`), and the type check passes.

## Checks

| Command | Exit code |
|---|---|
| `node scripts/build.mjs --check` | 0 |
| `node scripts/build.mjs` | 0 |
| `heavy.py -- node --test --test-concurrency=2 <88 files>` in the shared worktree | 1: 48 files of `tests/view` failed to load |
| the same command in a checkout of my own | **0: 1,082 tests, 1,082 pass** |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `python -B -m unittest tests.quality.test_guideline_tables` | OK, 2 tests |
| `npx eslint` on the code files either side changed | 0 |
| `npx prettier --check` on the same files | all match |

**The failing run was no fault of the code.** Its errors were `ERR_MODULE_NOT_FOUND` for files of `dist/`. The build deletes and writes `dist/` anew, and `dist/browser/sim/game.js` was written at 20:41:44, during my run and not by me. Right after it another Prettier check on the merged files was running in this worktree. That it was the review of the merge is my guess, from its handoff in the record directory. I ran the same files again in a checkout of `092ce3bf2` with its own dependencies and build, where all pass.

For the cycle: two agents that build and test in one worktree at once break each other's runs. My rebuild may have disturbed a run of the other agent in the same way, so a module it did not find in `dist/` is worth running again.

Not run: the full `npm test` and the rest of `tests/quality` (CI does). The comparison of runs was not repeated: it is between the base and this change, and the merge brings changes of `main` of its own.

**Files tested:** every test file that imports a module of the two sides that meet (the place, the waited things, the landing, the dressing, the trip and loot, the camp, the chronicle and clock, the badges), with the suppression tests:

tests/sim/action-products.test.mjs tests/sim/archetype-condition.test.mjs tests/sim/branch-condition.test.mjs tests/sim/camp-cooking-pick.test.mjs tests/sim/camp-cooking.test.mjs tests/sim/camp-dressing.test.mjs tests/sim/camp-energy.test.mjs tests/sim/camp-landing.test.mjs tests/sim/camp-lantern.test.mjs tests/sim/camp-pick.test.mjs tests/sim/carcass-discovery.test.mjs tests/sim/carried-decisions.test.mjs tests/sim/craftsman-first-maps.test.mjs tests/sim/data.test.mjs tests/sim/dish-condition.test.mjs tests/sim/dishes-data.test.mjs tests/sim/dressing.test.mjs tests/sim/forge.test.mjs tests/sim/furnace-maps-two.test.mjs tests/sim/gone-parts.test.mjs tests/sim/great-renewal.test.mjs tests/sim/judging.test.mjs tests/sim/kept-out-items.test.mjs tests/sim/made-here.test.mjs tests/sim/mushrooms-with-berries.test.mjs tests/sim/over-limit.test.mjs tests/sim/places.test.mjs tests/sim/program-functions.test.mjs tests/sim/reforge.test.mjs tests/sim/rule-faults-reference.test.mjs tests/sim/strong-back.test.mjs tests/sim/suppression-effects.test.mjs tests/sim/suppression-reasons.test.mjs tests/sim/suppression.test.mjs tests/sim/surroundings.test.mjs tests/sim/throw.test.mjs tests/sim/trip.test.mjs tests/sim/waited-things.test.mjs tests/sim/whole-take.test.mjs tests/view/archetype-band.test.mjs tests/view/archetype-death.test.mjs tests/view/camp-lines.test.mjs tests/view/camp-saving.test.mjs tests/view/catching-up.test.mjs tests/view/chronicle-dish.test.mjs tests/view/chronicle-entries.test.mjs tests/view/chronicle-fed.test.mjs tests/view/chronicle-loot.test.mjs tests/view/clock.test.mjs tests/view/condition-edits.test.mjs tests/view/extraction-chronicle.test.mjs tests/view/extraction-tree.test.mjs tests/view/fight-clock.test.mjs tests/view/filled-rules-reading.test.mjs tests/view/function-make.test.mjs tests/view/function-words.test.mjs tests/view/furnace-status.test.mjs tests/view/gear-words.test.mjs tests/view/item-badges.test.mjs tests/view/knowledge-entering.test.mjs tests/view/lantern-words.test.mjs tests/view/mushrooms-dish.test.mjs tests/view/scene-archetype.test.mjs tests/view/scene-host-fight.test.mjs tests/view/scene-memory-fight.test.mjs tests/view/scene-memory.test.mjs tests/view/standing-still.test.mjs tests/view/state-store.test.mjs tests/view/tutorial-archetype-window.test.mjs tests/view/tutorial-band-chill.test.mjs tests/view/tutorial-bracket.test.mjs tests/view/tutorial-campfire-editing.test.mjs tests/view/tutorial-character.test.mjs tests/view/tutorial-copy-amber.test.mjs tests/view/tutorial-first-run-steps.test.mjs tests/view/tutorial-first-run.test.mjs tests/view/tutorial-headquarters.test.mjs tests/view/tutorial-layer.test.mjs tests/view/tutorial-map-page.test.mjs tests/view/tutorial-maps-catalogue.test.mjs tests/view/tutorial-paths.test.mjs tests/view/tutorial-program-advice.test.mjs tests/view/tutorial-shared-condition.test.mjs tests/view/tutorial-skills-window.test.mjs tests/view/tutorial-tracker.test.mjs tests/view/uncaught-failure.test.mjs tests/view/waiting-card.test.mjs tests/view/waiting-character.test.mjs 

**Working copies:** `.runs\author\merged`, a detached checkout of `092ce3bf2` with `npm ci`; removed with `git worktree remove --force`, then `git worktree prune`.

**Reaches beyond the dispatch:** the list of the running processes of this machine and the file names of the record directory, to find what rewrote `dist/`.

**Other places that state what changed:** none

**Unread material:** none

**Searches not found or unclear:** none
