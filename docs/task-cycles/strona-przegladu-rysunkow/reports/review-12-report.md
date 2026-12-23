PASS 084de9abe9206e7c759803890f5726d17086c6f1

# Review of slice 12 "the page is served on this computer alone" (aa46bc12..084de9ab)

No blocking finding. The server does what `drawings-server-access` says: it listens on 127.0.0.1 alone and no crafted request reached a file outside `dist/drawings/`. The part-map change agrees with the part-map template (trust boundary: a file that takes in data from the network; the test stands in *Files* of the part it tests; no new dependency between parts; the external context already has "HTTP clients").

## Critical / Important

None.

## Minor

1. `tests/drawings-server.test.mjs:110-124` - no way out of the directory leads to the sibling `drawings-sibling/`. The fixture creates it, but the only request for it is `/drawings-sibling/index.html`, which is not a way out. A server that guards the directory with a string prefix (`file.startsWith(root)`) serves the sibling through `/rysunki/..%2fdrawings-sibling/index.html` and passes all four tests. Evidence: `reports/review-12-mutant-server.mjs` put as `scripts/drawings.mjs` beside a copy of the test (`<dir>/scripts/drawings.mjs`, `<dir>/tests/drawings-server.test.mjs`), `node --test <dir>/tests/drawings-server.test.mjs` gave 4 pass, exit 0. The real server (`express.static`) is not affected. One more path in the list, with the sibling marker in the body check, closes it.

2. `guidelines/testing.md` does not follow the new boundary: the table "Granica z mapy" (rows at `scripts/kitchen-sink.mjs` / `scripts/local-start.mjs`) has no row for `scripts/drawings.mjs`, the *Invariant* line of "Trust boundaries" lacks `drawings-server-access`, the integration-test *Files* list lacks `tests/drawings-server.test.mjs`, and *Where in code* lists neither. The rule itself (a refusal rule and a permanent test for every boundary) is met. The file is outside the slice's *Change*; the slice is the one that put the boundary into the map, so it is within the task. The executor named it too.

3. `tests/drawings-server.test.mjs:136-150` - the last test fails on a computer with no non-loopback IPv4 address (offline), by its precondition, and tries the addresses one after another (about 12 s here, about 2 s per refused address on Windows against a 3 s deadline). Trying them side by side would shorten it.

## Declined to judge

- The server does not check `Host` (a foreign `Host` gets 200), so a DNS-rebinding page that guessed the port could read the drawings: neither the spec, D-600 nor the invariant asks for it, and the content is the page itself.
- `/RYSUNKI/...` and `/rysunki/index.html::$DATA` answer 200: both give the same file inside the served directory.
- `openInBrowser` repeats the function of `scripts/kitchen-sink.mjs`: the spec rejects sharing.

## Checks

- `npm test -- tests/drawings-server.test.mjs` - exit 0, 4 pass.
- `npm test -- tests/invariants/test_application_build_drawings.py` - exit 0, 9 tests OK.
- `npm test -- tests/invariants/test_node_script_rules.py` - exit 0 (1 expected failure, the standing violation).
- `python -B .the-way/elements/common/foundation_check.py` - exit 0, 0 errors.
- `npx eslint` and `npx prettier --check` on `scripts/drawings.mjs`, `tests/drawings-server.test.mjs` - exit 0.
- `git diff --check aa46bc12..084de9ab` - exit 0. Author of both commits is the address the branch's history uses.
- Crafted requests over a raw socket against `serveDrawings("dist/drawings")` (`reports/review-12-probe.mjs`, run from a directory two levels below the worktree root with the worktree root as cwd): `..` raw, `%2e%2e`, `%2f`, `%5c`, backslashes, double and overlong encoding, `%00`, bad encoding, `CON`/`NUL`/`COM1`, drive letter, UNC, absolute-form target - all 404, no file outside the directory; `/` and `//rysunki` 404; `/rysunki` and `/rysunki/sprites` redirect (301) to the same path with a slash; POST, PUT, DELETE 404; no directory listing.
- The command without `--build-only`, end to end, started from a script with an empty `PATH` so that no browser could be launched (and the failed launch is shown not to stop it): printed `http://127.0.0.1:63382/rysunki/`; the page, `drawings.js`, `tokens.css`, `styles.css`, `drawings.css`, `variants.json`, `three-LICENSE.txt` answered 200. This worktree stands under `.runs/`, so a dot directory above the served one does not break serving.
- Unverified: the opening in a real browser (no browser was opened); the launch code is the same as in `scripts/kitchen-sink.mjs`. The full `npm test` was not run.
- Changed invariant test: `tests/drawings-server.test.mjs` is new (`drawings-server-access`); no existing test changed.

## Reaches beyond the dispatch

- `.the-way/elements/part-map/template.md`, `skill/write.md`, `skill/decide_entry.md` - to judge the map change by the skill.
- `foundations/part_map.md` outside build-tools (browser-view, external context, grep for the page) - same.
- `guidelines/testing.md` was read whole, as the slice names it.

## Working copies

`.runs/review-12/` of the worktree (probe, end-to-end script, test logs, a directory with the weaker server and a copy of the test): removed. No worktree or clone. Kept beside this report: `review-12-probe.mjs`, `review-12-mutant-server.mjs`. The end-to-end run and the tests rebuilt the ignored `dist/` of the worktree.

## Unread material

- `tests/http.test.mjs`: read lines 1-120, as named. `foundations/part_map.md`: the parts named above, not the whole file.

## Searches not found or unclear

none
