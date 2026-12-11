# Executor report, slice 11: „Cofnij” on the screen Postać, „Kup” greyed above a tier

**Status:** done with concerns (the concerns are listed under "Checks not run or left open" and "Searches not found or unclear").

**Commits:** `a253b64d` (the change) and `60801d3a` (the repair: one entry-level test, see "Own-work check") on `task/specjalizacja-w-drzewach`, on top of `2711b13d`. The worktree is clean.

## What changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/character-trees.tsx` | 21 | 6 |
| `src/browser/view/character-screen.tsx` | 6 | 1 |
| `src/browser/view/character-entry.ts` | 7 | 1 |
| `guidelines/styleguide-browser-view.md` | 8 | 3 |
| `tests/view/character-screen.test.mjs` | 112 | 1 |

Total: 154 lines added, 12 removed, in 5 files, one commit.

What the change does:
- Each branch of an open tree has a second shared button „Cofnij” beside „Kup”, with the accessible name „Cofnij: {nazwa gałęzi}”. It is disabled when the branch has no bought rank, and when purchases are closed (`purchaseOpen`).
- „Cofnij” calls `takeBackBranch` through `store.actWithoutCatchUp`, the same path „Kup” uses for `buyBranch`, so no time is caught up.
- „Kup” is also disabled when the level of the branch's skill does not reach the branch's tier (`tierReached`, D-494).
- The accessible names „Kup: {nazwa}” are unchanged.
- The list is still the list of today. The tiles in tiers with headings „od poziomu {n}” from D-199 are not built in this slice.

## Tests written first, and their result

Test file: `tests/view/character-screen.test.mjs`. I added three cases and a `onTakeBack` recorder in the test's `mount` helper. I also added the `takeBackBranch` import.

- Before the code, `npm test -- tests/view/character-screen.test.mjs` exited 1 with the three new cases failing for the expected reasons: the „Cofnij” button was missing (`expected a true value, got undefined`), a button lookup returned undefined (TypeError on `.disabled`), and „Kup: Zwiad” at 100 practice was enabled where it should be disabled (`expected true, got false`).
- After the code, the same command exited 0 with 23 of 23 passing.

New cases:
1. „Cofnij” stands beside „Kup” at every branch; disabled with no rank bought; enabled after `buyBranch`; pressing it hands `["takeBack", "scout"]` to the page; after `takeBackBranch` it is disabled again and „Kup: Zwiad” is enabled again (points back).
2. „Cofnij” is disabled while a manual map run goes on, and enabled when the same run waits in a pause.
3. „Kup” is disabled at Zwiad (tier 5) at practice 100 (level 4), although its 3 points cover its cost; „Kup: Wprawny krok” (tier 1) stays enabled.

Decision quotations: the three new cases quote D-200 and D-199 and D-492 with full sentences that begin a sentence of the entry's body, so that the foundation check accepts them. The quote of D-199 for the tier rule is the full sentence „The branches of an open tree stand as tiles in tiers, …”, since a fragment starting mid-sentence is rejected by the check. The quotes of D-199 in the existing tests were still valid sentences of the changed entry, so I left them as they were.

Mutation check in my head (the browser view is not in the Stryker run, per `guidelines/testing.md`, "Mutation testing"):
- Dropping the tier check fails case 3.
- Dropping the `rank === 0` check fails case 1.
- Dropping the `purchaseOpen` check on „Cofnij” fails case 2.
- Calling `onBuy` instead of `onTakeBack` fails case 1 (calls list).
- Using `store.act` instead of `store.actWithoutCatchUp` in `character-entry.ts` is caught by no test. See "Checks not run or left open".

## Checks, with commands and exit codes

Run on the working tree after the change (before commit unless stated):

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/character-screen.test.mjs` (before code) | 1 | 3 new cases fail, as above |
| `npm test -- tests/view/character-screen.test.mjs` (after code, final) | 0 | 23 pass, 0 fail |
| `npm test -- tests/view/account-screen.test.mjs` | 0 | 135 pass, 0 fail |
| `npm test -- tests/view/shared-controls.test.mjs` | 0 | 81 pass, 0 fail |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 | pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | pass |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | pass |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 3 errors, see below; the same 3 errors stand on the base commit |
| `npx prettier --check` on the four `.ts`/`.tsx`/`.mjs` files I changed | 0 | pass |
| `npx prettier --check guidelines/styleguide-browser-view.md` | 1 | 71 differing lines, the same count as on the base commit (pre-existing; my edit adds none) |
| `npx tsc -p tsconfig.browser.json --noEmit` | 0 | pass |
| `npm run build` | 0 | pass |

`foundation_check.py` errors:
- `tests/view/character-screen.test.mjs:418` (D-287 quotation). On the base commit the same quotation stood at line 415; the check on the base commit gave the same three errors.
- `tests/view/knowledge-screen.test.mjs:410` (D-416).
- `tests/view/maps-screen.test.mjs:1446` (D-287).

I checked the base commit by a worktree of `HEAD` with a copy of `.the-way` in it, run the same check there, and removed the worktree (`git worktree remove --force`, then `git worktree prune`). None of my new cases has a quotation error.

Not run: the full gate `npm test` with no file (held back by the orchestrator). `tests/quality/test_mutation_test_selection.py` was not run, since I added no new test file.

## Walk in the running game

Judgment: the change alters what a user sees and does on the screen Postać, so the walk applies.

How: `npm run local` (game at `https://127.0.0.1:57441` during my run), account made through the login card (`agent@example.test`, made-up password), state composed with a scratch script that is now deleted: one character "Agent" (Mag żywiołów) who knows the trees exploration (practice 100, level 4, 3 points) and tending (practice 60, level 4, 3 points), no rank bought. The state was saved with `PUT /api/saved-game` (answer 200, revision 1), as `.claude/skills/loop2-play/SKILL.md` step 4 gives. Browser: Playwright CLI. Desktop: default setting, 1280 × 720. Phone: `.playwright/cli.phone.config.json`, 360 × 740, touch.

Plan of cases and verdicts:

| # | Case | Where checked | Verdict |
|---|---|---|---|
| 1 | Zwiad (tier 5) at level 4: „Kup” greyed, pressing it does nothing, points stay 3 | desktop, DOM read and a `click()` on the disabled button | pass |
| 2 | „Cofnij” stands beside „Kup” at every branch, disabled at a branch with no bought rank | desktop, DOM read of every branch | pass |
| 3 | „Kup: Wprawny krok” (tier 1) enabled; pressing it gives „Wprawny krok 1/3”, „2 pkt”, „Cofnij” enabled | desktop, click | pass |
| 4 | „Cofnij: Wprawny krok” gives back the rank: „0/3”, „3 pkt”, „Cofnij” disabled | desktop, click | pass |
| 5 | Thresholds in the tree's line: „poziom 4”, „100 / 200”, „3 pkt” | desktop, DOM read | pass |
| 6 | Tending tree: „Ucisk” stands before „Szybkie gojenie” in the list; both „Kup” enabled at 3 points | desktop, DOM order read | pass |
| 7 | Map run "Skraj lasu" started, then left: the run comes back paused, the note „Przejście na mapie Skraj lasu jest niezakończone …” stands; „Kup” enabled for Wprawny, disabled for Zwiad | desktop, DOM read | pass |
| 8 | In the wait: buy Wprawny, „Cofnij” enabled, take it back, 3 points again | desktop, click | pass |
| 9 | Judging mark on Mapy: judged on "Skraj lasu" (Oceń), the „Program” mark reads „0 z 12”; buying a rank keeps it; „Cofnij” removes it (the mark is gone) | desktop, DOM read | pass |
| 10 | Same as 9, in the phone layout, with taps | phone, tap | pass |
| 11 | Phone: „Kup” and „Cofnij” by tap; tapping greyed „Kup: Zwiad” (forced) changes nothing | phone, tap | pass |
| 12 | Phone: no control under 48 px on the Postać screen with the tree open; the page does not scroll to the side | phone, the measure script of the skill | pass (Kup 48×48, Cofnij 50×48; `controlsSmallerThan48: []`; `scrollsToTheSide: false`) |
| 13 | Phone screenshot inspected: „Cofnij” greyed at rank 0, „Kup” enabled, both side by side in the branch row | phone, screenshot, then removed | pass (inspection only; no screenshot shown to the human) |
| 14 | A map run going on: „Kup” and „Cofnij” refused | not reachable | unchecked, see below |
| 15 | Side observation: console | desktop | only the expected 401 answers for `/api/account` before sign-in; no `uncaught` or `saved-game-load` line |

What did not check (and why):
- Case 14. Leaving the run's screen pauses the run (D-283), and the screen Postać is reached only through that screen or the team card. So the state "going on" is not visible on the screen Postać. The refusal while running is covered by the unit case 2 only.
- Time catch-up. A bought or taken-back rank must not catch up game time. I did not measure it in the browser: the code uses `actWithoutCatchUp` as the purchase does, and no test asserts it at the entry level.
- The tiered layout of D-199 (headings „od poziomu {n}”, greyed tier rows) is not in this slice. That belongs to a later slice of the plan.
- The "judging badge" I took to be the „Program” mark „N z 12” beside the list, which the view draws from the judging (`markLine` in `src/browser/view/judging-lines.ts`). The positive badge „szczelny: X z 12” needs all seeds solved, which the composed character cannot do, so I did not walk it.

Things I saw that have no bearing on this slice (side observations, not fixed):
- Phone, screen Postać, `contentWiderThanItsBox`: `div.character-figure` (content 192, box 128) and `div.scene-sheet` (content 1024, box 256), and an `img` spanning −204..820 px. These are the figure's picture, outside my change. I did not measure them on the base commit.
- Phone, screen Mapy (the map card of a paused run): the link „Wróć do niego i je zakończ, żeby wysłać postać” is 283 × 17 px inside a running sentence. The skill says D-396 exempts a link inside a running sentence. Not touched.

## Own-work check

Requirement most likely to be missed: the take-back must not catch up game time, as the purchase does not (the plan's Goal: "calls the take-back ... the way „Kup” calls the purchase, with no catch-up of time"). Before this repair no test held it: the unit cases exercise `Branches` only, and `character-entry.ts` wires `onTakeBack` to `store.actWithoutCatchUp`, which no test read.

Check I ran: a mutation of `src/browser/view/character-entry.ts`, switching `onTakeBack` from `store.actWithoutCatchUp` to `store.act`, with `npm test -- tests/view/character-screen.test.mjs`. It exited 1 with one failing case ("„Cofnij” takes its rank back through the store's act without catch-up..."), and the file was restored with `git checkout` (exit 0 on the restored run, 24 pass).

Fix: that case, which records the act name each call goes through, asserts `["actWithoutCatchUp"]`, and asserts the rank is gone from the state the screen draws. After the fix: `npm test -- tests/view/character-screen.test.mjs` exits 0 with 24 pass; `npx prettier --check` on the test file passes; `npm test -- tests/quality/test_quality_invariants.py`, `tests/quality/test_function_and_file_size.py`, `tests/view/account-screen.test.mjs` and `tests/view/shared-controls.test.mjs` all exit 0; `foundation_check.py` still reports only the 3 errors that the base commit has.

Side note: the test's catch of a take-back that catches time up is not a time-travel test. It checks the act name the screen goes through, which is what the entry decides.

## Misplaced edit in the main checkout (repair item 2)

During the styleguide edit, one `Edit` call with an absolute path reported success, but the change did not reach the worktree's copy of `guidelines/styleguide-browser-view.md`; a later grep showed the old bullet. I did not trace the path further. I re-applied the edit with a script on the worktree's path (committed in `a253b64d`). I did not write to the main checkout `guidelines/styleguide-browser-view.md` on purpose; the orchestrator has restored that file. I made no other write outside the worktree, and I ran only read commands against the main checkout.

## Other places that state what changed

Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg` for „Kup”, „Cofnij” and the words of the branch row, in every tracked file except `foundations/decisions.md` (the decision text is the task's) and the tests that quote D-199 or D-200 by sentence.

Changed by me:
- `src/browser/view/character-trees.tsx`, header comment (line 8): „each with its words and „Kup”” now reads „each with its words, „Kup” and „Cofnij””.
- `src/browser/view/character-trees.tsx`, comment above `Branches`: describes the tier lock and the take-back.
- `src/browser/view/character-screen.tsx`, header comment: names `onTakeBack`.
- `guidelines/styleguide-browser-view.md`, the decision list of "The screen Postać" (line 1286): added D-492 and D-494.
- `guidelines/styleguide-browser-view.md`, the bullet "Gałąź rozwiniętego drzewa" (lines 1461–1468): „Cofnij” and the tier lock, and the phone touch target.

Named, not changed (outside my Change):
- `src/browser/character-screen.css`, line 399: the comment „each its words in `text` and „Kup”” does not mention „Cofnij”. The file is in the part, not in my slice's Change list.
- `tests/view/character-gear-pick.test.mjs`, around line 52: builds `createCharacterScreen` without `onTakeBack`. It is a `.mjs` test, not type-checked; it never takes a rank back. Harmless, but not updated.

Left as they are because they still hold: the styleguide's „The screen Wiedza” rules (lines 1213 and 1275), which talk about the Wiedza screen; the tests `tests/view/character-skills.test.mjs`, `tests/view/spell-trees.test.mjs`, `tests/sim/*.test.mjs` and `tests/view/account-screen.test.mjs` that quote D-199 or D-200 by sentences of the body, which are unchanged.

None (no other place states the take-back as a count, name or list).

## Choices made, with the way rejected

- One commit with the tests, the code and the styleguide, not a separate red test commit. The way rejected: a red commit in the history, which the repository does not keep elsewhere (the earlier pairs of `test:` and `feat:` commits are each green). Cost if wrong: none known.
- `onTakeBack` is a new option of `CharacterScreenOptions` and of `CharacterTreesProps`, not a generic action. The way rejected: passing the whole store to the view. Cost: none.
- The take-back in `character-entry.ts` uses `actWithoutCatchUp`, as the purchase does. The way rejected: `store.act`, which would catch up time before the take-back. Cost if wrong: a take-back in a running state would move the clock, which D-04 forbids; no test would catch that.

## Unread material

- `guidelines/coding.md`: read lines 1–140 only (the rules on the linter, the formatter, and the kinds of code). The rest was not read; the rules in it that concern this change are the formatter and the linter, which the checks above run.
- `guidelines/testing.md`: read the parts "Changing an existing test" and "Mutation testing" only.
- `guidelines/coding-browser-module.md`: read lines 99–242 (the rules), not the examples or the table of files.
- `src/browser/AGENTS.md`: read whole (design tokens; I added no colour or length).
- `guidelines/styleguide-browser-view.md`: read lines 1284–1465 (the screen Postać) and the bullet I changed; not the ranges 12–91, 243–449, 583–617, 689–861 and 909–920 of the handoff.
- `foundations/decisions.md`: D-199 (7845–7902), D-200 (7903–7925) and D-492 (8124–8140) read; D-494 and D-496 only as cited inside D-199.
- `foundations/invariants.md`: lines 234–246 (`content-identifiers`).
- `foundations/part_map.md`: read whole.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`: read whole.
- `.claude/skills/loop2-play/SKILL.md`: read whole.
- `.runs/task-cycles/specjalizacja-w-drzewach/task.md`: not opened; I used the passages the handoff copies.
- Foundation entries D-199, D-200, D-492 with their rows of the plan: read as the handoff gives.

## Searches not found or unclear

- The plan's „judging badge on Mapy”: I found no element of that name in `src/browser/view/`. I took it to mean the „Program” mark (`markLine`, `judging-lines.ts`), which is the only judging mark on the card that a take-back can remove. Please confirm.
- The guideline text of the tier layout (D-199's tiles with headings „od poziomu {n}”) is not built yet on the screen Postać; the handoff's slice goal says the list stays. I did not search for an earlier slice that builds it; the list has no tier headings.

## Working copies

- Scratch directory `.runs/executor-11/` (the state composer, logs, a base-commit worktree for the foundation check): removed.
- Base-commit worktree `.runs/executor-11/base`: removed with `git worktree remove --force`, then `git worktree prune`. `git worktree list` no longer lists it.
- Playwright session files `.playwright-cli/` (state documents, phone measure script, the phone screenshot): removed.
- Kept on purpose: `.runs/checks/s11-console.txt` and `.runs/checks/s11-console-files.txt` (console of the walk; only 401 answers and no game error; the skill keeps them until the end of the cycle).
- The local game started by `npm run local` was stopped with `npm run local:stop` (one start stopped). Its database under `.runs/local-start/` is left, as the skill says.
