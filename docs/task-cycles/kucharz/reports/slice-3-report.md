# Report of slice 3: the cook's drawings come into the branch

**Status:** done with concerns (concerns under "Concerns" below).

## Commit

- `198624f2fcc4e7b86bc411ae20cb37910a51698c` feat: :sparkles: draw the cook and his lantern, on `task/kucharz` (base 2175a309). Cherry-picked from `182811e785a833ba47bee17c56d1881ab74b1660` of `task/kucharz-drawings`. The breastplate commit `b7d4bad4` was not taken.
- Working tree clean afterwards. No further commit was needed: all Goal items were already in the picked commit.

## Files of the commit

47 files, +1091 −46 (per `git show --stat`). Inside *Change*: `assets/sprites/cook-*.png` (22 files), `assets/sprites/held-lantern.png`, `assets/sprite-sources/cook/*` (`body`, `start`, `fiber-cap`, `fiber-tunic`, `leather-tunic`, `fur-tunic`, `fiber-leggings`, `hide-shield`, `hide-carrier` PNG, `parts.json`, `frames.json`), `scripts/cook-sprites.mjs`, `tests/cook-sprites.test.mjs`, `foundations/part_map.md`, `README.md`, `guidelines/coding-node-script.md`, `guidelines/testing.md`, `tests/view/icons.test.mjs`.

Outside *Change*, which came with the commit (named as the handoff asks):
- `.claude/skills/loop2-scene-art/SKILL.md` and `.agents/skills/loop2-scene-art/SKILL.md` (25 lines each)
- `guidelines/styleguide-browser-view.md` (4 lines)
- `scripts/craftsman-sprites.mjs`, `scripts/mage-sprites.mjs` (headers only), `scripts/mage-materials.mjs` (header only)

## What the Goal asked, checked against the commit

- Script run: `node scripts/cook-sprites.mjs` exit 0; it printed "wrote" for the 22 cook files and no obsolete output. `git status` stayed empty afterwards, so the run changed nothing.
- No breastplate or iron pickaxe file: `assets/sprite-sources/cook`, `scripts/cook-sprites.mjs` and `tests/cook-sprites.test.mjs` have no match for breastplate, kilof or pickaxe. (`assets/sprites/held-pickaxe.png` exists, but it is not from this commit and is the stone pickaxe's file, not the iron one's.)
- `part_map.md`, build-tools: the sentence now names the joining of the cook's parts, and `tests/cook-sprites.test.mjs` is in its file list. The file list is written as paths, one per line like its siblings, and `scripts/**` covers the script.
- `README.md` point 2 names the cook's files and the lantern `held-lantern.png`; point 3 names the script; point 5/7 name the test and the six new files.
- `guidelines/coding-node-script.md` table holds `scripts/cook-sprites.mjs`.
- `guidelines/testing.md` list of integration tests holds `tests/cook-sprites.test.mjs`.
- `tests/view/icons.test.mjs` `PACK_OF_SPRITE` holds the 22 cook files and `held-lantern.png` as `OWN_DRAWING`.

## Checks (all through `.runs/heavy/heavy.py`, two at a time)

| Check | Result | Exit |
|---|---|---|
| `npm test -- tests/cook-sprites.test.mjs` | 7 tests, 7 pass, 0 fail | 0 |
| `npm test -- tests/view/icons.test.mjs` | 58 tests, 58 pass, 0 fail | 0 |
| `npm test -- tests/invariants/test_sprite_file_content.py` | Ran 6 tests, OK | 0 |
| `npm test -- tests/invariants/test_node_script_rules.py` | Ran 2 tests, OK | 0 |
| `npm test -- tests/quality/test_guideline_tables.py` | Ran 2 tests, OK | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | "0 errors" | 0 |

Each test was run after the cherry-pick, with the new files tracked. No test was written or changed by this slice, so no failing run was needed; the failing-first run belongs to the drawing agent (its report, the test taken away, 6 of 7 failing). The drawing agent's own check results are in `drawing-report.md`, not re-run here.

Not run: `npm test` as a whole (the handoff's rule: CI is the gate). The drawing agent's `eslint`/`prettier` run was not repeated.

## Concerns

1. **Part map was not re-edited by the update-part-map method.** The hand edit of build-tools comes with the commit (drawing agent edited it by hand). I checked it against its siblings and against `foundation_check.py` (0 errors), but I did not run `elements/part-map/skill/SKILL.md` steps 2–4 (`decide_entry.md`, `write.md`), nor the product's `the-way-update-part-map` skill. Those steps may require a recorded entry that the hand edit skips. Decision for the orchestrator: accept the hand edit, or have it redone through the skill.
2. **Stale statements named, not changed** (the drawing report names them; they stay true until the cook is wired in, a later slice):
   - `foundations/decisions.md` D-539 names two scripts (mage and craftsman), not the cook's. Row 15 of the plan's *Foundation entries* points at this entry; the decision text is outside this slice's *Change*.
   - `src/browser/sim/data/scene.ts` comments at lines 103 and 475: "both characters".
   - `.claude/skills/loop2-scene-art/SKILL.md` line 105 and its `.agents/` copy: "both characters stand".
   - `guidelines/testing.md` line 489: "obu postaci" for the tests `mage-sprites` and `ready-hands`.
3. The drawing report's own-work check says some frames hide the cook's near hand over his face and the shield is hidden in the last frames of dying. Those are for the human's review on the sheet, not checked by this slice; the cook is not in the game yet.

## Reaches beyond the dispatch

- Read `.the-way/task-cycle/change/SKILL.md` and `slice.md`, `common-handoff.md`, `drawing-report.md`, and the part-map method `.the-way/elements/part-map/skill/SKILL.md` (72 lines, read whole; its steps point to `decide_entry.md`, `write.md`, not read).
- Read the build-tools entry of `foundations/part_map.md` lines 79–130 and the base's build-tools lines.

## Unread material

- `docs/task-cycles/kucharz/plan.md` head and rows of *Foundation entries* (not read, the cycle's plan is not needed for a cherry-pick; the handoff's section was used).
- `docs/task-cycles/kucharz/task.md` lines 29 and 42 (named in *Read*), `foundations/decisions.md` D-271/D-601, `foundations/invariants.md` ranges, `guidelines/coding.md`, `guidelines/testing.md` whole, `.claude/skills/loop2-scene-art/SKILL.md` lines 193–234, `scripts/craftsman-sprites.mjs`, `tests/craftsman-sprites.test.mjs`, `reports/drawing-figure-data.ts.txt`. The Goal was met by the commit's content and the checks above, so these were not needed to make a change; a reviewer may want to read them.
- `guidelines/coding.md` and `guidelines/testing.md` are required before changing code or tests; no code or test was changed by this slice.

## Working copies

None made. Check outputs were written in `.runs/executor-3/` and removed after the results were recorded.

## Searches not found or unclear

- None.
