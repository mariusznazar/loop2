# Executor report, slice 13 — the words of a tile of a branch

**Status:** done

**Commit:** `8c7ddb2a` feat: :sparkles: give a tile of a branch its words as one pure function (on `task/specjalizacja-w-drzewach`, on top of `68b210ac`)

**Worktree:** `the task's worktree`, clean after the commit.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/character-skills.ts` | 49 | 1 |
| `tests/view/character-skills.test.mjs` | 90 | 0 |
| `tests/view/spell-trees.test.mjs` | 36 | 0 |

No new test file, so `stryker.config.json` and `test_mutation_test_selection.py` are not touched.

## What the slice does

- `BranchCard` (type) and `branchCard(character, id)` in `src/browser/view/character-skills.ts`, a pure function. It returns, each as its own field: `name`, `rank` (bought), `maxRank` (all ranks, from the data's `costs` length), `dots` (`●` per bought rank, `○` per unbought, e.g. `●●○`), `description`, `value` (`teraz {v} → po kupnie {v}` at a numerical branch, `teraz {v}` once fully bought, `null` at a branch with no number), `price` (the next rank's cost, or `null` when full), `tier` (`od poziomu {n}` from the data's `tier`), and `tierReached` (from `tierReached` in `sim/skills.ts`, D-494).
- `branchText` is unchanged and still used by `character-trees.tsx`; slice 14 removes it.
- Screen unchanged, so no walk.

## Choices

- `price` is a number or `null`, not the string `cena N`; the screen formats the words. Rejected: a string with the word built in. Cost if wrong: small, one line in the view.
- `value` is one string holding the whole phrase, reusing `rankValue`, so it matches `branchText` exactly. Rejected: separate before and after fields. Cost if wrong: the view would join them itself.
- `dots` is a string beside the numbers `rank` and `maxRank`, so both the count and the glyphs are checked. Rejected: dots alone. Cost if wrong: none now.
- Tests quote D-199 by sentences that begin in the entry's binding paragraphs, as `foundation_check.py` requires. Two quotations first written mid-sentence failed the check and were re-quoted from the sentence start.

## Checks (command, exit code)

1. `npm test -- tests/view/character-skills.test.mjs`: **exit 1 before the implementation** (red run, stub returning `{}`). Two new tests failed on assertions: `a tile gives its name, the ranks bought and not bought as dots, ...` and `a tier is reached at the level of its tier and not one below it`. The other 12 passed. Log: `.runs/executor-13/red-character-skills.txt`.
2. `npm test -- tests/view/character-skills.test.mjs`: **exit 0** after the implementation (14 pass, 0 fail). Log: `.runs/executor-13/green2-character-skills.txt`.
3. `npm test -- tests/view/spell-trees.test.mjs`: **exit 0** (7 pass, 0 fail). The new spell-tree test was written before the implementation but was not run separately against the stub; the red run in check 1 covers the same function. Log: `.runs/executor-13/green2-spell-trees.txt`.
4. `npm test -- tests/invariants/test_content_identifiers.py`: **exit 0** (5 tests OK).
5. `npm test -- tests/quality/test_quality_invariants.py`: **exit 0** (8 tests OK). Run before the quotation fix, which changed comments only.
6. `npx prettier --check` on the three changed files: **exit 0**.
7. `python -B .the-way/elements/common/foundation_check.py`: **exit 1**, one error, not in my files: `tests/view/knowledge-screen.test.mjs:410: the quotation stands in no binding sentence of D-416`. That file is unchanged since the base, so the error is on the base too, and it is the later slice's, as the orchestrator noted. My own four quotation errors (first run, exit 1, 5 errors) are fixed; the second run shows only the one above. Logs: `.runs/executor-13/foundation-check.txt`, `.runs/executor-13/foundation-check-2.txt`.
8. `npm test -- tests/quality/test_mutation_test_selection.py`: **not run**, because no test file was added.
9. Full gate `npm test` with no file: **not run**, held back by the orchestrator.

## Own-work check

- **Requirement:** the tile's words come from the data and the character alone; a full branch shows its value alone with no price; a branch with no number has no value; a tier heading reads the tier of the data and is reached only at its level (D-199, D-494, D-496).
- **Check:** the four `branchCard` cases in `character-skills.test.mjs` and the two in `spell-trees.test.mjs`, with values written out from the data: `longStep` at 2 and 3, `scout` at practice 100 and 199/200 (tier 5 boundary), `heavierKick` unbought, `strongerStrike` at 3 of 4, `secondSkin` at practice 0 (tier 4, not reached), `longerWrap` at 2 of 2.
- **Result:** all pass after the implementation, and the first red run showed the expected failures.

## Other places that state what changed

Search: `branchCard`, `BranchCard` and the D-199 tile wording were looked for by the change itself. The change adds a function and states no count, name, list or path that another file repeats. Searched also for `branchText` as the screen's words: `guidelines/styleguide-browser-view.md:288` names `branchText` as a pure function the screen imports, which stays true until slice 14. Not changed, named only.

## Unread material

- `foundations/decisions.md` D-496 (`### D-496`, line 8192) was not read whole. The slice used only its tier number from the data (`BranchDef.tier`) and the sentence of D-494 that names it.
- `task.md` was not opened; the passage at line 100 came from the handoff word for word.
- The rest of the handoff's *Read* list was read whole or in the stated ranges: the two decision entries, invariants 236-246, part map 1-35, `coding.md`, `coding-browser-module.md`, `testing.md` (whole, in three pages), `src/browser/AGENTS.md`, styleguide 1284-1465.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/SKILL.md` and `slice.md`: the method, read whole, as the dispatch named it.
- `src/browser/sim/skills.ts` (the `tierReached` and `branchRank` definitions) and `src/browser/sim/data/skills.ts` (`BranchDef` type, and the tier and skill of each branch listed by a script): to write the expected values.
- `.the-way/elements/common/foundation_check.py` lines 70-110: the quotation rule, to fix the quotations.
- `tests/view/spell-trees.test.mjs`: read around lines 120-230 and its tail, to copy the expected words of the spell branches.
- Two rule files the environment's hook printed on first use (scripts, git). Their rules were followed: the commit goes by path with `-m` and English text.

## Searches not found or unclear

- none

## Working copies

- No clone, worktree or checkout was made. `.runs/executor-13/` holds only the logs of the check runs listed above, kept there as the handoff's directory for working copies; nothing to remove.
