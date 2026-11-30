# Executor report — Slice 1: The scene stops naming the strike's kind

**Status:** done with concerns

**Concern in one line:** no existing test asserts that the strike's mage goal is `STAYS`, so the removal is verified by the code's equivalence and the suite, not by a test that names the strike (details below).

## Commits

- `64c0c8fa` on `task/kamien-i-tluk` (base `dea58c3d`), message `refactor: :recycle: ...`, one commit, committed by path.

## Files changed

- `src/browser/view/scene-picture.ts`: +0 / −8 lines.

The removed lines are the case labels `lightItem`, `eat`, `craft`, `tend`, `strikeWithStick`, `kick`, `dodge` and their shared `return STAYS;`. The `default` branch already returns `STAYS`, so the result for each of those kinds is unchanged. The `default` branch is kept as it was.

## Checks run

| Command | Exit code | Result |
|---|---|---|
| `npm test -- tests/view/scene-picture.test.mjs` | 0 | 78 tests, 78 pass, 0 fail |
| `npm run typecheck` | 0 | `node scripts/build.mjs --check` passed |
| `npx eslint src/browser/view/scene-picture.ts` | 0 | no findings |
| `npx prettier --check src/browser/view/scene-picture.ts` | 0 | "All matched files use Prettier code style!" |

- No test was written or changed, so there was no failing run to record. No test failed after the change, so the measure on the base (`slice.md`, "A failing test") was not needed.
- Not run: the full `npm test`, the foundation check and `check_instructions.py`. The handoff leaves the full gate to the cycle or CI.

## Own-work check (`SKILL.md` section 3)

- **Requirement 1:** the strike falls to `default` with the same result as now, and behaviour does not change.
  - Check: diff review. Each removed case returned `STAYS`, the same value as `default`.
  - Showed: the diff holds only the eight removed lines, and the test file passes 78 of 78.
- **Requirement 2:** the purpose in the Goal, that no file of `browser-view` names the strike's kind.
  - Check: `grep -rn "strikeWithStick" src/browser/view/` after the change.
  - Showed: no match (grep exit 1). Before the change the only match in that folder was line 204 of `scene-picture.ts`.
- **Where the check is weak:** `tests/view/scene-picture.test.mjs` lines 154–165 pin `STAYS` for `lightItem`, `eat`, `craft` and `tend`, but no test pins the strike, kick or dodge goal to `STAYS`. A later mistake in the `default` branch would therefore not be caught for those three kinds by the scene tests. See question 1.

## Choices made

- **Scope of the removal.** The Goal says to remove the strike case "and any other case whose result is the very result of the `default` branch". I read that to include `lightItem`, `eat`, `craft`, `tend`, `kick` and `dodge`, which all return `STAYS`. Rejected alternative: keep those six labels and remove only `strikeWithStick`. Cost if wrong: none for behaviour, since the result is identical either way. The only effect is the shorter switch.
- **Commit message cites D-318.** The message names D-318 as the decision behind "where its action leads nowhere". I took that label from the comments in `tests/view/scene-picture.test.mjs` (lines 142, 155, 162, 181). I did not read the D-318 entry in `foundations/decisions.md`; see "Searches not found or unclear".
- **Comment on `goalOf` kept.** The comment above `goalOf` already says that a kind none of the cases names stays where it stands, so no comment changed.

## Walkthrough (`walkthrough.md`)

This change alters no behaviour a user sees in the running product. The removed cases gave the same mage goal as the `default` branch, so every scene drawing is the same before and after. No walk in the running product was performed; the walk is not needed for a change of this kind.

## Reaches beyond the handoff

- `.the-way/task-cycle/change/walkthrough.md`: read, because `SKILL.md` section 3 names it for an executor, and the handoff did not. Its conclusion is the walkthrough paragraph above.
- `tests/view/scene-picture.test.mjs`: read lines 67, 140–210 and 340–355 and ran a search over it. Not named by the handoff; used only for the own-work check.
- `.the-way/project-level/technology/reserved_choices.md`: not read. The work needs no language, framework, library, store or place to run, so the reserved-choice rule does not apply.
- `guidelines/coding.md` "Size of a function and a file" (D-425): read as part of the named coding guideline. The change shrinks `goalOf`, so it moves no function or file toward the threshold.

## Working copies

- None made. No worktree, clone or script was created. Two temporary log files written to `.runs/` during the checks were removed.
- The worktree is still on `task/kamien-i-tluk` at `64c0c8fa`, status clean.

## Unread material

- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md` (510 lines, read in two reads), `guidelines/styleguide-browser-view.md` (2119 lines, read in four reads): read whole.
- `foundations/part_map.md` lines 1–35: read (the handoff named 3–32).
- `.runs/task-cycles/kamien-i-tluk/task-frozen.md` line 33: read.
- The decisions named by the handoff: none.
- Not read: the D-318 entry in `foundations/decisions.md` (not named by the handoff; see "Choices made").

## Searches not found or unclear

- Search: `strikeWithStick` under `src/browser/view/`. Result: one match before the change, none after.
- Unclear: whether the Goal's "any other case" was meant to cover the six `STAYS` kinds other than the strike. I read it as yes; see "Choices made".
- Unclear: no existing test covers the strike's goal. The file `tests/view/scene-picture.test.mjs` has no assertion that `goalOf` for `strikeWithStick`, `kick` or `dodge` equals `STAYS`.

## Questions

1. Should `tests/view/scene-picture.test.mjs` get the strike, kick and dodge added to the `STAYS` assertions at lines 154–165, so that the default branch's result is pinned for those kinds too? Recommended answer: yes, as a small test-only change in a later slice or in the cycle's test step. The file is outside this slice's *Change* list, so I did not edit it. The change would only add coverage and would not weaken any assertion.

## Concerns

- The check that the strike's goal is `STAYS` rests on reading the code, not on a test. If the orchestrator wants a test-backed proof, question 1 gives it.
