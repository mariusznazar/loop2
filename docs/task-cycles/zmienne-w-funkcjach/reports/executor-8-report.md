# Report — slice 8, executor

**Status:** done with concerns

## Commit and files (added / removed)

Commit `f29ce5a06` on `task/zmienne-w-funkcjach`, not pushed.

- `src/browser/program-functions.css` 29 / 0
- `src/browser/view/function-editing.tsx` 29 / 17 (context `ShownVariablesContext` round the rows of a function; `FunctionView` holds `held` and `use`)
- `src/browser/view/function-rows.tsx` 37 / 13 (values after the name, unfit reason on the folded row, filled „teraz:” / „potem:”)
- `src/browser/view/rule-row.tsx` 72 / 22
- `src/browser/view/rule-sentence.ts` 72 / 22 (`SentencePiece.variable`, `ShowVariable`, `passedOverPart` words)
- `src/browser/view/variable-words.ts` 93 / 0 (new)
- `tests/view/function-variable-rows.test.mjs` 286 / 0 (new)


## Concerns

1. The editing of a rule is untouched (`rule-editing.tsx` is outside the slice's *Change*). Task item 13 says the sentence in the editing of a using rule reads all values with names; `ruleAsSentence` still gives the function's name alone. The editing of a function's own rule still reads the stored thing, not the variable's name. A later slice has to take both; `showVariable` of `variable-words.ts` gives the pieces.
2. Foundation row 5 (D-1202, D-1148): the sentence of the programs that use a function (`usersSentence`) does not point to a misfit use. The slice's *Goal* does not ask for it.

## Checks

- Test first: `npm run build` exit 0, then `node --test --test-concurrency=2 tests/view/function-variable-rows.test.mjs` with the code unchanged: 9 of 9 failed on their assertions (first: expected „Przerób — Patyk · Szczapa · 3 szt.”, got „Przerób”). The pipe hid the exit code; the output read `fail 9`.
  In that run the „teraz/potem” case expected two lines; the run of this game names only „teraz”, also before the change, so I removed the „potem” line from the expectation.
- `npm run build` — no error.
- `node --test --test-concurrency=2` over function-variable-rows, function-rows, function-editing, function-list, function-words, rule-signs, rule-running-reason: 60 pass, 0 fail (run again after the last edit, same).
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- `npx eslint` on the changed TS and test files — exit 0 (one earlier run exit 1: an unused import in my new test, removed). `npx prettier --check` — clean.
- `node tests/quality/eslint-size-rules.mjs` — 0 functions and files over a threshold (`rule-row.tsx` is 911 physical lines, under 800 counted).
- Not run: the full suite and `tests/quality` (the cycle's).

## Own-work check

Requirement most likely unmet: the reason on the folded row also where the condition of the rule group does not hold. The case in the new test sets that group condition and passes; the reason comes from `unfitRules`, not from the judging. Second: long names break and nothing scrolls sideways at 360 px. jsdom draws no layout, so I rendered the rows and the function page to static HTML with the game's stylesheets and read them in headless Chromium at 360 × 900 and 1280 × 720: `scrollWidth` equalled `clientWidth` in all four, a 49-letter name without spaces broke in its row, values were underlined in the text's colour, names stood on the turquoise field with „szt.” outside. This is not the running game (icons did not load, no touch). No screenshot kept.

## Walk

None: the slice's *Goal* gives it to Slice 12 (To do 9 first point, To do 13, task lines 47 and 52), as no screen can make a variable yet.

## Choices (way rejected; cost if wrong)

- Values joined by „ · ” after „ — ”, then „ · + {n} więcej”; unfolded „nazwa: wartość” (rejected: another separator; a string change).
- A misfit rule in an unfolded function stays readable, the value underlined, the reason after the action (rejected: „opatrunek tu nie pasuje” in place of the action, as a filled rule words it in „teraz:” and lists; a change in `rule-row.tsx`).
- A gone value in an unfolded rule replaces the thing alone, „Zbierz — nie działa w tej wersji: bursztyn” (rejected: the whole part, as `filledRule` does).
- A folded use whose judged reason is the words of a gone value it already shows gives no reason (D-547 by analogy; rejected: the words twice).
- A rule with a gone part and a misfit one gives no reason in the unfolded row, the gone words standing in the line (D-547).
- Marks of misfit rules are dropped in `faultedRule` and `RuleRow`, not at the source of `faults` (rejected: filtering in `rule-list.tsx`, outside the *Change*).
- The field's corners take `--radius-plate` (rejected: a new token).

## Repeats

`use.values?.[variable.id] ?? variable.initial` stands in `valueWords` (`src/browser/view/variable-words.ts`) and in `valueOf` (`src/browser/sim/function-variables.ts:143-150`, private, outside the *Change*). Not merged.

## Reaches beyond the dispatch

`gone-parts.ts`, `program-functions.ts`, `element-words.ts`, `run-readouts.ts`, `program.ts` (`judgeRule`), `camp-programs.ts` (`programConditionDef`), `types.ts` (variables), `rule-list.tsx`, `rule-editing.tsx` (`ruleAsSentence`), `function-list.tsx`, `program-panel.css`, `tokens.css`, the data names of things and conditions, `function-panel.mjs`, `function-list.test.mjs` — to know what the rows read and how to test them. Mockups: the three the handoff names.

## Working copies

`.runs/executor-8/` (static render: a dump test, a screenshot script, HTML and PNG files) — removed.

**Other places that state what changed:** searched the header comments and doc comments that describe what the row of a use, the view of a function and a sentence piece hold. Changed: the header of `function-rows.tsx`, the header and `FunctionView` of `function-editing.tsx`, the docs of `SentencePiece`, `conditionParts`, `actionParts`, `faultedRule`, `ActingLines`. None outside the *Change* found.

**Defects left uncorrected:** none met beyond the concerns above.

**Unread material:** none.

**Searches not found or unclear:** none.

## Return: the gone action drawn in a doubled wrapper (found by Slice 10)

Commit: `366a942de` on `task/zmienne-w-funkcjach` (on top of `edf782721`), not pushed.

Cause: since `f29ce5a06` a gone action stood in `rule-action rule-gone` > `rule-action-words` > `rule-gone`,
which broke `tests/view/gone-part-lines.test.mjs`. Correction in `src/browser/view/rule-row.tsx`: the
words of a gone action stand bare in the outer element, as before the slice; the expectation of the test
is unchanged.

Checks, each on the committed code:

- `npm run build`: exit 0.
- `node --test --test-concurrency=2` through the shared queue over the 38 files `tests/view/*.test.mjs`
  matching `rule-row|rule-action|rule-gone|program-rule|rule-sentence|ProgramPanel|ruleRow`, each passed by
  name: 555 pass, 0 fail, exit 0.
- `npx eslint` and `npx prettier --check` on the changed file: exit 0.
- `node tests/quality/eslint-size-rules.mjs`: 0 over a threshold, exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, exit 0.
- Not run: the full suite, `tests/quality`.
