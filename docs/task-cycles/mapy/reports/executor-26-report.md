# Executor report — slice 26 (`make-change`, a slice), task `mapy`

**Status:** done

**Commits:** `34d74bdc` on `task/mapy`, on top of the base `50da7a14`.

**Check:** `tests/view/maps-record.test.mjs` 10 of 10 pass (7 of them failed on the base); `tests/view/judging-cache-record.test.mjs` 70 of 70 pass; Prettier passes; `foundation_check.py` reports nothing about `tests/view/maps-record.test.mjs` (the command still exits 1 with 96 errors in other files, none of them this slice's).

## Files changed

- `tests/view/maps-record.test.mjs`: 193 lines added, 123 removed. The only file changed.

## Checks run

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/maps-record.test.mjs` on the base `50da7a14` | 1 | 3 pass, 7 fail. Failing cases: „a record of 24 of the bear's 70 stands in the row of Las …”, „a record offered lower leaves the number …”, „nothing stands in the row or on the card before the first judging …”, „a record made at other numbers of the bear …”, „a judging on the screen offers the largest damage …”, „a change of the program and the loss of the character …”, „a screen built anew on the same storage …”. Full output kept at `.runs/task-cycles/mapy/reports/executor-26-red-run.txt`. |
| `npm test -- tests/view/maps-record.test.mjs` after the change | 0 | 10 pass, 0 fail (run twice, before and after the Prettier write). |
| `npm test -- tests/view/judging-cache-record.test.mjs` | 0 | 70 pass, 0 fail. |
| `node node_modules/prettier/bin/prettier.cjs --check tests/view/maps-record.test.mjs` | 0 | Passes (after one `--write` of this file). |
| `python -B .the-way/elements/common/foundation_check.py` on the base | 1 | 105 errors; 9 of them in `tests/view/maps-record.test.mjs` (quotations of D-440, D-327). |
| `python -B .the-way/elements/common/foundation_check.py` after the change | 1 | 96 errors; 0 in `tests/view/maps-record.test.mjs`. The 96 are in other test files, outside this slice. |

Not run: the full `npm test` (held back by the handoff), the mutation tool (browser-view is not in the Stryker list here), the browser walk.

Mutation: not run as a real probe. Mentally, removing the record fact in `rowFacts` (`src/browser/view/catalog-lines.ts`) fails the row cases, and removing the record line in `attackerLines` (`src/browser/view/map-lines.ts`) fails the page cases; the cases assert the exact line, so a missing line cannot pass.

## What the change does

The file was written for the old card and the old screen with a „Czyha” part and no tabs. It now follows the entries that moved the record:

- The record of the bear is checked in the row of Las in „Co daje” (in each of its resource groups) and in „Postęp”, as the last fact of the facts line, in the role `text`, with the facts beside it keeping their own role. The page check reads the bear's item in „Co tu jest” of the page.
- The screen is built on `#/mapy` and moved to `#/mapy/{map}` with `placed`, the way the registry moves it. The tab is picked with its button. The row checks read the rows of Las in the list, not the page, since the catalog is not drawn on the page address (`maps-screen.tsx`, `open === null`).
- Every case keeps what it checked of the record (the number, the rise and fall, the first judging, the halt, the reload, the change of program and character, the other maps, the other numbers of the creature) and names its entry in its `decision:` lines: D-325 (row 1), D-327 (row 2), D-440 (row 44), D-441 where the case is about the stored record.
- The quotations are the wording the entries now carry: D-440 („… it stands in the row of the map in the lists of the catalog and on its page from the first judging on that map and never before it …”), D-327 (the sentence of „Co tu jest” that ends with „the number of D-440”), D-325 (unchanged). The D-327 quotation that was in the test's header is gone with the old wording.
- The helper `cardRecord` became `pageRecord`, since the record is on the page now.

No product code changed. The view already puts the record where the entries put it (in the row's facts line in both lists and on the page's „Co tu jest”), so no case showed a misplaced record and no view fix was needed.

## Walkthrough

No walk: the change alters no behaviour a user sees; it changes one test file. The walk of the page is the plan's Slices 14 and 16 (per the slice's *Goal*).

## Working copies

- `.runs/executor-26/` (a copy of the original test file, and the output files of two runs): removed before return. The base run output was moved to `.runs/task-cycles/mapy/reports/executor-26-red-run.txt`.
- Scratch output files I wrote under the session scratchpad (test and foundation-check outputs): removed.
- No worktree was made.

## Reaches beyond the dispatch

- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`: read as the handoff names them. `testing.md` is long; I read it in portions, which together cover all of it, but the long table rows in its Trust boundaries section were read as they came out of the reader, not each line closely.
- The code the entries name: `src/browser/view/maps-entry.ts`, `src/browser/view/maps-screen.tsx` (the render and the entry's `placed`), `src/browser/view/map-catalog.tsx`, `src/browser/view/map-page.tsx`, `src/browser/view/catalog-lines.ts` (`rowFacts`, `mapRow`), `src/browser/view/map-lines.ts` (`recordLine`, `attackerLines`), `src/browser/view/controls/react-tab-bar.tsx`, `src/browser/maps-screen.css` (the record rules).
- `tests/view/page-document.mjs` (`inAct`, `press`, `withPage`), read for the helpers the file uses.
- `tests/view/map-catalog.test.mjs` and `tests/view/catalog-lines.test.mjs`: grepped only, to see how sibling tests quote D-325 and D-440.

## Unread material

- `.runs/task-cycles/mapy/task.md` lines 39–43: read.
- `.runs/task-cycles/mapy/plan.md`: read the slice, the foundation rows 1–44 table, and the *Read* passages of the other slices that the slice's section names; not the rest of the plan.
- `foundations/decisions.md` D-325 (`:11500-11519`) and D-327 (`:11539-11557`): read, but the output was cut at 1500 and 1200 characters per line, so the tails of the long Rationale and Rejected lines of both entries were not read.
- D-440 (`:14028` onward): read the record paragraph and the header; its Verification and Rationale were not read in full.
- D-441 (`:14083-14136`): read in full.
- `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md`: not read. The slice changes no look and no behaviour a user sees, so the method's steps for them do not apply.
- Mockup M (`makiety_interfejsu\mapy.html`), the agreed-look notes and the sample pictures: not read; the slice changes no look.
- `foundations/part_map.md`: not read; the file is a test, in the part `tests/`, and the foundation check classified it without complaint.

## Searches not found or unclear

- The foundation check still reports 96 errors in other test files (for example `tests/view/maps-screen.test.mjs`, `tests/view/team-lines.test.mjs`), with quotations of D-243, D-287, D-329 and others that stand in no binding sentence. These are other slices' quotations; I did not touch them.
- The one command's and CI's checks were not run (held back by the handoff); the foundation check's exit 1 comes from those other files, not from this slice.

## Other places that state what changed

- Search: „Czyha” across the repository, tracked files (`git ls-files`, excluding `.the-way`), and „on its card” / „in its row of the lists” in the tracked files. Found: `foundations/decisions.md:11556`, D-327's *Rejected* line, which names the predecessor card „Czyha” as a rejected alternative — it stays, as the rule for *Rejected* lines says. No other tracked file states the record's place as the card.
- Changed in my *Change*: `tests/view/maps-record.test.mjs` (the cases, the header comment, the helper names and the quotations).
- Named, not changed: the quotations of other test files that the foundation check reports (see Searches above) are outside my *Change*.

## Own-work check

- **Requirement** (the slice's *Goal*): the record of D-440 stands in the rows of Las in „Co daje” and „Postęp” and on the page's „Co tu jest”, only after the first judging on the map, in the role `text`, written as today („z 70”, „24 z 70”); every case keeps what it checks, names its entry, and every `decision:` quote of the file matches the wording of the entries.
- **Check:** the ten cases of `tests/view/maps-record.test.mjs`, run on the base (7 fail) and after the change (10 pass); the foundation check's errors for this file (9 on the base, 0 after).
- **What it showed:** the record stands where D-325, D-327 and D-440 put it; no view fix was needed. The two list checks read rows of Las from both lists, and the page check reads the bear's item in „Co tu jest”; the cases fail on the base because the old card and the old rows are gone, not because of a wrong number.
- **Risk I did not verify:** the cases read the row's facts through `.maps-catalog-facts` (first match), which is the map's facts line; this depends on the order of the markup, which the catalog's own tests also rely on.

## Choices

- Row checks go through the list address (`#/mapy`), not the page, since the catalog is not drawn on the page address. The alternative — keeping the row checks on the page address — cannot work with the current view.
- The entry is moved between the two addresses with `placed`, not built twice, so the cases see the same tab and the same screen the player sees.
- Quotations: D-327's quotation is the whole sentence that starts with „Co tu jest”, since the checker requires a quote that begins a sentence. The alternative (a shorter fragment) fails that check.


## Questions

None.
