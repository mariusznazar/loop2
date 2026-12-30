# Report of the fix — review of the whole change

- **Status:** `done`
- Range from the reviewed head `773dc485a`:
  - `b82015d35` fix: :bookmark: give the saved game with the things of „Idź” version 46
  - `bd8b07a63` fix: :bug: keep a field of „Idź” as high as its button and settle its frame

| File | Lines |
|---|---|
| `foundations/decisions.md` | +6 −6 |
| `guidelines/styleguide-browser-view.md` | +1 −1 |
| `src/browser/program-panel.css` | +13 −5 |
| `src/browser/sim/saved-game.ts` | +1 −1 |
| `src/browser/view/rule-pick.tsx` | +3 −2 |
| `tests/sim/carried-fields-versions.test.mjs` | +2 −13 |
| `tests/sim/saved-game-dish.test.mjs` | +1 −1 |
| `tests/sim/saved-game-fixture.mjs` | +2 −2 |
| `tests/sim/saved-game-functions.test.mjs` | +3 −3 |
| `tests/sim/saved-game-pieces.test.mjs` | +1 −1 |
| `tests/sim/saved-game-spells.test.mjs` | +3 −3 |
| `tests/sim/saved-game.test.mjs` | +2 −2 |
| `tests/sim/walk-things.test.mjs` | +1 −1 |
| `tests/view/walk-fields.test.mjs` | +12 −7 |

## Findings

1. **D-1232 and „robi to {archetyp}” (blocking): fixed by naming it unchecked.** The reviewer is right: every archetype teaches „Idź” today, so no state of the game reaches that branch. *Verification* of D-1232 now says so, with a complying and a violating example. The case is renamed to what it holds, "each thing of another field stands with „już na liście”, whatever the map says of it", cites only that part of the sentence, and has a precondition that the list holds things the map has and things it lacks. Rejected: a repertoire made for the test, which would test a state the game cannot have. The code is unchanged: it has the order the task asks for.
2. **Citation of D-547: fixed.** The case of the reader cites the first sentence of D-547.
3. **The long comment in `rule-pick.tsx`: fixed.** Wrapped, and the sentence names the targets and the fields.
4. **The frame in `accent`: fixed.** D-1232 says in its binding text that the marked field is framed in `accent`, twice as thick as the others, and carries `narrows D-499`; the reason stands in its *Rationale*. The styleguide and the stylesheet no longer cite D-499 for the frame.
5. **The height of a field: fixed.** The frame now lies over the buttons and takes no room. Measured in the browser: field and button 40 px both at 1280 × 720, 48 px both at 360 × 740.

## The version of the saved game: 46

Commit "give the saved game with the things of „Idź” version 46", at the orchestrator's binding instruction, which rests on an answer of the day's advisor and not on Mariusz's own word.

- **Searched:** the number 47 in every file this change touches, and "version 46/47" and „wersja 46/47” in every file git tracks outside `.the-way`.
- **Changed:** `SAVED_GAME_VERSION` in `src/browser/sim/saved-game.ts`; the version in `saved-game-fixture.mjs` (2 places), `saved-game.test.mjs`, `saved-game-dish`, `-functions`, `-pieces` and `-spells.test.mjs`, comments included; `carried-fields-versions.test.mjs` is back to its wording on main, with no `WRITTEN_BY_NONE`.
- **Left:** no foundation entry and no guideline states the number. The other hits of 47 are minutes, sizes of pictures and D-47.
- The section "What rests on version 45 being the previous one" of `author-report.md` is outdated: this change follows 45 directly, and the combat task, which merges second with 47, needs a document of version 46.

## Checks

| Command | Exit | Result |
|---|---|---|
| heavy: `node --test --test-concurrency=2` on `carried-fields-versions`, `saved-game`, `-dish`, `-functions`, `-pieces`, `-spells`, `carried-versions`, `carried-save`, `carried-fields-45` (`tests/sim/`), at version 46 | 0 | 334 pass |
| `node --test tests/view/walk-fields.test.mjs tests/sim/walk-things.test.mjs tests/view/rule-pick-view.test.mjs` | 0 | 44 pass |
| `node --test tests/view/walk-fields.test.mjs` with the reason of the map put before „już na liście” in `rule-picks.ts` | 1 | the renamed case and the case of a click fail, as they are to; source restored |
| `test_guideline_tables`, `test_styleguide_length` | 0 | pass |
| `npm run -s typecheck`, eslint and prettier on the changed files | 0 | clean |
| `foundation_check.py`, `check_instructions.py` | 0 | 0 errors |
| browser, both layouts: sizes, touch at the edges of each button, `phone-measure.js` | – | every button takes touch on 48 × 48 px or more at 360 × 740, nothing scrolls to the side |

Not run: the whole `npm test`, `tests/browser/` and `tests/invariants/`, left to CI; `carried-fields.test.mjs` and the sweeps at version 46, which last ran at 47, where only the number differed.

Screenshots after the fix:

![Computer layout](https://github.com/mariusznazar/screenshots/blob/64051d98f162721e7607d9c0cf604ac43e165a35/loop2/idz-z-kilkoma-rzeczami/pola-komputer-po-poprawce.png?raw=true)
![Phone layout](https://github.com/mariusznazar/screenshots/blob/64051d98f162721e7607d9c0cf604ac43e165a35/loop2/idz-z-kilkoma-rzeczami/pola-telefon-po-poprawce.png?raw=true)

## Working copies

`.runs/author/` (scripts, logs, screenshots and a clone of the screenshots repository), `.playwright-cli/` and `.runs/local-start/`, all in the worktree, all removed. The local start is stopped, the browser closed.

**Reaches beyond the dispatch:** none.

**Other places that state what changed:** for the version, as above. For the frame: `guidelines/styleguide-browser-view.md`, changed.

**Defects left uncorrected:** none

**Unread material:** none

**Searches not found or unclear:** none
