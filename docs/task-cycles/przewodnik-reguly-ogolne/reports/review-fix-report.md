PASS 73055b802bac78c73d3dbfc56719488954154598

# Review of the fix of the findings of the review of the whole change

Range: `f33157f7..73055b80` (commits `30ff83f2`, `bf98ac91`, `73055b80`); `git rev-parse HEAD` = `73055b80…`, the head given. `.the-way` at `389d57f1…`, the commit the gitlink records. Diff read whole (`git diff f33157f7..HEAD`, word diff for `foundations/decisions.md` and `guidelines/styleguide-browser-view.md`).

Counts: 0 blocking, 3 Minor (new, in the fix, blocking nothing), 0 out of scope. Each of I1–I4 and M1–M5, M7, M8 is fixed; M6 remains, as the handoff says.

## Findings of the findings file

- **I1 — fixed.**
  - D-509 *Verification* (`foundations/decisions.md:12928`) now has `tests:` for each part. I checked each against its test: the number below its threshold in `danger`, health below 35 included (`tests/view/body-row-cells.test.mjs:174`, the body sets health 34.9 and asserts `var(--danger)`); the zones `chill-zone`/`safe-zone`/`danger` and the marker with `scale-marker` sides and a `text-strong` core (`:382-383`, `:411`, computed styles); the frame in `warming-frame` by a fire and in `chill-zone` on Las (`:469`); fills `positive`/`satiety-fill`/`text-strong` on tracks in `highlight` (`:321`); the four cells as buttons of the kind (`:276`, `tests/view/shared-controls.test.mjs:913`). Each base `violates` example that was removed is now held by one of these tests. The one pair left, on the frame that ignores the colour of the text inside it, is held by no test, so keeping it is right.
  - D-512 (`:12943`): `tests:` names the test at `tests/view/world-area.test.mjs:750`. That test asserts `var(--text-strong)` on every icon frame and mask through the stylesheet's rules, so an icon in `text` fails it. Removing the pair is right.
  - D-133 (`:6173-6184`): the false sentence „no invariant and no test holds” is gone. `tests/view/run-header.test.mjs:625-646` holds the track in `highlight`, the unmet fill in `text`, and the met fill in `positive` through the stylesheet. The contrast is held by `design-token-contrast`, which the field names in `invariants:`.
  - D-365 (`:13922`): `tests:` adds the icon in `text-strong`, and `tests/view/scene.test.mjs:989` regained a line `decision: D-365` quoting the moved sentence. The test asserts `computed(icon, "color") === "var(--text-strong)"` and `textContent === ""`. The violating example the test now holds was dropped. The other two examples stay for the arc and the background of the plaque, which no test holds.
- **I2 — fixed.** All nine lines `decision: D-402` are gone from `tests/view/account-screen.test.mjs`. `grep` finds no D-402 line left in that file's form tests. `tests/view/previous-save.test.mjs:1040` still holds D-402 for the test of the reset.
- **I3 — fixed.** `guidelines/styleguide-browser-view.md:17` `panel` + D-509, `:18` `highlight` + D-331, `:29` `text-secondary` + D-447. I compared every moved sentence I could list (D-320, D-322, D-331, D-365, D-447, D-509, D-510, D-511, D-512, D-513, D-133, D-246) with the rows of the roles each names. Every row names its receiving decision.
- **I4 — fixed.** Each place the finding lists now names the decision that holds the sentence: `:306` *Decision* + D-507 · D-514 · D-509; `:344` (D-514, D-401); `:387-389` (D-507, D-402), (D-173, D-507), (D-507, D-311); `:1190` *Decision* + D-510 · D-511 · D-331, with `:1209` (D-510), `:1212` (D-511) and `:1218` (D-499, D-331, D-149); `:97` (D-513, D-199) and `(D-133)`; `:240` (D-447, D-42); `:248` (D-42, D-513); `:284` and `:286` (D-509, D-42); `:763` (D-45, D-222), with D-222 added to the kitchen-sink *Decision*. I read D-45, D-222, D-507, D-510, D-511, D-513, D-331, D-447 and D-509 at head; each holds what its reference now points at. The *Decision* fields of „Each role in its meaning” (`:57`) and „Contrast of every pair” (`:208`) already list every receiving decision. Two more stale references stand in the same list; see Minor N1.
- **M1 — fixed.** In the D-39 and D-40 *Rejected* lines, the cost after „—” again reads „one sentence of D-40” / „a sentence of this decision”, as at the base. The new number stands as a pointer, „(D-513)” or „(D-133)”, after the bar it names. I agree with the fix's reading.
- **M2 — fixed.** The D-40 *Rationale* now accepts „the white fill of that bar”, which is D-40's own fill of the bar of a cell of the body row, so it is no longer circular. „The blue and the red of the scale of temperature (D-509)” says whose colours they are. The D-509 *Rationale* again carries the acceptance for the light core of the marker.
- **M3 — fixed.** `tests/view/menu-bar.test.mjs:472` quotes only the „Wyślij ponownie” sentence. The four-forms D-514 line of the „Wyślij ponownie” test of `account-screen` is gone. The D-44 quotations at `previous-save.test.mjs:1041`, `program-list.test.mjs:217`, `menu-bar.test.mjs:471` and the `account-screen` „Wyślij ponownie” test (`:1313`) stop after „`text-disabled`”, which is a true prefix that starts the sentence.
- **M4 — fixed.** D-514 *Verification* (`:5806`) is `tests:` alone. Each of the four forms' waiting texts is asserted in `account-screen.test.mjs` (`:670`, `:716`, `:905`, `:1679` and others), „Wysyłanie…” of „Wyślij ponownie” at `:1325`, and the pull in `program-list`.
- **M5 — fixed** for the places it names: `scene.test.mjs:1014` and `world-area.test.mjs:746` cite D-365 and D-512, and `src/browser/knowledge-screen.css` no longer cites the cut rule at its former `:62` and `:86`. Its `:9` cites the section „The screen Wiedza”, which exists. Two source comments with the same statement stay; see Minor N2.
- **M6 — remains**, as the handoff and the fix report say. The fix report names the unsourced reasons, and the request is to put them before the human.
- **M7 — fixed.** `guidelines/styleguide-browser-view.md:1605`: „Reguł, których nie mówi decyzja ani reguła ogólna, ten ekran nie ma.”, as in „The screen Programy”.
- **M8 — fixed.** The shorter D-246 line at `tests/view/headquarters-screen.test.mjs:2211` is gone, and the longer line that starts with the same words stays.

## Minor (new in the fix; blocking nothing)

- **N1 — two references in „Contrast of every pair” still attribute moved sentences to D-39.** `guidelines/styleguide-browser-view.md:229-232` reads „D-320 wymaga dla niego co najmniej 3:1 wobec toru (D-39)”, and `:233-235` reads „D-322 wymaga dla niej co najmniej 3:1 wobec `panel` (D-39, D-42)”. At head, D-39 holds neither the progress bar over the mage's head nor the frame of the plaque of a discovery: both moved to D-320 and D-322. At the base these lines read „reguła sceny wymaga … (D-39)”. The change put the new decision's number into the sentence and kept the old parenthesis. The fix changed the attributions of the same kind in the same list (`:240`, `:248`, `:284`, `:286`) and left these two, so they are a finding in the fix under WAY-420. I grade it Minor because each sentence already names D-320 or D-322: a search by the new identifier finds the line. Only a reader who follows „(D-39)” finds nothing there. Fix: drop D-39 from both parentheses („(D-42)” or none).
- **N2 — two source comments still cite D-40 for the icon colour the fix re-attributed in the tests.** `src/browser/run-screen.css:1297-1298` says the flying icon is in `text-strong` „though no text stands beside it (D-40, D-43)”, and `src/browser/styles.css:1631-1632` says the icon of the drawing is in `text-strong` because „no text stands beside it (D-40, D-43)”. These are the same statements whose test comments M5 had changed to D-365 and D-512 (WAY-420). The finding is about comments only and the task does not require decision references in code comments to follow, so it is Minor. More comments of this kind, outside the fix diff, are listed under „Declined to judge”.
- **N3 — a line `decision:` the fix relies on quotes more than its test holds.** `tests/view/run-header.test.mjs:678` quotes D-133's sentence „The bar of a requirement has its track in `highlight`; … its fill stands in `text`, though it is no text.” in the test „after a completion the bar stands, met …”. That test loads no stylesheet and asserts only the text „Passa 480/480” and the class `positive`. The fix report gives `:678` together with `:626` as holding the track and the fill. Only `:626` does, so the new D-133 `tests:` text is still true. The line predates the fix: it was added by the change and cited by the earlier review. It is Minor because the claim it makes is held by `:626` anyway. Fix: drop the line or quote only D-133's first paragraph there.

## Other things the fix did, outside the findings

- In `:97`, „(D-40, D-133)” became „(D-133)” for the bar of a requirement. D-40 no longer holds that sentence, so this is correct.
- In the D-509 *Verification*, the `tests:` text now names the bars' tracks in `highlight`. The D-509 statement does not name the track, which D-40 keeps. The tests at `:321` assert the track, so the D-509 field names a test of a D-40 sentence too. This is harmless, and I record no finding.
- `src/browser/knowledge-screen.css`: only comments changed. In the tests only comments, lines `decision:` and one assertion message changed (`scene.test.mjs:1014`); no test code or expected value changed. No screen changes.

## Declined to judge

- Further comments in `src/browser/` that cite D-39, D-40 or D-44 for sentences that moved, for example `maps-screen.css:954` (bar of solved maps, now D-331), `run-screen.css:318` (unmet fill, now D-133), `run-screen.css:824`/`:830` and `body-row-cells.tsx:108` (scale and marker, now D-509), `body-row-cells.tsx:145` (frame of the temperature cell, now D-509), `program-panel.css:407`/`:753` (bracket lines, now D-511), `character-screen.css:402` (the dot, now D-447), `kitchen-sink/control-samples.tsx:280`, `kitchen-sink.css:83`, and `run-screen.css:1717`. These lie outside the fix diff. Task item 9 requires new places only for references to sections and rules, and for references between foundation entries. It sets no requirement for decision numbers in code comments. They are left as a note for a later task, not a finding of this fix.
- `guidelines/styleguide-browser-view.md:358` „(D-44, D-222, D-279)” and `:381` „(D-44, D-39)”, which the fix report names. `:358` places the answer „w tym samym miejscu” as the refusals, which D-44 still holds, and D-222 holds the rest. `:381` cites D-44 for the disabled look and D-39 for `danger`, and both still hold that. Neither is a stale pointer.

## Checks run

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, „0 errors” (it checks the two-way match of `tests:` and the lines `decision:`).
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, „0 error, 0 warn, 136 info”.
- `node --check tests/view/{scene,world-area,account-screen,menu-bar,previous-save,program-list,headquarters-screen}.test.mjs`: all exit 0.
- `npm test -- tests/view/<file>.test.mjs`, one at a time, for the seven test files the fix changed: all exit 0. The run took from 15:01:41 to 15:02:56.
- Size of the five guideline files (task acceptance criterion; characters ÷ 2.5, read as `slice_size.py` reads them, `read_text(encoding="utf-8")`; all five are LF in the index and the worktree): styleguide 145 313, testing 104 257, coding 17 370, coding-browser-module 29 147, coding-browser-api-client 3 720; total 299 807 characters = **119 922.8 tokens**, at most 120 000 (margin 77). This matches the fix report.
- Manual: I read each new or changed `tests:` clause against the body of the test it names (listed under I1) and each new or shortened line `decision:` against its test body (listed under I2, M3, M8 and N3).
- Not run: the full gate, held back by the launch message. A walk through the running product was not needed, since only comments and text changed.

## Reach beyond the dispatch

- `foundations/decisions.md`: D-39, D-40 and D-44 at the base `27e72a9e` and at head (statement paragraphs), to list the moved sentences. D-45, D-222, D-507, D-320, D-322, D-331, D-447, D-510, D-511 and D-513 at head (statements; D-45, D-222 and D-507 whole), to check the new references and rows of the table.
- `guidelines/styleguide-browser-view.md` at `27e72a9e`, lines 229-235, to see how „(D-39)” came to stand in N1.
- `.the-way/task-cycle/slice_size.py`, its way of counting, for the size check.
- `task-frozen.md` items 6-9, 11 and the acceptance criteria (line 60), for which five files are counted and whether code comments' decision references are in scope.
- The bodies of the tests in `tests/view/body-row-cells.test.mjs`, `shared-controls.test.mjs`, `run-header.test.mjs`, `scene.test.mjs`, `world-area.test.mjs` and `account-screen.test.mjs` that the new `tests:` names and lines quote.

## Working copies

None made: `.runs/review-fix/` was not created, and the reviewed worktree is clean.

## Unread material

- `reports/review-whole-report.md`: not read; the findings file carried enough evidence for each finding.
- `plan.md`: not read; the fix did not touch what the plan settles.
- `task-frozen.md`: read by items (6-9, 11 and the acceptance criteria), not whole.
- `guidelines/styleguide-browser-view.md`: read by the table and the ranges each finding and each reference names, plus a grep of every D-39/D-40/D-44 reference; not read whole.
- `guidelines/testing.md` and `guidelines/coding.md`: not read; the fix changed no code or test logic.

## Searches not found or unclear

- I did not sweep every one of the 147 references to D-39, D-40 and D-44 in `src/browser/` (`.css`, `.ts`, `.tsx`). I grepped them by keywords of the moved sentences: bracket, state bar, practice, requirement, scale, marker, warming, chill, plaque, badge, icon, destructive, the waiting texts, solved, health cell, dot. A comment that cites a moved sentence in other words may have been missed. This bears only on the out-of-scope note above.
