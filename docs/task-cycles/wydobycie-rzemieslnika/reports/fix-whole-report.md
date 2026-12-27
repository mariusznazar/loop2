# Fix of the findings of the review of the whole change

**Status:** done

## Findings

| Finding | Verdict | What changed; the check that shows it |
| --- | --- | --- |
| I1 | fixed | `prettier --write` on `tests/sim/kept-out-items.test.mjs`. `test_quality_invariants.py` passes. |
| Minor 1 | fixed | New case in `tests/sim/extraction.test.mjs`: after a hit, a tile with 3 ores and a tile with none keep their stock. Seen failing with `taken > 0` in place of `tile === here && taken > 0` in the built code. |
| Minor 3 | fixed | The eight comments no longer say that no map holds, lays or asks for ore. A search for "no map ... holds/lays/asks" over `tests`, `src`, `scripts`, `balance` showed no further such statement about ore. |
| Minor 4 | fixed | `end-window-lines.test.mjs`: "the last of those it opens". |
| Minor 5 | fixed | `program.ts`: D-953 for the uses of the pickaxe; D-953, D-954 for the break. |
| Minor 6 | fixed | The comment in `simulation-randomness.test.mjs` is narrowed to "starts differently in two map runs of one seed, or from the stream of another kind of draw". The dependence on the seed is held in `saved-game-pieces.test.mjs` (review of slice 3). |
| Minor 7 | fixed | The comment of `pieceNumberBonusOf` speaks of the fixed numbers. |
| Minor 8 | fixed | The three `decision:` lines of D-469 over made-up tools are dropped. The real rows stay held by the D-953 and D-955 lines of `extraction-tools.test.mjs`. |
| Minor 9 | fixed | The comment in `rule-sentence.ts`: „Wyczuj” takes any resource, ore included; „Zbierz” and „Obchód” do not take it. |
| Minor 12, single drawing | fixed | `heldPictures` gives the frames and the width of one; `drawing-variants.mjs` refuses a held variant of another frame width. New case in `tests/drawing-variants.test.mjs`, seen failing with the check disabled. The README of the variants and both copies of the scene-art skill say "each as wide as the game's". |
| Minor 12, English label | fixed | `clip-rows.ts`: `HELD_LABELS` gives a Polish name to the 28 held things that are no item. Two cases in `tests/view/drawings-list.test.mjs`, both seen failing with the table unused. |

Left, as the handoff gives: Minor 2, 10, 11.

## Choices

- **Polish names of the held things** (`HELD_LABELS`): they are words only the drawings page shows, and I chose them. Rejected: a label built from the file name, which stays English. Cost if wrong: one word of one row to change.
- **Frame width, not height, is checked.** Rejected: both, since the finding is about one drawing cut in two. Cost if wrong: a variant drawn wider or narrower on purpose is now refused, and the check would have to compare the number of drawings another way.
- **Minor 8, dropped rather than moved.** Rejected: moving the lines to `extraction-tools.test.mjs`. Cost if wrong: that sentence of D-469 has no `decision:` line of its own.
- No invariant test was changed. No expected value was changed.

## Own-work check

The requirement most likely to be missed: the new names in `clip-rows.ts` break `content-identifiers` (no game name of a resource or an item outside `sim/data`), for example „krzesiwo w dłoni”. `node --test tests/sim/rules.test.mjs` passed.

## Checks

- `heavy.py --free 10 -- bash .runs/fix-whole/run-node.sh` (`npm run build`, then `node --test --test-concurrency=6` on 22 test files): exit 0, 411 pass, 0 fail. The files are the changed tests, the drawings tests, `rules`, `data` and `icons`.
- Through the queue, in the background, each exit 0: `python -B scripts/test.py tests/quality/test_quality_invariants.py` (8 tests), `... tests/quality/test_function_and_file_size.py` (2 tests), `foundation_check.py`, `check_instructions.py`.
- `prettier --check` and `eslint` on every changed ts and mjs file: exit 0.
- The three new behaviours broken for a moment, one test file each, run directly and not through the queue: `extraction.test.mjs` 1 fail, `drawing-variants.test.mjs` 1 fail, `drawings-list.test.mjs` 2 fail. The sources were restored; the diff hash was the same before and after.
- Not run: the full gate (the handoff), the browser tests, the StrykerJS run.

## Other places that state what changed

- Searched: the frames of a held variant ("frames of the game's picture"), `heldPictures`, `held:`. Changed: `assets/sprite-variants/README.md`, `.claude/skills/loop2-scene-art/SKILL.md`, `.agents/skills/loop2-scene-art/SKILL.md`, the header of `scripts/drawing-variants.mjs`, the known data of `tests/drawing-variants.test.mjs`.
- The other fixes alter only comments and `decision:` lines; nothing else states them.
- No code was taken over.

## Defects left uncorrected

- `src/browser/drawings/drawings-list.ts`, `drawnGroups` (the group labelled „broń”, about line 580): a variant of a held thing that is no weapon (hammer, bowl) gets its row under „broń”. No such variant exists today.
- `foundations/decisions.md`, D-469 *Verification*: it says no test checks the data of the pickaxe and the whetstone "with no number of minutes", while `tests/sim/extraction-tools.test.mjs` asserts their uses alone under D-953 and D-955. It belongs to the return step's stale *Verification* sentences.

## Commits

- `fb467fa0` style: the layout of `kept-out-items.test.mjs`
- `4db612e0` fix: the held variant's frame width and the names on the drawings page
- `53b067e3` test: the stock of the other tiles
- `43135518` docs: comments and decision lines

## Reach, working copies, unread, searches

- Reach: `reports/review-slice-3-report.md`, `-5-`, `-8-`, `-23-` (the reviewers' words for Minor 6, 7, 8, 9, 12); D-469, D-601, D-953 to D-955 and the invariant `content-identifiers`, searched by identifier.
- Working copies: `.runs/fix-whole/` (two run scripts, logs, three backups), removed.
- Unread material: `task.md` was read whole; nothing named was skipped.
- Searches not found or unclear: none.
