# Return step: latarenka-na-uzycia

**Status:** done

Commit `26d390ef9` on `task/latarenka-na-uzycia`, over `0b374c7a8`; not pushed. `foundations/decisions.md` 4 added, 4 removed.

## What was corrected

Two pairs of examples still named parts that tests hold.

- **D-469.** The examples now cover only the marks on the data. Added pair, word for word:
  - complies: „Naostrz” and „Załataj” offering no lantern of the chest
  - violates: „Naostrz” giving a lantern uses back
- **D-476.** The examples now cover only „nothing else gives a piece”. Added pair, word for word:
  - complies: the clubs of the game all made by „Wytwórz — tłuk” and no creature or tile giving one
  - violates: a creature that leaves a club as loot in a map of the game

Neither changes a binding sentence. D-469 and D-476 go to the human at the merge as `the cycle's`.

No new settlement was written: every row of *Settlements to record* stands where the author's report names it (row 5 in the code), and no environment fact, glossary term, invariant or part of the map was needed. No external source carries the change.

## Parts and their checks

Binding sentences the change writes or alters. A test is named by its file.

- D-206, the carried list names the archetypes that left a tool: `carried-versions.test.mjs`.
- D-340, the break of a lantern reads „Latarenka pękła”: `lantern-fire.test.mjs`, `lantern-words.test.mjs`.
- D-451, the lighting with a lantern takes a use of it from the backpack: `flint.test.mjs`, `lantern-fire.test.mjs`.
- D-467, a lantern gives „{n}/20 użyć”: `lantern-words.test.mjs`; the backpack counting lanterns alone: unchecked, named in *Verification*.
- D-469, the lantern is a tool kept piece by piece with uses alone and no shortening: `data.test.mjs`, `pieces.test.mjs`, `extraction-tools.test.mjs`; the marks for repair, binding, sharpening and patching: unchecked, named.
- D-471, the uses of a lantern are fixed and the same for every new one: `lantern.test.mjs`.
- D-476, a piece given besides making only as the first tool: `first-tools.test.mjs`; no other way of winning: unchecked, named.
- D-541, each figure its tool, once, and nothing to a game that knows it: `first-tools.test.mjs`; no room, not then and not later: `first-tools.test.mjs`; no maker: `first-tools.test.mjs`.
- D-560, one use leaves with the sticks, an interrupted lighting takes neither: `lantern-fire.test.mjs`.
- D-1016, made by the mage and lights while it has uses: `lantern.test.mjs`; 20 uses, one for each lighting on a map and at the camp, none by time: `camp-lantern.test.mjs`, `lantern-fire.test.mjs`; neither chance, level nor branch changes the uses: `lantern-words.test.mjs`, `lantern.test.mjs`.
- D-121, the list of decisions that say what the meetings give now names D-1110: a reference, no behaviour of its own; `none`.
- D-1019, the window names the left tool only where it arrived and says where the next comes from: `tutorial-archetype-window.test.mjs`, `hints.test.mjs`.
- D-1110, the meeting of the craftsman brings the flint, both „Skrzesaj” and their tree, also with a full chest: `first-tools.test.mjs`, `carried-versions.test.mjs`.
- D-1111, the price names the use of the lantern: `program-editor.test.mjs`.
- Invariants the change took away: `none`.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn.
- `git diff --check`: nothing.
- No build or test run: only two *Verification* pairs changed.

## Other places that state what changed

Searched by the names the code adds (`firstTool`, `toolsLeftBy`, `renewedFrom`, `whereToolLeft`, `withFirstTools`, `lightingToolUsed`, `flintUsed`, „first tool”, „no maker”) and by words on a burning lantern, in the foundation, `src`, `tests`, `scripts`, `guidelines`, `balance` and `.claude`. Nothing found states the old behaviour as holding today. Only named: the comment at `tests/sim/lantern-fire.test.mjs:152`, which says what the minutes did before to explain what the test catches; the comment of `carriedPiece` in `carried-team.ts` cites D-1016 for the renewal, which D-1016 gives only through the 20 uses of a new lantern (the renewal itself is row 5, written in the code).

## For the orchestrator

- `origin/main` has moved past the base (`9095da09d`, pull requests 302 and 303). Its `SAVED_GAME_VERSION` is still 41, so 42 does not collide. The branch is not merged with it.

**Unread material:** none of what this dispatch names; `foundation_step.md` was read in its first part for this step and its rest earlier in this session.

**Searches not found or unclear:** none.

**Working copies:** `.runs/author/` removed.
