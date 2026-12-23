# Executor report — slice 4: the libraries GitHub warns about, within what their parents accept

**Status:** done

**Commit:** `704eff8352ec337f93a66106cf9d5b7e103b1eeb` — `chore: :arrow_up: raise cross-spawn to 7.1.2 in the lockfile within its parents' ranges`, on `task/wytwarzanie-rzemieslnika`, on the slice base `98144501e67fdde64d1cc9ad7dd483bee2de58d5`.

**Files changed:** `package-lock.json` — 3 lines added, 3 removed (the `cross-spawn` entry only). `package.json` and every parent package are unchanged; no override added.

## What changed

`cross-spawn` 7.0.6 → 7.1.2 at its one top-level entry, which `eslint`, `execa` and `cross-env` share (their ranges are `^7.0.6`).

Deviation from the plan, adapted in one line: the plan named 7.1.1; `npm update --package-lock-only` picked 7.1.2, the newest version in `^7.0.6`. 7.1.2 is also above both patched versions, so both alerts close.

## Alerts (29 open at the plan's base, `gh api repos/mariusznazar/loop2/dependabot/alerts?state=open`)

Closure happens on GitHub only after the merge brings this lockfile to the default branch.

| Alerts | Package | Patched | What became of it | Closed or open |
|---|---|---|---|---|
| 23 | cross-spawn (high, `>=7.0.4 <7.1.0`) | 7.1.0 | Lockfile raised to 7.1.2 | Closes on merge |
| 37 | cross-spawn (high, `>=7.0.0 <7.1.1`) | 7.1.1 | Lockfile raised to 7.1.2 | Closes on merge |
| 40 | promzard (high, `<=4.0.0`) | none | No corrected version exists; the copy is `node_modules/npm/node_modules/promzard` 4.0.0, bundled inside npm@12.2.1 | Open |
| 13, 14, 15, 17, 18, 19, 20, 22, 24, 25, 26, 27, 28, 29, 31, 38, 39 (tar, 17 alerts) | tar (high, medium) | 8.0.0 | Copy 7.5.22 is bundled inside npm@12.2.1; the only range that reaches 8.0.0 is npm's `^7.5.22`, which does not | Open |
| 21 (tar, high, `>=7.0.0 <7.5.24`) | tar | 7.5.24 | Same bundled copy. npm's range `^7.5.22` accepts 7.5.24, but the entry is `inBundle`, so its version comes from npm@12.2.1's tarball, not from the lockfile entry; a lockfile edit would not change what installs. Not verified by experiment | Open |
| 4, 6, 7, 8 (undici, high/medium) | undici | 6.29.1 | Copy 6.29.0 is bundled inside npm@12.2.1 under `node-gyp`, `inBundle`; the top-level undici 8.12.3 (jsdom) is not in the vulnerable range | Open |
| 10, 32 (minimatch, medium) | minimatch | 11.0.1 / 11.0.8 | Top-level 10.2.6 is held by `^10.2.x` ranges of eslint, @stryker-mutator/core, typescript-eslint and others; no range reaches 11. npm's bundled copies are 10.2.5 | Open |
| 12 (glob, medium) | glob | 14.0.6 | Top-level 13.0.6 is held by `~13.0.0` (@stryker-mutator/tap-runner) and `^13.0.6` (npm); no range reaches 14 | Open |

Result: 2 of 29 close on merge; 27 stay open. The 27 open alerts go into the merge request description as the task requires.

## Attempts that were reverted

- `npm update --package-lock-only undici tar minimatch glob promzard` also moved the top-level undici 8.12.3 → 8.14.1 and glob 13.0.6 → 13.0.7. Neither changes a closed alert and neither was asked for; reverted with `git checkout -- package-lock.json` and the lockfile was redone with `cross-spawn` alone.

## Checks

- `npm ci` at base: exit 0. `npm ci` after the change: exit 0 (lockfile consistent with `package.json`).
- `npm ls cross-spawn undici tar minimatch glob promzard --all`: exit 0 after the change. `cross-spawn@7.1.2` deduped under `eslint`, `execa` and `cross-env`. Output in the session scratchpad `ls-before.txt` and `ls-after.txt`.
- `npm audit` before: exit 1 (vulnerabilities present, expected): 31 total (1 critical, 6 high, 24 moderate). After: exit 1: 30 total (0 critical, 6 high, 24 moderate). Compared by advisory name: the only advisory gone is `cross-spawn`; no advisory appears that was absent at base; no severity changed. Output in the session scratchpad `audit-before.json` and `audit-after.json`.
- `git diff --stat`: names `package-lock.json` alone.
- `npm test -- tests/sim/hex.test.mjs`: exit 0, 13 tests, 13 pass, 0 fail.
- Not run: the full suite (`npm test` without argument) — not run as the binding words forbid it. The gate test of `introduced-npm-vulnerabilities` (the audit of the lockfile against `{fork-point}`) was not run; the npm audit comparison above is the substitute I could run here, not the gate's own check. The one command's foundation and instruction-file checks were not run (not needed for a lockfile change; left unchecked by me).

## Own-work check (section 3)

Requirement: the lockfile must change only the named library, must leave `package.json` and every parent package as they are, and must add no override. Check: `git diff --stat` and the diff of the commit: one entry, three lines, no `overrides` change, `package.json` untouched. Showed: met.

## Working copies

- The worktree itself is the task's worktree, not a copy made by me; I used it in place.
- I made no other working copy. Audit outputs and the npm logs are in the session scratchpad `the session scratchpad` (`audit-before.json`, `audit-after.json`, `alerts-before.tsv`, `ls-before.txt`, `ls-after.txt`, `npmci-base.log`, `npmci-after.log`, `hex-test.log`). They are data outputs, not copies of the repository, and contain no secrets. Nothing to remove under `.runs/executor-4/`.

## Other places that state what changed

- Searched: nothing in the repository states the version of `cross-spawn` other than the lockfile (`package.json` does not name it). Result: none; the lockfile change alters nothing a file states.

## Reaches beyond the dispatch

- `guidelines/coding.md`, read whole, because the work touches the lockfile in the coding guidelines' "Where in code" and "Dependency audit" rules. The "Dependency audit" rule's invariant is `introduced-npm-vulnerabilities`, read at `foundations/invariants.md:467-475`.
- `foundations/invariants.md:567-575` (`dependency-audit-refusal`) — read as dispatched; not affected by this change.

## Unread material

- `docs/task-cycles/wytwarzanie-rzemieslnika/task.md` — read only the passage at line 126 as the dispatch copied it; not the whole file.
- `foundations/invariants.md` — read the two dispatched ranges only.

## Searches not found or unclear

- Whether an `inBundle` entry's lockfile version controls what `npm ci` installs. I reasoned it does not (the version comes from the npm@12.2.1 tarball) and did not verify it by experiment. Bears on alerts 21, 4–8, 13–39 and 40. A reviewer may want to confirm with `npm ci` on a changed copy, or accept the reasoning.
- The exact closure of the alerts on merge is GitHub's, not verified here.

## Problems as observed

- None blocking. One cosmetic observation: the `npm update` attempt added a `deprecated` note to the glob entry in the lockfile; it was reverted with the rest of that attempt and does not appear in the commit.
