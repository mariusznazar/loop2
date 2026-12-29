# Fix of the Minor findings of the review of the whole change

**Status:** done with concerns (finding 6 is fixed another way than the finding proposed).

## Commits

| Commit | What |
|---|---|
| f571b4f66 | `test:` one fixture for the craftsman of the furnace maps (finding 7) |
| 014b32103 | `test:` sharpening and the first map's program on „Zbocze — długi stok” (finding 3) |
| ef118d21c | `fix(simulation):` type check of the worn rows, two comments (findings 4, 5, 6) |
| c30800ae2 | `fix(simulation):` „Ostrzenie” names the iron pickaxe (finding 8) |
| cc74f136a | `docs:` D-959 and D-995 (findings 1, 2) |

Files (`ff1822fa3..HEAD`, 250 added, 279 removed): `foundations/decisions.md` (10 lines), `src/browser/sim/data/branches-of-making.ts` (2), `src/browser/sim/data/items.ts` (22), `src/browser/sim/extraction.ts` (2), `src/browser/sim/saved-game.ts` (3), `tests/sim/furnace-fixture.mjs` (new, 78), `tests/sim/furnace-forge.test.mjs` (78), `tests/sim/furnace-long-slope.test.mjs` (129), `tests/sim/furnace-program.test.mjs` (85), `tests/sim/iron-pickaxe-ore.test.mjs` (68), `tests/sim/mending.test.mjs` (2), `tests/sim/reference-programs.mjs` (48), `tests/view/character-skills.test.mjs` (2).

## Findings

1. **Fixed.** D-959's *Rationale* gained one „Accepted with it too” sentence with the outcome (about 50 against 49 of 100 on „Zbocze — stary piec” with „Bogata żyła”, maker of the fourth level). The numbers are the reviewer's; I did not run the 500- and 2000-seed measurements again. No number of the game changed (Q10).
2. **Fixed.** D-959's *Verification* now names what is left unchecked after the lines `decision:`, those of finding 3 included. D-995's *Verification* no longer says the branches are unchecked. Its pair of examples concerned that part, which tests hold, so I replaced it with a pair for the part still unchecked (the numbers standing in the data).
3. **Fixed.** Two tests in `furnace-long-slope.test.mjs`, one per pickaxe, seeds 1-60: sharpening against the same program without it, against a program that makes new pickaxes in as many places of the backpack, and the first map's program with only the number of swords changed. Results when passing: pickaxe 36 / 0 / 23 / 0; iron pickaxe 36 / 0 / 26 / 0. The two tests take about 100 s together.
4. **Fixed.** The sentence listing what the version added is gone from the comment of `SAVED_GAME_VERSION`.
5. **Fixed.** The comment of `toolInHand` speaks of the tools of extraction.
6. **Fixed, not as proposed.** `ItemRow` cannot be imported into `items-worn.ts` without the two files using each other's definitions (type cycle; WAY-365 counts types), and it depends on `ItemDef` and `ItemId`, so moving it out is a large move. Instead `items.ts` checks the spread value: `WORN_ITEMS satisfies KnownKeys<…>`. Seen: an unknown key at the top of a row, inside `clothing` and inside `recipe.uses` each gives one `error TS` in `npm run typecheck`; without them, none.
7. **Fixed.** `craftsmanGame` in `tests/sim/furnace-fixture.mjs` holds the set-up for the four files. `furnace-program` now sets the gear directly instead of through `putOnPiece`; its five seeds pass as before.
8. **Fixed.** „…toporka, 20 kilofa i żelaznego kilofa.”, with the two tests that quote the sentence.
9. **Fixed (seen failing now).**
   - `iron-pickaxe-ore.test.mjs`: with `sharpen.wear` of both pickaxes set to 1, 7 of 9 cases failed (e.g. „0 with sharpening, 3 without, of 60”); the two `slopeFurnace` cases that passed failed with `wear: 0` („0 / 0”, „3 / 3”).
   - `scene-prop-changes.test.mjs` (commit 90daf0da): with the stock filter of the props in `scene-picture.ts` replaced by `() => true`, the long-slope test failed with an assertion (line 68).
   - The new tests of finding 3: with `wear: 1`, both failed with „0 sharpening, 0 without, of 60”.
   - All breaks were restored, the game rebuilt, `git status` clean.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/sim/furnace-long-slope.test.mjs` (first run of the new tests) | 0 |
| `node --test --test-concurrency=2` on `iron-pickaxe-ore`, `furnace-long-slope`, `furnace-forge`, `furnace-program`, `furnace-tree`, `reforge`, `furnace-maps-two`, `mending`, `character-skills`, `scene-prop-changes`, `extraction`, `saved-game`, `data` (through heavy.py, after a build) | 0, 314 of 314 |
| `node --test tests/sim/rules.test.mjs` | 6 pass |
| `npm run typecheck` | 0 errors |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `node tests/quality/eslint-size-rules.mjs` | nothing over a threshold |
| Prettier and ESLint on the changed code and test files | clean |

Not run: the full `npm test` and `tests/quality` (per the handoff). `tests/sim/furnace-fixture.mjs` was `git add`ed before the checks. No command of mine is queued or running; no command ran over 15 minutes.

## Own-work check

The requirement most at risk: moving the set-up into the fixture must not change what the four test files measure, and the refactor of `longSlopeSwords` must leave the two reference programs as they were. Check: the two programs compared as JSON before and after (equal); the four files pass with their seeds.

## Choices

- The program that makes new pickaxes is a variant of `longSlopeSwords` (`slopeLongNewPickaxes`), not registered in `REFERENCE_PROGRAMS`, so the count of programs in the balance skill stands. Rejected: the generator of slice 17's probes, a second copy of the whole program. Cost if wrong: the variant solves 23 and 26 of 60 against 36, and a better remaking program may exist; the test holds the comparison with this one.
- The bound for the first map's program is measured with the character of the long slope (its branches and gear), and with one rope, as „only the number of swords changed” reads. It solves 0 of 60, as slice 17 found with two ropes too.
- Seeds 1-60, the same as `iron-pickaxe-ore`.

## Reaches beyond the dispatch

- `.runs/…/reports/executor-17-report.md`, `executor-19-report.md`, `executor-18-report.md`, `executor-17-probes/`, `executor-18-measure.mjs`, `cycle.md` (Q10): the measurements behind findings 1, 3 and 9.

## Defects left uncorrected

none

## Other places that state what changed

- „20 kilofa” / the description of „Ostrzenie”: searched all tracked files outside `.the-way`; three places (`branches-of-making.ts`, `mending.test.mjs`, `character-skills.test.mjs`), all changed.
- D-959, D-995: the changes are in the fields *Verification* and *Rationale*; no binding sentence changed.
- Code taken over: the set-up of the craftsman (merged into the fixture, four files).

## Unread material

- `plan.md`: read lines 1-80 (entries and slices 1-6).
- `task-cycle/change/walkthrough.md`, `ui_check.md`: not read, as a fix reports no walk.

## Searches not found or unclear

none
