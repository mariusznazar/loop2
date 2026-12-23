PASS fe5dce5692691ba8f57be30e5019a89d6b010e8d

# Review of the fix (`2a75db40..fe5dce56`)

No blocking finding remains. The review of the slice below is kept as written; its first line was `FAIL 2a75db406273c170293c81a6dc4d87d1bb8f077b`.

- **I-1: fixed.** `readDrawingVariants` checks `known.props` for `campfire` and `dust` before the directory is read or found missing (`scripts/drawing-variants.mjs:166-173`), so the data alone stop the command; the check left `partsOf`, which only maps a prop to `picture`. The new test covers both keys with no folder and `campfire` beside another prop's variant; neither temporary path holds those words, and without the fix each case returns `null` and fails its `assert.match`. The probe now refuses all three reserved-key cases.
- **Broken by the fix:** nothing found. No code made for a test's input. No other place states the old behaviour (searched `assets/sprite-variants/`, the module and the node-script guideline for the reserved keys).
- **Minor findings M-1 to M-7:** not in the findings file, unchanged, block nothing. The new test adds one more `sprite-file-content` mark of the kind M-5 describes.

Checks, in the reviewed worktree (`git status` clean after):

| Command | Result |
| --- | --- |
| `npm test -- tests/drawing-variants.test.mjs` | 16 pass, 0 fail |
| `npm test -- tests/invariants/test_node_script_rules.py` | OK, 2 tests, 1 expected failure |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 0 errors |
| `npx eslint` and `npx prettier --check` on the two changed files | clean |
| `node .runs/review-7/probe.mjs` (a copy of `reports/review-7-probe.mjs`) | reserved keys refused; other cases as before |

Not run: the full `npm test`. Working copy: `.runs/review-7/`, removed. Read beyond the dispatch: nothing. Unread material: none of the fix's dispatch. Searches not found or unclear: none.

---

# Review of slice 7 — variants have a place, and a reader checks them

Range `26aa455e..2a75db40`. One blocking finding, seven Minor, none out of scope.

## Findings

### Important

**I-1. A prop keyed `campfire` or `dust` is refused only when a variant folder of that name exists.**
Place: `scripts/drawing-variants.mjs:55-64` (`partsOf`), reached only from the folder loop at `:180-187`.

- What is wrong: the check of the reserved keys runs for an `identifier` read from disk. With `known.props = ["dust"]` and no `things/dust/` folder the module returns normally. With `props = ["chest", "campfire"]` and only a variant of `chest` it returns normally too. A missing `sprite-variants` directory returns `[]` before anything is checked.
- Why it matters: spec decision 9 says "A prop's key equal to one of those two stops the command", about the key in the data, not about a variant of it; the plan asks the module for "every rule of decision 9". The collision is in the data: such a prop shares its group identifier with the campfire or the dust on the page (`drawings-list.ts`, `propGroup` beside `fireGroup` and `dustGroup`), and `variantsOf` would hand the campfire's variants to the prop. The command would not stop today or at any time before somebody makes a variant folder for that key.
- The test (`tests/drawing-variants.test.mjs:413-422`) covers only `campfire` and only with a folder present, so it passes with the rule half built. `dust` has no case, though the plan's *Checks* name both.
- Evidence: `reports/review-7-probe.mjs`, cases "prop key dust, empty place" and "prop key campfire, a variant of another prop": both `ACCEPTED`.
- Contradiction: no

### Minor

**M-1. `"sink": null` of a creature is accepted as 0.** `scripts/drawing-variants.mjs:156` (`description.sink ?? 0`). Spec decision 9 stops the command at a description that gives a number that is not whole and fitting; `"frames": null` is refused, `"sink": null` passes silently. Effect is small: the creature stands as with no sink. Probe case "creature sink null".

**M-2. `assets/sprite-variants/README.md` says two things a reader would follow wrongly.** Line 20-21: "A file that cannot be read, or any file the data do not know, stops the build." `npm run build` never reads this directory; only `npm run drawings` stops (`sprite-file-content`, spec decision 10). In this repository "the build" is the game's build. Line 17: "`variant.json` is optional", while a character or a creature with any motion is refused without it (the test at line 334-339 of the test file holds that). Line 17-19 also says it gives the frames "of each file with more than one", and the last sentence requires every motion, one-frame ones included.

**M-3. The trust-boundary table of `guidelines/testing.md` (lines 195-224) has no row for `assets/sprite-variants/`.** The change adds that boundary to the part map; the table pairs each boundary of the map with its invariant or what stands for it. The rule itself is met (refusal tests marked `sprite-file-content`), the table no longer states the map. Line 230 speaks of `assets/sprites/` alone. The executor named it and left it, as the file is not in the slice's *Change* list.

**M-4. A variant may be labelled `obecny`,** the label of the present drawing (`PRESENT_LABEL`, `drawings-list.ts`). `LABEL` accepts it, so a row can show two cells "obecny", and the human cannot point at his choice (task, position 8: each variant and the present drawing carry a caption to name the choice by). Decision 9 does not list the case. Probe case "label obecny".

**M-5. Most rules the tests expect stand in no foundation entry.** `guidelines/testing.md`, *Where the expected value comes from*: a requirement a test needs and the foundation does not carry goes into the foundation first. Label form, frames, sink, stray files and reserved keys come from the spec alone; `sprite-file-content`, the mark of all these tests (`// invariant:` on 12 cases, the positive "full variant" case included), states only that a PNG carrying more than pixels stops the command. Spec decision 12 asks for the boundary's test to be marked, which this does; the mark on a label or sink case names a source that does not say it.

**M-6. The full-variant test pins the order of the files.** `tests/drawing-variants.test.mjs:132-216` compares whole lists in alphabetical order (`bend, death, idle, run`; `oakRound, pineTall2`). No requirement settles the order and the page looks files up by `part` (`fileOf`). *Behaviour, not implementation* asks for a reason to compare such a whole.

**M-7. The module carries its own `isObject` for a document from outside.** `scripts/drawing-variants.mjs:32-34`. `guidelines/coding.md`, *Checking a document from outside*, names `isPlainObject` of `src/browser/sim/document-checks.ts` and calls an own copy the bad case. Arguable: the rule's "today" list holds the game's own documents, and a `.mjs` script would have to import a `.ts` file. No behaviour differs for parsed JSON.

## Judged and found sound

- **Part map** (read against `elements/part-map/skill/SKILL.md`, `decide_entry.md`, `write.md`, `template.md`): `assets/sprite-variants/**` in browser-view's *Files* and *Trust boundary* follows the precedent of `assets/sprites/**`; the new test in build-tools' *Files* is right; `README.md` → `/README.md` is needed (otherwise two parts claim the new README), has the form of the other root patterns, and leaves no file unclaimed (foundation check: 0 errors). The executor wrote by hand, outside the skill `the-way-update-part-map` that `AGENTS.md` names; the content needs no change for it.
- **Crafted input**: symlinks and other non-regular entries are refused; `__proto__` in a description, `constructor` as identifier, a huge PNG header, a BOM and broken JSON are all refused by name; labels and identifiers that reach the address are restricted to `[A-Za-z0-9-]` and to known keys; `__proto__` / unknown part names do not pass `parts.includes`.
- **Node script rules**: import does nothing; the module is in `MODULES` and in the guideline table. Changed invariant test: `tests/invariants/test_node_script_rules.py`, one name added to `MODULES`, no weakening.
- **Size** (D-425): the size run reports nothing for the new module.
- **Walk**: the executor's judgment that nothing a user sees changes agrees with the diff; nothing calls `readDrawingVariants` yet.
- No change of `stage-landscape.ts`, `scene-host.ts`, `stage-light.ts` or `scene-landscape.ts`. No screenshot among the commits. No reserved choice.

## Declined to judge

- `.claude/skills/loop2-scene-art/SKILL.md` does not mention `sprite-variants`, although the new README says the skill describes the place (spec decision 9) — the skill is not in this slice's *Change* list; the cycle should confirm another slice writes it.
- Wiring the module and `checkPng` into `npm run drawings`, copying the variants and writing their list — not this slice.
- `tests/invariants/test_sprite_file_content.py` covers the build alone, not the variants through `npm run drawings` — the command does not read them yet.
- The whole-variant gap of a landscape — not the module's job; `variantLandscapeCell` in `drawings-list.ts` already does it (the executor's report calls it still open).
- `scripts/drawing-variants.mjs` itself is not listed as a trust boundary of build-tools — the plan places the boundary on the directory, as with `assets/sprites/`.

## Checks

Run in the reviewed worktree (no file of it changed; `git status` clean after):

| Command | Result |
| --- | --- |
| `npm test -- tests/drawing-variants.test.mjs` | 15 pass, 0 fail |
| `npm test -- tests/invariants/test_node_script_rules.py` | exit ok, 2 tests, 1 expected failure |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 0 errors |
| `npx eslint scripts/drawing-variants.mjs tests/drawing-variants.test.mjs` | 0 |
| `npx prettier --check` on the same two | clean |
| `ruff check` and `ruff format --check` on `test_node_script_rules.py` | pass (the executor had not run it) |
| `node tests/quality/eslint-size-rules.mjs` | no line for the new files |
| `node .runs/review-7/probe.mjs` (kept as `reports/review-7-probe.mjs`) | as cited above |

Not run: the full `npm test` (CI's, per the handoff). Red-first run of the executor: not repeated. No browser was opened; nothing visible changed. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

`scripts/png-check.mjs` (the callee); `src/browser/drawings/drawings-list.ts` (the consumer of the output shape); `tests/invariants/test_sprite_file_content.py` (what the invariant's test covers); D-600 (what the command is); the part-map skill's `decide_entry.md`, `write.md`, `template.md` (handoff's instruction); `tests/quality/eslint-size-rules.mjs` (D-425); grep for `sprite-variants` across `.claude`, `src`, `tests`, `scripts`, `guidelines`, `foundations`.

## Working copies

`.runs/review-7/` (probe script and its temporary trees), removed. The probe is kept as `reports/review-7-probe.mjs`; run it from the worktree root.

## Unread material

`foundations/part_map.md`: the *Read* ranges and the parts before them, not the whole file (as the *Read* asks). Guideline files and foundation entries named by the handoff: read whole.

## Searches not found or unclear

- No mention of `sprite-variants` in any file under `.claude/`.
- The spec does not say which name the refusal of a reserved prop key gives when there is no variant folder for it.
- The handoff's range for `node-script-rules` differs from the plan's; the handoff's was used.
