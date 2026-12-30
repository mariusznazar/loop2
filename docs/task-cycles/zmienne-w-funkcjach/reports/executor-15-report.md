# Report — slice 15, executor

**Status:** done

## Commit and files

`25c95db93` feat: :sparkles: read the filled rules of functions in the chronicle and the end of a map run (not pushed)

| File | Added | Removed |
|---|---|---|
| `src/browser/view/chronicle-entries.ts` | 69 | 17 |
| `src/browser/view/end-window-lines.ts` | 10 | 7 |
| `src/browser/view/unusable-rule-words.ts` | 11 | 9 |
| `src/browser/view/variable-words.ts` (outside *Change*) | 10 | 0 |
| `tests/view/filled-rules-reading.test.mjs` (new) | 208 | 0 |

`variable-words.ts` got `useText` (name of the function and all values in one string), used by the chronicle and the end window.

## Checks

- First run of the new file before the code, `node --test tests/view/filled-rules-reading.test.mjs`: 8 of 8 failing. Six failed on assertions for the expected reason (chronicle and end window). The cases „Teraz” and send card stopped on a `TypeError` from mistakes in the test's own inputs (the shape of the „now” line, `state` passed for `state.understanding`, `state.characters` for `state.team.characters`), fixed afterwards. The „Teraz” case passes on code that was already there, as the plan says. The send card case then failed once on the capital letter in my expected reason („Patyk” for „patyk”), an expectation error; the game's item name is lower case.
- `npm run build`: exit 0.
- `node --test --test-concurrency=2` on filled-rules-reading, chronicle-entries, now-lines, unusable-rules-card, function-words: 52 pass, 0 fail. After the last edit of the test comments, filled-rules-reading again: 8 of 8.
- The same with end-window-lines, condition-edits, function-make, function-variable-rows added: 111 of 112, the one failure being the capital letter above.
- `python -B .the-way/elements/common/foundation_check.py`: first run 3 errors (quotations in my test did not begin a sentence of D-1141 and D-1202), fixed; second run 0 errors.
- `npx eslint` and `npx prettier` on the changed files: exit 0 / clean.
- Not run: `npm test`, `tests/quality` (the size test among them); CI is the gate.

## Own-work check

Requirement most likely unmet: „an edit after which those filled rules are the same — a variable added or named — gives none”, since an added variable also changes the values held by each use. Check: the test case of an added and a named variable, and in the browser „+ zmienna” → „Dodaj zmienne” in a map run: two variables added, the chronicle got no entry.

## Walk

Headless Chromium through `playwright-cli`, Windows 11, `npm run local` at https://127.0.0.1:62776, 1280 × 720 and 360 × 740 (the phone size by resizing the window, without touch). State composed through the save request: function „Przerób” with three variables, a program with two uses (the second holding the stick where the rule eats) and „Eksploruj”. 0 console errors.

| Case | By what | Verdict |
|---|---|---|
| Send card: a value that does not fit is said once | page of Skraj lasu | pass: „patyk tu nie pasuje”, „nie wykona 1 z 5 reguł” |
| Judging with filled rules | „Oceń na 12 ziarnach” | pass as far as observed: it runs and answers 0 z 12; the numbers were not checked against a written-out program |
| Changed value gives an entry with values before and after | editing of rule 1.1, chronicle | pass: „… → Przerób — Patyk · 3 szt. · Jagoda” na „… → Przerób — Patyk · 4 szt. · Jagoda” |
| Added and changed rule of the function | unfolded function, chronicle | pass: „Dodano regułę 1.1.3 …”, „Zmieniono regułę 1.1.3 …” |
| Added variables give no entry; row shows values, folded „+ 2 więcej” | „+ zmienna”, chronicle, rows | pass |
| „Rozwiń na reguły” off with a sentence for a misfit value | editing of the second use | pass: „Rzecz w zmiennej nie pasuje do reguły funkcji.” |
| „Rozwiń na reguły” writes the values into the new rules; removed use read with name and values | editing of rule 1.1, chronicle | pass |
| „Teraz”, „Potem”, reasons read the values | map run at 16× after „Porzuć zmiany” | pass: „Zbierz — Patyk” 1.1.1, „Zbierz — Jagoda” 1.2.1, reason „patyk tu nie pasuje” |
| From send to the end window; never-fired rule filled | end window | pass: „1.2.2 Zawsze → patyk tu nie pasuje” |
| Phone layout of the end window and chronicle | `phone-measure.js`, screenshot | pass: nothing scrolls sideways, no overflow, no small touch target |
| Earning loop with functions starts | map solved in a composed state, „Puść mimo to” | pass as far as observed: the loop started (przejście 1, minuta 0); no minute of it was watched |
| Side observation | — | none |

**Not checked:** minutes of an earning loop and what it waits for; touch input; a number variable or a gone value in the end window in the browser (the number is covered by tests); the hints of the tutorial (no text of them changed).

**Screenshots:** inspected (end window at both widths), none shown, none pushed to the screenshots repository (D-418), and the copies are removed. The change alters wording, not the look. If the request is to embed an image, it has to be taken again.

## Choices

- The chronicle gives all values of a use without names, as the sentence of the editing does, not the folded row's three with „+ n więcej”. Rejected: the folded form, where a change of the fourth value would give two identical texts. Cost if wrong: a long entry for a function with many variables.
- A rule with a use counts as changed only where a variable that the function had and still has holds another value (or the function or condition differs). So a changed value that no rule of the function reads still gives an entry, since the row's text changes. Rejected: judging by the filled rules alone (`sameUse`), which would give no entry for it. Cost if wrong: one entry more or less.
- The entries of a changed function fill both the old and the new version with the values the first use holds after the edit.
- A removed rule is now read with the functions of the copy before the act; before this, a use removed by „Rozwiń na reguły” or by hand read „Zawsze → ” once the copy no longer held the function (seen in the failing run). `copyChangeTexts` takes them as an optional fifth argument.
- The use of an empty function that never fired shows its values too, as its row does.

## Other places that state what changed

Searched for phrases saying a rule with a function is read by the function's name alone, or that the functions' rules are read as held („function's name”, „under the function's”, „named by the function”, „name the function”, „nazwa funkcji”). Changed the doc comments in `chronicle-entries.ts` and `end-window-lines.ts`. No other place outside them states it as today's behaviour. Repeats of code: none merged; `rule-editing.tsx` builds the name and `valuePieces` as pieces for its sentence, `useText` gives the same as one string.

## Reach beyond the dispatch

- `function-uses.ts` (`sameVariable`), `gone-parts.ts`, `program-functions.ts`, `unusable-rules.ts`, `rule-sentence.ts`, `send-card.tsx`: the signatures the code and test call.
- `foundations/decisions.md` D-292, D-342, D-368, D-1148, D-1200 to D-1208, D-418: how the chronicle, the end window and the screenshots are settled.
- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`: the method.

## Working copies

`.runs/executor-15/` (compose scripts, states, snapshots, screenshots) and `.playwright-cli/` in the worktree root: both removed. The local start is stopped and the browser closed; `.runs/local-start/` is the product's own.

## Unread material

- `guidelines/coding-browser-module.md`: the first 400 lines of the persisted output, not the rest.
- `guidelines/styleguide-browser-view.md` (154 KB): only the sections „Program editor and the editing of a rule” and „The screen of a map run”, read after the commit; no look, style or token changed.
- `guidelines/testing.md`: the first 300 lines, the rest not read.
- `src/browser/AGENTS.md`: read whole after the commit; it is about design tokens, which the change does not touch.
- D-93: read from line 9963 as printed; D-1141, D-1147 whole.
- `tests/sim/function-fixture.mjs` and the loop2-play sections named: read.

## Searches not found or unclear

none
