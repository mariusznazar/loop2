# Slice 15 — report

**Status:** done with concerns

## Commit and files

Commit `39c280d96aa9d2ec0ca2e38952fd29de2a03eae6` (branch `task/brakujace-warunki-regul`, not pushed). Worktree clean.

| File | + | - |
|---|---|---|
| src/browser/sim/data/hints.ts | 1 | 1 |
| tests/sim/condition-tree.test.mjs | 20 | 35 |
| tests/sim/gone-parts.test.mjs | 1 | 1 |
| tests/sim/hints.test.mjs | 2 | 2 |
| tests/sim/joined-program.test.mjs | 3 | 3 |
| tests/sim/order-run.test.mjs | 7 | 2 |
| tests/sim/program-closed-lists.test.mjs | 28 | 0 |
| tests/sim/rule-signs.test.mjs | 3 | 6 |
| tests/sim/simulation-inputs.test.mjs | 7 | 5 |
| tests/sim/suppression-reasons.test.mjs | 4 | 10 |

The larger removed counts are Prettier putting shortened lines back on one line.

## Concerns

1. `tests/sim/program-closed-lists.test.mjs` still names `itemAtLeast`: in `CONDITION_KINDS`, in one rule of `VALID` and in one group of `groupPrograms`. The data (`conditions.ts`) still lists the kind, so the tripwire fails without it in the list, and dropping its accepted cases would weaken the check. I added the `itemBelow` + `opposite: true` rule beside the one in `VALID`. The slice that removes `itemAtLeast` from the data has to remove these three places; I could not see whether its *Change* holds this file.
2. In the other test files `itemAtLeast` is replaced, so in `simulation-inputs.test.mjs` the `itemAtLeast` branch of `conditionHolds` is no longer driven with those inputs while the branch still exists (`tests/sim/item-at-least.test.mjs` still tests it).

## Checks

Each through `python ../../heavy/heavy.py -- npm test -- <file>`, on the committed content:

| File | Exit | Pass |
|---|---|---|
| tests/sim/hints.test.mjs | 0 | 18/18 |
| tests/sim/condition-tree.test.mjs | 0 | 13/13 |
| tests/sim/joined-program.test.mjs | 0 | 12/12 |
| tests/sim/order-run.test.mjs | 0 | 10/10 |
| tests/sim/gone-parts.test.mjs | 0 | 12/12 |
| tests/sim/program-closed-lists.test.mjs | 0 | 5/5 |
| tests/sim/simulation-inputs.test.mjs | 0 | 2/2 |
| tests/sim/rule-signs.test.mjs | 0 | 54/54 |
| tests/sim/suppression-reasons.test.mjs | 0 | 10/10 |

- Test written first: `hints.test.mjs` before the change of `hints.ts`, exit 1, 17 pass / 1 fail (`actual kind 'itemAtLeast'`, expected `itemBelow`); exit 0 after.
- Invariant `program-closed-lists`, seen failing once: with `checkCondition` of `program-check.ts` letting `opposite` through on `always` for a moment, `npm test -- tests/sim/program-closed-lists.test.mjs` exit 1, 2 pass / 3 fail (`„Zawsze” with a direction bare … taken in`); the file restored with `git checkout`, the passing run above is exit 0 (run before the break, on the same test content).
- `python -B .the-way/elements/common/foundation_check.py`: still exits with errors (65 after the change, 67 before), none of them in a file of this slice. Before the change two were in `tests/sim/rule-signs.test.mjs:509` and `:854` (stale quotations of D-151), now quoted anew.
- `npx eslint` on the ten files: exit 0. Prettier applied before the test runs. The size-rule run was not made; the longest file, `program-closed-lists.test.mjs`, stands at about 785 lines, under the 800 of D-425.
- `tests/view/tutorial-bracket.test.mjs`: not run, left failing for Slice 18 as the *Goal* says. Full gate not run.

## Own-work check

Requirement most at risk: "what a test checks does not get weaker". Checked: the expected names come from the table of point 1 (`Zapas`, `Energia natury`, `Sytość`, `Czas palenia ogniska`, `Tu leży`), each case of `condition-tree` is kept with the same item and number, and no assertion, case or count was removed. What weakens is only concern 2.

## Walk

The change alters one thing a player sees: the first line of the example in the window of the first bracket.

Where: Windows 11, headless Chromium of `playwright-cli` 0.1.22, `npm run local` at `https://127.0.0.1:51309`, state composed with `.claude/skills/loop2-play/compose-state.mjs`; the window opened by „+ nawias” in the editing of a rule on Skraj lasu.

| Case | By what | Verdict |
|---|---|---|
| Computer 1280 × 720: the example reads „Zapas co najmniej 1 szt. · Patyk”, marks ✓ ✓ ✗ | window in the browser, text and screenshot | pass |
| Phone 360 × 740 with touch: the same, the window fits | window in the browser, text, screenshot, `phone-measure.js` | pass: no sideways scroll, no text over a frame. The controls the measure lists as untouchable are those of the page under the window, which covers it |
| Side observation | console of both sessions, the screen | nothing |

What I did not check: the window in any other state of the game; the rest of the task's sentences (discovery band, chronicle, creature rules, „!”), which this slice does not change.

Screenshots (inspected; only the game, no address):

![the window of the first bracket, computer](https://github.com/mariusznazar/screenshots/blob/973ef138c136f06338921953d8f33fb3ddcb220b/loop2/brakujace-warunki-regul/slice-15-bracket-computer.png?raw=true)

![the window of the first bracket, phone](https://github.com/mariusznazar/screenshots/blob/973ef138c136f06338921953d8f33fb3ddcb220b/loop2/brakujace-warunki-regul/slice-15-bracket-phone.png?raw=true)

## Choices and adaptations

- `condition-tree`, `simulation-inputs`: the helper `itemAtLeast` became `itemFrom`, built from `itemBelow` with `opposite: true`. Rejected: keeping the old name for a new shape. Cost if wrong: a rename.
- `condition-tree`: the case „an item not held of „Mam co najmniej”” is now „… of „Zapas co najmniej””; `itemAtLeast` left the repertoire list.
- `program-closed-lists`: the refusal of `opposite` on `always` stands in `offers()` and in the groups of `groupPrograms`, bare, in a list and in a bracket, with a line in the header. Cost if wrong: a few lines.
- `gone-parts`: the stored name „Zapas poniżej 8 szt. · tłuk” stays; it is already the new name with its direction.
- D-151's range in the handoff (`8082-8099`) holds.

## Reaches beyond the dispatch

- `src/browser/sim/data/conditions.ts`, `types.ts` (grep), `program-check.ts:292-313`: which kinds and directions the code takes, and the break for the invariant.
- `src/browser/view/tutorial-moments.ts`, `tutorial-tracker.ts` (grep): how to open the window for the walk.
- `tests/quality/eslint-size-rules.mjs:1-40`: the file limit.
- `.claude/skills/loop2-play/SKILL.md:646-697` "Show a screenshot to the human", and `.the-way/task-cycle/change/ui_check.md`, `walkthrough.md`, `slice.md`.

## Working copies

`.runs/executor-15/` (scripts, logs, screenshots), `.runs/screenshots/` (clone of the screenshots repository) and `.playwright-cli/`, all under the worktree: removed. The local start was stopped and the browser closed.

## Other places that state what changed

Searched with `rg -U` over tracked files without `.the-way`: `gdy\s+ma\s+patyk`, `example…bracket`, `Mam\s+co\s+najmniej\s+1`, and the old names in the ten files.

- `hints.ts:481` „gdy ma patyk” and its comment at `:152`: still true, unchanged.
- `tests/view/condition-frames.test.mjs:42`, `tests/view/condition-window.test.mjs` (lines 28, 33, 297, 346, 488, 565, 568, 768, 857, 895, 1087) state „Mam co najmniej …” and old names such as „Zostało mniej niż — ognisko”: outside my *Change*, only named.
- `itemAtLeast` still stands in `src/browser/sim/` (`types.ts`, `program.ts`, `program-check.ts`, `rule-conditions.ts`, `rule-faults.ts`, `understanding.ts`, `data/conditions.ts`) and in further tests of `tests/sim/`, `tests/view/`, `tests/balance/`: outside my *Change*, only named.

**Unread material:** none of the named material; `tests/sim/hints.test.mjs`, `joined-program`, `order-run`, `gone-parts`, `rule-signs`, `suppression-reasons` and `hints.ts` were read at the places changed (by search) and, for `hints.ts`, whole.

**Searches not found or unclear:** whether a later slice removes `itemAtLeast` from the data and holds `program-closed-lists.test.mjs` in its *Change* — the section does not say (concern 1).
