# Report of slice 4: the cook is an archetype with a figure

**Status:** done with concerns (see "Concerns for the orchestrator").

## Commits on `task/kucharz` (base 198624f2)

- `42e2056f` feat: put the cook into the data as an archetype with a figure
- `f307f03d` docs: say in the scene's comments that the cook is wider than the envelope

| File | + | - | In *Change* |
| --- | --- | --- | --- |
| `assets/icons/chef-toque.svg` | 1 | 0 | yes |
| `src/browser/sim/data/archetypes.ts` | 19 | 1 | yes |
| `src/browser/sim/data/figures.ts` | 165 | 0 | yes |
| `src/browser/sim/data/icon-credits.ts` | 5 | 0 | yes |
| `src/browser/sim/data/ready-hands.ts` | 104 | 0 | yes |
| `src/browser/sim/data/scene.ts` | 27 | 12 | yes |
| `src/browser/sim/data/worn-things.ts` | 2 | 1 | yes |
| `tests/ready-hands.test.mjs` | 5 | 1 | yes |
| `tests/sim/archetypes.test.mjs` | 49 | 2 | yes |
| `tests/view/icon-credits.test.mjs` | 2 | 0 | yes |
| `tests/mage-sprites.test.mjs` | 1 | 0 | no |
| `tests/sim/content-identifiers.test.mjs` | 6 | 0 | no |
| `tests/sim/former-names.test.mjs` | 1 | 1 | no |
| `tests/view/layout-rules.mjs` | 1 | 1 | no |
| `tests/view/scene-landscape.test.mjs` | 3 | 3 | no |

## Concerns for the orchestrator

1. **The far place of the fibre moved from `mageAt: -12` to `-14`** (`SCENE_PROPS.fiber.across`). This is seen by a player today: under „Obchód” the mage and the craftsman stand 2 px further left on the far side of the fibre. The Goal says the player sees nothing of the cook's figure, and does not speak of this.
   - Cause: `tests/view/scene-props.test.mjs` (D-364, a third of the prop stays seen) failed with "cook, fiber from -12, image 0: covers 197 of 249 pixels". The slice's Goal did not announce it. At -13 the cook covers 181, at -14 it covers 165 (limit 166, so 1 px of margin).
   - Ways rejected: moving the prop 2 px right (tried; broke four tests that quote its place); redrawing the cook narrower (the materials are not in my *Change*); leaving the test failing.
   - With it: the leftmost column a character reaches went from 4 to 2, so the two boundary walls in `scene-landscape.test.mjs` (`slip`, `sliver`: 4 and 5 columns, now 2 and 3) and the comment in `layout-rules.mjs` changed. The rule they test is the same; no layout of the data breaks it.
   - Cost if wrong: one number, three literals, one comment to take back, and the cook's torso to redraw.
2. **The open finding M3 of the review of slice 3 stays open.** The cook's shield and carrier leave the standing envelope of columns 20 to 44 (it stands within 16 to 46). I added the cook to the points-agreement list of `tests/mage-sprites.test.mjs` (it passes), but **not** to `CHARACTERS` in the same file. Adding it fails two tests: the envelope one ("cook-hide-shield.png: pixel 45,47 of column 0, depth 0") and the ready-frame one, whose literal `character === "craftsman" ? 18 : 16` needs to count the cook's 18. Deciding between redrawing the two materials and a wider envelope for the cook belongs to you; my recommendation is to accept the wider envelope (the screen's box of columns 16 to 47 still holds the cook whole, and no sentence of the task asks for 20 to 44). Until then the ready frames and the worn layers of the cook are held by `tests/cook-sprites.test.mjs` and the coverage, hand and weapon tests, not by that file.
3. **Glow boxes of the cook** (`SCENE_GLOWS.cook`): I replaced the drawing agent's first guess by boxes centred on the measured figure (standing `right 4, left 5, width 55, height 58`; lying `right -3, left -4, width 71, height 42`). Nobody looked at them. The cook casts no spell, so the game has no way to show them.
4. **Provenance of `chef-toque.svg`:** taken from the copy in the refinement directory, black background removed, fill `#f4f4f5`, as `anvil.svg`. I do not know whether that copy came from the icon's page or from the source repository. `src/browser/view/credits.ts:3,19` list by name the files taken from pages and say the others were copied from commit `82d94881` of game-icons/icons; if this one came from the page, those two comments need its name. Not in my *Change*, not edited.

## Checks

| Command | Exit | Note |
| --- | --- | --- |
| `npm test -- tests/sim/archetypes.test.mjs`, before the data | 1 | the new cook tests failed on "the cook is in the data" |
| `npm test -- tests/sim/archetypes.test.mjs`, after | 0 | 10 of 10 |
| `npm run typecheck` | 0 | |
| `npm test -- tests/ready-hands.test.mjs` | 0 | |
| `npm test -- tests/view/scene-figure.test.mjs`, `worn-coverage`, `weapon-hand`, `icon-credits`, `tests/invariants/test_icon_file_content.py`, `tests/sim/former-names.test.mjs` | 0 each | run before the fibre move; the four view and sim files ran again in the last batch |
| batch through `heavy.py`: `node --test --test-concurrency=2` of the test files that read archetype, figure, scene, icon or sprite data, plus `standing-figure`, `drawings-list`, `drawings-page`, `craftsman-start` | 1 | 5442 tests, 5425 pass, 17 fail: 7 of `icons.test.mjs`, 10 of `scene-pictures.test.mjs` |
| `npm test -- tests/view/scene-props.test.mjs`, `scene-fight-places`, after the comment commit | 0 each | |
| `npm test -- tests/quality/test_function_and_file_size.py`, `test_quality_invariants.py`, `test_source_tool_scope.py` (through `heavy.py`) | 0 each | |
| `npx eslint` and `npx prettier --check` of the changed files | 0; 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | "0 errors" | one error before I quoted D-541 from the start of its sentence |
| `python -B .the-way/instruction-files/check_instructions.py` | "0 error, 0 warn" | |

Not run: `npm test` as a whole (CI is the gate), the Docker tests of `loop2-container-icons`. No check ran longer than 15 minutes (the longest batch about 7).

**The base** (198624f2, copy with its own `npm ci`): `scene-pictures.test.mjs` fails there too, the same 10. `icons.test.mjs`, `scene-props`, `scene-landscape`, `content-identifiers` and `mage-sprites` pass there. So the 7 of `icons.test.mjs` come from this slice and are announced by its Goal.

**Announced as left failing but passing:** `standing-figure`, `drawings-list`, `drawings-page` of `tests/view/`, and `craftwork`, `extraction-stock`, `craftsman-start` of `tests/balance/`. Slices 5 and 26 may find nothing to repair in them.

## Own-work check

Requirement most likely to be missed: "a cap put on takes the place of its head scarf". Check: the ready frame laid for the cook with no gear and with `fiberCap`. No gear gives `cook-start-head.png`; with the cap it is gone and `cook-fiber-cap.png` stands in its place.

## Walk

The change alters two things a user sees: a new line in „Autorzy grafiki”, and the 2 px of concern 1. The figure and the archetype stay out of sight, as no map places the cook (left to slice 7, with the walk of its meeting and figure).

| Case | By what | Verdict |
| --- | --- | --- |
| the credits name „Chef toque icon”, Delapouite, the page, CC BY 3.0 and the change | login card of `npm run local`, headless Chromium (playwright-cli), Windows 11, `https://127.0.0.1:49979` | right: „Kucharz: „Chef toque icon”, Delapouite, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)”, between the mage's and the craftsman's |
| the game serves the icon file | `fetch('/icons/chef-toque.svg')` in the same page | right: 200, `image/svg+xml` |
| side observation | console and screen | one error, 401 of `/api/account` with nobody signed in, as expected |

**Not checked:** the 2 px at the fibre in the running game (held by `scene-props`; reaching „Obchód” on the fibre needs a played map); the icon drawn as a mask beside an archetype's name (no screen can show the cook yet); the phone layout of the credits. I looked at one screenshot of the credits and kept it nowhere: none is offered for the request.

## Reaches beyond the dispatch

- `tests/sim/former-names.test.mjs`: `guidelines/coding-content-data.md` has every new identifier enter its register in the same change.
- `tests/sim/content-identifiers.test.mjs`: its tripwire fails on a data entry not written out.
- `tests/view/scene-props.test.mjs`, `scene-landscape.test.mjs`, `layout-rules.mjs`, `tests/mage-sprites.test.mjs`: the failures and lists of concerns 1 and 2.
- `foundations/decisions.md` D-364, D-425, D-541, D-539, D-1017: searched and read for the failing test, the size rule and the sentence a test quotes.
- `.claude/skills/loop2-play/SKILL.md`, `ui_check.md`, `walkthrough.md`: for the walk.

## Working copies

`.runs/executor-4/` of the worktree (scripts, logs, a screenshot, the base copy `base/`): removed, the base copy with `git worktree remove --force` and `git worktree prune`. The two files Playwright CLI wrote in `.playwright-cli/` were removed with the directory. The local game was stopped and the browser closed. Kept: `reports/slice-4-probe-props.mjs`, the probe of the fibre coverage; run it with `node` from a directory two levels under the worktree.

## Other places that state what changed

Searched: "both characters", "two characters", "mage and the craftsman", "obu postaci", "dwie postaci", "two archetypes", "both archetypes", "second archetype", `craftsman` and „rzemie” in `README.md`, the envelope "columns 20 to 44".

- Changed (in *Change*): comments of `scene.ts` (the three scripts, the frames of dying, the glow boxes, the envelope at two places, the figure of the screen Postać), `worn-things.ts` (the head before the near arm), `archetypes.ts` (who has no nature energy).
- Named only, outside *Change*: `.claude/skills/loop2-scene-art/SKILL.md:105,373,666` and the copy in `.agents/`; `guidelines/testing.md:489` („obu postaci”); `tests/mage-sprites.test.mjs:846` („both characters”); `tests/view/scene-clothes.test.mjs:2`; `tests/view/scene-figure.test.mjs:712`; `src/browser/sim/data/skills.ts:105` („both archetypes hold”); the envelope comments of `tests/view/scene-props.test.mjs:36`, `scene-archetype.test.mjs:12` and `scene-picture.test.mjs:1078`; `src/browser/view/credits.ts:3,19` (concern 4).
- Repeats: the cook's rows in `figures.ts`, `ready-hands.ts` and `scene.ts` take the shape of the craftsman's with other numbers, as the data of each archetype stand; nothing to merge.

## Choices

- The order of the data is held by a test („mage, cook, craftsman”). Rejected: leaving it unheld; the order decides which archetype „robi to …” names.
- The cook's arm points and legs stand as `COOK_ARM_POINTS` and `COOK_LEGS`, as the craftsman's do.
- No changed invariant test.

**Unread material:** none of the *Read*; `foundations/decisions.md`, the invariants and the styleguide by the named ranges; `.claude/skills/loop2-play/SKILL.md` (not in the *Read*) by its first 90 lines.
**Searches not found or unclear:** no decision or invariant states the envelope of columns 20 to 44 (concern 2).
