# Findings of the review of the whole change, 8f9d9abf..826de63a, in the reviewer's words

## Important

1. **The new step for a worn thing names a path that does not exist, and the check of the instruction files now warns.** Slice 21, commit `4090ab05`.
   - Place: `.agents/skills/loop2-scene-art/SKILL.md:218` and `.claude/skills/loop2-scene-art/SKILL.md:218`, step 2 of "A new worn thing": "Add `<name>` to `gear.worn` in `parts.json` of both directories."
   - Evidence: `python -B .the-way/instruction-files/check_instructions.py` on the head ends with exit code 0 and "0 error, 2 warn, 139 info": `dead-path ...SKILL.md:218 \`parts.json\` does not exist`, once for each copy.
   - Why: the method grades a warning of this check Important and in scope, since the product keeps it at none.
   - Repair: name `assets/sprite-sources/mage/parts.json` and `assets/sprite-sources/craftsman/parts.json` in full in both copies, keep the copies equal, and run the check again.

## Minor

All lie within the task unless the item says otherwise.

1. `src/browser/view/standing-strip.ts`, `standingHrefs` (about line 53): a further listing of body, start and worn layers. It repeats `layersOfArchetype` of `src/browser/view/scene-pictures.ts:58`, which commit `0a6e39dd` made for this (WAY-420). `layersOfArchetype(ARCHETYPE_LAYERS[archetypeId]).map(({ frames }) => spriteOf(frames).href)` gives the same list. This is the listing executor 24 named.
2. `foundations/decisions.md`, D-445 (about line 5224) and D-389 (about line 12596): the binding text says "idle sheet", and the files so called are gone. The rule stays readable, since the standing frames keep their place in the cells (D-710), but the name is no longer true. The return step should reword it; `tests/view/character-screen.test.mjs` quotes it. Executor 22 named this.
3. `foundations/decisions.md`, *Verification* of D-322, D-389, D-445, D-446, D-539, D-540 and D-550: they say no test checks parts that tests of this range now hold, among them what the figure wears and the covered starting clothes. The entries under-claim. The return step has to name the tests.
4. `scripts/mage-materials.mjs:144-155`, `wornOf`: refuses only the character's own layers and names with `start-`. A worn layer named `bend` would be written over `<character>-bend.png` without a word. No present item has such a name (slice 3).
5. `assets/sprite-sources/craftsman/leather-tunic.png`: the spike at the hem of the leather kaftan is one pixel shorter, not gone (slices 7 and 23).
6. `craftsman-hide-shield`: the shield shows 0 to 3 pixels in the dead craftsman's frames 6 to 8, and held straight it stands about 2.5 px ahead of the forearm's axis. Executor 23's report calls the hidden shield a drawing the human chose; I found no such choice, so the request must not say so.
7. `tests/view/worn-coverage.test.mjs`: passes when one character's entry names the other character's pictures. `tests/view/worn-layers.test.mjs` catches that case, so nothing is unguarded.
8. `tests/view/scene-fight-clothes.test.mjs`, `tests/sim/encounter-gear.test.mjs`, `tests/sim/encounter-turns.test.mjs`: each builds the attacked map run again with its own set-up.
9. `src/browser/view/scene-memory.ts`: 793 to 796 lines against the limit of 800. The next change there will have to split it.
10. Names and comments that stopped being true in tests: labels of the removed files (`mage-idle.png` and its like, from `scene-timeline-fixture.mjs`); "death sheet" in `tests/view/scene-timeline*.test.mjs` and `tests/view/scene-picture.test.mjs:1678`; and in `tests/view/scene-timeline-effects.test.mjs` (about line 494) the comment on telling the character apart, cut off from `mageOf` by the inserted `mirroredOf`.
11. `src/browser/tokens.css:132-138`: the comments of `--portrait-*-shift-*` still speak of the shift of the sheet. The `.camp-fire img` rule in `src/browser/styles.css:2199` now serves one picture.
12. Reports of slices 8 and 9: a few movements of their walks stayed unseen with no reason given. Slice 23's walk covers them, so no requirement is left open.

