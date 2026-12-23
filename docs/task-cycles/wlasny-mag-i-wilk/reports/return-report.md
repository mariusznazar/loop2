# Report — the return step (make-change)

**Status:** done. Nothing in the foundation or elsewhere had to be corrected or written for phase 1. No file of the repository changed and there is no commit; the head stays efaabc78.

## What was compared

This task's own change is `git log 706b2019..efaabc78 --not 3f86c583`: 11 commits and the merge. It adds `assets/sprite-sources/mage-{1,2,3}/`, `assets/sprite-variants/`, `scripts/mage-sprites.mjs`, `scripts/mage-materials.mjs`, `tests/mage-sprites.test.mjs` and `tests/node-script-support.mjs`, and it changes two other tests, `README.md`, two guideline files and the part map. It changes nothing in `src/` or `assets/sprites/`.

| Entry or place | Found |
|---|---|
| Part map, `build-tools` (written by the change) | Matches: the paragraph says the part joins the mage's parts, both new test files are claimed, `scripts/**` claims the two scripts. |
| Part map, `browser-view` | Matches: claims `assets/sprite-sources/**` and `assets/sprite-variants/**`, the latter at its trust boundary. |
| D-539 | No sentence is false. The layers lie in `assets/sprite-sources/`, no build reads it, and the sentences about "that script" speak of the craftsman's. It does not yet tell of the mage's parts and the second script; that change is phase 2 (excluded by the handoff). |
| D-601 | Matches: the variants stand in `assets/sprite-variants/`, the present drawings stay in the game. |
| D-600, D-550 | Matches: the variants are finished sheets the page reads; the game draws nothing new and composes no figure. |
| D-271 | No sentence is false: it speaks of the scene's and the login card's pictures and of `assets/sprites/`, which are unchanged. Its new wording is phase 2. |
| The other decisions the task names (D-18, D-272, D-273, D-315, D-316, D-317, D-319, D-320, D-322, D-349, D-364, D-389, D-415, D-445, D-540, D-554), the invariant `sprite-credits`, the fact `lpc-wolf-licence` | They speak of the game's scene, data, pictures and credits, none of which this change touches. Compared by the text the task quotes or names; not reread in the log. |
| `README.md`, section on the mage of parts | Matches the two scripts, the refusal added by the fix included (it lists no refusals). |
| `guidelines/coding-node-script.md`, `guidelines/testing.md` | Match: both scripts in the table (one command, one module), the module in `MODULES` of the rule test, both test files listed, the description of `tests/mage-sprites.test.mjs` as the test does it. The command frame repeated from the exemplar is listed as repeated on purpose. |

## Settlements

None written, so there is no place to name.

- **Settlements to record, rows 1 to 4, and decisions from D-640:** not due. They describe a drawing that entered the game, and none has; the handoff and the spec leave them to phase 2.
- **Environment facts:** none. The change rests on no source outside the product: the drawings come from no pack and the scripts add no library.
- **Glossary:** none. "part", "layer", "drawing", "materials" (source files), "variant", "label", "sheet" and "hand point" are used as a reader of game drawing takes them (WAY-95). The glossary holds no term the change uses against its entry.
- **Invariant:** none; neither the task, a decision nor the human sets a new rule for phase 1.
- **A choice that binds after the merge:** none to write now. Nothing of this task merges before the human's choice, and the rule that the mage's finished frames come only from the script is bound to the phase 2 decisions.

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — exit 0, 0 errors.
- Not run: the test gate and a browser (handoff), and no focused test, since no file changed. The full check without `--skip-test-citations` was not run here; the fix report records two errors for two invariants of task 2 whose tests are not written.
- `git -C .the-way rev-parse HEAD` equals the pinned gitlink 49639a42.

## Own-work check

Requirement most likely unmet: every place that states what holds today agrees with the change. Check: a search of the tracked files (without `.the-way`) by the names and words the change adds; it showed no place to correct.

**Other places that state what changed:** none altered by this step. Searched: `sprite-sources`, `sprite-variants`, `mage-sprites`, `mage-materials`, `node-script-support`, `craftsman-sprites.mjs`, `scripts/craftsman`, `kaftan`, `parts.json`, `elementalMage`; "join" near sprite, script, sheet, file, outfit and picture; "sklej", "own drawing", "made of parts", "drawn by hand". Hits read: the places of the table above, the headers of both joining scripts, task 2's tests of the page and of the variants, `assets/sprite-variants/README.md`, and the game's items and archetype of the same names, which are unrelated.

## Reaches beyond the dispatch

- Decisions D-271, D-539, D-550, D-600, D-601 read whole in `foundations/decisions.md`, WAY-95 and the glossary template, to judge the entries and the words.

**Working copies:** none made; `.runs/return/` was not used.

**Unread material:** the decisions, invariant and fact in the row "The other decisions" above were not reread in the foundation. `task.md`, `spec.md`, `plan.md`, the method files and the handoff were read whole.

**Searches not found or unclear:** `assets/sprite-variants/README.md` says the way to make and check a variant is described by the skill `loop2-scene-art`, and `.claude/skills/loop2-scene-art/SKILL.md` says nothing of variants. The sentence came with task 2's branch, not with this change, and was left as it is.

**Choices:** D-539 left as it is rather than widened now to the mage's parts, as the handoff excludes it; if wrong, one sentence of D-539 is added with phase 2 all the same.

**Problems observed:** none beyond the above.
