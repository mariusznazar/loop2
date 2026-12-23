PASS 8a017129125271e454d6f26b75bc0222f9a1bdcc

# Review of slice 4 — range 78ba19ef..8a017129

## Findings

**Critical:** none. **Important:** none.

**Minor**

1. `tests/view/scene-figure.test.mjs`, the case "one description moves the mage, the craftsman…": the expected line of the feet is `figure.frame.height - 1 - figure.sink`, read from the figure under test. With the craftsman's `sink` in `src/browser/sim/data/figures.ts` set to 1, all 30 cases still pass, though the described craftsman would then stand one pixel above its own sheets, whose every frame ends on row 63 (measured). For the characters the line could be written in the test (row 63, the line of the sheets, D-271 "each frame moved so that its feet stand on the line the mage's stand on"). The data are right today (`sink: 0`) and the same gap stood for the mage. Evidence: `review-slice-4-mutations.mjs`, "craftsman sink 1".

**Out of scope:** none.

Against the slice's goal: both pictures have the asked cells in the asked order; the figure, the exhaustive table (`Record<ArchetypeId, Figure>`), the two cases, README and the icons table are there; no sheet of today changed. The case on the plays compares no movement today, since the data play none described; the plan asks for it so, and the report says it. No branch or value made for a test. No reserved choice. No invariant test changed. No screenshot in the commit.

Look, judged by eye on my own preview (`the reviewer's picture of the craftsman composed from the parts of Slice 4 (not kept)`, other postures than the author's: far arm turned, raised, lying, facing left) and the author's three: the same craftsman, no painted arm left on a body, the far arm darker, quarter turns even. The author's three weak spots are real and small; an arm before the face is what the usual order of parts gives. The head and neck rows of `upright` differ from the character's own standing frame in 1 pixel.

The author's own-work check fits the weakest place (a gap in a posture). The claim that nothing a player sees changes holds: only the test imports `ARCHETYPE_FIGURES`.

## Declined to judge

- Look in motion: left to Slice 13 by the plan, with the second acceptance criterion.
- Whether the pictures are loaded only while a described movement plays (D-711): code of another slice; no code loads them now.

## Checks

| Check | Result |
|---|---|
| `npm test -- tests/view/scene-figure.test.mjs` | 30 pass |
| `npm test -- tests/view/icons.test.mjs` | 51 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | OK |
| `npm run typecheck` | no error printed |
| `npx eslint` on the three code files · `npx prettier --check` on them and README | 0 · clean |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `review-slice-4-probe.mjs`: chunks, CRC, length of the pixel data, bytes after the end, colour under transparent pixels, partial alpha, stray pixels, colours by cell | IHDR, IDAT, IEND alone; nothing hidden; each cell one piece; 0 colours outside the craftsman's four sheets |
| `review-slice-4-crafted.mjs`: crafted versions of the two files given to the build's check | the committed files accepted; a text chunk, bytes after the end, a cut end, an SVG under the name and data hidden after the pixels each refused with the file named |
| `review-slice-4-mutations.mjs`, breaks in a copy of the built code | caught: wrong box, thing not mirrored, thing one pixel aside facing left, missing arm drawing. Not caught: `sink` (finding 1); a hand point one pixel off but still on the fist, which only the eye can judge |
| the two rows removed from the table of `icons.test.mjs`, in the copy | the case fails and names both files, so the gap the author left open (a picture with no row) is closed |
| `git diff --name-status` | the six planned files, no sheet of today |

Not run: the full suite (the cycle's own run) and any browser (the handoff rules them out). `npm run build` was not run on its own; each `npm test --` of a Node file builds first.

## Reaches beyond the dispatch

`src/browser/view/scene-figure.ts` and `scene-movement.ts`, `src/browser/sim/data/movements.ts` (how the data are read); `scripts/static-files.mjs:40-75` (what the build refuses); `src/browser/AGENTS.md`. Repeated search for the places that list sprite files (`mage-bodies|mage-arms|craftsman-bend|craftsman-bodies`): README and `icons.test.mjs`, both changed; `scene.ts` and two scene tests name today's sheets only.

## Working copies

`.runs/review-slice-4` (scripts, a preview, a copy of the built code, tests and assets), removed. To run a kept script again, put it back there without its prefix; `mutations` was `mut.mjs` and needs the copy `m/` of `dist`, `tests/view` and `assets/sprites`.

**Unread material:** the README lines outside the changed one, and in `figures.ts` the row of the mage, which the change only moved two columns left (seen as such in `git diff -w`); the rest whole.

**Searches not found or unclear:** none
