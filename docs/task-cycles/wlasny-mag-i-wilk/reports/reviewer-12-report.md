PASS 5761feb9d4a7816611702ab1816ddd36c17f3993

Range edabba82..5761feb9 (one commit), slice 4 of plan-2.md. `git rev-parse HEAD` was 5761feb9 at the start and at the end. Everything was read from the commits, not from the working tree.

## Critical

None.

## Important

None.

## Minor

1. **The hat of the mage lying dead covers part of the wolf's muzzle.** `assets/sprites/wolf-idle.png` beside the last frame of `assets/sprites/mage-death.png`, placed by `SCENE_FIGHT` (`src/browser/sim/data/scene.ts`). The slice's goal says neither figure is covered by the other, and after a death in combat this is the image that stays. Measured: 19 shared pixels on either side of the mage. It is not new: today's pictures (8bc47261) share 15 pixels in the same place, which answers the guess in the executor's report. It looks a little worse than before, because the hat's tip now lies across the jaw, where the old hat touched the chest and the underside of the muzzle. Both figures stay readable and nothing is cut, so it does not block. Mending it needs a wider gap beside a dead character or another drawing, both outside this slice's files. The orchestrator may want to name it in the merge request. Evidence: `reports/reviewer-12-overlap-probe.py`, `a picture of the frames, kept only in the working record`, `a picture of the frames, kept only in the working record`.
2. **The walk's report does not say whether the 360 px session had touch, and gives no measurement for sideways scrolling** (styleguide, "A change is checked in both layouts"). The page areas themselves, 1280 x 720 and 360 x 740, are the right ones. An open hint also dimmed most frames of the 1280 px run. No consequence found: the range changes no style, control or frame size, so the layout cannot move. The walk of Slice 5 should state both.

## Judged and found right

- The four `wolf-*.png` are the same git blobs as wolf 3 at edabba82 and at 8bc47261: no pixel changed, no darkening, no outline.
- Frame counts and sizes fit the unchanged data: 1, 5, 5 and 4 frames of 64 x 32. In every frame the lowest row of the figure is the bottom row, so `sink` 0 holds. Frame 0 of idle is 62 x 32.
- A standing mage or craftsman shares no pixel with the wolf, standing or biting, on either side. The dead craftsman shares 3 pixels with it, 9 before.
- All variants of the wolf are gone; `assets/sprite-variants/` holds its `README.md` alone, and the commit's own reader returns 0 variants. `wolf-head` is untouched.
- `README.md`: three packs and the game's own drawings, each PNG file named under exactly one source; the mage's section names the one directory and the four files, and agrees with the header of `scripts/mage-sprites.mjs`.
- `tests/view/icons.test.mjs`: the mage and the wolf stand under the game's own drawings, a credit is asked only of packs, and the removed expectations follow D-271 and `sprite-credits`. The remaining checks still fail on a file with no source, on a source `README.md` does not name, and on a pack in use with no credit. The tests of the invariant `sprite-credits` changed here; the entry already says what they now check.
- The ratio line of the skill's test: 34 / 32 = 1.06 and 22 / 62 = 0.35, by arithmetic from the sizes the styleguide gives.
- `guidelines/testing.md:435` says what the mage's test now compares; the change keeps the template's form.
- Styleguide, read whole: the range touches no role, token, control or layout, and the drawing agrees with "The style of the mage and of the wolf", its ban on darkening and outlining the wolf included.
- No code exists only to make a test pass, no reserved choice is taken, no screenshot is among the commits.
- The executor's own-work check and its judgment that the change alters what the player sees fit the change; its unchecked cases carry reasons.

## Trust boundary

`assets/sprites/**`: the four sheets hold only the chunks IHDR, IDAT and IEND, with alpha 0 or 255, and pass the commit's `checkPng`. `assets/sprite-variants/**` only loses files. At its reader I tried bytes after the end, a cut file, text named `.png`, an HTML file beside the picture, 1,000,000,000 frames, `__proto__` among the frames and a sink below the frame: each was refused, naming the file. A plain variant was taken. Probe: `reports/reviewer-12-input-probe.mjs`.

## Declined to judge

- The comment of `src/browser/sim/data/scene.ts:107` on LPC Wolf and the entry in `src/browser/view/credits.ts:66-77`: Slice 5 changes both by the plan.
- `tests/view/icons.test.mjs` failing on the wolf pack's credit line: ordered by the plan until Slice 5. By reading, the code still prints that line and the test expects it gone.
- Figures crossing while the wolf runs to or from the mage's left side: unchanged view code, not brought by the drawing.
- The look of the wolf: the human chose it as seen.

## Checks

- `git rev-parse` of the four sheets at 5761feb9, edabba82 and 8bc47261: equal.
- `python -B reports/reviewer-12-overlap-probe.py` from the repository root: exit 0, values above.
- `node reports/reviewer-12-readme-probe.mjs`: exit 0, no PNG file under none or more than one source.
- `node reports/reviewer-12-input-probe.mjs <copy> <sheets>`, the copy made by `git archive 5761feb9`: exit 0, seven refusals.
- `git diff --check edabba82 5761feb9`: exit 0.
- `git grep` at 5761feb9 for the pack's names, `four packs`, the old sizes and ratios, `sprite-variants` and the wolf's file names: only the two places left to Slice 5, the withdrawn fact's row in `foundations/environment_facts.md`, and places that stay true.

Not run: Node and Python tests, the full gate and the browser, by the handoff, so the test results and the walk are the executor's claims; `foundation_check.py`, because the working tree holds Slice 5's unfinished work. The executor's screenshot was not opened. No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `guidelines/styleguide-browser-view.md`, because the handoff asks to judge against it; `guidelines/testing.md`, because tests changed.
- `src/browser/sim/data/scene.ts`, `src/browser/view/scene-fight.ts`, parts of `scene-timeline.ts` and `scene-memory.ts`: where the wolf and the dead mage stand.
- `scripts/drawing-variants.mjs`, `assets/sprite-variants/README.md`, the header of `scripts/mage-sprites.mjs`, `credits.ts:50-100`: the boundary and the claims of `README.md`.
- D-271 (its first part), because the changed tests cite it; Slice 5 in `plan-2.md`, to see who owns the remaining text; `reports/reviewer-11-report.md`, for the previous slice's open points.

## Working copies

`.runs/reviewer-12/` in the task's worktree (the archive copy, sheets, two pictures): removed. Kept in `reports/`: the three probes and the two pictures named above, enlarged compositions of sprite files, not screenshots.

## Unread material

- `.claude/skills/loop2-play/SKILL.md`: only part of "Check the look of the scene" was read; `walkthrough.md` and `ui_check.md` were not, since I ran no browser.
- D-271 was read to the middle of its fourth paragraph.

## Searches not found or unclear

The slice's check `git diff -M --stat 8bc47261` cannot show the wolf's files as moved, since both paths existed at that commit; equal blobs show it instead.
