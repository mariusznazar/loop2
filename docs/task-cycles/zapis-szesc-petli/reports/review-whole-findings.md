# Findings of the review of the whole change, `774fc2376`

The reviewer's words: first the blocking findings (1, 2), then the Minor findings within the task (3, 4, 5 and 6).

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

## Completed reading

On the same head, `774fc2376`, after the first return:

- `guidelines/coding-browser-module.md`, read whole. Its rules on TypeScript and the DOM, names of content, Hooks, Effects, shared controls, a new screen and the page of all states are not reached by the four files of `src/browser/` in the range. That its table has no row for `src/browser/view/plain-save-fallback.ts` is no finding: the file itself allows a missing row for a file added after its last audit. Further finding: **finding 6, Minor**.
- `guidelines/styleguide-browser-view.md`, read whole (1460 lines). The change draws nothing: it touches no stylesheet, component, control, token, icon or sentence the player reads, so none of its rules is reached. No further finding.

No test was run for this part. The verdict stays FAIL by findings 1 and 2.

