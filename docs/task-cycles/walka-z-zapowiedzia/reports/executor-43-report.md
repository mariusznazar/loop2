# Report: executor-43 (Slice 43)

**Status:** done

**Commit:** `e32683ceb` `feat: :sparkles: caption a rule of a fight with its turn and mark both winning rules` (not pushed)

## Files

- `src/browser/view/rule-row.tsx` (+32/-6 of 38 changed lines): the caption `.rule-turn` in the right column from `turnOfRule` („Twoja tura”, „tura zwierzęcia”, none for the rest); `standingOf` gives `winning` to the rule of `signs.defence` too.
- `src/browser/program-panel.css` (comments only, 9 lines): the column holds the caption; two rules win in the minutes of an attack. The caption takes `text-label` and the label size from `.rule-side`, so no new style rule.
- `tests/view/rule-turn-caption.test.mjs` (new, 136 lines)
- `tests/view/rule-signs.test.mjs` (+60)
- `src/browser/view/function-rows.tsx`, in *Change*, is unchanged: the row of a folded use reads `standingOf`, so it marks the defence as before, and a use bears no caption.

## Checks

- Written first: `node --test --test-concurrency=2 tests/view/rule-turn-caption.test.mjs tests/view/rule-signs.test.mjs` before the code, exit 1, 5 failing (four caption cases, the case of two winners). One of them failed in its setup (`setProgram` refuses a use of an unknown function); the setup was corrected before the code, so that case was not seen failing on its assertion.
- `heavy.py -- npm run build`: exit 0.
- `heavy.py -- node --test --test-concurrency=2` on `rule-turn-caption`, `rule-signs`, `rule-plaques`, `rule-legend`, `condition-lines`: exit 0, 38 pass.
- `heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_design_token*.py"`: OK, 7 tests.
- `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`: OK, 2 tests.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 7 errors, each a quotation in a test file this slice does not touch (`saved-game-spells`, `chronicle-game`, `gear-words`, `program-editor`, `spell-trees`, `tabs-area` twice).
- Prettier and ESLint on the changed files: clean.
- Not run: the other test files, `tests/browser/` and the full gate (CI).

## Own-work check

Requirement most likely missed: a defence folded inside a function marks its use, and „potem” stays at the rule of the character's turn. Held by the case of two winners in `tests/view/rule-signs.test.mjs` (both rows `winning`, the use row included; plaques `[]` and `["potem"]`), passing.

## Walk

Windows, Playwright CLI (Chromium, no window), local start `https://127.0.0.1:62162`, account `walk43@example.test`. States composed from `compose-state.mjs` with all maps marked solved, the program „Zawsze → Odskocz; obrona → Kopnij; Zawsze → Uderz; Zawsze → Kopnij” with „Zawsze → Eksploruj” under it, on Las — wataha; each document loaded by `loadSavedGame` and sent by the save request. Computer 1280 × 720, phone 360 × 740 with touch.

| Case | By what | Verdict |
|---|---|---|
| Outside a fight: „tura zwierzęcia” at „Odskocz”, „Twoja tura” at „Kopnij” and „Uderz”, none at „Eksploruj” | page reading, both layouts | pass |
| The caption is `text-label` (`rgb(163,145,124)`) at 13 px | computed style | pass |
| In the pause of an attack (minute 152, wolf) „Odskocz” and „obrona → Kopnij” stand on `rule-winning` | classes and background, both layouts | pass |
| „potem” at the rule of the character's turn alone | page reading | pass (1.2 only) |
| At 360 px the sentence stays in its row, no overlap with the column | box readings and `phone-measure.js`, fight and no fight | pass: all lists empty, `scrollsToTheSide` false; the sentence has 151 px at „Odskocz”, 160 px at the others |
| Side observation | | see below |

Console: no error or warning at the end of the computer session and the start of the phone one as read (0 messages).

What I did not check:
- In the browser: the screen Programy, a copy with a function, „Załóż” (held by the jsdom cases).
- The three-thing „Idź” that `merge-5-report.md` names: it is no action of a fight, so its row bears no caption and this slice does not narrow it.
- Firefox, Edge, a real phone.

Side observations, not corrected:
- The legend says „warunek spełniony; tło — ta reguła wygrywa i będzie następna”, and in the minutes of an attack the defence's row has the background while „Potem” names the other rule. The line over the groups, „wygrywa pierwsza grupa i pierwsza reguła w niej”, also reads as one winner.
- A rule of a fight shows its time „tura” in the same column as „Twoja tura” / „tura zwierzęcia”, so the word stands twice.

## Screenshots

Pushed to `mariusznazar/screenshots`, branch `loop2/walka-z-zapowiedzia`; they show the made-up character „Agent” only, no address.

`![Both winning rules and the captions in the pause of an attack, computer layout](https://github.com/mariusznazar/screenshots/blob/fb86806428943193b5068ca5b6edbc19bd4507c3/loop2/walka-z-zapowiedzia/turn-captions-attack-desktop.png?raw=true)`

`![The same at 360 px](https://github.com/mariusznazar/screenshots/blob/fb86806428943193b5068ca5b6edbc19bd4507c3/loop2/walka-z-zapowiedzia/turn-captions-attack-phone.png?raw=true)`

## Other places that state what changed

Searched for `rule-winning`, „wins now”, „rule that wins”, „time and its count”, „No invariant and no test checks”, „w kolumnie po prawej”. Changed: comments of `rule-row.tsx` and `program-panel.css`. Named, outside my *Change*:
- `foundations/decisions.md:10364` (D-1263, *Verification*): „No invariant and no test checks the caption of a rule” no longer holds; `tests/view/rule-turn-caption.test.mjs` carries its sentence.
- `foundations/decisions.md:12769` (D-309, *Verification*): „the second rule on `rule-winning`” is now held by `tests/view/rule-signs.test.mjs`.
- `guidelines/styleguide-browser-view.md:1018` (Program editor): lists what stands in the column at the right of a rule row without the caption.
- `src/browser/view/rule-list.tsx:24`: „stands on the background `rule-winning` when it wins now” stays true, left as is.

No code was taken over.

## Choices

- The caption stands last in the column, under the count; rejected: under the plaques, which would move the time and the count. Cost if wrong: one line of JSX.
- No style of its own for `.rule-turn`; rejected: a rule repeating what `.rule-side` gives. Cost if wrong: one CSS rule.
- The caption is read from the rule as written, not as filled by a use, since a variable changes the thing and not the kind of action.

## Adaptations

- The plan's ranges of `rule-row.tsx` had moved; the file was read whole.

## Working copies

`.runs/executor-43/` (states, compose script, logs, screenshots, the clone `screenshots/`): removed. `.playwright-cli/` of the worktree: removed. The browser was closed and `npm run local:stop` ended the start.

## Reaches

`merge-5-report.md` and `merge-4-report.md` (named by the section), `decisions.md` D-1263 and D-309 (the foundation rows), `run-readouts.ts`, `program.ts` `turnOfRule`, `program-functions.ts` `useJudgement`, `program-functions.css`, `tests/sim/rule-signs.test.mjs` (the setup of a fight), to learn what Slices 38 and 26 gave.

## Unread material

`.claude/skills/loop2-play/SKILL.md`: the output was cut in places; the sections of start, operation, phone layout, composed state, screenshots and the end of a check were read. None other.

## Searches not found or unclear

none
