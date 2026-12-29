# merge2-report — second merge of main (aa9dd939f, PR 291)

**Status:** done with concerns

The renumbering and the merge are made and committed. No test that ran fails. The first full run was stopped at the 30-minute limit, so the simulation and view tests ran in two further parts. No walk in a browser was made.

## Commits

- `e29fa9ab2` renumbering alone: 51 files, +174 −174.
- `b1f31b229` merge commit (parents `e29fa9ab2`, `aa9dd939f`).
- `bb366ff5e` two repairs found by the tests: `camp-pick.ts` (+5 −2), `saved-game-spells.test.mjs` (+1 −1).

## Renumbering

Map: D-1022 → D-1023, D-1023 → D-1024, D-1024 → D-1025, D-1025 → D-1026, D-1026 → D-1027. One pass with one substitution.

| Number | References before (old) | After (new) |
|---|---|---|
| D-1022 → D-1023 | 95 | 95 |
| D-1023 → D-1024 | 49 | 49 |
| D-1024 → D-1025 | 8 | 8 |
| D-1025 → D-1026 | 28 | 28 |
| D-1026 → D-1027 | 11 | 11 |

The record directory is not renumbered (handoff). D-1028 is new in the merge commit and is not part of the map.

## What the merge holds

- Version 41: `SAVED_GAME_VERSION` and the literals in `saved-game-fixture`, `saved-game-dish`, `saved-game-spells`, `saved-game-pieces`, `saved-game.test`. Version 40 joined the refused lists. The comment of the constant names no number and is unchanged.
- Version 40: new `tests/sim/carried-document-40.mjs` (main's `DOCUMENT` at `aa9dd939f`, with one breastplate and one iron pickaxe added to the chest, as the copy of 39 has), `carried-fields-40.test.mjs`, and in `carried-versions.test.mjs` its rows and one test. Main's `carried-document-39.mjs` stands.
- `camp-minutes.ts`: a waiting character that sets off picks nothing, so it spends no embers; otherwise `pickedNext` returns the store as before.
- `run.ts`: the event `loopSetOff` beside `ActivityStartedEvent`.
- `coding-simulation-module.md`: both sides' rows.

## Foundation entries (the request puts them before the human)

1. **D-244, changed (mark: the cycle's).** A camp rule „Ugotuj” or „Ugotuj garnek” now makes a waited dish, as „Wytwórz” does.
   - English: a character at the camp makes a waited thing where its camp program holds „Wytwórz”, „Ugotuj” or „Ugotuj garnek” of it that it can carry out.
   - Polish: Postać w obozie robi brakującą rzecz, gdy jej program obozowy trzyma „Wytwórz”, „Ugotuj” albo „Ugotuj garnek” tej rzeczy, które umie wykonać.
   - *Rejected* gained "for a cooking as a way the camp makes a waited thing, what was weighed is unknown".
2. **D-447 and new D-1028 (mark: the cycle's).** The merged D-447 had 629 words of binding sentences (limit 600), so the task's dish sentence moved into D-1028 „What does „W obozie” say of a working dish?”, with its share of *Rationale*, *Rejected* and the examples. D-447 is now word for word main's. The meaning of the moved sentence is unchanged; only its subject "that line" became "the line of D-447 that says „W obozie”".
   - English: while a dish works on a character at the camp, the line „W obozie” ends with the dish and its minutes.
   - Polish: Gdy na postać w obozie działa potrawa, linia „W obozie” kończy się potrawą i jej minutami.
   - The quotations in `camp-lines.test.mjs` and the comment in `camp-lines.ts` point at D-1028.

## Places of main's change that list what the camp takes or does

| Place | What I did |
|---|---|
| `waited-things.ts` `takenBy` (the hint „obóz też tego używa”) | added the pieces of „Ugotuj” and „Ugotuj garnek”; test first |
| `waited-things.ts` `atCamp` | a cooking the character cannot cook (not a cook, or no big pot) counts neither as use nor as making; `cooksAt` exported from `camp-pick.ts`; test first |
| `waited-things.ts` `makersOf` (dish as a thing) | a cook makes a waited dish; without this the card said „nikt tego nie robi ani nie przynosi” in `warning`; test first |
| `waited-things.ts` `campUses`, a character with no camp program | no change: a dish has `food`, so it counts already |
| `waited-things.ts` `bringersOf`, `trip.ts` `tripKomplet`/`tripMissing`, `judging.ts`, `waiting-lines.ts` | no change: generic over items |
| `loop.ts` set-off (dish of the camp) | no change: it goes through `leftCamp`, which ends the dish |
| `camp-minutes.ts` `campWaitingMinute`, the line „W obozie” of a waiting character | no change: the dish runs in the same minute and `campLine` serves the waiting character too |

## Checks

| Command | Result |
|---|---|
| `npm run build` (last, after `bb366ff5e`'s edits) | exit 0 |
| `foundation_check.py` after `bb366ff5e` | 0 errors |
| `waited-things.test.mjs` before the code | 2 of 11 fail: `cookDish mossBrew cook moss` false ≠ true; makers `[]` ≠ `[2]`, `[4]` |
| the same after | 11 of 11 pass |
| `node --test --test-concurrency=2 "tests/sim/*.test.mjs" "tests/view/*.test.mjs"` through `heavy.py` | **stopped unfinished at 30 minutes**; 453 passed, 0 failed, up to and including `carried-fields.test.mjs` (45 sim files) |
| the other 237 sim files, same way | 3292 tests, 3289 pass, 3 fail (below); 742 s |
| all 316 view files, same way | 4526 tests, 4526 pass; 474 s |
| content-identifiers, rules, saved-game-spells, waited-things, camp-cooking, camp-cooking-pick after `bb366ff5e`'s edits | 66 of 66 pass |
| camp-*, cooking-*, waiting-*, dish*, catch-up, unusable, whole-take (sim), camp-* and waiting-* (view) after it | 379 of 379 pass |
| `prettier --check`, `eslint` on the changed code and tests | exit 0 |

The three failures, all repaired in `bb366ff5e`:

- `content-identifiers.test.mjs` and `rules.test.mjs` S2: `camp-pick.ts` wrote the archetype `"cook"`. The line came from the task branch, not from main (it stands at `e29fa9ab2`). The check now asks the data which archetype grows the skill of the cooking.
- `saved-game-spells.test.mjs`: one assertion still held version 40.

**Long check (for the request):** the command of the first run, over 30 minutes unfinished, already at 2 processes. The per-version field tests `carried-fields-<N>.test.mjs` take about 4 minutes each on this computer under its present load, and there are 15 of them.

`package-lock.json` is the same as main's, so no `npm ci`. Not run: `npm test` (forbidden here), `tests/quality`, `tests/balance`.

## Own-work check

Requirement most likely unmet: the hint covers the ingredients of a camp cooking only for a character that can cook it. The test's rows (cook, cook without the big pot, craftsman, another ingredient) show it.

## Walkthrough

The stage is a merge of the target branch, which by `walkthrough.md` has no walk. The change does alter what a user sees under a waiting loop: the hint and the cook named as maker of a dish. It was checked by tests of the simulation only, not on a screen.

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| dish sentence moved to D-1028 | moving main's waiting sentence out of D-447 | one more entry for the human to read |
| D-244 amended to count cooking as making | leaving the card saying nobody makes a dish a cook cooks | the human rejects the changed sentence at the merge |
| who may cook read from the archetype's predispositions | naming `cook` in code | a second archetype with the cooking skill could cook at the camp, which the data would then intend |

## Other places that state what changed

- Searched the version literals, `SAVED_GAME_VERSION`, `D-447` with the dish words, `D-244`: changed as listed above.
- Named only: none.

## Reaches beyond the dispatch

`slice.md`, `foundation_step.md`, the decision element's `read.md`, `decide_entry.md` and `template.md` (passages), `walkthrough.md`; D-244 and D-447 in `decisions.md`.

## Working copies

`.runs/merge2/` held scripts, logs and a copy of main's fixture; removed. No worktree or clone was made.

## Unread material

The decision element's `template.md` and `way_of_working.md` were not read whole (passages of the template; `way_of_working.md` not opened).

## Searches not found or unclear

None.
