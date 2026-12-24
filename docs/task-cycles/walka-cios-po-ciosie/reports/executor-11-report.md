# Report - executor of slice 11

**Status:** done with concerns

Concerns: (1) `CREATURE_BOXES` is added and tested, but nothing reads it yet: the page shows each
spell picture and sign in its own motion at one fixed place, not on a creature. (2) The page now shows
a movement of an animal, a spell and a sign that the scene of a map run does not draw yet; that is for
a later slice.

## Commit and files

Commit `1b9810c5` "feat: :sparkles: show the fight's drawings on the drawings page and load them".

| File | + | - |
|---|---|---|
| src/browser/drawings/clip-rows.ts (new) | 257 | 0 |
| src/browser/drawings/drawing-unit.ts | 15 | 5 |
| src/browser/drawings/drawings-list.ts | 67 | 32 |
| src/browser/drawings/motion.ts | 10 | 9 |
| src/browser/sim/data/creature-movements.ts | 13 | 0 |
| src/browser/view/scene-pictures.ts | 39 | 4 |
| tests/view/creature-movements.test.mjs | 27 | 0 |
| tests/view/drawings-list.test.mjs | 163 | 4 |
| tests/view/drawings-motion.test.mjs | 25 | 0 |
| tests/view/scene-pictures.test.mjs | 25 | 1 |

Screenshots, pushed to the public screenshots repository, commit
`0fe0dddad16731de29732b1d605c16d88acdc7a9` (1400 px wide, both sizes of each row; no account data):

![Drawings page, wolf](https://github.com/mariusznazar/screenshots/blob/0fe0dddad16731de29732b1d605c16d88acdc7a9/loop2/walka-cios-po-ciosie/drawings-wolf.png?raw=true)
![Drawings page, bear](https://github.com/mariusznazar/screenshots/blob/0fe0dddad16731de29732b1d605c16d88acdc7a9/loop2/walka-cios-po-ciosie/drawings-bear.png?raw=true)
![Drawings page, fox](https://github.com/mariusznazar/screenshots/blob/0fe0dddad16731de29732b1d605c16d88acdc7a9/loop2/walka-cios-po-ciosie/drawings-fox.png?raw=true)
![Drawings page, spells](https://github.com/mariusznazar/screenshots/blob/0fe0dddad16731de29732b1d605c16d88acdc7a9/loop2/walka-cios-po-ciosie/drawings-spells.png?raw=true)
![Drawings page, signs](https://github.com/mariusznazar/screenshots/blob/0fe0dddad16731de29732b1d605c16d88acdc7a9/loop2/walka-cios-po-ciosie/drawings-signs.png?raw=true)
![Drawings page, weapons](https://github.com/mariusznazar/screenshots/blob/0fe0dddad16731de29732b1d605c16d88acdc7a9/loop2/walka-cios-po-ciosie/drawings-weapons.png?raw=true)

## Checks

| Command | Exit | Note |
|---|---|---|
| `node --test --test-concurrency=2 tests/view/drawings-list.test.mjs` with `src/browser/drawings` at the slice's base and the new tests | 1 | 7 failing, 21 passing: the four new cases, the labels case and both "every picture the scene loads is on the list" cases. Run after the code was written, by restoring the base sources, not before it. `dist/` was the build of the base, so `SCENE_PICTURES` was the old set; the two coverage cases failed anyway |
| `npm run typecheck` (outside the queue) | 0 | run again after the last source edits of comments except one header reflow; `npm run build` 0 after it |
| `npm run build` (outside the queue) | 0 | |
| `node node_modules/typescript-compiler/bin/tsc -p tsconfig.drawings.json --noEmit` | 1, then 0 | first run: `ACTIONS` did not fit my `actions` type; fixed with `Pick<ActionDef, "label" \| "combat">` |
| `node --test --test-concurrency=2` of drawings-list, drawings-motion, drawings-page, drawings-unit, scene-pictures, scene-picture, scene-host | 1, then 0 | first run: 4 drawings files failed to compile (the type error above). Last run, with creature-movements added: 247 pass, 0 fail |
| queue: `npm test -- tests/invariants/test_application_build_drawings.py` | 0 | before the comment edits |
| queue: `npm test -- tests/quality/test_function_and_file_size.py` | 0 | run again after the commit, 0 |
| queue: `npm test -- tests/invariants/test_simulation_isolation.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npx eslint src/browser/drawings src/browser/view/scene-pictures.ts tests/view` | 0 | |
| `npx prettier --check src/browser` | 0 | |
| `npm run drawings -- --build-only` | 0 | served afterwards with `serveDrawings`, so that no default browser opened |

Not run: the full gate (CI on the request); Stryker (no logic of the simulation changed, data only).
No test or build ran longer than 15 minutes. No invariant test was added or changed.
The new case of `creature-movements.test.mjs` (the boxes) and those of `drawings-motion` and
`scene-pictures` were not seen failing.

**Mismatch with the plan's check:** the first build and typecheck waited until 5 GB was free.

## Own-work check

Requirement most likely unmet: "the page names no creature, spell or thing in its code". Check:
`rg -n "wolf|bear|fox|spark|gust|gale|ember|frost|stick|club|spear" src/browser/drawings` - one hit,
`position: sticky` in `drawings.css`. The page does hold its own Polish words for the kinds of a
creature's doing (`DOING_LABELS` in `clip-rows.ts`), as it already does for sheet motions
(`MOTION_LABELS`); an unknown doing stands under its identifier.

## Walk through the running product

Where: the built drawings page (`dist/drawings/`) on `http://127.0.0.1:<port>/rysunki/`, Windows,
headless Chromium of Playwright CLI 0.1.22, viewport 1400 px wide, first map, streak 0.

| Case | By what | Verdict |
|---|---|---|
| each animal has a row for each of its 11 movements beside its 4 sheet rows, Polish labels | screen, reading of the rows and screenshots | passed: wolf, bear, fox, each cell inked in both sizes |
| each spell has a row for each of its two pictures, both sizes | screen | passed: 10 rows |
| each sign has a row | screen | passed: 3 rows (Zawierucha, Żar, Szron) |
| each weapon stands in its straight and slanted drawing | screen | passed: 5 rows |
| the cells move | canvas contents sampled 8 times over about 1 s | passed: 13 of 15 wolf rows changed, 5 of 10 spell rows (the others rest between plays), 3 of 3 signs |
| under reduced motion the cells stand | `emulateMedia` reducedMotion, same sampling | passed: 0 rows changed; which image they stand on is held by unit tests |
| the character's movement rows and each new movement of the character (To do 10) | existing test of the labels; not looked at again on screen | not checked on screen in this slice |
| side observation | console | one 404 for `/favicon.ico` of the local page, no error of the page |

What I did not check: the phone layout; other maps and the required streak; the variants' cells of
the new rows on screen (no variant of an animal stands in the repository; held by unit tests); the
game's own scene, which only loads the new pictures - no run of the game in a browser was made, so
that the loading of the five new pictures in the game rests on the unit tests of the set and on the
drawings page loading the same files.

Left to a later slice: drawing the animals' movements, the spells and the signs in the scene of a map
run, and placing spells and signs on a creature.

## Choices

- New file `clip-rows.ts` for the rows of animals, spells, signs and weapons, instead of
  `movement-rows.ts` (which holds the character's) or `drawings-list.ts` (would pass 800 lines' half
  with another kind of work in it). Not in the plan's *Change*; `movement-rows.ts` stayed unchanged.
  Cost if wrong: a move of a file.
- One new kind of drawing, `clip` (timed images of sprites), for all four, rather than a sheet drawing
  with a fixed frame.
- Spells, signs and weapons are three groups under "Rzeczy": "czary", "znaki", "broń". Rejected: a
  group per spell or thing (identifiers would clash with the props, e.g. the stick).
- Spell pictures and signs play in place, their cells bottom on the ground line; `place`, `castFrom`
  and `anchor` are not applied. Rejected: composing them over a creature, which would be a second
  drawing of what the scene does not draw yet (D-600 asks for the scene's own code). Cost if wrong:
  the human judges the picture without its place; a later slice that draws it should put it on the
  page then.
- A sign has no name in the data, so its row carries the labels of the actions that leave its effect.
- "Weapon" is a thing of `things` whose item has `weapon`. The other held things (bandage, poultice,
  belt) stand in the character's movement rows.
- A variant of an animal draws a movement on its own sheets where it has all the sheets the movement
  uses, else a gap naming the lacking ones.
- `picturesOfScene` takes a third argument, the data of a fight that bring pictures, with the game's
  as default.
- `CREATURE_BOXES` in `creature-movements.ts`, as `left, right, top, bottom` with right and bottom
  excluded; the values of the plan agree with the pixels of the idle frames.
- Changed expectations of existing tests, cause in the requirement: the common set of
  `scene-pictures.test.mjs` gains five pictures; the wolf's "4 rows" in the movement case of
  `drawings-list.test.mjs` became "no character movement among the wolf's rows".

## Other places that state what changed

Searched for phrases on what the drawings page shows and what the scene loads, over the tracked files
without `.the-way` and `assets`, and `loop2-scene-art/SKILL.md` for the page. Changed: the headers and
doc comments of `drawings-list.ts`, `motion.ts`, `scene-pictures.ts`. D-552, D-600, D-711 and the
styleguide section "The drawings page" still hold. Named only: `.claude/skills/loop2-scene-art/SKILL.md`
and its copy `.agents/skills/loop2-scene-art/SKILL.md` (about lines 295-300) speak of the part
pictures and things joining the set, and do not say that poses, spells and signs do; nothing there is
now false. Code taken over: none merged; the clip's placing of a sprite repeats in shape, not in text,
`spriteCell` of `drawings-list.ts`.

## Reaches beyond the dispatch

`scripts/drawings.mjs` (how to serve the page and what it refuses), `drawing-rows.tsx`,
`drawings-page.tsx`, `drawings.tsx`, `scene-movement.ts`, `scene-fight.ts`, parts of `scene.ts`,
`actions.ts` and `scene-timeline.ts`, `tests/quality/eslint-size-rules.mjs`, D-425: to fit the new
rows into the page and to size the files.

## Working copies

`.runs/executor-11/` (scripts, logs, screenshots, a clone of the screenshots repository) and
`.playwright-cli/` in the worktree: removed. The local server of the page and the browser: stopped.

## Unread material

`guidelines/styleguide-browser-view.md`: read lines 840-899 only, the section the handoff names.
`foundations/decisions.md`: D-552 and D-600 whole at the current ranges. All other named material read
whole.

## Searches not found or unclear

- The plan adds the boxes of the creatures but does not say whether the page is to place a spell and a
  sign on a creature with them; I took the reading above.
- The data give no Polish name for a lasting effect or for a creature's doing.
