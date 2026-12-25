# Fix of the findings of the review of the whole change

**Status:** done with concerns (Minor 5, 6, 9 and 12 are contested; no code or art changed for them).

## Commits (on 826de63a)

- f2837ba1 fix: refuse a worn layer named bend and list the standing layers once
- 88944d56 docs: name both parts.json files and speak of the strip in the tokens
- d70f07b5 test: share the attack set-up and drop the names of removed files
- 7903f9bf docs: say what the entries of the clothes leave unchecked and name the frames of standing

Files (added/removed): both copies of loop2-scene-art SKILL.md 2/1 each; foundations/decisions.md 23/28;
scripts/mage-materials.mjs 3/1; src/browser/tokens.css 6/6; src/browser/view/standing-strip.ts 2/3;
tests/sim/attack-fixture.mjs 71/0 (new); tests/sim/encounter-gear 9/54; tests/sim/encounter-turns 4/44;
tests/view/scene-fight-clothes 6/47; tests/mage-sprites 4/0; tests/view: scene-round 18/18,
scene-timeline 22/22, scene-timeline-effects 7/7, scene-timeline-fixture 4/4, scene-timeline-moments 5/5,
scene-host 3/3, scene-host-failures 1/1, scene-picture 2/2, scene-described-movement 1/1, worn-coverage 6/0,
worn-layers 2/0, scene-clothes 2/0, character-screen 3/1, headquarters-screen 1/0.

## Findings

- **Important 1 — fixed.** Step 2 names both parts.json files in full in both copies. `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 error, 0 warn (before: 2 warn).
- **Minor 1 — fixed.** `standingHrefs` uses `layersOfArchetype`. standing-figure tests pass.
- **Minor 2 — fixed.** D-445 "moving in its frames of standing", D-389 "each character in its frames of standing"; the quotation in character-screen.test.mjs follows. The meaning is unchanged.
- **Minor 3 — fixed.** Verification of D-322, D-389, D-445, D-446, D-539, D-540, D-550 no longer names as unchecked what the tests of the range hold, and the pairs of examples for those parts are gone. Lines `decision:` added where a test held a part without one. Still unchecked on purpose:
  - D-539 "the sheet of bending stays whole": no test of the range asserts a clothes pixel in the sheet of bending of a made-up figure (the committed-equality tests only compare with the script's own output).
  - D-540 "the starting clothes take no slot and give no warmth": no test found.
  - The motion parts of D-389 and D-445.
- **Minor 4 — fixed.** `wornOf` refuses `bend`. Test "refused with nothing written: a worn layer named as the sheet of bending" seen failing first (`node --test --test-name-pattern="sheet of bending|named as" tests/mage-sprites.test.mjs`, failing with ENOENT on bend.png instead of the refusal), then mage-sprites and craftsman-sprites 56 of 56 pass.
- **Minor 5 — contested, art unchanged.** What is left in dead frame 8 is two outline pixels (sheet cells x 472-473, row 51), one row above the row below them. They are pixels 15,31 and 15,32 of the upright torso of leather-tunic.png. At the same place the fibre kaftan and the starting tunic stand two rows high (rows 50-51), so the leather kaftan is not more prominent there than they are. Removing them would also edit the standing outline of the kaftan. Probe: `reports/fix-whole-probe.mjs` (run from a directory two levels under the worktree root, `node <path>/fix-whole-probe.mjs` from the root). The human can judge it in the game.
- **Minor 6 — contested, no change in the repository.** The task puts the shield on the far forearm at its depth ("na jej głębokości"), so a lying body covers it in the dead frames. I did not re-measure the 0-3 px or the 2.5 px and take them from the finding. The request should put both before the human to judge and must not say the human chose a hidden shield.
- **Minor 7 — fixed.** worn-coverage also asserts that each picture of an entry is the character's own; the message names the item and the character. No mutated data was run against it.
- **Minor 8 — fixed.** `tests/sim/attack-fixture.mjs` holds the set-up (`attackedRun`, `shieldedWithCap`) for the three files; 29 of 29 pass.
- **Minor 9 — contested: nothing to change now.** scene-memory.ts has 796 lines, under the limit of 800; the function-and-file-size test passes. A move ahead of the threshold needs a written estimate of an addition, and there is none.
- **Minor 10 — fixed.** The fixture's labels are `mage-idle`, `mage-parts` and so on, with no file suffix; the expectations follow. "death sheet" and "run sheet" of a character in test names and comments are reworded; the comment stands on `mageOf` again. Names of files that exist (mage-sprites' obsolete list, mage-body-parts.png) are unchanged, as is the synthetic `missing` label of drawings-motion.test.mjs.
- **Minor 11 — fixed in tokens.css** ("shift of the strip", the tile's two tokens too). `.camp-fire img`: nothing to change, its comment already speaks of the fire alone.
- **Minor 12 — nothing to change**, as the finding says.

## Tests that hold a sentence of a decision, added or altered (to be named in the request)

character-screen.test.mjs (D-445 quotation altered; D-540 and D-550 lines added), headquarters-screen.test.mjs (D-550), scene-clothes.test.mjs (D-322, D-550), worn-layers.test.mjs (D-539, D-540). The expectations renamed in scene-timeline*, scene-round, scene-host* are in tests that carry `decision:` lines of D-322 and others: only the labels changed (cause: the files the labels named are removed).

## Checks

- `node --test --test-concurrency=2 tests/view/scene-*.test.mjs tests/sim/encounter-*.test.mjs tests/view/worn-coverage.test.mjs tests/view/standing-figure.test.mjs`: 805 pass, 0 fail.
- The same runner on character-screen, headquarters-screen, scene-clothes, worn-layers, camp-picture, character-parts, send-card, standing-figure: 233 pass, 0 fail.
- `python -B -m unittest discover -s tests/quality` through the shared queue, on 7903f9bf: 123 tests, OK.
- eslint and prettier --check on the changed code files: exit 0 (tokens.css has no eslint configuration; a warning only).
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- Not run: `npm test` (forbidden locally), tests/balance, tests/browser, mutation testing (no change in the simulation's source).

## Own-work check

Requirement most at risk: a Verification field must not claim as held a part no test holds. Check: read each test behind a removed part (scene-clothes, scene-archetype, camp-picture, headquarters-screen, character-screen, character-parts, worn-layers, scene-fight-clothes, send-card, tutorial-picture). It led to keeping the sheet of bending and the slot and warmth parts as unchecked. The "picture stands still" part of D-446 is held by character-parts.test.mjs (no moving class on the card size; the header card uses the same component).

## Other places that state what changed

Searched: `idle\s+sheet`, `parts.json ... both directories`, `start-`, `bend`, the removed labels. Changed: listed above. Named only: README.md:46 says "in `parts.json` of both directories" (still true, and no check warns). "idle sheet" in src/browser/sim/data/scene.ts:169-171, scene-timeline.ts:285 and scene-picture.test.mjs:1961 speaks of creatures, which have sheets.

Merged repeat: the attack set-up of the three tests (Minor 8). The listing of layers (Minor 1).

## Defects left uncorrected

- scripts/mage-materials.mjs, `wornOf`: a worn name ending in `-parts` (for example `body-parts`) would still write over another layer's parts file. No item has such a name.

## Choices

- Minor 4: refuse `bend` alone, not every colliding form (rejected: also `-parts`, which grows past the finding; cost if wrong: the defect above).
- Minor 3: D-539's bending part left unchecked rather than adding an assertion (rejected: a new assertion in the sprite test; cost if wrong: the entry under-claims by one part).
- D-322 to D-550: the change of Verification counts as accepted at the merge (WAY-114).

## Reading

- Beyond the dispatch: the-way's decisions template, rules.md, way_of_working.md and the entry WAY-03 (the method of record-decision); guidelines coding.md and testing.md (read after the edits, checked against them; nothing to change).
- **Unread material:** spec.md and plan.md (not needed for the findings); of the decision template only the sections from the top to "Examples" except the part between "Verification" and "Changing a decision", of which I read by search; guidelines/styleguide-browser-view.md (only comments of one stylesheet of the part changed). No decision index was built for the selection of record-decision: the seven entries were named by the finding.
- **Searches not found or unclear:** none.

## Working copies

`.runs/fix-whole/` in the worktree (zoom pictures, probe scripts, the quality log): removed. The probe of Minor 5 is kept as reports/fix-whole-probe.mjs.
