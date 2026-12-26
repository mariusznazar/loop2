PASS 3a3c978adf4e862f6de82b068563a68265ad5244

Review of the fix of the review of the return step, range `55dd5d9e..3a3c978a` (one commit, `foundations/decisions.md` alone).

## Findings of the findings file

1. **D-539, "never by the build": fixed.** At `foundations/decisions.md:6138-6140` *Verification* names "that the build never runs the scripts" as unchecked, and the violating example "a script that joins parts run by the build of the application" is back in its old words. The author did not contest it.
2. **D-710, a movement written once for every archetype: fixed.** At `foundations/decisions.md:14828-14833` *Verification* names "that no movement of the game is written separately for one archetype" as unchecked, and the pair is back in its old words. The author did not contest it.

Both findings offered two ways, a pair with the part named or a test; the first is what WAY-419 and the template of a decision ask for a part no test holds.

## New findings in the fix diff

### Critical

none

### Important

none

### Minor

none

### Out of scope

none

## What was checked

- Against `30c7237c`, the commit before the return step, the two entries now differ only by the two added unchecked parts. No binding sentence, *Rationale* or *Rejected* changed.
- Both added statements are true: the two probes of the earlier review passed every test run on them, and the fix adds no test. The probes were not run again for that reason.
- The new wording stands in no other tracked file, and no place states the removed examples as gone.
- No file of `assets/sprites/**`, no code and no test is in the range, so the trust boundary is untouched and no walk is due.

## Declined to judge

none

## Checks

| Check | Exit |
|---|---|
| `git diff 55dd5d9e..3a3c978a` and `git diff 30c7237c..3a3c978a`, read whole; HEAD is the head given, the tree is clean | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `git grep` for the new wording | 0 (`foundations/decisions.md` alone) |

Not run: tests, since the range holds no code and no test; the full gate, which the handoff forbids. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

none

## Working copies

none made

## Unread material

none

## Searches not found or unclear

none
