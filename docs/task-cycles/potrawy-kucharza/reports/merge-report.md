# merge-report — merge of origin/main (459233816) and slice 10b

**Status:** done with concerns

Both commits are made. 77 tests of `tests/sim` and `tests/view` still fail: 71 wait for the documents of version 40, and 6 view tests have expected data without the cook's dishes. The 6 fail on the pre-merge head too, and neither part of this handoff holds them.

## Commits and files

- `d24ded8c6` merge commit (parents `d85dfcaaf`, `459233816`): 178 files against the first parent, +7472 −832.
- `29a439ce6` slice 10b: 7 files, +35 −13.

## Part 1 — what the merge commit holds

- Conflicts, both sides kept: `README.md` (word-level three-way merge of the one line), `guidelines/coding-simulation-module.md` (both rows), `tests/sim/data.test.mjs` (comment), `tests/sim/saved-game-spells.test.mjs`, `foundations/decisions.md` (D-58 *Rejected*, D-479 *Rejected*, D-376 *Relations* and *Verification*, D-450), `foundations/invariants.md` (`icon-credits`).
- D-376: main dropped the clause "„Czas palenia pieca” is checked by nothing" from *Verification*. The merged entry drops it too and keeps our clause on „Działanie potrawy”. D-450 keeps our *Verification* sentence; main's `none` replaced a `tests:` clause that ours had already replaced.
- These entries were merged as text, both sides' meaning kept; no new or altered meaning, so no element skill was run.
- Version 40: `SAVED_GAME_VERSION`; the literals in `saved-game-dish`, `camp-programs`, `saved-game-pieces`, `saved-game-spells`. 38 and 39 joined the refused versions in `saved-game-spells`, 39 in `saved-game-pieces`. The older-game case of `saved-game-dish` now says version 39, since `DOCUMENT` is main's version 39. The comment of the constant names no number and is unchanged.
- Not rewritten: main's documents of version 39 (`saved-game-fixture.mjs`) and `saved-game.test.mjs`.

## Part 2 — slice 10b

- `campfire-embers.test.mjs`: the three quotations start at the sentence of D-1024.
- `completion`, `data`, `saved-game-admitted`, `saved-game-suppression`: the ember fields added.
- `carried-programs.ts` `passedOverWords`: the maker is now the archetype holding a skill of a „Wytwórz” rule the mage passes over, so a skill that makes nothing through „Wytwórz” (the cooking) does not count.
- `guidelines/coding-saved-game.md`: the list of agreements names the campfire's embers, on a map and at the camp.

## Checks

| Command | Result |
|---|---|
| `npm run build` (after the merge and after 10b) | exit 0 |
| `foundation_check.py` on the merged tree | exit 1, the 3 known quotation errors |
| `foundation_check.py` after 10b | 0 errors |
| `node --test --test-concurrency=2` on all `tests/sim` and `tests/view`, merged tree, through `heavy.py` | 8008 tests, 82 fail, 20 min 26 s (`--test-concurrency=2` as the cycle limits it) |
| the failing sim files on a worktree of `d85dfcaaf` | 325 tests, 76 fail; the same names as the sim failures of the merged tree |
| the three failing view files on `d85dfcaaf` | 86 tests, 6 fail, the same 6 |
| 14 sim files of the touched code after 10b | 383 tests, 382 pass (`carried-save`) |
| all `tests/sim/carried-*.test.mjs`, `page-carried-save`, `carried-notice` after 10b | exit 1, 3 fail (the three `carried-*` below) |
| probe: the failing sim files with `DOCUMENT` and `HEADQUARTERS` patched to version 40 at empty new fields | 326 tests, 19 fail (from 76) |
| probe: `carried-save` the same way, with the 10b build | 52 of 52 pass |
| `npx prettier --check`, `npx eslint` on the changed code and tests | pass |
| `node tests/quality/eslint-size-rules.mjs` | exit 0 |

`package-lock.json` did not change, so no `npm ci`. Not run: `npm test` (forbidden here), `tests/quality`, `tests/balance`, a walk in a browser (the merge brings no new behaviour of this task, and 10b changes one word of a notice that a test reads).

The `carried-save` probe ran as one file directly, not through `heavy.py`, and took 230 s.

## Tests still failing (77)

| File | Count | Why |
|---|---|---|
| `saved-game.test.mjs` | 44 | the document is version 39 |
| `saved-game-camp.test.mjs` | 8 | the same, and hand-built camps without `dish`, `cookingRandom` |
| `saved-game-made-here` / `-meal` / `-extracted-here` | 6 / 4 / 2 | the document is version 39 |
| `enchanted-piece`, `furnace-walk` | 3, 1 | the same |
| `carried-fields`, `carried-fields-versions`, `carried-save` | 1, 1, 1 | the same; no `carried-fields-39` yet |
| `view/program-editor.test.mjs` | 4 | expected lists lack „Ugotuj”, „Ugotuj garnek” and the two dishes |
| `view/thing-pick.test.mjs` | 1 | „Jedzenie” lacks the two dishes |
| `view/action-suggestion.test.mjs` | 1 | the expected groups do not fit the things with the two dishes in the data |

- The later slice of the documents has more to do than the two fixtures. With them patched, 19 sim tests still fail: the known cases (before 10b), and hand-built camps, run records without `cookDish` and `cookPot`, and backpacks in `saved-game.test.mjs` and `saved-game-camp.test.mjs`. A version 39 carried document and `carried-fields-39.test.mjs` are also needed.
- **The 6 view tests have no owner in this handoff.** Executor-10's report says no view test failed there, but it ran only the view files that load or build a saved game. I did not check whether a later slice of the plan names them.

## Places main added where our kinds must appear (not changed)

- PR 289, the card of rules a character will not carry out (`src/browser/sim/unusable-rules.ts`, `src/browser/view/unusable-rule-words.ts`): it judges every rule generically, so „Ugotuj” and „Działanie potrawy” go through it with no list to extend. No build or test asked for a change; I did not walk the card with a cooking rule.
- PR 289, the windows of a met archetype, including „Nowa postać” (`src/browser/sim/data/hints.ts`, `cookWindow`): see the text below.
- PR 290, things of the furnace, the iron pickaxe and the breastplate: no list there takes a dish or the cooking.
- PR 290, the balance instrument: `isCraftsmanThing` (`balance/craftwork.mjs`) answers `false` for `berrySoup` and `mossBrew`, as they have no „Wytwórz” skill, so the concern of the task's Context does not bite.

## Places that say the cook does not cook yet (for the later slice)

- `src/browser/sim/data/archetypes.ts:75` — `note`: „Kucharz jeszcze nie gotuje. Potrawy dojdą w jednej z następnych zmian gry.”
- `src/browser/sim/data/hints.ts:541` — `cookWindow` (new in PR 289): „będzie gotował. Potrawy dojdą w jednej z następnych zmian gry.”
- `tests/sim/hints.test.mjs:166` and `tests/view/archetype-note.test.mjs:14` hold these sentences.
- `src/browser/headquarters.css:492` — a comment about the sentence under the pick of an archetype the game does not yet play.

## Own-work check

Requirement most likely unmet: "the word is right whichever archetypes hold skills of their own". `carried-save` with a current document reads `makerWord: "rzemieślnik"` (probe, 52 of 52). The rule would still pick the first archetype in data order if two archetypes had making skills of their own; today only the craftsman and the mage do, and the notice has one maker word.

## Other places that state what changed

- Searched `SAVED_GAME_VERSION`, the literals 38, 39, 40 with "version", `passedOverWords` and `makerWord`, „dojdą” and „jeszcze nie gotuje”.
- Changed: listed above.
- Named only: the comment at `tests/sim/saved-game.test.mjs:322` ("39 is the current version") goes with the documents of version 40. `carriedCamp`'s docstring in `carried-save.ts` still lacks the embers and `dish` (review-slice-10, minor 1); this handoff does not hold it.
- No code was taken over; `passedOverWords` reuses `mageSkipsRule`.

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| maker chosen through `mageSkipsRule` over every item | naming `craftsman` in code; a list of skills that are not making | a second maker archetype would need its own word |
| `saved-game.test.mjs` left wholly to the later slice | adding 38 and 39 to its refused lists now | none; its document is main's |

## Reaches beyond the dispatch

D-1024 whole (the quotations); D-376 and D-450 at base, head and main (the conflicts); `unusable-rules.ts`, `unusable-rule-words.ts`, `skills.ts`, `craftwork.mjs`, by search.

## Working copies

`.runs/merge/` held a worktree of `d85dfcaaf` (`base/`, with a junction to `node_modules`), a copy of `tests/sim` and `dist` for the probe, scripts and logs. All removed: the worktree with `git worktree remove --force`, then the junction and the directory; `node_modules` of the task's worktree is whole (`npm ls` exit 0). The probe was: append to a copy of `saved-game-fixture.mjs` a loop that sets `version` 40 and the new fields of slice 10 at their empty values on `DOCUMENT` and `HEADQUARTERS`.

## Unread material

The conflicted and foundation texts were read by the changed passages, not whole files. `guidelines/coding-simulation-module.md` was not read whole (only its conflict); `carried-programs.ts` is a `reader` under `coding-saved-game.md`, which I read whole.

## Searches not found or unclear

None.
