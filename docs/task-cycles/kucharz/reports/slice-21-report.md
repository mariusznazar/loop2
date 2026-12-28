# Slice 21 — the pick of an action says who lights and who makes

**Status:** done with concerns

## Commit and files

- Commit `452a54b68` on `task/kucharz` (base `31f003a8`): `feat: :sparkles: list the lantern beside the other lightings in the campfire hint`.
- `src/browser/sim/data/hints.ts`: +2 lines. The campfire step's second place lists `lanternCampfire` between `flintCampfire` and `feedCampfire`, with a comment that cites D-1017.
- `tests/sim/hints.test.mjs`: +4 / −2. The expected list gets `lanternCampfire`; the test name now says „the flint and the lantern lighting too”.
- `tests/view/lantern-pick.test.mjs`: new, +71 lines, six tests (see checks).
- `src/browser/view/rule-picks.ts`: **not changed**, a deviation from the *Change* list. Reason: the pick already gives the goal's result. The six new tests pass on the base code. `lanternCampfire` takes no target, so the hand-written list `TAKE_FROM_BACKPACK` in that file does not apply to it. The only missing piece was the tutorial hint.

## Checks (commands and exit codes)

- `npm run build` (through `heavy.py`): exit 0.
- `npm test -- tests/view/lantern-pick.test.mjs` (through `heavy.py`): exit 0, 6 of 6 pass, run first. **Deviation from test-first:** all six passed on the first run, because the pick already had the behaviour. No failing run was seen for them. The tests are characterisation tests of behaviour that already held.
- `npm test -- tests/sim/hints.test.mjs`, before the test was updated (after the data change): exit 1, the campfire secondPlace test failed as expected. After the update: exit 0.
- `npm test -- tests/view/archetype-picks.test.mjs`: exit 0.
- `npm test -- tests/view/camp-programs.test.mjs`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 4 errors, all in `tests/view/lantern-words.test.mjs` lines 34, 39, 51, 56: „`decision:` has text after the quotation”. That file is not changed by this slice, so these errors come from the base. Not a pass. The new test file has no `decision:` line and raises no error.
- Full `npm test` not run, by the handoff's rule (CI is the gate).

## Walk in the browser (headless, Playwright CLI, one browser)

Local start `https://127.0.0.1:50769`, stopped afterwards. The state came from `slice-21-compose-walk.mjs` in this reports folder: an account with two characters, Mag (elementalMage) and Rzemieślnik (craftsman), and an Understanding that holds every action, condition, item and archetype of the data. The map run was „Skraj lasu” (`forestEdge`). Not „Las — głębiej” (`forest`), because the composed state had no solved map. Rule editing: „+ reguła”, then „Co robi”, group „Ogień” or „Wytwarzanie”.

| Case | By what | Verdict |
|---|---|---|
| 1. Mage's map run: „Rozpal latarenką — ognisko (2 patyki)” in group „Ogień” | browser, accessibility snapshot | Greyed (disabled), reason „robi to kucharz”. Pass |
| 2. Craftsman's map run: same cell | browser, snapshot | Open (enabled), no reason. Pass |
| 3. Craftsman's map run: „Wytwórz” target „Latarenka (6 patyków, 2 włókna, 40 energii natury)” | browser, snapshot | Greyed, reason „robi to mag”. Pass. Screenshot saved, see below |
| 4. Mage's map run: same target „Latarenka” | browser, snapshot | Open, no reason. Pass |
| 5. Camp program's pick | not walked in the browser; covered by `lantern-pick.test.mjs` (camp case) | Not checked in browser |
| 6. Tutorial hint on the campfire actions, with the new action listed | not walked; covered by `hints.test.mjs` | Not checked in browser |
| Side observation | see below | — |

**Screenshot for the human (show folder of this worktree):** `.runs/show/craftsman-wytworz-latarenka-robi-to-mag.png`. It shows case 3: the craftsman's „Wytwórz” targets, with „Latarenka … robi to mag” greyed. Its place for a public upload was not checked.

**Side observation (not verified):** the „Zakończ” button on a finished map run did not end the mage's run in my session, and „Wejdź jako …” stayed disabled for the second character with the message „Przejście na mapie … jest niezakończone”. I worked around it by resending the document with no run in it. I did not investigate the cause.

**Not checked:** the lantern's reveal by meeting the cook (D-1017) — not part of this slice's goal, and the state had all actions known from the start. The camp pick and the tutorial hint in the browser.

## Other places that state what changed

- Search: `lanternCampfire` and the campfire-hint list. Only the hint list (`hints.ts`) and its test state the list. Nothing else changed in a file's statement.
- No file other than the three above changed.

## Unread material

- `foundations/decisions.md`: D-310 read (lines 11947-12045, the dispatch's range). D-560, D-479, D-1017, D-992, D-290, D-120 were NOT read whole. The rows of the task's *Settlements to record* and the plan's *Foundation entries* were not read; the dispatch's words are the ones I used.
- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`: NOT read. `src/browser/AGENTS.md` read (design tokens rule, not relevant to the two changed lines). `guidelines/testing.md` read lines 1-330 only; lines 330-645 not read. The test I wrote follows the rules I read (by identifier, no invented decision lines).
- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md`, `.claude/skills/loop2-play/SKILL.md` (lines 1-115, 391-465): read.
- `docs/task-cycles/kucharz/plan.md`: not read (the handoff's section was used).

## Searches not found or unclear

- none

## Working copies

- `.runs/executor-21/` (scripts, logs, the walk's state): removed. Its composing script is kept as `docs/task-cycles/kucharz/reports/slice-21-compose-walk.mjs`.
- Logs `.runs/executor-21-*.log`: removed.
- `.playwright-cli/` state documents: removed.
- Local start: stopped (`npm run local:stop`, reported 1 start stopped). Browser closed.
- `dist/` is the product's own build output, not a working copy; left as is.

## Choices

- Left `rule-picks.ts` unchanged (see above). Cost if wrong: if a later change makes the lantern take a target, the note under the target would need the backpack list; that is for that change.
- Chose the hint's comment to cite D-1017, as the settlement row names it. Rejected: no comment. Cost: none.
