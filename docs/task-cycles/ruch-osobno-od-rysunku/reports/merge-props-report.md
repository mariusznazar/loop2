# Merge of origin/main (1e83181b, the props of the resources)

**Status:** done. Commit `b97a905c` (parents `f9498375`, `1e83181b`), not pushed; 20 files, +441 −178 against our branch.

## The conflicts

| File | Resolution |
|---|---|
| `README.md`, point 2 | Our text (the craftsman's arms and bodies, `mage-parts.png`), with main's ending on the four new drawings `dry-grass`, `stones`, `mushrooms`, `herb` added. The script checked that this ending is main's only change of the paragraph. |
| `foundations/decisions.md`, D-271, complying examples | Both: main's mushrooms drawn for the game, our redrawn arm of the craftsman. |
| same, D-271, *Rejected* | Main's rejected ways for the game's own drawings, which replace our "unknown" for them; the "unknown" stays for the packs' pictures, the outfit, and our arms and bodies without arms. |
| same, D-710, D-711, D-720 | All three, in the order of their numbers. |
| `src/browser/view/scene-gathering.ts` | Our `propSide` stays, since the movement data pick the bending. It reads `SCENE_PROPS`, as main removed `PROPS`. Main's `bendingOf` and `bendFacingOf` stay out: our branch had replaced them. Main's effects without the "feet" case came in unconflicted. |
| `src/browser/view/scene-picture.ts` | Our `doing` and `leftMs` in place of `bending` and `bendFacing`; main's props of the map's resources alone. The import of `PROPS` went. |
| `tests/view/scene-picture.test.mjs` | Main's loop over every resource, asked through our `bends`. |

**Broken without a marker:** one test of ours, `tests/view/scene-described-movement.test.mjs`, "the figure of layers stands in the order of the things where the sheet does", listed three props. The forest now shows the fibre too (D-316 of main), so `dry-grass.png` was added to the expected list. No other expectation of ours changed.

## Checks

| Command | Exit |
|---|---|
| `npm run build`, `npm run typecheck` (again before the commit) | 0, 0 |
| `node --test --test-concurrency=3` over `tests/view/*`, mage-sprites, craftsman-sprites, forest-scene; 5 min 40 s | failed: 3551 pass, 1 fail, the test above |
| the same over `tests/view/scene-*` and `icons`, after the repair | 0, 490 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `npm test --` `tests/quality/test_function_and_file_size.py`, `tests/invariants/test_sprite_file_content.py` | 0, 0 |
| ESLint and Prettier on the resolved files, `scene-actions.ts`, `scene.ts`, `scene-props.test.mjs`; Prettier alone on `scene-described-movement.test.mjs` | clean |

After the repair, which changed one test file, the whole set of view tests was not run again, only the 490. The full gate was not run (CI).

## Pixel comparison with origin/main (1e83181b)

As in slices 9 and 16, plus new scenarios: 396 scenarios, 988 instants, two sizes, 1976 comparisons. **0 differ.** No page error, the same badges and plaques. NVIDIA RTX 3070 Ti, D3D11; headless Chrome. About 10 GB of memory was free before the browser; it was closed at once.

| Group (with and without Otulina, mage and craftsman, both sizes) | Comparisons | Differ | Redrawn |
|---|---|---|---|
| the earlier scenarios: standing, walking, bending, fight, death, other | 720 | 0 | 21 |
| the fibre, on the map `forest` | 256 | 0 | 3 |
| the stone, on `slope` | 256 | 0 | 2 |
| the mushroom, on `forestPack` | 256 | 0 | 6 |
| the herb, on `forestPack` | 256 | 0 | 5 |
| standing on every map | 232 | 0 | 0 |

For each new thing: bending, "Obchód", walks to it from the right edge and from the moss, the walk away, eating beside it, a piece gathered (the flying icon), a miss (the dust, also under reduced motion), a wolf's attack and a death.

**Controls:** the same build twice 0 pixels, the next frame of standing 505, one added pixel 1.

**Redraws:** 37 comparisons differed at the first draw, by at most 7 pixels. Each counts as 0 only because, drawn again, a screenshot of main is byte for byte equal to one of ours; in all 37 at least one build differed from itself. Slices 9 and 16 saw the same (31 and 28). Cause not examined.

**Limit, as before:** the comparison draws the game's real scene on a page of its own, without the run screen around it and the server.

Result: `merge-props-compare-result.json`. States: `merge-props-compose.mjs`; the other scripts are `slice-9-*` with `executor-9` changed to `executor-merge`. The browser was opened with the channel `chrome`, because the Chromium that playwright-cli expects is not installed.

## Own-work check

Most likely missed: the new scenarios not showing what they name, so that an equal picture proves nothing. Eight screenshots looked at, all of the mage: the walk to the fibre, bending at the fibre, the mushroom and (with Otulina) the stone, a piece of stone and of herb flying, the dust at the stone and at the herb. Each shows its case, and the character faces its thing.

- **Walk of the running product:** none. The merge alters nothing a player sees against main; the pixel comparison stands for it.
- **Other places that state what changed:** searched the tracked files for `PROPS`, `bendFacing`, `bendingOf`, "no prop", "feet where", "leads nowhere", "fibre included", "sticks, the bush". Nothing false was left. No code taken over.
- **Reaches beyond the dispatch:** the decisions' changes on both sides since the common ancestor, `scene-movement.ts`, `movements.ts`, the timeline tests' fixture; to tell what each side settles.
- **Working copies:** `.runs/executor-merge/`, with the worktree of 1e83181b in it at `old`, removed; `harness-entry.js` removed from `dist/browser/`; the local server stopped.
- **Unread material:** `guidelines/testing.md` read only in its opening and headings, `guidelines/styleguide-browser-view.md` and `guidelines/coding-browser-module.md` not read, the skill `loop2-scene-art` read only in main's change of it.
- **Searches not found or unclear:** none.
- **Choices:** `propSide` still answers null for a target that is no resource, since a doing's target may be an item; rejected: a type of resources alone, which would need a check at the caller.
