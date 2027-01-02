# Return step — obraz-obozu

**Status:** done

## Commits
- `2c91afabb` docs: tie the tests of the camp picture to its decisions (D-389, D-502, D-1690, D-1691)
- `62c4c6c8a` see "Ordered separately"
Not pushed; `origin/main` not merged.

## Files changed (return-step commit: 7 files, +24 -10)
- `foundations/decisions.md`: *Verification* of D-389, D-502, D-1690, D-1691.
- Lines `decision:` (comments only): `tests/view/camp-canvas.test.mjs`, `camp-figures.test.mjs`, `camp-scene.test.mjs`, `camp-view.test.mjs`, `headquarters-screen.test.mjs`, `tutorial-picture.test.mjs`.

## Ordered separately
Commit `62c4c6c8a` (D-04, *Rejected*): the sentence added by `0a72bd54a` now stands at the end of the field; the sentence on Godot reads as before. Only that move.

## Checks
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors" (after each commit's content).
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 error, 0 warn, 154 info.
- `npm run build` through `heavy.py`: ran, no error shown (output piped to `tail`).
- `node --test --test-concurrency=2` on the six test files above: 139 tests, 139 pass, 0 fail. Run in the foreground and not through the shared queue (17.6 GB free before it).
- Not run: the whole suite and `tests/quality` (CI's). No code was broken on trial; the lines were matched to what each test asserts by reading it.

## Own-work check
Requirement most likely unmet: a `decision:` line that claims more than its test holds. Check: read the assertions of the camp tests against each sentence part, and named as unchecked each part with no assertion (list below). The foundation check confirms the quotations, not what the tests assert.

## Parts and their checks
- D-1690: on top as one picture; campfire, log, chest (`camp-scene`, `headquarters-screen`). 336 x 160 and both sizes (`camp-canvas`, `camp-view`). Campfire full, small, extinguished, embers (`camp-scene`, `headquarters-screen`, grey value in `camp-canvas`). All at the camp, dressed, map run and earning loop off (`headquarters-screen`, `waiting-character`). Craft and pot movement (`camp-figures`). Mark and none (`camp-figures`). Walk and entering (`camp-figures`, `headquarters-screen`). 16 places, keeping, freed, reload order, further rounds placed partly behind (`camp-scene-data`, `camp-figures`). Memory outside state and save (`camp-figures`, `headquarters-screen`). Reduced motion (`camp-figures`, `camp-scene`, `camp-view`). Loads/draws: invariant `loop2-container-sprites`.
  Unchecked: daylight and no weather; chest the same whatever it holds; no sideways scroll; new game extinguished; journey character off the picture; movements other than craft and pot cooking; choosing a character beyond 16; no flash.
- D-1691: close-up size, contents, round and round (`camp-view`, `camp-choice`, `camp-canvas`). Nearest within 24 px (`camp-choice`). Arrow and no names (`camp-scene`, `camp-view`). Entering, leaving, empty camp (`camp-view`, `camp-choice`). Choice across tab, outside save (`headquarters-screen`). Keyboard control, name, drawing hidden (`camp-view`).
  Unchecked: where the close-up stands; focus ring only; that ‹, ›, Postać → and ✕ are shared controls.
- D-389: band at 96 px, order, clothes, who stands, burning fire, hidden with no text (`tutorial-picture`, `camp-picture`). Unchecked: clearing, fire's place, cropping, motion, takes no click and no key.
- D-502: order, tab Drużyna, each entering (existing lines); tab Skrzynka count and grid (`headquarters-screen`, new lines). Unchecked: close-up beside or under.
- D-04, D-532 (changed sentences): held by `camp-view` and `camp-canvas` lines; their *Verification* unchanged.
- D-54, D-272, D-396, D-445, D-540, D-271: *Verification* compared, left as the foundation step wrote it; D-271 and D-396 already name the new parts as unchecked.
- Invariant `loop2-container-sprites`, glossary "at the camp": match the code, unchanged.

## Entries written here
Only *Verification* changed; no meaning altered, no new entry.
- D-1690 (rows 1-3), the cycle's because of its pair. EN: the top of Siedziba shows the whole camp in one picture that follows what happens there. PL: na górze Siedziby jeden obraz pokazuje cały obóz i to, co się w nim dzieje.
- D-1691 (row 4), the cycle's because of its pair. EN: choosing a character shows it from close with its line. PL: wybór postaci pokazuje ją z bliska z jej linią.

Pairs word for word:
- D-1690 complies: the camp picture in the same light at every hour of the game; a character eating at the campfire in the movement the scene shows for eating
- D-1690 violates: rain drawn over the camp picture; a fuller chest drawn as more is put into it; a flash of the whole picture as the campfire is lit
- D-1691 complies: the close-up under the camp picture in the phone layout; „›” drawn as the shared square button
- D-1691 violates: the close-up over the camp picture in the phone layout; a frame drawn round a character under the pointer; „›” with a look of its own

Settlements went to: rows 1-3 to D-1690, row 4 to D-1691, row 5 to the sentences of D-389. No missed row, environment fact, glossary term or binding choice found. The part map needs no change (foundation check, 0 errors).

**Findings taken over:** none.

## Other places that state what changed
Searched the tracked files (without `.the-way`) for "picture band", "band of Siedziba/headquarters", "band at the top", "pas obozu", and the guidelines for the camp picture. The remaining hits speak of the band of the tutorial's windows, which still exists, or stand in *Rejected* (D-272, "the middle of the band of Siedziba with no amber layer"), left as a record. Nothing changed. What this step itself altered (*Verification*, test comments) is stated nowhere else.

## Reach beyond the dispatch
The camp views and data (`camp-scene.ts`, `camp-figures.ts`, `camp-view.tsx`, `camp-canvas.ts`, `camp-choice.ts`) and the camp tests, to compare entries with code; `foundation_step.md` and `elements/decisions/template.md` ("Verification"), for the form of the entries.

**Unread material:** `elements/decisions/template.md` read only in its section "Verification", and `rules.md`, `way_of_working.md`, `read.md` and `decide_entry.md` read after the edit was made; the template's other sections not read. The skills for invariants, glossary, part map and environment facts not read, since nothing of theirs was written.

## Working copies
`.runs/return/` held a diff, two lists and three small scripts; all removed, the directory too.

## Choices
- Added lines `decision:` to existing tests, not new tests; rejected: naming those parts unchecked although a test holds them. Cost if wrong: a line claims a little more than its test asserts.
- The line on the long band sentence of D-389 stands on a test that holds "hidden, no text" only; "no click and no key" is named unchecked.

**Searches not found or unclear:** none

## Problems observed
None.
