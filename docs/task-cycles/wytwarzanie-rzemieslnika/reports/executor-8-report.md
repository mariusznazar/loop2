# Executor report, slice 8

## Status

DONE_WITH_CONCERNS. The slice is made and committed. Its own checks pass. The wide run of `tests/sim` and `tests/view` has 80 failing tests, all passing on the base; some of them are not clearly inside the red the handoff announced (see "Problems").

## Commit and files

Commit `c1a1839ed86c037a268a489f72e977d356efb028` on `task/wytwarzanie-rzemieslnika`: "feat: :sparkles: give the craftsman three trees of making and take the tree of simple tools out of the game". 13 files, +362 -84.

| File | + | - |
| --- | --- | --- |
| src/browser/sim/data/actions.ts | 1 | 1 |
| src/browser/sim/data/archetypes.ts | 4 | 2 |
| src/browser/sim/data/former-names.ts | 4 | 4 |
| src/browser/sim/data/items.ts | 3 | 3 |
| src/browser/sim/data/skills.ts | 134 | 28 |
| src/browser/sim/skills.ts | 1 | 1 |
| tests/sim/archetypes.test.mjs | 6 | 2 |
| tests/sim/carried-save.test.mjs | 1 | 1 |
| tests/sim/data.test.mjs | 151 | 22 |
| tests/sim/former-names.test.mjs | 25 | 0 |
| tests/sim/saved-game-fixture.mjs | 7 | 9 |
| tests/sim/saved-game.test.mjs | 11 | 9 |
| tests/sim/tiers.test.mjs | 14 | 2 |

## Follow-up commit

`8ab377cabb2afbceae7f5c6a9871554910faf8aa`: "docs: :memo: correct the note on the former-name tables and the decision the blows of binding come from". Both files are outside this slice's Change: `guidelines/coding-content-data.md` (+2 -1) and `src/browser/sim/pieces.ts` (+1 -1, comment only).

| Command | Exit | Result |
| --- | --- | --- |
| `npx prettier --check` on the two files | 1 | `pieces.ts` passes; the guideline is warned about, as its committed version before the edit was |
| `npx eslint src/browser/sim/pieces.ts` | 0 | pass |
| `npm test -- tests/sim/pieces.test.mjs` | 1 | 22 tests, 5 pass, 17 fail, the same count as before this edit (the announced red) |
| `foundation_check.py --skip-test-citations` | 0 | 0 errors |

## Checks

| Command | Exit | Result |
| --- | --- | --- |
| Red, before the code: `npm test -- tests/sim/data.test.mjs` | 1 | 9 of 71 fail, new data missing |
| Red: same for `tiers.test.mjs` | 1 | 1 of 6 fails |
| Red: same for `archetypes.test.mjs` | 1 | 1 of 5 fails |
| Red: same for `former-names.test.mjs` | 1 | 2 of 17 fail |
| `npm test -- tests/sim/{data,tiers,archetypes,counter,former-names,rules}.test.mjs`, one at a time | 0 each | pass |
| `rg -n "toolmaking\|prostych narzędzi" src` | 0 | only `former-names.ts:32` |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 0 | 0 errors (first run: exit 1, four of my `// decision:` quotes did not begin a sentence; fixed) |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 1 error: invariant `craftsman-first-maps` reads `test` and no test cites it. This slice removes no citation. Not run on the base. |
| `npx prettier --check`, `npx eslint` on the 13 files | 0, 0 | pass |
| `npm run build` then `node --test --test-reporter=spec tests/sim/*.test.mjs tests/view/*.test.mjs` | 1 | 5362 tests, 5282 pass, 80 fail, in 24 files |
| Same 24 files on a working copy of the base `f3cb75b3` | 0 | 455 tests, 455 pass |

After the wide run only comment lines in `data.test.mjs` and `archetypes.test.mjs` changed; those two files were run again.

Not run: `npm test` with no argument (forbidden by the handoff, CI is the gate); Ruff, ShellCheck, the server tests and the rest outside `tests/sim` and `tests/view`; `tests/balance` (the handoff gives its red to slices 17 and 19); StrykerJS; `progression` (not asked). No command ran over 15 minutes.

## Own-work check

The requirement most likely unmet: the screens show the three trees with the branches, descriptions, previews, levels and order of To do point 3, because data tests do not show a rendered screen. Checked in the running local game.

| Case | By what | Verdict |
| --- | --- | --- |
| Craftsman, screen Postać, Umiejętności: three trees in order weapons, tools, clothing | Browser 1280x720, made-up account, composed save | Pass |
| Branches, tiers, prices, descriptions, previews of the three trees | Same, each tree expanded; Wiedza at phone width shows every step | Pass; "Ostrzenie" and "Łatanie" absent as planned (slices 26, 27) |
| Screen Wiedza: the craft trees after „Opatrywanie małych ran”, then „Płomyk” before „Otulina” | Browser 360x740, understanding holding all 17 trees | Pass |
| Screenshot | Full page, Wiedza, three craft trees open | Pass, inspected |
| Side observation | `phone-measure.js` | No sideways scroll. The tab bar and its parents report content 348 > box 344, and the tree chevrons are 40x40 (under 48). Layout code is untouched; not compared on the base. |

What I did not check: the Postać screen at phone width; a mage's trees on Postać (a new mage has no Umiejętności tab); making or repairing something in a map run in the browser.

Screenshot, in the public screenshots repository (made-up account only):
`![Wiedza, the three craft trees of the craftsman](https://github.com/mariusznazar/screenshots/blob/325dad6a691474b0c0cbd0b056fa2f8a0508165b/loop2/wytwarzanie-rzemieslnika/slice8-wiedza-craft-trees.png?raw=true)`

## Shares of each tree the points buy

| Tree | Points at full level / cost of the whole tree (To do point 3) | With the branches in the data now |
| --- | --- | --- |
| Wytwarzanie broni | 8 of 12 (67 %) | 8 of 12 |
| Wytwarzanie narzędzi | 9 of 14 (64 %) | 9 of 11, without „Ostrzenie” |
| Wytwarzanie ubrań | 10 of 15 (67 %) | 10 of 12, without „Łatanie” |

## Problems

The 80 failing tests, by cause:

1. Tests that build a maker or a mage with „Wytwarzanie prostych narzędzi” or its „Naprawa” (announced): `actions`, `piece-wear`, `pieces`, `pieces-run`, `hatchet`, `skills`, `weapon-wear`, `saved-game-pieces`, `catalog-wearables`, `catalog-loot-weapons`, `team`, `dead-zone-program`, and in `tests/view` `character-skills`, `program-editor`, `repair-pick`, `knowledge-lines`, `rule-pick-view`. Classified from the failure messages and, for some, the test source; not every one of the 80 was read.
2. Not clearly inside the announcement, the orchestrator should check that a later slice owns each:
   - `tests/sim/archetype-reason.test.mjs` (2) and `tests/view/archetype-picks.test.mjs` (4): they expect the craftsman to be told „robi to mag” at „Wytwórz — Tłuk” and „Napraw”; the craftsman now does both.
   - `tests/sim/spells-data.test.mjs` (2): expects 15 skills (now 17) and 10 inflecting preview units (now 13).
   - `tests/sim/discovery.test.mjs` (2), `tests/sim/tree-entry.test.mjs` (1): expect the tree `toolmaking` to enter the Understanding.
   - `tests/sim/carried-versions.test.mjs` (4), `tests/sim/carried-save.test.mjs` (2): older saves hold the skill, and the reader now names it lost, as D-549 says; the tests expect nothing lost. `carried-versions.test.mjs:201` also states that the former-name tables stay empty, which this slice's two rows contradict. Task point 10 says the expectations of earlier saves change too.

## Reaches beyond the dispatch

- The two files of the follow-up commit, on the orchestrator's instruction.
- `tests/sim/saved-game.test.mjs` and one line of `tests/sim/carried-save.test.mjs`: the fixture change I was asked for moved them (Ewa, id 3, is now a craftsman).
- A screenshot pushed to `github.com/mariusznazar/screenshots`, branch `loop2/wytwarzanie-rzemieslnika`, as `ui_check.md` and the project's play skill settle.

## Working copies

- `.runs/executor-8/base`, a git worktree of `f3cb75b3`, with a junction `node_modules` pointing at the worktree's own. The junction was deleted first (the target is intact), then the worktree removed and pruned.
- `.runs/executor-8/` (edit scripts, logs, save composer): removed after this report was written.
- `.runs/screenshots/` and `.playwright-cli/`: removed. The browser is closed and the local game stopped.

**Other places that state what changed:** searched tracked files outside `.the-way`, `foundations` and `assets` with a multi-line `rg` for "eight predispositions", "fifteen skills", "tree of simple", "simple tools", "puste, bo", "five spell trees" and their Polish forms, and `foundations` for "tables are empty". Changed: the comments in `former-names.ts`, `items.ts`, `skills.ts` (data and code). Changed afterwards on the orchestrator's instruction (commit `8ab377ca`): `guidelines/coding-content-data.md` (the note that the former-name tables are empty) and the comment in `src/browser/sim/pieces.ts` (D-379 to D-562). Named, not changed: test titles and comments saying "tree of simple tools" in the red tests above.

**Unread material:** the plan and the other record files of the cycle, which the handoff does not name; so I do not know which slice takes which red test.

**Searches not found or unclear:** none.

## Choices

| Choice | Rejected | Cost if wrong |
| --- | --- | --- |
| In the fixture, Ewa becomes a craftsman holding the three new skills | Add a fourth character | The expectations of `saved-game.test.mjs` change again |
| The blow unit of the previews is one shared constant | Repeat its forms in each branch | Trivial to split |
| The red tests outside this slice's files stay as they are | Update their expectations here | A later slice must own them, or CI stays red |
