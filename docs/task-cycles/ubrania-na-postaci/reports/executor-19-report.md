# Executor report: slice 19

**Status:** done with concerns (two places outside my *Change* still state the old sheet; see below).

**Commit:** `18c7a68e` feat: :sparkles: dress the picture on the tile of the send card in its gear (on `task/ubrania-na-postaci`, not pushed).

## Files changed (added / removed)
84 insertions and 84 deletions in all. Lines changed per file: `character-portrait.css` 25, `character-portrait.tsx` 31, `send-card.tsx` 1, `character-parts.test.mjs` 43, `character-screen.test.mjs` 6, `send-card.test.mjs` 62.
- `src/browser/view/send-card.tsx`: the tile passes `gear={character.gear}`.
- `src/browser/view/character-portrait.tsx`: `gear` is required, the sheet background and the `SCENE_MAGES` import are gone.
- `src/browser/character-portrait.css`: the background declarations of the sheet (`background-repeat`, `-size`, `-position`, `image-rendering`) are removed; comments follow.
- `tests/view/send-card.test.mjs`: new case for the dress of each tile and its change; the tiles case asserts no sheet.
- `tests/view/character-parts.test.mjs`: the case of the sheet without gear and the background asserts are removed.
- `tests/view/character-screen.test.mjs` (outside my *Change*): one assert read `background-size` of the header field, now read as the height of the strip (`--portrait-head-sheet-height`).

## Checks
- `npm test -- tests/view/send-card.test.mjs` before the code: 61 pass, 2 fail for the expected reason (sheet URL still set; no canvas to draw on). After: 63/63, exit 0.
- `npm test -- tests/view/character-parts.test.mjs` 11/11; `headquarters-screen` 68/68; `character-screen` 48/48; `map-page` 13/13; each exit 0.
- `npm test -- tests/invariants/test_browser_view_token_values.py`: 4 tests OK, exit 0.
- `npm run typecheck`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, exit 0.
- `npx prettier --check` and `npx eslint` on the changed files: clean.
- Not run: the full gate (common.md).

## Own-work check
Requirement: the tile wears the gear of its own character, keeps it after a change, and a tile that takes no pick is still dimmed. Check: the new jsdom case and the walk below. Both held.

## Changes of existing tests (cause in the requirement)
The slice removes the last caller of the sheet, so the case "drawn from the idle sheet of the archetype" (no gear) and the `background-size`/`background-position` asserts tested behaviour that no longer exists. Its D-445 assertions (hidden, no control, no text) stand in the case of the gear. The values of D-446 stay held by the token asserts and the case of the strip's size and shift.

## Walk (Windows, Playwright CLI headless Chromium, local start https://127.0.0.1:63466, map Skraj lasu)
The state was composed: mage Ala and craftsman Bob dressed in all five items, mage Cela and craftsman Dan undressed, craftsman Ewa dressed and in an earning loop.

| Case | By what | Verdict |
|---|---|---|
| Dressed tiles of both archetypes wear hat, coat, leggings, shield, pack; computer 1280 | read canvas dress and pixels | passed |
| Undressed tiles of both archetypes show the starting clothes | same | passed |
| Field 40 x 40, strip 240 x 60 at -10, -20; no sheet behind | measured boxes and computed style | passed |
| Tile that takes no pick wears the gear and is dimmed (`brightness(0.5)` on the picture wrapper) | computed style, screenshot | passed |
| Same in the phone layout, 360 px with touch | same | passed |
| Phone measure (side scroll, text over frame, touch targets) | `phone-measure.js` | passed, all lists empty |
| Hat taken off on the screen Postać, then back to the map page | tap "Zdejmij", read the tile | passed: the tile shows the starting hat |
| Side observation | console | only the ordinary 401 before sign-in |

What I did not check: other maps and other browsers (Firefox, Edge); the tile after a gear is worn out in a map run (only the player's take-off was walked). No errors outside the task's scope noticed. No requirement is left to a later slice.

Screenshots (pushed, branch `loop2/ubrania-na-postaci` of `mariusznazar/screenshots`; made-up account only):
![Send card, computer layout](https://github.com/mariusznazar/screenshots/blob/9de6e07c3a99daa5102db8175b3ccd416cb8fc6b/loop2/ubrania-na-postaci/s19-send-card-desk.png?raw=true)
![Send card, phone layout](https://github.com/mariusznazar/screenshots/blob/9de6e07c3a99daa5102db8175b3ccd416cb8fc6b/loop2/ubrania-na-postaci/s19-send-card-phone.png?raw=true)

## Other places that state what changed
Searched tracked files (without `.the-way`) for "idle sheet", "arkusz stania", "sheet drawn", "character-portrait.tsx".
Named, not changed (outside my *Change*):
- `guidelines/styleguide-browser-view.md:165-174` (rule "No value in place of a design token"): says `character-portrait.tsx` takes the file name of the standing sheet and its 64 px frame from `sim/data/scene.ts`. **This is now false.**
- `src/browser/tokens.css:128` and the `Source:` comments of the `*-sheet-width/height` tokens (lines 130-136, 421-422): "the idle sheet drawn in the field". They now size the strip; line 128 is the one that states today's behaviour.
- `src/browser/character-screen.css:274`: "with the idle sheet inside it at its place" (the figure of Postać, changed by an earlier slice).
Token names `*-sheet-*` are kept.
No code was taken over.

## Choices
- Removed the dead background declarations rather than keep them. Rejected: keeping them to leave `character-screen.test.mjs` untouched; cost if wrong: one assert and three rules to restore.

## Reach beyond the dispatch
`src/browser/styles.css` (the dim rule of the tile), `src/browser/standing-figure.css`, `tests/view/headquarters-screen.test.mjs` and `character-screen.test.mjs` (how earlier slices test the dress), `sim` files to compose the walk's state.

## Working copies
`.runs/executor-19/` (state script and screenshots clone) and `.playwright-cli/` were removed. `.runs/checks/s19-console.txt` stays, as the play skill gives. The local start was stopped.

**Unread material:** `tests/view/send-card.test.mjs` read to line 360, the rest by search; `.claude/skills/loop2-play/SKILL.md` whole.

**Searches not found or unclear:** none.
