Status: done with concerns (the concerns are the open points below; no check of the slice fails)

# Executor 12 report — the hints of the new tutorial in the game's data

## Commits
- `b4c51d4b` feat: :sparkles: the data hold the hints of the new tutorial, with their texts, buttons, moments and elements

Files (added/removed lines, from `git diff --stat HEAD~1`): `src/browser/sim/data/hints.ts` (rewritten, 554 lines now), `src/browser/sim/hints.ts` (+ `standingSteps`), `tests/sim/hints.test.mjs` (rewritten; 1051 added, 139 removed in all three files).

## Checks (command, exit code)
- Test first: with only an empty stub of `standingSteps` and the old data, `npm test -- tests/sim/hints.test.mjs` exit 1 (assertion failures, e.g. the ids and the texts); after the data: exit 0, 16 pass, 0 fail.
- `npm test -- tests/sim/data.test.mjs` exit 0 (66 pass).
- `npm test -- tests/sim/previous-programs.test.mjs` exit 0 (39 pass; it holds the old id `streak` in documents it only reads).
- `npm test -- tests/quality/test_function_and_file_size.py` exit 0.
- `npx eslint` and `npx prettier --check` on the three files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py` exit 1, two errors, both in `guidelines/styleguide-browser-view.md:1498` and `:1524` (`D-517` is withdrawn; name its successor). A file I did not touch; it is the slice's base state (not rerun on a separate copy of the base: my diff holds no line of that file). The `decision:` lines of my test raised no error.
- Left failing as the slice's Goal announces: `npm test -- tests/sim/saved-game.test.mjs` exit 1, 30 fail, 42 pass (Slice 13 repairs). `tests/view/account-screen.test.mjs` not run (Slice 21). Their result on the base was not measured: the Goal names both as left failing by this slice, and the cause is the old ids (`streak`, `whoGoes`) in them.
- Not run: the full gate (`npm test` with no file), by the handoff.
- No check ran over 15 minutes.

## What the data hold (the shape later slices read)
`HINTS` has the thirteen identifiers of the plan: `headquartersSteps`, `characterSteps`, `mapsSteps`, `firstRunWindow`, `firstRunSteps`, `skillsWindow`, `bracketWindow`, `discovery`, `chill`, `campfire`, `copyChange`, `ruleCannotStart`, `pickAnimation`.
- `kind`: `"steps"` (path: `heading` "Samouczek", `steps[]`), `"window"` (`heading`, `title`, `buttons`, and `text`+`loop` / `points`+`note` / `text`+`example`), `"step"` (one step of a later moment: `element`, `heading` "Podpowiedź", `title`, `text`, `buttons`), `"animation"` (a step plus `marks` and `playButton`).
- `moment`: `visit` (+`screen`), `firstMapRun`, `skillsTab`, `firstBracket`, `discoveryBand`, `chilled`, `copyChanged`, `ruleCannotStart`, `copyTwoRules`, `discoveryNames` (+`item`).
- Element names (`HintElement`, the closed list the screens will put on their elements): `headquartersTeam`, `headquartersChestTab`, `headquartersPickMap`, `characterHeaderCard`, `characterEquipment`, `characterPickMap`, `mapsRegionStrip`, `mapGoal`, `mapSendCard`, `runScene`, `runNowNext`, `runBodyRow`, `runSolvingBar`, `runProgram`, `runEmptyProgram`, `runResume`, `discoveryBand`, `temperatureCell`, `unsavedBar`, `amberBar`, `programList`, `ruleActionPick`.
- `buttons: { main, side? }`, each `{ label, act }`, `act` one of `next`, `skip`, `understood`, `addRule`, `resume`, `showSkills`, `showAgain`.
- Text: list of `{ text, role? }`, role `running | positive | warning | strong`; the name stands as `{imię}` only (nominative). The heading counter is not stored: `standingSteps(path, copyHasRule)` in `src/browser/sim/hints.ts` returns the steps that stand (the step with `only: "copyWithoutRule"` stands only where the copy has no rule), so the counter is its length: 3, 3, 3, and 7 or 6.
- `campfire.secondPlace = { kind: "ruleEditing", element: "ruleActionPick", actions: [craftCampfire, lightCampfire, feedCampfire] }` (renamed from `ruleWindow`).
- Bracket example: `example.condition` is a `ConditionList` of the game's kinds (all: `itemAtLeast` stick 1, any: `temperatureBelow` 36.5, `campfireLeftBelow` 20), `example.marks` = `["✓","✓","✗"]` in leaf order from the top.
- `HintPlace`, the old places and `whoGoes` and the others are gone; `markHintShown` and `restoreHints` are unchanged.

## Choices
1. Role name: the handoff's Goal says `text-strong` once and its copy of the plan's Choices says `strong`. I used `strong` (the plan's Choices, quoted word for word). `text-strong` is the colour token the view will map it to. Cost if wrong: one rename in data, test and the view slices.
2. `strong` words (from the mockup `.pop b` and `.modal b`, kept by the table): "program" (window of the loop), "Passa" (step 4), "od góry" and "pierwszą regułę, której warunek jest spełniony" (step 5), "wygrywa" (animation step), "„wszystkie”", "„którykolwiek”", "i", "lub" (bracket window), and the three lead phrases of the skills window ("Postać uczy się tego, co robi.", "Poziom daje punkty.", "Za punkty kupujesz stopnie gałęzi:"). Others none. This answers the carried question on `text-strong` words for the data; the mockup's bold word "stanie" and "nie może ruszyć" are the table's `warning` words.
3. `pickAnimation` has `kind: "animation"`, not `"step"`, to carry `marks` and `playButton` in a type of its own. Rejected: marks and button text in a second export (the data of one hint split in two places).
4. The counter derived by `standingSteps` instead of a stored number (rejected: a stored 7/6 that can drift from the steps).
5. The 3 lead-phrase paragraph split of the mockup (the loop window and the bracket window have two paragraphs in the mockup) is not in the data: each text is one list of parts, as the plan says. Open point for the view slices: the mockup breaks the paragraph after "…w kółko." and after "…gdy choć jeden." If a screenshot comparison needs the break, a part that carries a paragraph mark must be added to the data (not done: the plan's model has none).

## Own-work check
Requirement most likely missed: the roles stand "where item 11 puts them, and on no other word", and the name stands only as `{imię}` (D-530). Check: the test collects every part with a role in all hints and compares the lists word for word with the table (running: Teraz; positive: Potem; warning: stoi, nie może teraz ruszyć; strong: the twelve above), and scans every string of the data for placeholders other than `{imię}`, the sample name "Ala" and the gender words the table replaced. Result: pass. Also the text of each step is compared with the table word for word (the table written out in the test as plain strings, not computed from the data).

## Sentences of the table against the game at this base
Checked: "ile wskrzeszeń ma drużyna" (the plaque „Wskrzeszenia drużyny” stands on Postać, `character-screen.tsx:190`); "wprawę … postać dostaje, gdy pierwszy raz rozwiąże tę mapę" (D-194, D-489); "punkt do wydania w tym drzewie" (D-513, the points of a tree beside its bar); "traci ją razem z kupionymi stopniami tylko wtedy, gdy zginie, a wskrzeszeń nie zostało" (D-190: a death with no use left takes practice and ranks; a death with no practice takes nothing, which does not contradict the sentence); the conditions of the bracket example are in `conditions.ts` with the table's labels and the numbers inside their ranges. Not checked against code (the screens do not exist yet at this slice, later slices and the view walks own them): the sentences about the strip of a region and the lock, the pause at a discovery (D-122, read in the decision only), the amber bar. No sentence found untrue at the base.

## Walk
The change alters no behaviour a user sees: no screen reads the new data yet (the old view code is gone by slices 1 to 11, the new view comes in later slices).

## Other places that state what changed
Searched (whole repository but `.the-way`, whitespace-tolerant) for: `whoGoes`, `ruleOrder`, `noRule`, `HintPlace`, `HintSecondPlace`, `ruleWindow`, "the eight hints". Found in the files of my Change: the stale second-place comment (`data/hints.ts`, rewritten) and the quotations in `tests/sim/hints.test.mjs` (rewritten). Named, outside my Change: `tests/sim/saved-game.test.mjs` (lines 1965, 5032: `streak`, `whoGoes`), `tests/view/account-screen.test.mjs:2000` (`whoGoes`, `streak`) — announced in the Goal for Slices 13 and 21; `tests/sim/previous-programs.test.mjs:320-360` holds `streak` in old-version documents it only reads (passes, left as it is). `src/browser/sim/saved-game.ts:1836` (`uniqueOf(read.shown, HINTS)`) works on the new keys unchanged (Slice 13 raises the version). `.the-way` not searched. No repeated code taken over.

## Unread material
- `foundations/decisions.md:8760-8798` read from 8760 to 8799 (D-123 whole). D-482 whole (14584-14603), D-518, D-523, D-524, D-525, D-530 whole; D-519 to D-522 and D-526 to D-529 read whole as well. Cited decisions of the handoff's list not named under *Read* (D-40/D-42/D-44/D-274/D-275/D-272/D-447/D-329/D-513/D-499/D-334/D-322/D-442/D-440, D-501): not read, except D-513, D-190, D-194 (checked for the sentences above, read in part: first paragraphs).
- *Foundation entries, rows 1, 2, 22, 23 and 36*: the plan's table is not mine to open; I took row 36 from D-530 and row 11/12 from the handoff, rows 1, 2, 22, 23 unread (I could not identify them without the plan).
- `task-frozen.md:43-98` and `:271-276` read whole. The mockup `samouczek.html` (lines 165-200, 286-316) and `postac.html` (248-268) read in the main checkout's `.runs/ui-makiety/` for the bold words (the handoff does not name that file as mine; reach below).
- The guideline files named read whole.

## Reaches beyond the handoff
- `the ignored `.runs/` directory of the main checkout ui-makiety/samouczek.html` and `postac.html` (read only): to find the words the mockup sets in bold, which the table does not carry (carried question on `text-strong` words).
- `src/browser/sim/types.ts` (types `Condition`, `ConditionList`) and `src/browser/sim/data/items.ts` export names: to type the bracket example with the game's kinds.
- `guidelines` of nothing beyond the four named.

## Searches not found or unclear
- The plan's *Foundation entries* rows 1, 2, 22, 23 and the plan's *Choices* are not in the handoff (only the quoted sentences): the data model was derived from the Goal's description and its quoted sentence; the names of the elements, of the kinds and of the acts are mine and listed above for the next slices.
- The handoff's role name `text-strong` against the plan's `strong` (Choice 1).

## Working copies
None made. Output files of my runs stand in `.runs/executor-12-*.txt` (ignored by git); no worktree or clone.
