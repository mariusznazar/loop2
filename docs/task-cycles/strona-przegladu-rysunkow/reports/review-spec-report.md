FAIL

# Review of the revised spec — strona-przegladu-rysunkow

`spec.md` compared with `spec-reviewed.md`. All five earlier findings are resolved and the revision broke nothing. One new finding comes from reading `guidelines/testing.md` whole; the first review missed it, the revision did not cause it.

## Earlier findings

| # | Finding | State |
|---|---|---|
| 1 | Guard of decision 11 | Resolved. It looks in `dist/browser/drawings/` after the compiler, which also catches an import of types alone, and in the bundle's inputs, by the bundler's own paths, for variants. A stopped build leaves nothing, and the test has a probe for each way in. |
| 2 | Place and `sink` of the dust | Resolved. One place: middle on column 176, lower edge `SCENE_FIGHT.cloudUp` above the ground line, the same for variants. Only a creature may have a `sink`, and its line and its default are given. |
| 3 | A picture the data names with no file | Resolved. `npm run drawings` stops with the name, and a test holds it. |
| 4 | D-76 and D-273 | Resolved. The end of D-76's rationale goes, D-273 loses "narrows D-73" and the reading of what changes the boundary. |
| 5 | Interlaced PNG | Resolved. Accepted, with the length counted over the seven passes. |

## New finding

### 6. The refusal of a variant's file has no foundation entry, though the spec makes its directory a trust boundary

The spec puts `assets/sprite-variants/**` among the trust boundaries of the part map and promises tests of "the reader of variants with each refusal". No entry it lists says that such a file is refused:

- `sprite-file-content` speaks of files of `assets/sprites/` alone.
- `application-build-drawings` says only that a variant stays out of the game's build.
- D-601 says where variants wait and when they go.

`guidelines/testing.md` asks for more, in two rules:

- "Trust boundaries": each boundary of the part map has a refusal rule and at least one permanent test that checks the refusal directly, "oznaczony niezmiennikiem". The table pairs each boundary with its invariant, or with a decision or a review that stands in for it.
- "Where the expected value comes from" (D-82): a requirement a test needs and the foundation does not hold yet goes into the foundation first.

Why it matters: the author of the change would have nothing to name in the test's `invariant:` line or in the new row of the table. They would either invent an entry the spec does not plan, or mark the test with `sprite-file-content`, whose sentence does not cover these files. The task asks for the check itself (position 10: "Pliki wariantów przechodzą to samo sprawdzenie").

To settle: the smallest way is one more clause in the planned sentence of `sprite-file-content`: `npm run drawings` stops, naming the file, also at a picture under `assets/sprite-variants/` that is no PNG image or carries anything but pixels. The row of the new boundary in `guidelines/testing.md` then names that invariant.

## What the two guidelines read whole change besides

Nothing further that would make the build go wrong. Compared with the spec:

- Styleguide: the stylesheet of the page beside its code follows the kitchen-sink page; the row that scrolls within itself is planned as an exception; the threshold of 1280 px, the padding of 8 px and the exemption of layout sizes from tokens agree with decisions 2 and 7; no new shared control is planned.
- Testing: the page on jsdom, no comparison of screenshots, and an agent's look in a real browser agree with the rules. For the maker, no finding: the recipe "integration test" lists by name the `*.test.mjs` files that start processes, so a new one of that kind joins that list too.

## Reaches of this review

`tests/view/scene-picture.test.mjs` and `tests/forest-scene.test.mjs`, the lines on D-273, to check the comment the revised spec names; `src/browser/view/credits-section.tsx` and `credit-lines.ts`, by search, for the form of the credits.

**Unread material:** none. `guidelines/testing.md` and `guidelines/styleguide-browser-view.md` are now read whole, from copies in which only the padding of table columns was shortened.

**Searches not found or unclear:** none

**Working copies:** `.runs/review-spec/` held those copies of the two guidelines; it was removed before the return. No worktree, browser or server was started.

---

# First review (of `spec-reviewed.md`), result FAIL

Its list of unread material is superseded by the one above.


Findings, the heaviest first. The architecture (one drawing canvas per size and copied crops, the landscape as input of the stage, the mark on a thing, own script and server) agrees with the task, the foundation and the code read.

## Findings

### 1. The guard of decision 11 names paths the bundler never sees, and misses one way in

Decision 11: `scripts/build.mjs` stops "when the bundle took in a file of `src/browser/drawings/` or `assets/sprite-variants/`".

- The bundler starts from the compiled `dist/browser/main.js` (`scripts/build.mjs`, `entryPoints`), so a page module pulled in by an import appears among its inputs as `dist/browser/drawings/…`, never as `src/browser/drawings/…`. A guard written as the spec words it never fires for page code.
- The exclusion in `tsconfig.browser.json` does not stop an imported file from being compiled. `tests/invariants/test_application_build_kitchen_sink.py` shows this: its probe finds `dist/browser/kitchen-sink/kitchen-sink.js` after `npm run build`. A type-only import, or an import from a module the bundle does not reach, thus leaves page code in `dist/browser/` with nothing in the bundle. That is output of `npm run build` (the Dockerfile copies the whole `dist`), so it breaks the sentence of `application-build-drawings` ("nothing `npm run build` writes holds … code of `src/browser/drawings/`") while the guard stays silent.

To settle: the guard also covers what the compiler wrote under `dist/browser/`, and the bundle's inputs are matched by their compiled paths.

### 2. The place of the dust is given twice, differently, and its `sink` has no meaning for a variant

- Decision 2: "A figure and the dust stand in the clearing, the middle of the picture's frame on the middle of the waiting mage's", so the middle is at 144 + 32 = 176.
- Decision 6: the dust "stands where the cloud of a scuffle does". `scuffleCloud` in `src/browser/view/scene-fight.ts` puts its middle on the gap between the mage and the creature, at 190 for the waiting mage, and its lower edge 3 pixels above the ground line.
- Decision 9 lets `variant.json` give "the `sink` of a creature or the dust where it is not 0". The data has a sink for the dust only in a missed gathering (`SCENE_EFFECTS.dustSink`, 2 below the ground line); the scuffle has `cloudUp`, 3 above it. The spec does not say from which line a variant's sink counts, nor what 0 means.

Why it matters: a wrong guess puts a variant of the dust up to 5 scene pixels higher or lower than the present one, on a picture 16 pixels high, so the two are not compared at equal height. The number also becomes the format later tasks write.

### 3. A picture the data names but the repository lacks does not stop the command

Task, position 8: "Plik wariantu albo gry, którego nie da się odczytać, zatrzymuje polecenie, a komunikat podaje jego nazwę." Decision 10 checks only the files present in `assets/sprites/`. A file named in the scene's data and missing there (a misspelt name, a sheet not committed yet) passes the build. Decision 7 then removes every drawing and says in one sentence that they cannot be shown now, with no file name. Decision 9 covers the variants, so the gap is on the game's side only.

To settle: `npm run drawings` also stops, with the name, when a picture on the list of drawings has no file.

### 4. D-76 cannot stay unchanged once D-273 stops being a departure

The spec lists D-76 as unchanged. Its rationale ends: "and the departure for the sprite files (D-273) refers to this reading of what ends it". After this change D-273 is no departure, so the sentence is false. D-273 has the same loose end inside: it carries the relation "narrows D-73", which has to go with its removal from the list of D-73, and the spec does not say so. The spec also keeps in D-273 "what counts as a change of the boundary", although nothing depends on that once the test is permanent.

To settle: D-76 changes in that one sentence (its deferral for fonts and the preview server stays), D-273 loses its relation to D-73, and the spec says what the kept reading of the boundary is still for, or drops it.

### 5. An interlaced PNG is refused, which neither the task nor the planned invariant says

Task, position 10, refuses a file that "nie jest obrazem PNG albo niesie coś poza pikselami". An interlaced PNG of pixels alone is neither. Decision 10 refuses it all the same, while the planned sentence of `sprite-file-content` names only the two reasons of the task. It is a small matter: none of the 40 present files is interlaced, but a drawing exported with interlacing would stop the build against the written rule.

To settle: accept such a file, or put the refusal into the invariant's sentence.

## Checked and found in order

- All 40 files of `assets/sprites/` pass the check decision 10 describes: allowed chunks only, no interlacing, exact length of the pixel data, nothing after IEND. Chunk checksums, chunk order and bytes left inside the compressed stream were not checked. Method: a short script reading each file's chunks and inflating the pixel data.
- The reasons quoted from commits `810400e5` and `688e133a`, and the one from `executor-29-report.md` in `6c6b35e6`, stand there as quoted.
- A page 360 px wide has 8 px of padding on each side (styleguide, "Two layouts and one threshold between them"), so the background at 336 px and the crop at 320 px fit.
- `Dockerfile` copies `scripts/` and `tsconfig.*.json`, and neither `.claude/` nor a new directory of `assets/`, so the check of a PNG in `scripts/` works in the image.
- D-73 lists eleven departures today, so ten after the change is right.

Not checked: the two web sources on the number of WebGL contexts, and any behaviour in a browser.

## Reaches beyond the dispatch

- `src/browser/view/`: `stage.ts`, `stage-things.ts`, `stage-light.ts`, `stage-landscape.ts`, `scene-pictures.ts` and `scene-sprite.ts` whole; `scene-timeline.ts`, `scene-host.ts`, `scene-fight.ts`, `stage-overlay.ts` and `credits.ts` in part — to see whether decisions 1–7 fit the code.
- `src/browser/sim/data/scene.ts` and `scene-landscape.ts` whole, `campfire.ts` in part — places, sinks and names.
- `scripts/build.mjs`, `static-files.mjs`, `kitchen-sink.mjs`, `Dockerfile`, `.dockerignore`, `package.json`, `tsconfig.browser.json`, `tsconfig.kitchen-sink.json` — decisions 8, 10 and 11.
- `tests/invariants/test_application_build_kitchen_sink.py` whole; `test_application_build_output.py`, `test_cross_part_imports.py` and `test_browser_view_focus_outline.py` by search for "kitchen" — what knows the present page by name.
- The invariant `content-identifiers`, which the spec cites; `src/browser/AGENTS.md`; the descriptions of the three commits the spec quotes.

**Unread material:**
- `guidelines/styleguide-browser-view.md`: read "Visible focus" and the sections from "The kitchen-sink page" to "A change is checked in both layouts", and the list of headings; the rest not read.
- `guidelines/testing.md`: read the lines on `assets/sprites/`, D-76, D-273 and the kitchen-sink page, parts of "Trust boundaries", and "Not tested on purpose" from its start to its last paragraph; the rest not read.

**Searches not found or unclear:** none

## Working copies

`.runs/review-spec/` held two scripts (`x.py`, `png.py`) and extracts of the foundation; it was removed before the return. No worktree, browser or server was started.
