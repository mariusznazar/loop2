**Status:** done

## Commits (from the reviewed head `774fc2376`, not pushed)

- `71f5e9ce8` fix: :lock: refuse a save with no session before its body is read
- `97fea38db` docs: :memo: say everywhere that the page reports a refused packed save

## Files changed (added / removed)

- `src/server/transport.ts` 10/1, `src/server/saved-game-routes.ts` 11/4
- `tests/http.test.mjs` 43/0, `tests/quality/test_function_and_file_size.py` 2/0
- `.claude/skills/loop2-deploy/SKILL.md` 3/2, `.agents/skills/loop2-deploy/SKILL.md` 3/2, `.agents/skills/loop2-deploy/references/troubleshooting.md` 5/0
- `foundations/decisions.md` 4/6, `foundations/part_map.md` 1/1
- `guidelines/coding-browser-module.md` 7/0, `guidelines/testing.md` 1/0

## Findings

1. **Fixed.** The `.agents/` copy of `troubleshooting.md` is the `.claude/` one byte for byte; `diff -r .claude/skills .agents/skills` shows nothing. `npm test -- tests/agent_workflow/test_loop2_deploy_skill.py` exit 0 (5 tests).
2. **Fixed.** `mutationGuards` takes `beforeBody`, which stands after the checks of the headers and before the body is read; the save route puts the session check there, so no session, a forged one and a blocked account's get 401 before a byte of the body is read. The handler still looks at the session once the body has come. The order comment is rewritten. New test in `tests/http.test.mjs` (headers and the start of a gzip body that never ends, three cookies): seen failing before the code, `npm test -- tests/http.test.mjs` exit 1 („no answer while the body is unfinished”), then exit 0. `reports/review-whole-hold-anonymous.mjs` after the fix: all 1000 requests answered, memory 84 to 110 MB (the plain 64 KiB column: 108 MB; before the fix 697 MB). A row for it stands in the trust boundaries of `guidelines/testing.md`.
   **Remaining, for the request to name:** a signed-in player can still hold the server's memory by keeping many unfinished saves open, each up to 512 KiB unpacked from under 1 KB sent; by the reviewer's numbers about 0.6 MB each, so several hundred at once pass the container's 512 MB. I added no bound: it needs a number and an answer for a refused second save that neither the task nor the foundation settles. An account is needed, and the operator can block it.
3. **Fixed in two of its three places, one part contested.** `foundations/part_map.md` (part browser-view) and both copies of the deploy skill now name the first refused packed save, with `SaveRefusal` and `GZIP_400`/`GZIP_415`. D-109 is **contested**: its third paragraph grants an authority („A visitor … may also report an error that no code of the page handled”) and does not say that the page reports nothing else; D-356 states what the page sends, and the route takes both kinds of line under the same guards and limit, so nothing the sentence says is false. Rewording it would also have the entry's long `tests:` description replaced and its parts checked anew, which is far beyond what a Minor finding asks.
4. **Fixed without changing an exception or a bound.** D-425 no longer says that `accountRoutes` is „the one function that registers the routes of the server”; the function, the file and the limits stand as they were. As the change touches a binding sentence, the entry's `tests:` description is replaced by the unchecked part, and two lines `decision:` stand at the control case of the size test. `npm test -- tests/quality/test_function_and_file_size.py` exit 0. The entry's change is `the cycle's`, for the human at the merge.
5. **Fixed.** The four faults of layout.
6. **Fixed.** `guidelines/coding-browser-module.md`, the example of the page, says that `note` writes and reports the refused packed save with no stop of the game and that the client of `withPlainSaveFallback` sends a save that fits plain again before the saver sees a failure.

## Parts and their checks

D-425 is the one entry whose binding sentences the fix alters:

- „A function holds at most 200 lines … a file at most 800” — the line `decision:` that stood.
- „The limit on a function covers every file that ESLint checks under D-29 …” — new line `decision:` at the control case.
- „Two exceptions stand whole over a threshold and no other does …” — new line `decision:` at the control case.
- „Adding an exception takes a human-accepted change”, and the run of its own apart from `eslint.config.mjs` — unchecked, named in *Verification* (no test can see a human's consent; the second had its pair of examples already, which stays).

No invariant is taken away. The refusal before the body alters no binding sentence.

## Checks (command, exit code)

Each as `npm test -- <file>` through the shared queue, exit 0: tests/http (105), transport (13), account-storage (98), owner-routes (13), view/own-save-server, browser/lost-answer (4), agent_workflow/test_loop2_deploy_skill.py, quality/test_function_and_file_size.py, quality/test_quality_invariants.py, quality/test_guideline_tables.py, invariants/test_cross_part_imports.py, invariants/test_account_server_express_http.py, invariants/test_loop2_api_error_route.py. `foundation_check.py` 0 errors, `check_instructions.py` 0 error, 0 warn; `npx eslint src tests` clean. The whole set was not run, and no CI has run on these commits. No walk (a fix of findings).

## Reaches beyond the dispatch

- `foundations/part_map.md` and `foundations/decisions.md` edited directly, not through the record skills: one clause each, and layout. The part map's change is `the cycle's`.
- One of my commands waited on the standard input and was stopped (`cat >` with no input); it left an empty `.runs/fix-test.py`, which I removed.

## Working copies

No worktree made. `.runs/fix/` held two helper scripts and logs, emptied.

## Other places that state what changed

- For the order of the checks of the save route: the order comment in `saved-game-routes.ts`, changed; the comment of `mutationGuards`, extended. D-104's „refused before mutation or password work” stays true; D-109's 401 without a session stays true.
- For the reported lines: searched for `no code (of the page|game) handled`, `nothing handled`, `uncaught`, `browser's report`, `browser-failure`, `nieobsłużon`, `nie obsłużył` outside `.the-way` and the tests. Changed: part map, deploy skill (both), `coding-browser-module.md`. Only named, true as they stand: D-109 (above), D-253 and D-323 (rules of errors no code handled), `src/browser/account-api.ts` („one line of the browser's last-resort handling”), `account-routes.ts` and `log-line.ts` comments („a failure no code of the game handled”, of the route's report — the same reading as D-109), the loop2-play skill (its line of an error nothing handled).

## Defects left uncorrected

none

## Unread material

none

## Searches not found or unclear

none

## Choices (rejected way, cost if wrong)

1. The session check goes into the guards as `beforeBody`. Rejected: taking the array `mutationGuards` returns apart by position in the route. Cost: one more option of the guards.
2. A save with no session and a broken body or wrong fields now gets 401, where it got 400 or 413; the reset route keeps its order. Rejected: none that meets the finding.
