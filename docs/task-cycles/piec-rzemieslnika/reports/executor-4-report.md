# Report: executor of slice 4 — saved game version 35 with the furnace

- **Status:** done with concerns

## Concerns

1. The plan's "embers at most 60" is a comparison with a limit of the data. D-386 says the simulation keeps the limits of the balance data at the move and not the load, and `guidelines/coding-saved-game.md` says the load loads a well-formed state over a limit as it stands. I implemented the plan's words, with `FURNACE.emberMinutes` (60, D-995) and not a literal 60. Cost: a retune of the embers downward makes the load refuse a save of the same version that the game itself wrote (the reader then carries it and ends its runs). Recommendation if the review holds D-386 over the plan: drop the upper bound and keep "0 while the furnace burns"; one line of `furnace()` in `src/browser/sim/saved-game.ts` and one clause of the guideline. The same holds more weakly for the furnace's tile, which the plan asks to be the tile of the map's data: a map that moves or gains a furnace without a raise of the version refuses saves made before it.
2. No permanent test refuses a wrong furnace on a map that holds one (other tile, embers over the bound, embers while burning, negative or fractional minutes, null). The plan gives the lit round trip to slice 27 and the refusals on a map without a furnace to slice 5; I found no slice that holds these refusals. I checked them once with `reports/executor-4-probe.mjs` (below). Recommendation: slice 27 adds them.
3. A later slice whose action lights or rekindles a furnace at embers must set `emberMinutesLeft` to 0, else the load refuses the game's own save.

## Commits and files

- `6f82141d` feat: :sparkles: save the furnace of a map run in saved game version 35

| File | + | - |
| --- | --- | --- |
| `guidelines/coding-saved-game.md` | 5 | 2 |
| `src/browser/sim/saved-game.ts` | 27 | 19 |
| `tests/sim/carried-document-34.mjs` | 2768 | 0 |
| `tests/sim/carried-fields.test.mjs` | 9 | 2 |
| `tests/sim/carried-versions.test.mjs` | 24 | 5 |
| `tests/sim/saved-game-fixture.mjs` | 6 | 7 |
| `tests/sim/saved-game-pieces.test.mjs` | 2 | 2 (outside Change) |
| `tests/sim/saved-game-spells.test.mjs` | 8 | 3 (outside Change) |

Changed invariant tests: `carried-versions.test.mjs` (the version 34 test and the document in the three lists of older versions), `carried-fields.test.mjs` (the two `furnace` fields skipped and empty in every save, the version 34 document), `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs` (current version 34 -> 35, and 34 added among the refused versions). Cause of each: the requirement, version 35.

`tests/sim/carried-document-34.mjs` is `DOCUMENT` of the fixture at `3bbc8265`, the merge base with `main` (version 34, no `furnace` key; the branch's base already had `furnace: null`, which no released version 34 save holds). Written by a script and formatted with Prettier; compared deeply equal to that `DOCUMENT`.

The comment over `DOCUMENT` in the fixture now says that version 35 is raised once and that the document may be rewritten under it until the change reaches a server, so later slices add their keys without a further raise.

## Checks

| Command | Exit |
| --- | --- |
| `npm test -- tests/sim/carried-versions.test.mjs` before the code (first failing test) | 1: the version 34 document loaded (`ok: true`, expected `version`), and two cases over the list of older versions failed |
| `npm test -- tests/sim/carried-versions.test.mjs` after | 0 (51 pass) |
| `npm test -- tests/sim/carried-fields.test.mjs` | 0 (11 pass, about 12.6 min) |
| `npm test -- tests/sim/carried-save.test.mjs` | 0 (51 pass) |
| `node --test` on furnace, saved-game, saved-game-admitted, -archetypes, -meal, -suppression, -tiers, -made-here, -extracted-here, -spells-cast, former-names, carried-team, -programs, -outings, -trees, -decisions, -combat-set | 0 each |
| `node --test` on saved-game-pieces and saved-game-spells, after the code | 1 each (`35 !== 34`); after their update 0 |
| `node --test tests/sim/carried-versions.test.mjs tests/sim/furnace.test.mjs`, at the end | 0 (59 pass) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| ESLint on the changed code and test files; Prettier check of `src` and `tests/sim` | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 reports |

`tests/sim/saved-game.test.mjs`, announced as left failing until slice 5, passes: it takes its document and version from the fixture. Slice 5 still has its own content to add.

Not run: the full suite (the cycle's run); no walk (slice 27 walks the whole change).

## Own-work check

The requirement most likely unmet: the branch of the strict load for a map with a furnace, which no map of the game reaches. Check: `node .runs/executor-4/probe.mjs` (kept as `reports/executor-4-probe.mjs`; its imports are relative to a directory two levels under the worktree root), which puts a furnace on the maps of the fixture's runs in memory. Result: null on such a map `shape`; cold, lit with 90 minutes, embers 60 load as given; embers 61, embers while burning, negative minutes or embers, half a minute, another tile `shape`; on a map without a furnace null loads, an object and an absent key are `shape`.

## Choices

- `mapRunFields` (absent or null) is removed and `furnace` is one of `MAP_RUN_KEYS`. Rejected: keeping the helper; it admitted a current document without the key.
- The two furnace fields stand in `EMPTY_IN_EVERY_SAVE` of the fields test until a map holds a furnace; the slice that adds the map must take them out, or decide how the fields test covers them. Rejected: a made-up document with a furnace, which no map of the game admits.
- The furnace-refusal tests on a map without a furnace are left to slice 5, whose goal holds them. Rejected: a second copy here.

## Walk

No walk: the plan gives the walk of the whole change to slice 27. A user sees of this slice only the existing carrying of an older save (D-206, D-546).

## Reach beyond the dispatch

- `plan.md`: searched for `saved-game-spells`, `saved-game-pieces`, `walk`, to see whether another slice holds them; read the matched lines, those of slice 5 among them.
- D-386, D-994, D-995 in `foundations/decisions.md`: to check the bounds of the furnace's numbers.
- `tests/sim/furnace.test.mjs` (first 50 lines), `saved-game-documents.mjs` (first 60), `carried-save.ts` passages on the version.

## Working copies

`.runs/executor-4/` (the fixture of `3bbc8265`, the generating and editing scripts, the probe, test logs): removed.

## Other places that state what changed

Searched: "version/wersja 33|34|35", `SAVED_GAME_VERSION, <n>`, "versions N to M", `mapRunFields`, "absent or null", with `.the-way` left out. Changed: the headers of the two carried test files, the fixture's comment, the comment on `MAP_RUN_KEYS`, the two paragraphs of the guideline on what the load reads and on agreeing fields; outside Change the version in `saved-game-pieces.test.mjs:283` with its list, and `saved-game-spells.test.mjs` at the comment, the two assertions and the list of refused versions (no slice of the plan names these files and they failed on the change). The rest (`carried-decisions.test.mjs` on version 33) speaks of an old version and stays.

## Unread material

Nothing the dispatch names was left unread; `plan.md` and `task.md` only in the parts named above and in the handoff. Of the files I changed, `src/browser/sim/saved-game.ts` and `guidelines/coding-saved-game.md` were read whole; `carried-versions.test.mjs` (705 lines), `saved-game-fixture.mjs` (2351), `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs` only in the passages the change touches, found by search; `carried-fields.test.mjs` whole.

## Searches not found or unclear

None.
