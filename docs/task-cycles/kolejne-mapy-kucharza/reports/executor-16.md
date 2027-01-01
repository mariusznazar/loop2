# Report: executor of slice 16

**Status:** done with concerns

Concern: the plan says `wastelandWreckPemmican` goes "with „pemikan” and the carrier". The program of Slice 15 takes no carrier (`tests/sim/reference-programs.mjs`, `wastelandWreckPemmican`, and `executor-15.md`, "Choices"). The skill describes the program as the code has it: a lantern, two „pemikan”, twelve sticks, the enchanted leather tunic, and no carrier is named.

## Files and commit

Commit `4b60021c4` on the branch of `.runs/wt-16` (not pushed; I amended my own first commit `e77a5dd6e` once to wrap two long lines).

| file | added | removed |
| --- | --- | --- |
| `.claude/skills/loop2-balance/SKILL.md` | 28 | 12 |
| `.agents/skills/loop2-balance/SKILL.md` | 28 | 12 |
| `.claude/skills/loop2-scene-art/SKILL.md` | 8 | 5 |
| `.agents/skills/loop2-scene-art/SKILL.md` | 8 | 5 |

- Balance skill: both maps in the list of maps; the cook measures four maps alone; the two new programs; a bullet "Meat" (D-1352) after "Dishes". No measured result of the new maps is named.
- Scene art skill: each group of those fed has its own background pictures in `SCENE_FED`, a layout keeps clear the place of its own group, `slope13` and `night` with `lightSnow` are taken, `wasteland5` is the last layout of the wasteland and belongs to „Pustkowie — rozbity wóz”.

## Checks

| command | exit |
| --- | --- |
| `npm ci` through `heavy.py` | 0 |
| `npm run build` through `heavy.py` (for the count of maps) | 0 |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` (after the last edit) | 0 |
| `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` (its files unchanged since) | 0 |
| `git diff --no-index .claude/skills/loop2-balance .agents/skills/loop2-balance` | 0, nothing printed |
| `git diff --no-index .claude/skills/loop2-scene-art .agents/skills/loop2-scene-art` | 0, nothing printed |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (added by me) | 0 |

Before the tests and the build I waited in a loop for 5 GB of free memory and disk. The prose itself has no test. No check ran longer than 15 minutes. No measurement ordered or needed.

**Own-work check:** requirement "with the counts of maps and programs right". Counted the keys of `REFERENCE_PROGRAM_MAPS`: 78 programs, six of the cook, eight that name `enchanted`. Counted `MAPS` of the built game: 53 maps, `slopeHut` right after `forestCrossroads` and `wastelandWreck` right after it. The skill said 76, four, seven and 51; all are corrected.

**Walk:** the change alters no behaviour a user sees: it changes instruction files for agents only.

## Choices

- The counts of programs (76 to 78), of enchanted programs in `sweep` (seven to eight, `wastelandWreckPemmican` added to the list) and of maps (51 to 53, also in the example line of the check of the rules) go beyond the words of the slice; they state what Slices 5, 7 and 15 changed. The times and the record of the past full measurement (39 maps, 59 programs; 29 maps) stay.
- The meat bullet follows D-1352 and speaks of a "candidate". The code also adds the carcasses to the runs of a supplier of a fed attempt (`balance/stock.mjs`, `triedFor`); the bullet does not say so. Cost if wrong: a reader does not learn that a supplier brings carcasses too.
- `wasteland5` is named with its map only, without its time and weather, since the skill lists no pairs for the wasteland.

## Other places that state what changed

Searched the tracked files without `.the-way` and `foundations` for „51 maps”, „76 programs”, „four programs”, „two maps alone”, „seven programs”, „log lies there”, „`slope1` to `slope12`”, „maps of the cook”, `SCENE_FED` in Markdown. Nothing outside the four files states the old thing; `foundations/decisions.md` was left out of the search as not mine to change in this slice. No code was taken over.

## Reaches beyond the dispatch

- Both skills whole (the files I change).
- `foundations/decisions.md`: D-477, D-1097, D-1352, by identifier, for the text of the meat rule and of the backgrounds.
- `src/browser/sim/data/scene.ts` around `SCENE_FED`, `tests/view/layout-rules.mjs` (`fedPlace`), the `layout`, `time`, `weather` lines of the map rows, `maps.ts` row order, `balance/stock.mjs` (carcasses), `landscape-wasteland.ts` (first layouts), the two tests of `tests/agent_workflow/`: to hold what the skills say against the code.

## Working copies

`.runs/wt-16/.runs/executor-16/` (a count script, an edit script, logs), removed. `node_modules` and `dist` of the worktree stay, as the product's tools made them.

**Unread material:** `tests/sim/reference-programs.mjs` outside the range named; `plan.md` and `task.md` only the lines the handoff names (the search for the rows of *Foundation entries* also printed a few long lines of `plan.md` from other slices). `foundations/part_map.md` only the range named.

**Searches not found or unclear:** none.

## Problems as observed

- A hook of the session (`rules-on-demand`) refused two Bash calls once each until I had the shown rule file; I repeated them.
