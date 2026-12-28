# Report: executor of slice 35

**Status:** done with concerns (the slice's Goal is met; two things met beside it are named below).

## Files and commits

Commit `a15fa97235d991f3ed720cae9fbe38c4b23d49a1` on `task/piec-rzemieslnika` (base `719609ad`).

| File | Added | Removed |
| --- | --- | --- |
| `.claude/skills/loop2-scene-art/SKILL.md` | 17 | 10 |
| `.agents/skills/loop2-scene-art/SKILL.md` | 17 | 10 |
| `.claude/skills/loop2-balance/SKILL.md` | 8 | 7 |
| `.agents/skills/loop2-balance/SKILL.md` | 8 | 7 |

What changed:
- Scene art: „Idź — piec” among the walks in the ordinary step (one sentence holds both things the Goal says of it); the sword's own sheet `held-sword.png`; `map-rows-furnace.ts` among the files of maps; a bullet in "What a layout keeps clear" (place of `SCENE_FURNACE`, `furnace.png`, held by `tests/view/layout-rules.mjs`, which the section's lead names); `slope8` as that of „Zbocze — stary piec” and the pair `morning` with `overcast`.
- Balance: the sentence on the craftsman's things excepts a thing made at a place of work; the sentence on the candidate of a fed attempt says the same for either archetype (D-1001); 40 maps and 60 programs in the three places.

## Checks

| Command | Exit |
| --- | --- |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 error, 0 warn, 141 info) |
| `cmp .claude/skills/loop2-scene-art/SKILL.md .agents/skills/loop2-scene-art/SKILL.md` | 0 |
| `cmp .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B -m unittest discover -s tests/agent_workflow -p "test_loop2_*_skill.py"` | 0 (23 tests) |
| `python -B -m unittest tests/agent_workflow/test_loop2_balance_skill.py tests/agent_workflow/test_loop2_scene_art_skill.py` | 1: my wrong invocation (`ModuleNotFoundError: scene_art_support`); the `discover` run above is the valid one |

The exit code printed beside the foundation check was that of `tail`; its own last line was `0 errors`.
Not run: the full gate and `tests/quality` (not this slice's; prose only). No test written first: prose for agents, no behaviour of a script changed.

## Own-work check

Requirement most likely missed: "40 maps and 60 programs" being the real counts, and the sword exception matching the code. Checked: `node` import of `dist/browser/sim/data/maps.js` and `tests/sim/reference-programs.mjs` gave 40 and 60; `balance/craftwork.mjs` `existsOnMap`/`withinReachOfWork` and `balance/character.mjs` `standingThings` show a thing of a workplace stands only after the first map with that place, the candidate of a fed attempt included.

## Walk through the product

The slice alters no behaviour a user sees: it changes only text that agents read.

## Other places that state what changed

Searched over `git ls-files` without `.the-way` with `rg -U`: `39\s+maps`, `59\s+(reference\s+)?programs`, `` `slope7` `` (none left); `Idź\s+—\s+ognisko`, `weapons\s+share`, `map-rows-ore\.ts`, `things\s+so\s+on\s+every`, `candidate\s+only\s+where`. No further place needs a change:
- `tests/view/doing-movements.test.mjs:81-82` and the like quote D-720 on „Idź” and „Idź — ognisko”, with D-720 "„Idź — piec” is shown as „Idź — ognisko” is" beside it; decisions and product comments that list other things are left.
- `src/browser/sim/data/held-things.ts:3` already says the sword has its own sheet.

## Defects and mismatches, not corrected

- The Goal says the list of files with rows of maps names `map-rows-furnace.ts` "as the same list of `.claude/skills/loop2-balance/SKILL.md` and its copy does". It does not: the only such list there, in "Adding a rung of the ladder" (`.claude/skills/loop2-balance/SKILL.md:567-570` and the copy), names `maps.ts` and `map-rows-orders.ts` alone, neither the ore rows nor the furnace rows, although `slopeGully2` stands in `map-rows-ore.ts`. Left as it is: the Goal's changes to the balance skill do not ask for it.
- `foundations/decisions.md`, D-622, *Verification*: "No invariant and no test checks ... that the layout of a map with a furnace keeps its place clear", while `tests/view/layout-rules.mjs:211-219` (`furnaceFaults`, rule 8) checks it. The skill now says what the code does. The foundation is outside my *Change*.

## Reaches beyond the dispatch

- `tests/view/layout-rules.mjs` (the furnace rule), `src/browser/sim/data/map-rows-furnace.ts`, `held-things.ts`: to state the facts the Goal names.
- `balance/craftwork.mjs`, `balance/character.mjs`, D-1001 in `foundations/decisions.md`: what the sword's rule is, for the two sentences of the balance skill.
- `tests/sim/reference-programs.mjs` and `dist/` (import only): the counts.
- `.the-way/task-cycle/change/slice.md`: named by the method.

## Working copies

`.runs/executor-35/` held two edit scripts (`edit.py`, `flow.py`); removed with the directory. One `git checkout --` restored my own half-applied edit of the scene art skill before the script ran again.

## Unread material

None of the named material: `guidelines/coding.md`, D-622 (current range), `scene.ts`, D-540 whole.

## Searches not found or unclear

- `.claude/skills/loop2-balance/SKILL.md` holds no list of files of map rows that names `map-rows-furnace.ts`, which the Goal says it does (see above).

## Choices

- Balance skill, the two places "near lines 304-316 and 336-340": added the exception to each sentence in place. Rejected: rewriting the bullet **The craftsman's things**, which since slice 34 already states the rule. Cost if wrong: two short clauses to remove.
- The furnace's keep-clear stands as one more bullet of the list the layout test holds, with "a far strip may lie behind it", as `furnaceFaults` does. Cost if wrong: one bullet.
