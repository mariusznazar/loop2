# Report — executor of slice 11, task "edycja-reguly"

**Status:** done with concerns (the concerns are the contract Slice 12 must draw, below, and the open reads of the guidelines).

**Commit:** `7fa3f3d2` on `task/edycja-reguly` — `test: :white_check_mark: read the picks of the editing of a rule …`. Added by path: the four files of the *Change*, nothing else.

## Files changed

| File | Lines |
|---|---|
| `tests/view/rule-pick-view.test.mjs` (new) | +1066 |
| `tests/view/condition-window.test.mjs` | +138 −123 |
| `tests/view/item-verb-panel.test.mjs` | +76 −46 |
| `tests/view/gear-rule-panel.test.mjs` | +25 −19 |

## Checks (command, exit code)

All run from the worktree root on 2026-12-18, after the commit's content was final.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/rule-pick-view.test.mjs` | 1 | 16 tests, 1 passes (D-289 reasons, which the old pick already draws), 15 fail — each at its first read of the new pick (no pick open, a missing pill, a missing second step, a missing `.pick-cell-note`) |
| `npm test -- tests/view/condition-window.test.mjs` | 1 | 4 fail (windows opening with no row open, pick not moving on); 17 pass, among them the controls tests that now open the first row by a click first |
| `npm test -- tests/view/item-verb-panel.test.mjs` | 1 | 5 fail (they open the pick of the action by its row and read the pills and the two steps); 2 pass (the closed row of the action, the row of the list) |
| `npm test -- tests/view/gear-rule-panel.test.mjs` | 1 | all 4 fail (they read the target of „Puste” and of „Załóż” under a click on the row, and the group pills) |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 167 errors in files not mine (191 before my change); `grep` of its output for the four files: no line. No citation of a file of this slice fails. |
| `npx prettier --check` on the four files | 0 | |
| `npx eslint` on the four files (not in *Checks*) | 0 | |

Every failure was read in the log: each fails on an assertion about the new pick (an absent button, an absent grid, a pick standing open at the start), none on a typo of a helper. The passing cases of the three old files read what the new design keeps too (the one-row-at-a-time tap, the switch, „+ warunek”, the controls under an open row, the arrows, the deletions).

No check ran longer than 15 minutes (each run about 6 s). The full `npm test` was not run, as the handoff says.

The data the tests name (the cells of each group, the names of targets, the greyed ones and their reasons, the prices and times) I checked once against today's pick by a probe that opens today's fields on `field:`; its file and output are kept in `reports/executor-11-probe/` (`probe.test.mjs`, `probe.out.txt`; command `node --test probe.test.mjs` from the worktree root after one `npm test -- <a view test>` has built `dist/`). It showed one thing I had not assumed: „Obchód” is itself greyed in a map run with „gałąź niewykupiona” (its targets are not), which no test of mine reads.

## The contract the tests hold Slice 12 to

The slice says „written against no code yet”, so the tests fix the markup they read. Beside the classes that stand today (`.condition-open` right under the open row, `.condition-body > .button` for the rows of a condition, `.pick-cell`, `.pick-cell-name`, `.pick-cell-reason`, `.pick-cell-description`, `.rule-panel-pick[aria-label]`, `.rule-panel-time` beside a cell, `.rule-panel-label`), they require:

1. **The row of the action** is a button whose accessible name begins `Czynność` (today `Czynność: {value}`), `aria-pressed` true while its pick is open; the time of one carrying out stands in it or in its parent (`.rule-panel-time`).
2. **The rows of the conditions** are `aria-pressed` true while their pick is open; a window opens with none pressed and no `.condition-open`.
3. **A group of a pick** is a `button` that is no `.pick-cell`, its text exactly the group's name (Ciało, Plecak, Teren, Inne; Ruch, Zbieranie, Ogień, Żywność i walka, Wytwarzanie, Czary), `aria-pressed` true while shown, all of one pick in one parent, before the cells.
4. **„Gotowe z warunkiem” and „Gotowe z czynnością”** are buttons (text exactly).
5. **Step 1 of the action** is `.rule-panel-pick[aria-label="Czynność"]` holding the cells of the shown group only; **step 2** is `.rule-panel-pick[aria-label="Cel czynności"]` after it, absent while the action takes no target; the text of the panel then holds „1 Czynność” and „2 {question}” (read with all white space dropped), or „Ta czynność nie potrzebuje celu.”
6. **The condition's number and target** stand in `.condition-open`, under the labels „Liczba” and „Cel warunku”, at once with the pick of the condition.
7. **The note under a target** is `.pick-cell-note` inside its cell, after the description; none at a greyed cell.
8. **„+ reguła”** opens the new rule with `.condition-open` under the row „Zawsze”; a click on a rule's row opens with none. The test goes through `createProgramPanel`, so how `RulePanelOpen` says it is Slice 12's. Today's `field` of `RulePanelOpen` is used by no test of mine.
9. A click on a pick cell does not move the focus into the number field or the second step; Enter in the number field commits and moves nothing; leaving it and Escape confirm it (Escape also asks to close).

## Own-work check

*Requirement my work most likely does not meet:* that the tests are consistent with each other and with the decision, not just with my reading of the markup (I wrote them against no code). Check: (a) the probe above for the data every expectation names; (b) each failing test's first failing line read in its log, to see it fails at the new pick and not on a helper; (c) the foundation check for every quotation. What it showed: all three held, after I fixed one quotation that began mid-sentence (`rule-pick-view.test.mjs:385`).

A further requirement I weighed: „a pick of the value held” — D-306 says „a pick of the value already picked included”, which could mean it commits. I kept the old strictness (it commits nothing; `commits.length` unchanged) because the sentence is the same as in the old decision and the old tests already held it. If Slice 12 decides otherwise, three assertions change: `rule-pick-view.test.mjs` (held pick), `condition-window.test.mjs` („values held change nothing”), `item-verb-panel.test.mjs` („the target held”).

*Mutations in the head:* a note text changed or put on a greyed cell; a note on „Uderz”, „Napraw”, „Odnów”, „Ucisk” or „Wytwórz”; a pill that changes the rule; step 2 shown for „Eksploruj”; two picks open; a pick that moves the focus to the number; a held pick that commits; Enter on a greyed cell that picks it; arrows that skip a greyed cell; „Gotowe z …” that closes the window; an editing that opens with a pick; „+ reguła” that opens none — each fails a test above. Not caught: the columns (two in the computer layout, one in the phone layout) and the look of the pills, which are the browser check's (D-88) and Slice 12's walk; the page's own `open` seam.

## Walk

None: the slice has none (handoff), and it changes no screen — it adds and changes tests only. `ui_check.md` and `walkthrough.md` read for nothing.

## Choices (with the way rejected and the cost if wrong)

- **A click helper instead of a shared one.** `showRow`/`mountOpen` in `condition-window.test.mjs` open the first row (or the one named) by a click unless it is already open, so a case that reads the controls of an open row works under today's window (first row open) and the new one (none open). Rejected: asserting today's first-row-open state — contradicts D-306. Cost if wrong: none, they only press.
- **The notes, times, prices and reasons tests were written from D-306, D-293, D-363, D-289 and D-486 and the data**, not from `rule-picks.ts`. I compared `rule-picks.ts` with those four afterwards: **it agrees with them** (the six backpack kinds, the four map kinds, the five kinds with no note, no note without a map run or at a greyed target, notes independent of the switch). No difference to name.
- **Controls of an open row** (↑ ↓ „W nawias” „Usuń warunek”) still read as standing in `.condition-open`; D-288 now puts them under „⋯”, but that is a later slice. Cost if wrong: those cases change then.
- **Changed existing assertions, cause named:** in `condition-window.test.mjs` the old assertions that the pick „moves on to the number”, „goes on to the action”, „is not opened anew on its pick of a condition” after „W nawias” and „still on its number” were dropped or turned: D-306 now holds every field of a condition at once under the open row and moves to none. In `gear-rule-panel.test.mjs` the assertion that the focus stands on the held place at opening was removed (the focus is then on the pick of the condition, if anywhere). In `item-verb-panel.test.mjs` the field-by-`field:` openings became clicks on the action row and its group. Each cause lies in the requirement, not in a test that would not pass.
- **Old `decision:` quotations**: the old D-306 and D-288 quotations of the four files no longer stood in the entries (D-288 was rewritten to the whole-column editing), so each now quotes a sentence of the entry as it stands, as the foundation check needs.
- **Decision lines not quoted at their exact claim:** the tests of the controls under an open row quote the sentence of D-288 that begins „Under „⋯” of a row …”, which also holds the claim about „Usuń nawias” — the only sentence that holds any of it.

## Reaches beyond the dispatch

- **D-288** (whole, `foundations/decisions.md:10582` onward): the citations of my four files quote D-288 and all failed against the entry as it now stands, so I had to read the entry to choose sentences that begin a sentence of it. Not named in the handoff's foundation list.
- **`tests/view/rule-picks.test.mjs`, `tests/view/rule-panel-descriptions.test.mjs`, `tests/view/program-panel.test.mjs:440-520`, `src/browser/view/open-rule.ts`, `src/browser/view/rule-pick.tsx`, `src/browser/view/controls/react-pick-cell.tsx`, `src/browser/view/descriptions-setting.ts`, `tests/quality/eslint-size-rules.mjs`, `.the-way/elements/common/foundation_check.py` (the part on `decision:` lines)**: read for the shape of the helpers, the cell markup, the setting (to turn it off in a test), how „+ reguła” opens the editing today, whether the size rule applies to tests (it does not for the file size, only functions of 200 lines, none exceeded), and what the check accepts as a quotation.

## Other places that state what changed

Searched (POSIX shell, `git ls-files -z -- ':!.the-way' | xargs -0 rg -U`): `field: "(condition|number|conditionTarget|action|actionTarget)"`, `moves? (on )?to the next field`, `goes on to the next`, and the old D-306/D-288/D-124 quotations by `rg`. Found, **named, not changed** (outside my *Change*):

- `tests/view/rule-editor.test.mjs:1554, 1652, 1681, 1744, 1851, 1882, 1908, 1925, 1946, 2039, 2059, 2081, 2103, 2116, 2133, 2294` — open the window on a `field:` and read the old step-by-step window; old quotations of D-306 and D-288 at 350, 1517, 1518, 1547, 1695, 1729, 1753, 1754, 1784, 1848, 2170, 2215, 2287.
- `tests/view/rule-panel-descriptions.test.mjs:217, 237, 257, 275, 276, 289, 313, 370` — open on `field:`; the descriptions of the cells.
- `tests/view/program-panel.test.mjs:328, 466 (D-124: „opens the window of the rule on the condition”), 1112, 1981, 2001 (`openField(...) === "Warunek"`, „on the condition”)` — the old D-306/D-124 sentences and the window opening on the condition.
- `tests/view/program-editor.test.mjs:1694, 1938, 1978, 1979`, `tests/view/run-screen.test.mjs:467`, `tests/view/rule-window.test.mjs:654`, `tests/view/spells-pick.test.mjs:79, 100` — old quotations that the foundation check reports (the check lists 167 errors in all, none in my files).
- `src/browser/view/rule-panel.tsx:1-29 (header comment: „moves to the next field”, „the field Warunek … one open at a time — the first … when the window opens”), :612 (comment of `choose`), src/browser/view/open-rule.ts:17-18 (comment on the field opened on)` — state the old behaviour; Slice 12's.

Repeated code (taken-over code): the helpers `key`, `cellsIn`, `nameOf`, `cellNamed`, `timeAt`, `mountPanel`/`mountWindow`, `programWith` repeat across `rule-pick-view.test.mjs`, `condition-window.test.mjs`, `item-verb-panel.test.mjs` and `gear-rule-panel.test.mjs` (and `rule-editor.test.mjs`); they already repeated before this slice (`key` in two files, `mountPanel` in two). I did not merge them: a shared module would be a fifth file outside the *Change*, and the existing copies drifted already (`mountPanel` of `item-verb-panel` does not redraw with the new program, that of `condition-window` does). `guidelines/testing.md` does not list them as repeated on purpose. Proposal: a helper module `tests/view/rule-panel-mount.mjs` in a later slice that touches all five files.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–600 (the roles, the contrast rules, the states of shared controls through the pick cell and its kin), **not lines 601–1745** — the rest holds rules of the screens' look, none of which a test of behaviour on jsdom touches; stated as a gap, not as a decision that it did not apply.
- `guidelines/testing.md`, `guidelines/coding.md`: read whole.
- Foundation entries D-306, D-290, D-124: each read whole; D-293, D-363, D-289, D-486: read whole (the entry's paragraphs and *Verification*; of D-363's and D-486's *Rationale* and *Rejected* I read all, of D-289 only to the first lines of *Verification* — the remaining lines hold the greyed-reasons rows I did not need).
- `src/browser/view/rule-panel.tsx`: whole. `rule-picks.ts`: whole.
- `.runs/task-cycles/edycja-reguly/task-frozen.md`: lines 40–90 (To do 3–11) and 340–359 (settlements) only, as the handoff's *Read* gives.
- `.the-way/task-cycle/change/ui_check.md`, `walkthrough.md`: not read (no screen change, no walk).
- `tests/view/condition-window.test.mjs`, `item-verb-panel.test.mjs`, `gear-rule-panel.test.mjs`: each whole before changing.

## Searches not found or unclear

- **The seam through which the page opens the editing with the pick of the condition open** (`+ reguła`) is unclear: `RulePanelOpen.field` is today the pick the window opens on, left out meaning the condition, and D-306 now says the window opens with none. The test goes through the whole panel and says nothing of the seam; Slice 12 chooses it. (Not found: any text in the foundation or the task that names it.)
- **„A pick of the value already picked included”** (D-306): the sentence can be read as „commits” or „moves on and commits nothing”; I kept the old reading (see own-work check). Unclear.
- **Where the time of the action stands in the new row of the action** (D-293: „in its row”): the task row 7 says only „ikona, czynność z celem, pod nią opis … i „zmień ▾””. The tests accept the time in the row or in its parent; unclear.
- **The focus after a click on a row** is not fixed by D-306; the old tests (focus on the chosen cell of the condition's pick) were kept where they stood and not extended to the action row.
- Whether the foundation check's „error” exit (167 errors elsewhere) is the base state: yes — 191 on the base of the slice, none new.

## Working copies

- `.runs/executor-11/` (the probe, a block of text for the splicing and the log of the foundation check) stood in the worktree and was removed; the four `.runs/executor-11-*.log` files too. The probe and its output were copied first to `reports/executor-11-probe/`.
- No worktree or clone was made; nothing remains outside `reports/executor-11-probe/`.
