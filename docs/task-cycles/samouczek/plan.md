# Plan — Samouczek — kroki pierwszych wizyt, pierwsza wyprawa na pauzie, okna nowych części gry, chwile później i animacja wyboru reguły

- Task: .runs/task-cycles/samouczek/task-frozen.md
- Spec: none
- Base: 31b454d725190b758055dc05fa42faeade186e1d

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| D-482 — How does the game teach a new player? (replaced whole) | decision | projected D-482 (definition, by its heading) | Slices 12, 15, 21–38 |
| (new) How does the game show the player how a character picks a program rule? | decision | projected entry of that heading, with the sentences of Foundation entries, rows 42 and 47 | Slices 15, 36, 37, 38 |
| (new) Which map run the player starts begins paused? | decision | projected entry of that heading | Slices 15, 29 |
| D-501 — the paragraph on the step and the window; its paragraph on „⋯” and „Objaśnienia” kept | decision | projected D-501 („(new) — Which shared controls besides the button, the fields and the pick cell do the screens build on?”) | Slices 17, 18, 19, 20 |
| D-40 — a block over the screen is a step and a window of the tutorial; its other paragraphs kept as the task's *Decisions in play* gives | decision | projected D-40 | Slices 17, 19, 20 |
| D-42 — the paragraph on what lies dimmed under a step or a window; the sentences of single places moved to D-447, D-322, D-513 and D-509; the thresholds of `on-accent` on `selected` and of the bracket kept; „Opisy” to „Objaśnienia” | decision | projected D-42 | Slices 16, 17, 19, 39 |
| D-44 — the sentence on the hint frame gone; the test of `positive` keeps „and as the plain button in all else”; its rationale names the secondary actions of D-275 | decision | projected D-44 | Slices 11, 20, 39 |
| D-274 — the button that leads on in a step or a window is a main button; its paragraph on the page of a map and on „Wybierz mapę →” moved to D-329 and D-447 | decision | projected D-274 | Slices 17, 19 |
| D-275 — „Pomiń” and „Pomiń samouczek” secondary actions; „Autorzy grafiki” kept | decision | projected D-275 | Slices 17, 19 |
| D-272 — a picture at the top of a window that opens a new part of the game; its second paragraph in the log's wording | decision | projected D-272, with the sentence of Foundation entries, row 34 | Slices 16, 26 |
| D-334 — „Czeka — pauza”; the sentences of task 4 kept | decision | projected D-334 | Slice 29 |
| D-322 — the pause of the first map run and of the animation; the icon of the band of a discovery kept; the threshold of the frame of that plaque from D-42 | decision | projected D-322 | Slices 29, 37 |
| D-442 — the rule the step of the first rule writes | decision | projected D-442 | Slices 15, 30 |
| D-440 — *Verification*: that rule among the changes that erase a judging | decision | projected D-440 | Slice 15 |
| D-447 — „Wybierz mapę →” from D-274, `narrows D-274`, the 3:1 of the green frame from D-42 | decision | projected D-447 | Slices 24, 25 |
| D-329 — the test of „Wejdź jako {imię} →” and „Wejdź →” from D-274, `narrows D-499` | decision | projected D-329 | Slice 28 |
| D-513 — the 2:1 of the track from D-42 | decision | projected D-513 | none |
| D-509 — its paragraph on the body row, which it holds already; the sentence leaves D-42 | decision | task, *To do*, item 12 | none |
| D-499 — the part on the step and the window framed in `accent` and the small heading of a window in `accent` (the rest is task 7's) | decision | projected D-499, part | Slices 17, 19 |
| rule-state-from-pick — the marks of the animation, the exception „Czeka — pauza”, *Derives from* the decision of Foundation entries, row 2; check: review | invariant | projected rule-state-from-pick | Slices 15, 29, 36 |
| loop2-container-sprites — stands in the log word for word already; the picture of the window uses files the container serves | invariant | projected loop2-container-sprites (no write) | Slice 16 |
| hint of the tutorial | glossary term | projected term | Slices 12, 21 |
| step of the tutorial | glossary term | projected term | Slices 12, 17 |
| secondary action — the skip of the steps added, „Autorzy grafiki” kept | glossary term | projected term | Slice 17 |
| Settlements to record, row 1 — a new decision of the cycle, since D-482 holds 596 of 600 words | decision | Settlements to record, row 1 | Slices 22, 24, 25, 27 |
| Settlements to record, row 2 — a new decision of the cycle | decision | Settlements to record, row 2 | Slice 27 |
| Settlements to record, row 3 — a new decision of the cycle | decision | Settlements to record, row 3 | Slices 21, 26 |
| Settlements to record, row 4 — a new decision of the cycle | decision | Settlements to record, row 4 | Slices 22, 26 |
| Settlements to record, row 5 — a new decision of the cycle | decision | Settlements to record, row 5 | Slices 21, 34 |
| Settlements to record, row 6 — a new decision of the cycle | decision | Settlements to record, row 6 | Slices 21, 32, 38 |
| Settlements to record, row 7 — the sentence of task 5 leaves D-288 | decision | Settlements to record, row 7 | Slice 21 |
| Settlements to record, row 8 — a new decision of the cycle | decision | Settlements to record, row 8 | Slices 21, 32 |
| Settlements to record, row 9 — a new decision of the cycle | decision | Settlements to record, row 9 | Slices 21, 31 |
| Settlements to record, row 10 — a sentence of D-272 | decision | Settlements to record, row 10 | Slices 16, 26 |
| Settlements to record, row 11 — the texts in the game's data, no entry | data | Settlements to record, row 11 | Slice 12 |
| Settlements to record, row 12 — a new decision of the cycle | decision | Settlements to record, row 12 | Slice 12 |
| Settlements to record, row 13 — a new decision of the cycle | decision | Settlements to record, row 13 | Slices 21, 31 |
| Settlements to record, row 14 — the styleguide, section „Hints of the tutorial”, no entry | guideline | Settlements to record, row 14 | Slice 39 |
| Settlements to record, row 16 — a new decision of the cycle | decision | Settlements to record, row 16 | Slice 24 |
| Settlements to record, row 17 — a new decision of the cycle | decision | Settlements to record, row 17 | Slices 22, 26, 35 |
| Settlements to record, row 18 — a new decision of the cycle | decision | Settlements to record, row 18 | Slices 22, 28 |
| Settlements to record, row 19 — a sentence of the decision of Foundation entries, row 2 | decision | Settlements to record, row 19 | Slice 37 |
| Settlements to record, row 20 — a new decision of the cycle | decision | Settlements to record, row 20 | Slices 18, 23 |
| Settlements to record, row 21 — a new decision of the cycle | decision | Settlements to record, row 21 | Slices 18, 31 |
| Settlements to record, row 22 — a new decision of the cycle | decision | Settlements to record, row 22 | Slice 18 |
| Settlements to record, row 23 — a new decision of the cycle | decision | Settlements to record, row 23 | Slices 21, 32 |
| Settlements to record, row 24 — a sentence of the decision of Foundation entries, row 2 | decision | Settlements to record, row 24 | Slice 37 |

The rows of *Settlements to record* that go to „sentence of D-482” are written as new decisions of the cycle, one per matter, as the task's *Decisions in play* gives (D-482's binding sentences stand at 596 of 600 words); Settlements to record, row 15 was rejected and has no entry. The agent of these entries also re-points every line `decision:` of a test that quotes a sentence its entries move, change or drop (the task's *To do*, item 12, with the four lines of D-275 it names), in every test file that no slice of this plan deletes or rewrites, and runs the check of the foundation; the files of the old tutorial that Slices 2, 3, 6, 9 and 11 delete keep their quotations until they go.

## Slices

### Slice 1 — the screens stop drawing the old hints

- **Goal:** The game shows no hint frame of the old tutorial anywhere: the entries of the screen Mapy (`maps-entry.ts`), of the screen of a map run (`run-entry.ts`) and of the program panels (`program-panel-acts.ts`) stop giving their screens the store's tracker of the hints, so each screen draws no hint, as a screen given none already does (the task's *To do*, item 1, last bullet: today's hint frame and its code go). The store still makes its tracker, and the code of the frame, of the tracker and of the hints in the screens stays for Slices 2 to 11, which delete it with no change a player sees. In `tests/view/account-screen.test.mjs`, the case „a send leads to the screen of the map run and „Zakończ” to the screen Postać …” loses its part on the hints counted at „Zakończ” (its line `decision: D-207` on a hint counted as shown goes with it; a save after a hint counts comes back in Slice 21). Tests that expected a hint drawn through an entry are taken out with the hint, each with its cause named, as the rule *Changing an existing test* of the testing guidelines asks. The walk: on the page of a map with a character, on the screen of a map run and in its program column, at 1280 × 720 and at 360 px with touch, no frame with „✕” stands.
- **Change:** `src/browser/view/maps-entry.ts` · `src/browser/view/run-entry.ts` · `src/browser/view/program-panel-acts.ts` · `tests/view/account-screen.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `tests/view/account-screen.test.mjs:4587-4654` the case of a send and „Zakończ” · `.runs/task-cycles/samouczek/task-frozen.md:42-42` To do, item 1, last bullet · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:597-613` End the check
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/account-screen.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` · `npm test -- tests/view/run-screen.test.mjs` · `npm test -- tests/view/program-panel.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` (its reports of quotations in the files of the old tutorial named under *Foundation entries* stand until Slice 11)
- **Depends on:** Foundation entries, row 1

### Slice 2 — the screen Mapy without the old hint

- **Goal:** `maps-screen.tsx` holds no hint of the old tutorial: `WhoHint`, the reading of the tracker, the imports of `../sim/data/hints.js`, `react-hint.js`, `hint-reading.js` and `hint-tracker.js`, and the prop `hints` with its type go, with no change a player sees, since Slice 1 already stopped giving the screen a tracker. The rule `.send-card-program > .hint-place` of `src/browser/maps-screen.css` with its comment goes. `tests/view/hints-maps-screen.test.mjs` is deleted (it tests only that hint).
- **Change:** `src/browser/view/maps-screen.tsx` · `src/browser/maps-screen.css` · `tests/view/hints-maps-screen.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/maps-screen.css:628-645` the rule of hint 1 · `tests/view/hints-maps-screen.test.mjs:1-12` the head of the file it deletes · `.runs/task-cycles/samouczek/task-frozen.md:42-42` To do, item 1, last bullet
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/maps-screen.test.mjs` · `npm test -- tests/view/map-page.test.mjs` · `npm test -- tests/view/send-card.test.mjs`
- **Depends on:** Slice 1

### Slice 3 — the screen of a map run without the old hints

- **Goal:** `run-screen.tsx` holds no hint of the old tutorial: the stacks under the header, under „Teraz” and under the body row, the reading of the tracker, the imports of the hints' data, frame, reading and tracker, and the prop `hints` go, with no change a player sees (Slice 1). `tests/view/hints-run-screen.test.mjs` is deleted, and in `tests/view/run-screen-phone.test.mjs` the section „the hints of the program's column” (lines 595–678) and the parts of its helper and imports that make a tracker (`HINTS`, `restoreHints`, `createHintTracker`, the option `hints`) go. The rules of the places of these stacks in `src/browser/run-screen.css` stay for Slices 4 and 5.
- **Change:** `src/browser/view/run-screen.tsx` · `tests/view/hints-run-screen.test.mjs` · `tests/view/run-screen-phone.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `tests/view/run-screen-phone.test.mjs:1-40` its imports · `tests/view/run-screen-phone.test.mjs:120-215` its helper · `tests/view/run-screen-phone.test.mjs:595-678` the section of the hints · `.runs/task-cycles/samouczek/task-frozen.md:42-42` To do, item 1, last bullet
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/run-screen.test.mjs` · `npm test -- tests/view/run-screen-phone.test.mjs` · `npm test -- tests/view/run-screen-phone-acts.test.mjs`
- **Depends on:** Slice 1

### Slice 4 — the rules of the hint places under the header and under „Teraz” go

- **Goal:** `src/browser/run-screen.css` holds no rule of the place of hints under the header of the screen of a map run (`.run-screen > .hint-place` and its sibling rule, the computer and phone rules) nor under „Teraz” (`.now-frame > .hint-place`), and its comments that speak of those stacks — the area class the hints read, the menu „⋯” over the hints' layers — say no more of them. The case „a stack of hints under Teraz stands in the row of Teraz at its bottom edge …” of `tests/view/world-look.test.mjs` and the case „in the phone layout the container of „⋯” stands over the layers of the hints of the tutorial” of `tests/view/run-header-look.test.mjs` go with the rules they test, each with its cause. Nothing a player sees changes: no element of these classes is drawn since Slice 3.
- **Change:** `src/browser/run-screen.css` · `tests/view/world-look.test.mjs` · `tests/view/run-header-look.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `src/browser/AGENTS.md` · `src/browser/run-screen.css:50-65` the comment of the areas · `src/browser/run-screen.css:118-146` the stack under the header · `src/browser/run-screen.css:450-460` the comment of „⋯” · `src/browser/run-screen.css:720-756` the stack under „Teraz” · `.runs/task-cycles/samouczek/task-frozen.md:42-42` To do, item 1, last bullet
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/world-look.test.mjs` · `npm test -- tests/view/run-header-look.test.mjs` · `npm test -- tests/view/run-screen-phone-look.test.mjs`
- **Depends on:** Slice 3

### Slice 5 — the rules of the hint places under the body row go

- **Goal:** `src/browser/run-screen.css` holds no rule of the place of hints under the body row (`.body-row > .hint-place`, in the computer layout and in the phone layout's block) and no comment that speaks of that stack. The case „the bar of the tabs stands over the program column … and a hint under the body row over the bar” of `tests/view/run-screen-phone-look.test.mjs` keeps what it says of the bar of the tabs and the program column and loses the hint under the body row; in `tests/view/end-question.test.mjs` the filters of the place name `hint-place` and their comment go, since no panel draws that place. Nothing a player sees changes.
- **Change:** `src/browser/run-screen.css` · `tests/view/run-screen-phone-look.test.mjs` · `tests/view/end-question.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `src/browser/AGENTS.md` · `src/browser/run-screen.css:984-995` the stack under the body row · `src/browser/run-screen.css:2410-2432` its phone rules · `.runs/task-cycles/samouczek/task-frozen.md:42-42` To do, item 1, last bullet
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/run-screen-phone-look.test.mjs` · `npm test -- tests/view/end-question.test.mjs` · `npm test -- tests/view/body-row.test.mjs`
- **Depends on:** Slice 4

### Slice 6 — the program panel without the stack of hints

- **Goal:** `program-panel.tsx` holds no hint of the old tutorial: the stack of the hints of the program's column right under the copy's section, its reading of the tracker and the hint it handed to the editing of a rule (`useEditingHint`, `endRunEditingHints`, the prop `hint` it passes) go, with no change a player sees (Slice 1); the editing's own hint code, which nothing then passes, stays for Slice 7. `tests/view/hints-program-panel.test.mjs` is deleted.
- **Change:** `src/browser/view/program-panel.tsx` · `tests/view/hints-program-panel.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `tests/view/hints-program-panel.test.mjs:1-12` the head of the file it deletes · `.runs/task-cycles/samouczek/task-frozen.md:42-42` To do, item 1, last bullet
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/program-panel.test.mjs` · `npm test -- tests/view/rule-editing.test.mjs` · `npm test -- tests/view/program-list.test.mjs`
- **Depends on:** Slice 1

### Slice 7 — the editing of a rule without its hint

- **Goal:** `rule-editing.tsx` and `rule-panel.tsx` hold no hint of the old tutorial: the type `EditingHintTracker`, the Hook of the editing's hint, the type `EditingHint`, the prop `hint`, the frame drawn under the bar and the call that told the pick of an action go, with the comments that speak of them, and the rule `.rule-panel > .hint-place` of `src/browser/program-panel.css` with its comment goes. Nothing a player sees changes, since Slice 6 stopped passing the hint.
- **Change:** `src/browser/view/rule-editing.tsx` · `src/browser/view/rule-panel.tsx` · `src/browser/program-panel.css`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/program-panel.css:725-733` the rule of the editing's hint · `.runs/task-cycles/samouczek/task-frozen.md:42-42` To do, item 1, last bullet
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/rule-editing.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/rule-editing-place.test.mjs`
- **Depends on:** Slice 6

### Slice 8 — the store of the game state without the tracker of the hints

- **Goal:** `state-store.ts` makes no tracker of the hints and tells none of its results, sends and stops; the field `hints` of the store and its comments go. In `tests/view/state-store.test.mjs` the cases of the hints (from „a reading that ends the moment of a hint that stood …” to „a hint that stood only on the run a „Restart” started …”, with their helper and the file comment's words on the tracker) go, each with its cause. Nothing a player sees changes.
- **Change:** `src/browser/view/state-store.ts` · `tests/view/state-store.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task-frozen.md:42-42` To do, item 1, last bullet
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/state-store.test.mjs` · `npm test -- tests/view/account-screen.test.mjs`
- **Depends on:** Slices 1, 3, 6

### Slice 9 — the tracker, the moments and the reading of the old hints are deleted

- **Goal:** `hint-tracker.ts`, `hint-moments.ts` and `hint-reading.ts` of `src/browser/view/` are deleted with their tests `tests/view/hint-tracker.test.mjs` and `tests/view/hint-moments.test.mjs`; nothing imports them any more after Slices 2, 3, 6, 7 and 8. Nothing a player sees changes.
- **Change:** `src/browser/view/hint-tracker.ts` · `src/browser/view/hint-moments.ts` · `src/browser/view/hint-reading.ts` · `tests/view/hint-tracker.test.mjs` · `tests/view/hint-moments.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `tests/view/hint-tracker.test.mjs:1-12` the head of a file it deletes · `.runs/task-cycles/samouczek/task-frozen.md:42-42` To do, item 1, last bullet
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/state-store.test.mjs` · `npm test -- tests/view/run-screen.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs`
- **Depends on:** Slices 2, 3, 7, 8

### Slice 10 — the focus of the list of rules and of the opening of a rule without the frame

- **Goal:** `rule-list.tsx` and `open-rule.ts` no longer call `focusClearOfHints` of `react-hint.tsx`: where they gave the focus to the „✕” of a frame that held a control out of reach, they give it to the control itself, as everywhere a frame no longer stands, and the comments that speak of the frame go. Nothing a player sees changes, since no frame stands after Slice 1.
- **Change:** `src/browser/view/rule-list.tsx` · `src/browser/view/open-rule.ts`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task-frozen.md:42-42` To do, item 1, last bullet
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/rule-drag.test.mjs` · `npm test -- tests/view/run-screen-phone-acts.test.mjs`
- **Depends on:** Slices 6, 7

### Slice 11 — the hint frame and its sample are deleted

- **Goal:** `src/browser/view/maps-screen.tsx` no longer imports `focusClearOfHints` from `react-hint.tsx` (lines about 33, 179 and 350): where it called it, it gives the focus to the control itself, as Slice 10 did in `rule-list.tsx` and `open-rule.ts`, and no file but the deleted ones imports `react-hint.tsx` afterwards (the orchestrator added this after Slice 10's report found the use; `send-card.tsx` keeps its `hint` prop and must hold no import of the frame, check it with a search before deleting). `src/browser/view/controls/react-hint.tsx` is deleted, with its test `tests/view/hint-frame.test.mjs`, its sample on the kitchen-sink page (`src/browser/kitchen-sink/hint-samples.tsx`, and its group in `kitchen-sink.tsx`) and the section „the hint of the tutorial (D-482)” of `tests/view/shared-controls.test.mjs` (lines 3384–3511), whose quotation of D-44's dropped sentence goes with it. The rules `.hint`, `.hint-place` and their comments in `src/browser/styles.css` stay for Slice 17, which puts the step's rules in their place, and the rules of the hint samples in `src/browser/kitchen-sink/kitchen-sink.css` stay for Slice 20; both are then rules of no element. After this slice no file of the product imports the frame, and the check of the foundation reports no quotation of the old tutorial's sentences.
- **Change:** `src/browser/view/maps-screen.tsx` · `src/browser/view/controls/react-hint.tsx` · `src/browser/kitchen-sink/hint-samples.tsx` · `src/browser/kitchen-sink/kitchen-sink.tsx` · `tests/view/hint-frame.test.mjs` · `tests/view/shared-controls.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `tests/view/shared-controls.test.mjs:3380-3515` the section of the hint frame · `.runs/task-cycles/samouczek/task-frozen.md:41-42` To do, item 1, the kitchen-sink page and the removal
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 9, 10

### Slice 12 — the hints of the new tutorial in the game's data

- **Goal:** `src/browser/sim/data/hints.ts` holds the hints of the new tutorial in place of the eight of today, as the data model of the plan's *Choices* gives — copied here: „Each path of steps — Siedziba, Postać, Mapy, the first map run — is one hint counted as shown once; each window, each later moment and the first play of the animation is a hint of its own; identifiers `headquartersSteps`, `characterSteps`, `mapsSteps`, `firstRunWindow`, `firstRunSteps`, `skillsWindow`, `bracketWindow`, `discovery`, `chill`, `campfire`, `copyChange`, `ruleCannotStart`, `pickAnimation`.” For each hint the data give its kind (a path of steps, a window or a step of a later moment), its moment, the element each step lights by a name the screens will put on that element, the small heading, the title, the text, the buttons and the act of each button (go on, skip, understood, add „Zawsze → Eksploruj”, resume, show the skills, show again), the second place of the campfire step (the editing of a rule at crafting, lighting or feeding the campfire), the points and the note of the window of the first skills, the four lines of the drawing of the loop, the example of the window of the first bracket as a condition of the game's kinds with the marks ✓ and ✗ it shows, the five marks of the animation and the text of its button. Every text is the table of the task's *To do*, item 11, word for word (Settlements to record, row 11), with „{imię}” the character's name in the nominative alone (Foundation entries, row 36), and each text is a list of parts in which a part may carry the role `running`, `positive`, `warning` or `text-strong`, as the plan's *Choices* give (copied: „A text is a list of parts, each with an optional role `running`, `positive`, `warning` or `strong`; the roles stand where item 11 puts them, and `strong` on a word the mockup sets in bold where the table keeps that word, on no other word.”). The counter of the steps of the first map run is 7 where the copy holds no rule and 6 where it holds one; the counters of Siedziba, Postać and Mapy are „z 3”. `src/browser/sim/hints.ts` keeps `markHintShown` and `restoreHints` and gains only what the data's new kinds ask of it. This slice leaves failing `tests/sim/saved-game.test.mjs`, whose current document and crafted hints hold identifiers the data no longer hold, which Slice 13 makes pass, and `tests/view/account-screen.test.mjs`, whose case „„Pokaż podpowiedzi od nowa” in the page brings every hint of the standing game back …” loads a game with such identifiers, which Slice 21 makes pass. Each sentence of the table is checked against the game at this base (the task's note under the table); a sentence that is no longer true is named in the report.
- **Change:** `src/browser/sim/data/hints.ts` · `src/browser/sim/hints.ts` · `tests/sim/hints.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `.runs/task-cycles/samouczek/task-frozen.md:43-65` To do, items 2–10 · `.runs/task-cycles/samouczek/task-frozen.md:66-98` To do, item 11 · `.runs/task-cycles/samouczek/task-frozen.md:271-276` Questions carried to cycle · `src/browser/sim/data/conditions.ts` · `foundations/decisions.md:8760-8798` D-123 · Foundation entries, rows 1, 2, 22, 23 and 36
- **Model:** same — it settles the shape every later slice of the view reads
- **Risk:** none
- **Checks:** `npm test -- tests/sim/hints.test.mjs` (written first) · `npm test -- tests/sim/data.test.mjs`
- **Depends on:** Slice 11 · Foundation entries, rows 1, 36

### Slice 13 — the saved game of version 23

- **Goal:** `SAVED_GAME_VERSION` in `src/browser/sim/saved-game.ts` is 23, since the list of the hints shown holds the new identifiers of Slice 12 (the task's *To do*, item 10; D-206); a document of version 22 is refused as `version`, and the loading of the hints still reads them against the data, closed and strict. In `tests/sim/saved-game.test.mjs` the document of the current version is written at version 23 with hints of the new identifiers, the document of version 22 stays beside the earlier ones and gets the case „the document of version 22 is refused as version, whatever its game holds”, and the entries `hints …` of the table `CRAFTED` use the new identifiers. The row `src/browser/sim/saved-game.ts` of the trust boundaries in `guidelines/testing.md` gets „od wersji 23 także przypadek „the document of version 22 is refused as version, whatever its game holds”” and its row of `src/browser/sim/previous-programs.ts` the versions 1 to 23, 23 the current one, through the project skill `the-way-maintain-testing-guidelines`; the four guideline files of browser-view stay together at 127 000 tokens or fewer counted as `slice_size.py` counts (the task's acceptance criteria). Once deployed, the server discards every saved game of version 22 — the human accepted the loss (Q11) — and the cycle deploys nothing. This slice leaves failing `tests/sim/previous-programs.test.mjs`, `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs`, which hold version 22 as the current one, and Slice 14 makes them pass; it makes `tests/sim/saved-game.test.mjs` pass, which Slice 12 left failing.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game.test.mjs` · `guidelines/testing.md`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game.test.mjs:1-60` its imports · `tests/sim/saved-game.test.mjs:1955-2070` the document of the current version and of version 18 · `tests/sim/saved-game.test.mjs:5005-5040` the crafted hints · `foundations/decisions.md:3910-3962` D-206 · `foundations/invariants.md:1048-1056` save-version · `.runs/task-cycles/samouczek/task-frozen.md:65-65` To do, item 10 · `.runs/task-cycles/samouczek/task-frozen.md:187-189` Q11
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`, the loading of the list of hints shown · cannot be undone — raising the version makes the server discard saved games of version 22 once deployed (D-206; Q11)
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs` (the case of version 22 written first) · `npm test -- tests/sim/hints.test.mjs` · `python -B -c "import math,pathlib;print(math.ceil(sum(len(pathlib.Path('guidelines/'+f).read_text(encoding='utf-8')) for f in ['styleguide-browser-view.md','testing.md','coding.md','coding-browser-module.md'])/2.5))"` (prints 127000 or less)
- **Depends on:** Slice 12

### Slice 14 — the tests of the saved games read version 23

- **Goal:** `tests/sim/previous-programs.test.mjs` reads a document of each version from 1 to 23, the current one included, and its documents that hold hints hold identifiers of the data; `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs` hold 23 where they hold the current version, with no second raise. It makes pass the three files Slice 13 left failing.
- **Change:** `tests/sim/previous-programs.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `tests/sim/saved-game-pieces.test.mjs:170-290` the cases of the current version · `foundations/invariants.md:1048-1056` save-version
- **Model:** cheaper
- **Risk:** trust boundary — the tests that hold the refusals of `src/browser/sim/previous-programs.ts` (previous-save-programs-reader) and of `src/browser/sim/saved-game.ts` (save-version)
- **Checks:** `npm test -- tests/sim/previous-programs.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs`
- **Depends on:** Slice 13

### Slice 15 — the functions of the simulation the tutorial needs

- **Goal:** A new module of the simulation, `src/browser/sim/tutorial.ts`, gives three pure functions, and `src/browser/sim/game.ts` (800 lines, the threshold of D-425) is not changed. (1) The player's start of a map run: `send` of `game.ts`, after which the map run stands at its first game minute in the same pause as after „Pauza” where the window of the first map run (`firstRunWindow`) does not count as shown — the first map run of a game and the first after the hints are brought back; every other start, and „Restart”, which keeps calling `restart`, begins running (Foundation entries, row 3). (2) The step of the first rule: „Zawsze → Eksploruj” written into the copy, its base and its program on the list as the game writes the rule of the first chill (D-123, `withFirstChillRule`, `withProgramContent`), the counts of the rules reconciled and the map run's program taken anew, counting as no unsaved change of the copy, raising the content revision of the program by one (Foundation entries, row 13), and so erasing the judgings the browser remembers for it (Foundation entries, row 14). (3) The reading of the pick for the animation: a new module `src/browser/sim/pick-reading.ts` gives, from the function of the simulation that picks the rule (the one `ruleSigns` of `game.ts` reads), the rule groups and program rules of the copy in the order the pick reads them, each with what the pick found — a group whose condition holds or is skipped, a rule whose condition does not hold, a rule that cannot start, the rule that wins — ending at the rule that wins, or after the last row read where none wins (Foundation entries, rows 2 and 20). The invariant `player-map-run-pace` holds for the new pause unchanged.
- **Change:** `src/browser/sim/tutorial.ts` · `src/browser/sim/pick-reading.ts` · `tests/sim/tutorial.test.mjs` · `tests/sim/pick-reading.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/sim/game.ts:184-280` programOf, ruleSigns, nowAndNext · `src/browser/sim/game.ts:530-651` send, restart, end, setPaused · `src/browser/sim/game.ts:880-925` the rule of the first chill · `src/browser/sim/understanding.ts:670-726` withFirstChillRule · `src/browser/sim/programs.ts:520-550` withProgramContent · `foundations/decisions.md:5825-5865` D-21 · `foundations/decisions.md:8760-8798` D-123 · `foundations/decisions.md:9677-9710` D-442 · `foundations/decisions.md:11140-11219` D-308 · `foundations/invariants.md:198-212` player-map-run-pace · `foundations/invariants.md:1228-1236` rule-state-from-pick · `.runs/task-cycles/samouczek/task-frozen.md:46-49` To do, item 5 · `.runs/task-cycles/samouczek/task-frozen.md:62-63` To do, item 9 · Foundation entries, rows 1, 2, 3, 13, 14, 20
- **Model:** same — it adds to the simulation's rules of pause, copy and pick, which the whole game reads
- **Risk:** none
- **Checks:** `npm test -- tests/sim/tutorial.test.mjs` (written first) · `npm test -- tests/sim/pick-reading.test.mjs` (written first) · `npm test -- tests/sim/rule-signs.test.mjs` · `npm test -- tests/invariants/test_player_map_run_pace.py` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 12 · Foundation entries, rows 2, 3, 13, 14, 20

### Slice 16 — the tokens of the tutorial and the picture of a window

- **Goal:** `src/browser/tokens.css` holds the new tokens of the plan's *Choices*, each with its `Source:` — copied: „`--tutorial-picture-layer`, the amber layer of 12 % that the mockup draws at `postac.html` line 153; `--tutorial-step-dim`, the dimming the mockup draws under a step at `samouczek.html` line 167; `--tutorial-window-dim`, the dimming under a window at `samouczek.html` line 175; the shadows of the frame of a step and of a window at `samouczek.html` lines 169 and 178 where no token of the file holds the same value; Source: Mariusz's choice from the review of the mockups of 2026-12-11, the file and the line.” A new part `src/browser/view/tutorial-picture.tsx` draws the picture at the top of a window that opens a new part of the game (Foundation entries, rows 10 and 34): the middle of the band of Siedziba — the clearing, the campfire in the middle, the chest at the right, the character at the left — at twice the pixel size, 96 px high, as `campDrawing` of `camp-picture.ts` composes the band, under the amber layer, its fire burning as in the band and standing on one frame under the system's setting of reduced motion (the plan's *Choices*); its rules stand in a new stylesheet of the tutorial's parts, `src/browser/tutorial.css`, linked in `src/browser/index.html` after `/styles.css`. Nothing a player sees changes: no window stands yet. The walk of the picture is left to Slice 26, which shows it, with the requirements of the task's *To do*, item 1, third bullet (the picture of the window) and Settlements to record, row 10.
- **Change:** `src/browser/tokens.css` · `src/browser/tutorial.css` · `src/browser/index.html` · `src/browser/view/tutorial-picture.tsx` · `tests/view/tutorial-picture.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/tokens.css:140-175` the tokens of blocks and pictures · `src/browser/view/camp-picture.ts` · `src/browser/view/camp.tsx` · `foundations/decisions.md:5468-5531` D-272 · `foundations/decisions.md:11577-11650` D-389 · `.runs/task-cycles/samouczek/task-frozen.md:37-37` To do, item 1, the picture · `.runs/task-cycles/samouczek/task-frozen.md:273-274` Questions carried to cycle, the fire and the token · Foundation entries, rows 6, 10, 21, 34
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-picture.test.mjs` (written first) · `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_design_token_contrast.py`
- **Depends on:** Foundation entries, rows 10, 34

### Slice 17 — the shared control of the step

- **Goal:** A new shared control `src/browser/view/controls/react-tutorial-step.tsx` (`ReactTutorialStep`) draws a step of the tutorial (the task's *To do*, item 1, first bullet; Foundation entries, rows 4, 23): the screen under it dimmed with `--tutorial-step-dim`, the element it is given lit above the dimming, and beside the element a frame on `panel` framed in `accent` (Foundation entries, rows 5, 19) with a small heading in `text-label`, a title in `text-strong`, the text whose parts carry their roles, and its buttons — a secondary action and a main button (Foundation entries, rows 8, 9), one main button „Rozumiem”, or „Pokaż jeszcze raz” and „Rozumiem”. The frame stands under the element, above it where there is no room under, and in the phone layout sticks to the bottom of the window where there is no room under; it never covers its element nor a zone it is told to keep clear, never lies on the menu bar or the row of warnings under it, never makes the page scroll to the side, and moves with its element when the page or the element's frame scrolls; when it stands, the page scrolls its element into view as the plan's *Choices* give (copied: „the element scrolled to the middle of the window, smoothly only without the setting of reduced motion”). Its look stands in `src/browser/styles.css` in place of the rules `.hint` and `.hint-place` and their comments, which go (Slice 11 left them), with the layers of the blocks over the screen renamed in their comments. Nothing a player sees changes: no screen draws a step yet. The walk of the step is left to Slice 24, which shows it first, with the requirements of the task's *To do*, item 1, bullets 1, 4 and 5 (lines 35, 39–40) and the acceptance criteria of overlap and scrolling to the side.
- **Change:** `src/browser/view/controls/react-tutorial-step.tsx` · `src/browser/styles.css` · `tests/view/tutorial-step.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/styles.css:240-250` the layers of a screen · `src/browser/styles.css:1305-1320` the „✕” of a block · `src/browser/styles.css:2035-2097` the rules of the hint frame · `foundations/decisions.md:5759-5774` D-501 · `.runs/task-cycles/samouczek/task-frozen.md:34-42` To do, item 1 · `.runs/task-cycles/samouczek/task-frozen.md:66-66` To do, item 11, the roles of words · `.runs/task-cycles/samouczek/task-frozen.md:272-272` Questions carried to cycle, the place of the frame · Foundation entries, rows 4, 5, 6, 7, 8, 9, 19, 23, 24
- **Model:** strongest — the placement of the frame beside a moving element in two layouts is the design of the step
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-step.test.mjs` (written first) · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_browser_view_focus_outline.py`
- **Depends on:** Slices 11, 16 · Foundation entries, rows 4, 5, 8, 9, 19

### Slice 18 — the reach, the keys and the focus of a step

- **Goal:** `ReactTutorialStep` (made by Slice 17) takes the reach and the keys of the task's *To do*, item 1, fourth bullet, in a module both shared controls of the tutorial use, `src/browser/view/controls/tutorial-reach.ts`. A step of a first visit or of the first map run is modal: while it stands, everything under it — the element it lights and the menu bar included — is out of the reach of the keyboard, the mouse and touch, save its own buttons, and the row of warnings under the menu bar stays light (Foundation entries, row 43); Escape does nothing at it (Foundation entries, row 44); scrolling of the page and of a region's strip by wheel, finger and the scroll keys stays, and Space and Enter on a button of the step press it (Foundation entries, row 45). A step of a later moment leaves everything in reach, and Escape presses its „Rozumiem”, save that one Escape first closes a block the player opened — the menu „⋯” of the header of the map run or a block over the screen — and the step only at the next (Foundation entries, row 44). Focus and roles follow the plan's *Choices* (copied: „A step of a first visit or of the first map run and a window are `role="dialog"` with `aria-modal="true"`, named by their title, and take the focus on their own container when they stand; a step of a later moment is a region named „Podpowiedź” that takes no focus; when a step or a window closes, the focus goes to the element it lit where that takes focus, else to the screen's container with no visible ring, never to the page.”). The control is given the parts of the page to take out of reach and the row to leave light; the page gives them in Slice 23. Nothing a player sees changes: no screen draws a step yet. The walk is left to Slice 24 with the requirements of the task's *To do*, item 1, fourth and fifth bullets (lines 38 and 40) and Settlements to record, rows 20, 21 and 22.
- **Change:** `src/browser/view/controls/react-tutorial-step.tsx` · `src/browser/view/controls/tutorial-reach.ts` · `tests/view/tutorial-step-reach.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/view/header-rows.tsx` · `src/browser/view/page-places.ts` · `src/browser/view/controls/react-more-menu.tsx` · `foundations/decisions.md:4724-4778` D-285 · `.runs/task-cycles/samouczek/task-frozen.md:38-40` To do, item 1, reach, cover and focus · `.runs/task-cycles/samouczek/task-frozen.md:276-276` Questions carried to cycle, focus and roles · Foundation entries, rows 1, 43, 44, 45
- **Model:** strongest — taking the whole page out of reach save one row, with the right focus at each change, is design
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-step-reach.test.mjs` (written first) · `npm test -- tests/view/tutorial-step.test.mjs` · `npm test -- tests/invariants/test_browser_view_focus_outline.py`
- **Depends on:** Slice 17 · Foundation entries, rows 43, 44, 45

### Slice 19 — the shared control of the window

- **Goal:** A new shared control `src/browser/view/controls/react-tutorial-window.tsx` (`ReactTutorialWindow`) draws a window of the tutorial (the task's *To do*, item 1, second bullet; Foundation entries, row 4): in the middle of the screen over the screen dimmed with `--tutorial-window-dim`, on `panel` framed in `accent` (Foundation entries, rows 5, 19), with a small heading in `accent`, a title, a text or two or three points „po co”, a place for a picture at the top (the part of Slice 16, `tutorial-picture.tsx`, where the window opens a new part of the game) and a place for a drawing under the title, and its buttons — one main button, or a secondary action and a main button as the window „Jak myśli {imię}” has (Foundation entries, rows 8, 9). It is modal as a step of a first visit, through `tutorial-reach.ts` of Slice 18 (everything under it out of reach save its own buttons, the row of warnings light, Escape doing nothing, scrolling kept, the focus as the plan's *Choices* give). It never lies on the menu bar or the row of warnings and never makes the page scroll to the side, in both layouts. Its look stands in `src/browser/styles.css` beside the step's. Nothing a player sees changes: no screen draws a window yet. The walk is left to Slice 26, which shows the first window, with the requirements of the task's *To do*, item 1, second and fourth bullets.
- **Change:** `src/browser/view/controls/react-tutorial-window.tsx` · `src/browser/styles.css` · `tests/view/tutorial-window.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/styles.css:2035-2097` the place of the tutorial's rules · `.runs/task-cycles/samouczek/task-frozen.md:34-40` To do, item 1, the controls · `.runs/task-cycles/samouczek/task-frozen.md:276-276` Questions carried to cycle, focus and roles · Foundation entries, rows 4, 5, 6, 8, 9, 19, 43, 44
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-window.test.mjs` (written first) · `npm test -- tests/view/tutorial-step-reach.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py`
- **Depends on:** Slices 16, 18 · Foundation entries, rows 4, 5, 19

### Slice 20 — the step and the window on the kitchen-sink page and in the test of shared controls

- **Goal:** The kitchen-sink page shows the step and the window in each of their states, or with the reason a state does not apply (the task's *To do*, item 1, sixth bullet; D-45; rule „States of shared controls”), from a new group `src/browser/kitchen-sink/tutorial-samples.tsx` with made-up texts, listed in `kitchen-sink.tsx`: the step of a first visit with „Pomiń” and „Dalej”, the last with „Rozumiem”, the step of a later moment with „Rozumiem”, the step of the animation with „Pokaż jeszcze raz”, their buttons under the pointer and at the focus, and the window with one main button, with a secondary action, with the picture and with a drawing. `src/browser/kitchen-sink/kitchen-sink.css` holds the rules of these samples in place of those of the hint samples, which go. `tests/view/shared-controls.test.mjs` draws each kind and state of the two controls a screen uses — element, classes, attributes, text, the answer to a click — where the section of the hint frame stood. The check in a browser of the kitchen-sink page at 1280 × 720 and at 360 px is this slice's; the page is not the running product.
- **Change:** `src/browser/kitchen-sink/tutorial-samples.tsx` · `src/browser/kitchen-sink/kitchen-sink.tsx` · `src/browser/kitchen-sink/kitchen-sink.css` · `tests/view/shared-controls.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `tests/view/shared-controls.test.mjs:1-60` its imports and helpers · `tests/view/shared-controls.test.mjs:3380-3515` the place of the hint section · `src/browser/kitchen-sink/sample-parts.tsx` · `src/browser/kitchen-sink/kitchen-sink.css:330-390` the rules of the hint samples · `.runs/task-cycles/samouczek/task-frozen.md:41-41` To do, item 1, the kitchen-sink page · Foundation entries, rows 4, 7
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/view/kitchen-sink.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm run kitchen-sink` opened at 1280 × 720 and at 360 px
- **Depends on:** Slices 17, 19

### Slice 21 — the tracker of the hints: one at a time, counting, bringing back and the later moments

- **Goal:** New modules of the view, outside React, `src/browser/view/tutorial-tracker.ts` and `src/browser/view/tutorial-moments.ts`, keep in the page's memory which hint of Slice 12's data stands now, as D-04's paragraph on the hints gives (hints that have stood without yet counting and moments that last, in neither the game state nor the save), and hand a hint that comes to count as shown to `markHintShown`. One hint stands at a time: a hint whose moment comes while another step or window stands waits, counts as nothing while it waits, and stands after it if its moment still lasts, the waiting ones in the order their moments began (Foundation entries, row 33). A hint counts as shown once it has stood; the steps of a path together, once the player goes past the last or skips them (Foundation entries, row 1). Brought back (D-280), a moment that lasts at that instant is the next occurrence of its moment and its step stands at once (Foundation entries, row 37). The moments of the later steps and of the windows come from the game state and from what the screens and the layer report: the band of a discovery, the chill, the band that names the campfire and the pick of crafting, lighting or feeding the campfire in the editing of a rule after the hints were brought back and once the moment at the band has passed, the copy changed, a program rule that cannot start — a rule of the copy the map run judges amber as D-308 gives, a rule whose action goes on while another wins not starting it, the moment lasting while any bar is amber (Foundation entries, rows 32, 46) — the copy holding two program rules, the entering of Postać with the tab „Umiejętności” (Foundation entries, row 27) and a bracket standing in an open editing of a rule or a rule group (Foundation entries, row 29); a later step and the first play of the animation stand only while their element is on the screen and stand when it comes back while the moment lasts (Foundation entries, row 30); the sentence of task 5 on the hints during editing leaves D-288 with this (Foundation entries, row 31). No hint stands on the screen of an ended map run. The store of the game state (`state-store.ts`) makes the tracker, tells it its results, sends and stops, and saves right after a hint comes to count as shown (D-207); the game view's `restoreHints` tells it the hints came back. In `tests/view/account-screen.test.mjs` the case „„Pokaż podpowiedzi od nowa” in the page brings every hint of the standing game back …” holds identifiers of the data, which makes the file pass where Slice 12 left it failing. Nothing a player sees changes: the layer that draws a standing hint comes in Slice 23. The walk of these rules is left to the screen slices that show their hints, Slices 24 to 38, with the requirements of the task's *To do*, items 8 and 10.
- **Change:** `src/browser/view/tutorial-tracker.ts` · `src/browser/view/tutorial-moments.ts` · `src/browser/view/state-store.ts` · `src/browser/view/game-view.ts` · `tests/view/tutorial-tracker.test.mjs` · `tests/view/tutorial-moments.test.mjs` · `tests/view/account-screen.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `tests/view/account-screen.test.mjs:1990-2011` the case of bringing the hints back · `src/browser/sim/data/hints.ts` · `foundations/decisions.md:59-230` D-04 · `.runs/task-cycles/samouczek/task-frozen.md:53-61` To do, item 8 · `.runs/task-cycles/samouczek/task-frozen.md:65-65` To do, item 10 · Foundation entries, rows 1, 27, 29, 30, 31, 32, 33, 37, 46
- **Model:** strongest — the state of the page that decides which single hint stands is the design of the whole tutorial
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-tracker.test.mjs` (written first) · `npm test -- tests/view/tutorial-moments.test.mjs` (written first) · `npm test -- tests/view/state-store.test.mjs` · `npm test -- tests/view/account-screen.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slices 12, 15 · Foundation entries, rows 1, 31, 32, 33, 37, 46

### Slice 22 — the tracker of the hints: the paths of steps and the windows' order

- **Goal:** The tracker of Slice 21 (`tutorial-tracker.ts`) leads the paths of steps. The steps of Siedziba, Postać and Mapy stand at the first visit — after the hints come back, at the next — in which every step can stand as the mockup gives it: on Siedziba and Mapy with a character at the camp, on Postać with the character the screen shows at the camp, and they stand during a visit once that comes true, after „Załóż” of the first character or when a character comes back to the camp; until they stand they count as nothing (Foundation entries, row 25). A visit of Mapy that begins on the page of a map — after a reload in the middle of the steps or at its address — shows no steps; they wait for a visit of the catalogue and stand from „1 z 3” (Foundation entries, row 41). The first map run of a game, and the first after the hints come back, gets the window „Jak myśli {imię}” and then its steps: „Pokaż mi ekran” stands step 1, „Pomiń samouczek” in the window skips the steps too, the step of the first rule stands only while the copy holds no rule, and the counter reads 7 or 6 (the task's *To do*, item 5); steps of the first map run left in the middle by a reload stand again from step 1 on that map run while it has not ended (the plan's *Choices*). Where the window of the first skills and the steps of Postać fall on one entering, the steps stand first and the window after the last step or after „Pomiń” (Foundation entries, row 28). A window that would stand while the menu „Konto” stands open waits until the player closes it (Foundation entries, row 40). The screens' visits come to the tracker from the registry of the screens (`screen-registry.ts`) as entries by address. Nothing a player sees changes yet; the walk is left to Slices 24 to 30 and 35, with the requirements of the task's *To do*, items 2 to 5.
- **Change:** `src/browser/view/tutorial-tracker.ts` · `src/browser/view/screen-registry.ts` · `tests/view/tutorial-paths.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/view/send-lines.ts` · `foundations/decisions.md:6550-6567` D-51 · `foundations/decisions.md:5018-5054` D-447 · `.runs/task-cycles/samouczek/task-frozen.md:43-51` To do, items 2–6 · Foundation entries, rows 1, 25, 28, 40, 41
- **Model:** strongest — the waits of the paths across visits, reloads and returns are design
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-paths.test.mjs` (written first) · `npm test -- tests/view/tutorial-tracker.test.mjs` · `npm test -- tests/view/screen-address.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 21 · Foundation entries, rows 25, 28, 40, 41

### Slice 23 — the layer of the tutorial over the page

- **Goal:** A new part of the view, `src/browser/view/tutorial-layer.tsx`, is a root of React of its own over the page (D-407), made by the game view (`game-view.ts`) and gone with it, which draws the hint the tracker gives as standing with the step or the window of Slices 17 to 19, as the plan's *Choices* give (copied: „The step and the window are drawn by a layer of the tutorial, a root of React of its own over the page; a screen puts on the element of a step the attribute `data-tutorial` with the element's name from the data, on a zone a step must keep clear the attribute `data-tutorial-clear`, and on an element that stands while the screen of a window stands the attribute `data-tutorial-window` with the window's identifier; a hint whose element or window mark is not on the screen does not stand.”). It writes the texts from the data with „{imię}” the name of the character the hint speaks of, applies the roles of the parts, reports to the tracker whether each element is on the screen and not hidden, and carries out the acts of the buttons: go on, skip and understood through the tracker; resume through `setPaused`; „Dodaj: Zawsze → Eksploruj” through the function of Slice 15. It gives the step and the window the menu bar and the main block of the page to take out of reach and the row of warnings to leave light (Foundation entries, row 43). Nothing a player sees changes: no screen puts a mark yet. The walk is left to Slice 24, which shows the first step, with the requirements of the task's *To do*, item 1, fourth bullet.
- **Change:** `src/browser/view/tutorial-layer.tsx` · `src/browser/view/game-view.ts` · `src/browser/view/page-places.ts` · `tests/view/tutorial-layer.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/view/header-rows.tsx` · `src/browser/sim/data/hints.ts` · `.runs/task-cycles/samouczek/task-frozen.md:38-40` To do, item 1, reach, cover and focus · `.runs/task-cycles/samouczek/task-frozen.md:66-66` To do, item 11, the roles of words · Foundation entries, rows 1, 4, 43
- **Model:** same — it joins the tracker, the controls and the page's places across the view
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-layer.test.mjs` (written first) · `npm test -- tests/view/account-screen.test.mjs` · `npm test -- tests/view/state-store.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slices 15, 18, 19, 22 · Foundation entries, row 43

### Slice 24 — the steps of the first visit of Postać

- **Goal:** The screen Postać (`character-screen.tsx`, through `character-entry.ts`) puts the marks of its three steps (the task's *To do*, item 3): the header card, the content of the tab „Wyposażenie” and „Wybierz mapę →”; while the step „Wyposażenie” stands and that tab is not picked, the screen picks it, and after the steps the tab stays as the step picked it (Foundation entries, row 39). The steps stand with their texts, „Pomiń” and „Dalej”, the last „Rozumiem”. This is the first slice that shows a step, so its walk covers too what Slices 17, 18 and 23 left to it — the task's *To do*, item 1, first, fourth and fifth bullets, and the acceptance criteria on overlap and scrolling to the side: the frame under its element or above it, sticking to the bottom on the phone, never over its element, the menu bar or the row of warnings; the menu bar dimmed and out of reach, the row of warnings light; Escape doing nothing; scrolling kept; the focus on the step and back off it; no scrolling to the side at 360 px. The walk runs at 1280 × 720 and at 360 px with touch and takes a screenshot of each step in both layouts for the request.
- **Change:** `src/browser/view/character-screen.tsx` · `src/browser/view/character-entry.ts` · `tests/view/tutorial-character.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task-frozen.md:34-40` To do, item 1 · `.runs/task-cycles/samouczek/task-frozen.md:44-44` To do, item 3 · `.runs/task-cycles/samouczek/task-frozen.md:115-117` Acceptance criteria, mockups and overlap · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:487-539` Show a screenshot to the human · `.claude/skills/loop2-play/SKILL.md:597-613` End the check · Foundation entries, rows 15, 25, 39, 43, 44, 45
- **Model:** same — it is the first slice that shows a step and walks everything slices 17, 18 and 23 left to it in a browser, at two layouts
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-character.test.mjs` (written first) · `npm test -- tests/view/character-screen.test.mjs`
- **Depends on:** Slice 23 · Foundation entries, row 39

### Slice 25 — the steps of the first visit of Siedziba

- **Goal:** Siedziba (`headquarters.tsx`, `team-cards.tsx`) puts the marks of its three steps (the task's *To do*, item 2): the content of the tab „Drużyna”, the button of the tab „Skrzynka” and „Wybierz mapę →” on the card of the first character at the camp. With an empty team Siedziba stands with no step, with „Drużyna nie ma jeszcze postaci.” and the open field of the name with „Załóż”; the steps stand right after „Załóż” of the first character (Foundation entries, row 25, through the tracker of Slice 22). The walk at 1280 × 720 and at 360 px with touch goes from a new game through „Załóż” to the three steps, takes a screenshot of each step in both layouts, and checks that no step covers its element, the menu bar or the row of warnings.
- **Change:** `src/browser/view/headquarters.tsx` · `src/browser/view/team-cards.tsx` · `tests/view/tutorial-headquarters.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task-frozen.md:43-43` To do, item 2 · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:487-539` Show a screenshot to the human · `.claude/skills/loop2-play/SKILL.md:597-613` End the check · Foundation entries, rows 15, 25
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-headquarters.test.mjs` (written first) · `npm test -- tests/view/headquarters-screen.test.mjs`
- **Depends on:** Slice 23

### Slice 26 — the window of the first skills on Postać

- **Goal:** The screen Postać puts the mark of the window of the first skills on an element that stands with the tab „Umiejętności” (the task's *To do*, item 6): the window stands at the entering of Postać on which that tab stands, after the steps of Slice 24 where both fall on one entering (Foundation entries, rows 27, 28), with „Nowe · Umiejętności”, „{imię} nabiera wprawy”, the three points and the note, the picture of Slice 16 at the top, and „Pokaż umiejętności”, which picks the tab „Umiejętności”; brought back, it stands at the next such entering (Foundation entries, row 40). This is the first slice that shows a window, so its walk covers what Slices 16 and 19 left to it — the task's *To do*, item 1, second, third and fourth bullets for the window, and Settlements to record, row 10: the window in the middle, its picture (the middle of the band of Siedziba, 96 px, the amber layer, the fire), out of reach and Escape as a step of a first visit, no scrolling to the side at 360 px. Walk at 1280 × 720 and at 360 px with touch, with a screenshot of the window in both layouts.
- **Change:** `src/browser/view/character-screen.tsx` · `tests/view/tutorial-skills-window.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task-frozen.md:36-38` To do, item 1, the window and its picture · `.runs/task-cycles/samouczek/task-frozen.md:51-51` To do, item 6 · `foundations/decisions.md:8026-8090` D-199 · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:401-472` Compose a game state · `.claude/skills/loop2-play/SKILL.md:487-539` Show a screenshot to the human · Foundation entries, rows 10, 27, 28, 34, 40
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-skills-window.test.mjs` (written first) · `npm test -- tests/view/character-screen.test.mjs`
- **Depends on:** Slices 16, 24

### Slice 27 — the first step of Mapy and its „Dalej”

- **Goal:** The catalogue of Mapy puts the mark of step 1 „Krainy i mapy” on the strip of the first region with its circles (`region-strips.tsx`), and the layer's act of its „Dalej” (`tutorial-layer.tsx`) opens the page of the first map in the order of the catalogue that waits to be solved, and where none waits the page of Skraj lasu, the first map of the catalogue (Foundation entries, row 26); „Pomiń” leaves the player on the catalogue. With no character at the camp the steps wait (Foundation entries, row 25). D-330 stays: this „Dalej” is none of its three clicks. Walk at 1280 × 720 and at 360 px with touch, with a screenshot of step 1 in both layouts.
- **Change:** `src/browser/view/region-strips.tsx` · `src/browser/view/tutorial-layer.tsx` · `tests/view/tutorial-maps-catalogue.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/view/strip-lines.ts` · `foundations/decisions.md:11497-11514` D-330 · `.runs/task-cycles/samouczek/task-frozen.md:45-45` To do, item 4 · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:487-539` Show a screenshot to the human · Foundation entries, rows 25, 26
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-maps-catalogue.test.mjs` (written first) · `npm test -- tests/view/region-strips.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs`
- **Depends on:** Slices 22, 23 · Foundation entries, row 26

### Slice 28 — the steps of the page of a map

- **Goal:** The page of a map puts the marks of step 2 „Cel mapy” on the section „Cel” (`map-page.tsx`) and of step 3 „Wyślij postać” on the card „Wyślij na wyprawę” (`send-card.tsx`), and the marks of the zones a step keeps clear on „Wejdź jako {imię} →” and on the bar of the phone with „Wejdź →” (`maps-phone-bar.tsx`), so no step covers them (the task's *To do*, item 1, fourth bullet; Foundation entries, row 16); the steps count as shown together once the player passes step 3 or skips them, and a visit that begins on the page of a map shows none (Foundation entries, row 41). Walk at 1280 × 720 and at 360 px with touch from the catalogue through „Dalej” to steps 2 and 3, with a screenshot of each in both layouts, and a reload on the page of a map in the middle of the steps.
- **Change:** `src/browser/view/map-page.tsx` · `src/browser/view/send-card.tsx` · `src/browser/view/maps-phone-bar.tsx` · `tests/view/tutorial-map-page.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task-frozen.md:39-39` To do, item 1, what a step never covers · `.runs/task-cycles/samouczek/task-frozen.md:45-45` To do, item 4 · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:487-539` Show a screenshot to the human · Foundation entries, rows 16, 41
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-map-page.test.mjs` (written first) · `npm test -- tests/view/map-page.test.mjs` · `npm test -- tests/view/maps-phone-bar.test.mjs`
- **Depends on:** Slice 27

### Slice 29 — the first map run begins paused, with „Czeka — pauza” and the window „Jak myśli {imię}”

- **Goal:** „Wejdź” of the player starts the map run through the function of Slice 15 (`state-store.ts`), so the first map run of a game, and the first after the hints come back, stands at its first game minute in the pause of „Pauza” until „Wznów”, also where the player skips the steps, and every other start and „Restart” runs (Foundation entries, row 3). While it so stands before the first action and a rule of its program would win, „Teraz” reads „Czeka — pauza” (`now-lines.ts`; Foundation entries, rows 11, 20), and the scene greys as after „Pauza” (Foundation entries, row 12). The header of the screen of a map run (`run-header.tsx`) puts the mark of the window „Jak myśli {imię}” and of the zone a later step keeps clear; the window stands before the steps with its drawing of the loop — „1. Czytaj program od góry”, „2. Weź pierwszą spełnioną regułę”, „3. Zrób czynność do końca”, „i od nowa — w kółko, aż do końca wyprawy” — drawn by a new part `src/browser/view/tutorial-loop.tsx` with its rules in `src/browser/tutorial.css`, „Pomiń samouczek” and „Pokaż mi ekran” (the task's *To do*, item 5, second bullet). Walk at 1280 × 720 and at 360 px with touch: a first map run paused with „Czeka — pauza”, the window, „Pomiń samouczek” leaving the run paused until „Wznów”, a „Restart” running; a screenshot of the window in both layouts.
- **Change:** `src/browser/view/clock.ts` · `src/browser/view/state-store.ts` · `src/browser/view/now-lines.ts` · `src/browser/view/run-header.tsx` · `src/browser/view/tutorial-loop.tsx` · `src/browser/tutorial.css` · `tests/view/tutorial-first-run.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task-frozen.md:46-48` To do, item 5, the pause and the window · `.runs/task-cycles/samouczek/task-frozen.md:79-79` To do, item 11, the window of the first map run · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:487-539` Show a screenshot to the human · Foundation entries, rows 3, 11, 12, 20
- **Model:** same — it changes the pause rule at the player's start and the header of the screen of a map run, which the whole run reads
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-first-run.test.mjs` (written first) · `npm test -- tests/view/now-lines.test.mjs` · `npm test -- tests/view/state-store.test.mjs` · `npm test -- tests/invariants/test_player_map_run_pace.py`
- **Depends on:** Slices 15, 23 · Foundation entries, rows 3, 11, 12

### Slice 30 — the steps of the first map run

- **Goal:** The screen of a map run puts the marks of the steps of the first map run (the task's *To do*, item 5, third and fourth bullets): the scene, the frame „Teraz / Potem” and the body row (`world-area.tsx`), the bar of the solving condition in the header and „Wznów” (`run-header.tsx`) and the program (`program-head.tsx`). The steps stand one after another after „Pokaż mi ekran”: „Tu postać działa sama”, „„Teraz” i „Potem””, „Ciało”, „Cel mapy”, „Program”, „Pierwsza reguła” only while the copy holds no rule, whose „Dodaj: Zawsze → Eksploruj” writes that rule as Slice 15 gives, and „Ruszamy”, whose „▶ Wznów” resumes the map run; skipped, they write no rule. On the phone „Program” stands picked and the tabs are out of reach while the steps stand, so no step picks a tab. Walk at 1280 × 720 and at 360 px with touch through all seven steps with a copy that holds no rule and the six with one, with a screenshot of each step in both layouts.
- **Change:** `src/browser/view/world-area.tsx` · `src/browser/view/run-header.tsx` · `src/browser/view/program-head.tsx` · `tests/view/tutorial-first-run-steps.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task-frozen.md:49-50` To do, item 5, the steps · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:487-539` Show a screenshot to the human · Foundation entries, rows 1, 13
- **Model:** same — seven steps over five elements of the screen of a map run with a write of the first rule, in two layouts
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-first-run-steps.test.mjs` (written first) · `npm test -- tests/view/run-header.test.mjs` · `npm test -- tests/view/world-area.test.mjs`
- **Depends on:** Slice 29

### Slice 31 — the later steps at the band of a discovery and at the chill

- **Goal:** The screen of a map run puts the marks of the later steps of the discovery and of the campfire on the band of a discovery (`discovery-band.tsx`) and of the chill on the card of the temperature of the body row (`body-row-cells.tsx`) (the task's *To do*, item 8). Each stands with „Podpowiedź”, its title and „Rozumiem” while the map run goes on, everything in reach; its frame never lies on the header of the screen of a map run, so „Pauza” and „Wznów” stay uncovered (the task's *To do*, item 1, fourth bullet); Escape presses „Rozumiem”, and with the menu „⋯” open one Escape closes the menu first (Foundation entries, row 44); at the band that names the campfire the steps of the discovery and of the campfire stand one after the other (Foundation entries, row 33); after „Pokaż podpowiedzi od nowa” with the band still standing, the step of the discovery stands at once (Foundation entries, row 37; the acceptance criterion of PR #219). Walk at 1280 × 720 and at 360 px with touch, with a screenshot of each step in both layouts.
- **Change:** `src/browser/view/discovery-band.tsx` · `src/browser/view/body-row-cells.tsx` · `tests/view/tutorial-band-chill.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task-frozen.md:53-57` To do, item 8, the moments · `.runs/task-cycles/samouczek/task-frozen.md:118-118` Acceptance criteria, the discovery brought back · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:401-472` Compose a game state · `.claude/skills/loop2-play/SKILL.md:487-539` Show a screenshot to the human · Foundation entries, rows 33, 37, 44
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-band-chill.test.mjs` (written first) · `npm test -- tests/view/discovery-band.test.mjs` · `npm test -- tests/view/body-row-cells.test.mjs`
- **Depends on:** Slices 21, 29

### Slice 32 — the later steps at the unsaved changes and at an amber bar

- **Goal:** The program puts the marks of the later step of the change of the copy on the line „Niezapisane zmiany.” with „Zapisz w programie” (`program-head.tsx`) and of the rule that cannot start on the amber bar of each rule of the copy (`rule-row.tsx`); the step stands at the highest amber bar on the screen and stays at it while it is amber, then moves to the highest other amber bar, the moment lasting while any bar is amber; a rule whose action goes on while another wins starts no moment; a rule hidden in a folded group, under the editing or under another tab of the phone gives no step until it comes back (Foundation entries, rows 30, 32, 46; the task's *To do*, item 8). Walk at 1280 × 720 and at 360 px with touch with a program of two amber rules, with a screenshot of each step in both layouts.
- **Change:** `src/browser/view/program-head.tsx` · `src/browser/view/rule-row.tsx` · `tests/view/tutorial-copy-amber.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task-frozen.md:57-60` To do, item 8, the copy and the amber bar · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:401-472` Compose a game state · `.claude/skills/loop2-play/SKILL.md:487-539` Show a screenshot to the human · Foundation entries, rows 30, 32, 46
- **Model:** same — it chooses the one amber bar a step follows and keeps it as bars change
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-copy-amber.test.mjs` (written first) · `npm test -- tests/view/rule-plaques.test.mjs` · `npm test -- tests/view/program-panel.test.mjs`
- **Depends on:** Slices 21, 30

### Slice 33 — the step of the campfire in the editing of a rule

- **Goal:** The editing of a rule (`rule-panel.tsx`) puts the mark of the second place of the step of the campfire on the row of the action, and tells the tracker the pick of crafting, lighting or feeding the campfire; the step stands there at that pick, not at the opening of an editing that holds it already, only after the hints were brought back and once the moment at the band has passed, and standing at either place counts it as shown (the task's *To do*, item 8, third bullet). Walk at 1280 × 720 and at 360 px with touch, with a screenshot in both layouts.
- **Change:** `src/browser/view/rule-panel.tsx` · `tests/view/tutorial-campfire-editing.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task-frozen.md:56-56` To do, item 8, the campfire · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:401-472` Compose a game state · `.claude/skills/loop2-play/SKILL.md:487-539` Show a screenshot to the human · Foundation entries, row 1
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-campfire-editing.test.mjs` (written first) · `npm test -- tests/view/rule-editing.test.mjs`
- **Depends on:** Slices 21, 23

### Slice 34 — the window of the first bracket

- **Goal:** The editing of a rule or a rule group (`rule-editing.tsx`) puts the mark of the window of the first bracket while a bracket stands in its condition, made by the player or already in the program, and the map run goes on (Foundation entries, row 29; the task's *To do*, item 7). The window stands with „Nowe · nawiasy”, „Warunki w ramkach”, the example of frames „wszystkie” and „którykolwiek” with ✓ and ✗ drawn by a new part `src/browser/view/tutorial-bracket.tsx` from the example of the data, each condition written as the game writes the sentence of a condition, with its rules in `src/browser/tutorial.css`, the text and „Rozumiem”. Walk at 1280 × 720 and at 360 px with touch, with a screenshot of the window in both layouts.
- **Change:** `src/browser/view/rule-editing.tsx` · `src/browser/view/tutorial-bracket.tsx` · `src/browser/tutorial.css` · `tests/view/tutorial-bracket.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/view/rule-sentence.ts` · `.runs/task-cycles/samouczek/task-frozen.md:52-52` To do, item 7 · `.runs/task-cycles/samouczek/task-frozen.md:88-88` To do, item 11, the window of the first bracket · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:487-539` Show a screenshot to the human · Foundation entries, row 29
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-bracket.test.mjs` (written first) · `npm test -- tests/view/rule-editing.test.mjs` · `npm test -- tests/view/condition-frames.test.mjs`
- **Depends on:** Slices 21, 29

### Slice 35 — the windows brought back while the menu „Konto” stands open

- **Goal:** The menu bar (`menu-bar.tsx`) tells the page whether its menu „Konto” stands open, and the page (`page-places.ts`) passes it to the tracker, so a window brought back by „Pokaż podpowiedzi od nowa” — the window of the first bracket with an editing holding a bracket open at that instant — waits while the menu stands open with „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” and stands when the player closes the menu, if its moment still lasts (Foundation entries, row 40; the task's *To do*, item 10). Walk at 1280 × 720 and at 360 px with touch.
- **Change:** `src/browser/view/menu-bar.tsx` · `src/browser/view/page-places.ts` · `tests/view/tutorial-menu-wait.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `foundations/decisions.md:4724-4778` D-285 · `.runs/task-cycles/samouczek/task-frozen.md:65-65` To do, item 10 · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · Foundation entries, row 40
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-menu-wait.test.mjs` (written first) · `npm test -- tests/view/menu-bar.test.mjs` · `npm test -- tests/view/menu-hints.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slices 22, 34

### Slice 36 — the animation of the pick in the list of the program

- **Goal:** The list of the program of a map run (`rule-list.tsx`, `rule-row.tsx`) plays the animation of the pick when asked (the task's *To do*, item 9): the rows light one after another from the top, each rule group and program rule the pick reads marked with what the pick found, from the reading of Slice 15 — „grupa spełniona”, „grupa pominięta”, „✗ nie pasuje”, „✗ nie może ruszyć”, „✓ wygrywa” — up to the rule that wins, or every row read with no „✓ wygrywa” where none wins (Foundation entries, rows 2, 20); at the tempo of the plan's *Choices* (copied: „900 ms a row, as the mockup; under the setting of reduced motion every mark at once, with no lighting run”); played again from the top it starts anew. Its rules stand in `src/browser/program-panel.css`. Nothing a player sees changes yet: nothing asks for the animation until Slice 37, which takes over its walk with the requirements of the task's *To do*, item 9.
- **Change:** `src/browser/view/rule-list.tsx` · `src/browser/view/rule-row.tsx` · `src/browser/program-panel.css` · `tests/view/pick-animation.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/program-panel.css:330-360` the bars of the rules · `.runs/task-cycles/samouczek/task-frozen.md:62-63` To do, item 9 · `.runs/task-cycles/samouczek/task-frozen.md:95-95` To do, item 11, the marks · `.runs/task-cycles/samouczek/task-frozen.md:271-271` Questions carried to cycle, the tempo · Foundation entries, rows 2, 20
- **Model:** same — the order and the marks of a timed animation over rows that fold and change
- **Risk:** none
- **Checks:** `npm test -- tests/view/pick-animation.test.mjs` (written first) · `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/rule-plaques.test.mjs`
- **Depends on:** Slices 15, 32

### Slice 37 — the button „▶ Jak {imię} wybiera” and the pause of the animation

- **Goal:** The header of the program of the screen of a map run (`program-head.tsx`) holds „▶ Jak {imię} wybiera”, whose click plays the animation of Slice 36; while it plays the map run stands in the pause of „Pauza”, which lasts after it until „Wznów”, and the scene greys (Foundation entries, rows 2, 12); a click on the button while it plays starts it anew from the top, „Wznów” ends it, takes off the marks and resumes the map run, and „Restart” and „Zakończ” end it with the map run (Foundation entries, row 42). On a map run that has ended the button stands once the end-of-run window is closed and plays the marks of the stopped last minute with no pause and no step (Foundation entries, row 47). The state of playing stands in the state of the screen of a map run (`run-screen-state.ts`). This walk covers what Slice 36 left: the task's *To do*, item 9. Walk at 1280 × 720 and at 360 px with touch, with a screenshot of the animation in both layouts.
- **Change:** `src/browser/view/program-head.tsx` · `src/browser/view/run-screen-state.ts` · `tests/view/pick-animation-button.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task-frozen.md:62-64` To do, item 9 · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:401-472` Compose a game state · `.claude/skills/loop2-play/SKILL.md:487-539` Show a screenshot to the human · Foundation entries, rows 2, 12, 42, 47
- **Model:** same — a pause that other buttons of the map run end, held in the state of the screen
- **Risk:** none
- **Checks:** `npm test -- tests/view/pick-animation-button.test.mjs` (written first) · `npm test -- tests/view/run-screen-state.test.mjs` · `npm test -- tests/view/program-head.test.mjs` · `npm test -- tests/invariants/test_player_map_run_pace.py` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 36 · Foundation entries, rows 2, 42, 47

### Slice 38 — the first play of the animation as a hint

- **Goal:** The first time the copy holds two program rules, while the list of the program is on the screen, the animation plays by itself as a hint of the tutorial with the step „Jak {imię} wybiera regułę” at the program from the start of the play, with „Pokaż jeszcze raz”, which starts it anew, and „Rozumiem”, which stops it and closes the step, the map run standing in the pause until „Wznów”; while the list is hidden, it waits, and plays when the list comes back while the copy still holds two rules (Foundation entries, row 30; the task's *To do*, item 9, first and second bullets). The layer (`tutorial-layer.tsx`) carries out „Pokaż jeszcze raz” and „Rozumiem” through the screen of a map run's state of playing (`run-screen-state.ts`). Walk at 1280 × 720 and at 360 px with touch, with a screenshot of the step in both layouts.
- **Change:** `src/browser/view/tutorial-layer.tsx` · `src/browser/view/run-screen-state.ts` · `tests/view/pick-animation-hint.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task-frozen.md:62-63` To do, item 9 · `.runs/task-cycles/samouczek/task-frozen.md:94-94` To do, item 11, the step of the animation · `.claude/skills/loop2-play/SKILL.md:1-101` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:102-279` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:401-472` Compose a game state · `.claude/skills/loop2-play/SKILL.md:487-539` Show a screenshot to the human · Foundation entries, rows 2, 30
- **Model:** same — it joins the animation, the tracker and the hidden list of the program
- **Risk:** none
- **Checks:** `npm test -- tests/view/pick-animation-hint.test.mjs` (written first) · `npm test -- tests/view/pick-animation-button.test.mjs` · `npm test -- tests/view/run-screen-state.test.mjs`
- **Depends on:** Slices 27, 37

### Slice 39 — the guidelines say the truth of the tutorial

- **Goal:** Through the project skill `the-way-maintain-styleguide`, `guidelines/styleguide-browser-view.md` says the truth of the tutorial in the shape task 8 gave it (the task's *To do*, item 13): the section „Hints of the tutorial” speaks of the step and the window and points at their code as the exemplar — `react-tutorial-step.tsx`, `react-tutorial-window.tsx` and the tracker `tutorial-tracker.ts` — in place of `react-hint.tsx` and `hint-moments.ts`, and holds Settlements to record, row 14; the general rules „States of shared controls”, „The kitchen-sink page” and „Contrast of every pair” speak of the step and the window (among the blocks over the screen framed in `accent`; the dimming under them with no threshold, Foundation entries, row 6) and no more of the hint frame with „✕”; the lists of the screens Mapy, Programy and of a map run no longer name `react-hint.tsx`; the description of the request names each of the six rules 25–30 that task 8 took off, part by part, as item 13 gives. Through `the-way-maintain-coding-guidelines`, the list of shared controls in the example „Kontrolki i ich aktualizacja” of `guidelines/coding-browser-module.md` names the step and the window in place of `ReactHints` (item 14), and its table of files loses the deleted files of the old tutorial. The four guideline files of browser-view stay together at 127 000 tokens or fewer counted as `slice_size.py` counts (Q9; first a shorter wording of other rules, else a blocked request). After this slice no file git tracks names `react-hint`, `ReactHints`, `WhoHint`, `HintStack`, `hint-place` or `focusClearOfHints`.
- **Change:** `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md`
- **Read:** `.runs/task-cycles/samouczek/task-frozen.md:101-111` To do, items 13 and 14 · `.runs/task-cycles/samouczek/task-frozen.md:119-119` Acceptance criteria, the limit of guideline text · Foundation entries, rows 4, 5, 6, 7, 38
- **Model:** same — it rewrites shared rules under a hard limit of length without losing their sense
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B -c "import math,pathlib;print(math.ceil(sum(len(pathlib.Path('guidelines/'+f).read_text(encoding='utf-8')) for f in ['styleguide-browser-view.md','testing.md','coding.md','coding-browser-module.md'])/2.5))"` (prints 127000 or less) · `git ls-files -z -- ':!.the-way' | xargs -0 rg -U "react-hint|ReactHints|WhoHint|HintStack|hint-place|focusClearOfHints"` (prints no match)
- **Depends on:** Slices 20, 23, 38

## Coverage

| What the task requires | Slices or entries |
|---|---|
| Need: the tutorial leads a new player through Siedziba, Postać, Mapy and the first map run before the character starts to die | Slices 24, 25, 27, 28, 29, 30 |
| To do, item 1 — the step and the window as shared controls, their look, reach, keys, focus, placement, picture and kitchen-sink page; today's frame gone | Slices 1–11 (removal), 16, 17, 18, 19, 20, 23; walks Slices 24, 26 |
| To do, item 2 — the steps of Siedziba | Slices 22, 25 |
| To do, item 3 — the steps of Postać and the tab „Wyposażenie” | Slices 22, 24 |
| To do, item 4 — the steps of Mapy, „Dalej” and the page of a map | Slices 22, 27, 28 |
| To do, item 5 — the first map run paused, its window and seven or six steps, the first rule | Slices 15, 22, 29, 30 |
| To do, item 6 — the window of the first skills | Slices 16, 21, 22, 26 |
| To do, item 7 — the window of the first bracket | Slices 21, 34 |
| To do, item 8 — the later moments, the old hints' fate, one at a time, hidden elements | Slices 21, 31, 32, 33 |
| To do, item 9 — the animation of the pick, its button, its pause, its first play as a hint, the ended map run | Slices 15, 36, 37, 38 |
| To do, item 10 — counting as shown, bringing back, the save of version 23 | Slices 12, 13, 14, 21, 22, 31, 35 |
| To do, item 11 — the texts in the data, roles of words, „{imię}” in the nominative | Slice 12; Foundation entries, row 36 |
| To do, item 12 — the entries of task 6, the kept sentences, the sentences moved, the quotations of tests re-pointed | Foundation entries, rows 1–24 and the note under the table |
| To do, item 13 — the styleguide and the six rules taken off by task 8 | Slice 39 |
| To do, item 14 — the list of shared controls of `coding-browser-module.md` | Slice 39 |
| Acceptance: screenshots beside the mockups differ only where the task names a change | Slices 24–38 (screenshots in both layouts) |
| Acceptance: no state shows the old hint frame with „✕” | Slices 1, 11, 39 |
| Acceptance: at 1280 × 720 and at 360 px no step covers its element, the header (later steps), „Wejdź jako {imię} →” or the phone bar; no frame on the menu bar or the row of warnings; no scrolling to the side; screenshots of each step | Slices 17, 18, 23, 28, 31; walks Slices 24–38 |
| Acceptance: after „Pokaż podpowiedzi od nowa” with the band standing the step of the discovery stands at once | Slices 21, 31 |
| Acceptance: no slice reads more than 127 000 tokens of guidelines | every slice's *Read*; checks of Slices 13 and 39; `plan-size.md` |
| Settlements to record, row 1 | Foundation entries, row 25; Slices 22, 24, 25, 27 |
| Settlements to record, row 2 | Foundation entries, row 26; Slice 27 |
| Settlements to record, row 3 | Foundation entries, row 27; Slices 21, 26 |
| Settlements to record, row 4 | Foundation entries, row 28; Slices 22, 26 |
| Settlements to record, row 5 | Foundation entries, row 29; Slices 21, 34 |
| Settlements to record, row 6 | Foundation entries, row 30; Slices 21, 32, 38 |
| Settlements to record, row 7 | Foundation entries, row 31; Slice 21 |
| Settlements to record, row 8 | Foundation entries, row 32; Slices 21, 32 |
| Settlements to record, row 9 | Foundation entries, row 33; Slices 21, 31 |
| Settlements to record, row 10 | Foundation entries, row 34; Slices 16, 26 |
| Settlements to record, row 11 | Foundation entries, row 35; Slice 12 |
| Settlements to record, row 12 | Foundation entries, row 36; Slice 12 |
| Settlements to record, row 13 | Foundation entries, row 37; Slices 21, 31 |
| Settlements to record, row 14 | Foundation entries, row 38; Slice 39 |
| Settlements to record, row 16 | Foundation entries, row 39; Slice 24 |
| Settlements to record, row 17 | Foundation entries, row 40; Slices 22, 26, 35 |
| Settlements to record, row 18 | Foundation entries, row 41; Slices 22, 28 |
| Settlements to record, row 19 | Foundation entries, row 42; Slice 37 |
| Settlements to record, row 20 | Foundation entries, row 43; Slices 18, 23 |
| Settlements to record, row 21 | Foundation entries, row 44; Slices 18, 31 |
| Settlements to record, row 22 | Foundation entries, row 45; Slice 18 |
| Settlements to record, row 23 | Foundation entries, row 46; Slices 21, 32 |
| Settlements to record, row 24 | Foundation entries, row 47; Slice 37 |
| Questions carried to cycle | *Choices* below |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The old tutorial goes first, in narrow slices (1–11), before the data and the state change; the new one is built after. Slice 1 alone changes what a player sees: the entries stop giving the screens a tracker | A transitional state holding old and new identifiers together, the screens moved one by one from the old hints to the new | The product shows no tutorial between Slices 1 and 24 inside the branch; eleven slices more to dispatch |
| Each path of steps — Siedziba, Postać, Mapy, the first map run — is one hint counted as shown once; each window, each later moment and the first play of the animation is a hint of its own; identifiers `headquartersSteps`, `characterSteps`, `mapsSteps`, `firstRunWindow`, `firstRunSteps`, `skillsWindow`, `bracketWindow`, `discovery`, `chill`, `campfire`, `copyChange`, `ruleCannotStart`, `pickAnimation` | One identifier for each step | Another set of identifiers later raises the version of the save again |
| A text is a list of parts, each with an optional role `running`, `positive`, `warning` or `strong`; the roles stand where item 11 puts them, and `strong` on a word the mockup sets in bold where the table keeps that word, on no other word | Markup in the strings, read by the view; strong words the cycle picks where the table changed the mockup's sentence | A change of the data's shape; cheap |
| The step and the window are drawn by a layer of the tutorial, a root of React of its own over the page; a screen puts on the element of a step the attribute `data-tutorial` with the element's name from the data, on a zone a step must keep clear the attribute `data-tutorial-clear`, and on an element that stands while the screen of a window stands the attribute `data-tutorial-window` with the window's identifier; a hint whose element or window mark is not on the screen does not stand | Each screen drawing its own steps and windows in its own root, as the old stacks were | The layer is rewritten and the screens draw again; moderate |
| Names: `controls/react-tutorial-step.tsx` (`ReactTutorialStep`), `controls/react-tutorial-window.tsx` (`ReactTutorialWindow`), `controls/tutorial-reach.ts`, `tutorial-tracker.ts`, `tutorial-moments.ts`, `tutorial-layer.tsx`, `tutorial-picture.tsx`, `tutorial-loop.tsx`, `tutorial-bracket.tsx`, the stylesheet `src/browser/tutorial.css`, the simulation's `tutorial.ts` and `pick-reading.ts`; the data stay in `src/browser/sim/data/hints.ts` | Keeping the names `react-hint.tsx` and `hint-tracker.ts` for new code | Renames; cheap |
| `--tutorial-picture-layer`, the amber layer of 12 % that the mockup draws at `postac.html` line 153; `--tutorial-step-dim`, the dimming the mockup draws under a step at `samouczek.html` line 167; `--tutorial-window-dim`, the dimming under a window at `samouczek.html` line 175; the shadows of the frame of a step and of a window at `samouczek.html` lines 169 and 178 where no token of the file holds the same value; Source: Mariusz's choice from the review of the mockups of 2026-12-11, the file and the line | One dimming for both; the game's `accent` mixed at 12 % instead of the mockup's colour | A value changed in the token file; cheap |
| The fire of the picture of a window burns as in the band of Siedziba and stands on one frame under the setting of reduced motion (Questions carried to cycle) | The picture on one frame always | One rule of the stylesheet; cheap |
| The element scrolled to the middle of the window, smoothly only without the setting of reduced motion; the frame under its element, above where there is no room under, stuck to the bottom of the window on the phone where there is no room under (Questions carried to cycle) | The frame beside the element, at its left or right | The placement rewritten; cheap |
| A step of a first visit or of the first map run and a window are `role="dialog"` with `aria-modal="true"`, named by their title, and take the focus on their own container when they stand; a step of a later moment is a region named „Podpowiedź” that takes no focus; when a step or a window closes, the focus goes to the element it lit where that takes focus, else to the screen's container with no visible ring, never to the page (Questions carried to cycle) | The focus on the main button „Dalej”, where an Enter pressed by habit goes on unread; the later step as a dialog, which would take the focus in the middle of play | Attributes and one call of focus; cheap |
| 900 ms a row, as the mockup; under the setting of reduced motion every mark at once, with no lighting run (Questions carried to cycle) | A faster tempo; the run kept under reduced motion | A number; cheap |
| The pause of the first map run comes from a function of the new module `src/browser/sim/tutorial.ts` that the view calls at the player's „Wejdź”, tied to the window of the first map run not counted as shown; `game.ts`, at 800 lines (D-425), is not changed, and `restart` keeps starting a running map run; the balance instrument and other callers of `send` start no pause | A change of `startRun` in `game.ts`, which `restart` shares and which needs a move of part of `game.ts` first | A second entry of the player's start to keep in step with `send` |
| The steps of the first map run left in the middle by a reload stand again from step 1 on that map run while it has not ended, which D-212 brings back paused | Waiting for the next map run the player starts | A rule of the tracker; cheap |
| The reading of the pick for the animation in a new module `src/browser/sim/pick-reading.ts`, from the function that picks the rule | Marks worked out in the view from `ruleSigns` | A function moved; cheap |
| Test files of their own for the new parts, except the test of shared controls the coding guidelines name | New cases in the large tests of the screens | Cases moved; cheap |
| Order: removal, the simulation, the tokens, the shared controls and the kitchen-sink page, the tracker and the layer, the screens, the later moments, the animation, the guidelines last | The guidelines first | The guidelines describe for a while code still to come; none for the product |
