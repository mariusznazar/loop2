# Report of the author — zbieranie-kazdego-zasobu

**Status:** done with concerns

The concern is finding 1 below: at the far side of the berry bush an attacking animal runs in through the character. It follows from D-316, which this task may not change.

## Commits and files

- `54486d4fc68216cd4e9c96e31475118377394b13` on `task/zbieranie-kazdego-zasobu`, not pushed; base `6f6a61a5`. 39 files, +1453 −867.

| File | + | − |
|---|---|---|
| .agents/skills/loop2-scene-art/SKILL.md | 23 | 19 |
| .claude/skills/loop2-scene-art/SKILL.md (same bytes) | 23 | 19 |
| foundations/decisions.md | 27 | 22 |
| foundations/invariants.md | 1 | 1 |
| foundations/part_map.md | 0 | 1 |
| guidelines/coding-browser-module.md | 1 | 0 |
| guidelines/coding-content-data.md | 1 | 0 |
| guidelines/styleguide-browser-view.md | 2 | 2 |
| scripts/drawings.mjs | 11 | 39 |
| src/browser/drawings/drawings-page.tsx | 1 | 8 |
| src/browser/drawings/movement-rows.ts | 19 | 73 |
| src/browser/drawings/trial-movement.ts (deleted) | 0 | 201 |
| src/browser/drawings/trial-thing.png (deleted) | – | – |
| src/browser/sim/data/figures.ts | 106 | 133 |
| src/browser/sim/data/movements-gathering.ts (new) | 345 | 0 |
| src/browser/sim/data/movements.ts | 21 | 2 |
| src/browser/sim/data/scene.ts | 25 | 6 |
| src/browser/view/scene-figure.ts | 3 | 35 |
| src/browser/view/scene-gathering.ts | 24 | 4 |
| src/browser/view/scene-memory.ts | 55 | 11 |
| src/browser/view/scene-movement.ts | 4 | 0 |
| src/browser/view/scene-pictures.ts | 1 | 1 |
| src/browser/view/scene-round.ts (new) | 119 | 0 |
| src/browser/view/scene-timeline.ts | 31 | 8 |
| tests/invariants/test_application_build_drawings.py | 3 | 34 |
| tests/mage-sprites.test.mjs | 2 | 2 |
| tests/view/drawings-list.test.mjs | 13 | 22 |
| tests/view/drawings-page.test.mjs | 0 | 42 |
| tests/view/drawings-unit.test.mjs | 6 | 8 |
| tests/view/gathering-movements.test.mjs (new) | 82 | 0 |
| tests/view/scene-described-movement.test.mjs | 1 | 1 |
| tests/view/scene-figure.test.mjs | 10 | 84 |
| tests/view/scene-movement.test.mjs | 18 | 1 |
| tests/view/scene-picture.test.mjs | 35 | 26 |
| tests/view/scene-pictures.test.mjs | 23 | 16 |
| tests/view/scene-props.test.mjs | 115 | 18 |
| tests/view/scene-round.test.mjs (new) | 246 | 0 |
| tests/view/scene-timeline-fixture.mjs | 19 | 3 |
| tests/view/scene-timeline.test.mjs | 37 | 25 |

## Foundation entries written

- **D-364** (row 1; the "to another spot around the prop" sentence and all its fields). EN: While the character gathers, with „Zbierz” or „Obchód”, it repeats the movement of the resource the target names, and with „Obchód” it crosses to the other side of the prop after each repeat. PL: Gdy postać zbiera, powtarza ruch tego zasobu, a przy „Obchodzie” po każdym powtórzeniu przechodzi na drugą stronę rekwizytu. The title now says "the character", not "the mage".
- **D-710** (row 2, the bend sheets; the sentence on gathering is projected). EN: The gathering of each resource is described in the data and uses no sheet; the bend sheets stay, unused, until a later task removes them. PL: Zbieranie każdego zasobu jest opisane w danych i nie używa arkusza; arkusze schylania zostają nieużywane do osobnego zadania.
- **D-720** (projected). EN: The scene shows „Zbierz” and „Obchód” by the movement and the prop of the resource, and outside a fight a repeating movement keeps its own beat at every pace. PL: Scena pokazuje „Zbierz” i „Obchód” ruchem i rekwizytem zasobu, a poza walką powtarzany ruch trzyma własny rytm przy każdym tempie.
- **D-317** (projected). EN: What the character does through an action, such as the movement of a gathering, is no short effect, and under reduced motion it stands as a picture. PL: Ruch zbierania nie jest krótkim efektem, a przy ograniczonym ruchu stoi jako obraz.
- **D-540** (projected). EN: The character stands, runs and dies in the sheets of its archetype and gathers in a described movement put together from its parts. PL: Postać stoi, biegnie i umiera na arkuszach swojego archetypu, a zbiera ruchem złożonym z jej części.
- **scene-picture-coverage** (projected). EN: Every resource names a picture for the scene that no other names, and a movement of gathering that no other resource and no other action names. PL: Każdy zasób ma własny obrazek w scenie i własny ruch zbierania, którego nie ma żaden inny zasób ani czynność. Its sentence changed while files citing it did not all change; the request has to name that.
- **Part map**, browser-view (the cycle's): the trust-boundary line `src/browser/drawings/*.png` is gone, since the directory holds no picture now. PL: Z mapy części znika granica zaufania dla obrazków strony rysunków, bo nie ma tam już żadnego.

Read and judged still true, not changed: D-318, D-365, D-366, D-271. No new decision number was used (D-850 to D-869 are free).

All answers Q1–Q4 and both settlement rows were accepted by the day's advisor for the night run and are **not confirmed by Mariusz**.

## Checks

Heavy commands went through `python the shared memory queue script of the computer -- …`, tests in at most 2 processes. None ran 15 minutes.

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `node --test --test-concurrency=2 tests/view/*.test.mjs tests/mage-sprites.test.mjs tests/craftsman-sprites.test.mjs tests/drawing*.test.mjs` | 1: two cases of `tests/mage-sprites.test.mjs` still read the torso drawing as a list; everything else passed |
| after the correction of that test: `node --test --test-concurrency=2` on gathering-movements, scene-round, mage-sprites, `tests/view/scene*`, `tests/view/drawings*` | 0 (578 passed) |
| `npm run drawings -- --build-only` | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` (ESLint, Prettier, Ruff) | 0, run again after the last edit |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/invariants/test_simulation_type_check.py` | 0 |
| `npm test -- ` each of `tests/invariants/` test_application_build_drawings, test_application_build_output, test_sprite_file_content, test_cross_part_imports, test_browser_view_token_values, test_simulation_isolation, test_node_script_rules | 0 each |
| `npm test -- ` tests/agent_workflow/test_loop2_scene_art_skill.py, test_tracked_file_private_paths.py | 0 each |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 2 warnings |

Tests seen failing (the source changed, built, run, put back):

- `scene-picture-coverage`: `herb` given `gatherBerries`; `node --test tests/view/gathering-movements.test.mjs tests/view/scene-round.test.mjs` exits 1 with "herb is gathered in the movement of berry". Put back: exit 0.
- The round: `walksAcross: false` on „Obchód”; the same command exits 1, 18 cases fail. Put back: exit 0.
- Earlier the old view tests failed as expected on the old bend: 33 of 516, then 19 of 441, before they were rewritten.

Changed invariant tests: `tests/invariants/test_application_build_drawings.py` loses the cases of the trial movement and of copying the page's own pictures, which went with the code. Its case about an address that no one can ask for now uses the game's pictures. The new test of the widened scene-picture-coverage stands in `gathering-movements.test.mjs`.

Not run: the whole gate (`npm test`), by the constraint for this computer, so CI is the gate; the tests in the browser (`tests/browser/`); a content-identifiers test on its own; a look at the drawings page in a browser (its build and its view tests passed).

## Own-work check

**The requirement most likely not met:** *To do* 3, that everything the scene places by the character uses its real place, and that no action begins with a jump. The tests hold it on states written by hand, one change at a time, while the game mixes actions, paces and attacks.

It was not made when this report was first written; it was made afterwards, on the built game of the branch, whose `src` is the same as at 54486d4f, 41e60ecb and 8708a2dd. The script was a working copy, `.runs/author/own.mjs`, now removed; it ran with `node`.

**The check:** the real simulation, read every 200 ms as the game reads it, for up to one minute of real time in each of 240 runs: „Las — wataha” and „Zbocze”, both characters, the paces 1× to 16×, 12 seeds. A program that changes at random among „Obchód” and „Zbierz” of every resource of the map and „Eksploruj”. At each reading the character has to stand where it stood just before it, between readings it may move no faster than its longest walk, it may not move in a fight, and the icon of „Obchód” has to land on it. The stock, the backpack and the body were refilled so that the gathering goes on.

**What it showed:** nothing broken, exit 0. 54,108 readings and 486,972 moments between them, 110 attacks, 16 of them with the character on the far side of a prop, and 794 icons of „Obchód”, 357 of them while the character was between two places. With the use of the reached place taken out of the built code the same check fails, exit 1, on 319 icons, so it can see the fault; the code was put back.

**What it does not cover:** the fall after a death, the glow of Otulina, the badge and a met craftsman, which the tests of `scene-round.test.mjs` hold; at the far side of the bush the look alone.

**A requirement met only in part, known without a check:** *To do* 1 has the herb raised above the head. The hand reaches the brow, since the arm drawing is too short (section "Choices").

## The walk in the running game

System: Windows, headless Chromium of the pinned playwright-core with `--use-angle=d3d11`, `scripts/local-start.mjs` at `https://127.0.0.1:64222`. The canvas named `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti … D3D11)`, so the card drew. Accounts at `example.test`. States composed with the simulation's functions and accepted by the loader. The clock of the page was held and moved in steps of 80 ms at the pace 1×, so I judged the frames of 1× time in order and in the recording, not a live stream.

| Case | Verdict |
|---|---|
| Seven resources, „Zbierz” and „Obchód”, mage and craftsman, scene 672 × 304 (28 cases, 6 s each) | good. With the badge covered no two are mistaken: bends and rises with a bundle (stick), stands and plucks with two hands in turn (berry), kneels on one knee and crawls its hands (moss), stands astride and pulls back (fibre), kneels low, then rises with a weight (stone), squats and twists (mushroom), bends, then holds up to the light (herb) |
| „Obchód”, both characters, seven resources, phone, scene 336 × 152 | good |
| „Zbierz” at 336 × 152 | not filmed apart; the same movement at the same spot as the first half of „Obchód” |
| „Obchód” on „Las — wataha”: six resources, campfire lit | good. At the far side of the stick, of the stone (another map) and of the mushroom the character covers a part of the fire or of the bush for a while, as Q1 accepts |
| Animal attacks while the character stands across the sticks | good: the character stays, the wolf stands at its right, no jump; the character falls there |
| Animal attacks while the character stands across the bush | the character stays and the wolf ends at its left, but runs in **through** the character: finding 1 |
| Reduced motion, „Obchód”, seven resources, four moments over 6 s | good: one still picture at today's spot |
| Console lines of the game (`uncaught`, `saved-game-load`, `scene-not-drawn`) | none |

What the pictures corrected before this walk (from the poses drawn outside the browser, held by `scene-props.test.mjs`): the fibre's far spot and pull, where the figure left the frame and covered 62 % of the grass; the moss's far spot, which covered 70 %; the herb's raised arm; the mushroom's near hand.

**The fibre:** at the far side at most 45 % of the grass is covered and the whole character is in the frame, so „Obchód” keeps both sides there.

## Recording and screenshots

Pushed to `mariusznazar/screenshots`, branch `loop2/zbieranie-kazdego-zasobu`, commit `e90d3799de0dada6295695d4a640bf28b8e7738f`. I looked at each; they show only the made-up character „Agent”.

![Siedem zasobów w ruchu przy 1×: „Zbierz” i „Obchód”, mag i rzemieślnik](https://github.com/mariusznazar/screenshots/blob/e90d3799de0dada6295695d4a640bf28b8e7738f/loop2/zbieranie-kazdego-zasobu/zbieranie-w-ruchu.gif?raw=true)

![„Obchód” na mapie z sześcioma zasobami i palącym się ogniskiem](https://github.com/mariusznazar/screenshots/blob/e90d3799de0dada6295695d4a640bf28b8e7738f/loop2/zbieranie-kazdego-zasobu/obchod-szesc-zasobow.png?raw=true)

![„Obchód” w układzie telefonu](https://github.com/mariusznazar/screenshots/blob/e90d3799de0dada6295695d4a640bf28b8e7738f/loop2/zbieranie-kazdego-zasobu/obchod-telefon.png?raw=true)

![Wilk atakuje, gdy postać stoi po drugiej stronie patyków](https://github.com/mariusznazar/screenshots/blob/e90d3799de0dada6295695d4a640bf28b8e7738f/loop2/zbieranie-kazdego-zasobu/napasc-przy-patykach.png?raw=true)

![Wilk atakuje, gdy postać stoi po drugiej stronie krzewu](https://github.com/mariusznazar/screenshots/blob/e90d3799de0dada6295695d4a640bf28b8e7738f/loop2/zbieranie-kazdego-zasobu/napasc-przy-krzewie.png?raw=true)

![Ta sama napaść chwilę wcześniej: wilk wbiega przez postać](https://github.com/mariusznazar/screenshots/blob/e90d3799de0dada6295695d4a640bf28b8e7738f/loop2/zbieranie-kazdego-zasobu/wilk-wbiega-przez-postac.png?raw=true)

![„Obchód” przy ograniczonym ruchu: siedem zasobów, cztery chwile](https://github.com/mariusznazar/screenshots/blob/e90d3799de0dada6295695d4a640bf28b8e7738f/loop2/zbieranie-kazdego-zasobu/ograniczony-ruch.png?raw=true)

## Findings outside the task's scope

1. **An animal runs through the character at the far side of the bush.** The far spot (`mageAt: 256`) stands near the right edge, a creature does not fit on the right, so it stands on the left, and every creature runs in from the right edge (D-316, `creature` in `src/browser/view/scene-timeline.ts`). For about 200 ms the wolf is drawn over the character. The code of both rules is older than this task; the spot is what makes them meet. Left as is: seen by whoever watches an attack at the bush on „Obchód”. Recommended: let the task that rewrites the fight sentences run a creature that stands on the left in from the left edge, one condition in the code and one sentence in D-316. Moving the spot does not help: where a creature fits on the right, the character covers the bush.
2. **D-316 speaks of the left side only "where the mage stands at the right edge".** The bush's far side is now such a place too. Worth naming when that entry is next written.

## Choices

- **The second place** is `across` beside the first in `SCENE_PROPS` of `scene.ts`. Rejected: places in the movements' file, since a place depends on the prop's picture and its neighbours. Cost if wrong: seven rows move.
- **Who walks** is `walksAcross` in the row of the play, so the scene names no action (D-18). Rejected: a condition on `patrol` in the scene. Cost if wrong: one field.
- **The place on a round is computed from time**; the scene's memory keeps only the round's start, so one instant asked twice gives one picture (D-316). Rejected: keeping the place in memory, which depends on how often the scene is asked. Cost if wrong: `scene-round.ts`.
- **Lengths** 1.28 s (berry) to 1.8 s (stone), so each shows whole at 4×. Rejected: longer movements, cut there. Cost: numbers in the data.
- **The icon of what was gathered follows the character** on a round that goes on. Rejected: landing where the character stood at the start of the flight, which would be beside it.
- **A round after „Zbierz” of the same resource** starts at the current repeat, so no pose is cut.
- **At most two thirds of a prop may be covered**, in the test. The task's half is kept at every far spot and for the fibre; at today's spot of the stone the mage covers 50.3 % in the first image, and today's spots stay. Rejected: half everywhere, which would move a spot the task keeps.
- **The herb** is held at the brow, not above the hat, since the arm drawing is too short; the mage's hat tip goes under the badge there. Rejected: a new arm drawing, out of scope.
- **The page's own pictures** are copied no more, but the pixel check of `src/browser/drawings/` stays in `scripts/drawings.mjs`, because the invariant `sprite-file-content` names that directory. Rejected: removing both and changing the invariant.
- **The bend row** of `movements.ts` and both bend sheets stay, unused (Q3).

## Reaches beyond the dispatch

- `tests/mage-sprites.test.mjs`: the shape of a torso drawing changed with the removal of `LegsPosture`.
- `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md`: a row each for the new files.
- D-425 was read as well, for the sizes of functions and files.

## Working copies

All removed: `.runs/author/` (scripts, composed states, frames, logs, the recording's source), `…/.runs/screenshots/` (clone), `…/.runs/npm-ci.log`, `…/.runs/local-start/64480-64222-7497f42322c358f6/` (database of the local start). Two text files, `t.txt` and `s.txt`, had gone to Git Bash's `/tmp`, against the rule for working copies; both removed. The local game was stopped and the browser closed. `node_modules/` and `.runs/quality-venv/` stay, made by the product's own tools. No worktree was made.

To repeat finding 1: in a run on „Las — wataha” with one rule „Obchód — Jagoda” and enough berries on the tile, let a wolf attack while the character stands right of the bush.

**Other places that state what changed:** searched `bend`, `schyl`, `trial`, `LegsPosture`, `mageFaces`, `mageAt` in src, scripts, tests, guidelines, foundations, both skill copies, assets and README.
- Changed: the entries above; `guidelines/styleguide-browser-view.md` (where movement times stand, what a character does at gathering); both copies of `loop2-scene-art/SKILL.md`; comments of `scene.ts`.
- Named only: D-316 (finding 2). True as they stand: `README.md`, `scripts/mage-*.mjs`, `scripts/craftsman-sprites.mjs`, `drawings-list.ts` ("schylanie"), since the bend sheets still exist; the row for pictures in `guidelines/testing.md`; "trial" elsewhere names other trials.
- Code taken over: none.

**Unread material:**
- `guidelines/styleguide-browser-view.md`: lines 187–797, 951–1112, 1146–1615, 1693–1845 and 1890–1905 were not read whole; I searched them for the scene, gathering, props and the character.
- `foundations/part_map.md`: the entries of simulation, build-tools and agent-workflow read in part.
- `.the-way/elements/`: `write.md`, `decide_entry.md`, `read.md` and `common/rules.md` not read.

**Searches not found or unclear:** none

## Problems

- `prettier --check guidelines/coding-content-data.md` reports its table; the same file on the base is reported too, and the repository's quality test passes.
