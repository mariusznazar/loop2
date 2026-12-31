# Report: merge-1

**Status:** done

**Commit:** `c10b2688b` — merge of `a146ca244` into `task/walka-z-zapowiedzia` (parents `b0381199c`, `a146ca244`). Not pushed. No rebase.

## Conflicts and their resolution

`foundations/decisions.md`, three hunks. In each the branch text was kept and the additions of PR 311 were put into it; no pair of statements could not stand together.

- D-379, Rationale and Rejected: added the sentence on the numbers of „Mocne plecy” and the rejected ways „for „Mocne plecy”: …”. The sentence on „Zwinny odskok”, which the branch removed, stays removed. A double space left in the branch's Rationale next to the insertion point is gone.
- D-495, Rationale and Rejected: added the sentence on the further thresholds of „Zbieranie małych przedmiotów” and the rejected way of 1 point for every rank.
- D-496: added „Mocne plecy” 5 to the tier list and „for the tier of „Mocne plecy”, what was weighed is unknown”.

`tests/view/knowledge-lines.test.mjs`, one hunk: „Zbieranie małych przedmiotów” „5 gałęzi”, „Kopanie” „2 gałęzie”.

A paragraph-by-paragraph comparison of D-64, D-200, D-379, D-492, D-495 and D-496 (merge base, branch result, main) showed every change of main in the result.

## Decision numbers

`main` bears none of D-1240 to D-1264 (the branch has D-1240 to D-1245 and D-1260 to D-1264). No duplicate headings.

## Checks

- `node scripts/build.mjs` in the merged state: exit 0.
- The 23 test files that `main` changed (they include the conflicted one and the three changed by both sides), `node --test --test-concurrency=2`: 608 pass, 30 fail, exit 1.
- The 8 files with failures at `b0381199c`: 149 pass, 30 fail, with the same 30 names. One message differs, in `tests/view/knowledge-trees.test.mjs` (tab „Umiejętności”): the number for „Zbieranie małych przedmiotów” is now 5 on both the expected and the received side, and the failure that stays is „Kopanie” 2 against 3.
- The same 8 files at `a146ca244`: 179 pass, 0 fail.
- **Failures added by the merge: none.** No case that `main` added fails; `tests/sim/strong-back.test.mjs` passes.
- The 30 failures, by the owner the plan names: `fox` 4 (Slice 9), `deeper-branches` 1 (Slice 10), `spells-data` 7 and `tiers` 1 (Slice 12), `data` 10 and `skills` 3 (Slice 13), `end-window` 2 (Slice 29), `knowledge-trees` 2 (Slice 31).
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 148 errors, the same set as at `b0381199c` (compared with line numbers removed). No new finding. At `a146ca244`: 0 errors.
- Not run: the other test files, `tests/quality`, the full gate, `check_instructions.py`.

## Working copies

In `.runs/merge-1/`: worktrees `before` (`b0381199c`) and `main` (`a146ca244`), each with a junction `node_modules` to the task worktree's `node_modules`; junctions removed first, then the worktrees with `git worktree remove --force` and `git worktree prune`. The task worktree's `node_modules` is intact. The scripts and logs there were removed with the directory `.runs/merge-1/`.

## Choices

- Ran all 23 test files that `main` changed, more than the conflicted and both-sides files, so that a case `main` added that the new fight breaks would show. Cost if wrong: time only.
- Took the dependencies for the two base worktrees through junctions instead of `npm ci`.

## Reach beyond the dispatch

`.runs/heavy/heavy.py` (its head, for how it is called) and `package.json`, `scripts/build.mjs` (for how to build).

## Other places that state what changed

none — the merge alters nothing beyond what the two sides already state.

**Unread material:** the task document (the handoff asks only for the plan's passages on PR 311; the task was not needed to resolve the conflicts).

**Searches not found or unclear:** none
