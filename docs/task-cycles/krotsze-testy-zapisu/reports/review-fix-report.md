PASS 69ffc6e808d5aac9f62ac6654d959252f8862848

Review of the fix, range 751a24f61..69ffc6e80. No blocking finding, one new Minor.

## Findings of the findings file

- **I1: fixed.** `firstHeld` is gone, so every later place the reader looks at is taken out in every document. `death-reads-missing-generation` is DETECTED on the new head (exit 1, naming `game.team.characters.*.generation`); it was missed at 751a24f61. The paragraph of `guidelines/testing.md` is now true.
- **I2: fixed.** 57a7c176b takes the sentence out, and `AGENTS.md` does not differ from the base 76717179d. That is answer b of question 6, so nothing rests on a relayed consent any more. The orchestrator tells me the human chose this way; the finding is closed by the file itself. The request still has to report the gap.
- **M1: fixed as proposed.** No carrying takes out two places of one field; `one-of-two-missing` is DETECTED. What remains, a throw hidden by the absence of *another* field in the same carrying, is stated in the doc of `carriesWithoutEach` and in `guidelines/testing.md`. The request should name it as well, since the old test read each place alone.
- **M2: void.** The sentence is gone.
- **M3: fixed.** Both comments say what a grouped carrying shows and what stays unseen.

## New findings in the fix

### Critical, Important

None.

### Minor

**F1. The check that the reader writes nothing covers only the whole documents.** `tests/sim/carried-reading.mjs`, `watchedCarrying` and `withoutPlaces`. The readings without a place now share the rest of the document with the original, where they had a full copy before. The assertion runs once, before those readings. A reader that wrote to its document only where something is missing would change the shared document for the readings after it, with no message. No such writing exists today: the reader's inputs are held by `simulation-inputs`, and the document stood unchanged in my run of `withoutPlaces`. Comparing the text of the document once more at the end of its walk would close it. It blocks nothing.

## Declined to judge

None.

## Checks

| Command or method | Result |
|---|---|
| `withoutPlaces` against a full copy with the same place taken out, for each place of the document of version 33 and of every full document | 17 863 places, 0 different; no source document changed |
| `node review-probe.mjs <copy of the head>` | the two breakages lost before are DETECTED; `death-reads-missing-uses` is not, as at the base |
| `node --test --test-concurrency=2` on carried-fields, carried-fields-33, carried-fields-40 | 4 pass, 0 fail, 66 s |
| the author's result files, read: undetected breakages | base: `skipped-read-beside-38` and `death-reads-missing-uses`; after the fix, of 25: the same two |
| `foundation_check.py` | 0 errors |
| `check_instructions.py` | 0 error, 0 warn |
| Prettier on the two changed test files | clean |

Unverified: the times on GitHub. The author expects 11 to 14 s a version against the goal of 15 s, which leaves little room; the request's run shows it. Not repeated: the author's 25 breakages and the run of all `carried-*`. No check ran over 15 minutes.

## Reaches beyond the dispatch

None.

## Working copies

`.runs/review-fix/head` (`dist/`, `package.json`, `tests/sim/`, a script comparing `withoutPlaces` with a full copy), removed with its directory.

## Unread material

None.

## Searches not found or unclear

None.
