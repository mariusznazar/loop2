# Report: executor of Slice 6

**Status:** done

## Commits and files
`34f520446` feat: :sparkles: give the functions of programs their icon and plate (base `fbc3037db`)

| File | + | - |
| --- | --- | --- |
| `assets/icons/function.svg` (new) | 1 | 0 |
| `guidelines/styleguide-browser-view.md` | 5 | 4 |
| `src/browser/index.html` | 1 | 0 |
| `src/browser/kitchen-sink/role-samples.tsx` | 2 | 1 |
| `src/browser/program-functions.css` (new) | 8 | 0 |
| `src/browser/sim/data/program-functions.ts` (new) | 11 | 0 |
| `src/browser/tokens.css` | 2 | 1 |
| `src/browser/view/icon-look.ts` | 13 | 3 |
| `tests/view/icons.test.mjs` | 29 | 0 |

For later slices: `PROGRAM_FUNCTIONS` (`name` „Funkcje”, `icon` "function", `description`) in `sim/data/program-functions.ts`; `functionLook()` in `view/icon-look.ts` gives `{ icon: "function", plate: "function" }`; `IconLook.plate` is now `ActionPlateId | "function"`; the class `.plate-function` stands in `program-functions.css`, linked after `program-panel.css`.

## Checks
| Command | Exit |
| --- | --- |
| Test written first: `heavy.py -- node --test --test-concurrency=2 --test-name-pattern="icon of a function" tests/view/icons.test.mjs`, with the data file holding `icon: ""` and `functionLook` giving no plate | 1 (assertion: actual `{icon: ''}`, expected `{icon: 'function', plate: 'function'}`) |
| `heavy.py -- npm run build` | 0 |
| `heavy.py -- npm run kitchen-sink -- --build-only` | 0 |
| `heavy.py -- node --test --test-concurrency=2 tests/view/icons.test.mjs tests/view/game-icon.test.mjs tests/view/icon-credits.test.mjs` | 0 (54 pass) |
| `heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_design_token*.py"` | OK (7 tests) |
| `python -B -m unittest discover -s tests/invariants -p "test_icon_file_content.py"` | OK (2) |
| `python -B -m unittest discover -s tests/invariants -p "test_browser_view_token_values.py"` | OK (4) |
| `python -B -m unittest discover -s tests/quality -p "test_styleguide_length.py"` | OK (2) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `npx --no-install prettier --check` on the changed files (the SVG left out) | 0 |
| `npx --no-install eslint` on the changed TS, TSX and test files | no output |

All ran after `git add` of the new files. No command ran longer than 15 minutes. The full gate was not run.

Mismatch: the plan's `npm run kitchen-sink` serves the page and opens the default browser without ending; I ran it with `--build-only` and served `dist/kitchen-sink/` from my own script.

## Own-work check
Requirement most likely to fail: To do 22, the ready 16 × 16 grid with its colours. A script read `function.svg` back into a grid and compared it with `.runs/inputs/ikony_funkcje_rysunki.json`: equal. Headless Chromium on the built page of samples: the row `plate-function` stands in the table of roles as a sea-coloured swatch, no page errors. The page of samples links no stylesheet of a part of the game, so for the look alone I added `program-functions.css` to the loaded page and drew the icon at 16 and 32 px beside three action icons and in a disabled button: it reads at both sizes, and the disabled one turns grey on the grey plate.

## Walk
The slice alters nothing a user sees in the running product: no screen of the game shows the icon before Slice 9, whose walk covers it (the slice's Goal).

## Choices
- The description for the player: „Reguły zapisane raz pod nazwą i używane w programach jak czynność.” (no passage gives the words). Rejected: a longer sentence on shared use. Cost if wrong: one string.
- The word „Funkcje” is the field `name`, as the other data rows have. Rejected: `title`. Cost: a rename.
- `functionLook()` beside `actionLook`. Rejected: an exported constant look. Cost: none beyond a rename.
- The token's `Source:` names Mariusz's choice M3 of 2026-12-30, which the task records as his own answer.
- The test carries a `decision:` line with D-291's sentence on the one icon of a function. It holds the plate part of it, not "wherever the icon of an action stands" nor that every screen uses this icon; D-291's and D-40's *Verification* still say that no test checks the screens. The foundation check passes.
- The page of samples shows the role as a swatch only, as the plates of the actions; the icon is not added to `icon-samples.tsx` (outside *Change*, and the page would need the stylesheet of a part).
- In the styleguide, besides the row of the table of roles, the rule "An icon keeps its own colours" now names the function and `functionLook`.

## Other places that state what changed
Searched: the count "42 roles", the list "thing, creature, archetype, building or action" (English and Polish), "icons and the plates", "plate of its kind", "plates of the actions", "pole jej rodzaju", "six plates" / "five plates".
- Changed (in *Change*): `role-samples.tsx` (42 to 43), `icon-look.ts` comments, the header of the icon tokens in `tokens.css`, the styleguide rule named above.
- Named only, outside *Change*:
  - `.claude/skills/loop2-scene-art/SKILL.md:688` and `:700`, and its copy `.agents/skills/loop2-scene-art/SKILL.md` at the same lines: the list of what has an icon, and the plate and dark edge stated for actions alone; a function now has an icon on a plate too.
  - `src/browser/styles.css:1675-1680`: the comment of `.game-icon` lists thing, creature, archetype, building and action, and speaks of the plate of an action.
  - `src/browser/view/controls/react-game-icon.tsx:2`: the same list.
- Left as they are: `kitchen-sink.tsx:5` and `icon-samples.tsx` (their samples are still the actions'), the quoted sentences of D-27, D-40 and D-291 and the tests that quote them.
- No code was taken over, so no repeat.

## Reaches beyond the dispatch
- `tests/view/game-icon.test.mjs`, `tests/view/game-stylesheets.mjs`, `scripts/static-files.mjs`, `scripts/kitchen-sink.mjs`, `react-game-icon.tsx`, `src/browser/sim/data/campfire.ts`: how the icon is drawn, stylesheets copied and data rows shaped.
- A search of `task.md` for the words of the description: it shows Settlements rows 1 and 19 and Do to 2 („w danych stoją tylko słowa, ikona i opis”).

## Working copies
`.runs/executor-6/` (edit scripts, the look script, two screenshots, build logs): removed.

## Unread material
`guidelines/styleguide-browser-view.md`: read lines 1–833 of 1406 (all rules up to "A name typed by the player breaks in its row"), plus the Where in code lines found by search; the rest (rules of single screens) not read. `.claude/skills/loop2-scene-art/SKILL.md`: the section Icons alone, as named. D-40 and D-291: read whole. `foundations/invariants.md` `icon-file-content`: its first lines only were shown by my range.

## Searches not found or unclear
- The plan names no words for the description of a function.

## Problems observed
none

## Sent back by the orchestrator: the places named outside *Change*

Status: done. Commit `51b2f6025` (docs: :memo: name the icon of a function beside the other icons), on top of `34f520446`.

Changed **outside my *Change***, because the orchestrator sent me back to them (they replace "Named only" above):

| File | + / - together |
| --- | --- |
| `.claude/skills/loop2-scene-art/SKILL.md` | 6 |
| `.agents/skills/loop2-scene-art/SKILL.md` (byte-identical copy) | 6 |
| `src/browser/styles.css` (comment of `.game-icon`) | 7 |
| `src/browser/view/controls/react-game-icon.tsx` (module comment) | 6 |

Checks, all after `git add`:
- `npx --no-install prettier --check src/browser/styles.css src/browser/view/controls/react-game-icon.tsx`: 0
- `heavy.py -- python -B -m unittest discover -s tests/agent_workflow -p "test_loop2_scene_art_skill.py"`: OK (7 tests)
- `python -B .the-way/instruction-files/check_instructions.py`: 0 (0 errors, 0 warnings)
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors
- `heavy.py -- npm run build`: 0
- `heavy.py -- node --test --test-concurrency=2 tests/view/icons.test.mjs tests/view/game-icon.test.mjs`: 51 pass, 0 fail

One shell command of mine hung on a stray `cat >` waiting for input; I stopped it. It had changed nothing but an empty `.runs/inputs.tmp`, which I removed. `.runs/executor-6/` was made again for this step and removed.
