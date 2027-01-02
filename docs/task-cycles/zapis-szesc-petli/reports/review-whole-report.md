FAIL 774fc2376d3b8b29b4a2adaeeb49c358bb86f242

Range reviewed: `7978253b1..774fc2376`, the whole change. No plan and no slices, so no finding names a slice.

## Critical

none

## Important

### 1. The copy of the deploy skill under `.agents/` was not changed, and a permanent test fails

- **Place:** `.agents/skills/loop2-deploy/references/troubleshooting.md` (section "Rollback and the accounts"), against `.claude/skills/loop2-deploy/references/troubleshooting.md:155-159`.
- **What is wrong:** the change adds five lines on the packed game to the copy under `.claude/` only. The repository keeps two tracked copies of this skill that have to be byte-identical.
- **Why it matters:** the full set of tests is red on this commit, so the request cannot pass CI. An agent that reads the skill from `.agents/` learns nothing of what a rollback does to accounts with a game over 64 KiB (point 14 of the task).
- **Evidence:** `npm test -- tests/agent_workflow/test_loop2_deploy_skill.py`, exit 1: `test_both_copies_are_byte_identical` fails for `references/troubleshooting.md`. `git diff --no-index --stat .claude/skills .agents/skills` names this one file, 5 lines. The author's report does not list this test among those run or left unrun.
- **Required outcome:** both copies identical, the test passes.

### 2. Anyone without a session can make the server hold over 500 KB with under 1 KB sent, enough to exhaust the container's memory

- **Place:** `src/server/saved-game-routes.ts:95-103` (the guards that read and unpack the body stand on the route before the handler, whose `signedInAccount` is the first look at the session); `src/server/transport.ts:89-91`. This is "Choices" item 2 of the author's report.
- **What is wrong:** the save route reads and unpacks up to 512 KiB for a request with no session at all. The `Origin` header is no barrier to a client that is not a browser. A request that sends a short gzip part unpacking to just under the limit, and then does not end, keeps the unpacked bytes in the server's memory while it stays open. The limit on unpacked bytes does not stop it, since it is never passed.
- **Why it matters:** the application's container has `mem_limit: 512m` (`compose.yaml:60`) and is the one process that serves the game to everybody. Before the change a request could hold at most 64 KiB, and the sender had to send all of it.
- **Evidence:** `reports/review-whole-hold-anonymous.mjs`, run from the worktree's root against the whole built server (`createApp` with a real account runtime, `cloudflare-tunnel` mode, no cookie). Memory of the server process:

  | Requests held open | Packed, 748 bytes sent each | Plain 64 KiB, the most before the change |
  |---|---|---|
  | at start | 85 MB | 85 MB |
  | 200 | 208 MB | 102 MB |
  | 500 | 393 MB | 128 MB |
  | 1000 | 697 MB | 173 MB |

  None was answered or refused. So about 0.7 MB of traffic passes the container's limit, where the same number of requests before the change held about 90 MB and cost 65 MB of traffic.
- **Not verified:** whether Cloudflare holds back a request body that has not ended. Nothing in the foundation says that it does, so the server cannot rest on it. The process being killed in the container was not tried; the memory was measured outside one.
- **Required outcome:** a request without a valid session does not make the server read and unpack up to 512 KiB. The session is already loaded before the routes (`src/server/app.ts`), so the save route can refuse with 401 after the check of the headers and before the body is read. A test of the refusal belongs to it, because this is the trust boundary of `src/server/`. The order comment at `src/server/saved-game-routes.ts:124-128` then changes too. What remains is a player with an account, whose number of concurrent saves the change may bound or name as accepted.

## Minor

### 3. Three places still say that the browser reports only an error that nothing handled

- **Places:** `foundations/part_map.md:5` ("reports to that server each distinct line its last-resort handling writes for an error nothing handled"); `.claude/skills/loop2-deploy/SKILL.md:342-345` and its copy under `.agents/`; `foundations/decisions.md:3004` (D-109, "may also report an error that no code of the page handled").
- **What is wrong:** since this change the page also reports the first refused packed save (D-356, `SaveRefusal`, `GZIP_400` or `GZIP_415`).
- **Why it matters:** after a rollback every open tab sends such a line, and the operator's agent reads in the skill that a browser line means a broken page.
- **Evidence:** search for `error no code`, `error that no code`, `error nothing handled`. The author's search covered the limits and the compression, not the changed rule of D-356.

### 4. D-425 calls `accountRoutes` the one function that registers the server's routes

- **Place:** `foundations/decisions.md`, D-425, second paragraph, against `src/server/saved-game-routes.ts` and `src/server/app.ts:97-99`.
- **What is wrong:** the save routes are now registered by `savedGameRoutes`. `ownerRoutes` already made the sentence inexact before this change; the change widens the gap. The exception itself is still needed: the function has 375 lines with comments and blanks, and the size test passes.
- **Evidence:** the author names this under "Only named, still true", which it is not. A change of the exceptions of D-425 takes a human's consent, so correcting the sentence is for the orchestrator to place.

### 5. Small faults of layout in the changed text

- `foundations/decisions.md`, D-207: a trailing space after "goes on (D-97).".
- `foundations/decisions.md`, D-208, *Rejected*: two spaces where the removed way stood ("reaching the threshold;  the exception").
- `foundations/decisions.md`, D-1700: a doubled blank line before and after the entry.
- `src/server/saved-game-routes.ts:125`: a comment line not wrapped like those around it.

### 6. The example of the page in the browser-module guideline does not know the refused packed save

Added in the completed reading.

- **Place:** `guidelines/coding-browser-module.md:514-529` and `:538-540` (example "Gra na stronie i odpowiedzi serwera"), against `src/browser/view/last-resort.ts` (`note`) and `src/browser/view/app.ts:568-575`.
- **What is wrong:** the example names as the source of the line `uncaught kind=…` and of `reportBrowserFailure` only an error that no code of the game handled, and ties it to `halt()` and the sentence of the failure. Since this change `app.ts` also writes and sends such a line through `note` for the first refused packed save, and the game goes on. The sentences on saves do not say that the page's client sends a refused packed save again as plain JSON before the saver sees a failure. The change did not touch this file.
- **Why it matters:** an agent that changes `last-resort.ts` or `startApp` by this example would take every line for a stopped game. The comments of both modules and D-356 say it right, so nothing in the product is wrong.
- **Evidence:** both files read against the diff. It has the same root as finding 3 (the changed rule of D-356), in another document.

## Out of scope

none

## The author's "Choices" left to this review

- **Item 2** (512 KiB read before the session): finding 2.
- **Item 3** (no separate limit on the packed bytes on the wire): accepted, no finding. Measured with `reports/review-whole-crafted-gzip.mjs`: 100 MB of empty gzip members cost about 1.1 s of processor time, 100 MB of empty stored blocks 0.7 s, a header name of 100 MB 0.4 s, against 0.14 s for 100 MB of plain body refused; memory did not grow with the length. The sender pays for every byte, so the gain over a plain oversized body is about sevenfold at most. A fix of finding 2 closes it to callers without a session too.

Other crafted input at the boundary, all refused or bounded: a 200 MB body packed small 413; not gzip, corrupt, cut, garbage or a broken second member after a good one, and an unknown method in the header 400 (`Z_DATA_ERROR` or `Z_BUF_ERROR`, both mapped by `unreadableSave`); an empty gzip ends as `entity.verify.failed`, which `app.ts` answers with 400; 262 000 nested arrays 400, no crash; br, deflate, doubled and listed encodings 415 (tests).

## The task, point by point

- Points 1 to 12: met by the code and held by tests I read and ran. The fallback raises the revision once; over 64 KiB there is no second send.
- Point 13: the lasting part is held by the new test in `tests/http.test.mjs` (string in the column, schema version 6). The one trial on the old build is the author's; I read its probe's result and did not repeat it.
- Point 14: met in one of the two copies (finding 1).
- Point 15: the author's trial in Chromium and Firefox; not repeated.
- Acceptance criteria: plain JSON still taken, shape and version of the save untouched (no file of `src/browser/sim/` in the range).
- *Settlements to record*: rows 1 to 5 stand in D-104, D-207, D-204, D-1700 and D-356 and say what the code does. Nothing invented was found against the task's sources.
- Reserved choice: fflate is settled by the task (question 1).
- Code made for a test's input: none found.
- The author's walk: its judgment that the change alters behaviour a user sees is right, and its cases follow from the task. Unchecked cases carry a reason.

## The structure of the code

- `change_file_sizes.py`: 27 files, +820 lines. `src/server/account-routes.ts` 950 to 701; new `saved-game-routes.ts` 229, `route-answers.ts` 86, `saved-game-text.ts` 34, `plain-save-fallback.ts` 38; `account-api.ts` 675 to 716; `app.ts` of the view 632 to 640.
- `tests/quality/test_function_and_file_size.py` on the head: exit 0, nothing named, so the base was not run.
- The move of the save routes goes along parts that change on their own, with imports moved in the same commit; the moved functions are unchanged in the diff. No dead code and no repeated code found.

## Declined to judge

- A burst of `SaveRefusal` reports after a rollback may use the 30 reports of an hour and raise a message to the operator: the task chose this report (question 5), and D-356 bounds it.
- Whether Cloudflare hands the server a packed body unchanged: the task leaves it to a trial after the merge (question 4).

## Parts neither checked nor named

none. The descriptions `tests:` removed from *Verification* of D-104, D-204 and D-356 follow the template. The second violating example removed from D-204 (a field of its own in the body) is held by the test "each malformed save body is a 400 that stores nothing" in `tests/http.test.mjs`, which refuses an extra field. The author's report says that the pairs of D-204 are the ones the entry held; that is inexact, but leaves no gap.

Changed invariant: `account-mutation-request-guards` (a gzip body of the save route excepted). Its tests in `tests/transport.test.mjs` and `tests/http.test.mjs` were changed with it and hold it.

## Checks the product gives this review

- Mutation testing (`guidelines/testing.md`, "Mutation testing"): not run. It is due where a change touches the game's rules in `simulation`, and this one touches no file of `src/browser/sim/`.
- Review of a boundary that stands on someone else's configuration: none of those files is in the range.
- `src/server/` in the table of boundaries, the transport gate before the routes and the refusal before password work: run by reading; `savedGameRoutes` puts `accountPrelude` before its three routes.
- Lower test for a bug, source of expected values, changed tests: run by reading. The changed expectations (415 to accepted gzip, 64 to 512 KiB) follow from D-104.

## Checks run

- `git rev-parse HEAD`: the given head; `git status --short`: clean before and after.
- `git -C .the-way rev-parse HEAD`: the pinned commit.
- `npm test -- tests/agent_workflow/test_loop2_deploy_skill.py`: **exit 1** (finding 1).
- `npm test -- <file>`, exit 0: `tests/http.test.mjs` (104 pass), `tests/transport.test.mjs` (13), `tests/account-api.test.mjs` (41), `tests/view/save-compression.test.mjs` (7), `tests/view/uncaught-failure.test.mjs` (20), `tests/agent_workflow/test_loop2_play_skill.py` (8), `tests/quality/test_function_and_file_size.py` (2), `tests/quality/test_guideline_tables.py` (2).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 error, 0 warn.
- `node .runs/task-cycles/zapis-szesc-petli/reports/review-whole-hold-anonymous.mjs`: finding 2.
- `node .runs/task-cycles/zapis-szesc-petli/reports/review-whole-crafted-gzip.mjs`: the crafted bodies above.

Not run: the whole set, `tests/sim` and `tests/view` whole (rule of this computer; CI runs them); a real browser, Firefox, Safari and the old build (the author's trials stand, read only); `tests/browser/lost-answer.test.mjs` (read, not run).

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `node_modules/body-parser/lib/read.js` and `raw-body/index.js`: how the body is unpacked and when its limit applies.
- `compose.yaml`: the memory limit of the container, for finding 2.
- `.claude/skills/loop2-play/SKILL.md` (the part that sends a save) and `.claude/skills/loop2-deploy/SKILL.md` (the browser's report): other places that state what changed.

## Working copies

- `.runs/review-whole/head`, a worktree of the head: removed with `git worktree remove --force` and `git worktree prune`. It was never built, since it had no `node_modules`; the probes ran against `dist/` of the task's worktree, built there by `npm test`.
- `.runs/review-whole/` (index of decisions, logs, probes): removed. The two probes stay in `reports/`.

## Completed reading

On the same head, `774fc2376`, after the first return:

- `guidelines/coding-browser-module.md`, read whole. Its rules on TypeScript and the DOM, names of content, Hooks, Effects, shared controls, a new screen and the page of all states are not reached by the four files of `src/browser/` in the range. That its table has no row for `src/browser/view/plain-save-fallback.ts` is no finding: the file itself allows a missing row for a file added after its last audit. Further finding: **finding 6, Minor**.
- `guidelines/styleguide-browser-view.md`, read whole (1460 lines). The change draws nothing: it touches no stylesheet, component, control, token, icon or sentence the player reads, so none of its rules is reached. No further finding.

No test was run for this part. The verdict stays FAIL by findings 1 and 2.

## Unread material

- Decisions of the index read whole: 10 (D-07, D-104, D-112, D-117, D-204, D-207, D-208, D-356, D-425, D-1700). The binding sentences of the other listed decisions were read in the index. D-399 and D-230 bear on the change and were read in part: D-399 but for its pair of examples, D-230 in its binding sentences and the first lines of its fields.
- Guidelines read whole: `coding.md`, `coding-http-application.md`, `coding-browser-api-client.md`, `testing.md`, and in the completed reading `coding-browser-module.md` and `styleguide-browser-view.md`. None is left unread in part.
- The rest of `foundations/invariants.md` and `foundations/glossary.md`: only the eight invariants and the terms on saves the change reaches.

## Searches not found or unclear

- No fact in the foundation says whether the Cloudflare tunnel buffers a request body before it hands it on (finding 2).
