# Executor report, slice 4: the game state and its save hold the faults of rules

**Status:** done with concerns

**Commit:** 59e81cea on `task/podpowiedzi-bledow-programu` (one commit, on top of 3167a475)

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/types.ts` | 18 | 0 |
| `src/browser/sim/game.ts` | 1 | 0 |
| `src/browser/sim/saved-game.ts` | 60 | 1 |
| `tests/sim/saved-game.test.mjs` | 120 | 4 |
| `tests/sim/saved-game-fixture.mjs` | 12 | 2 |
| `tests/sim/saved-game-documents.mjs` | 2 | 0 |
| `tests/sim/carried-fields.test.mjs` | 2 | 1 |

`saved-game-documents.mjs` is not in the slice's *Change*. It holds the full documents that `carried-fields.test.mjs` reads; its `ended()` helper had to clear the new field, or the document of an ended run would be refused. Named here as a file outside the *Change*.

## Changes made

- `SAVED_GAME_VERSION` 29 → 30. The base (`main`) still holds 29, so the number is 30.
- `GameState.ruleFaults: RuleFaults` with `rules` (by rule identity: `reason`, `waitedMs`) and `outing` (`{ map, character }` or null). `newGame` sets `{ rules: {}, outing: null }`. Nothing writes an entry yet.
- The strict reader reads `ruleFaults` after the counts and the run. It refuses as `shape`:
  - a missing or unknown key (in the field, in `outing`, in an entry);
  - a reason off the list;
  - a `waitedMs` that is not a finite number from 0 to 15 000;
  - an entry while `ruleCounts` is null, or for a rule the counts lack;
  - an entry below 15 000 with no map run or with one that has ended;
  - `outing` set during a map run, or with no entry;
  - `outing` null while an entry stands and no map run is going on (see choice 1);
  - an `outing` whose map is not in the data or whose character is not in the team.
- Older saves: `carried-save.ts` builds from `newGame`, so it needs no change. The field is listed as passed over in `carried-fields.test.mjs` with the reason "the faults of rules start anew", and the name is allowed as a branch there.
- Fixture: the current document (`DOCUMENT`) holds entries of all three reasons, one still counting (7500.5 ms on a run going on). `HEADQUARTERS` holds none.
- Tests: one load test for the current document and for an ended run with its outing; one test for the headquarters document (no map run); refusal rows in `CRAFTED` (about twenty), one per listed refusal, plus the extra cases in choice 1 and the outing cases. The helper `dead()` and the `ended()` helper in `saved-game-documents.mjs` clear the faults, because the ended documents built on the running fixture hold entries that an ended run cannot keep. Each of the 17 `run.completion` assignments in `saved-game.test.mjs` got the same reset.

## Choices

1. **Outing null after an ended run with an entry is refused.** The slice's list names "outing null while there is no map run and an entry stands". I read "no map run" as "no run going on" (`run === null` or ended), so an ended run with an entry and no outing is refused too. The game never writes that state, since the outing is set when the run ends. Rejected: the literal reading, which would load a state the game never makes. Cost if wrong: a save the game wrote could be refused; I found none in the tests.
2. **`waitedMs` is any finite number, not an integer**, as the slice says. The fixture uses 7500.5 to hold that. Cost if wrong: none found.
3. **`outing` carries `{ map, character }`**, with the names the slice's words suggest ("the map and the character"). Rejected: `mapId`, the name the run uses, to match the slice's wording. Cost if wrong: a rename only.
4. **Fail-first order was not kept.** I wrote the fixture, tests and code in one pass and built after the code, so I did not capture a failing run before the reader existed. The refusal rows pass on the base too, for the wrong reason (the field is an unknown key there). Stated as a gap; the load test for the current document is the one that would have failed on the base.

## Checks run

| Check | Command | Result |
|---|---|---|
| Build | `npm run build` (through `heavy.py`) | exit 0 |
| Typecheck | `npm run typecheck` (direct, after the queue rule changed) | exit 0 |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | "0 errors" |
| Focused batch, 8 files | `node --test --test-concurrency=3 tests/sim/saved-game.test.mjs tests/sim/saved-game-admitted.test.mjs tests/sim/carried-fields.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-save.test.mjs tests/sim/former-names.test.mjs tests/view/page-saved-game.test.mjs tests/view/page-carried-save.test.mjs` (through `heavy.py`) | 212 pass, 0 fail, exit 0. This run started before the last change to `saved-game-documents.mjs`; its node process read the files when it started its turn, so it saw the latest state, but I did not confirm that from timestamps. |
| `saved-game.test.mjs` alone | `node --test tests/sim/saved-game.test.mjs` | 85 pass, 0 fail, exit 0 |
| `carried-fields.test.mjs` alone | `node --test tests/sim/carried-fields.test.mjs` | 5 pass, 0 fail, exit 0 |

Mismatch in the handoff: the slice's `Checks` ask for the batch through the queue for a "larger batch", and the coordinator's later message changed the rule for build and typecheck. I ran the typecheck directly once there was 7 GB free, and stopped my queued typecheck process (PID 22432), which had been waiting. The build ran through the queue before that change.

Not run:
- `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs`: expected to fail (they hold version 29) until Slice 5.
- `tests/sim/saved-game-made-here.test.mjs`, `tests/view/*` beyond the two listed: not in the slice's checks; not run.
- Mutation testing (StrykerJS): not run; `simulation` changed, and the guidelines require the reviewer to run it.
- The full `npm test`: not run locally, per the cycle's limits.

## Working copies

None made. I worked in the worktree itself. The logs in `.runs/` (`executor-4-*.log`) are the outputs of the checks above and stay there, ignored by git.

## Other places that state what changed

- Save version literal: `src/browser/sim/saved-game.ts` (changed); `tests/sim/saved-game-fixture.mjs` (both documents, changed); `tests/sim/saved-game.test.mjs` comment at the version test (changed to "30 is the current version ... 29, 28 ...").
- `tests/sim/saved-game-pieces.test.mjs:283`, `tests/sim/saved-game-spells.test.mjs:233,644`: state 29; named, not changed (Slice 5).
- `tests/sim/world.test.mjs:212,299`, `tests/sim/hatchet-gathering.test.mjs:268-278`: the number 29 in other meanings (a day count, a wear value), not the version; named only.
- Searches not found or unclear: none.

## Unread material

- `foundations/decisions.md` D-206, D-213, D-386 and the two invariants were read whole at the given ranges.
- `guidelines/coding-saved-game.md` and `guidelines/testing.md` were read whole, not only at the handoff's ranges. The `guidelines/coding.md` file was read whole.
- `src/browser/sim/carried-save.ts` was not read beyond the lines that build from `newGame`.
- `task.md` To do 5 and Q5 were read at the given ranges; the plan's section was taken from the handoff.

## Defects left uncorrected

none

## Fix of the review's findings (slice-4-findings.md)

**Fix commit:** 4135f18f on `task/podpowiedzi-bledow-programu` (range from 59e81cea; files: `src/browser/sim/saved-game.ts`, `tests/sim/saved-game.test.mjs`)

- **I1 (mark after „Zakończ” refused): fixed.** Finding confirmed. The reader refused any set outing once no map run stood. The condition now refuses an outing only with no entry or while a run goes on; an entry with no outing is refused only while no run goes on. Failing test first: the new headquarters case with `run: null`, `countsProgram` set, a 15 000 mark and its outing failed on the build before the fix; it passes now.
- **I2 (outing of another map or character): fixed.** Finding confirmed. With a run in the document, the outing must name that run's map and character. Failing test first: the crafted rows "an outing of another map than the ended run's" and "an outing of another character than the ended run's" loaded before the fix (the crafted test failed on the first row); both are refused now.
- **I3 (discovery case refused for the wrong reason): fixed.** Finding confirmed. "a discovery held without a map run" now clears `ruleFaults`, so it tests the discovery check again.
- **I4 (Prettier): fixed.** Finding confirmed. `prettier --write` on `tests/sim/saved-game.test.mjs`; the check below passes on all seven touched files.

Checks, each with its exit code (run after the fix):

| Check | Command | Exit / result |
|---|---|---|
| Red, before the fix | `node --test tests/sim/saved-game.test.mjs` on the build of 59e81cea | 1 (2 failures: headquarters I1 case, crafted I2 row) |
| Save tests after the fix | `node --test tests/sim/saved-game.test.mjs` | 0 (85 pass) |
| Prettier | `npx prettier --check` on game.ts, saved-game.ts, types.ts, carried-fields.test.mjs, saved-game-documents.mjs, saved-game-fixture.mjs, saved-game.test.mjs | 0 |
| Carried fields | `node --test tests/sim/carried-fields.test.mjs` | 0 (5 pass) |
| Carried versions | `node --test tests/sim/carried-versions.test.mjs` | 0 (16 pass) |
| Build | `npm run build` | 0 |
| Typecheck | `npm run typecheck` | 0 |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 0 ("0 errors") |
| Focused batch, 8 files | `node --test --test-concurrency=3` on the eight files of the slice's checks, through `heavy.py` | 212 pass, 0 fail |

Not run: Stryker, the full `npm test` (as before). `saved-game-pieces` and `saved-game-spells` remain expected failures until Slice 5.

Defects left uncorrected: none found beyond the four findings.

## Fix F1 (slice-4-fix-findings.md): the two outing refusals tested with no map run

**Fix commit:** (see the commit line below) on `task/podpowiedzi-bledow-programu`; files: `tests/sim/saved-game.test.mjs` only. No product code changed.

- The crafted cases "an outing of a map the data lack" and "an outing of a character the team lacks", which stood on a document with a run still in place, were removed. Their two refusals are now two `assertRefused` calls in the headquarters test, with `run: null`, `countsProgram` set and a 15 000 mark: map "nowhere" and character 9, which the team lacks. A precondition asserts that character 9 is not in the headquarters team.
- Mutation check, on a copy of the built load under `.runs/executor-4/` (removed afterwards):
  - M1, the team check `characters.has(character)` removed: exit 1, 84 pass, 1 fail — "an outing of a character the team lacks, with no map run". Log: `.runs/executor-4/M1_character_check.log` (removed with the copy).
  - M2, the data check `oneOf(read.map, MAPS)` replaced by the raw value: exit 1, 84 pass, 1 fail — "an outing of a map the data lack, with no map run".
- `node --test tests/sim/saved-game.test.mjs` on the file as committed: exit 0, 85 pass, 0 fail.
- `npx prettier --check tests/sim/saved-game.test.mjs`: exit 0.
- Working copy `.runs/executor-4/`: removed with a literal path, `ls` shows no such directory.
