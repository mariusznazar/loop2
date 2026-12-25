# Report: executor of slice 17 (make-change)

**Status:** done

## Change

Commit `1ffbf51c` — `feat: :sparkles: dress the picture on a character's card on Siedziba in its gear`

| File | Added | Removed |
|---|---|---|
| src/browser/view/character-portrait.tsx | 26 | 11 |
| src/browser/character-portrait.css | 34 | 5 |
| src/browser/view/team-cards.tsx | 5 | 1 |
| tests/view/character-parts.test.mjs | 71 | 1 |
| tests/view/headquarters-screen.test.mjs | 44 | 3 |

`CharacterPortrait` takes an optional `gear`. Given it, the field holds the still `StandingFigure` and no
background sheet; without it, the sheet as before. The card on Siedziba passes `character.gear`; the header
of Postać and the send tile pass none.

## Checks

- Failing run first: `npm test -- tests/view/character-parts.test.mjs` exit 1 — "no sheet behind it: expected
  "", got url("/sprites/mage-idle.png")" and the CSS case "expected a match of /position: relative/".
- After the code, all exit 0: `npm test -- tests/view/character-parts.test.mjs` (12/12),
  `.../headquarters-screen.test.mjs` (68/68), `.../send-card.test.mjs` (62/62),
  `.../character-screen.test.mjs` (47/47), `npm test -- tests/invariants/test_browser_view_token_values.py`,
  `npm run typecheck`, `python -B .the-way/elements/common/foundation_check.py` (0 errors), `npx eslint` on
  the changed TS and test files; Prettier left the files unchanged.
- Not run: the full gate (`npm test`), by the limits of this computer.

## Changed existing test

`headquarters-screen.test.mjs`, the card-order case: it asserted that the picture's `backgroundImage` names
the idle sheet. Cause in the requirement (To do 5: the card shows the gear), so it now asserts that the
canvas of the picture draws `mage-body.png`. A new case there holds D-540 on the cards of two characters,
through a change of gear.

## Own-work check

Requirement most likely missed: the strip stands at the same size and shift as the sheet, so the card shows
the same part of the frame. Check in the running game: field 56 × 56, figure box 84 × 84, canvas 336 × 84 at
-14 / -28 inside the frame, in both layouts. A screenshot of the field with the figure, compared with the
same field with `mage-idle.png` as background, differed in 37 of 3192 pixels. The native first frame of
`mage-idle.png` and of the four start layers differ in 374 of 4096 pixels, so the difference seen is in the
pictures; the geometry matches.

## Walk

Chromium headless (Playwright CLI) on Windows 11, `npm run local` at https://127.0.0.1:55195; computer
layout 1280 × 720 and phone 360 × 740 with touch. State composed: two characters, one with cap, fur tunic,
leggings, shield and carrier, one with nothing; then gear changed through the screen Postać with no reload.

| Case | By what | Verdict |
|---|---|---|
| Computer: dressed card draws its six layers, undressed card the starting layers; still, hidden, clipped | reading of the page, screenshot | pass |
| Card under the pointer takes `highlight`, the field stays on `panel` | computed styles on hover | pass |
| A click (computer) and a tap (phone) on the picture lead to Postać | mouse and touch, address | pass |
| A cap and a leather tunic put on one character show on its card on return | UI, `data-dress` | pass |
| Everything taken off the other character: its card shows the starting clothes | UI, `data-dress` | pass |
| Phone: both cards, dressed and undressed; nothing scrolls sideways, no text over its frame, no small touch area | reading of the page, `phone-measure.js`, screenshot | pass |
| Side observation | console, server log | only the expected 401 of the session check and the expected mail `ESOCKET` |

Not checked: a card during a manual map run (the card reads `character.gear`, what the tiles show; no run was
started); the header of Postać and the send tile dressed (left to Slices 18 and 19); the look on a real phone.
Screenshots were inspected and removed; none is shown to the human.

## Choices

- The stylesheet places the figure for all three sizes (`card`, `head`, `tile`), though only `card` gets gear
  now, so that Slices 18 and 19 only pass `gear`. Rejected: the card rule alone. Cost if wrong: two unused
  rules until those slices. The `head` and `tile` rules are held by the CSS test only, not seen in a browser.
- Figure positioned absolutely at the shift tokens, its box one frame of the sheet
  (`sheet-width / var(--frames)`), so no new token.
- `gear` omitted means the sheet; the prop is `Readonly<Gear>`, with no `null` form.

## Reaches beyond the dispatch

`standing-figure.css`, `standing-strip.ts`, `camp.tsx`, `tokens.css` (portrait tokens), `headquarters.css`
(the card's link area, to see that the now positioned field does not cover it), `drawnPictures` users in
tests, `compose-state.mjs` and the sections of loop2-play on the phone layout and composing a state (for the
walk), `gear.ts`, `pieces.ts`, `types.ts` (to compose the state).

## Working copies

`.runs/executor-17/` (walk scripts, composed state, screenshots), `.runs/executor-17-*.log`, and my five files
under `.playwright-cli/`: all removed. Older files in `.playwright-cli/` predate my run and were left. The
local start was stopped (`npm run local:stop`); its database stays under `.runs/local-start/`, as the skill
gives.

## Other places that state what changed

Searched `character-portrait|CharacterPortrait|idle sheet|arkusz(a) stania|picture of a/the character` outside
`.the-way` and `foundations`. Changed: the module comment of `character-portrait.tsx` and the head comment of
`character-portrait.css`. Named only, outside my *Change*:

- `guidelines/styleguide-browser-view.md:166-175` — describes the picture as the idle sheet drawn at the token
  sizes, its file name and 64 px frame from `scene.ts`; says nothing of the figure in the gear, which the card
  now shows.
- `tests/view/character-screen.test.mjs:340` — "drawn from the archetype's idle sheet": still true until
  Slice 18.

No code taken over, no repeat.

**Unread material:** `guidelines/styleguide-browser-view.md` read in part (the headings, lines 1-10 and
150-200, and matches for "portrait|picture"); `.claude/skills/loop2-play/SKILL.md` lines 31-115 and further
sections used.

**Searches not found or unclear:** none
