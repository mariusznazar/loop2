PASS 93374e0ac5f58813c972f1e6715062de99bf4890

# Review of the merge of `main` (72ebd332) into the task branch (bfff68db)

The two sides hold together. The tree of the merge commit equals, byte for byte, the tree
`git merge-tree --write-tree bfff68db 72ebd332` makes (e3f8ede1), so nobody added or lost a line by
hand. No foundation entry was changed by both sides, except the table "Withdrawn identifiers" of
`environment_facts.md`, whose rows from both sides are present.

## Findings

**Critical:** none. **Important, within the task:** none. **Minor:** none.

### Out of scope, Important: the one command of the repository will fail on this head

- **Place:** `tests/sim/flint.test.mjs:32`, `import { priceText } from "../../dist/browser/view/item-target-pick.js"`.
- **What is wrong:** `tests/invariants/test_cross_part_imports.py` fails,
  `test_every_import_of_the_repository_stays_within_the_part_map`: "the part simulation does not list
  the part browser-view in Depends on". It is the only import of `dist/browser/view` under `tests/sim`.
- **Where it comes from:** commit a8eddb77 (slice 25 of the other task), an ancestor of a433af13. It
  is in neither the task's own range nor what `main` brought: 1e83181b and 72ebd332 do not hold the
  file, and the merge touches neither the file nor the entry `simulation` of the part map nor
  `tests/invariants/`. Hence beyond this task and this merge.
- **Why it matters:** the full gate of this branch cannot pass until it is fixed, on whichever branch
  carries it. The way out that keeps the part map: move the case that reads `priceText` to
  `tests/view/`; widening `Depends on` of `simulation` would go against the part map's direction.
- **Evidence:** `python -B tests/invariants/test_cross_part_imports.py`, exit 1, 1 failure of 11.

## Foundation entries the merge brought in, and their bearing on the task

Changed by `main`; none is new, none was changed by the task too.

- **D-271** (where the scene's pictures come from) bears on `browser-view`. The craftsman, the bear
  and the fox are own drawings, the pack "[LPC] bears, deer, lions and more" is gone, no further pack
  comes in. The task adds no sprite and no scene effect; its two icons fall under D-27. It holds.
- **D-415** (who picks colours and drawings) bears on `browser-view`. New sentence: a drawing the human
  chose is not changed without them, also where it is hardly seen by night. The task changes no
  drawing and no colour of the scene. It holds. It would bind a later scene effect of „Żar” or „Szron”.
- **D-539** (where the parts of a joined sprite lie) and **D-640** (how characters and animals are
  drawn) bear on `browser-view` and `build-tools`. The task touches no material, no sprite and no
  joining script. They hold.
- **Invariant `sprite-credits`** (part `browser-view`): its "Rests on" loses the two withdrawn facts.
  It shares `src/browser/view/credits.ts` and `tests/view/icons.test.mjs` with the task's
  `icon-credits`. The two lists are separate: the task's `burning-embers` and `frozen-orb` stand in
  `ICON_CREDITS`, `main` removed a row of `PACK_CREDITS`. The tests of both pass.
- **Facts `lpc-bears-deer-lions-licence` and `cc-by-4-credit`** withdrawn: nothing on the merged tree
  names them but the table of withdrawn identifiers.
- **Part map**, `build-tools` and "External context": wording and one row about the pack. No bearing
  on the task's files.
- Guidelines changed by `main`: `styleguide-browser-view.md` (style of the drawings, the bend of a
  gathering character), `coding-node-script.md`, `testing.md` (the row of `craftsman-sprites`). None
  sets a requirement the task's change breaks.

## The files both sides changed

- `tests/view/scene-picture.test.mjs`: the task's longer `COMBAT_KINDS` and `main`'s swapped places of
  the mushroom (191) and the herb (187) agree with `SCENE_PROPS`; the file passes.
- `src/browser/sim/data/scene.ts` is the only file of the simulation `main` changed: boxes of the
  glow, places of two props, comments. No rule, number of balance or program changed.

## Declined to judge

- The look of the new drawings and the other content of pull request #244: reviewed in its own task.
- The commits up to a433af13: another task, as the handoff says; the finding above is named only
  because it stops the gate.

## Checks

All in `.runs/worktrees/skutki-w-walce-i-czary-fundament` at 93374e0a, Node
tests with `--test-concurrency=3`.

- `git merge-tree --write-tree bfff68db 72ebd332` against the merge's tree: equal.
- `npm run build`: built. `npm run typecheck`: no error printed; its exit code was not read, as the
  output went through `tail`. `test_simulation_type_check.py`: exit 0.
- `node --test` on `tests/view/scene-*`, `combat-line*`, `icon*`, `character-skills`, `spell*`,
  `tests/craftsman-sprites`, `mage-sprites`, `forest-scene`, `drawing-variants`, `png-check`: exit 0.
- `node --test` on 20 files of `tests/sim` (combat effects and discovery, effect branches and spells,
  carried and saved games, fox, weakening, suppression effects, data, skills, encounters): exit 0.
- `foundation_check.py`: exit 0, 0 errors. `check_instructions.py`: exit 0, 0 errors, 0 warnings.
- `test_sprite_file_content`, `test_icon_file_content`, `test_simulation_isolation`,
  `test_node_script_rules`, `test_design_token_sources`, `test_function_and_file_size`,
  `test_loop2_scene_art_skill`: exit 0.
- `test_cross_part_imports`: **exit 1**, the finding above.
- ESLint and Prettier on the `.ts`, `.tsx`, `.mjs` files changed since 1e83181b: exit 0; clean.
- A script comparing each `decision: D-n "…"` quotation in tests, source and scripts with the text of
  `decisions.md`: 7149 quotations, 0 missing. It checks that the words stand in the file, not that they
  stand under the number quoted.
- `.agents` and `.claude` copies of `loop2-scene-art` and `loop2-balance`: equal.

Not run: the full gate and `progression`, by the handoff; `test_loop2_container_icons.py`, which I
started as a file and which failed on `No module named 'tests'` before testing anything, so it is
unverified. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

The handoff names no entries, so I found them from the diff: D-271, D-415, D-539, D-640 read whole.
`tests/sim/flint.test.mjs` with its history and the entry `simulation` of the part map, for the
failure. `src/browser/view/scene-actions.ts`, to see what the scene does with the new combat actions
(the character stays in its place).

## Working copies

`.runs/worktrees/skutki-w-walce-i-czary-fundament/.runs/review-merge/` (two
comparison scripts, outputs) and the build `dist/` in that worktree, which git ignores: both removed.
No tracked file was changed.

## Unread material

The guideline files `main` changed were read as their diffs, not whole; `invariants.md` and
`part_map.md` likewise. The diffs of `scripts/` and of `tests/craftsman-sprites.test.mjs` were seen
only in part: they are the content of #244 and touch nothing of the task.

## Searches not found or unclear

none
