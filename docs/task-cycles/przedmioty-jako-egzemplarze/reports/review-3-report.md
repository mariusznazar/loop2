PASS 930d715cda82e138517ad199a046793c77a1344c

# Review of slice 3 — the reader of previous programs reads documents of version 14

Range: base `a978acfb`, head `930d715c` (`git rev-parse HEAD` = `930d715cda82e138517ad199a046793c77a1344c`, confirmed). One commit, `930d715c`, changing `tests/sim/previous-programs.test.mjs` only (+14 / -5). `src/browser/sim/previous-programs.ts` is unchanged.

## Findings

### Critical

none

### Important

none

### Minor

1. `tests/sim/previous-programs.test.mjs:859-863`: the precondition of the case "a program of a document of version up to 12 with the former „Uderz — patyk” …" now says one thing and checks another. Its message is "precondition: version 12, the last that wrote the former strike, is below the current version", but the assertion is `assert.equal(SAVED_GAME_VERSION, 14, …)`. The case needs only the condition its message states: version 12 is below the current version. That condition is the case's trait from the requirement (D-401, D-443). Pinning equality to 14 checks a technical value instead. `guidelines/testing.md`, "Behaviour, not implementation", says a precondition "sprawdza cechę przypadku wynikającą z wymagania, nie techniczną strukturę danych". As written, the next raise of the save version fails this case for no change of the behaviour it protects, and the reader of the message expects a `<` comparison it does not find. The fix is small, for example `assert.ok(SAVED_GAME_VERSION > 12, …)`. The equality precondition at `:264-268` is different and right: there the table's last document must be the current version. The base had the same equality (13), so the slice took this over rather than introduced it. It changed the message without changing the assertion. Minor: the case still protects what it should today.

## What I checked, and why no blocking finding

- **Why the change is needed and where its source is (`guidelines/testing.md`, "Changing an existing test").** Each changed expectation follows from the data: `SAVED_GAME_VERSION` is 14 at the base (`git show a978acfb:src/browser/sim/saved-game.ts` line 107), raised by slice 2 under D-206 and task point 9 (`task.md:44`). D-401 says the reader reads "from 1 up to the game's current one". The commit message names D-401. Nothing was weakened. The table gains a document of version 14, the readable-version loop gains 14, and no assertion moved from equality to containment.
- **Is the reader right for version 14 without a change?** `readableVersion` (`src/browser/sim/previous-programs.ts:61-68`) bounds the version by `SAVED_GAME_VERSION` itself. Items from version 9 on carry four keys (`:71-77`, `:181-185`). The load still writes and reads program items with exactly `id`, `name`, `program` and `contentRevision` (`src/browser/sim/saved-game.ts:517`). `git diff a3512c15..a978acfb` changes neither `programs.ts`, `program.ts`, `action-targets.ts` nor the program types in `types.ts`, so a program of version 14 has the shape of one of version 13. The new `14` entry (`tests/sim/previous-programs.test.mjs:254-262`) matches what the game writes. Leaving the reader's code unchanged matches the slice's goal ("nothing else of the reader changes").
- **Would the tests catch a broken reader?** If the reader's upper bound were fixed at 13, the read of `documents[14]` in the loop at `:301` would return `{ ok: false }` and fail. The refusal case at `:1076-1091` now probes `SAVED_GAME_VERSION + 1` = 15, so a version above the current one is still refused. Version 13 stays covered as an earlier version, both by the table and by the boundary case of the former strike (`:901-925`). D-401's *Verification* asks for "a program of version 13 holding the former kind skipped and named", so leaving that case at 13 is correct.
- **Hostile input at the trust boundary** (`src/browser/sim/previous-programs.ts`, `foundations/part_map.md:64-65`). The code at the boundary is unchanged. The existing cases now run against version 14 as the current version:
  - The hostile-value sweep `:1162-1183` runs on `DOCUMENT`, whose version is `SAVED_GAME_VERSION`. Each place gets each value of `HOSTILE_VALUES`: `null`, a boolean, 0, -1, 1.5, 2^53, texts, lists, objects that refuse to become text, and an own `__proto__`. Each place is also removed. Nothing throws, and the document is left as it was.
  - The version refusals at `:1076-1097` cover the following values, and none is accepted or thrown: 15, 0, 1.5, -1, `"5"`, 2^53, `null`, `undefined` and no version.
  - The extra- and missing-key cases, the crafted-`__proto__` case (`:385-411`), the Map, class-instance and prototype case, the deep-value and 200 000-item case, and the read-only (Proxy) case are unchanged and pass.
  - A version of the old shape is **not** refused by this reader, by design. D-401 reads every version from 1 up to the current one. Refusing version 13 is the load's job (D-206). Slice 2 tests it in `tests/sim/saved-game.test.mjs:2117` and `tests/sim/saved-game-pieces.test.mjs:255`, which lie outside this range.
  - The reader has no count cap of its own to check. D-401 sets none, and the long-list case shows that a very long list is read without error.
- **Foundation.** D-401, D-206, the invariants `save-version` and `previous-save-programs-reader`: the code and the tests do what they say. No foundation entry is written or changed by this range. No invariant test was changed in meaning: the cases marked `save-version` and `previous-save-programs-reader` keep their names, and the table of `guidelines/testing.md:177` still names them correctly.
- **Code that passes a test without meeting the requirement:** none. The range changes no product code.
- **Reserved choice:** none. No language, library, store, login method or place to run is settled.
- **The guidelines' other rules within reach** (`guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/testing.md`): no new test file, so `stryker.config.json` and the selection checks are not touched. No formatter-relevant change beyond the added literal, and `npm test -- tests/sim/previous-programs.test.mjs` passes. No simulation source file was changed, so the mutation run that "Mutation testing" requires for changed `simulation` files has nothing to mutate.
- **The executor's own-work check** names the requirement where the slice is weakest: the reader's upper bound reaching 14. Its check, the `14` document in the readable-version loop together with the preconditions, would catch that requirement unmet. Its walk: the executor names no change a user sees, and that is correct. Readable versions follow `SAVED_GAME_VERSION`, which slice 2 raised, and this slice changes only a test.

## Declined to judge

- The load's refusal of a document of version 13 (`src/browser/sim/saved-game.ts`, the tests at `tests/sim/saved-game.test.mjs:2117` and `tests/sim/saved-game-pieces.test.mjs:255`): this is slice 2's work, outside this range. I only noted that it exists.

## Checks run

- `git rev-parse HEAD` → `930d715cda82e138517ad199a046793c77a1344c`, exit 0.
- `git diff a978acfb..930d715c` and `git log --stat a978acfb..930d715c` → exit 0. One commit, one file.
- `git show a978acfb:src/browser/sim/saved-game.ts | grep -n "SAVED_GAME_VERSION ="` → line 107, `= 14`, exit 0. This is a static check that the base test, which asserted 13 at `:256-257` and `:851-852`, failed on the base. I did not rerun the base.
- `git diff --stat a3512c15..a978acfb -- src/browser/sim/programs.ts src/browser/sim/program.ts src/browser/sim/action-targets.ts src/browser/sim/previous-programs.ts`, and the same diff of `types.ts` filtered for program types → empty, exit 0. Earlier slices left the program shape unchanged.
- `npm test -- tests/sim/previous-programs.test.mjs` → exit 0.
- `npm test -- tests/view/previous-save.test.mjs` → exit 0.
- `python -B .the-way/elements/common/foundation_check.py` → exit 0, "0 errors".
- Not run: the full `npm test`, which belongs to the orchestrator. StrykerJS was not run either: no simulation source file changed.

## Reach beyond the handoff

- `src/browser/sim/saved-game.ts:505-534` (`programList`): to confirm the keys of a program item in a document of version 14.
- `tests/sim/saved-game.test.mjs` and `tests/sim/saved-game-pieces.test.mjs`, searched by Grep for the refusal of version 12/13: to settle whether "a version of the old shape refused" belongs to this boundary or to the load's.
- `tests/view/previous-save.test.mjs`, searched by Grep for `SAVED_GAME_VERSION`: to see whether it pins a version number.

## Working copies

None made. No worktree was needed, since every check ran on the reviewed worktree without changing a file. The directory `.runs/review-3/` was not created. The background command's output stays in the harness's task directory, outside the repository, and is no copy of mine in the product.

## Unread material

- `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md`: I read lines 40-47, which include the line 44 the handoff names, not the whole file. The handoff names only line 44.
- Everything else the handoff names was read whole:
  - D-401 and D-206;
  - the two invariants;
  - `foundations/part_map.md:34-65`;
  - `guidelines/coding.md`, `guidelines/coding-simulation-module.md` and `guidelines/testing.md` (in two pages);
  - the executor's report;
  - `.the-way/task-cycle/review/SKILL.md`;
  - the diff;
  - the test file and the reader.

## Searches not found or unclear

none
