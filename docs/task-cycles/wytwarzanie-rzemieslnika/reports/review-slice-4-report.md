PASS 704eff8352ec337f93a66106cf9d5b7e103b1eeb

# Review of slice 4, range 98144501..704eff83

Blocking findings: 0. Minor: 1. Out of scope: 0.

## Findings

### Critical
none

### Important
none

### Minor

1. **The author's alert table leaves out open alert 30.**
   - Place: `docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-4-report.md`, section "Alerts". The committed code is not affected.
   - What: alert 30 (tar, high, `< 8.0.2`, patched in 8.0.2, GHSA-7c32-79xj-j3jp) is in no row. The rows cover 28 of the 29 open alerts, 2 closing and 26 open, while the report states 2 and 27. The tar row's "Patched 8.0.0" does not hold for alert 30.
   - Why it matters: task point 13 has the description of the merge request name every alert that cannot be closed. A description copied from this table would leave out a high alert.
   - Evidence: `gh api "repos/mariusznazar/loop2/dependabot/alerts?state=open&per_page=100"` lists 29, number 30 among them.
   - What to write in the description: alert 30 stays open for the reason of the other tar alerts, the only copy of tar is 7.5.22 bundled inside npm@12.2.1.

## What was verified

- The diff is one lockfile entry, `cross-spawn` 7.0.6 to 7.1.2 (version, resolved, integrity). `package.json`, parents and `overrides` are unchanged.
- Trust boundary (`/package-lock.json`): `resolved` is on registry.npmjs.org; the sha512 computed from the downloaded tarball equals the lockfile's; dependencies are the same as 7.0.6's. The source diff of the two packages is a tightening of Windows argument escaping for batch files and a file descriptor closed on a failed read; I saw no install script that runs for a consumer (`prepare` does not run on a registry install) and no new dependency.
- 7.1.2 lies within `^7.0.6` of `eslint`, `execa` and `cross-env`, and above both patched versions (7.1.0, 7.1.1).
- The other libraries: the ranges in the lockfile (`minimatch` `~10.2.4` / `^10.2.x`, `glob` `~13.0.0` / `^13.0.6`) reach no patched version; `tar`, `promzard` and the vulnerable `undici` 6.29.0 are `inBundle` under `npm`, which `package.json` pins exactly to 12.2.1. After a clean install the bundled tar is 7.5.22 and undici 6.29.0. Top-level `undici` 8.12.3 is outside the alerts' ranges.
- For alert 21 the author's reasoning agrees with that: the bundled copy comes from npm's tarball. A lockfile edit of that entry was not tried.
- Guidelines: no product code, script or test changed; the dependency audit rule is covered by the audit check below. No invariant test changed. No user-visible behaviour changes.

## Declined to judge

- Whether npm 12.2.2 or 12.2.3 (published, unread) bundles corrected versions: raising `npm` changes `package.json`, which task point 13 excludes for an alert.

## Checks

| Command or method | Result |
|---|---|
| `git rev-parse HEAD`; `git diff --stat 98144501..704eff83`; `git -C .the-way rev-parse HEAD` | head as given; lockfile alone; the-way at the pinned 49639a42 |
| `npm ls cross-spawn undici tar minimatch glob promzard --all` | tree as reported, `cross-spawn@7.1.2` deduped; no error in output |
| `npm view cross-spawn@7.1.2`; `npm pack` of 7.0.6 and 7.1.2, `openssl dgst -sha512`, `diff -r` | integrity matches; diff as above |
| `npm ci` on copies of `package.json` and `package-lock.json` | exit 0; installed cross-spawn 7.1.2 |
| `npm audit signatures` in that copy | 530 verified registry signatures, 211 attestations; no failure reported |
| Probe: `cross-spawn.sync` on Windows with `node` (argument `a&b %PATH% "q"`), `npm --version`, `node_modules/.bin/eslint.cmd --version` | all status 0; the argument came back verbatim |
| `python -B scripts/audit_dependencies.py` (the gate of `introduced-npm-vulnerabilities`, which the author did not run) | exit 0 |
| `npm test -- tests/sim/hex.test.mjs` | 13 pass, 0 fail |

Not run: the full gate and a `progression` measurement (excluded by the handoff; the change needs no measurement); no mutation run (no code changed). The `npm audit` before-and-after totals of the author were not repeated; the gate script stands for them.

## Reaches beyond the dispatch

- `foundations/invariants.md:460-475` and `:565-577`: the two invariants named by the plan's read list.
- `tests/quality/test_quality_invariants.py` and `scripts/audit_dependencies.py`: to find and run the gate of `introduced-npm-vulnerabilities`.

## Working copies

- `.runs/review-slice-4/` (the two packed tarballs unpacked in `pk/`, the install copy in `ci/`): removed. No git worktree was made.

## Unread material

- `docs/task-cycles/wytwarzanie-rzemieslnika/task.md`: only the passage the handoff copies.
- none of what the handoff names for the slice. `guidelines/coding.md` was read whole; the rule the change reaches is "Dependency audit", which it meets (audit check above).

## Searches not found or unclear

- none
