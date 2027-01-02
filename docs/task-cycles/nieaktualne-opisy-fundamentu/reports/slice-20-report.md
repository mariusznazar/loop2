# Slice 20 report — the cases in which a save replaces the stored one

## Result

The comment at the save that replaces the stored game in `src/server/saved-game-access.ts` now names the cases as D-210 and D-399 do: an accepted save of a higher version (D-210), and a save marked as replacing the stored game by another game (D-399: the first save after a refused load, a carrying, a restore or a partial reset). It also states that the move happens in the same transaction and that the server reads nothing of the game (D-07). No code changed.

- Commit: `6d7f9a52e` on `task/nieaktualne-opisy-fundamentu`, message `docs: :memo: name the cases of a save that replaces the stored game in its comment, as D-210 and D-399 do`. One file, 5 insertions, 3 deletions, added by path.
- Decisions D-207, D-208, D-239, D-247, D-404 and the invariant `new-account-first-pass` were not touched.

## Checks

- `npm run typecheck`: exit 0.
- `npm test -- tests/quality/test_quality_invariants.py`, run through `python the shared heavy-run queue script` with `LOOP2_INVARIANT_PROCESSES=2`: exit 0, 8 tests ran, all OK. Output kept at `.runs/slice-20/quality.log`.
- Disk: 158.4 GB free on C: before the runs.

## Working copies

No working copy was made (no worktree, clone or screenshot). The directory `.runs/slice-20/` holds only the test log above; it stays under the ignored `.runs/` of the worktree.

## Notes

- The first attempt to write the log failed because `.runs/slice-20/` did not exist; the directory was created and the test rerun. The rerun is the one reported.
- The first Bash-tool commit call was refused by a machine hook that prints the git rules; the rules were read and the same commit repeated, with the emoji form `docs: :memo:` used as in the log.

## Unread material (given when asked again)

**Unread material:** task.md and plan.md not opened; the handoff quoted the needed passages.
