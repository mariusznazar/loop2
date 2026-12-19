# Executor report — slice 1 — "Condition groups, condition targets and action questions in the data"

**Status:** done with concerns

**Commit:** `89e9549a` on `task/edycja-reguly` (one commit, by path; author `the owner's private commit address`, the address the repo's git rules give for this account's private repo).

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/action-targets.ts` | 15 | 1 |
| `src/browser/sim/data/actions.ts` | 20 | 0 |
| `src/browser/sim/data/conditions.ts` | 47 | 0 |
| `tests/sim/rule-pick-data.test.mjs` (new) | 97 | 0 |
| `tests/sim/data.test.mjs` | 25 | 20 |
| `tests/sim/item-at-least.test.mjs` (outside *Change*, see below) | 2 | 0 |

What the slice does:
- `conditions.ts`: `CONDITION_GROUPS` (body „Ciało”, backpack „Plecak”, terrain „Teren”, other „Inne”, in that order), type `ConditionGroupId`, type `ConditionTarget` (`resource` | `item` | `gear` | `none`), and two new required fields on every `ConditionDef` row, `group` and `target`. Values: `hereBelow` → terrain/resource; `itemBelow`, `itemAtLeast` → backpack/item; `emptyPlace` → body/gear; the rest by the Goal's table, with `always` and `opponentHealthBelow` in other. `section` and `place` are kept untouched.
- `action-targets.ts`: `conditionTarget(kind)` reads `CONDITIONS[kind].target`, in the same style as `takesItem`.
- `actions.ts`: optional `question` field on `ActionDef`, set on the 15 actions that take a target (Idź, Zbierz, Obchód, Wyrzuć, Zapal, Zasil, Zjedz, Opatrz, Uderz, Ucisk, Załóż, Wytwórz, Napraw, Odnów, Wyczuj) with the Goal's wording. No other action has it.
- `data.test.mjs`: the pick test now reads `group` instead of `section`/`place`; the exact-row expectations of `walkTo`, `strike`, `hereBelow`, `healthBelow`, `opponentHealthBelow` gained the new fields (`question`, `group`, `target`). These are shape changes the requirement causes, not weakened assertions.
- `rule-pick-data.test.mjs`: new, four tests: group order, group per condition, target per condition (data and `conditionTarget`), question per action (exact literal table of 15 kinds, no question elsewhere).

## Checks

Red first, as the slice's *Checks* ask: with the new test file and only empty stubs in `conditions.ts` (`CONDITION_GROUPS = {}`) and `action-targets.ts` (`conditionTarget` returning `undefined`), `npm test -- tests/sim/rule-pick-data.test.mjs` exited **1**, with four `AssertionError`s (the actual values `{}` / `undefined` against the expected literals). Output: `.runs/executor-1/run-red-1.txt`.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/rule-pick-data.test.mjs` (after the data change) | 0 | 4 of 4 pass |
| `npm test -- tests/sim/data.test.mjs` | 0 | 66 of 66 pass |
| `npm test -- tests/sim/actions.test.mjs` | 0 | 35 of 35 pass |
| `npm test -- tests/sim/item-at-least.test.mjs` | 0 | pass (it broke on the new row fields until its literal was updated, see Concerns) |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 | 5 tests OK |
| `npx eslint` on the 4 *Change* files and on `tests/sim/data.test.mjs`, `tests/sim/item-at-least.test.mjs` | 0 | clean |
| `npx prettier --check` on the same six files | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | **1** | 204 output lines, errors not caused by this slice (see below) |

Foundation check, details: the errors this slice's files could show are the citation lines of `tests/sim/data.test.mjs` at lines 697 and 810 ("the quotation stands in no binding sentence of `D-290`"). Both quote lines are unchanged text from `HEAD` (base lines 697 and 810–811), so I take them as base errors; I did not run the check on the base to confirm. My own citation of D-290 in `rule-pick-data.test.mjs` first failed ("does not begin a sentence"); I changed it to the full binding sentence and that error is gone. The other errors (`D-511`, `item-at-least-editor.test.mjs`, etc.) are in files this slice does not touch.

Run output files: `.runs/executor-1/run-*.txt`.

## Own-work check (section 3)

- Requirement most likely unmet: that the groups and the members are exactly the four named sets, and that the data keeps the order the pick needs.
- Check written: `rule-pick-data.test.mjs`, the group literal and the target literal, plus the 15-kind question table; mutation thought: a wrong group in one row, a missing question, a question on `walkTo`-less action. Each would fail one of the four tests. Ran it: exit 0 after the data change, exit 1 before.
- Mutation in the head, not with a tool (the testing guidelines use Stryker only for simulation files and the reviewer runs it): a condition whose target is wrong (e.g. `itemBelow` as `resource`) is caught by the target literal in both the new test and `data.test.mjs`; a missing `question` on one action is caught by the exact map.

## Walk (walkthrough.md)

The change alters no behaviour a user sees: the new fields are read by no view yet and the `question` text is not drawn in this slice. Nothing to walk.

## Reaches beyond the dispatch (section 1)

- `tests/sim/item-at-least.test.mjs`, outside the *Change* list. It asserts the whole row of `itemAtLeast` with `deepEqual`; the new `group` and `target` fields broke it (a failing check of my slice on base-passing code). I added the two lines to its literal (lines 145–146) and did not change any expectation. Read it whole before the edit: I had read only lines 135–160 first, then read the whole file afterwards (259 lines) before committing. Flagged for the orchestrator to accept or to send back.
- `foundations/decisions.md:11122-11140` (D-306): read only from a preview on the first read, then read whole after the commit, for the record. It does not change this slice (it names the seeking and backpack actions, which the data already matches).

## Concerns and choices

1. **Member names versus data labels.** D-290 names the members „Temperatura”, „Sytość”, „Zdrowie”, „Energia natury”, „Puste”, „Zapas”, „Tu leży”, „Zostało mniej niż — ognisko”, „Z dala od — ognisko”. The data labels are longer for three of them („Temperatura poniżej”, „Sytość poniżej”, „Energia natury poniżej”, „Zapas poniżej”, „Tu leży mniej niż”, „Zdrowie poniżej”), and I kept the labels because they show in rule sentences and the cell names of the pick belong to a later slice. The test tracks the conditions by key, not by name. Choice rejected: changing the labels to the short names now (would change visible rule text outside this slice).
2. **Order inside a group is not in the data.** The Goal's order (for example Zawsze before Przeciwnik ma poniżej inside Inne) cannot be read from `place`, which is per section. The test checks membership per group and the group order, not the order of members. The pick slice must order its cells by D-290; if the orchestrator wants the order in the data now, that is a new field and a decision.
3. **Row 7 of the task's settlements** (dopisek „leży na tej mapie” / „w plecaku”) is named by the handoff's section but not by the Goal, *Change* or *Checks*. I did not implement it.
4. **Stale D-290 quote in `data.test.mjs`.** The comment above the actions/conditions pick test quoted the old sentence „It sets the conditions in two columns…”; I replaced it with the binding sentence about four named groups, since that test now reads groups.
5. **`takesResource` remains in the view** (`src/browser/view/rule-sentence.ts`) and the list of kinds the view still holds is unchanged; the Goal's "one function of the simulation" is `conditionTarget`, the view switches later.

## Unread material

- `.the-way/task-cycle/change/SKILL.md`, `slice.md`: read whole.
- `guidelines/coding.md`, `testing.md`, `coding-content-data.md`, `coding-simulation-module.md`, `src/browser/AGENTS.md`: read whole.
- `guidelines/styleguide-browser-view.md`, `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md`: not read; not needed (no browser-view file changed; no walk).
- `foundations/decisions.md` D-290 (11008-11048): read whole. D-306 (11122-11140): read whole after the commit.
- `tests/sim/data.test.mjs`: read whole (2101 lines) before the edits.
- `src/browser/sim/data/actions.ts`, `conditions.ts`, `action-targets.ts`: read whole before the edits.
- `src/browser/view/rule-sentence.ts`: read lines 1–60 only, to see `takesResource`; not changed.
- `tests/sim/spells-data.test.mjs`: read lines 10–45 only; checked by grep that it has no whole-row expectation for the changed rows.
- Task passages `task-frozen.md:7`, `:58-74`, `:120`, `:189-204` (the Goal's and the handoff's *Read* list): read by their ranges (the frozen task lines 58–74 and 189–204 and 120 as the handoff names); the rest of the frozen task not read.

## Searches not found or unclear

- Whether D-290's member names are meant as the cell labels of the pick or as short names: unclear from the text; I used the labels and flagged it (Concern 1).
- Whether the order inside a group should live in the data or come from the pick: not settled by the Goal; flagged (Concern 2).
- `git grep` for `group: "` and `section: "` in `tests/`: found `item-at-least.test.mjs` (changed) and `data.test.mjs` (changed), and `spells-data.test.mjs` (picks only, unaffected).

## Other places that state what changed

- Searched the tests for whole-row expectations of `CONDITIONS` and `ACTIONS` (grep `label: "Zapas poniżej"`, `label: "Tu leży mniej niż"`, `label: "Zdrowie poniżej"`, `label: "Uderz"`, `label: "Idź"`, `group: "`, `section: "`): updated `data.test.mjs` (named) and `item-at-least.test.mjs` (named as outside *Change*). No other place found.
- Did not search foundation or docs for the group names; no document in the repository states the shape of the condition or action rows beyond the decisions the Goal cites, which I did not change.

## Defects left uncorrected

- `tests/sim/data.test.mjs:697` — the D-290 quote „„Wyrzuć” stands in the group Zbieranie, after „Obchód”” does not match a binding sentence of D-290 (the foundation check reports it); line text unchanged from base.
- `tests/sim/data.test.mjs:810` — the quote „The pick of the rule panel sets the actions in six named groups” does not match a binding sentence of D-290 (D-290 says „The pick of an action sets …”); line text unchanged from base. Not corrected here because it is outside the conditions part; the orchestrator may send it back.

## Working copies

No worktree or clone was made. The only files I made are the run outputs in `.runs/executor-1/` (`run-red-1.txt`, `run-green-pick*.txt`, `run-data*.txt`, `run-actions*.txt`, `run-identifiers.txt`, `run-foundation*.txt`, `run-eslint*.txt`, `run-prettier.txt`, `run-item-at-least.txt`) and the commit message file `.runs/executor-1/commit-msg.txt`. These are text outputs, not copies; I left them in place under the ignored `.runs/` for the record.
