# Report — executor of Slice 19

**Status:** done with concerns (the concerns are the controls and checks named under "Choices")

## Commit and files

- `8e40eaf4` on `task/testy-karty-i-python` (base c825b4c2).
- Added `tests/view/terrain-drawing-numbers.test.mjs` (+385) and `tests/view/icon-credits.test.mjs` (+502); deleted `tests/invariants/test_terrain_drawing_numbers.py` (-465) and `tests/invariants/test_icon_credits.py` (-515); `foundations/part_map.md` (-2: the two paths left the *Files* of `browser-view`; the method of the part-map skill reduced to removing two lines, no sentence, dependency or boundary changed); `tests/invariants/source_lexer.py` (docstring: users of the lexer are now `simulation-isolation` and the shared reading of the balance code, and a test that needs source text elsewhere cuts it in Node, `tests/sim/source-text.mjs`).
- `stryker.config.json` not changed (D-94). `tests/invariants/program_fixture.py` not changed (the isolation test still imports it).

## Checks (command, exit code)

- `npm test -- tests/view/terrain-drawing-numbers.test.mjs` — 0 (3 pass)
- `npm test -- tests/view/icon-credits.test.mjs` — 0 (3 pass)
- `npm test -- tests/view/memory-limit.test.mjs` — 0 (37 pass)
- `npm test -- tests/quality/test_node_test_selection.py` — 0
- `python -B .the-way/elements/common/foundation_check.py` — 0 ("0 errors")
- `npm test -- tests/quality/test_quality_invariants.py` — first run 1 (ESLint: unused `elementsOf` in `icon-credits.test.mjs:192`), after removing it 0.
- Seen failing (invariant tests): `terrain-drawing-numbers` with `src/browser/view/terrain-drawing.tsx` line 111 temporarily `<title>0</title>` inside the polygon: `npm test -- tests/view/terrain-drawing-numbers.test.mjs` exit 1 (the state with stock 0 flagged); `icon-credits` with `src/browser/view/credits.ts:93` author "Delapouite" -> "Lorc": `npm test -- tests/view/icon-credits.test.mjs` exit 1. Both restored from copies before the commit; `git status` of `src` clean. No test of the slice failed on its base (none listed).

## Own-work check (WAY-164)

Requirement most likely not met: "the same cases and controls" with no parser of the tests' own, read through the harness. Check: the two mutations above (the cases catch a real break), and the controls run on made-up markup (all green; the comparison control for credits flags each of the 10 broken forms and the missing title fact). Showed: the cases and controls fail and pass as the Python ones did.

## Choices (with the way rejected)

- Terrain: the markup is read by the page's window `DOMParser` as `image/svg+xml`, so a drawing whose tags do not close in order is refused (the Python reader refused too). Rejected: `innerHTML`, which repairs broken markup and would have dropped the "refuses markup whose tags do not close in order" control. Cost if wrong: the `viewBox`-style attribute names keep case, so the made-up expectation says `viewBox` where the Python one said `viewbox`.
- Credits: the section is read as HTML through `document.createElement("div").innerHTML` of the page. The Python control "a document stood while the section rendered" is **not carried**: importing the harness always installs a window on `globalThis`, so the claim "renders with no document" cannot be shown in this file. It is a control of the Python driver only; nothing in the sentence of `icon-credits` depends on it. Flagged for the reviewer.
- The Python lists of environment fact names above `TITLES` (56 names) became one line "the environment facts `game-icons-<file name less .svg>-title`"; the values of `TITLES` and `AUTHORS` were generated from the Python file mechanically (same pairs, `bear-head.svg` in TITLES only, as before).
- Icon files are read with `readdirSync` of `assets/icons/`, not git's list (Python read git-tracked-or-would-track files); same set in a clean tree.
- `decision:` line: kept at the credits test 1 only (D-27, the section folded under the row of its collapser with the caption „Autorzy grafiki”): a break of the folded state or the caption fails it, so it holds that sentence. Terrain tests had no `decision:` line before and got none. No decision was left held by nothing through a removal.
- The comment on `login-card.test.mjs` / `headquarters-screen.test.mjs` as holders of "card and Siedziba draw the section" is in the opening comment of `icon-credits.test.mjs`, as the slice asks.

## Walk

The change alters no behaviour a user sees in the running product: it moves two tests and edits a part map and a docstring.

## Other places that state what changed

Searched `test_icon_credits`, `test_terrain_drawing_numbers`, `terrain-drawing-numbers`, `icon-credits`, `program_fixture`, `KNOWING_GAME_JS` over the tracked files outside `.the-way`: the Python names stood only in `foundations/part_map.md` (changed) and in their own files (deleted); the invariant names stand in `foundations/decisions.md` (D-27 and the decision at line ~11865, *Verification*) and `foundations/invariants.md` as invariant names, not test paths — no change needed; `src/browser/view/terrain-drawing.tsx:6` names the invariant only. `tests/invariants/program_fixture.py` and `KNOWING_GAME_JS`: still used by `tests/invariants/test_simulation_isolation.py` (its docstring at line 37 names them), so they stay. Code taken over: the `shown`/`findings` and credit logic were ported, not duplicated elsewhere; the Python source stays nowhere (deleted). No other place found.

## Reaches beyond the dispatch

None.

## Working copies

`.runs/executor-19/` held the probe, generated tables and two backups of mutated files; removed. No other working copy.

## Unread material

`foundations/decisions.md` D-83, D-94, D-77, D-82, D-264, D-268, D-27, `foundations/invariants.md` entries `document-test-memory-limit`, `terrain-drawing-numbers`, `icon-credits` were not opened whole beyond the lines I read (icon-credits and terrain-drawing-numbers entries and D-27's *Verification* part around lines 5140-5160 and the terrain decision at ~11855); D-83 and D-94 content came from the handoff and `guidelines/testing.md`. `task.md` passages and `src/browser/AGENTS.md` not read (the slice touches no `src/browser/` file in its final diff).

## Searches not found or unclear

none
