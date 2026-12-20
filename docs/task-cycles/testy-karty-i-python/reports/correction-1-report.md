# Correction 1 — report

- **Status:** done
- **Worktree / branch:** `the worktree root`, `task/testy-karty-i-python`, from head 153b9a6f to e229236d.
- **Method:** `.the-way/task-cycle/change/SKILL.md`, variant "a correction for the human's remarks".

## The remarks, as made, and how

Remark 2 of `reports/correction-1-remarks.md`, "Findings left unfixed (Minor findings 1 to 5; Findings outside the task's scope) — **fix in this request**", second bullet: "correct the inexact comments and the test name (Minor findings 1 to 5)". The first bullet of that remark, the measurements, is the orchestrator's (handoff) and I did not touch it. Remarks 1 and 3 ask nothing of a correction.

### Group 1 — the rule of a command of the operator (`guidelines/coding.md`) — commit af9746ed

Read `src/server/operator-command.ts` whole. It exports `stop`, `existingFile`, `readArguments`, `changeAccountDatabase` and one exit-code constant, `exitNoAccount` (4). The codes 1 (failed change), 2 (wrong use) and 3 (no database) are private constants that `readArguments` and `changeAccountDatabase` give themselves. The rule said the module gives "stałe kodów" (plural), and the *Good* line said a command "kończy się stałymi kodów wyjścia z `src/server/operator-command.ts`". Both were inexact.

- `guidelines/coding.md:354` (*Good*): now says the command, at an address no account has, ends through `stop()` with the constant `exitNoAccount` from the module.
- `guidelines/coding.md:359-363`: "zatrzymanie z kodem wyjścia (`stop()` i stała `exitNoAccount` dla adresu, którego nie ma żadne konto; kody złego użycia, brakującego pliku bazy i nieudanej zmiany moduł nadaje sam w `readArguments` i `changeAccountDatabase`)".
- *Bad* line (`:355`, "własną kopię … liczb kodów wyjścia") stays as it is. It is still right: a command must not hold its own copy of the numbers.

### Group 2 — D-268, *Rationale* (`foundations/decisions.md`) — commit 245cb0d0

The sentence "The limit fired in none of these runs" stood beside the case of `tests/view/page-document.test.mjs` that makes the limit fire in every run on purpose. The measurement files confirm that case runs every time: `reports/base-node-memory-perfile.txt` and `reports/head-node-memory-perfile.txt` list `page-document.test.mjs` as the largest process, at 1686 and 1831 MiB. It now reads "Apart from the one case that makes it fire on purpose, the limit fired in none of these runs: …". This changes the *Rationale* only. No binding sentence, field or *Rejected* changed. Foundation check: 0 errors.

### Group 3 — the rule of the later moment: comments and test name — commit ede63114

`laterScroll` (`src/browser/view/controls/react-tutorial-step.tsx:275-291`) scrolls only where `visible < min(height, window) / 2`, or where the frame has no whole place. For an element taller than the window, the threshold is half of the window, not half of the element. D-536 says the same in these words: "less than half of its element …, or less than half of the window's height for an element taller than the window". Only comments and the test name changed. No code logic changed.

- `react-tutorial-step.tsx:22-25` (module comment, the cited place): "most of its element stands out of the window" became "less than half of its element stands in the window, or less than half of the window's height of an element taller than the window, or its frame has no place whole in it".
- The same rule, said loosely in the same file, corrected with it because it states what this correction altered:
  - the `laterScroll` doc (`:268-273`): "to its better part" became "at least half of the element"; its last sentence about a taller element was already right;
  - the `measuredStandingScroll` doc (`:370-372`): "the better part of its element" became "at least half of its element, or half of the window's height of an element taller than the window";
  - the comment of the scroll effect (`:527-531`): "only where the element or the frame stands out of the window" became "only where too little of the element or no room for the frame stands in the window (`laterScroll`)".
- `tests/view/tutorial-step.test.mjs:808`: the name now reads "a step of a later moment at an element shorter than the window scrolls the page only where less than half of the element stands in the window, and then as little as brings both in". All three of its elements are 80 px high in a window 800 high.
- `tests/view/tutorial-step.test.mjs:809`: the quote of D-536 claimed the clause about a taller element and the clause about the frame, and none of its cases covers either. It is cut to "A step of a later moment scrolls the page only where less than half of its element stands in the window". This goes slightly past the cited places, by the same reasoning as group 4.
- The quote at `tests/view/tutorial-step-place.test.mjs:150` is D-536's own wording, which is right. What was wrong is that it claimed coverage its cases do not give, which is group 4.

### Group 4 — the older later-moment test in `tests/view/tutorial-step-place.test.mjs` — commit c234ba53

The test at `:149` has three cases, all on an element 187 px high in a window 720 high. Its quote claimed the clauses about a taller element and about a frame with no room. Those are covered by the test at `:173`, which commit 57e6ef3d added, and by `tutorial-step.test.mjs:843`.

- `:150` quote: cut to "A step of a later moment scrolls the page only where less than half of its element stands in the window". A quote must start at a sentence start and run on unbroken, so the frame clause cannot be kept without the taller clause before it.
- `:149` name: "a step of a later moment at an element shorter than the window scrolls to it where less than half of it stands in the window and its frame fits, as little as brings it in, and leaves it where half or more stands in it".
- `:148` comment: "stands in the window to its better part" became "of which half or more stands in the window".

### Group 5 — `forms` in `login-card-focus.test.mjs`, and `campaign.test.mjs` in the testing guidelines — commit cfe71644

- `tests/view/login-card-focus.test.mjs`: the local copy of `forms` and its comment are deleted, and `forms` is now imported from `./page-setup.mjs`, after the import of `./page-document.mjs`, which stays first as D-268 requires.
  - How the copy had drifted: the shared `forms` also gives `labels`, `warning` (role `alert`) and `note` (role `status`) per form, and reads children through `childrenOf`.
  - The local copy gave only `form`, `inputs` and `button`. It held nothing this file needs that the shared one lacks, so it did not truly differ, and no comment explaining a difference is needed.
- `guidelines/testing.md`: `tests/balance/campaign.test.mjs` starts a second Node process (`spawnSync`, at `tests/balance/campaign.test.mjs:362`, with a 20 s timeout) for the return case. It is now listed:
  - among the exclusions of the *Files* row of `unit test` (`:404`);
  - in the *Files* row of `integration test` (`:416`), as "(uruchamia powrót gracza z kampanii przyrządu balansu w osobnym procesie Node z limitem czasu, `spawnSync`)".
- The paragraph about Python and Node in "Test files in the gate" lists no files, so nothing went there.

### Group 6 — outside the task's scope: `tests/transport.test.mjs` — commit e229236d

The case loops over `guardedAccountPaths`: eight account POST routes, which leave out the reset route `/api/saved-game-reset`. The other routes keep 16 KiB too:

- the reset route, in its own case (`:1305-1315`, "over 16 KiB" → 413);
- the four owner POST routes, in `tests/owner-routes.test.mjs:955`.

Changes:

- `:953-957`: "the eight others keep 16 KiB" became "every other route keeps 16 KiB, which the case below checks on the eight routes of guardedAccountPaths, while the reset route, which the list leaves out, has it checked in its own case, and the four POST routes of the owner panel in tests/owner-routes.test.mjs".
- `:1072-1076`: "Each of the eight other routes refuses …" became "Each of the eight routes of guardedAccountPaths refuses a body over 16 KiB (also in "refused state-changing requests"); the reset route, not on that list, is checked in its own case".

## Files changed and commits

| Commit | File | + | − |
|---|---|---|---|
| af9746ed | `guidelines/coding.md` | 5 | 2 |
| 245cb0d0 | `foundations/decisions.md` | 3 | 2 |
| ede63114 | `src/browser/view/controls/react-tutorial-step.tsx` | 9 | 7 |
| ede63114 | `tests/view/tutorial-step.test.mjs` | 2 | 2 |
| c234ba53 | `tests/view/tutorial-step-place.test.mjs` | 3 | 3 |
| cfe71644 | `guidelines/testing.md` | 2 | 2 |
| cfe71644 | `tests/view/login-card-focus.test.mjs` | 1 | 27 |
| e229236d | `tests/transport.test.mjs` | 8 | 3 |

## Checks run (command → exit code)

After group 1:
- `python -B .the-way/elements/common/foundation_check.py` → 0 (0 errors)
- `python -B .the-way/instruction-files/check_instructions.py` → 0 (0 error, 0 warn, 134 info)
- `npm test -- tests/quality/test_quality_invariants.py` → 0 (8 tests OK)

After group 2:
- foundation check → 0 (0 errors)
- check_instructions → 0 (0 error, 0 warn)
- quality invariants → 0

After groups 3 and 4:
- foundation check → 0 (0 errors; the cut quotes still match D-536)
- check_instructions → 0 (0 error, 0 warn)
- `npm test -- tests/view/tutorial-step-place.test.mjs` → 0 (7 pass)
- `npm test -- tests/view/tutorial-step.test.mjs` → 0 (30 pass)
- quality invariants → 0

After group 5:
- foundation check → 0
- check_instructions → 0 (0 error, 0 warn)
- `npm test -- tests/view/login-card-focus.test.mjs` → 0 (6 pass)
- quality invariants → 0

After group 6:
- foundation check → 0
- check_instructions → 0 (0 error, 0 warn)
- `npm test -- tests/transport.test.mjs` → 0 (13 pass)
- quality invariants → 0

Not run:
- `npm test` without an argument and the whole of `tests/invariants`: the handoff and D-77 rule them out, and the full run is the cycle's.
- `tests/balance/campaign.test.mjs`: unchanged; only its entry in the guidelines changed.
- The heavy files the handoff names: not run.
- No check ran longer than 15 minutes.

No test was written first: the correction changes comments, test names, quotes, an import and prose. No invariant test changed.

## Own-work check

- **The requirement most likely missed:** that each corrected place now says what the code or the measurement shows, and that no other place still says the old thing.
- **Checks made:**
  1. Read `laterScroll` against D-536's wording and against each changed comment and name.
  2. Searched the repository (`git ls-files -z -- ':!.the-way' | xargs -0 rg -U`) for the old phrasings: "most of its element", "mostly out of the window", "better part", "mostly in it", "eight other routes", "eight others", "limit fired", "stał… kod…". Only the places I then changed came up. Each search had a positive control that found the new text.
  3. For `forms`: the test file would fail with a duplicate declaration if the local copy were still there, and it runs green on the shared one.
- **Result:** no remaining place states the old thing, apart from what is listed under *Defects left uncorrected*.

## The walk through the running product

A correction reports no walk. Besides, this correction changes no behaviour a user sees: only comments, test names, quotes, one test import and prose of the guidelines and of a *Rationale*.

## Reaches beyond the dispatch

- **D-536** in `foundations/decisions.md`, whole: to word the rule of the later moment as the decision words it.
- **D-268**, whole: the entry being corrected. The handoff named it, but not its range.
- **`guidelines/coding.md` and `guidelines/testing.md`**, whole: `AGENTS.md` makes them required reading before changing code or tests.
- **`src/browser/AGENTS.md`** (whole), and **`guidelines/styleguide-browser-view.md`**, in part: `AGENTS.md` requires both before changing a file of `browser-view` (see *Unread material*).
- **`.the-way/product-guidelines/coding/SKILL.md`**, whole: the handoff names "the `maintain-coding-guidelines` skill file" for a guidelines rule. That skill leads refinement and writes no guidelines file itself; a correction of a stated fact settles no new meaning, so I followed none of its step files.
- **Decisions skill files**, whole: `.the-way/elements/decisions/skill/SKILL.md`, `read.md`, `decide_entry.md`, `.the-way/elements/decisions/template.md`, `.the-way/elements/common/rules.md`, `.the-way/elements/common/way_of_working.md` and `.the-way/task-cycle/skill/foundation_step.md`, for the D-268 edit.
- **`src/server/account-backup.ts:12-60`**: to see whether "stałe kodów" held for the backup command.
- **`tests/balance/campaign.test.mjs:1-30` and `:325-375`**: to confirm the process it starts and why.
- **`tests/view/page-setup.mjs`** (parts listed under *Unread material*): to compare `forms` and the other helpers.
- **`reports/base-node-memory-perfile.txt` and `reports/head-node-memory-perfile.txt`**, whole: for the case that fires the limit on purpose.

## Working copies

All under `.runs/correction-1/` of the worktree: the outputs of the foundation check, the test runs and the quality runs (`fc1`–`fc6`, `quality1`–`quality6`, `place`, `step`, `focus`, `transport` `.txt`). I removed the directory before returning.

`.runs-npm.log` at the worktree's root was untracked before I started (it shows in the git status of the session's start). It is not mine and I left it.

## Other places that state what changed

- **Searches:** see *Own-work check*, item 2.
- **D-268 wording elsewhere:** `tests/view/memory-limit.mjs:11` says "without the one case that grows to the limit on purpose", which agrees and was not changed. D-268's own earlier sentences at `foundations/decisions.md:1525` and `:1531` already set the case apart.
- **Rule of the later moment:** besides the cited places I changed `react-tutorial-step.tsx:268-273`, `:370-372` and `:527-531`, `tutorial-step.test.mjs:809` and `tutorial-step-place.test.mjs:148`, which state the same rule (groups 3 and 4). D-536 itself is right and unchanged.
- **Integration-test list:** `threads.test.mjs` and `map-run-repeatability.test.mjs` are listed only in `guidelines/testing.md:404` and `:416`, so `campaign.test.mjs` went to those two places. `stryker.config.json` lists `tests/sim/` files only and has nothing to do with this.
- **Code taken over:** none. The correction removed a repeat (`forms`) and added none.

## Defects left uncorrected

- **`tests/view/tutorial-step.test.mjs:844`:** the quote of D-536 runs through the clause about an element taller than the window, but the case's element is 750 px in a window 800 high. It cannot be cut: the clause it covers, about a frame with no room, comes after the taller clause, and a quote must run on unbroken from a sentence start. The taller clause is covered by `tutorial-step-place.test.mjs:173`.
- **`tests/view/login-card-focus.test.mjs`** still holds its own copies of helpers that `tests/view/page-setup.mjs` exports:
  - identical: `pageDocument` (`:32`), `all` (`:34`), `byClass` (`:38`), `shown` (`:43`), `sendForm` (`:59`), `heldClient` (`:69`), and the constants `NO_SESSION`, `NO_CONNECTION`, `ACCOUNT`, `NO_SAVE`, `NEW_PASSWORD`, `CONFIRMED`;
  - same value under another name: `TOKEN`/`RESET_LINK` (shared `RESET_TOKEN`/`RESET_LINK`), `CONFIRM_TOKEN`/`CONFIRM_LINK` (shared `TOKEN`/`LINK`), `LINK_REFUSED`/`CONFIRM_REFUSED` (shared `INVALID_LINK`);
  - drifted:
    - `buttonNamed` (`:51`): the shared one also matches `aria-label`;
    - `fakeAddress` (`:128`): the shared one also has listeners, `follow`, `back` and `forward`;
    - `startPage` (`:155`): the shared one defaults the address;
    - `onPage` (`:19`): the shared one sets a 1280 px window, the computer layout, and tracks intervals, so these cases would run in another layout.
  - The remark named only `forms`, so I did not merge these.
- **`src/server/account-backup.ts:44-46`:** private copies of the exit-code numbers 1, 2 and 3, which `operator-command.ts` also holds privately. The rule "A command of the operator on the server" forbids a new command's own copy of exit-code numbers; the backup command predates it and was left as it is.
- **`tests/transport.test.mjs:962`:** the test name says "where the others keep 16 KiB". That is true of every other route, but the case checks eight of them. Left, since it is not false.

## Unread material

- **`guidelines/styleguide-browser-view.md`:** of 1762 lines, read only "When to read" (`:1-12`) and "Hints of the tutorial" (`:1519-1536`). The change in that part is comments only and touches no look.
- **`tests/transport.test.mjs`:** a file I changed, read in part: `:1-3`, `:200-260`, `:940-1125`, `:1290-1320`, `:1400-1440` of 1440. The method asks for a changed file whole; the change is two comments in one case.
- **`tests/view/page-setup.mjs`** (not changed): read `:1-170`, `:258-358`, `:360-425`, `:440-452`.
- **Step files of `maintain-coding-guidelines`** (`settle.md`, `template.md` and the rest) and `.the-way/product-guidelines/coding/template.md`: not read. No meaning was settled.
- **The decision index script** (`decision_index.py`) of "Reading the foundation": not run for the D-268 edit. The edit is a *Rationale* wording of one entry the handoff names. I read D-268 and D-536 whole.
- **`elements/decisions/examples.md`** and the-way's example entries: not read.

## Searches not found or unclear

- The handoff's item 5 says "read the recipe's *Files* row and the Python/Node lists". I found no list of Node or Python files in `guidelines/testing.md` other than the *Files* rows. The paragraph about Python and Node in "Test files in the gate" names no file, so I took the *Files* rows as the lists meant.
- Item 3 names the quote at `tests/view/tutorial-step-place.test.mjs:150` as imprecise for a taller element. The quote is D-536's exact wording, which is right. What was wrong is the coverage it claimed, which I corrected as item 4.

## Choices

- **Groups 3 and 4:** I cut the D-536 quotes of the two older tests rather than add a taller-element case to them. A taller case already stands in `tutorial-step-place.test.mjs:173`, and the handoff asks only for comment and name changes. If that is wrong, the tests hold less of D-536 by quotation; nothing breaks.
- **Group 5:** I swapped only `forms` and named the other repeats. The method lets a correction merge only the repeat it adds, and merging `onPage` would change the layout these cases run under. If that is wrong, the repeats stay until a later change.
- **Group 1:** I kept the *Bad* line as it is, since it is right.
