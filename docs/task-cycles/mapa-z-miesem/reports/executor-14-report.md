# Executor report — Slice 14: the skills name the new map, the two programs and the new words

**Status:** done

## Files changed and commit

Commit `7dca09160` on `task/mapa-z-miesem` (on top of the slice base `fd07acd53`).

- `.claude/skills/loop2-balance/SKILL.md`: 29 lines changed (added and removed together).
- `.agents/skills/loop2-balance/SKILL.md`: laid over the `.claude` copy, same 29 lines.
- `.claude/skills/loop2-scene-art/SKILL.md`: 4 lines changed.
- `.agents/skills/loop2-scene-art/SKILL.md`: laid over the `.claude` copy, same 4 lines.

Commit stat: 4 files, 40 insertions, 26 deletions.

What changed, per file:

- loop2-balance, the list of maps (near line 78): `forestUprooted` (Las — wykrot, which Las — wataha opens, the cook's map) added after `forestPack3`.
- loop2-balance, the cook's measured maps (near line 244): the cook measures two maps alone, Las — rozstaje and Las — wykrot, and beside the mage Las — głębiej and Las — wataha. Las — wykrot is `measuredBy: cook` in `src/browser/sim/data/map-rows-cook.ts`; Las — wataha has `forestPackCook` written for it.
- loop2-balance, the cook's programs (near line 306): "four programs". `forestDeepSoup` and `forestCrossroadsSoups` as before, now with the condition „Sytość podopiecznych” and "those it feeds (podopieczni)" in place of "the wanderers". New descriptions of `forestPackCook` (Las — wataha) and `forestUprootedMeat` (Las — wykrot), taken from their comments in `tests/sim/reference-programs.mjs` (about lines 2415-2425 and 2540-2552).
- loop2-balance, the overlay sentence (near line 892): "today three", with `forestPackCook` of the cook on Las — wataha added. Neither new program has `enchanted`, so the "seven programs that wear one" sentence is unchanged.
- loop2-balance, counts: "(76 programs" near line 167; "51 maps checked" in the example output near line 481; "the game now has 51 maps and 76 programs" near line 983. The dated measurement history (39 maps, 59 programs on 2026-12-29; the older set) is left as it was.
- loop2-scene-art, near line 302: „Idź — wędrowcy” replaced by „Idź — podopieczni”. „Idź — obóz” kept.
- loop2-scene-art, near line 614 (the SCENE_FED layout rule): added that the log lies there only on a map of the wanderers, since it belongs to the wanderers alone (`SCENE_FED.log.group` is `wanderers` in `src/browser/sim/data/scene.ts`).

## Counts verified

- Programs: `npm run --silent balance -- programs` lists 76 labelled programs (P1 to P76; P67 is forestUprootedMeat).
- Maps: 51 rows, counted by `grep` of the row keys in `src/browser/sim/data/maps.ts` (29) and the `map-rows-*.ts` files (2 + 3 + 5 + 9 + 3). This count is by grep, not by a run of the instrument.

## Numbers kept, not re-measured

The skill still gives the Las — rozstaje figures: best share 86 % on seeds 1-100; 29 % with the opener's character; 91 % of the cook's best program on Las — głębiej. I kept them as the last measurement gave them, and I did not measure anything. Slice 13 added `forestPackCook`, which is now the cook's program on Las — wataha. Las — wataha stands before Las — rozstaje in the data order (the opener of rozstaje's stock comes from the maps before it), so the cook's stock for rozstaje could have changed. I did not check this. The project-end measurement is where such numbers get corrected. No number for Las — wykrot or Las — wataha was added, since no measurement of them exists in the record (the executor-13 sweeps are not measurements, per the handoff).

## Checks

- `npm test -- tests/agent_workflow/test_loop2_balance_skill.py`: exit 0, 3 tests OK. Log: `.runs/executor-14/balance-test.log`.
- `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py`: exit 0, 7 tests OK. Log: `.runs/executor-14/scene-test.log`.
- `git diff --no-index .claude/skills/loop2-balance .agents/skills/loop2-balance`: prints nothing, exit 0.
- `git diff --no-index .claude/skills/loop2-scene-art .agents/skills/loop2-scene-art`: prints nothing, exit 0.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, "0 error, 0 warn, 148 info". Log: `.runs/executor-14/instructions.log`.
- Memory before the runs: 15.75 GB free. The two npm tests ran side by side; the instruction check ran beside them as a script, not a test.
- Not run: the full suite and `npm test` (the handoff and the cycle rules forbid it here); `foundation_check.py` (not in this slice's Checks).
- No test was written first. This slice changes prose only, and the two skill tests were run as they stand.

## Working copies

None made as copies of the repository. The directory `.runs/executor-14/` holds only the three logs above, which I keep as the record of these checks.

## Reaches beyond the dispatch

- `src/browser/sim/data/maps.ts`, `map-rows-cook.ts` and `tests/sim/reference-programs.mjs`: to check the map and program facts the skill states (opener, `measuredBy`, the program comments, the counts, the `enchanted` keys).
- `src/browser/sim/data/scene.ts` (`SCENE_FED`) and `src/browser/sim/data/actions.ts`: to check the name „Idź — podopieczni” and the log's group.
- `a note in the author's private notes`: read before the commit, as the user's rules require.

## Unread material

- Handoff *Read*: `tests/sim/reference-programs.mjs:2745-3140` (the tables of the programs). I read only the comments of `forestPackCook` and `forestUprootedMeat` and the NEEDS rows around line 3259-3270, not the whole range.
- `.runs/task-cycles/mapa-z-miesem/task.md` lines 41-42 and 53: read (items 5 and 10 and the acceptance lines around them, lines 30-56).
- `foundations/part_map.md:152-171`: not read; the change is to skill files only and is not in a part's code.
- The executor-13 report, section "Other places that state what changed": read whole for that section.

## Other places that state what changed

Searched: every tracked file of this worktree outside `.the-way` for "Sytość wędrowców", "Idź — wędrowcy", "two programs" and the map list. Also searched the skill files for "wędrowc", "74", "50 maps", "today two" and "one map alone" after the edits; the remaining "wanderers" hits are the rozstaje program's own description and the SCENE_FED rule, both correct.

- Changed: the four skill places named above, in both copies.
- Named only, outside my *Change*: none in the skills. The executor-13 report names `tests/sim/saved-game.test.mjs:114` and `tests/sim/saved-game-dish.test.mjs:53`, which say "the three dishes" in comments. Not changed here.
- Also in the searches: `tests/balance/craftwork.test.mjs` and other tests mention the wykrot map, but they state nothing the skill states, so none were touched.

## Searches not found or unclear

- The handoff asks to say "the log belongs to the wanderers alone" "where they speak of those fed". No passage of loop2-scene-art spoke of those fed before the edit; the one place I found is the SCENE_FED layout rule at line 612-614, which I used. If the orchestrator meant another place, it is not in the current text.
- The handoff says the skills carry old words "near line 61". Line 61-62 in loop2-balance says "Las — rozstaje, the map of the cook" and needs no change; I left it.

## Choices

- Cook's "alone" and "beside the mage" split: I put Las — wykrot with Las — rozstaje as alone, since `measuredBy: cook` holds. Rejected: listing wykrot beside the mage, since the mage does not measure it. Cost if wrong: a wording change only.
- The log rule: placed at the SCENE_FED layout rule, since that is where the skill speaks of those fed. Rejected: a new section. Cost if wrong: one sentence to move.
- The Las — rozstaje numbers kept (see above). Rejected: deleting them or dating them. Cost if they moved: the project-end measurement corrects them; until then the skill states a figure that may be out of date.

## Problems

- The skill's Las — rozstaje figures may be stale after Slice 13's `forestPackCook` (see "Numbers kept"). Not verified, by choice, since a measurement is not in this slice's *Checks*.
