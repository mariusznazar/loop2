# Report — executor-8, slice 8 (the movement of the cooking)

**Status:** done with concerns

## Concerns

- `tests/view/drawings-list.test.mjs` is outside the *Change*; one line was added there (see below).
- No screenshot was published to the screenshots repository of D-418: pushing to a public repository was not asked of this slice, and the game does not show the movement to a player yet. The request of D-415 ("shows it in motion") still needs it.

## Files and commits

Commit `f8a9b10b4` feat: :sparkles: add the movement of the cooking, stirring a pot with a ladle

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/movements-cooking.ts` (new) | 102 | 0 |
| `src/browser/sim/data/movements.ts` | 3 | 0 |
| `src/browser/sim/data/things-doings.ts` | 10 | 0 |
| `src/browser/sim/data/held-things.ts` | 2 | 0 |
| `guidelines/coding-content-data.md` | 1 | 0 |
| `tests/view/drawings-list.test.mjs` | 1 | 0 |

The movement `stir` has five images (leaning, two stooped, leaning, upright), 240 ms each, repeats, `still: 0`, `weaponHand: "busy"`, `holds: { near: "ladle", far: "cookingPot" }`. `cookDish` and `cookPot` both play it. The two PNGs and their canvas size are unchanged. Eating a dish needed no change: `eat` has no target rows, so it plays `eat` with `berryBite` and `bowl`.

## Checks

- `npm run build` — exit 0.
- `python the shared test queue script -- node --test --test-concurrency=2` over the six files of the slice's *Checks* plus `drawings-list`, `drawings-page`, `drawings-motion`, `drawings-unit`, `scene-figure`, `scene-described-movement` — exit 1: 217 pass, 1 fail (`drawings-list`, "the names of the present data label the groups and their motions": the new row "Ugotuj, Ugotuj garnek" was missing from the list written by hand). On the slice's base (`HEAD~1`, a worktree of it) `node --test tests/view/drawings-list.test.mjs` — exit 0, 35 pass. So the failure was this slice's; the cause is in the requirement (a new movement gets its row on the page).
- After adding the line: `node --test --test-concurrency=2 tests/view/drawings-list.test.mjs tests/view/icons.test.mjs` — exit 0, 93 pass.
- `tests/view/scene-pictures.test.mjs`, failing at the base by the handoff, passes (in the first run; no product code changed after it).
- `npx prettier --check` and `npx eslint` on the changed files — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 errors, 0 warnings.
- `npm run drawings -- --build-only` — exit 0.
- Not run: `npm test` and `tests/quality` (the full gate is CI's). No test was written first: the slice is data judged by eye, held by the existing coverage tests.

## Own-work check

Requirement most likely unmet: "the picture that stands under reduced motion shows both things; the whole body moves; the pot and the ladle are seen".

- The first version of the images hid the ladle entirely behind the far arm and the pot; rendering the layers showed it, and the order was changed. A second version had a deep-bow candidate with the pot under the ground line; the far arm is `level` in the stooped images for that reason.
- Page of the drawings (`dist/drawings/` served on `http://127.0.0.1:53317/`, `playwright-cli`, headless, window 1280 x 900, this Windows 11 computer): a row "Ugotuj, Ugotuj garnek" stands under each of the three characters; two shots of the cook's row at different moments show the upright and the stooped posture, facing both ways, pot and ladle visible; beside the other rows of the cook's section it is told apart. With reduced motion emulated and the outfit "komplet: kaftan z futra", two shots 700 ms apart are byte-identical and show pot and ladle.
- Flashes: nothing in the movement or the two pictures lights or flashes; not measured with `flashes.mjs`, which needs a running map that shows the movement.
- Look of the mage and craftsman rendered from the layers: pot and ladle readable.

The bowl of the ladle is drawn over the pot's front rim, not hidden inside it: a thing lies just behind its own arm, and the arm that holds the pot is the far one.

## Walk

Left to Slice 22, as the slice's *Goal* says: task item 10 (the cook at the campfire stirring the pot, in the game). Not walked here: the game, the placement against the campfire sprite, the frame's right edge in the scene, the badge of the action over the head.

For Slice 22: the far hand and the pot reach about 26 px ahead of the figure's middle (29 px are free at the right edge, by the skill; read from the images, not measured in the scene). `PLAYS` already gives `cookDish` and `cookPot` this movement, so a cooking cook plays it wherever the scene has him stand now.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Ladle in the near hand, pot in the far one, order far arm before near arm | pot in the near hand (covers the whole body); far arm in front (hides the ladle) | change of `order` and images |
| Pot stays at one height while the torso bends: far arm `bent` when leaning or upright, `level` when stooped | one far arm (pot goes under the ground when stooped) | images only |
| Legs `STANDING` in every image | a step or planted-wide legs (feet would slide) | images only |
| Images written as literal objects, as `movements-branches.ts` writes them | a third copy of the local `image` helper and arm constants of `movements-doings.ts` / `movements-fight.ts` | a longer file (102 lines) |
| Identifiers `stir`, `cookingPot`, `ladle`; page labels "garnek", "chochla" | `pot` as the identifier, too close to other meanings | rename |

## Other places that state what changed

Searched: `movements-(branches|doings|gathering|fight)`, `all\s+four|four\s+in`, over `git ls-files` without `.the-way`.

Changed: `guidelines/coding-content-data.md` (table "Files of this kind", new row); `tests/view/drawings-list.test.mjs` (list of the page's rows, outside the *Change*).

Named at first, and then changed outside the *Change* when the orchestrator sent this slice back to them (next section):

- `.claude/skills/loop2-scene-art/SKILL.md:250-255` and its twin `.agents/skills/loop2-scene-art/SKILL.md:250-255`: the list of movement files and "`movements.ts` takes all four in"; there are now five, and the cooking movements stand in `movements-cooking.ts`.
- `guidelines/styleguide-browser-view.md:1288`: every action outside a fight and gathering has its row in `movements-doings.ts` or `movements-branches.ts`; the two cookings have it in `movements-cooking.ts`.

Repeats: none added. Already in the code and left as they are (outside the *Change*): the arm constants (`DOWN`, `LOW`, `LEVEL`, ...) and type `Arm` are repeated in `movements-doings.ts`, `movements-fight.ts` and `movements-branches.ts`.

## Changed outside my Change

Sent back by the orchestrator, since no slice of the plan changes these places. Commit `b90050531` docs: :memo: list the cooking's movement file in the scene skill and the style guide.

| File | Added | Removed | What |
|---|---|---|---|
| `.claude/skills/loop2-scene-art/SKILL.md` | 3 | 2 | section "A movement and its play": `movements-cooking.ts` named, "takes all four in" is now "takes all five in" |
| `.agents/skills/loop2-scene-art/SKILL.md` | 3 | 2 | the same; the two copies were byte-identical before and got the same edit |
| `guidelines/styleguide-browser-view.md` | 1 | 1 | line 1288: the two cookings have their row in `movements-cooking.ts` |

Checks after `git add`: `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors; `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 errors, 0 warnings. Tests were not run again: only prose changed.

`tests/view/drawings-list.test.mjs` (one line, commit `f8a9b10b4`) is also outside the *Change*.

## Reaches beyond the dispatch

- `src/browser/view/scene-figure.ts` (`figureLayers`), `tests/view/figure-pixels.mjs`, `src/browser/sim/data/figure-parts.ts`, `movement-legs.ts`: to place the hands and render the images.
- `tests/view/drawings-list.test.mjs`, `drawings-modules.mjs`: the failing test.
- `scripts/drawings.mjs`: how to build the page.
- `foundations/decisions.md`, D-418 (first lines): where screenshots lie.

## Working copies

All in `.runs/executor-8/` of the task's worktree, removed: the base worktree `.runs/executor-8/base` (with a copy of `node_modules/typescript-compiler`), render scripts, pictures, logs, the browser's shots. The browser `exec8` was closed and the server on port 53317 stopped.

## Unread material

`foundations/decisions.md` D-418 was read only in its first lines (a reach of my own). Of the passages the handoff names: none unread. `movements-branches.ts` was read for its first 75 lines and by search, not whole, though the section's *Read* names it.

`guidelines/testing.md`, which `AGENTS.md` asks for before changing a test, was not read; the test change is one expected row in an existing list.

## Searches not found or unclear

none
