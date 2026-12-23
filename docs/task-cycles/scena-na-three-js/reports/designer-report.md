# Report of the designer — scena-na-three-js

Status: done
Spec: `.runs/task-cycles/scena-na-three-js/spec.md`

## Questions and answers

None sent. Every open choice had an answer in the task, the foundation or the reasons found in the history of the code.

Readings I picked where a text could be read two ways. Each is written in the spec:

- **The flying icon lies under the light and the tint.** To do 7 and the new D-315 name what stays outside the light, and the icon is not named. It is so today too.
- **"The scene is not seen"** (To do 15) also covers a scene scrolled out of the window and a background tab: no frames, but time goes on. **"The scene was hidden"** (To do 14, D-367) means only the screen left or the window covering it: effects end at once.
- **"Once more" for pictures** (To do 13) counts for each try, so the try at the next entry has its own single retry.
- **2.4 %** is measured as the largest luminance divided by the smallest, at most 1.024.
- **Frost "at every tint"** includes the cold layer after a death of cold, since the frost then lies over it.

## Ways weighed

| Choice | Chosen | Rejected, and why |
|---|---|---|
| Canvas or page | all but the badge and the plaques of a discovery on the canvas | words on the canvas: loses the browser's text and the styleguide's checks; frost and icon on the page: two layers to hold to one clock, and the icon escapes the light |
| Tests | a pure description of what is shown over time | software WebGL in Node: a renderer no player has; reading objects of three.js: tied to the library, proves no picture |
| Life of the canvas | one for the page, owned outside the game view | new at each entry: flicker and cost; owned by the game view: loads again after a conflict of saves |
| Time | computed from stored starts | added up from frame to frame: missed frames delay the character and the window |
| Camera | horizon on the top edge of the frame | the trial's horizon at line 80: trees behind the clearing shrink to about a third, or stand before the berry bush, and a sky has no picture |
| Far scale | one setting used by trees, snow pattern and the still picture | a size for each tree: contradicts settlement 4 |
| Retry | after 3 s | at once: same loss of signal; on "online": may never come |
| Tint | a step on the finished picture that keeps WCAG luminance | coloured lamps: darken things by different amounts; today's blend: keeps another kind of brightness |

## The four checks

1. Placeholders and empty sections: none.
2. Contradictions: two found and fixed. The probe was described as proving all conditions, and it covers 1 to 4 and the clearing of 5; the glow of Otulina was listed as lit, though it is a light itself. No contradiction left with the task or with the wordings it makes true. Today's D-316, D-314, D-315, D-271, D-415 and D-04 are contradicted on purpose and are on the list of entries to change.
3. Several independent changes: no. The change is large, but the task requires the new scene and the removal of the old one in one request.
4. Requirements readable two ways: the five readings above.

## Risks to watch

- Moving `goalOf` and the gathering out of `scene-picture.ts` meets the parallel project that adds actions in that file. Do this slice early and in one commit.
- With the horizon on the top edge the forest is seen more from above than in the trial, which Mariusz liked. The task describes the trial by features, and all of them are kept, but the first screenshot should be compared with `full-1440-1.png`. The height is one number.
- Holding the browser's clock is still unproved on this scene. Try it in the first slice that draws.

## Reach beyond the dispatch

- Read: code of the scene, its styles and tokens; `world-area.tsx`, `run-screen.tsx`, `run-screen-state.ts`, `run-entry.ts`, `game-view.ts`, `screen-registry.ts`, `app.ts`, `last-resort.ts`, `clock.ts` (parts); `scripts/static-files.mjs`, `scripts/build.mjs`, `scripts/craftsman-sprites.mjs` (part); `package.json`, `tsconfig.browser.json`; tests of the scene (parts); the skills `loop2-play` and `loop2-scene-art`; `README.md` (part).
- Read on GitHub: descriptions of merged requests #59, #77, #84 and #154.
- Read in the trial: its stage files and one screenshot, and the source of three.js in its `node_modules`. Nothing there was changed.
- Ran one probe of the geometry. Not a test and not product code.

## Working copies

- `.runs/designer/` of the worktree held the probe and its two pictures. Removed. Kept in `reports/`: `designer-geometry-probe.mjs`, `(a screenshot, designer-geometry-perspective, not kept in the record)`, `(a screenshot, designer-geometry-equal, not kept in the record)`. Command, from the root of the worktree: `node .runs/task-cycles/scena-na-three-js/reports/designer-geometry-probe.mjs`. It reads the pictures of the predecessor game.
- `.runs/fix-spec.mjs`, a script that made two corrections in the spec. It stood directly in `.runs/` and not in my directory, which was a slip. Removed.

**Unread material:**

- `guidelines/styleguide-browser-view.md` — not read whole. Read: lines 1–314, 690 to about 1070, 1683–1764. Of the rest only the headings, so the rules on controls and on the other screens were not checked against the spec.
- `foundations/glossary.md` — headings, and the lines that mention the scene, the badge or the canvas.
- `.runs/shots/switch-flat.png` of the trial — not opened.
- The rest of the dispatched reading was read whole: the listed decisions, the invariants, the four parts of the part map, the other guidelines.

**Searches not found or unclear:**

- The description of commit 3046a370, which moved the scene to CSS, gives no reason of its own. The reason is quoted from merged request #59 and the *Rationale* of D-316.
- Whether Firefox draws an SVG icon without a size of its own onto a canvas: not checked, left to the maker with a check.
- Whether drawing regained after a loss gives the same picture with shadows and every step of the finish: known only for a small scene (`scene-drawing.md`), left to the check in the browser.

---

# Revision after the review of the spec

Status: done
Input: `reports/spec-findings.md` and the rulings of the orchestrator. The sections above describe the first form of the spec; where they differ, this section holds.

## Questions and answers

None sent. The rulings answered the findings.

## What changed

| Finding | Ruling | Now in the spec |
|---|---|---|
| 1. Camera | the forest resembles the trial | Decision 5: the trial's camera, horizon on line 80, trees twice their picture in the plane of the characters, four bands of trees, sky as one flat colour from the token file, equal to the colour of the fog |
| 2. Flying icon | stays a page element | Decision 1; the fifth exception is named under D-315; D-43 and D-365 unchanged; the icon leaves the set of loaded pictures |
| 3. Glow of Otulina | lit like the rest | Decision 7; no exception in D-315 |
| 4. Empty place | To do 13 binds literally | Decision 6: the still picture arrives inside `main.js`, written there by esbuild from the file in `assets/sprites/` |
| 5. Fog | begins behind the farthest prop and the fire | Decision 7: from the distance of line 122, taken from the data of the props; the ground follows the same rule |
| Note on the styleguide | take in | "Texts that change": the "Plik:" line and the list of files with the geometry |

Changed because of these: the bound of the frost now covers the sky at the top edge; the share of a tree that must stay visible is a tenth, not a fifth, since a dense wall hides more; the clearing begins at line 113, not about 100.

## Does everything fit the look?

Yes, no requirement had to be bent. Two things the request should name:

- **The sky needs a permission.** The new last paragraph of D-271 lists what may be drawn without a file, and the sky is not on it. The spec adds it there.
- **Near pines have larger pixels than the characters**, up to 1.4 times, because the trees are enlarged to make a tall wall. The new D-349 allows uneven pixels in the landscape. At the equal scale every tree has the size of its picture.

## The pictures for the advisor

In `reports/`, made by `designer-forest-wall-probe.mjs` with the real pictures of the game:

- `(a screenshot, designer-forest-wall-672x304, not kept in the record)` and `(a screenshot, designer-forest-wall-336x152, not kept in the record)` — the scene at both sizes, with props, fire, mage and wolf;
- `(a screenshot, designer-forest-wall-places-672x304, not kept in the record)` — red dots: where specks start; yellow dots: where they end; yellow squares: where plaques come from; dark frames: where plaques stop;
- `(a screenshot, designer-forest-wall-equal-672x304, not kept in the record)` — the equal scale;
- `(a screenshot, designer-forest-wall-still-336x152, not kept in the record)` — the still picture, with no fog.

The fog is simple. Light, shadows, tint, glow, blur, frost and the badge are not shown. The colour of the sky is read from the trial's screenshot and is not chosen yet.

The probe reports no fault for conditions 1 to 6 at both scales, with 22 trees. The least visible tree shows 12 % in perspective and 40 % at the equal scale. Condition 7, plaques against the badge, was not probed.

The three files `designer-geometry-*` belong to the first form and stay only as its evidence.

## Ways weighed in the revision

- *Tall trees:* enlarging all trees by one factor was chosen. Trees at the size of their picture would be at most three quarters of it behind the bush, which gives no wall. A size for each tree would break the one place of far scale.
- *Sky:* one flat colour was chosen. A gradient adds values nobody asked for, and a file would be a drawing nobody made.
- *Empty place:* the picture inside the code was chosen. A file with a retry can still leave the place empty. A copy in a source file must be kept equal by hand. Cost: about 13 kB at every opening, and a question for task 3, which brings eleven more pictures.

## The four checks

1. Placeholders and empty sections: none.
2. Contradictions: none left inside the spec. Against the task, one departure on a ruling: the flying icon stays outside the light, though To do 7 names only four things there.
3. Several independent changes: no.
4. Requirements readable two ways: "the frost on the ground it lies on" is read to include the sky at the top edge.

The risk about the camera in the first part is gone. The other two stay: the parallel project in `scene-picture.ts`, and the unproved holding of the browser's clock.

## Reach beyond the dispatch

- `reports/spec-reviewer-report.md`, for the note on the styleguide, which the findings file does not hold.
- `scripts/build.mjs` and `src/browser/main.ts`, to see that the still picture can come with the code.
- D-365 whole and `sprite-file-content`; the lines on trees, fog and background in the trial's `stage.ts`; the picture `full-1440-1.png` of the trial.

## Working copies

`.runs/designer/` of the worktree held two scripts that edited the spec and this report. Removed. The probe was written straight into `reports/` and stays there with its five pictures. Command, from the root of the worktree: `node .runs/task-cycles/scena-na-three-js/reports/designer-forest-wall-probe.mjs`. It reads the pictures of the predecessor game and of `assets/sprites/`.

**Unread material:**

- `guidelines/styleguide-browser-view.md` — still read only in the parts named above; the reviewer read it whole and found no other conflict.
- `foundations/glossary.md` — headings and the lines on the scene.
- The other screenshots of the trial, `switch-flat.png` among them, were not opened.

**Searches not found or unclear:**

- That esbuild writes the picture into `main.js` through an import in `main.ts`, and that the TypeScript build accepts that import: reasoned from `scripts/build.mjs`, not tried.
- Whether drawing regained after a loss gives the same picture with shadows and every step of the finish: left to the check in the browser.
