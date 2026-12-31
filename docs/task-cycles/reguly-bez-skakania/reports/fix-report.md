# Report of the fix: findings of the review of the whole change

**Status:** `done`

Commit `e0f4c0c8c2c9bac8d3607ba7c4d72e0d95ebcc3a` on `task/reguly-bez-skakania`, over `b923f0676`. Not pushed.

- `foundations/decisions.md` +6 −5
- `guidelines/styleguide-browser-view.md` +1 −1
- `src/browser/program-panel.css` +15 −4
- `tests/browser/rule-row-heights.test.mjs` +70 −0
- `tests/browser/rule-row-states.mjs` +120 −34
- `tests/view/rule-plaques-look.test.mjs` +9 −1

## Findings

**1. A reason after a long action disappears on the computer: fixed.** A long action now breaks before the end of its line and leaves 48 px for the reason, so its first letters and „…” always stand („robi t…”, „trwa …”). In a map run the room is kept with no reason too, so that a reason that comes breaks no action anew and the height stays the same. Outside a run it is kept only beside a reason. Place: `src/browser/program-panel.css`, `.rule-act > .rule-line`. D-1371 and the styleguide say so. The cost: a row with a very long action is one line of text higher, always. Shown by: the browser test of the heights now fails where a cut reason has under 48 px. Before the fix it failed with 0 px at „Ugotuj w garnku — Gorący wywar z mchu” and 13 px at „Zaklnij ciepłem — Nogawice z włókna”; after it, it passes.

**2. Three parts of binding sentences with no test: fixed.**
- The time or the caption at the end of the line of the action, the reason on the line under it and the count at its end: a new test in `tests/browser/rule-row-heights.test.mjs`, over every plain row on the phone. It also holds that „tura” does not stand beside the caption (D-293).
- The reason of the editing in `warning`: a new test in `tests/view/rule-plaques-look.test.mjs`.
- The quotation of D-1371 left the test there that did not hold it.

The reviewer's three trial breaks were made again; each now fails its test (table below).

**3. The browser test names content of the game and a map: fixed.** `tests/browser/rule-row-states.mjs` reads from the data the map (the first with an attacker), the things with the longest names, the fight actions and the eight work actions with the longest words. The three moments are found by walking the run minute by minute until each stands. A new thing with a longer name now joins the measure by itself, so the *Verification* of D-1371 names as unchecked only a new kind of reason.

**4. A comment with a leftover break: fixed** in `src/browser/program-panel.css`.

No finding is contested.

## Checks

| Check | Exit code | Result |
|---|---|---|
| `node --test tests/browser/rule-row-heights.test.mjs`, new tests before the fix of finding 1 | 1 | 7 pass, 1 fail: the reasons with too little room |
| `node --test --test-concurrency=2` on the files of `tests/view` and `tests/sim` that name the rules, the program panel, the attacked run, the stylesheets or the tokens, through `heavy.py` | 0 | 2768 pass, 0 fail |
| `node --test tests/browser/screen-layout.test.mjs tests/browser/rule-row-heights.test.mjs`, through `heavy.py` | 1 | 39 pass, 1 fail: the page did not open within 15 s (see Problems) |
| the same two files, after the test's program was made shorter | 0 | 40 pass, 0 fail |
| `node --test tests/browser/rule-row-heights.test.mjs`, once more | 0 | 8 pass |
| trial break: `order: 3` to `0` on the time and the caption, with its test | 1 | fails, as intended |
| trial break: `order: 6` to `4` on the count, with its test | 1 | fails, as intended |
| trial break: no room kept for the reason, with its test | 1 | fails, as intended |
| trial break: `--warning` to `--text` in the editing, with its test | 1 | fails, as intended |
| `python -B -m unittest discover -s tests/quality -p` with `test_function_and_file_size.py`, `test_styleguide_length.py`, `test_quality_invariants.py`, through `heavy.py` | 0 | 2, 2 and 8 pass; before the program of the browser test was made shorter |
| `npx eslint tests/browser tests/view/rule-plaques-look.test.mjs` | 0 | clean; the second file unchanged since its run |
| `npx prettier --check` on the changed files, without `foundations/decisions.md` (D-932) | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |

After each break the stylesheet was restored and built again. **Not run:** the full gate `npm test`, left to CI. No single check ran longer than 15 minutes. The fix repeats no walk (WAY-406).

## Screenshots

The four pictures of the list, phone and computer, in the fight and after it, were taken again on the fixed build and are equal pixel for pixel to those pushed. The Programs screen, the editing and the rows with „!” were not taken again: no rule for the editing or for the phone changed in effect. The embed lines of `author-report.md` stand, and nothing was pushed.

## Foundation

- **D-1371**, changed in this fix, `row 2`
  - EN: On a computer a long action breaks early enough to leave room for the first letters of a reason.
  - PL: Na komputerze długa czynność łamie się tak, żeby zostało miejsce na początek powodu.

**Other places that state what changed:** the styleguide's rule „Program editor and the editing of a rule”, changed; the comment over the rule in `src/browser/program-panel.css`, new. Searched for the sentence of D-1371 on the computer layout in `foundations/`, `guidelines/`, `src/` and `tests/`: no other place.

**Defects left uncorrected:**
- The simulation is slow on a long program whose rules all hold, in code this change does not touch. With the 50-odd actions of the data in one program, `nowAndNext` took 4.9 s for one state, and 140 game minutes about 75 s, most of it in the search for faults of rules (`src/browser/sim/fault-marks.ts`, `rule-faults.ts`, `understanding.ts`, by a processor profile). Whether a player's program comes near this was not measured.

**Unread material:** none

**Searches not found or unclear:** the findings file was not there at the first reading; it came while I waited.

## Choices

- 48 px as the room: the least that shows a few letters and „…”. Rejected: room for the whole „trwa walka”, 76 px, which breaks more actions into two lines. If wrong: a cut reason says little until the rule is opened.
- Eight work actions in the test, not all. Rejected: every action, which made the page open for 6 s and the fixture build for 75 s. If wrong: a fault that only a shorter action shows passes unseen.

## Problems

- The failed run above: with every action in the program the page once took over 15 s to open. The cause was measured by a profile, the search named above. The program was made shorter, the fixture is now built in 0.5 s, and the file passed twice.

## Working copies

`.runs/author/` held scripts, logs, pictures and a clone of the repository for screenshots. Removed whole.
