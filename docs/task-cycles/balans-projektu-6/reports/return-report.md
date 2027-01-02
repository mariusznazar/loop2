# Report — return step, balans-projektu-6

**Status:** done

**Commit:** `782e0336c` docs: :pencil2: bring the comments, the skill and D-980 up to the change (on 7be0d092c). Not pushed.

## Files changed

| File | Added / removed | What |
|---|---|---|
| `foundations/decisions.md` | 1 / 1 | D-980 *Verification*: `none` replaced by the part no test holds |
| `src/browser/sim/data/maps.ts` | 4 / 3 | two comments |
| `.claude/skills/loop2-balance/SKILL.md` and `.agents` copy | 2 / 2 each | „Saved results”: the full measurement may be the files of its groups |

## Entries compared with the code

- D-980, D-1030, D-449, D-448 (written by the change): binding sentences agree with the code and the data. D-980 *Verification* corrected (below).
- D-438, D-488, D-982, D-429, D-1023, D-64, D-1003 (named by the task): still true; none changed. D-982's cook case is now read from the data mark `ownMapsFeedNoOther`, with the same answer.
- Found by search: D-1350 (the program of Zbocze — chata), broken on the base too, named in the handoff and not corrected. D-997 (the test name of the forge changed): still true. Neither holds a `tests:` clause.
- Part map: `balance/stock-candidates.mjs` is claimed (foundation check, 0 errors); no new dependency between parts.
- Glossary: no word with a new meaning. Environment facts: the only outside source the change leans on, GitHub's job time limit, is held (`github-actions-job-time-limit`, named by D-1030).

## D-980 Verification

`balance/cli.mjs` hands the narrowing over by `quick: options.maps && {...}`. The test with the `decision:` lines calls `measureProgression` directly, and the narrowed and whole results are the same by design, so no test of the command can see the wiring through its output (executor of slice 2 saw it with a temporary log). The field now says: "No invariant and no test checks that the command of a full measurement that names maps narrows the count to them." No pair: the boundary is clear. It alters no meaning, so no mark.

## Choices of the cycle

- (a) The four crossed thresholds of point 8, no number changed: **no entry**. They are the outcome of this task's one check, on thresholds the task gives for it, and set no rule that binds later work (plan test of the decisions template, WAY-36). No current entry is contradicted: D-448 compares reference programs, and the trial programs with „pemikan” are not among them; no reference program buys the ranks of „Mocne plecy” for that comparison (this rests on the report of slice 4: the ladder is measured without them); D-1003 already answers practice at the camp. The facts go to the request.
- (b) Choices on probes: bind nothing.

The settlements of the task stand where the change wrote them: rows 1 to 3 and 5 in D-980, D-1030, D-449, D-448; row 4 in the skill, „What the end of a project may correct”. The return step wrote no new settlement.

## Parts and their checks

| Decision, part | Check |
|---|---|
| D-980, named maps alone are counted whole | `tests/balance/quick-progression.test.mjs`, the test of the narrowed full measurement (`decision:` line); that the command passes the narrowing: unchecked, named now |
| D-980, every other map, an opener of a named one included, is counted as in the quick one | the same test |
| D-980, a map counted either way takes and saves no saved result | the same test, and `tests/balance/saved-progression.test.mjs` (`--full` with `--saved` refused; no file left) |
| D-1030, the division into groups, one machine a group, each giving its file | unchecked, named |
| D-449, the correction of attack frequency, smallest change, not strength, not on excepted maps | unchecked, named (the whole decision) |
| D-448, the two excepted maps stay easier | unchecked, named ("which maps are excepted"); pair present |
| D-448, the human may still make Las — wataha harder | a permission, nothing to check beyond the part above |

No part lost an invariant, and none of the task's tests was taken away.

## Other places that state what changed

Searched the tracked files without `.the-way` for: names of the four maps and of the two wolf packs near attack, wolf, harder, easier; "more often", "oftener", "as often", "harder than", "easier than"; "full measurement", "pełny pomiar", "--full", "one machine"; the decisions' lines naming D-448, attacks and the four maps.

Changed:
- `src/browser/sim/data/maps.ts`, comment of Martwa strefa: "more often here than on any other map" became "than on Las — jar". It was false before (Las — naganka), and the change made it false for Las — wyręb (mean gap about 73 min against 74) and Las — wilczy trop too. The review listed it as older than the change; corrected because the change altered what it states.
- `src/browser/sim/data/maps.ts`, comment of the rungs of Las — wataha ("grow harder"): now names Las — wataha II as easier than Las — wataha, the exception of D-448.
- both copies of the skill, „Saved results”: "its file is copied" became "its file, or the files of its groups, are copied".

Named, not changed:
- `foundations/decisions.md`, D-449 *Rejected* turns down "the map left as it is, with an exception written into D-448" as the general way, while D-448 now does so for two maps. The binding sentence of D-449 excepts them; *Rejected* stays.
- `tests/sim/reference-programs.mjs`, comment of `forestClearcut2Bandages`: "about equally hard" still holds (67.2 % against 67.8 %); that the order "passes through the choice of this list" was not measured again.
- `.github/workflows/measure-progression.yml` header, `tests/agent_workflow/test_measure_workflow.py` (one machine a run), `guidelines/coding-simulation-module.md:20`: still true.
- `.claude/skills/loop2-balance/SKILL.md`, paragraph on the cook, 29 % against 68 %: older than the change, already named by slice 5.

No repeat of code came with this step.

## Checks

| Command | Exit |
|---|---|
| `npx prettier --check src/browser/sim/data/maps.ts`, `npx eslint` on it | 0 |
| `esbuild --minify` of `maps.ts`, HEAD against the worktree, sha256 | identical: comments only |
| `npm test -- tests/sim/data.test.mjs` | 0 (94 pass) |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 (3) |
| `npm test -- tests/agent_workflow/test_tracked_file_private_paths.py` | 0 (1) |
| `cmp` of the two copies of the skill | same |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |

Not run: the whole test set (the cycle's run), `tests/quality`, any measurement. A comment changed in `src/`, so the fingerprint of saved results may differ; no measurement is repeated. No walk: nothing a user sees changes. No command ran long; no long measurement is left.

## Working copies

No copy made; `.runs/return/` not created. One test log stood at `.runs/return-test.log`, outside that directory, and was removed.

## Reach beyond the dispatch

- D-1350 and D-997 whole: their tests changed in the range.
- `git.md` of the user's rules, before the commit (the user's rule and hook).

## Unread material

The handoff's files and reports were read whole. `maps.ts`, `decisions.md` and the skill were read by the ranges and diffs that hold what I changed or compared, not whole. The *Rationale* and *Rejected* of the entries the task names and does not change were left out. `SKILL.md` of the decisions element was not opened: the one edit is a *Verification* line, written by `elements/decisions/template.md`.

## Searches not found or unclear

none

## Findings outside the task's scope

- On Zbocze — chata the soup alone is nearly enough, against D-1350 (from the review; not corrected).
