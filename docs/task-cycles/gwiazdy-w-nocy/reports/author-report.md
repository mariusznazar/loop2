# Report of the one author — gwiazdy-w-nocy

**Status:** done

## Files and commits

Commit `0cbe5d399d2a48e36b78eaf08fb775564fd357b2` on `task/gwiazdy-w-nocy` (base `691d0f6f6`), not pushed.

| File | + | - |
|---|---|---|
| `foundations/decisions.md` | 19 | 6 |
| `guidelines/styleguide-browser-view.md` | 2 | 2 |
| `src/browser/tokens.css` | 1 | 0 |
| `src/browser/view/scene-look.ts` | 5 | 0 |
| `src/browser/view/stage-finish.ts` | 13 | 5 |
| `src/browser/view/stage-stars.ts` (new) | 66 | 0 |
| `src/browser/view/stage-weather.ts` | 9 | 4 |
| `src/browser/view/stage.ts` | 3 | 0 |
| `tests/view/scene-look.test.mjs` | 21 | 1 |
| `tests/view/scene-stage-stars.test.mjs` (new) | 107 | 0 |
| `tests/view/scene-stage-weather.test.mjs` | 2 | 0 |

How it works: the look holds the colour of the stars only for the time `night` with the weather `clear`, and null otherwise. A star is one pixel of the scene drawn before the landscape; it leaves the colour of the sky and sets the opacity of its pixel to 0, which whatever is drawn over it gives back. The finish puts the colour of the star in where the opacity is missing, after the blur and before the warmth, the gold and the cold layer; frost and specks come on top as before.

## Checks

Each on the final code, exit code 0 unless said otherwise:

- `npm run build`; `npm run typecheck`
- `node --test --test-concurrency=2 tests/view/scene-*.test.mjs tests/view/map-landscape.test.mjs`: 854 tests, 0 failed
- `npm test -- <file>`, one file each: `tests/invariants/test_browser_view_token_values.py`, `test_design_token_sources.py`, `test_design_token_contrast.py`, `test_browser_view_framework.py`; `tests/quality/test_function_and_file_size.py`, `test_styleguide_length.py`, `test_guideline_tables.py`, `test_quality_invariants.py`
- `npx eslint` and `npx prettier --check` on the changed code and test files, `tokens.css` and the styleguide
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors; `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings

After the eight invariant and quality files ran, one sentence of the *Rationale* of D-1300 was removed; the foundation check ran again after it, those eight did not. `npx prettier --check foundations/decisions.md` warns, and the file at the base differs from Prettier's output too.

Not run: the full `npm test` (the handoff leaves it to CI), and so the browser tests of `tests/browser/`.

Failing runs, each a fault put into the built file while the one named test ran (`node --test --test-name-pattern <name> <file>`, exit code 1), the file then restored and built anew:

| Test | Fault that made it fail |
|---|---|
| the look has stars … on every map with a clear night and on no other map (D-1300) | the weather left out of the condition; the time left out of it |
| each star fills one whole pixel … | a star two pixels high; stars spread under the horizon |
| no star touches another | the first pair of traits I took, 5 and 6 (a real failure of the first version: stars 55,64 and 56,64) |
| every quarter of the width of the sky has stars … | stars in the left quarter only |
| the stars stand in the same places each time a stage is opened | places taken by chance |
| a look without stars puts nothing into the scene | the null of the look ignored |
| the stars are drawn before everything else | the order of the stars set to 1 |
| the stars give back the shape and the material … | the material not given back |

The code was written before its tests. Two faults were not caught by "each star fills one whole pixel": a star at a fraction of a pixel and one half a pixel wide. The shared mesh of boxes rounds edges to whole pixels, so the drawn picture stays right.

No test holds these, and only the browser showed them: that a star is sharp under the blur, that it tints with the sky, that the landscape covers it. They happen on the graphics card.

## Own-work check and walk

System: Windows 11, headless Chromium of `playwright-core`, drawing with `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`, the still picture absent. Two ways: **game** is the built game of `scripts/local-start.mjs` at `https://127.0.0.1:63664`, states composed with the game's own functions, a made-up account at `example.test`; **bench** is a page of mine that opens the real stage code with set strengths and compares each picture with the same one without stars.

| Case | By what | Verdict |
|---|---|---|
| Stars on both maps, at 672 × 304 and 336 × 152 | game, bench | good: 32 visible on the slope, 34 in the forest, same at both sizes; the mockup has about 28 |
| Sharp also at the upper edge | bench, pixels read | good: every star is the plain `#d6dcf0`; contrast with what lies behind it from 6.7:1 to 8.4:1 |
| Full warmth, tints with the sky | game (played to streak 240), bench | good: `#ead8da`, from 6.7:1 |
| Gold of a completion | game (forest solved), bench | good: `#f3d9ae`, from 6.8:1 |
| Cold layer | bench at full strength; game only while the layer came on, before the window of the end covered the scene | good on the bench: `#d2dcf7`, from 6.6:1; full strength not seen in the game |
| Behind hills, trees, rocks, frost | game, bench | good: no star seen on them; frost covers the stars under it |
| Behind the badge, a flying icon, a figure, a speck | game | no star was seen on any of them, but none was seen passing over a star; they are drawn later by construction |
| Still while the run goes on | game, 3 s apart | good: the same places; four stars at the top went under growing frost and the rest changed by one level with the warmth |
| Same after a reload and after „Restart” | game, 672 × 304; reload also on the phone | good: after „Restart” the same 31 found as at the entry; after the reload the same 27 as just before it, frost over the others. „Restart” was not pressed on the phone |
| Same under reduced motion | game, both sizes | good |
| None on „Pustkowie — legowisko II” and „Zbocze — grań III” | game, bench | good: the picture equals the one without stars in every state |
| Fight close-up | game | good: a few stars at the top, as intended |
| Side observation | game | stars go grey with the player's pause like the rest of the scene; no `uncaught`, `saved-game-load` or `scene-not-drawn` line in the console |

The game finds one star fewer than the bench on the slope, which my reader dropped for a light neighbour or a covered pixel; I did not look which.

What I did not check: another graphics card or browser, a real phone, the return of a lost drawing context, the full console and chronicle, which I did not save to `.runs/checks/` (I only listened for the game's own error lines).

The frost against the ground (D-271): the stars in the outer 16 pixels give the better of outline and fill 7.27:1 or more in all four states, against 3.09:1 of the worst colours in `tests/view/scene-frost-contrast.test.mjs`, so its table stays right and unchanged.

## Screenshots

Repository `github.com/mariusznazar/screenshots`, branch `loop2/gwiazdy-w-nocy`, commit `cf53739d85a08e8804b950529e77e6de328759b9`:

- ![Zbocze — hala with stars](https://github.com/mariusznazar/screenshots/blob/cf53739d85a08e8804b950529e77e6de328759b9/loop2/gwiazdy-w-nocy/stars-slope.png?raw=true)
- ![Las — wataha III with stars](https://github.com/mariusznazar/screenshots/blob/cf53739d85a08e8804b950529e77e6de328759b9/loop2/gwiazdy-w-nocy/stars-forest.png?raw=true)
- ![Full warmth, gold, the cold layer (from the bench, not the game), frost](https://github.com/mariusznazar/screenshots/blob/cf53739d85a08e8804b950529e77e6de328759b9/loop2/gwiazdy-w-nocy/stars-tints.png?raw=true)
- ![Both maps at the size of the phone](https://github.com/mariusznazar/screenshots/blob/cf53739d85a08e8804b950529e77e6de328759b9/loop2/gwiazdy-w-nocy/stars-phone.png?raw=true)
- ![The fight close-up](https://github.com/mariusznazar/screenshots/blob/cf53739d85a08e8804b950529e77e6de328759b9/loop2/gwiazdy-w-nocy/stars-fight.png?raw=true)
- ![Dust and blizzard, no stars](https://github.com/mariusznazar/screenshots/blob/cf53739d85a08e8804b950529e77e6de328759b9/loop2/gwiazdy-w-nocy/no-stars-dust-blizzard.png?raw=true)

## Foundation entries

- **D-1300** (new) — `row 1`, `row 2`. EN: The sky of the scene shows stars on every map with a clear night and on no other, its colour stays, and the stars stand still and do not twinkle. PL: Niebo sceny pokazuje gwiazdy na każdej mapie z bezchmurną nocą i na żadnej innej, kolor nieba zostaje, a gwiazdy stoją nieruchomo i nie mrugają. Row 1 is held by a test; *Verification* names the stillness on the drawn canvas as unchecked. The *Rationale* says that row 2 is an answer of the advisor given in the author's name and not confirmed by him.
- **D-271** (changed) — `the cycle's`; the task's *Decisions in play* orders it. EN: The view may draw the sky in one flat colour with its stars without a picture file. PL: Widok może rysować bez pliku obrazka niebo w jednym kolorze razem z gwiazdami. Changed: the binding sentence, one word of its existing example ("the sky with its stars"), two sentences of the *Rationale*, and the item on the sky in *Rejected*, which stays `unknown` and now names the stars.

## Other places that state what changed

Searched for `one flat colour`, `flat colour`, `star`, `gwiazd`, `jednym kolorem`, `sky` and `D-271` in the decisions and other foundation files, the guidelines, the project's skills, `src/browser/AGENTS.md` and `src/browser/`. Changed: the places of D-271 above, the point „Warstwy sceny od dołu” of the styleguide and the list of decisions of that section, the header of `stage-finish.ts`. Only read: `.claude/skills/loop2-scene-art/SKILL.md` speaks of the sky of the still pictures, which show full daylight, so it stays right.

Repeats: the stars use `shareOf` and `boxesMesh` of `stage-weather.ts`, now exported, instead of copies.

## Choices

- Colour `#d6dcf0`, the colour of the stars in the mockup. Rejected: a warmer or dimmer one. Cost if wrong: one token.
- 70 places down to the horizon, one layout for both maps. Rejected: a layout for each map, which would need the map in the stage. Cost if wrong: two maps share a sky.
- Places from a fixed reckoning, its two traits searched so that no star lies within 3 pixels of another. Rejected: a written list of 70 places. Cost if wrong: a change of `shareOf` moves the stars, and the tests tell only of touching or badly spread ones.
- The star marks its pixel by its opacity. Rejected: a second target for the stars, which costs a drawing more and has to repeat the landscape to be covered. Cost if wrong: a later part of the scene drawn with an opacity below 1 and without blending would show the colour of the star, or of the plain sky on maps without stars.
- The mesh of the stars imports from `stage-weather.ts`. Rejected: a new shared file, a wider change while another session works on the scene.

No invariant test changed. In `scene-look.test.mjs` the expected look at noon gained `stars: null`, the night's list of tokens gained the star, and one call in `scene-stage-weather.test.mjs` gained the two new fields.

## Working copies and reaches

- `.runs/author/` of the worktree (scripts, pictures): removed. `.runs/screenshots/` (clone): removed after the push. The local game is stopped, the browsers closed.
- Against the handoff, two one-off edit scripts (`ed.py`, `ed2.py`) stood for a while in the session's scratch directory, `the scratch directory of the session`; both removed.
- Reaches beyond the dispatch: none besides the push of the screenshots to their repository, which the skill `loop2-play` gives.
- Left as products of the repository's own tools: `.runs/quality-venv/`, `.runs/local-start/`, `node_modules/`, `dist/`.

**Unread material:** none of what the handoff names.

**Searches not found or unclear:** none

**Questions:** none
