# Slice 12 — the mark „!” knows every condition and its opposite

**Status:** done with concerns

Concerns: `tests/sim/rule-conditions.test.mjs` is left failing as the *Goal* announces (Slice 14). One sentence of D-305 *Verification* no longer holds (see "Other places that state what changed").

## Files and commits

- `cd577e6d` feat: :sparkles: mark a rule whose conditions hold a condition and its opposite
- `c47d8372` test: :white_check_mark: hold the threshold of the stock from a number up being in sight

| File | + | - |
|---|---|---|
| `src/browser/sim/rule-conditions.ts` | 53 | 40 |
| `src/browser/sim/rule-faults.ts` | 11 | 6 |
| `src/browser/view/rule-fault-words.ts` | 83 | 18 |
| `tests/sim/condition-contradictions.test.mjs` (new) | 261 | 0 |
| `tests/view/rule-fault-words.test.mjs` | 142 | 24 |
| `tests/view/rule-fault.test.mjs` (outside *Change*) | 15 | 4 |
| `tests/view/rule-fault-both.test.mjs` (outside *Change*) | 8 | 3 |

## Small mismatch with the plan

`rule-fault.test.mjs` and `rule-fault-both.test.mjs` stand in *Checks* and not in *Change*, but hold a contradiction in the old shape `{item, below, atLeast}`. I changed their fixtures to the new shape; no expected sentence or assertion changed. The cause is the requirement (a contradiction of any kind). The expectations of `rule-fault-words.test.mjs` for the stock are word for word as before.

## Checks

| Command | Exit |
|---|---|
| `heavy.py -- npm test -- tests/sim/condition-contradictions.test.mjs`, first run, before the code | failed on assertions (no mark, old shape, threshold of the action instead of the condition; the exit code of the piped command was not recorded) |
| the same, after the code (34 tests; 35 with the last test) | 0 |
| `heavy.py -- npm test -- tests/view/rule-fault-words.test.mjs` | 0 |
| `... tests/view/rule-fault.test.mjs`, first run | 1: its test "an explanation unfolded follows a change of the numbers" still changed the old key `below`; fixture corrected |
| `... tests/view/rule-fault.test.mjs`, second run | 0 |
| `... tests/view/rule-fault-both.test.mjs` | 0 |
| `... tests/sim/fault-marks.test.mjs` · `fault-marks-kept.test.mjs` | 0 · 0 |
| `... tests/sim/rule-conditions.test.mjs` | 1: 10 failures of 65, the named ones being contradiction cases that expect the old shape; left for Slice 14 |
| `... tests/sim/rule-faults.test.mjs` | 0 (the *Goal* expected it to fail; it passes) |
| `... tests/sim/rule-faults-reference.test.mjs` · `extraction.test.mjs` | 0 · 0 |
| `... tests/quality/test_function_and_file_size.py` | 0 |
| `heavy.py -- npm run typecheck` | 0 |
| `eslint` on the changed files, `prettier --check` | 0 · 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1, 68 errors; on the base `1159e688` also 1, 68 errors, and the sorted outputs do not differ |

Not run: the full gate (handoff), StrykerJS (the reviewer's).

## Own-work check

Requirement most likely missed: "Covering ... and a threshold of stock read directions too", on the path the plan's tests do not reach, a threshold on „Zapas co najmniej” coming into sight in a map run (`faultInSight`, `wouldStart`, `readPastStock`). I added a test: not in sight with 3 sticks, in sight with 4. It passes.

## Walk

The change alters what a player sees: which rules get „!” and what the sentence says. Checked on Windows, headless Chromium through `playwright-cli`, local start `https://127.0.0.1:62433`, with a state built by the simulation and sent by the save request. Computer layout 1280 × 720 without touch, phone layout 360 px with touch.

| Case | By what | Verdict |
|---|---|---|
| Health below 30 and at least 50 in one rule | map run, tap „!” | passed, both layouts |
| Pocket empty and taken | the same | passed, both |
| Sticks here below 1 and at least 3 | the same | passed, both („Patyk: na kafelku postaci …”) |
| Group below 30, rule at least 50 | the same | passed, both (quoted conditions, group first) |
| Torso pair in the group's condition | the same | passed, both („W warunku jej grupy tułów …”) |
| Stock below 3 and at least 5 | the same | passed, both (today's sentence) |
| Health below 30 and at least 29 gets no mark; „Zawsze” in the group of health below 30 gets none | screen | passed, both |
| The mark comes after 15 s of the run, not at once | count of marks at the resume and 18 s later | passed, computer (0, then 6) |
| Phone layout: nothing to the side, no text over a frame, no control under 48 px | `phone-measure.js`, with one explanation open | passed |
| Side observation | console errors | none |

What I did not check: covering by direction and the stock threshold in the browser (held by the simulation tests); the mark in a folded group's header (its code did not change); Firefox, Edge, a real phone. No walk requirement is left to a later slice. No error outside the task's scope.

Screenshots (D-418), in `github.com/mariusznazar/screenshots`, branch `loop2/brakujace-warunki-regul`, commit `becca1a78649130b9c27d006e93c38641dda54b6`:

- `loop2/brakujace-warunki-regul/slice-12-marks-phone.png`
- `loop2/brakujace-warunki-regul/slice-12-marks-computer.png` (the tutorial hint „Jak Ala wybiera regułę” covers part of the left column)

## Choices

- The fault of a contradiction is now `{kind: "contradictory", plain: PlacedCondition, opposite: PlacedCondition}`. Rejected: keeping number-and-place sides and adding the kind and the target — the words quote each condition whole. Cost if wrong: one type and one view function.
- `isOpposite` (exported from `rule-conditions.ts`) treats `itemAtLeast` as the opposite of `itemBelow`, so Slice 19 removes one line there and the `itemAtLeast` mentions beside it. Rejected: rewriting `itemAtLeast` into `itemBelow` with `opposite` before judging — the sides would no longer be the player's conditions.
- The grammar of the gear places (`pusta`, `pusty`, `puste`) stands in a table in `rule-fault-words.ts`, typed by `GearPlace`, so a new place fails the compiler. „Ręka główna”, „Druga ręka” and „Głowa”, which the plan does not list, take the feminine sentence. Rejected: a gender field in `data/gear.ts`, outside *Change*.
- In the group's form the whole sentence starts with a small letter, so the resource reads „patyk:” as the data writes it.
- „Co najmniej 0” of a count is fulfillable by every value; covering stays by the same kind and direction only, so it does not count as „Zawsze” for a rule above (no mark where not certain).

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md` — as the method directs.
- `.claude/skills/loop2-play/SKILL.md` "Show a screenshot to the human" (lines 646-690) and `compose-state.mjs` — to push the screenshot and compose the state.
- `src/browser/sim/data/conditions.ts`, `types.ts` (20-90), `element-words.ts`, `program.ts` (340-450), `view/rule-sentence.ts` (40-150) — what a condition holds and how it is named.
- `tests/sim/fault-marks-fixture.mjs`, `understanding-fixture.mjs`, `rule-conditions.test.mjs`, parts of `rule-faults.test.mjs` — test setup.

## Working copies

All under `.runs/executor-12/`: `edit.py`, `compose.mjs`, `state.json`, logs, screenshots, the clone `screenshots/`, and the worktree `base/` (removed with `git worktree remove --force`, then pruned). `.runs/executor-12/` and `.playwright-cli/` of the worktree are removed. The browser session `slice12` is closed and the local start stopped.

## Other places that state what changed

Searched: the fault shape (`contradict`, `ruleFaults`, `contradictionIn`, `ContradictionSide`), the old condition names („Zapas poniżej”, „Mam co najmniej”), the sentence of D-305 on what no test checks, and `opposite === true`.

- Changed: the three comments of `rule-faults.ts` named by the plan, and the one on `readPastStock`.
- Named only, outside *Change*:
  - `foundations/decisions.md:11534-11536`, D-305 *Verification*: "No invariant and no test checks ... the mark at a condition other than „Zapas” that stands with its opposite" — `tests/sim/condition-contradictions.test.mjs` and `tests/view/rule-fault-words.test.mjs` now check it.
  - Old names in comments: `src/browser/view/condition-edits.ts:257`, `program-editor.ts:137`, `rule-picks.ts:363`, `rule-sentence.ts:104`, `src/browser/sim/types.ts:48`.
  - `tests/sim/rule-faults.test.mjs:102` quotes D-305 with „Mam co najmniej”; the foundation check reports it, on the base too.
- Repeated code: the test `"opposite" in condition && condition.opposite === true` stands in `rule-conditions.ts` (`isOpposite`, new), `sim/program.ts:424` and `view/rule-sentence.ts:78`. The other two are outside *Change*, so I did not merge them.

**Unread material:** `foundations/decisions.md` beyond D-305: none named. All files and ranges of *Read* were read, the styleguide whole except lines 1107-1358 (the sections of the screens after „The screen Siedziba”); of the styleguide I read lines 1-1106. Two files I changed I read only in part before the change: `tests/view/rule-fault.test.mjs` (lines 1-80, later 150-196) and `tests/view/rule-fault-both.test.mjs` (lines 35-74); in each I changed the one fixture by exact text. `task.md` lines 63-66 and around them (40-84).

**Searches not found or unclear:** „the resource's name first, as written in the data, also after „W warunku jej grupy ”” — the data writes „patyk” and the example „Patyk:”; I read it as capitalised at the start of a sentence and as in the data after „W warunku jej grupy ”.
