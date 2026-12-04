# Executor report — slice 2 of the task katalog-przedmiotow

## Status

`done with concerns`

Concerns: (a) two test files outside the slice's *Change* had to change, because the version raise breaks them (see "Reaches"); (b) the walk of the running product was not performed (see "Walk"); (c) the full gate was not run, as the handoff forbids.

## Commits (branch `task/katalog-przedmiotow`, base `f8912f0b`)

- `fa4e2d52` feat: the saved game is of version 16, and the reader of previous programs translates the former verbs into the verbs with a target
- `63d6ee60` docs: the table of trust boundaries in `guidelines/testing.md` names the version 15 refusal and the three translation cases

## Files changed (added / removed lines)

| File | + | - |
|---|---|---|
| `src/browser/sim/previous-programs.ts` | 21 | 0 |
| `src/browser/sim/saved-game.ts` | 3 | 2 |
| `tests/sim/previous-programs.test.mjs` | 146 | 5 |
| `tests/sim/saved-game.test.mjs` | 97 | 20 |
| `tests/sim/saved-game-suppression.test.mjs` | 6 | 3 |
| `guidelines/testing.md` | 2 | 2 |
| `tests/sim/saved-game-pieces.test.mjs` (reach, see below) | 4 | 4 |
| `tests/sim/saved-game-spells.test.mjs` (reach, see below) | 7 | 2 |

## What was done

- `SAVED_GAME_VERSION` is 16 (`src/browser/sim/saved-game.ts`), with one sentence in its comment on the three verbs.
- `previous-programs.ts`: `FORMER_ACTIONS` gains `eat`, `feedCampfire` and `lightItem`, each with `lastVersion: 15` and the item `FORMER_ACTION_ITEMS` gives. A document of version 16 is not translated, so a program with one of the three and no target is skipped by the check, as the Goal asks.
- `saved-game.test.mjs`:
  - the old current document is now `DOCUMENT_V15` (version 15, still refused as another version);
  - `DOCUMENT` is version 16 = version 15 plus one program, `PROGRAM_VERBS`, holding `eat` (berry), `feedCampfire` (stick) and `lightItem` (stick) with their targets;
  - `COPY_BASE` rule 3 was `strikeWithStick` (a former kind) and now is `strike` with `stick`; the copy's `lightItem` rule names `stick`;
  - `HEADQUARTERS` and the server-save case are version 16;
  - new case "the document of version 15 is refused as version, whatever its game holds" (`// invariant: save-version`);
  - the version loop of the other-version case is `[0, 10, 11, 12, 13, 14, 15, 17, -1]`, and "version 16 of another shape" became 17;
  - `equipped()` helper uses `{ kind: "eat", item: "berry" }`;
  - the pick case "a pick of a program number never given" changed from `{ 2: 4 }` to `{ 2: 5 }`, because the new program takes number 4 (the cause is the new program in the document, which the Goal asks for).
- `previous-programs.test.mjs`:
  - the table of readable versions gains version 16, precondition 16;
  - the "every kind of action of today" case drops `lightItem`, `feedCampfire` and `eat` (they are translated now; the D-443 *Verification* wording is "every kind of action of today that the reader translates none of");
  - new cases (names as in `guidelines/testing.md`):
    1. "a program of a document of version up to 15 with the former „Zjedz — jagoda” is read and appended with the eat with the berry as its target, and with exactly its content otherwise" (written first, see tests-first below);
    2. "... with the former „Zasil — ognisko” or „Zapal — patyk” is read and appended with the verb and the stick as its target";
    3. "a program of a version 16 document holding one of the three verbs with no target is skipped and named, and one holding it with its target is read as it stands";
    4. "a former verb beyond its kind is dropped, and the program is appended with the verb and its item as its target alone";
    5. "no value a document can hold, at any place of a program holding one of the former verbs, throws out of the reading, and the document stays as it was" (hostile values at each place, frozen document).
- `saved-game-suppression.test.mjs`: `LIVING` names `eat` with berry; `SPELL_LEAVES` names `lightItem` and `feedCampfire` with stick.
- `guidelines/testing.md`: the `saved-game.ts` cell gains "od wersji 16 także przypadek „the document of version 15 is refused as version, whatever its game holds”"; the `previous-programs.ts` cell gains the five case names above.

## Checks run (command, exit code, result)

Baseline, before my edits (on f8912f0b):
- `npm test -- tests/sim/saved-game.test.mjs` exit 1 (about 40 cases failing)
- `npm test -- tests/sim/saved-game-suppression.test.mjs` exit 1 (5 failing)
- `npm test -- tests/sim/previous-programs.test.mjs` exit 1 (2 failing)
- `npm test -- tests/sim/saved-game-pieces.test.mjs` exit 0
- `npm test -- tests/sim/saved-game-spells.test.mjs` exit 0

Final (on `63d6ee60`):
- `npm test -- tests/sim/saved-game.test.mjs` exit 0 (61 pass, 0 fail)
- `npm test -- tests/sim/previous-programs.test.mjs` exit 0 (36 pass, 0 fail)
- `npm test -- tests/sim/saved-game-suppression.test.mjs` exit 0 (5 pass, 0 fail)
- `npm test -- tests/sim/saved-game-pieces.test.mjs` exit 0 (14 pass, 0 fail)
- `npm test -- tests/sim/saved-game-spells.test.mjs` exit 0 (16 pass, 0 fail)
- `python -B .the-way/elements/common/foundation_check.py` exit 0 ("0 errors"). Two decision quotations were first flagged ("has text after the quotation", "stands in no binding sentence") and then fixed; the final run is clean.
- `npx prettier --check` on the changed `.ts` and `.mjs` files: clean after `--write` on the two test files that were not formatted. `guidelines/testing.md` is not reformatted: Prettier re-pads the whole Markdown table (90 lines changed), so I kept the 2-line edit. Markdown is not in the Prettier gate of `guidelines/coding.md` (TS/JS only).

Not run: the full `npm test` (forbidden by the cycle's limits). Not run: the other test files that build programs with the three verbs (`tests/balance/`, `tests/view/`, the invariant tests), which belong to slices 3 to 11 of the plan.

## Tests written first, and their failing runs

- Eat translation case (`previous-programs.test.mjs`, case 1): written first. With the eat entry's `lastVersion` set to 0 (translation off) the case failed: `npm test -- tests/sim/previous-programs.test.mjs` exit 1, with "a program of a document of version up to 15 with the former „Zjedz — jagoda” ..." among the failures. Restored to 15; the file then passed (exit 0). The feed and light cases (case 2) were written after the translations existed and passed on their first run; no failing run was recorded for them.
- Version 15 refusal (`saved-game.test.mjs`): with `SAVED_GAME_VERSION` set to 15 temporarily, `npm test -- tests/sim/saved-game.test.mjs` exit 1 (38 failing), including "the document of version 15 is refused as version, whatever its game holds". Restored to 16 and verified by grep.

## Own-work check (section 3)

- Requirement most likely unmet: a version 16 program with one of the three verbs *with* a target must still be read as it stands, and a version 15 program must get the target. Check: case 1 and case 3 (both versions) plus the hostile-value loop (case 5). Showed: all pass.
- Requirement: the version 15 document is refused as version, not as shape. Check: the `saved-game` case above. Showed: refused as version (pass); with the version constant back at 15 the case fails.
- The Goal asks for FORMER_ACTION_ITEMS to be read by the translation: case 1 deepEquals the translated program against `programStriking(EAT_BERRY)` with item `berry`.

## Walk (walkthrough.md)

Judged: the change alters what a user sees: the „Wciągnij programy z poprzedniego zapisu” button now brings back the three former verbs as verbs with a target, and a player's version 15 save is discarded as another version (accepted by D-206). I did NOT perform the walk in the running product: the slice's section gives no walk, and starting the product, a browser and a server with a version 15 previous save was outside what I set up. Unchecked cases: (1) the pull of a previous save with each former verb in the running product; (2) the saved-game discard in the browser. Covered only below the product, by the tests above.

## Reaches beyond the dispatch

- `tests/sim/saved-game-pieces.test.mjs` (not in *Change*): it asserted `SAVED_GAME_VERSION === 15` and refused the current game under versions 13 and 14. Changed to 16, and version 15 added to the refused list, plus the comment. Needed because its *Checks* name the file and it failed after the raise.
- `tests/sim/saved-game-spells.test.mjs` (not in *Change*): it asserted `SAVED_GAME_VERSION === 15` (two places, including "no second raise of the version") and refused version 14. Changed to 16; a refusal under version 15 added to the case of version 14. Same reason.
- Read ranges the dispatch did not name: none beyond the handoff's list, except the cited decisions and invariants read in part (see Unread).

## Other places that state what changed (section 1 search)

- Searched: `tests/`, `src/`, `scripts/`, `balance/`, `guidelines/`, `foundations/` for the literal patterns `SAVED_GAME_VERSION, 14|15` and `version: 14|15`. Found and changed: the two reach files above, and the saved-game and previous-programs tests (in *Change*). Other hits are refusal cases for a version other than the current, which stay as they are.
- Not searched: prose in `foundations/` (D-206, D-213 and invariant text) and in `src/browser/view/` for "version 15" as a number; not searched for the word in comments outside those folders.
- Changed in the foundation? No. D-401, D-443, `save-version`, `previous-save-programs-reader` were not edited by this slice (the foundation rows were written by another agent).
- Comments in `saved-game.test.mjs` that named version 15 as current were updated (the document comment block, the version 14 test comment, D-206 line).

## Choices made (with the way rejected and its cost)

1. The version 16 document is the version 15 document plus one program (`PROGRAM_VERBS`) holding the three verbs with targets. Rejected: putting the verbs into the copy's rules, which would change the copy's comparisons in several cases. Cost if wrong: small; one program-number case changed (`{2:4}` to `{2:5}`).
2. `COPY_BASE` rule 3: `strikeWithStick` replaced by `strike` with `stick`. Rejected: keeping the former kind, which the current load refuses as shape. Cost: small.
3. The assertion `SAVED_GAME_VERSION === DOCUMENT_V14.version + 1` became `DOCUMENT_V14.version < SAVED_GAME_VERSION`, since the gap is no longer one.
4. Translation entries use `lastVersion: 15` for the three verbs (the last version that wrote the kind without a target). Rejected: a generic rule per version. Cost: none now.
5. The "every kind of action of today" case no longer lists the three verbs, since they are translated. Rejected: keeping them and expecting translation there, which would mix two cases. Cost: none.

## Problems observed

- Before my change, about 40 cases of `saved-game.test.mjs` failed. The cause I saw in the log is the document's `lightItem` without a target (and the copy base's `strikeWithStick`). I fixed both together and did not isolate each one's share; the tests pass now.
- Prettier cannot be applied to `guidelines/testing.md` without a 90-line re-pad of its table; left as is.

## Working copies

- `.runs/executor-2/` holds logs of my runs (`base-*.log`, `run*.log`, `final*.log`, `break-*.log`, `foundation-check*.log`). They are outputs, not working copies, and sit in the ignored `.runs/`.
- A copy of `src/browser/sim/saved-game.ts` I made for the version-15 break test (`.runs/executor-2/saved-game.ts.keep`) was removed; the file was restored to 16 (grep verified).
- No worktree was created by me; the worktree `katalog-przedmiotow` is the task's own.

## Unread material

- Read whole: `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `ui_check.md`, `walkthrough.md`; `guidelines/coding.md`, `testing.md` (in three reads), `coding-simulation-module.md`, `coding-saved-game.md`; `src/browser/sim/previous-programs.ts`; `.ai/rules/git.md`.
- Read in part only: `tests/sim/saved-game.test.mjs` (lines 100-175, 1560-1575, 1660-1830, 2330-2370 and the lines I edited; NOT `1500-1560`); `tests/sim/previous-programs.test.mjs` (lines 1-300 in parts, 743-942, and the cases I wrote); `tests/sim/saved-game-suppression.test.mjs` (lines 60-80, 318-335, 412-425); `src/browser/sim/data/items.ts` (lines 236-258, the dispatch range).
- `foundations/decisions.md` D-401 (4320-4337) and D-443 (8840-8866) read; `save-version` (1048-1056) and `previous-save-programs-reader` (1378-1386) read.
- Not read: D-206 (3918-3969), D-213 (688-731), D-386 (4269-4286), `foundations/part_map.md` (34-65). The task passages were taken from the handoff as it carries them, not from `task.md`.
- Not read: `.runs/task-cycles/katalog-przedmiotow/plan.md` and `cycle.md` — not mine to read, per the handoff.

## Searches not found or unclear

- Unclear: whether `foundations/decisions.md` D-206 and D-213 state the current version number in prose; I did not check them (see the not-searched list).
- Unclear: whether the walk of the pull is due in a later slice; the slice's section does not say.
