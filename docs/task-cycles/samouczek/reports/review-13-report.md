PASS 93a0010e9bae1ecc3e0bad96fbeeed5cf8535500

# Review of slice 13: the saved game of version 23

Range `b4c51d4b..93a0010e`, one commit (`93a0010e feat: :sparkles: the saved game is of version 23, its hints are the new identifiers`). `git rev-parse HEAD` = `93a0010e9bae1ecc3e0bad96fbeeed5cf8535500`, the head given. Files: `src/browser/sim/saved-game.ts` (+1 −1), `tests/sim/saved-game.test.mjs` (+78 −18), `guidelines/testing.md` (2 cells of the table of trust boundaries).

Counts: blocking 0, Minor 1, out of scope 3 (the lines of Declined to judge).

## Findings

### Critical
none

### Important
none

### Minor

1. **`tests/sim/saved-game.test.mjs:2261`: a comment the raise made false stays, next to the comments the slice changed.** Slice 13. The JSDoc of `DOCUMENT_V21` still says "The document of version 21, the one before the current version 22". After this commit 23 is the current version. The slice fixed the same phrase in the comment of the version-21 test (`:3021`, now "the one before version 22") and wrote the new ones at `:2281`, `:2287` and `:2302`, but it left this one. Why it matters: the file is where a reader checks which document is the current one, and this line names the wrong version. No test reads it. Evidence: `Grep "current version (2\d|1\d)\b"` over the file at the head finds `:2261` beside the correct `:2281`, `:2287` and `:2302`. Fix: change it to "the one before version 22", the form the slice used at `:3021`.

## Checked and found sound

- **The Goal's requirements, against the task's *To do* item 10 and Q11.** `SAVED_GAME_VERSION` is 23 (`saved-game.ts:116`). The load still refuses on version before it reads any of the game (`saved-game.ts:2016`). The hints are still read closed and strict: `hints()` at `saved-game.ts:1834-1837` uses `fields(value, ["shown","restored"])`, `uniqueOf(read.shown, HINTS)` (`Object.hasOwn`, so `toString` and `__proto__` are refused, and a duplicate is refused) and `flag`. No other change to the product was needed, and none was made. Item 10 ("cykl podnosi wersję zapisu, a zapis wcześniejszej wersji gra odrzuca") and Q11 (Mariusz accepts the loss, D-206 stays as it is) are met.
- **The trust boundary (`saved-game.ts`, reading the hints).** The `hints …` entries of `NOT_HINTS`/`CRAFTED` (`:5072-5111`) now apply to a current `DOCUMENT` that holds valid identifiers (`headquartersSteps`, `pickAnimation`). The new values are real identifiers of `src/browser/sim/data/hints.ts` (`headquartersSteps` :240, `campfire` :484, `pickAnimation` :523), and `weather`, `streak` and `whoGoes` are not keys there. This also strengthens two entries. On the base, "with a hint twice" (`["streak","whoGoes","streak"]`) and "with a hint in other letter case" (`"Streak"`) were refused because the data lack `streak`, so they never exercised the check for a duplicate or for letter case. Now they hold real identifiers (`headquartersSteps` twice, `"Campfire"` against `campfire`), so only that check can refuse them. With two items in `shown`, "with a hole in the shown list" (`shown[3] = "campfire"`) really leaves a hole at index 2. `changed(change)` defaults to `DOCUMENT` (`:5692-5694`), so every entry is a crafted document of the current version, asserted as `shape`.
- **The operation that cannot be undone.** The commit only raises the constant. Nothing deploys it, and no server code or deployment file changed. On the server side, versions are compared only for order (D-210) and moved to the previous slot (D-399). That is the existing mechanism, and the slice did not touch it.
- **D-206 and the save-version invariant (`foundations/invariants.md:1048`).** The new test "the document of version 22 is refused as version, whatever its game holds" (`:2996-3019`) is marked `// invariant: save-version`. It refuses `DOCUMENT_V22`, `HEADQUARTERS` at version 22 and `DOCUMENT` (new hints) at version 22, each as `version`. It also asserts that the game of version 22 held under the current version is refused as `shape`. That shows the shape really changed, so the raise is required (`coding-saved-game.md`, "Wersja podnoszona razem z kształtem"). The loop of other versions (`:2611-2622`) now includes 21 (which the loop of the previous raise had left out) and 22. The server-save test refuses 22 as well. The test at `:2331` still pins `SAVED_GAME_VERSION === DOCUMENT.version`. The executor says it saw the new test fail with the constant at 22 (reason `shape` against `version`). I did not repeat that. It follows from the code: at constant 22, `DOCUMENT_V22` is read as current, and its hints of version 18 fail `uniqueOf(…, HINTS)`.
- **The coding-saved-game rule "Dokument w teście przepisz tylko razem z podniesieniem wersji; poprzednie dokumenty zostają … i każdy jest odrzucany jako inna wersja".** The document was rewritten in the same commit that raised the version. `DOCUMENT_V22` is kept and refused as `version`.
- **`guidelines/testing.md`.** The row of `saved-game.ts` gains exactly „od wersji 23 także przypadek „the document of version 22 is refused as version, whatever its game holds””, and the test name matches the test character for character. The row of `previous-programs.ts` now reads „od 1 do 23, a 23 jest bieżącą”. The sentence about the hints in the `saved-game.ts` row ("na przykład „hints with a hint twice”…") still holds. The table's form is unchanged against `.the-way/product-guidelines/testing/template.md` (section `### Trust boundaries` lies in the template's required order, and the change only extends two cells).
- **Token budget.** The four guideline files of browser-view count 126 646 ≤ 127 000.
- **Other places that state the current version.** I repeated the search by the old value (`git grep` for `SAVED_GAME_VERSION`, `version: 22`, `version 22`, `wersj[ia] 22`, literal `version: 2[0-3]`, and "current version N" in the test file). A literal 22 as the current version remains only in `tests/sim/previous-programs.test.mjs` (:74, :354, :366, :431), `tests/sim/saved-game-pieces.test.mjs` (:282, :286) and `tests/sim/saved-game-spells.test.mjs` (:223, :226, :610), the three files the Goal hands to slice 14. `tests/view/account-screen.test.mjs`, `judging-cache-page.test.mjs` and `previous-save.test.mjs` use `SAVED_GAME_VERSION ± 1`, which follows the constant. `tests/sim/saved-game-tiers.test.mjs:1` ("the two checks of the load that version 22 adds") is history, not the current version. `guidelines/coding-saved-game.md:100` and both copies of `backup_and_restore.md` name the constant with no number. The executor's list agrees.
- **Which failures the raise causes in `tests/sim/` and `tests/view/`.** I ran every test file under `tests/sim/` and `tests/view/` that imports or loads the saved game (32 files, plus `hints.test.mjs`) on the head's build: 864 tests, 858 passed, 6 failed. Five are in the three files the Goal names: previous-programs ×2, saved-game-pieces ×1 (version 13), saved-game-spells ×2. That matches the executor's list exactly. The sixth is `tests/view/account-screen.test.mjs` „Pokaż podpowiedzi od nowa” in the page brings every hint of the standing game back, and the game saves it. The raise does not cause it: its fixture (`:2000`) holds `shown: ["whoGoes", "streak"]`, which the data of slice 12 no longer hold. Its document is written with `VERSION = SAVED_GAME_VERSION` (`:1932`, `:1947`), so at the base (constant 22) it is refused as `shape` in the same way. See Declined to judge.
- **Comments.** The new comments give the reason (the hints raise the version; D-206, D-482), as `coding.md`, "Comments", requires. The constant's JSDoc was not changed and lists no history of the versions.
- **The executor's own-work check.** It aims at the weakest point, version 22 refused as `version` while the game would otherwise load, and the check (constant at 22 → `shape`, at 23 → `version`) would catch that requirement unmet. The slice changes no screen, so no walk through the running product is due, and the executor gives that reason.
- **Reserved choices.** None taken.
- **Code made only to pass a test.** None. The only product change is the constant.

## Declined to judge

- `tests/view/account-screen.test.mjs:1993-2009` fails at the head. This is outside the reviewed range: it comes from slice 12 (the new identifiers of the hints in `src/browser/sim/data/hints.ts`), and its document uses the constant, so it fails at `b4c51d4b` too. I inferred that from the code and did not run it at the base. Slice 13's Goal does not name it as a failure it leaves. Flagged for the orchestrator: check that a later slice owns it.
- The row of `previous-programs.ts` in `guidelines/testing.md` now says the reader test covers a document of each version up to 23, but `tests/sim/previous-programs.test.mjs` holds no version-23 document until slice 14. The plan puts both edits where they are, so for this slice the row runs ahead of its test as planned. The review of the whole change should confirm that slice 14 makes it true.
- `tests/sim/saved-game.test.mjs:1959` ("the one before the current version 19") is a stale comment of an earlier raise, outside the range.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/saved-game.test.mjs` (07:32:44–07:34:00) | 0 | 73 of 73 pass |
| `node --test` on the built `dist` of the head for 32 files that touch the saved game plus `tests/sim/hints.test.mjs` (see below), 07:34:08–07:34:36 | 1 | 864 tests, 858 pass, 6 fail: previous-programs ×2, saved-game-pieces ×1, saved-game-spells ×2 (named by the Goal), account-screen ×1 (from slice 12, above). `hints.test.mjs` passed. |
| `python -B -c "…slice_size count of the four browser-view guideline files…"` (the slice's third check) | 0 | `126646` |
| `git grep` searches by the old value (listed above) | — | as reported |

The 32 files: `tests/sim/{catch-up,character-maps,content-revision,death,discovery,joined-program,judging-record,loop-record,loop,pressure,previous-programs,program-list,saved-game-pieces,saved-game-spells-cast,saved-game-spells,saved-game-suppression,saved-game-tiers,team,weapon-wear}.test.mjs` and `tests/view/{account-screen,combat-line-spells,end-question,end-window-game,game-saver,judging-cache-page,login-card-focus,owner-panel,previous-save,scene-picture,trip,uncaught-failure}.test.mjs`.

**Not run:**
- `npm test -- tests/sim/hints.test.mjs` as its own command. Its file ran in the `node --test` batch on the same build of the head and passed. `npm test -- <file>` would only have rebuilt that same build first.
- The StrykerJS run that `guidelines/testing.md`, "Mutation testing", gives the reviewer for a changed simulation file (`saved-game.ts`). Unverified, for two reasons. First, the slice changes only the literal of a numeric constant, which the default mutators of StrykerJS do not mutate. Second, StrykerJS's initial test run uses all of `tests/sim/*.test.mjs`, and three of those files fail at this head by plan, so the dry run would abort.
- The full gate (`npm test` with no file), which the handoff forbids. The foundation check was not run either, because the slice names none.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/saved-game.ts:230-290`, `:1815-1837`: `oneOf`/`uniqueOf`/`hints`, to check how the hints are read at the trust boundary.
- `src/browser/sim/data/hints.ts` (grep for the identifiers): whether the identifiers the tests use exist in the data.
- `tests/sim/saved-game.test.mjs:2120-2370`, `:2990-3065`, `:5050-5111`, `:5671-5694`: the ranges the diff touches and the crafted-document test that applies `CRAFTED`.
- `tests/view/account-screen.test.mjs:1932-1956`, `:1990-2009`: to explain the sixth failure.
- `scripts/test.py`, `scripts/test-node-file.mjs` (grep): how one file is run, so that I could run the batch on the same build.
- `.the-way/product-guidelines/testing/template.md` (section on trust boundaries, grep): the form of the guideline the change edits.

## Working copies

- `.runs/review-13/` held two logs (`saved-game.log`, `related.log`). It was removed before I returned. I made no worktree or clone. `dist/` (ignored) was rebuilt by `npm test -- <file>`. The reviewed worktree's tracked files, index and branch are unchanged (`git status --short` empty).

## Unread material

- `.runs/task-cycles/samouczek/task-frozen.md`: read only the dispatched passages, lines 60–67 (item 10 at 65) and 183–190 (Q11 at 187–189).
- `foundations/decisions.md`: D-206 (3910–3962) read whole. D-482 not opened, because only its identifier is cited in the comments of the slice, and its load-related claim is carried by item 10.
- `.the-way/product-guidelines/testing/template.md`: read only the section list and the notes on the required rules (lines 49–94), because the change only extends two table cells.
- Everything else the dispatch names (`guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-saved-game.md`, `foundations/invariants.md:1048-1056`, the named test ranges): read whole or in full.

## Searches not found or unclear

- No literal 22 as the current version outside the three files the Goal hands to slice 14 (search by the old value, as above).
- Unclear: whether a later slice owns the failure in `tests/view/account-screen.test.mjs:1993` (from slice 12). Slice 13's Goal does not name it, and I was not given the plan.
