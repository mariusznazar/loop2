# Slice 16 (tokens of the tutorial and the picture of a window) — executor report

**Status:** done

## Commits

- `eed6ec84` on `task/samouczek` (base `0f499d62`): `feat: :sparkles: the tutorial has its tokens and the picture of a window, the band of Siedziba under the amber layer`. Staged by path, not pushed.

## Files changed

| File | Lines | Note |
|---|---|---|
| `src/browser/tokens.css` | +22 / −0 | four tokens of the tutorial, each with `Source:` |
| `src/browser/tutorial.css` | +19 (new) | the amber layer over the picture, nothing else |
| `src/browser/index.html` | +1 | `<link rel="stylesheet" href="/tutorial.css" />` right after `/styles.css` |
| `src/browser/view/tutorial-picture.tsx` | +17 (new) | `TutorialPicture({ state })`, wraps `Camp` |
| `tests/view/tutorial-picture.test.mjs` | +100 (new) | four cases, each with a `decision:` line |

Tokens added (values taken from the mockups in the main checkout's `.runs/ui-makiety/`, the same folder the existing `makiety_interfejsu/...` sources name):

- `--tutorial-picture-layer: rgba(232, 168, 56, 0.12)` — `postac.html` line 153 (`.modal .art::after`).
- `--tutorial-step-dim: rgba(0, 0, 0, 0.7)` — `samouczek.html` line 167 (`.spot`, the `rgba(0,0,0,.7)` of the 9999 px spread).
- `--tutorial-window-dim: rgba(0, 0, 0, 0.75)` — `samouczek.html` line 175 (`.modal-bg`).
- `--tutorial-step-shadow: 0 8px 24px rgba(0, 0, 0, 0.5)` — `samouczek.html` line 169 (`.pop`).
- No new token for the window's shadow: `samouczek.html` line 178 (`0 12px 40px rgba(0,0,0,.6)`) equals `--shadow-end-window`, which already exists.

## Checks

| Command | Result |
|---|---|
| `npm test -- tests/view/tutorial-picture.test.mjs` (before the implementation, file and stub present) | exit 1: test 1 "picture stands on the page" failed (`got null`); tests 2 and 3 failed with `Cannot read properties of null (reading 'children')` / `querySelector`; test 4 failed on `names.indexOf("tutorial.css") > names.indexOf("styles.css")` (false) |
| `npm test -- tests/view/tutorial-picture.test.mjs` (after the implementation) | exit 0, 4 of 4 pass |
| `npm test -- tests/view/tutorial-picture.test.mjs` (final, after the test's comment fixes) | exit 0, 4 of 4 pass |
| `npm test -- tests/invariants/test_design_token_sources.py` | exit 0, 4 tests OK |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | exit 0, 5 tests OK |
| `npm test -- tests/invariants/test_design_token_contrast.py` | exit 0, 2 tests OK |
| `npx prettier --check` on the three new or changed JS/TS/CSS-token files | exit 0 (tokens file re-formatted once: `rgba(...)` split across lines, as the file's other tokens are) |
| `npx eslint` on `tutorial-picture.tsx` and the test | exit 0 |

No check ran longer than 15 minutes. The full gate (`npm test` without a file) was not run, as the handoff says. `foundation_check.py` was not run: the slice does not name it. Not run and not named: the wider view tests (`camp-picture`, `headquarters-screen`, `game-stylesheets` users). The change adds no rule to an existing selector, so I did not run them.

Each token invariant was passing on the first run after the change; no invariant test is new in this slice, so there was no invariant to see failing.

## Own-work check (section 3)

- Requirement most likely unmet: the picture is 96 px high, drawn at twice the band's pixels, with the fire in the middle, the character at the left and the chest at the right.
- Check: tests 1 and 2 (`camp.style.height === "96px"`, background `width="1344" height="96"`, order of the parts `camp-background, camp-team, camp-fire, camp-stores`, one character in the team). Both pass.
- Requirement: no text on the picture and no control, hidden from readers. Check: test 3 (`aria-hidden="true"`, empty text). Passes.
- Requirement: the stylesheet is linked after `styles.css` and lays the amber layer over the picture. Check: test 4 (order of the page's links; regex on `.tutorial-picture::after` with `var(--tutorial-picture-layer)`). Passes.

## Walk (walkthrough.md)

The change alters no behaviour a user sees: no window stands yet, and the page gains one stylesheet whose rules match no element of any screen today. So no walk is performed in this slice.

Requirements left to a later slice: the walk of the picture of the window, as the slice's section says (task To do, item 1, third bullet, and Settlements row 10), belongs to Slice 26.

## Choices made

1. **The picture reuses `Camp` (`src/browser/view/camp.tsx`), not a copy of its markup.** The window picture is the band's middle, so `TutorialPicture` renders `<Camp state={state} />` inside `.tutorial-picture`. Rejected: a second copy of `Member` and the band's markup, which the styleguide's rule against repeated code would count as code taken over. Cost if wrong: if the window needs another layout, slice 26 splits `Camp` (or the wrapper) then; the picture's size and the fire's frames follow the band's rules in `headquarters.css` and `styles.css`.
2. **The amber layer lies over the whole picture, the character included.** The task's Goal says "under the amber layer", which I read as the layer over the picture. The mockup (`postac.html` line 153 with the mage at `z-index:1`) keeps the figure above the layer. Cost if the mockup reading is wanted: one line in `tutorial.css` (`z-index` on the character's wrapper), which needs the character's element to be reachable from the window's CSS; not done here. **Question for the orchestrator:** which reading holds for slice 26's walk: layer over the character, or the character above the layer as the mockup draws it? My recommendation: the mockup's, since the layer is a tint of the picture and the mage is what the mockup keeps untinted.
3. **Only the step's shadow is a new token.** The window's shadow in `samouczek.html` line 178 equals `--shadow-end-window`, so it is not duplicated.

## Other places that state what changed

- Searched for the stylesheets of the page: `guidelines/styleguide-browser-view.md` names screen sheets by example and does not list all of them; `tests/view/game-stylesheets.mjs` reads the page's `<link>` tags, so it needs no change. No place to change.
- Searched `foundations/part_map.md` for the parts' files: `src/browser/*.css`, `src/browser/index.html` and `src/browser/view/**` already claim the new files. No change.
- `scripts/static-files.mjs` copies every `*.css` of `src/browser/`, so `tutorial.css` is built with no change.
- Searched `tutorial` in `foundations/part_map.md`: no hit; the part map needs no entry of its own.
- No other place states the list of tokens by name.

## Reach beyond the handoff

- Read `guidelines/styleguide-browser-view.md` whole, in two pages (lines 1–930, 931–1748), and the `Tests` rule of `guidelines/testing.md` for the view part.
- Read `foundations/decisions.md` D-272 (lines 5468–5531) and D-389 (lines 11577–11650) whole, the heading of D-421 for the quote in one test.
- Read `src/browser/headquarters.css` lines 1–30 (the band's comment) and `src/browser/view/scene.tsx` `Sheet` (lines 144–168), `src/browser/view/camp.tsx`, `src/browser/view/camp-picture.ts`, `tests/view/body-row-explanation.test.mjs` head (for the render helpers), `tests/view/game-stylesheets.mjs`, `scripts/static-files.mjs` (the copy rule), `foundations/part_map.md` head.
- Mockups read from `the ignored `.runs/` directory of the main checkout ui-makiety/` (the main checkout's ignored `.runs/`), since they are not in the worktree.

## Unread material

- Foundation entries, rows 6, 21 and 34 (the handoff names them): I did not have their text. The rows in the handoff's own *Settlements* list (row 10) I read. The decisions I cite (D-272, D-389, D-421) I read; rows 6, 21, 34 are not reflected in the code of this slice, so I did not open them.
- `.the-way/task-cycle/change/ui_check.md`: not read; the change shows no screen.
- `.the-way/project-level/technology/reserved_choices.md`: not read; the slice chooses no technology.
- `.runs/task-cycles/samouczek/plan.md` and `cycle.md`: not opened, as the handoff says.

## Searches not found or unclear

- The mockups are not in the worktree. Their location was not in the handoff; I found them in the main checkout's `.runs/ui-makiety/`.
- Whether the picture's amber layer sits over the character: see choice 2.

## Working copies

- Made no worktree, clone or checkout. The only files I made are logs and two temporary token copies in `.runs/executor-16/`, in the worktree's ignored `.runs/`. Removed after this report was written (by full path).

## Correction after the coordinator's remark (foundation check)

- Commit `ba93c1a6` (`test: :white_check_mark: the decision lines of the picture test quote binding sentences of their decisions`), by path, on `task/samouczek`. Changed only the three `// decision:` lines of `tests/view/tutorial-picture.test.mjs`:
  - line 43, D-389: quotes the binding sentence "The picture band at the top of Siedziba stands across the content, about 96 px high" (it was the Verification sentence "a picture of 672 × 48, drawn at twice its pixels", which is not binding);
  - line 59, D-389: quotes the binding sentence from its start up to "the characters at the camp" (the previous quote began mid-sentence);
  - line 92, D-421: quotes the binding sentence "Each screen and every other part that several screens use has a stylesheet of its own" (the previous quote was a heading).
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, with only the two errors the coordinator named as not mine: `guidelines/styleguide-browser-view.md:1498` and `:1524` (`D-517` is withdrawn; name its successor). The three quotation errors are gone.
- `npm test -- tests/view/tutorial-picture.test.mjs` after the change: exit 0, 4 of 4 pass.
