# Report of the executor of slice 4: the script that joins a mage's parts

**Status:** done. One case of `tests/mage-sprites.test.mjs` is left failing, as the slice's *Goal* announces; slice 5 makes it pass.

## Commits and files

Base `30ab62b6`. No push.

- `51f519138a21d6dfdec240728901283768d5ba45` feat: :sparkles: join the parts of a mage of our own into its sheets
- `5d1e5fa22b4798c8177d0ca623d3fbb2802022d1` test: :recycle: read pixels in the mage's test with the skill's picture code

| File | Added | Removed |
|---|---|---|
| `scripts/mage-sprites.mjs` (joining and command) | 234 | 0 |
| `scripts/mage-materials.mjs` (reading) | 277 | 0 |
| `tests/mage-sprites.test.mjs` | 513 | 0 |
| `tests/invariants/test_node_script_rules.py` | 1 | 0 |
| `README.md` | 4 | 0 |
| `guidelines/coding-node-script.md` | 2 | 0 |
| `guidelines/testing.md` | 2 | 1 |
| `foundations/part_map.md` | 2 | 1 |

## For slices 5 to 7: the form of the materials

The header of `scripts/mage-materials.mjs` gives it whole. In short, in `assets/sprite-sources/mage-<label>/`:

- `body.png`, `start.png`, `kaftan.png`: one size, regular cells, one drawing of one part in each cell, the same cell in every layer; pixels opaque or clear.
- `parts.json`: `cell` [w, h]; `order` (the six parts, back to front); `gear` {`start`: {each part: `head` | `torso` | `legs`}, `kaftan`: `torso`}; `cells`: [{`at` [column, row], `part`, `drawing`, `points`}]. Points are pixels of the cell.
- `frames.json`: `idle`, `run`, `bend`, `death`, each a list of {`base` [x, y], `parts`: {all six: {`drawing`, `turns`?, `shift`?}}, `order`?}.

Part, point and drawing names and the order are those of commit `79135d51` (`farArm`, `farLeg`, `nearLeg`, `torso`, `head`, `nearArm`; `base`, `neck`, `nearShoulder`, `farShoulder`, `nearHip`, `farHip`, `pivot`, `hand`). Drawing names come from the materials; the script lists none. Turns are quarter turns against the clock about the part's placing point; turning the torso moves its points and turns no part on them. The form differs from spec decision 3 only in detail; I found no difference in what decision 2 requires.

## Foundation entries

`Foundation entries, row 1`, marked `row 1`: part map, `build-tools`, changed, written by following `elements/part-map/skill/SKILL.md`. No new entry.

- Added sentence: "It joins the parts of the mage into the finished frames of its variants, with that picture code too."
- Polish: "Skleja też części maga w gotowe klatki jego wariantów, tym samym kodem obrazków."
- Added to *Files*: `tests/mage-sprites.test.mjs` (`scripts/**` already claims both scripts). *Depends on* and *Trust boundary* unchanged.

## Checks

| Command | Exit | Result |
|---|---|---|
| `node --test --test-concurrency=1 tests/mage-sprites.test.mjs` with the parts' order case alone and an empty `joinFigure` | 1 | failed on the assertion, as intended |
| `npm test -- tests/mage-sprites.test.mjs` (final head) | 1 | 31 cases, 30 pass; only "the committed variants of the mage..." fails: `sprite-sources: it holds no directory mage-<label>` |
| `node scripts/mage-sprites.mjs surplus` | 2 | `usage: node scripts/mage-sprites.mjs` |
| `node --input-type=module -e "await import(...both scripts)"` | 0 | no output |
| `npm test -- tests/invariants/test_node_script_rules.py` | 0 | 2 tests, 1 expected failure |
| `breaks_of` of that test run on the two new scripts alone (`python -B -c`) | 0 | `[]` for both, so the expected failure hides no break of theirs |
| `npm test -- tests/invariants/test_cross_part_imports.py` | 0 | 11 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 pass |
| `npx eslint` on the three `.mjs` files (final head) | 0 | |
| `npx prettier --check` on the three (final head) | 0 | |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` (final head) | 0 | 0 errors |

The cross-part and size tests ran before the second commit, which only removes a helper from the test file and imports the same function from a module it already imported.

Not run: the full test set and a browser, by the handoff. No check ran longer than 15 minutes. No CI result yet for this head.

## Own-work check

- Requirement most likely unmet: a worn item hides the starting clothes of its gear place, and only those, and is drawn over the body there. Spec decision 8 keeps it out of the permanent test.
- Check: a throwaway probe through the files (every part with a body and a start pixel, torso and arms with a kaftan pixel), each part put on top in turn.
- Result: the plain mage showed the start pixel on all six parts; the kaftan variant showed the kaftan on torso and both arms and the start pixel on head and both legs. Holds.

## Walk

The change adds a developer's command in the terminal; no screen of the product changes.

| Case | By what | Verdict |
|---|---|---|
| no materials: the command names `sprite-sources`, exits 1, writes nothing | terminal, this worktree | pass (`git status` of `assets` clean) |
| an argument: usage line, exit 2 | terminal | pass |
| small materials, one mage: 8 sheets and 2 `variant.json` written | terminal, a copy under `.runs/executor-4/` | pass (exit 0, 10 files) |
| the drawings page's reader takes what the command wrote (a join no test crosses) | `readDrawingVariants` on that output | pass: `1` and `1-kaftan`, frames 4/6/4/6 of 64 x 64 |
| side observation | | nothing |

System: Windows 11. Not checked: the drawings page in a browser (no browser by the handoff, and no variant is committed yet) and real drawn materials. Left to later slices: the mage's materials, the six committed variants and the look at them on the page.

## Choices (rejected way, cost if wrong)

1. Cells are a regular grid given by `cell` and `at`. Rejected: a rectangle for each cell. Cost: small change in the reading unit and `parts.json`.
2. The frame counts 4, 6, 4, 6 are not enforced; `variant.json` gives what the recipe holds. Rejected: a refusal of another count, which only the spec holds, so no permanent test may expect it (D-82, spec decision 8). Cost: a wrong count shows only at the measuring; slices 5 to 7 must count.
3. The kaftan is drawn on whatever cells `kaftan.png` has pixels in; only the hiding follows `gear`. Rejected: drawing it only on parts of the torso's gear place, which would drop a stray pixel silently. Cost: a kaftan pixel on a head or leg cell shows.
4. Not refused, because decision 5 does not list them: more than four drawings of a limb or three of the torso or head; arms or legs with different sets of drawing names; a layer cell that `parts.json` does not name (ignored); further files in a materials directory (ignored); a materials label ending `-kaftan`, whose output would collide. Cost: a few lines each.
5. A `mage-<label>` directory whose label the drawings page does not take is refused, not skipped.
6. The command refuses when no `mage-<label>` directory exists. Rejected: exit 0 with nothing written.
7. The table of the six parts (`PARTS`) and `SHEETS`, `LAYERS` are exported by the reading module and used by the joining. Only the reading module knows the file form.
8. The script removes no variant directory whose materials are gone; the committed-variants case catches it, since it compares the set of directories.

## Other places that state what changed

Searched `foundations/`, `guidelines/`, `README.md` and the skill `loop2-scene-art` for `craftsman-sprites`, `sprite-sources`, the joining of body or parts and `sklejaj`, and read the hits.

- Changed: the table of `coding-node-script.md`, the integration tests and *Where in code* of `testing.md`, `MODULES`, `README.md`, part map `build-tools`.
- Unchanged and still true: D-539 (about the craftsman's layers), part map `browser-view` (claims `assets/sprite-sources/**`), README item 2 (about `assets/sprites/`), `assets/sprite-variants/README.md` (task 2's, per the spec).

Repeats:

- Merged: a `pixelAt` I had written in the test, replaced by the one of the skill's `image.mjs`. `tests/craftsman-sprites.test.mjs:96` holds its own copy too; only named (outside my *Change*).
- Repeated on purpose by `coding-node-script.md`: the direct-run guard, `UsageError`, the refusal with the `usage:` line.
- Only named, outside my *Change*: the label pattern `^[A-Za-z0-9-]+$`, at `scripts/drawing-variants.mjs:18` and `scripts/mage-sprites.mjs` (`LABEL`); the test's scratch repository (`mkdtemp`, `realpath`, removal, copy of script and skill) and its check of the `usage:` line, like `scratchRepository` and `assertUsage` of `tests/craftsman-sprites.test.mjs`.
- Similar and deliberately apart (spec decision 5): laying an opaque pixel, as in `scripts/craftsman-sprites.mjs`.

## Reach beyond the dispatch

- Method files: `slice.md`, `walkthrough.md`, `foundation_step.md`, the part-map skill's `decide_entry.md`, `write.md`, `template.md`, `way_of_working.md`, `rules.md`; the whole part map and a decision index for `build-tools` (read by search, for the part-map step).
- `png.mjs`, `scripts/png-check.mjs`, `assets/sprite-variants/README.md`, the head of `tests/drawing-variants.test.mjs` and of the two invariant tests, a committed wolf's `variant.json`: to match forms.

## Working copies

All under `.runs/executor-4/` (the probe, the walk's copy, a test log, the decision index); the directory is removed. Two one-off edit scripts stood in the session's scratch directory, against the handoff's rule on where to put them; both are removed. `.runs/mage-drafts/` was not touched.

**Unread material:** `guidelines/testing.md`, the table under "Trust boundaries" (about lines 200-281): read only its first rows. The rest of what the dispatch names was read.

**Searches not found or unclear:** none.

## Addition: the repeats merged on the orchestrator's instruction

Commit `45970759aaa5c4dd9dab483a9a4e18b30b8faaac` test: :recycle: share the helpers of the command tests of the scripts. Not pushed. It supersedes the "Only named" entries above for the test's scratch repository, the `usage:` check and `pixelAt`, and the line counts of the test file and the part map.

Files changed outside my *Change*:

- `tests/node-script-support.mjs` (new): `runScript`, `assertUsage`, `scratchDirectory`, `copyFromRepository`.
- `tests/craftsman-sprites.test.mjs`: uses the four, and `pixelAt` of the skill's `image.mjs`.
- `tests/forest-scene.test.mjs`: held the same running of a script, `usage:` check and temporary directory, so it uses them too.

Changed inside my *Change*: `tests/mage-sprites.test.mjs` uses the helpers; `foundations/part_map.md` claims the new file; `guidelines/testing.md` names it in *Where in code*.

- Place of the helper: `build-tools`, not `test-helpers`. That part is for helpers serving the tests of several parts, and all three users are `build-tools` tests; `tests/invariants/script_rules_support.py` stands the same way. Foundation entry, marked `the cycle's`: part map `build-tools`, *Files* gains `tests/node-script-support.mjs`; its sentence is unchanged.
- What changed in behaviour of the tests: the mage's `usage:` case now also asserts empty standard output; the temporary directories are all named `loop2-script-*` and given by their real path.
- Left as they are: the label pattern of `scripts/drawing-variants.mjs`, as instructed. Met and not merged: `listing()` stands identically in the craftsman's and the forest's tests since before this slice; `tests/drawing-variants.test.mjs` has its own temporary tree of another shape.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/craftsman-sprites.test.mjs` | 0 | 18 pass |
| `npm test -- tests/forest-scene.test.mjs` | 0 | 5 pass |
| `npm test -- tests/mage-sprites.test.mjs` | 1 | 30 pass; only the announced case of the committed variants fails |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 pass |
| `npm test -- tests/invariants/test_cross_part_imports.py` | 0 | 11 pass |
| `npx eslint` on the four test files | 0 | |
| `npx prettier --check` on the four test files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 0 | 0 errors |

Working copy: `.runs/executor-4/` (a test log), removed. One edit script stood in the session's scratch directory and is removed.
