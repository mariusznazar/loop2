# Report: executor-20 (Slice 20)

**Status:** done

## Commits and files

- `1d05f430d` feat: carry the games of version 46 and tell when a carried player meets the new fight
- `f7d93ddf0` test: leave the first attack out of the sentences the carrying of the old fight holds (drops one `decision:` line)

| File | + | - |
|---|---|---|
| `src/browser/sim/carried-save.ts` | 8 | 0 |
| `tests/sim/carried-document-46.mjs` (new) | 2276 | 0 |
| `tests/sim/carried-fields-46.test.mjs` (new) | 8 | 0 |
| `tests/sim/carried-save.test.mjs` | 18 | 0 |
| `tests/sim/carried-trees.test.mjs` | 85 | 0 |
| `tests/sim/carried-versions.test.mjs` | 103 | 3 |

What was made: the report of the carrying has one new field, `fightChanged`: true where the document is older than version 47 and the Understanding of the carried game holds a creature, false otherwise. Slice 21 makes the sentence from it. The rest the section asks for the reader already did (the former names of Slice 18 and earlier); this slice adds the tests that hold it, for versions 44, 45 and 46. `carried-document-46.mjs` is `DOCUMENT` of `tests/sim/saved-game-fixture.mjs` at `089ac980d`, copied by a script, only the name changed.

Not changed though named in *Change*: `carried-document-45.mjs`, `carried-fields-44.test.mjs`, `carried-fields-45.test.mjs` (they stand), `carried-fields-versions.test.mjs` (45 is on `main`, so no exception is written; it asks for the file of 46, which now stands).

## Checks

- `heavy.py -- npm run build`: 0 (before and after the code).
- Written first, before the code, `heavy.py -- node --test --test-concurrency=2` on `carried-fields-46`, `carried-versions`, `carried-save`, `carried-trees`, `carried-fields-versions`: exit 1, 173 passed, 2 failed, both by assertion on the missing `fightChanged` (`carried-save.test.mjs`). The other new tests passed at once, since the reader already had the behaviour; each was then seen failing on broken code (below).
- After the code, the same command on the 11 files of *Checks* with `carried-fields-46` and, beyond them, `carried-decisions` and `tests/view/carried-notice.test.mjs`: exit 0, 306 passed.
- `heavy.py -- node --test --test-concurrency=2 tests/sim/carried-sweep-{1,2,3,4}.test.mjs`: exit 0, 4 passed, 3.6 minutes.
- `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0 on the first commit; run again after the `decision:` line was dropped, `0 errors`.
- `npx prettier --check` on `carried-save.ts` and, after the last edit, on `carried-versions.test.mjs`: 0; `prettier --write` left the other test files unchanged. `npx eslint` on `carried-save.ts` and the changed test files, the new `carried-fields-46.test.mjs` left out: no finding.
- After the second commit's edit: `carried-versions`, `carried-save`, `carried-trees`, `carried-fields-46`: exit 0, 173 passed.

Breaks, each made in the built `dist/browser/sim/` for one run of the test that should detect it (`node --test --test-name-pattern=… <file>`) and restored; every one exit 1 by assertion, and the four files above exit 0 after:

| Break | Test that failed |
|---|---|
| row of `kickPaw` taken out of the former names | „Kopnij w łapę” as „Kopnij”, versions 44 to 46 |
| `besides` of „Idź” dropped | the document of version 46 |
| the strict load takes version 46 | the document of version 46 (`save-version`) |
| points spent not compared with points earned | the trees, versions 44 to 46 |
| a held creature proves no attack | „Przeciwnik szykuje” and „Wytrzymałość”, versions 44 to 46 |
| a map run with a fight going on read as ended | a map run in a fight, versions 44 to 46 |
| `leaveAtLeast` of the camp not read | the fields of version 46 |
| the new fight counted from 46 | `fightChanged` |
| no creature asked for | `fightChanged` |

Not run: the full suite (CI's run). No check ran longer than 15 minutes; no long measurement is left.

## Own-work check

Requirement most likely unmet: „true where the document is older and its player knows a creature” for the real documents of every version, since the test of the field sets the version on the document of today. A probe carried each full document of versions 24 to 46 (all hold the wolf): `fightChanged`, „Przeciwnik szykuje” and „Wytrzymałość” true for all, no `kickPaw` left in any program, the emptied trees those of a removed branch (31 „Unik przed ciosem”, 32 to 46 „Kopanie”), one loss in 24 to 26 (the gone skill, as before) and none from 27. The probe imported `carriedSave` from `dist` and the documents from `tests/sim/`, and printed these values per version.

## Walk

The slice alters nothing a user sees: the new field is read by no screen yet, and what the reader does with an older game is unchanged. The walk of the carried game with its sentence belongs to Slice 21, whose game „saved on `main`” is one of version 46.

## Reaches beyond the dispatch

- D-143 and D-1244 whole in `foundations/decisions.md`: the handoff gives only their rows, and the tests quote D-1244.
- `src/browser/sim/carried-elements.ts` (in place of the stale range of `carried-programs.ts`, as merge-5-report says), `carried-trees.ts`, `completed-understanding.ts`, `former-names-lookup.ts`, `data/former-names.ts`, parts of `data/skills.ts`, `skills.ts`, `carried-outings.ts` and `carried-programs.ts`: what the reader already does and the thresholds and costs the expected values rest on.
- `git diff 089ac980d HEAD` of `data/skills.ts`: the thresholds and costs of the old game.

## Working copies

`.runs/executor-20/` held the old fixture, two editing scripts, the script of the breaks, the probe and the outputs of the runs; removed. The breaks touched only the ignored `dist/`, restored.

## Other places that state what changed

Searched, whitespace between words free, over the files git lists: `carried-document-45/46`, „versions 24 to 4x”, `keptProgram` (each place that lists the fields of the report), „no test checks any part of this decision”.

- Changed: the head of `tests/sim/carried-versions.test.mjs`.
- Only named, outside *Change*: `foundations/decisions.md`, D-1244, *Verification*: „No invariant and no test checks any part of this decision” no longer holds. Tests now hold „It is true for a player who knows a creature …” (`carried-save.test.mjs`) and „holds „Kopnij” wherever …” (`carried-versions.test.mjs`, and before this slice `former-names.test.mjs`).
- Only named, outside *Change*: `tests/view/carried-notice.test.mjs:20-22`, the made-up report there has no `fightChanged`; Slice 21 adds it with the sentence.

No code was taken over from code that exists. The new case of version 46 and `carried-fields-46.test.mjs` repeat the shape of those of 45, as `guidelines/coding-saved-game.md` asks.

## Unread material

The task and the plan beyond the passages given, as the handoff says. `.runs/task-cycles/walka-z-zapowiedzia/reports/merge-5-report.md`: the headings, the lines that name Slice 20 or 46, and the section on Slices 18 to 21, read by search; of „Other unmade slices made out of date” only the line of Slice 33, which names D-547 for Slice 20. Of the files changed, the middle of `carried-versions.test.mjs` (lines 420-480, 565-830) and `carried-save.test.mjs` from line 330 on were not read whole; the changes there are additions in places read.

## Searches not found or unclear

- The section names version 46 for the new record in places („older than version 46”); the requester's 47 was followed, so 46 counts as older.

## Choices

- „Knows a creature” is read from the Understanding of the carried game, not of the document: a creature the data no longer hold, or a list nobody can read, counts as none. Rejected: the raw list, which would show the sentence to a player whose game holds no creature. Cost if wrong: one condition.
- The version of the new fight stands as a constant of its own, 47, not as the current version, so a later raise does not make the sentence show to players who already have the new fight. Rejected: `rescued` or `SAVED_GAME_VERSION`. Cost if wrong: a sentence shown once too often.
- „The programs of loops” with „Kopnij w łapę”: a loop's program is not carried (D-546, the list carries it), so the test holds that a loop with that rule ends exactly as one with „Kopnij”, with nothing lost.
- The line `decision: D-143` was dropped from one test: it only stands on that sentence, D-548 is what it holds.

## Problems

None.
