# Executor 8 report — Slice 8, the edits of a joined condition

## Status

done

## Files and commits

Base `0735066e5b3c97db4a740e17e81d6381d410e180`, branch `task/warunki-i-laczniki-regul`, not pushed.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/condition-edits.ts` | 301 | 31 |
| `tests/view/condition-edits.test.mjs` (new) | 489 | 0 |
| `tests/sim/craft-and-tend.test.mjs` | 2 | 1 |

- `8be98b54` feat: add the edits that build and change a condition of several
- `52d747b7` test: quote the sentence of D-491 on a condition nested too deep at the editor's bound test

`src/browser/view/condition-tree-edits.ts` was not created: the Goal sends the new edits there only where `condition-edits.ts` would otherwise cross a threshold of D-425, and with them it stays far under 800 lines. The *Read* of Slices 9 and 10 names that file; all the edits are in `condition-edits.ts`.

## What Slices 9 and 10 call

All are exported by `src/browser/view/condition-edits.js`. `program-editor.ts` re-exports only the five edits of before (it is outside this slice's *Change*). `ConditionPath = readonly number[]` is the index of the part in each list from the top down; `[]` is the condition itself. `index` is null for the group's own condition. Every edit returns `Program | null`.

- Edits of one row, `path` last and optional (default `[]`): `withConditionKind(program, groupId, index, kind, resources, items, path)`, `withConditionResource|Place|Item|Value(program, groupId, index, value, path)`.
- `withConditionRow(program, groupId, index, listPath)` — „+ warunek”.
- `withConditionBracket(program, groupId, index, listPath)` — „+ nawias”.
- `withConditionWrapped(program, groupId, index, path)` — „W nawias” on a row or a list.
- `withConditionRowMoved(program, groupId, index, path, -1 | 1)` — arrows.
- `withoutConditionRow(program, groupId, index, path)` — „Usuń”.
- `withoutConditionBracket(program, groupId, index, path)` — „Usuń nawias”.
- `withConditionConnective(program, groupId, index, listPath, "all" | "any")` — the switch.

Where the row goes after an edit (the window has to compute it):

- „+ warunek” under list `p` of `n` parts: new row `[...p, n]`; at a condition of one row `[1]`.
- „+ nawias”: new row `[...p, n, 0]`; at a condition of one row `[1, 0]`.
- „W nawias” on row `p`: `[...p, 0]`; at a condition of one row `[0, 0]`.
- „W nawias” on list `p`: a row `[...p, ...r]` becomes `[...p, 0, ...r]`.
- Arrow on `[...p, i]`: `[...p, i + step]`.
- A deletion that leaves one row alone at the top collapses the list: that row's path becomes `[]` (Slice 10's focus rule).

For Slice 10: the arrow also returns null between two equal neighbouring rows, where it is not at an end of its list (the Choice: an edit that leaves the stored condition as it was changes nothing). A button greyed from the null is greyed there too; to grey only at the ends, read the row's place instead.

## For the request's description (To do 2)

- A new row „Zawsze” in a list „którykolwiek” — from „+ warunek”, or inside the bracket of „+ nawias” added to such a list — makes the whole condition hold until the player picks another condition.
- A move of a row sets the streak, the beaten attacks and „Wykonano n×” of the rule to zero, though the rule acts as before.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/craft-and-tend.test.mjs` on the base, before any change | 1 | 35 pass, 1 fail: the test the Goal names (`conditions` holds `itemAtLeast`, expected `[]`) |
| `npm test -- tests/view/condition-edits.test.mjs`, tests written first, new edits as stubs returning null | 1 | 21 tests, 15 fail on assertions, 6 pass (the "changes nothing" cases) |
| same, first run with the code | 1 | 7 pass, 14 fail: a defect of my test helper, which compared the whole stored program as text although the check orders the keys of the program and of a rule differently from the fixture; the helper now compares the program by value and the conditions as text |
| same, final | 0 | 21 pass |
| `npm test -- tests/view/program-editor.test.mjs` | 0 | 66 pass |
| `npm test -- tests/view/item-at-least-editor.test.mjs` | 0 | 10 pass |
| `npm test -- tests/view/chronicle-entries.test.mjs` | 0 | 16 pass |
| `npm test -- tests/view/end-window-lines.test.mjs` | 0 | 12 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK |
| `npm test -- tests/sim/craft-and-tend.test.mjs` | 0 | 36 pass |
| `npm test -- tests/view/gear-editor.test.mjs` / `rule-editor` / `program-panel` / `gear-rule-panel` (callers of the changed edits) | 0 | 11 / 87 / 62 / 4 pass |
| `npx prettier --check` and `npx eslint` on the three files | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py`, after `git add` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | no error |

Not run: the whole `npm test` (the handoff forbids it) and the `progression` measurement (forbidden; this slice does not touch what asks for it). No check ran over 15 minutes. No invariant test was added or changed.

## Own-work check

Requirement most likely missed: every edit gives only the form the program check stores back unchanged, changes the stored condition or returns null, never leaves it empty and never passes 100 lists — across shapes the written cases do not hold.

Check: a throwaway script, `node .runs/executor-8/fuzz.mjs`, ran every edit (kind, number, „+ warunek”, „+ nawias”, „W nawias”, both arrows, both deletions, both halves of the switch) at addresses of conditions built by 3000 random walks of 25 steps, and then at every address of a condition 100 lists deep. For each non-null result it asserted: the input unwritten, the condition different from before as text, `checkJoinedCondition` giving it back identical as text, at least one row, and at the bound a depth of 100 at most.

Showed: exit 0; 125479 results, 703921 nulls, depth 100 reached; no assertion failed. No defect found, so the script is not kept.

## Walk

The slice alters no behaviour a user sees: no control calls the new edits, and `rule-panel.tsx` calls the five edits of before with no path, which on a condition of one row do what they did and on a list change nothing, as before. Left to later slices, as the Goal says: the walk of To do 2 to Slices 9 and 10, that of To do 3 in the chronicle and the end window to Slice 9.

## Reach beyond the dispatch

- `plan.md`, the sections of Slices 9 and 10 and the table *Choices*: to shape the edits for what will call them.
- `src/browser/view/program-editor.ts`, its imports, re-exports and `ruleArrows`: how the edits are exposed and how a greyed arrow is derived.
- `src/browser/view/rule-panel.tsx` lines 200-280: the callers of the changed signatures.
- `src/browser/sim/programs.ts` lines 180-460 and `setProgram` in `game.ts`: the stored form, the bound and what the tests hand results to.
- D-121 in `foundations/decisions.md`: the sentence the fixed moss test quotes.
- A search of `foundations/invariants.md` for `program-rule-pick` and `program-closed-lists`; `tests/sim/program-fixture.mjs`, `understanding-fixture.mjs`, parts of `condition-tree`, `item-at-least-editor` and `end-window-lines` tests: fixtures and style of tests.
- `foundations/part_map.md` (part `browser-view`), `tests/quality/eslint-size-rules.mjs`, `tsconfig.browser.json`, the passage on `decision:` lines of `.the-way/elements/decisions/template.md`: thresholds, language level and the form of the quotation.
- `.the-way/task-cycle/change/slice.md` and `walkthrough.md`, which the method names.

## Working copies

`.runs/executor-8/` of the worktree: the fuzz script and logs of test runs. Removed. No worktree or clone was made.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The five edits of before take the address as a trailing optional `path` | an address object, or `path` right after `index` — `rule-panel.tsx` and the existing tests, outside *Change*, would break | the place of `path` differs between the old and the new functions |
| „W nawias” on the only row of a condition of one row gives `all[any[row]]`, read „(row)”: the row counts as standing in a list „wszystkie”, as the Goal says for „+ nawias” | returning null there — the task lets the player bracket the whole condition that stands | one branch to drop and one case of a test |
| „Usuń” returns null for the last row of the condition also where it stands in brackets, and „Usuń nawias” where nothing would be left | leaving „Zawsze”, or the row without its brackets — the Choice rejects the first, and the second is no deletion | see the first problem below |
| No separate function that says which arrows are on | a `ruleArrows`-like helper — nothing asks for it yet | Slice 10 reads the row's place where it wants arrows off at the ends only |

## Problems as observed

- A condition reading „(X)” — one row in a bracket, as „W nawias” on a lone row makes it — cannot lose its bracket in one act: „Usuń” and „Usuń nawias” would leave nothing, the switch does not stand and „W nawias” does not unwrap. The way back is „+ warunek” under the outer list, „Usuń nawias”, then the pick of X again. This follows from the Choice „the edits of a joined condition” as written; the task (*Questions carried to cycle*) speaks of adding and taking off such a bracket as a change of the rule. Observed with `node` on the built module: on `all(any(Zawsze))` both deletions, „W nawias” of the whole condition and the switch give null. I added no edit the Goal does not name.
- The passages D-288 and D-306 whole, `styleguide-browser-view.md:1463-1643`, `chronicle-entries.ts` and `end-window-lines.ts` I read after the first commit, not before the code; nothing in them changed it.

## Other places that state what changed

Searched, over the tracked files without `.the-way`: `no edit here`, `edit of a list`, `conditionAt`, `list of conditions, which`; over `src`, `guidelines`, `AGENTS.md`, `README.md`, `.claude`: `changes nothing`, `joined condition`, `condition of several`, `list of conditions`; over `foundations`: `until a test holds them`.

- Changed (in *Change*): the doc comment of `src/browser/view/condition-edits.ts` that said no edit there changes a list of conditions, and its file header.
- Named only, outside *Change*: `foundations/decisions.md`, *Verification* of D-491 (about line 9048, "until a test holds them, for the lists with one connective, the brackets and the depth") — `tests/view/condition-edits.test.mjs`, beside the tests of Slices 4 and 5, now holds sentences of D-491 on these.
- Named only, outside *Change*: `foundations/decisions.md`, *Verification* of D-288 (about line 10283) — the new chronicle test holds "The chronicle gives the same sentence in one string.", while the clause `tests:` does not name it and the pair of examples still speaks of the chronicle.

## Unread material

- `tests/sim/craft-and-tend.test.mjs`, a file of my *Change*: read lines 1-80 and 780-939; lines 81-779 were cut from the output and not read. The edit is two lines inside the one test the Goal names, and the whole file passes.
- Of what the dispatch names otherwise: none.

## Searches not found or unclear

- The Goal and the Choice do not say whether „W nawias” acts on the only row of a condition of one row, nor with which connectives; decided as under *Choices*.
- The Goal and the Choice do not say what „Usuń” and „Usuń nawias” do for the last row of the whole condition standing inside brackets; decided as under *Choices*.
