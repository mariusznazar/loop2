Status: done

# Slice 17 — the saver carries the mark until a save is stored

## Commits

- `a1d1e44e` feat: :sparkles: mark every save request of a game built after a refused load with afterRefusedLoad until one is answered saved, and send no mark after it (branch `task/odrzucony-zapis-bez-utraty`, range from base `e1fba4b3`).

## Files changed

- `src/browser/view/game-saver.ts` — +13 / -1. New option `afterRefusedLoad?: boolean` beside `afterConflict`; a `marked` flag set from it; the mark is added to the submission of every `saveGame` call while `marked` is true (`...(marked ? { afterRefusedLoad: true } : {})`, so no key at all otherwise); `marked` is cleared in the branch of an answer `saved`, and nowhere else.
- `tests/view/game-saver.test.mjs` — +92. A new section "the mark of the first save after a refused load" with a helper `markedOf` and four cases:
  1. marks the first save and the retry after a failure, and sends no mark once a save is answered saved;
  2. a moment waiting behind the marked request is sent after its answer without the mark;
  3. marks the save before a logout while no save is stored, with the option alone and with `afterConflict` added;
  4. a saver with no option, or with `afterRefusedLoad: false`, sends no mark on any save, the retries included.

## Checks

- `npm test -- tests/view/game-saver.test.mjs` run BEFORE the code (new cases written first): exit 1; 27 pass, 2 fail, both the mark cases ("marks its first save ..." at the first `deepStrictEqual` on sent[0], and "marks the save before a logout ..." at sent[0]). Failures are assertion failures for the expected reason (missing field), not a missing module.
- `npm test -- tests/view/game-saver.test.mjs` AFTER the code: exit 0; tests 29, pass 29, fail 0. The two guard cases (moment after the answer, no mark without the option) passed already before the code, as guards, and still pass.
- `python -B .the-way/elements/common/foundation_check.py`, run because the test file carries `decision:` lines: first run exit 1 (one error: the quotation of D-204 "a marked save sent with ..." stood in Verification, not in a binding sentence); second run exit 1 (the quotation did not begin a sentence); final run exit 0, "0 errors". No D-399, D-386 or `over-limit-game-state` error appeared on this run.
- `npx prettier --check src/browser/view/game-saver.ts tests/view/game-saver.test.mjs`: exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py` (not in my Checks; run to see the size rule on the grown function): exit 0, 2 tests OK. My own count: `createGameSaver` is 171 code lines (without blank lines and comments; 165 at base), under the 200 threshold; the file is 316 lines under 800.
- Not run: the full gate `npm test` without a file (held back by the handoff); the mutation tool (the guideline for `browser-view` runs it only for listed parts; this part is not in the mutation list, and the cycle's review runs it if at all).

## Own-work check (section 3)

- Requirement (Choice 2, word for word in the slice): the saver sends `afterRefusedLoad: true` with every save request until one is answered `saved`, and with none after it; no mark without the option.
- Check: the four cases above, each with a deepStrictEqual on the whole submission (so an extra key or a missing key fails). Mental mutations: (a) not clearing `marked` on `saved` fails case 1 at sent[2]; (b) marking only the first request and not the retry fails case 1 at sent[1]; (c) marking the moment queued behind the marked request fails case 2; (d) marking always fails case 4; (e) the logout path not reading `marked` fails case 3. These mutations were reasoned, not run.
- Result: green after the change; the check did not fail and then pass on rerun, so no rerun pair to report.

## Other places that state what changed

- Searched the repository (excluding `.runs` and `.the-way`) for `afterRefusedLoad` in the foundation markdown and the plan: the statement of the mark already sits in the foundation entries D-204 (body of the first save) and D-206 (the server keeps the previous save); nothing else states the saver's requests. Nothing changed outside my *Change*. Result: none beyond the foundation entries already written in commit 872fcaaf.
- Searched for `afterConflict` in `src` and `tests` (not in `.md`): the wiring of the option through `app.ts`, `game-view.ts`, `page-places.ts` is not in this slice; `game-view.ts:232` maps `afterConflict` to `afterRefusedSave` on its own, a name that is not the saver's option. Named only, not changed: the wiring of `afterRefusedLoad` into the state store, the game view and `app.ts` is for a later slice; the plan's lines 621 and 638 (grep hits, not read whole) describe it. Nothing here changed.

## Reaches beyond the dispatch

- `src/browser/account-api.ts` lines 116-128 (the `SavedGameSubmission` type, read to confirm the field name and its doc comment, from Slice 16).
- `foundations/decisions.md` D-204 (lines 3871-3895, body and Verification) and D-206 (line 4350-4352 read by search only) — the D-204 text is what the cases quote; D-209 (heading and first paragraph, 4140-4152) to confirm the conflict sentence.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md`, by grep for `afterRefusedLoad` only: lines 491, 527-528, 570-573, 599-602, 621, 638, 642, 699-701 (Choice 1 and Choice 2 of the plan). Read to understand Choice 2's wording; the slice's own section was the instruction. (The grep also showed the lines 599-602, 621 and 638 the slice names.)
- `guidelines/styleguide-browser-view.md` read lines 1-1215 of 1763 (partial; see Unread material).
- `src/browser/view/app.ts`, `game-view.ts`, `page-places.ts` — grep for `afterConflict` only, for the wiring that is not mine.

## Working copies

- No working copy of the repository or of a file was made in `.runs/executor-17/` or elsewhere. During the work I wrote a copy of the base `game-saver.ts` (from `git show e1fba4b3:...`) to the session scratch directory to count lines, plus run logs; all of them were deleted before this report (scratch directory now holds only files that were there before the work).

## Unread material

- `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`: read only lines 126-160 (the entries of D-206 and D-204 and the row-5 / row-7 notes) and grep hits; not read whole. Its item for D-213 (rows 1, 7 and 9) was not read — the slice names row 7 and I could not settle from it which entry the row names (see Searches).
- `foundations/decisions.md` D-209: read the heading and first paragraph only; its *Verification* and the rest not read.
- `guidelines/styleguide-browser-view.md`: read lines 1-1215 of 1763. Lines 1216-1763 not read. The slice changes no style, scene or screen, so the unread part concerns the visual rules; I judged them not applicable to a TypeScript change with no screen, but say so openly as a gap in the reading the slice named.
- `guidelines/coding-saved-game.md` and `guidelines/coding-browser-module.md`: coding-browser-module read whole; coding-saved-game not named by my slice, not read.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md` line 29: read (the To do item 1 it cites, D-209 paragraph); the Settlements section of the task not read beyond the row 5 text the handoff copied.

## Searches not found or unclear

- "Foundation entries, row 7": the slice says D-206 is what row 7 writes, but the foundation report labels D-206 as row 5, and D-213 as rows 1, 7 and 9. I could not settle which row-7 entry the slice means; the mark itself is stated in D-204 (body) and D-206 (the server's keeping of the previous save), so I quoted D-204, whose binding sentence the foundation check accepts. The orchestrator should confirm the row mapping.
- The `decision:` lines of the four cases quote D-204; I did not find a sentence of D-209 or D-208 that states "until one is answered saved" in binding form, so no case cites them for the clearing rule. The clearing rule rests on the slice's Goal, which says it word for word.

## Choices made

- The mark is added as an inline spread only while `marked` is true, so an unmarked request carries no key at all (the foundation says a body of the three fields alone is read as unmarked; a `false` value would be a fourth field the server does not expect in the unmarked case). Rejected: `afterRefusedLoad: false` always, since it would put a key into every save and make case 4 need a different oracle. Cost if wrong: none found; the server treats a missing field as `false`.
- `afterRefusedLoad` is independent of `afterConflict`: the mark is set by its own option only (the slice says "beside `afterConflict`"), so a caller wanting the mark after a conflict passes both. Rejected: deriving the mark from `afterConflict`, which would hide the case of the kept unsaved state (D-211) that is refused without a conflict. Cost if wrong: a caller that passes only `afterConflict` sends no mark; the wiring slice must pass both.

## Problems observed

- None in the product. The first foundation-check run flagged my own quotation (not a product defect); fixed in the test.
