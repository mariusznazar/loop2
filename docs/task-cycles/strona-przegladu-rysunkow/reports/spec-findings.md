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

