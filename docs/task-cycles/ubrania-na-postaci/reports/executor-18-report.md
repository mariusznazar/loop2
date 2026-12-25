# Report: executor of slice 18 (make-change)

**Status:** done

## Change

Commit `032cf2c4` — `feat: :sparkles: dress the figure and the header picture of the screen Postać in their gear`.

| File | + | - |
|---|---|---|
| `src/browser/view/character-figure.tsx` | 24 | 29 |
| `src/browser/view/character-gear.tsx` | 4 | 1 |
| `src/browser/view/character-screen.tsx` | 5 | 1 |
| `tests/view/character-screen.test.mjs` | 120 | 16 |

- `CharacterFigure` takes `gear` and draws `StandingFigure` moving, in the same box, size and place. Its `figureSprite` export is removed; it had no caller outside the file.
- `CharacterGear` and the header card pass `character.gear`.
- The CSS rule `.character-figure img` stays, as the Goal says (Slice 22).

## Checks

- Failing run first: `npm test -- tests/view/character-screen.test.mjs`, exit 1. Three assertion failures (`no sheet behind it`, `it moves in its standing frames`, `fiberCap put on`), 45 passing.
- After the code: same command, exit 0, 48 pass.
- `npm test -- tests/view/character-gear.test.mjs`: exit 0, 21 pass.
- `npm test -- tests/view/character-gear-pick.test.mjs`: exit 0, 16 pass.
- `npm run typecheck`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- Full `npm test`: not run (common.md). `tests/view/character-parts.test.mjs`, `headquarters-screen.test.mjs` and `standing-figure.test.mjs`: not run; they are not among the slice's Checks and no file they test changed.
- No test was flaky; no command ran over 15 minutes.

## Own-work check

Requirement: the box of 32 x 34 holds the dressed figure (it stands where the unclothed one did). Check: the alpha bounds of the figure's canvas, all four frames, in the running game, for each worn thing and all together, both archetypes. The box is columns 16-47 and rows 30-63 of a frame. Measured, all together: mage columns 20-43, rows 31-63; craftsman columns 20-44, rows 30-63. Everything lies inside. The craftsman's hat reaches the top row of the box. Met.

## Walk (walkthrough.md)

The change alters what the screen Postać shows. `npm run local`, `https://127.0.0.1:61319`, Windows 11, Playwright CLI 0.1.22 with headless Chromium, 1280 x 720 with mouse, then 360 x 740 with touch.

State: account and character made through the UI. The chest, a second character (craftsman) and, for the broken-thing case, a cap with wear 479 of 480 were written into the save through `PUT /api/saved-game`. Putting on, taking off and entering the map were done in the UI.

| Case | By what | Verdict |
|---|---|---|
| Each of head, three torso things, legs, second hand, back: put on and take off, mage and craftsman, computer | tiles and pick cells; canvas pixels | pass: figure changes at once, header has identical pixels, taking off returns the bare pixels |
| The same in the phone layout | taps | pass |
| Box 32 x 34 (128 x 136 px on screen) holds the dressed figure | canvas alpha bounds | pass (numbers above) |
| Figure moves, header still | computed `animation-name` | pass: figure `scene-frames`, header `none` |
| Reduced motion | emulated `prefers-reduced-motion: reduce` | pass: figure `none` |
| Manual map run where the worn cap broke | Skraj lasu to minute 8, then `#/postac/1` | pass: run head `null`, tile still names the cap (1/480 min), tiles disabled, figure and header pixels identical; screenshot shows the cap |
| Phone layout measure | `phone-measure.js` | pass: no side scroll, no text over a frame, no touch area under 48 px |
| Side observation | console | one `saved-game-rescue ... kind=shape` line, from my copied craftsman, which carried the mage's spell skills; the game showed its "Zapis był uszkodzony" sentence. Caused by my seeding, not by the change |

Not checked in the browser: an earning loop, a paused and an ended (dead) run as separate states (the tests cover the loop; the figure takes the same `character.gear` in all); Firefox, Edge and a real phone. Left to other slices: the other places of To do item 5 (picture band, card on Siedziba, tile "Wyślij na wyprawę", tutorial, met figure).

No screenshot is published to `github.com/mariusznazar/screenshots`: I showed none to the human. I inspected them (computer, phone, broken-thing run) and removed them.

## Other places that state what changed

Searched (`git ls-files | rg -U`, `.the-way` out): `idle sheet`, `arkusz... stania`, `character-figure.tsx`, `figureSprite`, `scene-sheet`; and `ludzik`, `arkusz` in the styleguide.

Stale, outside my Change, named only:
- `src/browser/character-screen.css:273-280`: the comment says the box holds the idle sheet and that its frames are those of `.scene-sheet`. The figure is now the strip of `standing-figure.css`. This is the comment the handoff's note from slice 16 points at; the file is not in this slice's Change.
- `src/browser/character-screen.css:291-298`: the rule `.character-figure img` meets nothing now (kept for Slice 22).
- `src/browser/sim/data/scene.ts:474-480`: the comment of `CHARACTER_FIGURE` says its picture is the idle sheet, with columns 21-42 for both archetypes. Dressed, it is 20-43 (mage) and 20-44 (craftsman); rows are still 30-63, and the box holds them.
- `guidelines/styleguide-browser-view.md:159-161`: "rozmiar jego pola i położenie arkusza stoją w TypeScripcie"; still true of the place of the frame, though "arkusz" is now a strip on a canvas.

Still true, left: D-445 "moving in the frames of its idle sheet" (the strip is those frames), `character-portrait.tsx` and `.css` (callers without gear still draw the sheet).

Code taken over: none; the figure uses the shared `StandingFigure`.

## Choices

- The figure keeps its two wrapper boxes (`.character-figure`, `.character-figure-sprite`) and reads the frame size from `SCENE_MAGES`. Rejected: sizing the box from `standingStrip`; same numbers, one more import. Cost if wrong: none seen.
- Existing tests changed by cause of the requirement (the figure and header picture are no longer the idle sheet): the header case and the figure case of `character-screen.test.mjs` now assert the drawn layers in place of `img src` and `background-image`.

## Reach beyond the dispatch

- `standing-strip.ts`, `scene-sprite.ts`, `scene-sheet.tsx`, `standing-figure.css`, `character-portrait.tsx/.css`, `camp.tsx` (part), `character-screen.css` (part), `scene.ts` (parts), `saved-game.ts` (`piece`): geometry of the strip, the rules that reach the figure, the save shape for the walk.
- `page-document.mjs`, `standing-figure.test.mjs`, `character-parts.test.mjs`, `character-gear.test.mjs` (parts): the handoff's doubles and the existing cases.
- `loop2-play/SKILL.md` lines 1-330: phone layout and console.
- By mistake: the first 5 lines of `reports/executor-17-report.md`, a record the handoff does not name. Nothing from it was used.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1-1408 and the section "The screen Postać" (1749-1778); lines 1409-1748 and 1779-1979 not read (over the read limit; searched for `ludzik` and `arkusz`, the other screens and the scene).

## Searches not found or unclear

none

## Working copies

`.runs/executor-18/` (walk scripts, screenshots) and `.runs/executor-18-*.log` in the worktree: removed. The local game was stopped with `npm run local:stop` and the browser closed.

## Problems observed

none beyond the above.
