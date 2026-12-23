# Executor report — slice 12 "the page is served on this computer alone"

**Status:** done

## Commits (branch `task/strona-przegladu-rysunkow`, on top of `aa46bc12`)

- `39330401` feat: :sparkles: serve the drawings page on this computer alone
- `084de9ab` docs: :memo: say the build-tools part serves the drawings page

## Files changed

| File | Added | Removed | Note |
|---|---|---|---|
| `scripts/drawings.mjs` | 52 | 4 | serving function, `openInBrowser`, main block |
| `tests/drawings-server.test.mjs` | 151 | 0 | new, carries `invariant: drawings-server-access` in four tests |
| `foundations/part_map.md` | 3 | 0 | `scripts/drawings.mjs` in build-tools trust boundary, test in its Files, serving named in the part description |

## What was built

- `serveDrawings(directory)` (exported, async) imports express dynamically, mounts `express.static(directory)` under `/rysunki/` and listens on `127.0.0.1` at port 0. It resolves to the listening server. Express is imported inside the function so that importing `drawings.mjs` still needs no `node_modules`, as the node-script import rule requires.
- The main block runs the build as before. Without `--build-only` it serves `dist/drawings/`, prints `Drawings page: http://127.0.0.1:<port>/rysunki/ (Ctrl+C stops it)` and opens that address. `--build-only` behaves as before.

## Checks (command, exit code)

- Failing run first, with the stub `serveDrawings() {}` in place: `npm test -- tests/drawings-server.test.mjs`, exit 1. The first test failed on `precondition: the server listens`, so the test reached its assertion. Log: `reports/executor-12-fail-run.log`.
- Passing run after the implementation: `npm test -- tests/drawings-server.test.mjs`, exit 0, all four tests green. Log: `reports/executor-12-pass-run.log`. The last test (loopback and other-address check) took about 12 s; the cause was not looked into.
- Mutant, listen on all addresses (`app.listen(0)`): `npm test -- tests/drawings-server.test.mjs`, exit 1. The test "the server listens on 127.0.0.1 alone" failed on an assertion. Log: `reports/executor-12-mutant-listen-all.log`. The code was restored and the passing run repeated (exit 0).
- `npm test -- tests/invariants/test_application_build_drawings.py`, exit 0 (run in the background; it passed).
- `python -B .the-way/elements/common/foundation_check.py`, exit 0, "0 errors". The first run, before the test file was staged, showed 2 errors (untracked test file); after `git add` of the test file it was clean. Run again after the part map description commit: exit 0.
- `npx eslint scripts/drawings.mjs tests/drawings-server.test.mjs`, exit 0.
- `npx prettier --check scripts/drawings.mjs tests/drawings-server.test.mjs`, exit 0.
- `npx prettier --check foundations/part_map.md` warns. The differences prettier would make are in the glob lines around line 7 and the table around lines 219-238, not in lines this slice touched. Markdown is not in the prettier scope that the coding guidelines name, so this is noted, not fixed.

## Not checked

- The browser opening of `npm run drawings` (without `--build-only`) was not run end to end: no browser was opened, and the handoff does not ask for it. The serving is covered by the test, and the address print and the browser launch are the same code as the kitchen-sink copy. A manual run is still open.
- The full gate `npm test` was not run (the handoff says CI runs it on the pull request).

## Own-work check (section 3)

- Requirement: "anything outside that subdirectory and that directory is refused", and the server is reachable only on 127.0.0.1.
- Check: the four tests. Served page under `/rysunki/`; root, sibling directory and `/drawings/...` paths refused (400/403/404, no file content); raw and encoded traversal (`../`, `%2e%2e`, `%2E%2E%2F`, `..%2f`, `..%5c`) refused without the secret content; the server address is `127.0.0.1` and a connection on the computer's own non-loopback IPv4 address gets `ECONNREFUSED`.
- Showed: all pass on the implementation and the listen-all mutant is caught.

## Working copies

- No worktree or clone was made by this slice. The working directory is `.runs/executor-12/`, which holds only check logs. A temporary base copy of `part_map.md` made for a prettier comparison was removed (`.runs/executor-12/base-part-map.md`).

## Reaches beyond the dispatch

- Read whole: `guidelines/coding.md`, `guidelines/testing.md` (the trust-boundary table and the recipes), `guidelines/coding-node-script.md`, `.the-way/task-cycle/change/SKILL.md`, `.the-way/task-cycle/change/slice.md`, `scripts/kitchen-sink.mjs`, `scripts/drawings.mjs`.
- Read in part: `tests/http.test.mjs` lines 1-120; `tests/invariants/test_local_start_access.py` (module description and one class); `tests/invariants/test_application_build_drawings.py` (grep of its header and invariant lines only, plus the command it runs `npm run drawings -- --build-only`); `foundations/part_map.md` build-tools section.
- Not read: `.the-way/elements/part-map/skill/SKILL.md`; `.runs/task-cycles/strona-przegladu-rysunkow/spec.md` and `task.md` beyond the passages in the handoff (the handoff gives them word for word).

## Other places that state what changed

- Searched: `npm run drawings`, "drawings page", `dist/drawings`, `/rysunki` in all tracked files outside `.the-way`.
- Changed: `foundations/part_map.md` line 81, the build-tools description, now says the part serves the drawings page under `/rysunki/` on the developer's machine. This file is in my *Change*.
- Named, not changed (outside my *Change*):
  - `guidelines/testing.md`, the trust-boundary table (rows near the `scripts/kitchen-sink.mjs` row, around line 219): it has no row for `scripts/drawings.mjs`. The rule "every trust boundary of the part map has a written refusal rule and one permanent test" is met by the new test, but the guideline table does not name it. The orchestrator should decide whether that table is updated in this cycle.
  - `guidelines/testing.md`, the integration-test Files list (around line 435) does not list `tests/drawings-server.test.mjs`. The recipe lists files by name; the orchestrator decides.
  - `foundations/invariants.md:529` and `:609`, `foundations/decisions.md` D-600 Verification: they already state the page and the `drawings-server-access` rule; no change needed.
- Repeat of code (the handoff's decided choice, not merged): `openInBrowser` in `scripts/drawings.mjs` is a copy of the function of the same name in `scripts/kitchen-sink.mjs` (lines 84-98), with the same body. The server start is also similar but not identical (kitchen-sink listens inside the main block with `express.static` at the root). Per the spec, sharing would change the kitchen-sink file, its invariant and D-76 for about fifteen lines; so both copies stand. Named for the cycle's later joining.

## Defects left uncorrected

- None found in the touched code. The prettier differences in `foundations/part_map.md` (glob lines and the table) predate this slice.

## Searches not found or unclear

- None unresolved. The 12 s duration of the loopback/other-address test was not explained; no evidence of a fault.

## Choices

- Dynamic `import("express")` inside `serveDrawings` rather than a top-level import: a top-level import of a package would break the node-script rule that importing the file needs no `node_modules`. Cost if wrong: none found; the function is async, and the caller awaits it.
- `express.static` with its default dot-file handling, not a hand-written file server: express already serves the kitchen-sink page; the traversal refusals were tested directly against the real server, so the test would catch a weaker choice.
- Console output in English, matching the kitchen-sink script (developer output, not what the page shows).
