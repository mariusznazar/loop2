PASS 18d73549b3440b8e70ed81850decc08d0e0a2e31

# Review of slice 1: the saved game version rises to 30, the document of version 29 is kept

Range `7e6e02e3..18d73549`, as the orchestrator confirmed. The commit above it (slice 2) is not
reviewed here.

## Findings

Blocking: none (0 Critical, 0 Important).

### Minor 1 — the comment above the full document stops being true once the branch is merged

Place: `tests/sim/saved-game-fixture.mjs:56-58`.

"Version 30 is raised once, for the enchanted pieces, and no saved game outside that change holds
it, so this document is rewritten under it without a further raise: later changes of its shape do
not raise the version (D-206)."

- What is wrong: the permission has no end. `guidelines/coding-saved-game.md` allows the rewrite
  only while no saved game of the current version exists anywhere, "bo zmiana jeszcze nie trafiła na
  żaden serwer". After the deployment both "no saved game outside that change holds it" and "later
  changes of its shape do not raise the version" are false.
- Why it matters: the author of a later change of the shape reads, at the very document that turns
  red, that no raise is needed. Saved games of version 30 would then be refused as `shape`.
- Also: `(D-206)` stands beside a sentence D-206 does not say. D-206 says the version rises with
  every change of the shape; the exception is the guideline's.
- Suggested wording: bound it in time, for example "until this change reaches a server, a change of
  the shape rewrites this document without a further raise; from then on every change raises the
  version (D-206)".

## Verified

- `SAVED_GAME_VERSION` is 30. No field and no former name changes.
- `DOCUMENT_OF_29` equals `DOCUMENT` of the fixture at `7e6e02e3`, by deep equality and line by line
  (1621 lines), with no spread or reference. `carried-documents.mjs` is otherwise changed only in its
  head comment, so the older documents stand unchanged.
- The reader carries 24 to the current version, so 29 is carried with `rescued=false`, and the strict
  load refuses it as `version`.
- The added tests tell a broken change apart: the constant is pinned as a literal, version 29 is
  refused by literal, and the 29 document is carried and its fields are walked.
- Invariant tests changed: `save-version` (`tests/sim/saved-game.test.mjs`, the documents by version,
  and the refusal of 29; `saved-game-pieces.test.mjs`; `saved-game-spells.test.mjs`;
  `carried-versions.test.mjs`) and `saved-game-reader` (`carried-versions.test.mjs`,
  `carried-fields.test.mjs`). No assertion is weakened.
- The changed files outside the plan's *Change* list: `tests/sim/saved-game.test.mjs` only, a needed
  follow-up of the raise.
- No screenshot among the commits. No reserved choice. No guideline or foundation entry written.

## The author's report

- Its walk says no screen changes "except that a saved game of version 29 is now read as an older
  version". That is a change a player sees at deployment (the carrying, its message, ended runs and
  loops). It follows from D-206 and the task; no walk was made and the tests cover the carrying. The
  walk of the whole change should include it. Not a finding of this slice.
- Its statement that `carried-combat-set.test.mjs` does not apply to 29 was not reproduced; the
  unchanged file passes at the head.

## Declined to judge

- The foundation check's 27 errors (for example `tests/view/spell-trees.test.mjs:34` and `:81`,
  quotations of D-495): out of scope, the same set stands at the base `7e6e02e3`.

## Checks

All in a worktree of `18d73549` with `.the-way` at `49639a42` and a junction to `node_modules`. The
six test files and the typecheck ran through `heavy.py` (waited 980 s for the queue); logs in
`.runs/review-slice-1/`.

| Check | Result |
|---|---|
| `npm test -- tests/sim/carried-versions.test.mjs` | exit 0, 19 pass |
| `npm test -- tests/sim/carried-fields.test.mjs` | exit 0, 6 pass |
| `npm test -- tests/sim/saved-game.test.mjs` | exit 0, 84 pass |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | exit 0, 25 pass |
| `npm test -- tests/sim/saved-game-spells.test.mjs` | exit 0, 16 pass |
| `npm test -- tests/sim/carried-combat-set.test.mjs` | exit 0, 6 pass |
| `npm run typecheck` | exit 0 |
| `prettier --check` and `eslint` on the 8 changed files | exit 0, exit 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 functions and files over a threshold |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 27 errors at head and at base, identical apart from line numbers |
| `node review-slice-1-probe-document.mjs` | the kept document equals the base fixture |
| `node review-slice-1-probe-boundary.mjs` | versions 23, 24, 29, 30, 31 and non-integers answered as expected; 25662 crafted version 29 documents, 0 faults (no throw, each carried state loads, the strict load answers `version`) |

Not run: the whole suite (the cycle's own run), browser tests, mutation testing (the whole-change
review's).

The probes lie beside this report:
`reports/review-slice-1-probe-document.mjs` and `reports/review-slice-1-probe-boundary.mjs`. Each
runs with `node` from a directory that holds the built worktree as `wt/`; the document probe also
needs `git -C wt show 7e6e02e3:tests/sim/saved-game-fixture.mjs > wt/tests/sim/_base-fixture.mjs`.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/carried-save.ts` (version bounds and the carried state): to see how 29 is read.
- D-425 and `tests/quality/eslint-size-rules.mjs`: `carried-documents.mjs` grows by 1631 lines.
- A search of the repository for other statements of version 29: none found that needs a change.
- `tests/sim/carried-combat-set.test.mjs` run, for the author's claim.

## Working copies

- A git worktree of `18d73549` at `.runs/review-slice-1/wt`, with a junction `wt/node_modules` to the
  task worktree's `node_modules`. The junction was removed first (the target is intact), then the
  worktree with `git worktree remove --force` and `git worktree prune`.
- The probe scripts and the check script in `.runs/review-slice-1/` were removed; the two probes are
  kept in `reports/`. The logs of the checks remain in `.runs/review-slice-1/`.

The task worktree was not changed by this review. At the end it held uncommitted changes
(`saved-game.ts`, `combat.ts`, `combat-spells.ts`, `types.ts`, `coding-simulation-module.md`, new
`enchanting.ts` and `weapon-powers.test.mjs`), which are another agent's work.

## Unread material

`tests/sim/carried-documents.mjs`: of the passages the slice's *Read* list names, the head comment was
read through the diff, and of the newest document only its start; its content was compared by the
probe instead. `task.md`: line 83 and the lines around the other points of point 7, not the whole
document. All named guideline files were read whole.

## Searches not found or unclear

The head of the task worktree was above the head of the range; settled by the orchestrator.
