# Findings to fix — review of the whole change (head `2f25e091`)

In the reviewer's words.

## Blocking

**I1. The check of the instruction files gives three warnings on the head.** `guidelines/styleguide-browser-view.md:919-920`.
`python -B .the-way/instruction-files/check_instructions.py` ends with 0 errors and 3 `WARN dead-path`: `tokens.css` (line 919), `styles.css` and `index.html` (line 920) "does not exist". The product keeps this check at no warning, and a bare file name in backticks reads as a path from the root. Fix: write `src/browser/tokens.css`, `src/browser/styles.css` and `src/browser/drawings/index.html`.
Slice 16, `c94d951c` (executor 18 saw the warnings and left them).
Contradiction: no

**I2. The rule "The drawings page" says things about the page that are false.** `guidelines/styleguide-browser-view.md`, *Good* line and the first and second points of the list (about lines 847-864).
- "na górze wybór mapy, wszystkie wiersze poza tłami, które za nim idą, i przełącznik passy" and, in *Good*, "na górze z wyborem mapy, wierszami i przełącznikiem passy" put rows at the top of the page. The spec says: at the top the choice of the map, *which all rows but the backgrounds follow*, and the switch of the streak. The page has two controls there and no rows (`drawings-page.tsx:149-172`, seen in the browser).
- "wybór mapy stoi na odcieniu 0 na starcie" gives the start value to the wrong control. It is the switch of the streak that starts at "0".
- "tło dwa razy" reads as two backgrounds. It is the background at two times its size, only from 1280 px.
The text is binding and is read before every change of the page, and its *Good* example describes a page that does not exist, so the next change can be made or judged against it.
Fix, for example: "na górze wybór mapy, za którym idą wszystkie wiersze poza tłami, i przełącznik passy: „0”, na którym strona się otwiera, albo wartość, której wymaga mapa"; "tło w dwukrotnej wielkości tylko w układzie komputera"; the *Good* line in the same words.
Slice 16, `c94d951c`.
Contradiction: no

## Minor, within the task

Within the task, first those of this review:

1. `guidelines/styleguide-browser-view.md`, "The drawings page": `Invariant: none`, although `application-build-drawings` holds the sentence about `npm run build` that the rule repeats. "A stylesheet of its own": the *Bad* line still forbids a sheet in a subdirectory without naming the drawings page. The sideways rule still says "Wyjątki są dwa" and gives a third one lower down.
2. `src/browser/drawings/drawings-page.tsx`, above `useDrawingUnit`: two JSDoc comments one after the other; the first is a leftover and repeats the opening of the second (slice 14).
3. `guidelines/testing.md`, row `assets/sprite-variants/`: "odmawia obrazka wariantu, będącego czymś poza pikselami PNG" does not say what is refused; the row above has the clear wording, "z czymś poza pikselami". No *Files* list of a recipe names `tests/png-check.test.mjs` (slice 17).
4. `assets/sprite-variants/README.md` and both copies of the skill `loop2-scene-art`: "stops the build" reads as the game's build; only `npm run drawings` stops. The README says that `variant.json` is optional before it says that a figure needs it, and it does not name the parts of a landscape, the keys of its trees (review 7, M-2).
5. `src/browser/sim/data/scene-landscape.ts:76`: `treePictures: typeof SCENE_TREE_PICTURES` makes every landscape carry exactly the forest's tree keys, so a second landscape with other trees does not compile until the type is widened.
6. `src/browser/view/scene-timeline.ts:36`: `DEATH_REST_MS` is a number of the drawings page alone and ships in the game's module. `frameAt` (line 42) has no caller in the game, while `onceFrame` keeps the same formula of its own; merge them or move both to the page (structure, WAY-420).
7. `src/browser/drawings/drawing-unit.ts`: asking for frames, guarding a stage and listening to its context repeat in shape `createFrames`, `createGuard` and `listen` of `src/browser/view/scene-host.ts:247-348`. The executor of slice 8 named it; the two differ in how many canvases they hold, so it is a structure remark only.
8. `scripts/drawing-variants.mjs`: more than one frame is accepted for a tree of a landscape, though the stage draws a tree as one picture. Read from the code, not run.

From the slice reviews, graded here:

9. `scripts/png-check.mjs:85-91`: a palette longer than the bit depth allows is accepted (review 1).
10. `tests/png-check.test.mjs`: several refusal rules have no case (review 1).
11. `scripts/png-check.mjs`, header comment: leaves out the check of the filter byte (review 1).
12. `scripts/drawing-variants.mjs`, `description.sink ?? 0`: `"sink": null` is accepted as 0 (review 7, M-1).
13. `scripts/drawing-variants.mjs`: a variant may have the label `obecny`, which then stands twice in a row and doubles the React key `cell.label` (review 7, M-4).
14. `tests/drawing-variants.test.mjs`: cases marked `sprite-file-content` hold rules that the invariant does not state (review 7, M-5).
15. `tests/drawing-variants.test.mjs`: the case of a full variant pins the order of its files (review 7, M-6).
16. `scripts/drawing-variants.mjs`: its own `isObject` in place of the existing helper (review 7, M-7).
17. `assets/sprites/`: a folder named `*.png` gives `EISDIR` without its name (review 9).
18. `scripts/static-files.mjs:4`: "both builds" is unclear now that there are three (review 9).
19. `tests/invariants/test_sprite_file_content.py`: the variant case passes on any refusal that names the file; it could also require the words of the picture check (review 10).
20. The same file runs `node scripts/build.mjs`, not `npm run build` (review 10).
21. `tests/drawings-server.test.mjs`: no case of a way out to a sibling whose name starts the same, `drawings-sibling/` (review 12).
22. `tests/drawings-server.test.mjs`: the last case needs an IPv4 address other than loopback and is slow (review 12).
