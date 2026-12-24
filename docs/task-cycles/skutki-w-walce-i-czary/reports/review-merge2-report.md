PASS f693afa94b518f647c55f75df74444b88b99b0b8

Reviewed: 1640b1ad, f028625b and f693afa9, as one reconciliation. No blocking finding.

## Does it hold together

Yes. Nothing of either side is lost or merged wrongly in what I compared.

- **`foundations/decisions.md`, first merge.** I compared the entries word by word: what this task changes against the common base (a433af13) with what the merged text changes against de19ef78. Seven entries were changed by both sides: D-121, D-199, D-290, D-416, D-479, D-495, D-562. In all seven this task's changes are carried exactly, on top of the other task's text. No entry is missing and none was taken whole from one side while the other side had changed it. The resolver's report does not name D-562 among them; it merged correctly.
- **`src/browser/sim/data/skills.ts` and `branch-effects.ts`.** The other side changed the type `BranchEffect` where this task had moved it out. The change (`flintSpare` and `cleanFlint` as members of their own, each with its comment) stands in `branch-effects.ts`, and no second copy of the type is left in `skills.ts`.
- **Every other file, first merge.** Outside decisions.md, every line changed between 93374e0a and 1640b1ad is also in the other side's diff, and nothing of this task's change is dropped. One comment both had reworded (`tests/sim/carried-versions.test.mjs`, "the save of every document here") took the reworded text.
- **Second merge.** `git show --remerge-diff` is empty: it is git's own result with no hand edit, and the lines it adds equal those of de19ef78..87d622fb. No decision was changed by both sides.
- **Counts.** The data hold 20 trees, 63 branches and 32 actions. The entries' "twenty" and "sixty-three" agree. The "83 rows" is their sum. No stale "eighteen" is left for the trees.
- **Quotations.** The foundation check, which compares each `decision:` quotation in the tests with the log, gives 0 errors.
- **`stryker.config.json`.** The five paths exist and stand once each. The list holds 161 paths with no duplicate. The only simulation test left out is `rules.test.mjs`, which the selection test accepts.

## Foundation entries the merges brought in that bear on this task's parts

Compared with 93374e0a. "New" means new to the branch.

| Entry | What it brings | Bearing on this task |
|---|---|---|
| D-710 (new) | A movement is described in data, apart from the drawing | Parts `simulation` and `browser-view`. „Żar” and „Szron” have no row in `PLAYS`, so they look as they did. A movement for them would be a row of data. `DOING_KINDS` is built from `ACTIONS`, so both already stand in it. |
| D-711 (new) | How the scene puts a described movement together | Same. This task changes no source file of the scene. |
| D-18 (changed) | A new movement is added by data alone, with no exception for one action in the scene's code | D-582 and D-581 derive from D-18. This task adds no such exception. |
| D-317 (changed) | The description names the image a movement stands on under reduced motion | No effect of this task's in the scene. |
| D-550 (changed) | Only the standing figure is shared by the scene, Siedziba and Postać | None on this task's files. |
| D-121, D-199, D-290, D-416, D-479, D-495, D-562 (changed by both) | The other task's *Verification* now names tests in place of pairs | Read merged; they agree with the data and with this task's text. |
| D-380 (Verification changed) | The place of the refusals of „Naostrz”, „Załataj” and „Skrzesaj” | Its rule is unchanged, and no conflict with the refusal of a second „Żar” or „Szron” (D-582). |
| D-72, D-96, D-289, D-306, D-310, D-318, D-340, D-363, D-443, D-451, D-455, D-467, D-469, D-472, D-477, D-539, D-560, D-561, D-563 (Verification or pairs changed) | Craftsman's making, flint, mending, notice | No overlap with this task's change. |
| Invariants `application-build-drawings`, `sprite-file-content` (widened) | Pictures under `src/browser/drawings/` | This task adds none. Both invariant tests pass. |

No environment fact changed. `AGENTS.md` keeps both sides: D-562 and D-581 in the list of changes that need a full measurement, and the sentence on movements.

## Findings

### Critical, Important

None.

### Minor

None within the merges.

### Beyond the reviewed range (not blocking)

1. **`foundations/decisions.md`, D-199 *Verification*, "each of the five spell trees standing as a row at level 1".** Also "the five spell trees" in the rationale of D-495 and in the rationale at line 8662. The data now hold eight trees named „Rzucanie czaru …”. The named test covers exactly the five from „Otulina” to „Odnowa”, and its title says so (`tests/view/spell-trees.test.mjs:32`). So the sentences are true of the five they mean, but "the five" reads as all of them, and in the two rationales a reader could take „Żar” and „Szron” to have the old loop game's numbers. Adding "from „Otulina” to „Odnowa”" would settle it. It was the same on 93374e0a, so the merge did not cause it. Grade: Minor.

## Declined to judge

- The other task's own commits and those of `main`: the handoff leaves them out.
- Whether the reference programs still pass the balance conditions: both sides changed `tests/sim/reference-programs.mjs`, and the full `progression` measurement that AGENTS.md requires is the cycle's own run.

## Checks

| Command | Result |
|---|---|
| `npm run build`, `npm run typecheck` | no error |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `node --test --test-concurrency=2` on the scene, drawings, icon, combat-line, spell, character, knowledge, archetype-pick, notice, flint-price and sprite tests | 836 pass, 0 fail |
| `node --test --test-concurrency=2` on data, carried-\*, flint, mending, effect-\*, combat\*, spells-\*, discovery, tiers, skills, saved-game-pieces, tree-entry | 498 pass, 0 fail |
| `npm test -- tests/quality/<file>` for test_mutation_test_selection, test_node_test_selection, test_source_tool_scope, test_function_and_file_size, test_invariant_support | OK, each |
| `npm test -- tests/invariants/<file>` for test_application_build_drawings (304 s), test_sprite_file_content (79 s) | OK, each |
| `npx prettier --check` on `stryker.config.json`, `src/browser/sim/data`, `tests/sim/flint.test.mjs` | clean |
| `diff -rq` of `.agents` and `.claude` copies of loop2-balance and loop2-scene-art | same |

The build, typecheck, foundation and instruction checks were piped through `tail`, so I read their output and not their exit codes.

The simulation tests ran at the same time as the two invariant tests, so for a few minutes more than the 2 processes the handoff allows were running beside the measurement. If that measurement shows a memory failure or an odd time, this may be why.

**Not run:** the full gate, `progression` and any browser (handoff); the remaining simulation, view, balance, invariant and quality tests on f693afa9. The resolver reports 6427 node tests passing on 1640b1ad; I did not repeat that.

## Reaches beyond the dispatch

The handoff names no foundation entries, so I chose them: D-710, D-711 and the changed text of D-18, D-317 and D-550, D-582, D-560, D-479, D-416, to judge what the merges brought in. Also `src/browser/sim/data/movements.ts`, for whether the new spells need a row there.

## Working copies

`.runs/review-merge2/` (one comparison script and its output) is removed. `dist/` in the worktree is rebuilt output that git ignores.

## Unread material

- `guidelines/coding.md`, `guidelines/testing.md` and the other guideline files were not read whole, only their changed lines. The handoff named none, and the merges hold no new code of their own.
- The entries changed by one side only were read as their changed words, not whole. D-121, D-199, D-290, D-495 and D-562 were read as their conflict blocks and changed words.
- The code `main` brought in (`src/browser/view/scene-*.ts`, `src/browser/drawings/`) was read in part.

## Searches not found or unclear

None.
