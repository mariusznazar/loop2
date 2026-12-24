# Report — second merge of main into the task branch, task krajobrazy-map

**Status:** done with concerns (for the plan alone: slice 25 is too large, slices 16 to 20 fit by under 600 tokens, line ranges have moved)

## Commit

`5002e816` — merge of `origin/main` at 72ebd332 (PR 244), parents 777fbd0b and 72ebd332. Not pushed, no rebase. 43 files against the branch, +1266 −665; by hand: `README.md` +2 −2, `foundations/decisions.md` +122 −108, `foundations/part_map.md` +1 −2, `guidelines/testing.md` +1 −1, `tests/view/icons.test.mjs` +22 −29. The rest git joined.

Decision numbers: main has no D-620, D-621 or D-622; the branch's three stand.

## What was joined, and the choices

- **README:** two packs. The one sentence that starts `The own drawings of the game are` now lists mage, craftsman, wolf, bear, fox, things to gather, ravine. Slices still add their kind there. Main's "Besides the packs, " is gone, as in the first merge.
- **D-271:** main's text without the craftsman's outfit and the bear's pack, with the branch's landscapes, weather, dark ground and forest. The sentence on the specks stands once, in the branch's wording.
- **D-415:** both sides kept. Together its second paragraph had 4 sentences, where the foundation check allows 3, so the sentence on the landscapes is now a paragraph of its own, its words unchanged. Rejected: joining two sentences, which would change words that may be quoted.
- **D-640:** main's new title; D-620 to D-622 before it untouched.
- **`part_map.md`, `testing.md`:** both sides, word by word.
- **`icons.test.mjs`:** the branch's structure (`OWN_DRAWING`, kinds read from the data), two packs; craftsman, bear and fox are own drawings.
- A script compared every decision with both parents: each one changed on one side equals that side; only D-271 and D-415 were changed on both.

## The places of the props, for the slices that draw kinds

**This table replaces the one in `merge-report.md`, lines 34-53, which slices 16 to 20 name in *Read*.** Only the mushroom and the herb changed. The other notes there hold, but for the one on the ice, below. Room: columns 16 to 319, lines 122 to 151.

| Thing | Columns | Foot | Top line |
|---|---|---|---|
| fibre | 17–34 | 126 | 104 |
| moss | 40–51 | 128 | 119 |
| sticks | 80–101 | 132 | 119 |
| stone | 104–120 | 130 | 117 |
| **herb** | 192–207 | 130 | 111 |
| **mushroom** | 233–248 | 132 | 116 |
| berry bush | 252–280 | 122 | 95 |

`tests/view/layout-rules.mjs` reads the places from the data, so nothing had to follow by hand; every layout passes with no exception. Looked at with `merge-props.mjs` in still frames of forest 1 and the ravines: nothing covers a prop. In ravine 1 and 3 it is now the herb, not the mushroom, that stands on the frozen stream; it is readable, left as it is.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm ci` | — | not run: `package-lock.json` unchanged |
| `npm run build`, then `node --test --test-concurrency=3` over `tests/view`, `tests/sim`, `tests/*.test.mjs` | not 0 | 6141 tests, 6138 pass, 3 fail, all expected; 8 min 47 s |
| `npm run typecheck` | 0 | |
| `npx eslint src tests scripts` | 0 | |
| `npx prettier --check src tests scripts` | 0 | |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | |
| `npm test -- tests/invariants/<file>`: token values, cross-part imports, node script rules, sprite file content, application build drawings / output / kitchen sink, view framework, token sources, token contrast, simulation isolation, simulation type check | 0 | node script rules has its 1 expected failure |
| `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors, after the commit too; before the D-415 split: exit 1, that one error |
| `python -B .the-way/instruction-files/check_instructions.py` | — | 0 errors, 0 warnings; exit code not read |

The three failures, in the two files the handoff expects red until Slice 25:

- `drawings-page.test.mjs:310` — "the map reaches every row but the backgrounds…" (`strengths.tint` undefined)
- `drawings-unit.test.mjs:258` — "the stage gets the picture where the cell puts it…" (`tint` against `warmth`, `gold`)
- `drawings-unit.test.mjs:509` — "a context lost during a round of backgrounds is told…"; only its assertion was seen, not its cause

They were not run on origin/main, nor on 777fbd0b.

The Node tests ran before the paragraph split in D-415; the foundation check ran after it. The exit code of the Node run was not kept.

Not run: `npm test` whole (CI is the gate), `tests/browser/`, the other Python tests (`test_loop2_container_sprites.py` among them, which needs Docker), mutation tests, the running game in a browser.

**Own-work check.** Most likely unmet: a prop at its new place covered by a layout, or a decision losing a sentence. The layout tests, the still frames and the comparison of decisions above showed neither.

## Slices from 16 on

`python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/krajobrazy-map/plan.md`, limit 150000 tokens:

- **Too large: 25 — 159278.** No other from 16 on.
- 16 to 20 read 149408 to 149436. Each makes `README.md` longer, and all read it, so the later ones are likely to pass the limit. `plan-size.md` holds older numbers.
- 22a, 23 and 26 fit only by ranges of one file.

**Line ranges of slices 16 to 26 that moved** (`merge-2-ranges.py` beside this report lists them, run from the worktree's root while this merge is HEAD):

| File | Plan | Now |
|---|---|---|
| `foundations/decisions.md` D-271 | 5558-5693 | 5558-5705 |
| D-600 | 6083-6101 | 6095-6113 |
| D-601 | 6102-6118 | 6114-6130 |
| D-314 | 13522-13536 | 13534-13548 |
| D-320 | 13824-13863 | 13836-13875 |
| D-372 | 14016-14049 | 14028-14061 |
| D-415 | 14050-14068 | 14062-14082 |
| D-551 | 14084-14102 | 14098-14116 |
| D-555 | 14135-14147 | 14149-14161 |
| D-622 | 14180-14198 | 14194-14212 |
| `.claude/skills/loop2-scene-art/SKILL.md` | 252-311, 277-311 | 254-313, 279-313 |
| `guidelines/styleguide-browser-view.md` | 1838-1881 | 1845-1888 |

The sizes above count the old ranges. The plan was not changed.

## The rest

- **Other places that state what changed:** searched git's files for CC BY 4, `cc-by-4`, `lpc-bears`, `[LPC]`, tapatilorenzo, three packs, third pack, Besides the packs, base character, the craftsman's outfit, `body-idle` and its like, and mushroom / herb in the view, the scene's data, its tests, the foundation and the guidelines. Nothing says the old thing; left are the rejected way of D-271 on the wolf's licence and the two rows of withdrawn facts, both right. `merge-report.md` and the plan's *Read* of it are named above. No code was taken over.
- **Reaches beyond the handoff:** `scene.ts` (`SCENE_PROPS`), `merge-props.mjs`, `plan-size.md`.
- **Unread material:** `task.md` not read; `plan.md` only slices 16 and 25 and the ranges of the others; `guidelines/testing.md`, `coding-node-script.md` and `styleguide-browser-view.md` only in their diffs; `guidelines/coding.md` not read.
- **Working copies:** `.runs/merge-2/` (scripts, outputs, one picture), removed.
- **Searches not found or unclear:** none.
- **Questions:** none.
