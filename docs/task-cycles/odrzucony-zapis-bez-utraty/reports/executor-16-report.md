Status: done

# Slice 16 report — the account client sends the mark and checks answers with the shared functions

## Commits

- `e1fba4b3` feat: :sparkles: send the mark of the first save after a refused load beside the three fields only where it is true, and read the server's answers with the shared checking functions, an inherited key taken as no success
- Range from the slice base `48fe1e45`: one commit, on branch `task/odrzucony-zapis-bez-utraty`. Author email on the commit: `mariusznn@gmail.com` (the address the repo's remote rule gives).

## Files changed

- `src/browser/account-api.ts`: +60 / -48
- `tests/account-api.test.mjs`: +96 / -0 (two new cases, placed before the previous-save block)

## What changed

- `SavedGameSubmission` gets the optional `afterRefusedLoad?: boolean`.
- `saveGame` sends `afterRefusedLoad: true` beside `version`, `basedOn` and `game` only when the submission holds `true`. An unmarked save, or one with `false`, sends exactly the three fields (Choice 1).
- The local `hasExactKeys` (the `key in value` version that let an inherited key pass) and the local `isGameObject` are removed. The client now imports `hasExactKeys`, `isPlainObject`, `listWithoutHoles` and `ownData` from `src/browser/sim/document-checks.ts`.
- `objectOf`, `refusal`, `panelAccountOf`, `panelAccountsOf` and the saved-game readers use `isPlainObject` / `hasExactKeys` from the shared file. Every field read of an answer goes through a small `fieldOf` helper built on `ownData`, so a key that is only inherited gives `undefined`. That covers `accountOfBody` (which had no exact-key check), `confirmationMessage`, `code`/`error`, `role`, and the save and previous-save fields.
- `panelAccountsOf` takes its list through `listWithoutHoles`, replacing `Array.isArray` and the loop over an unchecked value.

## Tests written first

Two new cases in `tests/account-api.test.mjs`:

1. `saveGame sends the mark of the first save after a refused load beside the three fields, and nothing for an unmarked save` — decision line quotes the D-204 sentence on `afterRefusedLoad`. Checks the key set of the sent body for a marked save, a save with `false`, and a plain save.
2. `an answer is no success when a key it must hold is only inherited, and an own __proto__ key counts as a key` — decision line quotes the D-117 sentence on own success. A helper `withInheritedKey` defines a non-enumerable property on `Object.prototype` for the duration of one call and deletes it in `finally`. Three checks: an inherited `version` in a load answer is `unexpected`; an inherited `id` in a login answer is `unexpected`; an inherited `role` of `owner` in a login answer gives `role: "player"`. Also a save answer with an own `__proto__` key next to `revision` is `unexpected`.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/account-api.test.mjs` on the base, before any edit | 0 | 39 pass, 0 fail (baseline) |
| `npm test -- tests/account-api.test.mjs` with the two new cases, before the product change | 1 | 39 pass, 2 fail. The marked-save case fails with the sent keys lacking `afterRefusedLoad`; the inherited-key case fails at the inherited `version` check (`true !== false`). Both fail for the expected reason. Output: `a scratch directory of the session, removed` |
| `npm test -- tests/account-api.test.mjs` after the change | 0 | 41 pass, 0 fail |
| `npm test -- tests/invariants/test_cross_part_imports.py` after the change | 0 | Ran 10 tests, OK |
| `python -B .the-way/elements/common/foundation_check.py` after the change | 0 | `0 errors` |
| `npm run build` after the change | 0 | build ran; the TypeScript compiled |
| `npx prettier --check src/browser/account-api.ts tests/account-api.test.mjs` | 0 | Prettier style |
| `npx eslint src/browser/account-api.ts tests/account-api.test.mjs` | 0 | no findings |

The full gate (`npm test` without a file) was not run; the handoff holds it back.

Invariant tests: `account-client-outcomes` and `saved-state-http-exchange` both have their new case seen failing (the red run above), and the green run after the change.

## Own-work check

- Requirement most likely unmet: (a) the client sends the mark only where the submission holds it `true`, and (b) no answer field is read through an inherited key, every expected key is own, and the client keeps no own copy of a shared check.
- Check: the two new cases above, and a read of the diff for any remaining local copy of a shared check (`Array.isArray`, `isGameObject`, `Record<string, unknown>` casts, local `hasExactKeys`), which found none in `account-api.ts`.
- Result: (a) the key-set assertion in case 1 fails for an always-sent or dropped mark; the red run showed the drop, and an always-sent mark would fail the `false` and plain cases. (b) case 2 failed on the base code for the inherited `version` and is green now. No copy of a shared check remains.

Mutation reasoning (not run): removing the `fieldOf` own-read from `accountOfBody` would reintroduce the inherited `id` and `role` cases; restoring `key in value` in `hasExactKeys` is covered by the document-checks shared tests and by case 2. Removing `listWithoutHoles` for the accounts list is not observable through JSON, which never yields arrays with extra own keys or holes, so no client-side case can catch that removal; the shared file's own test covers it.

## Other places that state what changed

Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -n "hasExactKeys|isGameObject|afterRefusedLoad"`, plus a read of the `saveGame` and `SavedGameSubmission` doc comments in `account-api.ts`.

- Found and unchanged: `guidelines/coding.md:330-344` (the rule "Checking a document from outside" already names the four shared functions and the rule for copies; the client now follows it, nothing to change).
- Found and unchanged: `foundations/decisions.md:3871-3897` (D-204, the decision the new quote comes from; not my change).
- Found and unchanged: `tests/http.test.mjs:4741, 4835` (D-204 quotes in the server's tests; the server side is Slices 14 and 15).
- Found and unchanged: `src/server/account-routes.ts:188-217, 538` (server read of the mark, Slice 14).
- Found and unchanged: `src/browser/sim/saved-game.ts:20, 158` and `src/browser/sim/previous-programs.ts:4, 175` (use the shared `hasExactKeys`; Slices 5 and 9 territory, not mine).
- Changed by me: the `SavedGameSubmission` interface doc (new field) and the `saveGame` body in `src/browser/account-api.ts`.
- Named and not changed: the `AccountClient.saveGame` interface comment ("PUT /api/saved-game: replaces the saved game state, sent with `keepalive`") does not state the body's fields, so it is left as it is.
- Repeats of shared code: none; the local copies in `account-api.ts` were removed, not repeated.

## Walkthrough

No user-visible change: no screen sets `afterRefusedLoad` in this slice (the search shows no caller in `src/browser/` other than `account-api.ts`), and the client's answers to the running game are unchanged for every answer the server gives. So `walkthrough.md` was not applied and no walk was run.

## Working copies

None made. `.runs/executor-16/` does not exist. The run logs (`base-run.txt`, `red-run.txt`, `green-run.txt`, `build.txt`, `cross.txt`, `fc.txt`) are in the session scratchpad `a scratch directory of the session, removed`; they are output logs, not working copies, and were kept for the orchestrator to read.

## Choices made

- Read each answer field with `ownData` (through `fieldOf`), not by destructuring. Rejected: keep destructuring and rely on `hasExactKeys` alone; that covers only the readers with an exact-key check, and `accountOfBody`, `role`, `confirmationMessage` and `code`/`error` have none. Cost if wrong: an inherited value would be taken as an answer's own field. Not observable through JSON, only under a polluted prototype.
- `listWithoutHoles` replaces `Array.isArray` on the accounts list. Rejected: keep the local check; coding.md's rule forbids a copy of a shared function. Cost: none for JSON input.
- The inherited-key case mutates `Object.prototype` for one call and restores it in `finally`. Rejected: an object passed to the client directly; the client only sees parsed JSON, so no other way reaches an inherited key. Cost: if the process dies inside the call, the key stays on the prototype for the rest of that test file's run.
- Commit type `feat:` (the mark is new behaviour), the rest of the commit is the shared-check reading.

## Problems observed

None in the product code. The first commit attempt was blocked once by the rules hook that shows the git rules on first use; the same command, unchanged, went through on the repeat.

## Unread material

- `guidelines/styleguide-browser-view.md` (174 KB): named by the handoff, not read. It governs styles and screens; this slice touches no screen, stylesheet or token.
- `guidelines/testing.md`: read lines 1–160 of 451. Not read: lines 161–451 (the rest of Trust boundaries, AI in tests, Mutation testing, Flaky tests, Tests on a document imitation, Test files in the gate, Recipes, Not tested on purpose, Examples, Where in code).
- `guidelines/coding.md`, `guidelines/coding-browser-api-client.md` and `src/browser/AGENTS.md`: read whole.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:33`: named by the handoff, not read; the slice's section carries the wording the change needs.
- `foundations/decisions.md`: D-117 (669–683) and D-204 (3871–3897) read; D-206 not read (named only by D-204's text).
- `foundations/invariants.md`: `account-client-requests`, `account-client-outcomes` (828–847) and `saved-state-http-exchange` (1038–1047) read.
- `foundations/part_map.md`: lines 1–40 read; the rest not read.
- `reports/foundation-report.md`: rows 8 (lines 143–153) read; row 12 is in plan.md (lines 70–90 and the row lists), not in that report.
- `plan.md`: my section, the Choice 4 passage (lines 70–90 and 702) and the row lists (lines 28–29, 672, 689) read. The rest not read.
- `tests/account-api.test.mjs`: lines 1–135 and 650–900 plus my additions read; the rest of the file (for example lines 135–650 and 900–1659) not read.
- `src/browser/sim/document-checks.ts`: read whole.
- `walkthrough.md`: not read; see Walkthrough.

## Searches not found or unclear

none
