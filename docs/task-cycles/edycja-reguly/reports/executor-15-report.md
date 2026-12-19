# Executor report, slice 15 (tests first: the frame of the editing)

**Status:** done with concerns (concerns below: none blocks the slice)

**Commit:** `af17d4bf` — adds `tests/view/rule-editing.test.mjs` (+715), deletes `tests/view/rule-window.test.mjs` (-671).

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| New file alone | `npm test -- tests/view/rule-editing.test.mjs` | 1 | 19 cases: 3 pass, 16 fail; each failure is an assertion on a part of the new frame that stands nowhere yet (see below) |
| Prettier | `npx prettier --check tests/view/rule-editing.test.mjs` | 0 | clean |
| Citations | `python -B .the-way/elements/common/foundation_check.py` | 1 | no line of `tests/view/rule-editing.test.mjs` is listed (a first run listed one `D-311` quotation, fixed to the entry's present wording; the rerun lists none); the exit 1 comes from files of later slices |

The 16 failures, and why each is the expected one (the first assertion that fails): frame case: the editing is still `position: absolute` over the list; the top case, the sentence cases, the sections case, the bottom case and the group-shape case: „← Program”, the sentence, „Kiedy” or „Usuń regułę”/„Gotowe” does not stand; name case: Enter leaves the focus on the field, not on the condition; closing cases („Gotowe”, „← Program”, rule and group): the button does not stand; „Usuń regułę”: the button does not stand; Escape with the menu open: Escape closes the editing as well; focus case: the focus at opening is on the first row, not on „← Program”; question case: the breadcrumb of the rule opened afterwards does not stand. The 3 that pass (Escape in the number field, Escape on a group, „Usuń z regułami”) hold behaviour the old window already has and the new editing keeps.

No test failed on the base and was left alone; the 5 cases that slice 12 left failing in `rule-window.test.mjs` are gone with the file (see below). Not run: the full suite (the cycle's).

## What the new file holds (19 cases)

Frame on `panel` in `accent`, no shadow, not `position: absolute`; bar with „← Program” and the breadcrumb as text, pinned (`position: sticky; top: 0`), first in the editing, bottom not pinned, no „✕”/arrows/„Zamknij okno”; the sentence on `highlight` for a single condition and for several (`A i (B lub C)` form); sections „Kiedy”/„Co robi” (small heading in `accent`, uppercase, `--now-word-letter-spacing`, order); bottom of the copy (note, „Usuń regułę” destructive, „Gotowe” main) and of a saved program (no note); the group editing in the same shape (breadcrumb, name field, condition, sentence in `text-secondary`, bottom with „Usuń z regułami”, no „✕”, no action section); the name (not at each key, Enter, leaving, spaces/empty leave out the name part, Enter to the condition); closing by „Gotowe”, „← Program”, Escape for a rule (confirming a typed number, focus to the row) and for a group (focus to the header); Escape with the „⋯” menu open; deletion of a rule and of a group at once with the focus; focus at opening on „← Program” and after „Gotowe z …”; the question closing the editing.

## Moves from `rule-window.test.mjs`

- Moved and rewritten for the editing: the heading case (now breadcrumb and name cases), the dialog/frame case (frame case), „Usuń” of the window (now „Usuń regułę”), „Usuń z regułami”, Escape in the number field (now three ways of closing), the question case.
- Deleted, since they read what no longer exists (the cases the task names): the window lying over rows (inert rows, list growth, ResizeObserver, new drawing) — 3 cases; the window's arrows „↑”/„↓” of a rule and of a group — 2 cases; the squares and small bar buttons of the bar of the phone layout — 1 case.
- Deleted, not in the task's list, my reading: „the value buttons of the fields of the window are the small shared button” (it reads `.rule-panel-value button` with names „Cel warunku: …”, „Czynność: …” of the old fields, which the rows of slices 12 and 14 replaced) and „the name of a section of the pick of actions is drawn as the heading of a group” (it opened the old pick by pressing „Eksploruj” and read `.rule-panel-section-name`; the named groups of the pick as pills are held by slice 12's `tests/view/rule-pick-view.test.mjs`). Cost if wrong: a look rule of the pill names loses a test; one line to restore.

## Own-work check

The requirement most likely unmet: the sticky bar and the frame (point 2) could pass without the page showing them, since jsdom lays nothing out. Check: the cases read the game's own stylesheet through `declared` (`tests/view/stylesheet-rules.mjs`) for the element found by its text and its ancestors, so a stylesheet that leaves the editing `position: absolute` or the bar unpinned fails; shown by the frame case failing now on `position: absolute`. What stays for the browser check: that the bar really stays at the top while scrolling and does not hide under the menu bar of the phone (the task leaves it to the cycle's browser check).

## Choices (each with the way rejected)

- Root of the editing is `.rule-panel`; its parts are found by text and order, and the condition rows by `.condition-body > .button`, the action row by `button[aria-label^="Czynność"]` and „⋯” by `button[aria-label^="Działania warunku"]` (the names slices 12 and 14 and the choices of point 22 give). Rejected: new class names for slice 16 to carry — they would bind the code beyond the task. Cost if slice 16 renames `.rule-panel`: one constant (`editingOf`).
- The condition and the action in the sentence are compared lower-cased: the task gives „Gdy {warunek}, postać robi: {czynność}.” but not whether the filled-in parts begin with a capital. Expected strings are written out (`gdy zapas poniżej 8 szt. · patyk, postać robi: eksploruj.`; the several-parts one from the data labels `Mam co najmniej 5 szt. · Patyk i (… lub Temperatura poniżej 36 °C)`).
- No case asserts that the list rows are absent while the editing stands: slice 15's Goal does not list it (point 1 of the task, „in place of the list”); it needs a place of its own in the slice that draws it.

## Concerns for the orchestrator

1. **Enter in the name field and „jak dziś”.** The task (To do 2, group) says Enter moves the focus to the condition „jak dziś”. On the present code Enter leaves the focus on the name field (`<input>`) — `GroupNameField` only commits. The case holds the task's sentence, so slice 16 must make it true; the „as today” in the task is not so at this base.
2. **No `decision:` line quotes the glossary entry of row 22** (`foundations/glossary.md` „editing of a rule”): `foundation_check` reads decisions and invariants, a glossary entry is no binding sentence of either. Lines quote D-288 (the editing sentence and the form of a condition of several), D-296, D-302, D-303, D-306 (two sentences), D-311, D-501, D-507, D-274.
3. D-302 and D-501 are quoted though the plan's list names rows 1, 11, 14, 17, 22 and D-274: the note at the bottom (D-302) and the Escape of the „⋯” menu (D-501, from the task's own To do 3) are the sentences those cases hold.

## Other places that state what changed

Searched: `rule-window\.test` over the files git lists (outside `.the-way`). Found one: `tests/view/hint-frame.test.mjs:3` — a comment „as tests/view/rule-window.test.mjs does”, which now names a deleted file. It is outside my *Change*; named, not changed (it wants „as tests/view/rule-editing.test.mjs does” only if the boxes helper is moved there; else the comment is to be reworded by whoever owns that file). `src/browser/view/rule-window.tsx` and the styleguide lines naming it are the code file, not the test, and are slice 16's.

Code taken over: the helpers `twoGroups`, `gameWith`, `questionReading`, `wiredPanel`, `key` come from the deleted file and live now only in the new one (a move, no copy left). `wiredPanel` and `twoGroups`-like fixtures repeat in other view test files by the repository's practice (each file builds its own panel); I merged nothing across files.

## Reaches beyond the dispatch

- `foundations/decisions.md` reads: D-501 (quoted sentence), D-311 and D-302 (to quote their present wording), D-516 (read, not quoted). Reason: the handoff's range for D-302 pointed at another entry (`foundations/decisions.md:11263-11278` is D-310 now); I found D-302 by its heading.
- `src/browser/view/rule-panel.tsx`, `condition-field.tsx`, `rule-list.tsx` (class names and the „Działania warunku” label), `src/browser/program-panel.css:640-700`, `tests/view/rule-pick-view.test.mjs` and `tests/view/stylesheet-rules.mjs`, `game-stylesheets.mjs`: read to find the present selectors and the stylesheet helper.

## Working copies

`.runs/executor-15/` under the worktree (a probe of the sentence strings and of how jsdom keeps a shorthand with `var()`, and the run outputs): removed. Nothing else made.

## Unread material

- `guidelines/coding.md` (432 lines): not read; the slice changes only a test file, and `guidelines/testing.md` was read whole. Reading it would not have changed the file, but I did not read it.
- `guidelines/styleguide-browser-view.md` (1745 lines): not read; no product code or style is changed.
- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: not read; the slice has no walk and changes no screen.
- Foundation entries read by their headings and the paragraphs a case quotes: D-288 (whole, except the end of *Rejected*), D-296, D-303, D-507 (whole body), D-306 (the first two paragraphs), D-501 (first two paragraphs), D-516, D-274 (first paragraph), D-302 (body), D-311 (first paragraphs); the glossary entry row 22. D-517 was not read (hints while the editing stands, not this slice's).
- Task: lines 25-50 of `task-frozen.md` read (To do 1 to 4 up to the list of the condition), 123 and 312-313; the rest of To do 4 and later points not read.

## Searches not found or unclear

- The handoff's range `foundations/decisions.md:11263-11278` „D-302” holds D-310 now; D-302 stands at line 11105.
- Slice 12/14 leave no stated name for the editing's bar, breadcrumb, sections or sentence; the Goal fixes the words only, so the cases find them by text (see Choices).
- „jak dziś” of the Enter in the name field (concern 1).
