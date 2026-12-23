# Report: executor of slice 8 — the script of the still picture and the colour of the sky

- **Status:** done
- **Commit:** 770f3d86 `feat: :sparkles: draw the still picture of the forest by a script` (on task/scena-na-three-js, base c53aa48a; not pushed)

## Files changed (added / removed)

- `scripts/forest-scene.mjs` (new, 148 / 0)
- `tests/forest-scene.test.mjs` (new, 117 / 0)
- `assets/sprites/forest-scene.png` (binary, 11133 to 10755 bytes; written by the script, PNG chunks IHDR IDAT IEND alone)
- `src/browser/tokens.css` (+3: `--scene-sky: #bdacc2` with its `Source:`)
- `foundations/part_map.md` (build-tools: the sentence on the still picture and the test in *Files*)
- `guidelines/coding-node-script.md` (+1 row)
- `guidelines/testing.md` (the test in both lists of integration tests)

## Checks

- Test first. `npm test -- tests/forest-scene.test.mjs` against a stub script (`process.exit(0);`) and no token: failed (the first case on a missing output file, the other three on assertions). With the script and the token, the old committed picture still in place: exit 1, "forest-scene.png differs from the data ..." and the sky case failing. After `node scripts/forest-scene.mjs`: exit 0, 4 pass.
- `npm test -- tests/forest-scene.test.mjs`: exit 0
- `npm test -- tests/invariants/test_design_token_sources.py`: exit 0
- `npm test -- tests/invariants/test_node_script_rules.py`: exit 0, "OK (expected failures=1)"
- `npm test -- tests/invariants/test_cross_part_imports.py`: exit 0
- `npm test -- tests/view/icons.test.mjs`: exit 0, 51 pass
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 8 errors, all "the quotation stands in no binding sentence of D-271 / D-315" in `tests/view/scene.test.mjs` and `tests/view/scene-frost-contrast.test.mjs`; none names a file of this slice. The same "8 errors" on the base c53aa48a in a worktree.
- Beyond the section: the expected failure of node-script-rules would hide a break of the new script, so I ran its `breaks_of` on `scripts/forest-scene.mjs` alone: `[]`. `npm test -- tests/quality/test_function_and_file_size.py`: OK. `npx eslint` and `npx prettier --check` on the two new files: clean.
- Not run: the full gate and `progression` (handoff).

## Own-work check

Requirement judged most likely unmet: the request's screenshot at equal scale "is made by changing the one setting and running the script" (the script could have fixed the scale itself). Check: set `FAR_SCALE` to `equal` in the built `scene-depth.js`, ran the script into my directory, compared with the committed file. It differs, and the picture shows trees at the size of their pictures and an even snow. The build was then redone and holds `perspective` again.

## Walk through the running game

The slice alters what a user sees: the old scene draws the new still picture as its background. `npm run local` of this worktree, https://127.0.0.1:65016, Playwright CLI (session `exec8`), Chromium on Windows 11, account `agent8@example.test`, character Ala, map „Skraj lasu”.

| Case | By what | Verdict |
|---|---|---|
| Computer layout 1280 × 720: the scene is 672 × 304 and draws the new forest, whole trees under a sky, props and mage on the snow | screen, `getBoundingClientRect` and screenshot | pass (672 × 304; picture 336 natural width drawn at 672) |
| Phone layout 360 px with touch: the scene is 336 × 152 and draws the same picture, no sideways scroll | the same | pass (336 × 152, no sideways scroll) |
| Side observation | console | only the ordinary 401 of the account request before sign-in |

What I did not check: the discovery, specks, death and pause states on the new background (the old scene's own effects; their places were held by slice 7's tests, and the slice asks for one look); the still picture inside the built `main.js` (`test_application_build_output.py`, not among the checks); Firefox and Edge. Observation, not a fault: at streak 0 the old scene's tint turns the lilac sky grey-green-grey, so the token's colour is not seen as written until the new scene draws it.

Screenshots were inspected only and not published: none is shown to the human from this slice.

The game was stopped with `npm run local:stop` (it reported 1 start, the only one in this worktree's `.runs/local-start`), and the browser session closed.

## Reaches beyond the dispatch

- `.claude/skills/loop2-play/SKILL.md`: how to run and operate the game (walkthrough).
- `guidelines/coding-node-script.md` whole, `tests/invariants/test_node_script_rules.py`, `script_rules_support.py`, `scripts/test.py`: a new file in `scripts/` falls under them.
- `.runs/task-cycles/scena-na-three-js/spec.md` (grep on sky, horizon, snow, screenshot; lines 201-218) and `task.md` (grep on colours; To do 9, Q2.2): the composition of the picture and who chooses the sky's colour.
- `reports/designer-forest-wall-probe.mjs` and `(a screenshot, designer-forest-wall-still-336x152, not kept in the record)`: "near the designer's picture".
- `.the-way/elements/part-map/skill/decide_entry.md`, `write.md`, `task-cycle/skill/foundation_step.md`: the change of the map entry.

## Choices (way rejected; cost if wrong)

- `--scene-sky: #bdacc2`, the sky of the designer's picture (rejected: another lilac or a blue). Cost: one token, then `npm run build`, the script, commit; slices 30 and 33 may change it.
- The source comment names the designer's pictures in words and not screenshots of the built game, since the old scene tints the sky. Slices 30 and 33 judge the value in the new scene (spec decision on tokens asks for screenshots there).
- The script takes an optional existing directory as its output; anything else is refused with usage (rejected: a flag). Cost: small.
- The sky is every pixel whose centre is above `HORIZON_LINE`; a source pixel counts where its alpha is 128 or more (all tree pictures have 0 or 255); trees are laid by a stable sort on their line.
- `parseArguments` and `UsageError` stand in the file as the exemplar's frame repeats them on purpose (`coding-node-script.md`).
- The map entry: one added sentence and one test path; kind "the cycle's" is not needed beyond the plan's *Change*.

## Working copies

- `.runs/executor-8/` (screenshots, previews, an edit script, a probe, logs): removed.
- `.runs/executor-8/base`, a worktree of c53aa48a with a copy of `.the-way`: removed with `git worktree remove --force` and `git worktree prune`.
- Playwright CLI's own files under `.playwright-cli/` and the game's `.runs/local-start/` are the tools' files.

## Other places that state what changed

Searched with `rg` over tracked files (without `.the-way` and `foundations/decisions.md`): `forest-scene`, "still picture", "still frame", „nieruchomy obraz lasu”, `craftsman-sprites.mjs` (the lists that name node scripts).

- Changed: `foundations/part_map.md` build-tools, `guidelines/coding-node-script.md` table, `guidelines/testing.md` two lists.
- Named only, outside *Change*: `README.md` line 32 names `forest-scene.png` as composed of Pixel Crawler graphics (still true), and says for the craftsman which script joins the files and that they are not edited by hand; it says neither about `scripts/forest-scene.mjs`. The return step may add that sentence.
- Unchanged and still true: `.claude/` and `.agents/` copies of `loop2-scene-art` (name and size stay), `tests/view/icons.test.mjs`, `src/browser/sim/data/scene.ts`, `src/browser/main.ts`, `tests/invariants/test_application_build_output.py`.

## Unread material

`src/browser/tokens.css` and `guidelines/styleguide-browser-view.md` were read whole (in two parts each). `scripts`, tests, skill and entries of *Read*: whole. The spec and task: the named lines and the greps above.

## Searches not found or unclear

none
