FAIL b923f0676ef8bdc6eef82d7ba52d3a7af81a9080

Review of the whole change, `fb2698582..b923f0676`. Three findings block (all Important); one Minor within the task; one observation out of scope.

## Findings

### Critical

none

### Important

**1. In the computer layout a reason after a long action disappears, with no „…” in the row.**

- **Place:** `src/browser/program-panel.css`, `.rule-act > .rule-line` (`flex: 0 0 auto; max-width: 100%`) with `.rule-reason` (line 419: `flex: 1 1 0; min-width: 0`).
- **What is wrong:** the action takes its whole width first and the reason gets what is left, down to 0 px. To do 4 of the task and D-1371, which this change writes, say that a reason that does not fit is cut with „…”. Here nothing of it stands, not the „…” either.
- **Why it matters:** the row says nothing about a reason existing beyond the amber bar, so the player has no hint that the open rule gives one. Before the change the reason had no `nowrap` and went to a new line, so it was read.
- **Evidence:** at 1280 × 720 in a real run in a fight, with nothing altered in the page, the plain rule „Ugotuj w garnku — Gorący wywar z mchu” has the reason „robi to kucharz” in the document at a width of 0 px, of 103 it needs (a picture of the row on the computer with its reason gone, kept in the cycle's ignored record directory). „Zaklnij ciepłem — Nogawice z włókna” with „trwa walka” keeps 20 px of 76, drawn as „tr…”. In an unfolded function the same action keeps 0 px at a count of four digits, and „Zaklnij płomykiem — Kamienny nóż” 15 px. The committed height test holds no action that long.
- **Not affected:** the phone layout; no reason there came under 60 px in the probe. The heights stay equal in all these rows.

**2. Three parts of the binding sentences the change writes have no test and no mention as unchecked (WAY-419).**

- **Place:** `foundations/decisions.md`, D-1371 (and D-293, which sends the caption to the place of „tura”); `tests/view/rule-plaques-look.test.mjs`, `tests/browser/rule-row-heights.test.mjs`, `tests/view/open-rule-reason.test.mjs`.
- **What is wrong:** the *Verification* of D-1371 names one unchecked part only, the room for a new longest reason. These parts are unheld too:
  - phone: the time or the caption stands „at the end of the line of the action”;
  - phone: the reason stands on the line under it with „Wykonano {n}×” „at its end”;
  - the editing shows the reason in `warning`.
- **Why it matters:** the test in `rule-plaques-look.test.mjs` quotes the first two sentences on a `decision:` line, but asserts only `display: contents` and `display: none`. A reader takes them for held, and this layout is the centre of the task (To do 2).
- **Evidence:** three trial breaks in a copy, each with a rebuild and a run of `rule-plaques-look`, `rule-turn-caption`, `condition-lines`, `open-rule-reason`, `rule-plaques`, `function-rows` and `tests/browser/rule-row-heights`; every run gave 61 pass, 0 fail:
  - `order: 3` to `0` on `.rule-time` / `.rule-turn`: the time goes before the condition;
  - `order: 6` to `4` on `.rule-count`: the count leaves the end of the line under the action;
  - `--warning` to `--text` in `.rule-panel-reason`.

**3. The new browser test names content of the game and a map other than the first, which D-691 forbids.**

- **Place:** `tests/browser/rule-row-states.mjs`: `walk` (berry, fiber, stone), `strike` (stick), and the map `forestDeep`, taken as the default of `attackedRun`.
- **What is wrong:** D-691: „The browser tests name no content of the game — no skill, item, spell, creature, map but the first … so a new one enters the measure with no change of a test”. Its example of a violation is „a browser test that opens the page of a named map other than the first”. `guidelines/testing.md:574` repeats the rule.
- **Why it matters:** the test says it measures the longest reason of the game, but three names picked by hand decide it. A new resource with a longer name leaves the test green while the place in the editing overflows; that is the part D-1371 itself lists as unchecked. Finding 1 stayed unseen for the same cause: no action of the data with a long thing is in the program.
- **Evidence:** reading, and a search of `tests/browser/` at the base for the names of things and maps: none but `forestEdge` stands there, though `screen-layout.test.mjs` takes a fixture of `tests/sim/` whose rules hold sticks. The first map has no attacker, so a fight needs another map; one with an attacker, and the three longest names, can be read from the data. If a fixed name is wanted, that is a change of D-691, not of the test alone.

### Minor

**4. A long comment was re-wrapped with a leftover break.** `src/browser/program-panel.css`, the comment „„⠿” with the number, the sentence and, in the computer layout, …”: the line „at the right. The” ends after three words and the text goes on in the next. Within the task.

### Out of scope

- An observation, not graded as a fault of the change: a map run with a program of about 50 rules and a function of 52 rules used twice took about 8 s to set up and about 10 s for one game minute in Node, in my own test state. No file of the simulation is changed here; the cause was not examined.

**Declined to judge**

- The computer row that grows while the animation „Jak {imię} wybiera” plays (62 to 79.4 px, disclosed by the author): D-1370 names the reason, the plaque and the fight, not the animation.
- A row of a folded function in the phone layout may gain a line when its count gets one more digit, since the count stands on the line of the condition: the task puts it there, and D-1370 does not name the count. In the computer layout one row of my probe went from 62 to 74 px at a count of four digits.
- „potem” missing at a folded function whose „teraz” is another rule, and a reason cut on the phone: accepted costs in the task's answers 3 and 4.
- The place of the mark „!”, whose answer 5 is marked as not confirmed by the user: judged only against the text of the task.
- D-288's shorter wording of its paragraph on lists: the meaning is kept.

## What was compared and holds

- Probe with a rule for every action of the data (52, each with the longest thing it takes), plain and inside a function, in both layouts: the same height bare, with the longest reason and with both plaques, and no plaque past the edge of its row. On the phone nothing scrolls sideways, no text goes over its frame and no touch field is under 48 × 48 px.
- After-screenshots against the mockups of variant a: the places of the reason, count, time, caption, plaques, function line and mark agree. In the unfolded view and on Programy the row follows To do 6 and 8.
- `.rule-side:has(> .rule-turn) > .rule-time` hides no time but „tura”: a caption stands only for an action with `combat`, whose time is always „tura”.
- The longest reason today is the one of the fixture: three things at most (`MOST_WALK_THINGS`), and the three longest names of resources.

**Parts neither checked nor named:** none

**Checks the product gives this review:**

- Size of a function and a file (D-425): run, passes.
- Reading of the phone layout measure (`scrollsToTheSide`, `framesThatScrollToTheSide`, `textOverItsFrame`, `touchAreasSmallerThan48`): run on five programs, all empty on the phone. In the computer layout only the touch list has entries, and the 48 px rule is of the phone.
- Colours and tokens: read; `62px` is a dimension of the layout, which D-43 allows.
- Comments against `guidelines/coding.md`: read; finding 4.
- Mutation testing: not run, no rule of the simulation changed.
- Short check of a map, balance: not run, no map changed.

## Checks run

| Check | Result |
|---|---|
| `git status --short` in the reviewed worktree, before and after | clean |
| `git rev-parse HEAD` | `b923f0676ef8bdc6eef82d7ba52d3a7af81a9080` |
| `git -C .the-way rev-parse HEAD` against the gitlink | equal, `05c7b272…` |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| `python -B .the-way/task-cycle/change_file_sizes.py fb2698582 b923f0676` | 26 files, +812 lines |
| `npm ci` through `heavy.py`, then `node scripts/build.mjs`, in the copy | built |
| `node --test --test-concurrency=2` on the 13 changed files of `tests/view` and `rule-signs.test.mjs` | exit 0, 191 pass |
| `node --test tests/browser/rule-row-heights.test.mjs` | exit 0, 7 pass |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` through `heavy.py` | exit 0, 2 pass |
| Trial break: plaques in the flow (`position: static`) | detected by the height test, phone |
| Trial break: `.rule-reason` with `white-space: normal` | detected by the height test, both layouts |
| Trial breaks C, D, E | not detected, finding 2 |
| Probe `reports/review-whole-probe.test.mjs`, run as `node --test tests/browser/zz-probe.test.mjs` in the copy | exit 0; finding 1 |

The kept probe is the last form, which prints the reasons as drawn. The earlier form ran `phone-measure.js` in place of those lines. Its first form, with all 52 actions in one program, was stopped after 3 minutes (the observation above).

Not run: `npm test`, the rest of `tests/quality`, `tests/browser`, `tests/sim` and `tests/view` (the handoff leaves them to CI); linters and Prettier (part of `tests/quality`).

Memory before the runs: 12.4–13.6 GB free. One headless browser at a time. No command ran over 15 minutes.

Reaches beyond the dispatch: read-only `gh api` calls for the after-screenshots; nothing was sent.

Working copies: `.runs/review-whole/head` (`b923f0676`) and `…/.runs/review-whole/base` (`fb2698582`, not used), both removed with `git worktree remove --force` and `git worktree prune`; the directory `.runs/review-whole/` is deleted. Kept in `reports/`: `review-whole-probe.test.mjs`, a picture of the row on the computer with its reason gone, kept in the cycle's ignored record directory.

**Unread material:**

- About 35 decisions of the index were read whole.
- Given in full by the index with bearing on the part, and not read whole: D-279, D-301, D-302, D-303, D-304, D-306, D-350, D-363, D-423, D-486, D-500, D-501, D-507, D-508, D-510, D-514, D-516, D-535, D-539, D-600, D-601, D-811, D-931, D-988, D-989, D-999, D-1060, D-1111, D-1232. The other decisions of the index: by heading alone.
- `foundations/invariants.md`: only the entries `browser-view-token-values` and `browser-view-focus-outline`; the rest by its *Part* lines. The glossary was not read.
- `guidelines/coding-browser-module.md`: part of the file table (between the rows of `discovery-band-text.ts` and `headquarters.tsx`).

**Searches not found or unclear:** none
