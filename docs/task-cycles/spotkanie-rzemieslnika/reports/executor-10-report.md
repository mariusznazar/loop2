# Executor report: slice 10, the saved shape of version 25

**Status:** done with concerns

## Commit

- `0b7b33d4` feat: :sparkles: hold the known archetypes, a map run's nature energy and its met figure in the saved game of version 25 (on the slice's base `66ef1391`; not pushed)

Added / removed lines per file:

| File | + | - |
|---|---|---|
| `balance/engine.mjs` | 1 | 0 |
| `src/browser/sim/data/archetypes.ts` | 10 | 4 |
| `src/browser/sim/data/revelations.ts` | 6 | 3 |
| `src/browser/sim/run.ts` | 7 | 0 |
| `src/browser/sim/saved-game.ts` | 21 | 1 |
| `src/browser/sim/types.ts` | 15 | 0 |
| `src/browser/sim/understanding.ts` | 26 | 5 |
| `tests/invariants/program_fixture.py` | 2 | 0 |
| `tests/sim/discovery.test.mjs` | 30 | 2 |
| `tests/sim/encounters.test.mjs` | 1 | 0 |
| `tests/sim/saved-game.test.mjs` | 50 | 4 |
| `tests/sim/understanding-fixture.mjs` | 12 | 4 |
| `tests/sim/understanding-order.test.mjs` | 13 | 10 |

Names later slices read: `Understanding.archetypes`; `MapRun.hasNatureEnergy`, `MapRun.figure: ArchetypeFigure | null` (`{ archetype, at }`, type in `types.ts`); `MapRunOptions.hasNatureEnergy` / `.figure`; `ArchetypeDef.revealedBy`; revealing event `{ kind: "met"; archetype: ArchetypeId }`.

## Concerns

1. **Point 11 of the task is only partly covered by this slice's Goal.** A document whose Understanding holds no archetype still loads (probe: `archetypes: []` gives `ok: true`), and neither the refusal of a character whose archetype the Understanding lacks nor the refusal of `createCharacter` is made. My Goal names only "an archetype the data lack or a repeated one", so I added none of the three, nor the sentences on D-213's exception (`guidelines/coding-saved-game.md`, the comment over `game`). If no later slice holds them, they are unassigned.
2. **What slice 20 still has to do for the meeting:** `newlyRevealed` returns `archetypes: []`. It must fill the list, and `happened` must push the `met` event. `sameRevelation`, `isEmpty` and `discover` already handle the sixth list and the archetype of the event; no test reaches the first two for archetypes yet.
3. **Passthrough of the two new options of `newMapRun`** (values other than the defaults, the figure copied) has no test until slices 12 and 20 pass them.
4. **D-128 against the slice's Goal.** D-128 says what reveals an archetype stands in the data of the map that places its figure; the Goal says the craftsman's data name the event of being met. I followed the Goal: the row of the archetype names the kind of event (it decides what a new game holds), and the place stays for the map data. The reviewer may want to compare the two.

## Checks

Red before the code:

- `npm test -- tests/sim/saved-game.test.mjs` with the current document at version 25 and the new fields: exit 1 (the version constant, the load of the current document and the refusal of version 24 among the failures). This is the failing run of `save-version`.
- `understanding-order`: `node --test tests/sim/understanding-order.test.mjs` with the built `discover` broken for a moment (the appended archetype list reversed): exit 1, 4 of 6 failed; restored: exit 0. A first mutation by sorting passed, since the held list `["craftsman", "elementalMage"]` is already in alphabetical order; it is in no order of the data.

After the code, on the committed tree unless noted:

- `npm run build`: exit 0
- `npm test -- <file>`, exit 0: `tests/sim/saved-game.test.mjs` (79 pass), `discovery` (67), `repertoire` (34), `understanding-order` (6), `actions` (35), `tests/invariants/test_simulation_isolation.py`, `tests/quality/test_function_and_file_size.py`
- `npm test -- <file>`, exit 0, run before the last edits of tests and a Prettier reformat of `understanding.ts`: `tests/sim/body`, `saved-game-suppression`, `saved-game-tiers`, `saved-game-spells-cast`, `tests/balance/engine`, `tests/balance/agreement`, `tests/view/scene-picture`
- `node --test tests/sim/*.test.mjs` (13:24:03-13:26:16): 1995 pass, 6 fail. One was `encounters.test.mjs` (fixed, then 30 pass alone); five are in the three files announced for slice 11. Run before the last edits.
- `node --test tests/view/*.test.mjs tests/balance/*.test.mjs` (13:27:11-13:29:26): 3192 pass, 0 fail
- `npx prettier --check` and `npx eslint` on the changed files: exit 0
- `ruff check` and `ruff format --check` on `program_fixture.py`: exit 0
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors

Left failing for slice 11, as announced (seen after the commit):

- `tests/sim/previous-programs.test.mjs:395` (25 !== 24) and `:1408` (the sweep does not reach `game.programs.1...condition.connective`; my guess is that it follows from the table of documents ending at version 24)
- `tests/sim/saved-game-pieces.test.mjs:281` (25 !== 24)
- `tests/sim/saved-game-spells.test.mjs:231` and `:617` (25 !== 24)

Not run: the full gate `npm test` and a `progression` measurement (limits of the human; the slice needs no pair of measurements). The direct `node --test` runs over `tests/sim`, `tests/view` and `tests/balance` were wider than focused checks; I ran them because `Understanding` and `MapRun` are read across most tests.

No check ran longer than 15 minutes.

## Own-work check

Requirement most likely unmet: the load must not ask the Understanding for the archetypes of a new game (point 11), while a new game holds the mage alone and there is no sixth count. Probe (`node` script: `savedGame` of `newGame()` with the list replaced, then `loadSavedGame`): new game `["elementalMage"]`, 5 counts; `["craftsman"]` and `["craftsman","elementalMage"]` load as they stand. Met. The same probe showed `[]` loading (concern 1).

## Walk

No behaviour a user sees changes: the new fields are saved and loaded, and no screen reads them. The one visible effect of the raise is that a save of version 24 is discarded, which `save-version` and D-206 give and the test of the document of version 24 holds.

## Choices, with the way rejected

- `hasNatureEnergy` and `figure` stand on `MapRun`, not on `RunCharacter`: the Goal says "a map run holds". Cost if wrong: a rename across slices 12 and 20.
- The event of being met names its archetype, as `gathered` names its item. Rejected: a bare `{ kind: "met" }`, which could not tell two archetypes apart.
- To break the type cycle the archetype event makes (`ArchetypeId` read from rows checked against a type that names it), `archetypes.ts` follows `skills.ts`: rows `as const`, then `ARCHETYPES = archetypes satisfies ...`; `ArchetypeDef.predispositions` became `readonly SkillId[]` for it. Rejected: `archetype: string` in the event, which drops the check of the identifier.
- The load checks the figure's tile against the map, as it does for a campfire. It does not compare the figure with the Understanding.
- The saved document of the test lists `["craftsman", "elementalMage"]`, in the current document, so that a sort or a demand for a leading mage would show.

## Adaptations of the plan

- Tests outside my *Change* edited, cause in the requirement (the sixth list): `tests/sim/discovery.test.mjs` (expected discoveries and Understandings written as literals gained the list), `tests/sim/encounters.test.mjs:643` (the same, one line), `tests/sim/understanding-order.test.mjs` (the invariant now names six lists; the sixth is held, carried and reversed with the others, and the cases that require growth keep the five).
- `tests/sim/saved-game.test.mjs` also got a case for the defaults of a started map run and crafted documents for the new fields.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` for "five lists" / "five other lists" / "version 24" / "pięć list", and by `rg` for "creatures:" literals.

- Changed: the comment of `withEmptyLists` in the fixture ("six lists"); the header of `understanding-order.test.mjs`; the comment over `NOT_SEEN` in `saved-game.test.mjs`; the comments of `newUnderstanding`, `sameRevelation` and `Revelation`.
- Named only, outside my *Change*: `src/browser/sim/knowledge-seen.ts:3` ("The five lengths of the lists of an Understanding" now means five of the six lists); `tests/sim/knowledge-seen.test.mjs:36` and `:97` ("its five lists", "all five lists").
- Named only, for slice 11: the comments "current version 24" at `tests/sim/saved-game-spells.test.mjs:230` and `tests/sim/previous-programs.test.mjs:458`.
- Unchanged on purpose: D-531 (five counted kinds, still true); view tests whose Understanding literals lack the sixth list pass as they are (`tests/view/knowledge-*.test.mjs`, `scene-picture`, `tutorial-*`).
- No code was taken over, so no repeat to merge.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-541, D-542, D-543 (found by searching for the meeting), to settle what "met" means against D-128.
- `src/browser/sim/data/items.ts` and `skills.ts`, parts: how the data break the same type cycle.
- `tests/sim/discovery.test.mjs`, `encounters.test.mjs`, `understanding-order.test.mjs`: their tests failed on the new list.

## Working copies

`.runs/executor-10/` in the worktree held edit scripts, logs, a probe and a backup of one built file; removed. No worktree or clone was made. The built files broken for the mutation runs were restored before later runs, and `npm run build` ran after.

**Unread material:** of `tests/sim/saved-game.test.mjs` I read the ranges around what I changed, not every range of the section's *Read* whole (`1-420` and `760-1080` in part). The decisions and invariants named were read whole.

**Searches not found or unclear:** which slice holds the other two refusals of point 11 and of `createCharacter` (concern 1); how D-128's place of "what reveals an archetype" meets the Goal's event in the archetype's data (concern 4).

## Appended: places changed after the orchestrator sent me back

Second commit `42297522` (docs: :memo: say that five counted lists of the Understanding have a count, now that it holds six), not pushed. Both files are changed outside my *Change*; this replaces their "Named only" entry above.

- `src/browser/sim/knowledge-seen.ts:3` (+1 -1): the comment now says "the five counted lists".
- `tests/sim/knowledge-seen.test.mjs:36` and `:97` (+2 -2): the two test titles say "five counted lists".

Checks: `npm test -- tests/sim/knowledge-seen.test.mjs` exit 0 (10 pass); `npx prettier --write` changed nothing; `npx eslint` on both files exit 0; `foundation_check.py` 0 errors.

Concern 1 is held, as the orchestrator states: slice 11 has the load's two refusals, slice 12 the refusal of `createCharacter`.
