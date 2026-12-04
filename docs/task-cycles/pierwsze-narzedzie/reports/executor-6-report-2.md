# Executor report — slice 6, second turn

- **Status:** `done`
- **Commit:** `29ba6cee` — the case of the three former verbs holds a document of version 16 again, and a case of the current version stands beside it. Files: `tests/sim/previous-programs.test.mjs`, `guidelines/testing.md`.

## Files changed

| File | Change |
|---|---|
| `tests/sim/previous-programs.test.mjs` | The case "a program of a version 16 document holding one of the three verbs with no target is skipped and named, ..." reads a document of version 16 again (`checkVerbsWithoutTarget(16)`). A new case "a program of the current-version document holding ..." reads `SAVED_GAME_VERSION`. Both call the same helper `checkVerbsWithoutTarget`, whose body is the former body with `version` in place of the constant. |
| `guidelines/testing.md` | Row of `previous-save-programs-reader` names the version 16 case under its restored title and the current-version case under its title. |

No foundation file changed.

## Changing an existing test (guidelines/testing.md, D-73)

- The cause on the requirement side: the raise of the version to 17 (D-206) made the version-16 document an earlier version; D-401 and D-443 name a document of version 16 as the case. The source is the two decision entries, as the handoff names them.
- The version-16 case keeps the expectation it had at its first writing; no assertion was weakened or removed.

## Checks (command and exit code)

- `npm test -- tests/sim/previous-programs.test.mjs` → exit 0; 37 of 37 pass.
- `python -B .the-way/elements/common/foundation_check.py` → exit 1, "6 errors", the same count as the first turn and the head.
- `prettier --check tests/sim/previous-programs.test.mjs` → passes.

## Own-work check

- Requirement: the version-16 case must read a document of version 16 and the current-version case must stay. Check: the two cases above. Result: both pass.

## Walkthrough

- Unchanged from the first report: this turn changes only a test, so no user-visible behaviour changes; the walk is not repeated.

## Other places that state what changed

- `guidelines/testing.md` row of `previous-save-programs-reader` — changed.
- `foundations/decisions.md` D-443 and D-401 Verification: not changed (foundation, not in this slice's *Change*); they now name a case that exists again under its original title.
- none beyond these.

## Searches not found or unclear

- none

## Unread material

- none

## Defects left uncorrected

- none

## Working copies

- `.runs/executor-6/` — created for the test output of this turn, removed.
