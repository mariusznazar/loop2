# Fix of the Minor findings of the whole-change review

- **Status:** done
- **Commit:** a78a7668 on task/ruch-osobno-od-rysunku (not pushed)

## Files

| File | + / - |
|---|---|
| `tests/view/scene-figure.test.mjs` | 8 / 6 |
| `tests/invariants/test_application_build_drawings.py` | 22 / 0 |
| `scripts/drawings.mjs` | 12 / 4 |
| `src/browser/drawings/drawings-page.tsx` | 5 / 2 |
| `.claude/skills/loop2-scene-art/SKILL.md` | 6 / 2 |
| `.agents/skills/loop2-scene-art/SKILL.md` | 6 / 2 |
| `foundations/part_map.md` | 1 / 0 |

## Findings

1. **Fixed.** The case writes the row of the feet out: 63 for `elementalMage` and `craftsman`, 12 for the figure made in the test (frame 14, sink 1). Check: with the craftsman's `sink` set to 3 in the built `figures.js` the case fails at `craftsman` (`node --test` exit 1); restored, 30 of 30 pass (exit 0).
2. **Fixed.** `checkPicturesOfData` refuses, naming it, an address of a picture of the data or of the page that holds `#`, `?` or `%`. Check: new case `test_a_picture_of_the_page_under_a_name_no_address_can_ask_for_stops_the_command` (`#` and `%`; Windows gives no file a name with `?`), red before the code, green after.
3. **Fixed.** `writeDrawings` imports `TRIAL` from the compiled `trial-movement.js` and gives it to `drawingsList`, as the page does. Check: new case `test_a_picture_of_the_trial_with_no_file_stops_the_command_by_its_name`, red before, green after.
4. **Fixed.** The comment in `drawings-page.tsx` and both copies of the skill now also name the code in `movement-rows.ts`, the trial the guard of `scripts/drawings.mjs` reads (added by finding 3) and the trust-boundary pattern of finding 7. The two copies are identical (`diff`, no output). No test: prose.
7. **Fixed.** `src/browser/drawings/*.png` added to the *Trust boundary* of `browser-view`. No entry of another kind changed: the invariant `sprite-file-content` already states the refusal there. Check: `foundation_check.py` 0 errors.
   - `the cycle's` or `row`: none; a field of the part map, no new binding sentence. English: the map names the page's own pictures as a place where a file from outside comes in. Polish: mapa części wymienia obrazki z katalogu strony rysunków jako miejsce, w którym wchodzi plik z zewnątrz.

Findings 5 and 6 left, as the handoff says.

## Checks

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `node --test tests/view/scene-figure.test.mjs`, craftsman `sink` 3 / restored | 1 / 0 |
| `npm test -- tests/invariants/test_application_build_drawings.py` before the code | 1: 16 run, the 3 new failures (two subtests and one case), each because the command exited 0; 617 s |
| the same after the code | 0: 16 pass, 404 s |
| `node --test --test-concurrency=2 tests/view/drawings-*.test.mjs tests/drawings-server.test.mjs` | 0: 83 pass |
| `npm test -- tests/quality/test_quality_invariants.py` (formatters and linters, Ruff included; it made `.runs/quality-venv`) | 0: 8 tests |
| `npm test -- tests/invariants/test_node_script_rules.py` | 0, its one marked expected failure |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0: 6 tests |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm run typecheck` | 0 |
| `npx prettier --check`, `npx eslint --max-warnings 0` on the three changed `.mjs`/`.tsx` files | 0, 0 |
| `python -B .the-way/elements/common/foundation_check.py` (before and after the commit) | 0: 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn (run before the commit) |

Not run: the full gate (by the handoff); a browser (not needed); StrykerJS (no change of `simulation`). No check ran longer than 15 minutes.

## Own-work check

Requirement: D-600, the page shows everything, so the stricter guard must not refuse any picture of today. Check: the real command in a copy of the tree (`test_the_command_builds_the_page_and_writes_nothing_else`) and the built-page tests; all pass.

## Choices

- The guard imports `TRIAL` in the script. Rejected: putting the trial into `GAME_DRAWINGS` in `drawings-list.ts`, which changes what the list's tests read. Cost if wrong: one more line to remove with the trial, named in both lists.
- The guard refuses the three characters. Rejected: encoding the address in the page, which touches the page, the loading of pictures and the game's own addresses. Cost if wrong: such a file has to be renamed.

## Reaches beyond the dispatch

- `guidelines/coding.md`, `testing.md`, `coding-node-script.md`, `coding-browser-module.md`, `src/browser/AGENTS.md`: required before changing code and tests.
- `.the-way/elements/common/way_of_working.md`, `rules.md`, the part-map `template.md`, `examples.md`, `decide_entry.md`, `write.md` and the three example entries: the foundation step.
- The invariant `sprite-file-content` and D-273: whether the new boundary needs more than the map.

## Working copies

`.runs/executor-fix/` (edit scripts, logs, a copy of the built `figures.js`): removed. The built `dist/browser/sim/data/figures.js` was restored after the mutation.

## Other places that state what changed

Searched the tracked files for the lists of what to remove with the trial (`trial movement`, `removes the trial`, `próbn`), for the list of trust-boundary patterns (`sprite-variants/**`) and for the guard's messages. Changed: the three places of the finding (the comment and both skill copies). `guidelines/testing.md`, the row `assets/sprites/` of the trust-boundary table, already names the pictures of `src/browser/drawings/`; left as it is. Code taken over: none.

## Defects left uncorrected

- `.claude/skills/loop2-scene-art/SKILL.md` (and the `.agents` copy), the section on the trial, and the comment in `drawings-page.tsx`: they say the removal of the trial includes the copying of its picture by `scripts/drawings.mjs`, but `copyOwnPictures` copies every picture of the page's directory, and `test_a_picture_of_the_page_is_copied_to_the_address_the_list_can_name` and D-600's address `pictures/` rest on it, not the trial alone. Removing it with the trial would make that case fail. Whether to keep the copying is for the task that removes the trial.

## Unread material

- `foundations/decisions.md`: D-273 whole; the rest only by search hits.
- `foundations/invariants.md`: `sprite-file-content` whole.
- `.the-way/task-cycle/change/slice.md`, `ui_check.md`, `walkthrough.md`: not for a fix of this kind.

## Searches not found or unclear

none
