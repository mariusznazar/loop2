# Executor report — slice 1 of task mapy-maga

**Status:** done
**Worktree:** `the task's worktree`, branch `task/mapy-maga`
**Base:** `888be596422cdd5c4f8a3b979eaca73e3a4c178d`
**Commit:** `3862efae` (one commit, by path; no other slice's work)

## Files changed

| File | Change |
|---|---|
| `balance/overlays/wasteland.json` | removed (-21) |
| `balance/overlays/dead-zone.json` | removed (-26) |
| `balance/overlays/example.json` | added (+20): one made-up map `sampleMap`, named „Mapa przykładowa”, 3 by 3 tiles, opens after `forest` |
| `balance/cli.mjs` | help of `--maps` names `sampleMap` instead of `wasteland,deadZone` (1 line) |
| `tests/balance/overlay.test.mjs` | `OVERLAY_FILES` holds only the example; the tests use `sampleMap` (11 lines changed) |
| `tests/balance/check-map.test.mjs` | the overlay tests use `example.json` and `sampleMap`, the name precondition is `Mapa przykładowa` (20 lines changed) |
| `tests/balance/cli.test.mjs` | the overlay test uses `example.json` and `sampleMap`; the two-overlay test writes its second overlay to a temporary directory (73 lines changed, stat total; imports `mkdtempSync`, `rmSync`, `writeFileSync`, `tmpdir` added) |
| `tests/balance/gear.test.mjs` | `--overlay` argument names `balance/overlays/example.json` (1 line) |
| `.claude/skills/loop2-balance/SKILL.md` | the paragraph „`balance/overlays/example.json` is an example …” names `sampleMap` (2 lines) |
| `.agents/skills/loop2-balance/SKILL.md` | the same paragraph, identical copy (2 lines) |

The `--map` list of game maps in both skill copies is unchanged, as the slice says. The made-up path `balance/overlays/wasteland.json` in `tests/invariants/test_balance_instrument_file_writes.py` is unchanged.

## Choices made

1. **New map identifier and name: `sampleMap`, „Mapa przykładowa”.** Checked: neither appears in `src/`, in the tests outside the ones changed here, or in `balance/`; `git ls-files balance/overlays` now lists `balance/overlays/example.json` alone. Rejected: keeping the removed file names, and an overlay that only changes numbers of `forest` (it would not add a map, and the slice asks for a new made-up map).
2. **Two-overlay test (`cli.test.mjs`).** The old test laid `wasteland.json` and `dead-zone.json` together. With one overlay file in `balance/overlays/`, the test writes a second overlay (a made-up map `otherSample`, opens after `forest`) into a temporary directory inside the test and removes it in `finally`. Rejected: adding a second file to `balance/overlays/` (the slice allows only `example.json`), and passing the example twice (it would not test two different files). Cost if wrong: the test touches the OS temporary directory; a crash mid-test is still cleaned by `finally`.
3. **`MADE_UP_ROWS` in `check-map.test.mjs` kept as they were.** They hold literal rows (`wasteland`, `Pustkowie`, `deadZone`, `Martwa strefa`) fed to `renderTable`; they do not read the overlays or `MAPS`, so they are not preconditions the slice moves. Cost if wrong: these literals name the two removed maps; Slice 2 re-adds them, and nothing here can fail because of them.
4. **Overlay content.** The example has no `region` and no `goalText`, as the removed overlays had none. Its descriptive text is English, its `solvingText` and `completionText` are Polish, as in the removed overlays.
5. **No failing-first run.** The change renames fixtures and moves a data file; it is configuration-like, so the method's "test first" rule does not fit. Instead the six focused checks were run on the base before any edit (all passed), and again after the change (all passed).

## Checks

Baseline on the base commit `888be596` (run before any edit; logs in `.runs/executor-1/base-*.log`):

| Command | Exit |
|---|---|
| `npm test -- tests/balance/overlay.test.mjs` | 0 |
| `npm test -- tests/balance/check-map.test.mjs` | 0 |
| `npm test -- tests/balance/cli.test.mjs` | 0 |
| `npm test -- tests/balance/gear.test.mjs` | 0 |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 |
| `npm test -- tests/invariants/test_balance_instrument_file_writes.py` | 0 |

After the change (logs in `.runs/executor-1/after-*.log`):

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/balance/overlay.test.mjs` | 0 | 6 of 6 pass |
| `npm test -- tests/balance/check-map.test.mjs` | 0 | 8 of 8 pass |
| `npm test -- tests/balance/cli.test.mjs` | 0 | 28 of 28 pass |
| `npm test -- tests/balance/gear.test.mjs` | 0 | 8 of 8 pass |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 | Ran 3 tests, OK |
| `npm test -- tests/invariants/test_balance_instrument_file_writes.py` | 0 | Ran 3 tests, OK |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors (`.runs/executor-1/foundation-after.log`) |
| `git ls-files balance/overlays` | — | `balance/overlays/example.json` alone |
| `npx prettier --check` on the five changed `.mjs` files | 0 | all formatted (extra check, not in the slice's list) |

The full gate `npm test` without a file was not run (session rule). Not run: nothing else of the slice's list is left unchecked.

## Own-work check (section 3 of the method)

- **Requirement most likely missed:** the tests must pass on the base data and stay passing once Slice 2 adds `wasteland` and `deadZone`. **Check:** the focused runs above on the base and after the change, plus a grep for `sampleMap`, `otherSample` and `Mapa przykładowa` in `src/`, `tests/`, `balance/` and `foundations/`. **Showed:** the new identifiers occur only in the files this slice changes; the focused checks pass on the base data, where `MAPS.sampleMap` is `undefined`. The only remaining `wasteland`/`deadZone` literals are the `MADE_UP_ROWS` fixtures (choice 3), which do not read `MAPS`.
- **Requirement:** no foundation prose or guideline points at the removed overlay files. **Check:** grep of `foundations/`, `guidelines/` and `.the-way/foundations` for `wasteland.json` and `dead-zone.json`. **Showed:** no match.
- **Walkthrough:** the change alters no behaviour a user sees in the running product (only the balance instrument's data, tests and skill text), so no walk is needed.

## Reaches beyond the dispatch

- Read the whole make-change method and `slice.md`, as the handoff's variant names them.
- Read `guidelines/testing.md` whole (510 lines, in three reads) and `guidelines/coding.md` whole, as the handoff requires.
- Read `src/browser/sim/data/maps.ts` in two passages (the `MapDef` type, and the first rows of `ROWS`) to get the map schema for the example. Reason: the example must look like a real map entry.
- Read the vault rule `the author's rules file on git` before the commit (the hook asked for it).

## Unread material

none — every file, foundation entry and passage the handoff names was read. The entries D-428 and D-429 were read at the handoff's current ranges (`foundations/decisions.md:12980-13011`), not at the older ranges printed in the copied passage.

## Searches not found or unclear

- The copied *Read* ranges for D-428 and D-429 (`12929-12945`, `12946-12960`) differ from the handoff's current ranges (`12980-12996`, `12997-13011`). The current ranges were used, as the method gives.
- `guidelines/testing.md` has a table row for `balance-tools`; no test or rule there names the overlay files. Nothing else unclear.

## Working copies

No worktree, clone or copy was made. The only files outside the tracked tree are the logs of the check runs in `.runs/executor-1/` (base and after), kept as the check record. Nothing to remove.

## Problems observed

- None in the code. Note for the orchestrator: the `--map` list of game maps in both skill copies still names only the game's maps; that is intentional here and belongs to Slice 13.
