# Executor report — slice 16 (the program panel shows the copy of a journey)

**Status:** done with concerns

## Commits and files

Base 680ec3bee03b7b1b0b930ac598b0f48df1a29296.

- `5c6184167aae831ebdfa1dccaa028aa212e91cda` feat: show the copy of a journey in the program panel
- `a26c56b7ba795ff054d594c89814f18e634fcc53` test: catch a journey start that leaves a saved program shown

| File | Added | Removed |
|---|---|---|
| `src/browser/view/end-question.tsx` | 14 | 9 |
| `src/browser/view/function-list.tsx` | 6 | 2 |
| `src/browser/view/function-save-lines.tsx` | 24 | 9 |
| `src/browser/view/program-head.tsx` | 32 | 21 |
| `src/browser/view/program-panel.tsx` | 51 | 29 |
| `src/browser/view/rule-panel.tsx` (outside *Change*) | 3 | 1 |
| `tests/view/journey-program.test.mjs` (new) | 284 | 0 |

`src/browser/view/rule-editing.tsx` is in *Change* and is not touched (see Choices).

## Checks

All in the slice worktree, each as `npm test -- <file>`.

| Command | Exit | Result |
|---|---|---|
| `tests/view/journey-program.test.mjs`, before the source change | non-zero | 7 fail, 1 pass |
| the same, after the change | 0 | 8/8 |
| the same, with `journeyStarted` taken out of `nextShown` for a moment | non-zero | the start case fails: expected "copy", got "2"; restored, 8/8 |
| `tests/view/program-panel.test.mjs` | 0 | 62/62 |
| `tests/view/program-copy.test.mjs` | 0 | 11/11 |
| `tests/view/end-question.test.mjs` | 0 | 17/17 |
| `tests/view/function-save-lines.test.mjs` | 0 | 11/11 |
| `tests/view/function-list.test.mjs` | 0 | 9/9 |
| `tests/view/rule-editing.test.mjs` | 0 | 23/23 |
| `tests/quality/test_function_and_file_size.py` (through `heavy.py`) | 0 | 2/2 |
| `npx eslint` on the changed files | 0 | |
| `npx prettier --check src/browser/view tests/view/journey-program.test.mjs` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | — | printed "0 errors" |

Notes on the runs before the change:

- The one case that passed before the change was too weak (one program only, so `asPlayed` showed the copy anyway). It was strengthened in the second commit and seen failing, as the third row shows.
- The first case (counts, unsaved, what the copy lacks) also failed for a fault of its own setup (`Wykonano` count and mark), found and fixed after the source change. Its journey words were not seen failing in the corrected form; the same sentence was seen failing in the `EndQuestion` case.

No invariant test was added or changed. No existing test was changed.

Not run: `npm test` whole, `tests/quality` beyond the size test, other view files (handoff limits). In particular, not run: `tests/view/page-programs.test.mjs`, `camp-programs.test.mjs`, `rule-editing-place.test.mjs`, `rule-editor.test.mjs`, `rule-panel-descriptions.test.mjs`, which also read code changed here. CI has to show them.

## Own-work check

Requirement judged most at risk: "a start of a journey begins a new copy as a send does", with "Nothing changes on a map". The memory of folding held one key „copy” for any copy, so a start of a journey would unfold the map run's copy, and the two copies would share folds. Check: the case "a start of a journey begins its own copy, and a restart carries it on" (the map run's key `copy` keeps `[1]`, the journey copy starts unfolded, a restart keeps its folds). It failed before the change and passes now.

## Walk and screen check

The change alters what a user sees. The walk is left to Slice 25, as the slice's *Goal* says: all of the slice's part of To do 7 and To do 8 (the words of the panel, the sentences on Programy, the function panel, the editing of a rule, own unsaved changes and question of each screen). No screen of a journey mounts the panel yet. No screenshot and no browser check (handoff: no browser); the look of two `.program-run-note` paragraphs one under the other is unchecked — read in CSS only (`program-panel.css`: bottom margin, no fixed placement).

## Choices

- **Journey copy has its own folding key `journeyCopy`** (`foldingKey` in `program-panel.tsx`). Rejected: the shared key „copy” — starting a journey would drop the map run's folds. Cost if wrong: one function to remove.
- **`rule-panel.tsx`, outside *Change*:** `copy={copy && mapRun(state) !== null}` on `RuleEditingBottom`, whose prop means "a map run's copy, whose change sets the streak to zero". Small mismatch with the plan: `rule-editing.tsx` has no state to tell a journey by, so the change can only be made where the prop is given. No other slice's *Change* in the plan names `rule-panel.tsx`.
- **`copyLacksSentence(run, name, unsaved)`** takes the run; the words „w tej podróży” / „w tym przejściu” are `inThisOuting` in `function-save-lines.tsx`, which `end-question.tsx` already imports (the other direction would make a cycle).
- **Programy:** `OutingNotes` replaces `runNoteText`, map sentence first, journey sentence second, none above a camp program or function, as the map sentence had none (D-166). It reads `mapRun(state)` and `state.journey`, since Programy is given the whole game state.
- **"The panel of a function says that the journey uses it where the deletion is refused"** is read as the „Usuń” sentence „Nie usuniesz: używa jej zakończona podróż. Zrób „Zakończ”.” A journey going on that uses a function is counted among the programs, as Slice 2 gives. The wording of the sentence is mine, after the map run's.
- A start of either outing is `mapRunStarted` or `journeyStarted`, an end `mapRunEnded` or `journeyEnded`, so a restart of a journey carries its folds and shown copy on.

## Concerns

- For Slice 22: the panel of the screen of a journey must be given `journeyShown(state)` with the events of each result, and its edits must go through `inJourney`. A start made while that panel is not mounted never reaches it, so the `journeyCopy` folds of an earlier journey would then stay. I did not check how the run entry treats the same for a send from the page of a map.

## Other places that state what changed

Searched with `git ls-files | xargs rg -U`: "sentence about/of a (waiting) map run", „nie dotykają”, „w tym przejściu”, „zakończone przejście”, „zeruje passę”, `copy's is`, `copyLacksSentence|runNoteText`.

Changed: the doc comments in the files above, among them the note of `ProgramPanelMode` and of `Folding` in `program-panel.tsx`.

Named only, outside *Change*:

- `foundations/decisions.md:10502` (D-166): names only the sentence of the map run on Programy, not „Zmiany tutaj nie dotykają podróży.”. I found that sentence in no foundation file.
- `foundations/decisions.md:10834` (D-1144): the ended map run alone; no word of an ended journey or of its sentence „… zakończona podróż …”, and „the copy of a map run going on” does not name a journey.
- `foundations/decisions.md:12771` (D-302): says which panel reads „Zmiana zeruje passę…” (that of a map run); true as it stands, says nothing of a journey.
- `src/browser/program-panel.css:79`: comment "The sentence of a waiting map run above it is the one `.program-run-note` draws" — a journey's sentence uses the class too.
- `guidelines/styleguide-browser-view.md:1032`: the role of the streak sentences; unchanged by this slice.

The words on a map are unchanged, so the tests that quote them stand.

No code was taken over from elsewhere; no repeat added.

## Reaches beyond the dispatch

- `src/browser/sim/outing.ts`, `journey.ts` (start, restart, end events), `function-acts.ts` (`deleteRefusal`), `programs.ts` (the two measures of the copy), `run-end.ts`: to use what Slices 2 and 3 built.
- `src/browser/view/rule-panel.tsx`, `rule-panel-edits.ts`, `rule-reasons.ts`, `chronicle-entries.ts`: to find what reads the run in the panel.
- Test helpers `tests/sim/journey-fixture.mjs`, `function-fixture.mjs`, `tests/view/program-panel.test.mjs` (parts): to write the new test.
- `task.md` searched for „funkcj|Programy|Usuń|passę”; `plan.md` searched for the files and slices that touch the panel (the sections of Slices 2, 3, 22 in part): to read the sentence about the function panel and to see that no slice owns `rule-panel.tsx`.

## Working copies

`.runs/slice-16/.runs/executor-16/` (edit scripts, probes, check logs): removed.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–1120; lines 1121–1431 (the rest of the section on the style of the drawings and what follows) not read.
- All other named files and passages: read. `tests/view/journey-program.test.mjs` is new.

## Searches not found or unclear

- No foundation entry holds „Zmiany tutaj nie dotykają podróży.” or the sentence of an ended journey at „Usuń” (listed above).
- The section of the plan says "a parameter that takes a map run takes a `ShownRun`; its branch for a journey stands only where data of a map were read"; in this slice the one parameter that took a map run (`runNoteText`) was replaced rather than retyped.
