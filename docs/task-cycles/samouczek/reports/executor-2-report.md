# Report: executor of slice 2, task samouczek

## Status

done with concerns

Concerns, none of which stops the slice:

1. The foundation check ends with 2 errors, both also on the slice's base (see *Checks*).
2. Two test lines now read `decision: D-482`, and D-482 *Verification* holds no clause `tests:`. The entry is outside this slice's *Change*.
3. Settlements row 6 asks for a test that holds each hint ("z testem, który trzyma każdą"), and Choice C3 counts "one data file and its test". This slice's *Change* holds no data test and I added none: the words were compared once (own-work check); the places and moments have no behaviour to test until the later slices read them.

## Commits

- `11e6cd9c1cb5fb1641c9e3cf1c05b9f3c76824ec` on `task/samouczek` (base `5e10126b70f2535d060f226ac8e8594db0d8affb`)

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/hints.ts` (new) | 99 | 0 |
| `src/browser/sim/types.ts` | 7 | 0 |
| `src/browser/sim/game.ts` | 1 | 0 |
| `src/browser/sim/saved-game.ts` | 16 | 2 |
| `tests/sim/saved-game.test.mjs` | 137 | 17 |

## Checks

Written first, failing: `npm test -- tests/sim/saved-game.test.mjs` with the new tests and the source at the base: exit 1, 65 tests, 25 pass, 40 fail. The case "the document of version 17 is refused as version, whatever its game holds" failed at its assertion (the version 17 document was still current).

After the change, each as `npm test -- <file>`:

| Check | Exit | Result |
|---|---|---|
| `tests/sim/saved-game.test.mjs` | 0 | 65 of 65 |
| `tests/sim/saved-game-suppression.test.mjs` | 0 | 5 of 5 |
| `tests/sim/data.test.mjs` | 0 | 63 of 63 |
| `tests/invariants/test_content_identifiers.py` | 0 | 5 |
| `tests/invariants/test_simulation_isolation.py` | 0 | 5 |
| `tests/invariants/test_simulation_type_check.py` | 0 | 4 |
| `tests/quality/test_function_and_file_size.py` | 0 | 2 |

`python -B .the-way/elements/common/foundation_check.py`: exit 1, 2 errors: `tests/view/body-row.test.mjs:553` and `tests/view/shared-controls.test.mjs:899`, "the quotation stands in no binding sentence of `D-337`". The same command in a worktree of the base: exit 1, the same 2 lines. Not this slice's.

Further focused files, the tests of the touched code (all exit 0): `tests/quality/test_quality_invariants.py` (8), `tests/invariants/test_simulation_inputs.py` (2), `tests/invariants/test_character_team.py` (6), `tests/invariants/test_program_closed_lists.py` (4), `tests/sim/` `rules`, `saved-game-spells-cast`, `weapon-wear`, `catch-up`, `content-revision`, `death`, `discovery`, `judging-record`, `loop-record`, `loop`, `pressure`, `program-list`, `team`, `tests/account-api.test.mjs`, `tests/view/` `account-screen`, `combat-line-spells`, `end-question`, `end-window-game`, `game-saver`, `judging-cache-page`, `login-card-focus`, `owner-panel`, `previous-save`, `scene-picture`, `trip`, `uncaught-failure`.

Left failing, as the slice's *Goal* announces (Slice 3 repairs them); each failing case stops at an assertion `18 !== 17`. Not measured on the base, since the *Goal* names them:

- `npm test -- tests/sim/saved-game-pieces.test.mjs`: exit 1, 22 of 23; "a document of version 13 is refused as version, whatever its game holds".
- `npm test -- tests/sim/saved-game-spells.test.mjs`: exit 1, 14 of 16; "a document of version 14 is refused as version, whatever its game holds" and "a turn of „Iskra”, one of „Podmuch” and one of „Zawierucha” load into the same state, the last for a character that bought its branch".
- `npm test -- tests/sim/previous-programs.test.mjs`: exit 1, 36 of 37; "a document of each readable version, the current one included, gives its programs in order, a program without a trip plan skipped and named".

Not run: the full gate (the handoff forbids it); the StrykerJS mutation run (the reviewer's, D-94). This repository's CI result for this commit does not exist yet.

## Own-work check

Requirement taken as the likeliest to be unmet: the data hold the words of the eight hints and of the two reasons word for word as Choice C4 gives them (long Polish texts with nested quotation marks, typed into a new file). Check: a one-off script parsed the ten texts out of the handoff's *Goal* and compared them, and the order of the keys, with the built `HINTS` and `ADD_RULE_REASON`; it also checked that the three actions of `secondPlace` are keys of `ACTIONS`. Result: 10 texts parsed, 0 differences, exit 0.

## Walk through the running product

The slice alters behaviour a user sees: the saved game's version rises, so an earlier save is discarded, and the save holds the hints. No screen changes, so no screenshot.

Where: Windows 11, `npm run local` of this worktree at `https://127.0.0.1:49968`, Chromium through Playwright CLI 0.1.22, made-up accounts at `example.test`. Saves were read with `GET /api/saved-game` and composed ones sent with `PUT /api/saved-game` from the signed-in page.

| Case | By what | Verdict |
|---|---|---|
| 1. A new game is saved at version 18 with no hint shown and none brought back | new account, a character created, the save read | pass: version 18, `{shown: [], restored: false}` |
| 2. That save loads whole after a reload | reload, page and save read | pass: the character stands, no refusal sentence |
| 3. A save with two hints counted and `restored` true loads, and the next save keeps them | composed save sent, reload, a second character created, save read | pass: loaded with no sentence; the next revision holds `["streak","whoGoes"]`, `true` |
| 4. A save of version 17 is discarded as another version and the new game saved at once | sent on a fresh account (over a version 18 save the server answers 409 `save-outdated`, D-210), reload | pass: „Zapis pochodził z innej wersji gry i nie dał się wczytać. Zaczynasz od nowa.”; save at version 18, no hint shown, no character |
| 5. A version 18 save naming a hint the data lack is discarded as damaged | composed save sent, reload | pass: the sentence „Zapis był uszkodzony…” stands; a new game saved, no hint shown |
| 6. Side observation | console; `compose-state.mjs` of the skill `loop2-play` | the console listing after case 5 held 0 messages; the composer still gives a version 18 document that loads |

What I did not check:

- The snapshot of the signed-out card at the first opening reported 2 console errors; I did not read their text before removing the browser's files (the skill names a 401 of the account request and a 404 of the favicon as ordinary there; that these were those two is a guess).
- The previous slot holding the discarded version 17 save, and the pull of its programs: needs the previous-save privilege; the programs reader's tests are Slice 3's.
- The phone layout: no screen changes.

Left to later slices: every requirement about a hint on the screen (To do 1: places, moments, frame; To do 3: closing, counting as shown, not returning on another device) and the rest of the task beyond data, state and saved game. No error outside the task's scope was seen.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| `place`, `moment` and `secondPlace` are objects with a `kind` (`{ kind: "nowRow" }`, `{ kind: "discoveryNames", item: CAMPFIRE.id }`, `{ kind: "ruleWindow", actions }`) | bare strings for the places, with the item of hint 7 in a field beside the moment | the type in one data file and the view code of later slices that reads it |
| Hints 4, 5, 7 and 8 take the place `programColumn`; 1 `whoGoesProgram`, 2 `runHeader`, 3 `nowRow`, 6 `bodyCells`. The section lists five places and no assignment: the band of a discovery, the rule list and the copy panel all stand in the program's column (`src/browser/view/run-screen.tsx`), so the moment tells them apart | `nowRow` for the hints at the band of a discovery | one value in each of those hints |
| The load checks nothing between `shown` and `restored`; `shown` is read with `uniqueOf` over `HINTS`, so its order is kept | a cross-check of the two, which D-386 gives no ground for | a refusal added later |
| The documents of version 17 stay in the test (`DOCUMENT_V17`, `HEADQUARTERS_V17`); the current ones are those plus `hints`, `shown` in an order other than the data's, so that a load that reorders it fails | the current documents rewritten in place | none for the product |
| A case beyond the section: "a new game holds no hint counted as shown and none brought back" | relying on the round trip of a new game, which passes whatever `newGame` counts as shown | one case to remove |

Changed tests of the invariant `save-version`, cause in each: the raise of the version (D-206). In `tests/sim/saved-game.test.mjs` "the server's save of the current version loads into the game it holds, its revision left out" now sends 18 and refuses 17 and 14; "a document of another version is refused as version, whatever its game holds" refuses 17 and 19 where it refused 18; the sweep of hostile values gained a precondition that it reaches `game.hints`; the case of the load sharing nothing also changes `hints.shown`. No assertion was weakened.

Adaptations of section 4 of the method: none.

## Reaches beyond the dispatch

- `.runs/task-cycles/samouczek/task.md:198-214` Settlements to record, and a search for „pasek odkrycia” in the task: to see row 6 whole and where hints 4 and 7 stand.
- `src/browser/view/run-screen.tsx:1-40` and a search of `src/browser/view` for the discovery band: to assign the places.
- `foundations/decisions.md` D-425 (with the text around it, D-426, D-433, D-434) and `tests/quality/eslint-size-rules.mjs`: the limit of a file that the *Goal* names.
- `.the-way/elements/decisions/template.md:268-311`: the form of the line `decision:`.
- `src/browser/sim/data/resources.ts` whole, `src/browser/sim/data/actions.ts` by search: the pattern the *Goal* names and the type of the action identifiers.
- `src/browser/sim/types.ts`, `src/browser/sim/game.ts`, `src/browser/sim/saved-game.ts` and `tests/sim/saved-game.test.mjs` whole: files changed.
- `.claude/skills/loop2-play/SKILL.md` whole, `compose-state.mjs` its first 60 lines, `foundations/decisions.md` D-417 and D-96: the way to the running product for the walk.
- `the author's rule file on scripts` and `git.md`: asked for by the computer's instructions and hook before scripts and git.

## Working copies

- `.runs/executor-2/` held one-off scripts (edits, the comparison of words, the walk's `run-code` files), a composed state and logs of the checks; removed.
- `.runs/executor-2/base`, a detached worktree of the base with `.the-way` initialized at the pinned commit, for the foundation check; removed with `git worktree remove --force`, then `git worktree prune`.
- `.playwright-cli/` in the worktree root held the files Playwright CLI wrote during the walk; removed. The browser session was closed and the start ended with `npm run local:stop`. The database of the start under `.runs/local-start/` is the product's own file and stays, as the skill gives.

## Other places that state what changed

Searched: "version 17", "wersji 17", "od 1 do 17", `SAVED_GAME_VERSION`; lists of the data files of the simulation (by the names `revelations.ts`, `scene.ts`); lists of what the load checks against the data; `madeAtMs` in Markdown and the skills.

Changed, inside the *Change*: the comment on `SAVED_GAME_VERSION` in `src/browser/sim/saved-game.ts`; the comments of the documents of versions 16, 17 and 18 and of the optional branches in `tests/sim/saved-game.test.mjs`.

Named only, outside the *Change*:

- `guidelines/testing.md:176` the row of `src/browser/sim/saved-game.ts` lists the version cases up to „the document of version 16 …” from version 17, and the crafted entries; it lacks the case of version 17 from version 18 and the crafted hints.
- `guidelines/testing.md:177` „po dokumencie każdej wersji od 1 do 17, a 17 jest bieżącą”.
- `guidelines/coding-content-data.md:11-29` the table *Files of this kind* lacks `src/browser/sim/data/hints.ts`.
- `guidelines/coding-saved-game.md:116` the list of what the load checks against the data lacks the identifiers of the hints.
- `foundations/decisions.md` D-482 *Verification*: no clause `tests:` for the sentences the new lines `decision:` hold.
- `tests/sim/previous-programs.test.mjs:277` and `:288`, `tests/sim/saved-game-pieces.test.mjs:275` and `:279`, `tests/sim/saved-game-spells.test.mjs:225` and `:584`: pin version 17 (Slice 3).

Inside a file of the *Change* and left as it is: the comment on `newGame` (`src/browser/sim/game.ts:401-407`) tells what a new game holds, not every key, and does not mention the hints; it states nothing now untrue, and the *Goal* lets nothing else into that file.

The skill `loop2-deploy` (`references/backup_and_restore.md`, both copies) names `SAVED_GAME_VERSION` without its value; still true.

## Unread material

none

## Searches not found or unclear

- The section's *Goal* lists five places of hints and does not say which hint stands at which; the table of the task names seven spots. Assigned as given in *Choices*.

## Questions

none
