# Return step — ubrania-na-postaci

**Status:** done

## Commit and files

`40adcae7e70fecbeb3cab04a33e6a2b1c7f728e5` — docs: :memo: say that the sheet of pictures draws the fire and the chest alone (on d1aab0ea). Comments only.

| File | + | - |
|---|---|---|
| src/browser/headquarters.css | 3 | 3 |
| src/browser/run-screen.css | 6 | 6 |
| src/browser/view/scene-sheet.tsx | 1 | 1 |

No foundation file changed: no entry written, corrected or removed.

## Foundation compared with the code

Compared D-271, D-322, D-389, D-445, D-446, D-539, D-540, D-550, D-720 and `scene-picture-coverage` as they stand in the range, the part map, and, by search, D-272, D-600, D-710 and D-711. All match the code. The stale statements the earlier reports named in entries (the "idle sheet" of D-389 and D-445, the unchecked lists of the seven entries, the pairs of D-446/D-445/D-550 for the craftsman) are put right by 7903f9bf and d1aab0ea. The part map needs no change: the foundation check reports every file claimed.

## Settlements and where they went

- *Settlements to record* row 1 (clothes as separate layer files): sentence of D-539, written by the foundation step; true in the code.
- *Settlements to record* row 2 (outside the scene what the tiles show, in the scene what the run holds): sentence of D-540, written by the foundation step; true in the code.
- Projected entries: written by the foundation step (D-540, D-389, D-445, D-271, D-550, D-720, `scene-picture-coverage`); none missed.
- Environment facts: none. The change rests on no source outside the product that the foundation lacks.
- Glossary: none. "Layer", "depth" and "dress" read as a reader of the field takes them; "gear" matches its entry.
- Choices that bind after the merge (WAY-36): no new entry. The spec's *Foundation entries* says "New entries: none needed", so its choices (file layout, canvas strip outside the scene, order of layers in the data) stay in the spec and plan.

## Parts and their checks

As the tests' `decision:` and `invariant:` lines give them; I did not break the code to see each fail.

- D-271, what the characters wear is among the game's own drawings: unchecked (D-271 *Verification*, where the pixels come from).
- D-322, falls in the frames of dying and lies grey in what it wore: tests/view/scene-clothes.test.mjs and scene-stage-figure.test.mjs; the value of the grey unchecked.
- D-322, the met archetype in its starting clothes and frames of standing: tests/view/scene-archetype.test.mjs.
- D-389, each character of the band wears what it wears in the scene: camp-picture.test.mjs, headquarters-screen.test.mjs.
- D-389 and D-445, moving in the frames of standing (reworded): the motion stays unchecked, as their *Verification* says and as on the base.
- D-445, wears the gear of the five places and changes at once: character-screen.test.mjs.
- D-445 and D-446, a craftsman stands as the craftsman in the header card and among the slots: character-screen.test.mjs (d1aab0ea).
- D-446, the still first frame of standing, in what the tiles show, laid from layers, fields and scales: character-parts.test.mjs, character-screen.test.mjs, headquarters-screen.test.mjs.
- D-539, the scripts write each layer's frames and parts files, and the bend sheet in the starting clothes: mage-sprites.test.mjs, craftsman-sprites.test.mjs.
- D-539, the game lays them over one another: worn-layers.test.mjs.
- D-539, the sheet of bending stays whole: unchecked.
- D-540, the gear of the five places in every picture save the tutorial's window: scene-clothes, camp-picture, send-card, character-screen, tutorial-picture tests.
- D-540, a worn item covers the starting clothes: worn-layers.test.mjs; they take no slot and give no warmth: unchecked.
- D-540, outside the scene the tiles, in the scene the run, in a fight the turn shown: scene-clothes, headquarters-screen, send-card, scene-fight-clothes tests.
- D-550, the three places show a figure and what it wears from the same files: character-screen, headquarters-screen, send-card, scene-clothes tests.
- D-720, a picture of each item worn at the five places, entering with it: worn-coverage.test.mjs, fight-coverage.test.mjs, `scene-picture-coverage`.
- `scene-picture-coverage`, each worn item has for each archetype a picture no other names: worn-coverage.test.mjs (two `invariant:` lines).

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/character-screen.test.mjs` (49 pass) | 0 |
| `npm test -- tests/view/headquarters-screen.test.mjs` (69 pass) | 0 |
| `npm test -- tests/view/send-card.test.mjs` (64 pass) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` (0 error, 0 warn) | 0 |
| `npx prettier --check` on the three files; `npx eslint src/browser/view/scene-sheet.tsx` | 0 |

The three test files hold the cases of d1aab0ea, which is later than the range of review-whole-2; they ran on d1aab0ea with the comment edits in the working tree.

Not run: `npm test` whole (left to CI), a build, a browser. `.the-way` stands at the pinned 41f4444b.

## Own-work check

Requirement most likely missed: a place outside the foundation that still states what the change altered. Check: searches by the old names and by "Siedziba and Postać". It showed two comments of run-screen.css saying that Postać draws its figure with the sheet of pictures, false since the figure is a composed canvas; corrected.

## Other places that state what changed

Searched with `rg -U` over tracked files without `.the-way`: idle, death, run and standing sheet (English and Polish), "four sheets", the removed file names, "kaftan", "starting clothes", "sheet" near character words and near the standing pictures, `scene-sheet` and `<Sheet`, "Siedziba and Postać".

- Changed: src/browser/run-screen.css (the head comment and the comment of `.scene-sheet`); src/browser/view/scene-sheet.tsx (head comment: only the band's fire and chest use `Sheet`); src/browser/headquarters.css (phone layout comment: "standing frames of the characters" for "sheets of the characters").
- Left as true: "sheets" of creatures (scene.ts, scene-timeline.ts, creature-movements.ts); "sheets" as the notion D-710 keeps for standing, running and dying; the token names `--*-sheet-*`; the sheets `joinFigure` makes; the old file names in the test of obsolete files.

No code was taken over.

## Choices

- Comments of scene-sheet.tsx name the fire and the chest, the two users. Rejected: a general "the pictures drawn by their frames". Cost if wrong: one comment to widen at the next user.

## Reaches beyond the dispatch

The glossary template (WAY-95), WAY-36, D-272, D-600, D-710, D-711 and the base's *Verification* of D-389 and D-445; to judge entries and words.

## Working copies

`.runs/return-step/` in the worktree (two edit scripts, test and check logs, a list of `decision:` lines, a copy of the base's decision log): removed.

**Unread material:** task.md, the spec and the reports named: read whole. plan.md: *Foundation entries*, *Coverage*, *Choices* and the last slice; the handoff's "Settlements" are the task's *Settlements to record*, the plan has no such section. The saved output of the foundation diff was read for README, invariants and guidelines; decisions.md by whole entries.

**Searches not found or unclear:** none
