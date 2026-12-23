# Executor-17 report — slice 17: the reference programs of the mage make no weapon, tool, clothing, rope or carrier

**Status:** done with concerns

- Concern 1: `tests/balance/pieces.test.mjs` fails 2 of 10 tests (exit 1). Both fail the same way on the slice base `5cf3fbc6`, so they are not this slice's fault (see "Failing checks").
- Concern 2: two choices and one stale-looking need are listed under "Questions" for the orchestrator.

**Commit:** `270030d3` on `task/wytwarzanie-rzemieslnika` (one commit, seven files, 86 insertions, 116 deletions).

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/sim/reference-programs.mjs` | 35 | 84 |
| `tests/sim/dead-zone-program.test.mjs` | 15 | 6 |
| `tests/balance/agreement.test.mjs` | 24 | 14 |
| `tests/balance/pieces.test.mjs` | 1 | 1 |
| `.claude/skills/loop2-balance/SKILL.md` | 5 | 5 |
| `.agents/skills/loop2-balance/SKILL.md` | 5 | 5 |
| `AGENTS.md` | 1 | 1 |

Both skill copies are identical (`git diff --no-index` prints nothing).

## What changed

Programs in `tests/sim/reference-programs.mjs`:

- `ravineClub`: take is now `club 2` in place of `stone 2`. The group "Narzędzia" (craft club, craft rope) is removed. Fibre gathering stays. Comment rewritten.
- `deadZoneClubAndBandages`: take is now `club 2` in place of `stone 2`. The craft rules for club and rope are removed from "Narzędzia". The fibre gathering rules stay. Comment rewritten.
- `slopeToporekKeeper`: take is now `stoneHatchet 1, stick 8, berry 4` in place of `fiber 3, stick 8, berry 4`. The group "Narzędzia" (craft rope, craft hatchet) is removed entirely. Comment rewritten.
- `stoneCarrier()` (used by `slopeStoneCarrier` and `slopeBandages`): take loses `fiber 3`. Bring loses `club 1`. The group "Tłuk" (craft club, craft rope) is removed. `slopeStoneCarrier`'s comment is rewritten. The club leaves "Wynieś" in both programs.
- `forestClearcutMaker` and `forestClearcut2Bandages`: bring is `wolfHide 4` in place of `hideCarrier 1, leatherTunic 1`. The groups "Nosidło" and "Kaftan" are removed from `clearcutMakerGroups`. No "Wyrzuć — skóra wilka" rule was added. Comments rewritten.
- `forestLairClub`: comment says the club it wears is made by no program; the balance instrument makes it from the stock's ingredients (D-477). The take list is unchanged.

Tests:

- `tests/sim/dead-zone-program.test.mjs`: the chest holds two clubs (`chest: {club: 2}` plus `chestPieces` of two clubs with the kind's numbers 12 and 20, literal). The second test is renamed to "takes a club from the chest and strikes with it", and its assertion is unchanged. Prettier re-wrapped my new constant.
- `tests/balance/agreement.test.mjs`: the Las — jar case uses `chest: {club: 2, ...}` with literal `chestPieces`, and its precondition text is changed. The Zbocze toporek case uses `chest: {stoneHatchet: 1, ...}` with one literal toporek piece (`shortening 4, uses 30`, wear 0), and its precondition text is changed.
- `tests/balance/pieces.test.mjs`: the struck-club sweep uses `chest: {club: 2, ...}`.

Skills and `AGENTS.md`:

- Both balance skill copies: "(the club of Zbocze)" becomes "(the bandage of Las — wyręb II)". The sentence "This is how the club, which no map lays, reaches a take list…" becomes "This is how the bandage, which no map lays, reaches a take list that asks for it: the best program of Las — wyręb II makes it of the moss of its map and brings it out, and its supplier fills the chest with the berries and sticks that program takes."
- Both skill copies and `AGENTS.md`: the list of decisions gains D-562, now "(D-379, D-495, D-496, D-497, D-498, D-562)".

## Checks

Each run went through `npm test -- <file>`, one at a time, in the worktree after the edits, before the commit.

- `tests/sim/dead-zone-program.test.mjs`: exit 0.
- `tests/balance/agreement.test.mjs`: exit 0.
- `tests/balance/pieces.test.mjs`: exit 1. Failing: "the stock the mode progression brings out holds the pieces its manual runs made, with their numbers and wear, beside the counts" (`AssertionError: the stocker brings a club out within 20 runs`), and "a program measured after a stock starts each map run with the pieces of that stock in its backpack" (`false !== true` at line 284). Both fail identically on the base `5cf3fbc6`, run in a base copy: exit 1, same two tests, same 8 passes.
- `tests/sim/acceptance.test.mjs`: exit 0.
- `tests/sim/judging.test.mjs`: exit 0.
- `tests/sim/weapon-wear-runs.test.mjs`: exit 0.
- `tests/view/judging-cache-gear.test.mjs`: exit 0.
- `git diff --no-index .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md`: prints nothing, exit 0.
- `npx prettier --check` on the four changed `.mjs` test or reference files: passes (after `prettier --write` of two files, the only change being my constant's wrap).
- `npx eslint` on the same four files: exit 0.

Not run:

- `tests/balance/progression-character.test.mjs` and `progression-feed.test.mjs`: stay red until slice 19, as the slice says. Not run.
- No balance measurement, as the slice says (slice 40 does it).
- `npm test -- tests/sim/content-identifiers.test.mjs` and `npm test -- tests/sim/rules.test.mjs`: not run, because no TypeScript under `src/browser/` changed.
- The full `npm test`: not run, as the human's words say.

## Failing checks

`tests/balance/pieces.test.mjs` fails two tests on the base as well. Both use `STOCKER`, a test-local program with an overlay club recipe (stick 1, 15 minutes) and a "Tłuk" group that crafts the club. In 20 manual runs it never brings a club out. This slice does not change `STOCKER`, `forestBest`, the overlay or any `src/` file, so I attribute the failure to something already on the base. I did not verify the cause. A guess: the club's `revealedBy` is "gathered stone", and forestEdge lays no stone. Left as is, per `slice.md` (a test that fails on the base is reported, not made to pass outside the slice).

## Questions

1. Should the `STOCKER` in `pieces.test.mjs` be re-based? It is a test-local program that makes a club by crafting; the slice's words "make their piece another way" might cover it. Recommendation: leave it as is. The two failures are pre-existing, and re-basing it needs a cause I have not verified.
2. `REFERENCE_PROGRAM_NEEDS` still lists `secondSkin` for `forestClearcutMaker` and `forestClearcut2Bandages`, and for the Zbocze programs that wear the carrier. Crafting the carrier and the tunic is no longer in those programs, so `secondSkin` may now be stale. Recommendation: keep it. The slice does not list the needs, and I could not verify whether `secondSkin` gates wearing.
3. The group "Narzędzia" stays in `deadZoneClubAndBandages` with fibre gathering only. Recommendation: keep the name, since the slice says the remaining rules stay. Renaming it would be a separate edit.

## Choices

- Group "Narzędzia" kept in `deadZoneClubAndBandages`, removed from `ravineClub` and `slopeToporekKeeper`. Rejected: renaming it to "Zapasy", which would duplicate a group name. Cost if wrong: a misleading label, no behaviour change.
- The agreement test's game-side chest pieces are literal constants, not `piecesOfKinds` from `balance/engine.mjs`. Rejected: deriving them with the code under test, which would hide a piece-number mismatch. Cost if wrong: none seen; the test compares both sides and passes.
- The bandage example in the skill names "Las — wyręb II" as the maker. Rejected: "the bandage" alone, which does not say which map makes it.

## Working copies

- Base copy `.runs/executor-17/base` at `5cf3fbc6`, with `.the-way` cloned at the pinned `49639a42` and a directory junction for `node_modules`. Removed: the junction was removed with `Delete()`, which removes the link only (the real `node_modules` is intact), then `git worktree remove --force` and `git worktree prune`. It is no longer in `git worktree list`.
- Test logs are kept in `.runs/executor-17/logs/` in the worktree.

## Mistake to know about

Early on I made the first two test-file edits (`agreement.test.mjs`, `pieces.test.mjs`) in the main checkout `the main checkout of the repository`, not in the worktree. I found this from `git status`. I saved the diff to a scratch patch, reverted those two files in the main checkout with `git checkout --`, and applied the patch in the worktree. The main checkout was clean before those two edits and is clean now. No other file in it was touched. Nothing else was touched there.

## Other places that state what changed

Search: `git ls-files` over the repo (excluding `.the-way`) with `rg -i` for "makes a club", "makes the club", "makes a toporek", "makes it of", "makes the rope", "makes a rope", "the club of Zbocze", "tłuk ze Zbocza", "tłuk dla", "kaftan ze skóry", "nosidło ze skóry".

- Changed: the two balance skill copies, `AGENTS.md`, the comments and programs above, and the three tests.
- Not changed, named: `tests/balance/progression-feed.test.mjs:276` and `:332`. Fake programs of that file, not reference programs. Their comments say a forge makes the club from fibre, which is still their own test program.
- Not changed, named: `tests/sim/carried-versions.test.mjs:145`. A comment about the craftsman's skill "Tłuk i sznur", which is a skill, not a program.
- Not changed, named: `.claude/skills/loop2-balance/SKILL.md`, the sentence "such as `ravineClub` and `forestSettledWrap`, stay as they are" (around line 347). It says the older programs are not rebuilt on the base-program rule. `ravineClub` is now changed, so the sentence is still true of its structure, but the orchestrator may want to check it.
- Not changed, named: `foundations/decisions.md` D-477 mentions "the club of Zbocze" in its text. It is a foundation entry, outside my *Change*, and it describes a past rule with the same mechanism, so I left it.

## Unread material

- `guidelines/coding.md`: I read it through about line 300 of 511 before my output truncated. The rest (size rules, the remaining kinds of code) is unread. None of it bears on a test data change, to my reading.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`: read whole.
- `guidelines/testing.md`: read lines 1–160 and 282–563 as the handoff names. Lines 161–281 were not named and not read.
- `task.md`, `plan.md`: not opened; the handoff's copied passages were used, as instructed.

## Searches not found or unclear

- Cause of the two `pieces.test.mjs` failures on the base: not found. Looked at `revealedBy` for club in `items.ts` and at `makeState` in `balance/engine.mjs`. Did not trace the run further.

## Reaches beyond the dispatch

- Read `src/browser/sim/data/items.ts` around the club and stoneHatchet rows (for `revealedBy`, `keeping`, the tool numbers 4 and 30): to derive the literal chest pieces for the tests.
- Read `balance/engine.mjs` lines 98–135 (the chest-pieces derivation): to decide the literal-constant approach.
- Read `src/browser/sim/landing.ts` lines 150–160 by grep only (the craft rule reads the backpack).

## Problems as observed

- The two `pieces.test.mjs` failures, described under "Failing checks", are the only red result of this slice's checks. Their cause is unverified.
- No measurement was run, so whether the changed programs still solve their maps is unknown until slice 40.
