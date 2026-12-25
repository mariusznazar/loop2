# Report: executor of slice 22 — the style guide and the stylesheets speak of the layers

**Status:** done with concerns (three small points under "Concerns").

## Commit and files

Commit `fcf257eb` — docs: :memo: speak of the layers in the style guide and the stylesheets

| File | + | - |
|---|---|---|
| guidelines/styleguide-browser-view.md | 35 | 22 |
| src/browser/character-screen.css | 3 | 15 |
| src/browser/headquarters.css | 4 | 4 |
| src/browser/styles.css | 9 | 9 |
| src/browser/tokens.css | 7 | 7 |

`headquarters.css` and `tokens.css` are outside the section's *Change*. The first: its comment named `.camp-member img`, which the slice's `git grep` check must not find. The second: the handoff's note from slice 19 names its comments; only comment words changed, no token name or value.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 (4 tests) |
| `npm test -- tests/view/camp-picture.test.mjs` | 0 (8) |
| `npm test -- tests/view/character-screen.test.mjs` | 0 (48) |
| `git grep -nE 'camp-member img\|character-figure img' -- src guidelines` | 1, prints nothing |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 2 warnings |

Also run, one file per call through the heavy queue, each exit 0: `test_design_token_sources.py` (2), `test_design_token_contrast.py` (5), `test_browser_view_focus_outline.py` (3), `headquarters-screen.test.mjs` (68), `character-gear.test.mjs` (21), `shared-controls.test.mjs` (183), `scene-look.test.mjs` (11).

One call of mine failed: `npm test --` with three files at once exits 2 ("Expected exactly one test file"), so nothing ran; rerun one by one as above.

Not run: the full gate (forbidden on this computer). No test written: the slice changes prose, comments and two selectors that match no element.

## Own-work check

Requirement most likely missed: "no rule of the style guide changes its meaning" together with every statement about the standing sheet being true now. Check: compared each rewritten passage with the code (`standing-figure.tsx`, `standing-strip.ts`, `character-figure.tsx`, `character-portrait.tsx`, `worn-things.ts`, `drawings-list.ts` `outfitsOf`, `mage-sprites.mjs`), and measured `mage-bend.png` with `sheet-frames.mjs measure`: frame 3 is 22 x 34 px, the whole standing figure the style numbers describe.

## Walk

The change removes two selectors that match nothing, so no behaviour should alter; walked as the section asks. Windows 11, `playwright-cli` 0.1.22 headless, local start at https://127.0.0.1:57948, one new account and one mage in starting clothes, default window 1280 x 720. Verdicts rest on computed `animation-name`, `getAnimations()` and `translate` of the elements.

| Case | By what | Verdict |
|---|---|---|
| Siedziba: fire and figure of the band move | computed style | passed (`scene-frames`, 1 running each; translate changes between readings) |
| Siedziba: both stand under reduced motion | emulated `prefers-reduced-motion: reduce` | passed (`none`, 0 running) |
| Siedziba: picture on the card stays still | computed style | passed |
| Postac: figure among the slots moves; header picture still | two readings 250 ms apart | passed (translate -25% then -50%; header `none`) |
| Postac: figure stands under reduced motion | emulated | passed (`none`, 0 running) |
| Side observation | console, screenshots | one 401 on `/api/account` before sign-in; two Canvas2D `willReadFrequently` warnings caused by my own `getImageData` probe |

Not checked: the phone layout, a dressed character, a second archetype, the map run and the drawings page (no code of them changed). The screenshots were only inspected, not kept or published: the slice alters no appearance.

## Reaches beyond the dispatch

Read `standing-figure.tsx`, `standing-strip.ts`, `camp.tsx`, `character-figure.tsx`, `character-portrait.tsx`, `character-portrait.css`, `headquarters.css`, part of `worn-things.ts`, `drawings-list.ts` (`outfitsOf`), `drawings-page.tsx` (the choice "Ubranie"), `scene-timeline.ts` (`metThing`), `scene-archetype.ts` (head), head of `mage-sprites.mjs` and of `parts.json`, `.claude/skills/loop2-scene-art/SKILL.md:170-235`, `tokens.css:122-141` — to write sentences true to the code.

## Working copies

`.runs/executor-22/` (edit script, walk scripts, logs, screenshots) — removed. The local start was stopped with `npm run local:stop` and the browser session closed. `.runs/local-start/` and `.playwright-cli/` are the product tools' own files.

## Other places that state what changed

Searched with `rg -U` over git-tracked files (without `.the-way`): `idle\s+sheets?`, `standing\s+sheets?`, `arkusz\w*\s+stania`, `camp-member\s+img`, `character-figure\s+img`, `same\s+keyframes`, `figure\s+by\s+the`; plus `git grep` for `scene-frames` and `-sheet-(width|height)`.

Changed: the places in the five files above.

Only named, outside my *Change*:
- `foundations/decisions.md:5224` (D-445): "moving in the frames of its idle sheet".
- `foundations/decisions.md:12596` (D-389): "each character in the frames of its idle sheet".
- `tests/view/character-screen.test.mjs:1129` quotes that sentence of D-445, so it moves with it.
  (The plan's rows 3 and 4 change the examples of these entries; their text still says "idle sheet". "Frames of its idle sheet" now means the standing frames of the layers.)

Left as true: `scene.ts:169-171` and `scene-timeline.ts:285` (creatures), `tests/view/scene-picture.test.mjs:1961` (wolf), `tests/mage-sprites.test.mjs:82` (a test figure's own sheet).

No code was taken over.

## Choices

- The style guide says how a worn thing is added by pointing to the section "A new worn thing" of the scene-art skill (spec, "Beside the choice"). Rejected: repeating the steps; cost if wrong, one paragraph to add.
- Token names `--*-sheet-*` kept; renaming them was not asked.
- The rule `.camp-fire img` stays in `styles.css`; only its comments now speak of the fire and of the shared keyframes. Rejected: moving it to `headquarters.css`.
- The scene-layer line of "The screen of a map run" says the mage is several pictures in standing, running and dying (layers) and in described movements (parts); it claims nothing of the bending sheet.

## Concerns

1. D-445 and D-389 still say "idle sheet" (above).
2. `.camp-fire img` in `styles.css` is now a rule of one screen, while the style guide says such rules do not stand there; it stays beside the keyframes. Moving it (with the style guide sentence "animacja klatek ognia pasa obozu") is a separate small decision.
3. The comments of the `--portrait-*-shift-*` and `--character-tile-shift-*` tokens still say "the shift of the sheet in the field"; read as the strip of frames, it holds, so I left them.

**Unread material:** `foundations/decisions.md`, `foundations/part_map.md` — read the ranges given. `.the-way/product-guidelines/styleguide/SKILL.md` whole. `guidelines/styleguide-browser-view.md` — read 105-192, 850-961, 1638-1937, the ranges of the section. `.claude/skills/loop2-play/SKILL.md` — 25-119.

**Searches not found or unclear:** none
