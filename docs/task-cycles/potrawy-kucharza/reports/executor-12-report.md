# Executor-12 report: slice 12, the documents of the new save version

**Status:** done with concerns

**Commits:** `4557d3213` (the documents of version 40 and version 39) and `6533b9721` (the cook in the document and the `carriedCamp` docstring), on branch `task/potrawy-kucharza`, on top of `fb6428419`. Nothing under `.runs/` is committed.

## Round 2: the coordinator's two requests

1. **A cook in the document, with the skill.** `tests/sim/saved-game-fixture.mjs`: a fourth team member, Ula (id 4, archetype `cook`), with `cooking: { practice: 40, ranks: { quickCooking: 1 } }` and the other fields of the team as the craftsman has them; `nextCharacterId` 4 → 5; the Understanding's `archetypes` gets `cook`. The reader admits it (the strict load and the carrying both pass). `tests/sim/carried-save.test.mjs` lists Ula in the team of the carried document, and `tests/sim/saved-game.test.mjs` (the wear of the team) has her `{ stick: 0 }`. The skill `cooking` is now in a character of the document; it is the only cook, so it covers choice 4 below.
2. **`carriedCamp` docstring.** `src/browser/sim/carried-save.ts`, the docstring at lines 730–735 now names the embers of the camp (its campfire starts with none) and the working dish of each character, passed over, and the generators with the stream of cooking. This file is outside this slice's *Change* list; it is changed by me as the coordinator asked.
3. The camp program lists (`src/browser/sim/data/camp-programs.ts`) are not touched; that is Slice 15.

Checks of round 2 (each exit code real):
- `npm run build` through the queue: 0.
- Focused set (the 13 files of the *Checks* list plus `carried-fields.test.mjs`) through the queue: 300 tests, 300 pass, exit 0. Before the Ula edit, the same run gave 298 of 300 with two failures in the team assertions, both fixed in the edits above.
- Older per-version field tests, `carried-fields-26` to `-38`, through the queue: 13 of 13 pass, exit 0.
- `npx prettier --check` on `tests/sim/saved-game-fixture.mjs`, `tests/sim/carried-save.test.mjs`, `tests/sim/saved-game.test.mjs`, `src/browser/sim/carried-save.ts`: exit 0.
- `npx eslint` on `tests/sim/carried-save.test.mjs`, `tests/sim/saved-game.test.mjs`, `tests/sim/saved-game-fixture.mjs`, `src/browser/sim/carried-save.ts`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py` after the commit `6533b9721`: exit 0, `0 errors`.

Changed outside the *Change* list in round 2: `src/browser/sim/carried-save.ts` (docstring only), `tests/sim/carried-save.test.mjs` (the team list; the file is a Checks file, so it is named here).

## Files changed

| File | Change |
|---|---|
| `tests/sim/carried-document-39.mjs` | new, +1938: the whole version-39 document, copied from `DOCUMENT` of `tests/sim/saved-game-fixture.mjs` at commit `459233816` (main after PR 290) as `DOCUMENT_OF_39` |
| `tests/sim/carried-fields-39.test.mjs` | new, +8: the field check of version 39 through `checkFieldsOfVersion` |
| `tests/sim/carried-fields-fixture.mjs` | +16: rows for the passed-over fields (camp `dish` and its `item` and `minutesLeft`, camp `emberMinutesLeft` and `embersUsed`, camp `cookingRandom` in the generators row); run `dish`, `dish.item`, `dish.minutesLeft`, `cookingRandom` in the lost run fields |
| `tests/sim/carried-versions.test.mjs` | +21 −1: import and a test of version 39 (refused as `version`, carried with nothing lost, camp embers 0, no working dish); header now says 24 to 39 |
| `tests/sim/saved-game-fixture.mjs` | +65 −: `DOCUMENT` and `HEADQUARTERS` raised to version 40; `dish` and `cookingRandom` on the manual run, the loop's run and the camp characters; `emberMinutesLeft` and `embersUsed` on the campfire and the camp; both dishes at zero in every backpack; `cookDish` and `cookPot` in `MINUTES_BY_ACTION` and in the run's minutes; `cookDish`, `cookPot` and `dishBelow` in the Understanding's action and condition lists; a map program (id 4) gets rules 13 `dishBelow` → cookDish and 14 always → cookPot |
| `tests/sim/saved-game.test.mjs` | +18 −: the comment at line 322 now names 40 as current and refuses 39 and 38; `berrySoup` and `mossBrew` in `withCatalogItems`; the header comment of `DOCUMENT` names the version-40 additions |
| `tests/sim/saved-game-camp.test.mjs` | +16 −: `CAMP` and its three characters carry `cookingRandom` and `dish`, and the camp its embers; the new-game camp and the fresh-character test name the embers, the dish and the cooking stream |
| `tests/sim/saved-game-dish.test.mjs` | +4 −: the version-39 test uses `DOCUMENT_OF_39`; `// invariant: saved-game-reader` added above it |
| `tests/sim/saved-game-documents.mjs` | +9 −: the going-on run's campfire carries `emberMinutesLeft` and `embersUsed` |
| `tests/sim/former-names.test.mjs` | +1: `dishBelow` in the conditions register |

Totals: 10 files, 2083 insertions, 14 deletions.

## Checks run (each as command and exit code)

- `npm run build` through the queue (`python the shared test queue script -- npm run build`): **exit 0**.
- Focused tests, through the queue: `node --test --test-concurrency=2` on the 13 files of the slice's *Checks* list (`saved-game.test.mjs`, `saved-game-camp`, `-meal`, `-extracted-here`, `-made-here`, `-dish`, `enchanted-piece`, `furnace-walk`, `carried-versions`, `carried-fields-versions`, `carried-fields-39`, `former-names`, `carried-save`), plus `carried-fields.test.mjs`, which the slice's *Checks* do not name but which checks the current documents. Final run: **300 tests, 300 pass, 0 fail, exit 0**. Before my changes, on the base of the slice (the branch as handed over, same 13 files without `carried-fields.test.mjs`): 296 tests, 225 pass, 71 fail, exit 1.
- The 13 per-version field tests of the older versions, `carried-fields-26.test.mjs` to `carried-fields-38.test.mjs`, through the queue (they import the changed `carried-fields-fixture.mjs`): **13 of 13 pass, exit 0**.
- `npx prettier --write` on the ten changed files, then `npx prettier --check` on the same files: **exit 0** (the write changed only the layout of `saved-game-fixture.mjs` and `saved-game-documents.mjs`).
- `npx eslint` on the ten changed files: **exit 0**.
- `python -B .the-way/elements/common/foundation_check.py` after the commit: **exit 0**, output `0 errors`.
- Break check of the invariant test `carried-fields-39.test.mjs` (the one added with `invariant: saved-game-reader`): removed the row `game.awayReport` from `carried-fields-fixture.mjs`, ran the file through the queue: **exit 1**, the failure names `game.awayReport`, `game.awayReport.*` and its fields. Restored the file with `git checkout` (committed content): the same file then passed, **exit 0**.

Not run: the full gate `npm test` (the handoff forbids it on this computer; CI runs it on the pull request). The view tests that the merge report listed as failing (`tests/view/program-editor.test.mjs`, `tests/view/thing-pick.test.mjs`, `tests/view/action-suggestion.test.mjs`) are not in this slice's *Checks* and I did not run them; I did not check whether they are the save's failures or a later slice's.

Timings: the focused run took about 5 minutes (317 s in its last run); no check ran longer than 15 minutes.

## Own-work check

- Requirement most likely unmet: the current document must hold the things of this change (both dishes, the working dish of a map run and of the camp, the stream of cooking, embers of a campfire and of the camp, the condition `dishBelow`, both actions) and version 39 must load as carried with every field carried or named as passed over.
- Check: the focused run (300 of 300) and the 13 older field tests, plus the break check above. The test `every field of a full document of the current version is carried or listed as skipped` passes with the new rows, so every new field is either carried or listed as passed over, and the test `carried-versions` version-39 case passes.
- Gap I could see in my own document (see Choices): a map run's own campfire holds no embers in any document. The cooking skill is now held by Ula (round 2).

## Walkthrough

The change alters no behaviour a user sees in the running product: it changes tests and their fixtures only. No walk was done.

## Working copies

- `.runs/executor-12/main-fixture-39.mjs`: a copy of main's fixture at `459233816`, used to write `carried-document-39.mjs`. Removed.
- Logs and run scripts in `.runs/executor-12/` (`base-tests.log`, `run.log`, `run-older.log`, `break-39.log`, `restored-39.log`, `build.log`, `foundation.log`, `run-focus.sh`, `run-older.sh`). They are the agent's own run records, not working copies; they are kept.
- No worktree or clone was made.

## Other places that state what changed

Searched: `version 39`, `39 is the current`, `DOCUMENT`-version literals, `SAVED_GAME_VERSION`, the `carried-versions` header, the `carriedCamp` docstring, and the header of `carried-document-38.mjs`.

- Changed: `tests/sim/saved-game.test.mjs:322` (the comment naming 39 as current, now 40, with 39 and 38 refused); `tests/sim/carried-versions.test.mjs:1` (the header, now 24 to 39); `tests/sim/saved-game-fixture.mjs:70-76` (the header of `DOCUMENT`).
- Named, not changed:
  - `src/browser/sim/carried-save.ts`, the docstring of `carriedCamp`, which still does not name the embers and the working dish it passes over (the merge report's review-slice-10 minor 1). It is product code outside this slice's *Change* list; I did not edit it. The orchestrator must decide whether it comes back to this slice.
  - `tests/sim/saved-game-spells.test.mjs:355`, the label "the game of the current version held under version 39". The test asserts that version 39 is refused and still holds; the word "current" in the label is now a little misleading. Not changed.
  - `tests/sim/carried-document-38.mjs:3`, a header that says "before ... version 39". It is history and stays.
- No code was taken over, so no repeat was merged.

## Searches not found or unclear

- Which slice owns the three view tests in the merge report (`program-editor`, `thing-pick`, `action-suggestion`). The merge report says no owner was given in the handoff. I did not look.
- Whether `carriedCamp`'s docstring belongs to this slice: the plan's bullet lists it, the *Change* list does not.

## Reach beyond the dispatch

- `foundations/invariants.md:1078-1086`, `1428-1436` and `1438-1446` (the three named entries): read whole. No text change needed.
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-saved-game.md`: read whole.
- `tests/sim/saved-game.test.mjs:830-1167` (the documents built on the current one): not read. The failing tests in that range were fixed by the fixture changes; I did not read them.
- `src/browser/sim/camp-programs.ts`: read the camp action and condition lists, to see why a camp program cannot hold the cook rules (see Choices).
- `src/browser/sim/carried-team.ts:365-415` (how a character's skills are carried or named lost), read to find out why a skill of the mage was named lost.
- Did not read the Understanding rules or `tests/sim/carried-documents.mjs`; not needed.

## Choices made

1. **The cook rules are in map program 4, not in the camp program 5.** The camp lists `CAMP_ACTIONS` and `CAMP_CONDITIONS` in `src/browser/sim/data/camp-programs.ts` hold neither `cookDish`, `cookPot` nor `dishBelow`, so a camp program holding them is refused as shape. Way rejected: adding them to the camp program of the document, which makes the whole document refused. Cost if wrong: a map program is the only place the document shows the cook rules. Whether the camp should be able to cook through programs is a product question for the orchestrator, not for this slice.
2. **The `cooking` tree is in the Understanding list, after `eating`, not at the end.** Way rejected: at the end, which breaks the tail assertions of two existing tests (`slice(-7)` and `.at(-6)` in `saved-game.test.mjs`). Cost: none in the tests; the position is arbitrary, as the discovery order is data the load reads as it stands.
3. **The `cookDish` and `cookPot` actions are in the Understanding action list, before `tend`.** Same reason as 2 (the end of the list is asserted).
4. **Round 2 resolved this: the document has a cook, Ula, with `cooking` practice and a bought branch.** The earlier reason for leaving it out was that the carrying names a skill the archetype does not teach as lost (`carried-team.ts:365-415`), so `cooking` on the mage Ala lost the skill. A new fourth team member avoids changing Ala or Ewa.
5. **The map-run campfire of the current document holds no embers.** It is burning (`minutesLeft` 41), and a burning campfire must have 0 embers. Embers of a campfire are covered by `saved-game-dish.test.mjs` through its own construction, not by a document. The camp's embers are in `HEADQUARTERS` (12, used). Way rejected: an extinguished campfire with embers in the loop's run, which needs a tile that I did not check. Cost: the current document does not show a map-run campfire with embers.
6. **`DOCUMENT_OF_39` replaces `DOCUMENT` in the test that named version 39** (`saved-game-dish.test.mjs`, "a game of version 39 with the cook met..."). The test had a precondition `version === 39` on the current document, which can no longer hold. Its assertions are kept.
7. **The passed-over rows are added for the current documents, not for version 39 only.** The carrying passes over the camp's dish and embers and its cooking generator, and the map run's dish and generator. These rows are the list the plan asked for; the test `every field of a full document of the current version...` checks them.

## Unread material

- `tests/sim/saved-game.test.mjs:830-1167`: not read whole; the failing tests in that range now pass.
- `tests/sim/carried-document-37.mjs`: read the first 30 lines only, as a model of the frozen-document header.

## Problems as observed

- The current document lacks a map-run campfire with embers (choice 5); the saved-game-dish test covers it outside the document.
- The fields that the reader passes over for version 39 are checked by the field test; I did not capture a red run of the new version-39 carry test before its first pass, because I wrote it after the reader already carried the fields. The invariant break check above is the evidence instead.
