# Report of the return step

- **Status:** done
- **Commit:** `bc3b8ddd`

- `foundations/decisions.md`: +4 -4
- `src/browser/view/game-saver.ts`: +2 -1
- `src/browser/view/game-view.ts`: +1 -1
- `src/browser/view/state-store.ts`: +6 -2
- `tests/view/game-saver.test.mjs`: +1 -1

## Settlements and their places

All ten rows were written in the change; the return step found none missing.

| Row | Place |
|---|---|
| 1 | D-209, second paragraph, first sentence |
| 2 | D-209, second paragraph, first sentence ("because no answer came or the answer does not say what became of the save") |
| 3 | D-209, second paragraph, second sentence |
| 4 | D-208, second paragraph, second sentence |
| 5 | D-97, second paragraph, second sentence |
| 6 | D-211, second paragraph, first sentence |
| 7 | D-209, second paragraph, first sentence, its end |
| 8 | D-211, second paragraph, second sentence |
| 9 | D-209, second paragraph, first sentence ("the save time of that state (D-248)") |
| 10 | D-209, second paragraph, third sentence |

## What no longer matched, and was corrected

- **D-208**, binding sentence: it counted as failed a save on whose answer "the game's own code" throws. The code keeps the true outcome when only a listener of the header sentence throws. The sentence now says "the saving code", as the task's default does; the quotation in `tests/view/game-saver.test.mjs` follows.
  - English: a save on whose answer the saving code throws counts as a failed save.
  - Polish: zapis, przy którego odpowiedzi kod zapisu rzuca wyjątek, liczy się jak nieudany zapis.
  - Mark: the cycle's.
- **D-206**, *Verification*: the mark was said to stay until a save is answered saved; it now also ends at a save found on the server (D-209). Tests in `game-saver.test.mjs` and `page-restore.test.mjs` hold it. The cycle's.
- **D-323**, *Verification*: the clause of a saving error left unhandled named only one before the request leaves; it now names one on the save's answer too. A test in `game-saver.test.mjs` holds it. The cycle's.
- **Comments** on the mark in `game-saver.ts` (1), `state-store.ts` (2) and `game-view.ts` (1) named only the answer `saved`.

## What was compared and matches

- D-97, D-209, D-211, D-248, as written; D-204, D-207, D-210, D-399, D-402, D-544, D-117, D-247, D-441.
- D-207: during the comparison no save request is in flight, and a moment of saving waits for its end. "Sent after its answer" stays true; the task leaves D-207 unchanged, so the wait stays a default of the task and no entry.
- Invariants `expired-session-unsaved-progress`, `previous-save-slot`, `uncaught-failure-game-state`, `saved-state-http-exchange`: unchanged and true.
- Glossary "save time": true. No word of the change needs an entry.
- Part map, `browser-view` and `account-server`: the new files fall under `src/browser/view/**` and `tests/view/**`, and the responsibilities stay as written.
- `guidelines/coding-browser-module.md` and `guidelines/coding-browser-api-client.md`: true.
- Environment facts: the change rests on no new source outside the product.
- Examples: no pair of examples in D-97, D-208, D-209 or D-211 speaks of a part a new test holds, so none was removed.

The search went over the files git tracks, without `.the-way`, by the names and words the code adds: `unansweredSaves`, `signedOut`, `save-failures`, "own save", "outcome is unknown", "answered saved", "request leaves", "nothing reads", and the Polish words of the guideline.

## Choices left as rows of the questions table, with no entry

- A refused save whose outcome is known leaves the list.
- An error of a listener of the sentence does not make the save a failed one.
- The one test for a missing session stands in `src/browser/account-api.ts`.

## Checks

- `npm test -- <file>`, exit 0: `tests/view/game-saver.test.mjs`, `tests/view/state-store.test.mjs`, `tests/view/uncaught-failure.test.mjs`, `tests/quality/test_function_and_file_size.py`
- `npx eslint src tests`, `npx prettier --check src tests`: exit 0
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, run again after the last edit
- `python -B .the-way/instruction-files/check_instructions.py`: no error
- Not run: the full `npm test`, by the handoff; CI runs it.

## Other

- **Working copies:** `.runs/author/`, removed; it held nothing.
- **Unread material:** none
- **Searches not found or unclear:** none
