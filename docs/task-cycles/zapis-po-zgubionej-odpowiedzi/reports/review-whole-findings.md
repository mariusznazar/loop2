# Findings for the fix — review of the whole change (PASS, Minor within the task)

No blocking finding. In the words of the reviewer, from `reports/review-whole-report.md`.

### Minor

1. **`src/browser/view/game-saver.ts:260` — the test for "no session" is repeated instead of merged.** `failure.kind === "refused" && failure.status === 401` is now written a third time; it already stands in `signedOut` of `src/browser/view/page-game-acts.ts:21` and in `src/browser/view/accounts-entry.ts:43`. If the client ever tells a missing session another way, three places must follow, and the saver missing it would turn an ended session into endless retries. The author names the repeat and its natural place, `src/browser/account-api.ts`, which all three can import. Within the task; no size threshold is involved. Evidence: `grep -rn "status === 401" src/browser`.
2. **`src/browser/view/game-saver.ts:9-12` — the module comment lists fewer failed saves than the code has.** It says that an exception before the request leaves and a rejected promise count as a failed save. Since this change an error on a save's answer, the comparison included, counts too. The comment of `brokenOff` and D-208 say so; the module comment, which a reader takes as the contract, does not. Within the task.
3. **`tests/http.test.mjs:4126` — a comment that is not true.** It says that another browser saves "a millisecond apart from every save sent here". The other save's time ends in `200`, while the saves sent end in `124` to `127`, so it is at least 73 ms apart. The test is valid; only the comment misleads. Within the task.
