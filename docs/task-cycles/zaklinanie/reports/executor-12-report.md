# Executor report — slice 12: the temperature cell tells that worn clothing warms

## Status

done

## Commits and files

- `1cdf6fb6` feat: :sparkles: tell in the temperature cell that worn clothing warms (base `dab18e57`, not pushed)

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/body.ts` | 16 | 3 |
| `src/browser/view/body-row.ts` | 34 | 8 |
| `src/browser/view/body-row-cells.tsx` | 9 | 4 |
| `tests/view/body-row-warm-clothing.test.mjs` (new) | 179 | 0 |
| `tests/view/body-row.test.mjs` | 3 | 3 |
| `tests/view/body-row-cells.test.mjs` | 2 | 2 |
| `tests/view/body-row-motion.test.mjs` | 1 | 1 |
| `tests/view/body-row-otulina.test.mjs` | 9 | 9 |

## Checks

- Failing run first: `npm test -- tests/view/body-row-warm-clothing.test.mjs`, before the code: 4 of 6 cases failed on their assertions (the note read "bez ognia 31 min", the frame "cooling", the explanation had no sentence). The run was piped, so its exit code was not recorded. The other 2 cases (order of the notes, suppressing map) passed before the code; they guard against a change that goes too far.
- After the code, `npm test -- tests/<file>.test.mjs`, exit 0 each: view/body-row-warm-clothing, view/body-row, view/body-row-cells, view/body-row-motion, view/body-row-otulina, view/body-row-explanation, view/body-row-clothing, sim/body, sim/otulina, sim/clothing, sim/warm-clothing, sim/enchanting.
- `npm run typecheck`: exit 0.
- `npm test`-style size test, `python heavy.py -- python -B scripts/test.py tests/quality/test_function_and_file_size.py`: 2 tests OK.
- `npx prettier --check` on the changed files: passes (after one `--write` on two files). `npx eslint` on the changed files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 1, 14 errors, all "quotation stands in no binding sentence" of D-495 and D-306 in test files this slice does not touch. Base `dab18e57` (run without the flag, in a working copy) gives 27 errors: the same 14 and 13 quotations of D-337 for the moved frame sentence, which this slice repaired.
- Not run: the other files of `tests/quality`, and the whole gate (CI only).

## Own-work check

Requirement most likely missed: the explanation and the note give the same {n}, and the sentence goes exactly when the note goes, in the running game and not only in the functions. Check: play the first hour in a real browser and read note, frame and explanation at each minute. Result: equal at every sampled minute (60 to 1), and all three gone at minute 60.

## Walk

The change alters what the player sees on the screen of a map run. Checked on Windows 11, Playwright CLI (Chromium, headless), `npm run local` at `https://127.0.0.1:58330`, made-up account `agent@example.test`. Layouts: computer 1280 px wide, phone 360 x 740 with touch. States were composed with the game's own functions (tunic with warmth on Zbocze — grań) and sent by the save request.

| Case | By what | Verdict |
|---|---|---|
| Start of the map run: note "ciepłe ubranie 60 min", amber frame, sentence with 60 min after the campfire sentence | screen, both layouts | passed |
| First hour played at 4x: note and sentence count 60 down to 1 with the same {n}, frame amber (sampled at 0–3, every 10th minute, 56–59) | screen, both layouts | passed |
| Minute 60 and on: "bez ognia 21 min", then 20, 19, 18 at minutes 61–63; bluish frame; no sentence | screen, both layouts | passed |
| Same start under Otulina: "otulina 60 min", amber frame, no sentence | screen, both layouts (state composed with the Otulina set, not cast) | passed |
| The game's own save after the played hour loads again | reload in the computer layout | passed, no "Zapis był uszkodzony" |
| Phone width: nothing scrolls sideways, no text over its frame, no touch area under 48 px | `phone-measure.js` at the start state, warm and under Otulina | passed |
| Martwa strefa in the warm tunic | screen, phone | shows "nie stygnie" and a plain frame, no sentence; the map does not cool, so this does not tell whether suppression works; the test on `mapId: "deadZone"` does |
| Side observation | console | 0 messages; one refusal of composed states, below |

Slice 4's share of the walk (note and explanation, To do point 6) is covered by the rows above. No requirement left to a later slice.

What I did not check: the Otulina case over a whole hour (only its start); a tunic breaking before the warmth ends in the browser (test only); two warm pieces (slice 4's sim test); the motion and the other states of the row, which this change does not touch.

Screenshots (made-up account only, no address on them), public repository, branch `loop2/zaklinanie`:

![temperature cell and explanation in a warm tunic, computer](https://github.com/mariusznazar/screenshots/blob/b8f493695fb9d71e96a68c0e311c23efa797281b/loop2/zaklinanie/warm-clothing-desktop.png?raw=true)

![temperature cell in a warm tunic, phone](https://github.com/mariusznazar/screenshots/blob/b8f493695fb9d71e96a68c0e311c23efa797281b/loop2/zaklinanie/warm-clothing-phone.png?raw=true)

## Foundation

Entries left as they are, as the handoff says. These sentences now have a test and still say none holds:
- D-509, Verification: "No test holds yet the frame under enchanted clothing."
- D-450, Verification: "For the sentence of enchanted clothing, which no test holds yet, …".

## Other places that state what changed

Searched the files git lists outside `.the-way` and `foundations/` for the note words, "bez ognia", "Otulina lasts", "warming-frame", "frame-warming", "amber"/"bursztyn", `needNotes`, `temperatureNoteText`, `bodyExplanation`, `TemperatureNote`.

- Changed (in my Change): the doc comments of `needNotes`, `temperatureNoteText`, `temperatureFrame`, `TemperatureFrame` and `bodyExplanation`; the header and one comment of `tests/view/body-row-otulina.test.mjs`; the `decision:` lines of the frame sentence in the four test files, now D-509 with its words.
- Named only, outside my Change: `src/browser/run-screen.css:994-999`, the comment over `.frame-warming`, says the frame is `warming-frame` "while something burns on the character's tile". It omits Otulina (already before this slice) and now the warm clothing.

No code was taken over, so no repeat to merge. The `runOf` helper of the new test file is its own; the React drawing in its last case is a few lines like the draw helpers of the neighbouring files, which each keep their own on purpose so a file stands alone.

## Reaches beyond the dispatch

- `src/browser/sim/enchanting.ts` was in *Read*; also read `wearLimit` in `src/browser/sim/pieces.ts` and the `deadZone` entry of `src/browser/sim/data/maps.ts` for test inputs.
- `.the-way/task-cycle/change/walkthrough.md` and `slice.md`, as the method says.

## Working copies

- `.runs/executor-12/base` (worktree of `dab18e57` for the foundation check): removed, pruned.
- `.runs/executor-12/` (edit script, compose scripts and composed states), `.playwright-cli/`, `.runs/screenshots/`: removed.
- Left, as the play skill says: `.runs/checks/executor-12-console.txt`. The local start's database under `.runs/local-start/` stays until the next start.
- The local game and the browser are stopped.

## Choices

- `bodyExplanation` takes the map run as an optional fourth parameter and decides itself about Otulina; rejected: the component computing the minutes and passing a number (the rule would sit untested in the component). Cost if wrong: one signature.
- The sentence is built by `clothingSentence`, appended after the campfire sentence; task 11 appends its sentence after that interpolation.
- "A map that does not cool the body" is the existing branch of the explanation where the cooling in what is worn is 0.
- The frame under warm clothing is amber on a map that does not cool too, as under Otulina; D-509 names the clothing beside Otulina.

## Problems observed

- Documents I composed by advancing a map run with `advanceMinutes` (minutes 59–61) were refused on loading (`loadSavedGame` gives `reason: "shape"`; the page said "Zapis był uszkodzony"). The same happened with a tunic without any enchantment, so it does not come from the warmth. A save the game itself wrote after 64 played minutes loaded. Guess, not verified: my composed state (all maps solved, empty program) is not one the game can reach. I played the hour in the browser instead.

## Unread material

none

## Searches not found or unclear

- `npx eslint -c tests/quality/eslint-size-rules.mjs <files>` answers "No files matching the pattern" and checks nothing; the size rules run only through their test.
