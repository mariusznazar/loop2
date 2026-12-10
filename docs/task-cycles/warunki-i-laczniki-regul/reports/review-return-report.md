PASS b8148847a0bb18d4e02b461a9e9a436aa8cc49a3

# Review of the return step — warunki-i-laczniki-regul

Range 8362b317..b8148847 (commits 28d05756, b8148847); `git rev-parse HEAD` in the worktree is
b8148847a0bb18d4e02b461a9e9a436aa8cc49a3, the head given. `.the-way` at c81d2fa3, the pinned commit.
Reviewed against the task (`.runs/task-cycles/warunki-i-laczniki-regul/task.md`), `return_step.md`
and the entries the step corrects: the *Verification* of D-121, D-126, D-127, D-288, D-289, D-290,
D-306, D-423 and D-491. The step changes no binding sentence, *Rationale* or *Rejected*: every hunk
of `foundations/decisions.md` lies in a *Verification* field.

Blocking: 0. Minor: 1. Out of scope: 0.

## Findings

### Critical

none

### Important

none

### Minor

1. **A test comment still says D-306 names as a violation what the step dropped from D-306** —
   `tests/view/condition-window.test.mjs:353-355`:
   `// ... the window going from the last field of a row to the next row of the // condition, which D-306 names as a violation, rather than to the action.`
   Before b8148847 the *violates* of D-306 held „the window going from the target of a condition's
   row to the next row of the condition”; b8148847 removed that example (the test below the comment
   now holds it, named in the clause `tests:`). The comment now cites a violation the entry no
   longer gives, so a reader looking for it in D-306 does not find it. `return_step.md` (WAY-420)
   asks the step to correct every comment that states as true today what the change altered; this
   one was missed, while its siblings `program-editor.ts` and `conditions.ts` were corrected. Graded
   Minor: the rule the comment points to still holds in D-306's sentence ("in the window of a rule
   the window goes on from the last of these fields to the action") and the test's assertion
   („after the target the window goes on to the action, not to another row”) is unchanged; only the
   attribution is wrong, with no effect on behaviour or on what a later review can see. Evidence:
   `git show 8362b317:tests/view/condition-window.test.mjs | grep -n "names as a violation"` gives
   line 355, the same at b8148847; the diff of D-306 in b8148847 removes the matching *violates*
   clause. A search of `src`, `tests` and `guidelines` for comments citing an example, a violation
   or „until a test holds” of the nine decisions found no other such place.

## What was verified

- **Each part removed from a pair is held by a test now named in `tests:`** — read case by case:
  - D-121: `tests/sim/item-at-least.test.mjs` „the first piece of an item a recipe uses, gathered,
    patrolled or looted, brings „Mam co najmniej”” (stick, stone by patrol, looted fibre), „a piece
    no recipe uses brings no „Mam co najmniej””, and the data row (`revealedBy: ingredientCollected`,
    the same as „Wytwórz” in `src/browser/sim/data/actions.ts:383`). The removed *violates*
    („brought by the first finished exploration”) is held by the `deepEqual` of the exploration's
    conditions `["hereBelow", "itemBelow"]` in `tests/sim/discovery.test.mjs:384-394`.
  - D-126 / D-127: `tests/sim/joined-program.test.mjs` „a part outside the repertoire passes over the
    whole rule, although the rest of the condition holds” (any(Zawsze, undiscovered), with the
    precondition that the rule is taken where all is known) and „… the whole rule group with its
    rules”; `tests/sim/condition-tree.test.mjs` „one part outside the repertoire …, also under
    „którykolwiek””. The action part of D-126's clause: `tests/sim/action-targets.test.mjs:578`,
    `tests/sim/pressure.test.mjs:594`.
  - D-288: `tests/view/condition-window.test.mjs:217` (field „Warunek” as a list, switch over lists of
    two parts, connective word, bracket with a line), `tests/view/condition-lines.test.mjs` (lines,
    connective at line start, bracket in parentheses, action under), `tests/view/condition-edits.test.mjs:431`
    (chronicle in one string). The strengthened indent case (`:1268`) now reads padding and line of
    the second to fourth list.
  - D-289: `tests/view/item-at-least-editor.test.mjs:185` asserts the greyed cell and reason.
  - D-290: `tests/sim/item-at-least.test.mjs:136` (data place 2 after `itemBelow` place 1) and
    `tests/view/item-at-least-editor.test.mjs:196` (pick).
  - D-306: `tests/view/condition-window.test.mjs:319`, `:356`, `:425`.
  - D-423: `tests/view/item-at-least-editor.test.mjs:65` (now with Patyk second), `:85`, `:155`.
  - D-491: `tests/sim/condition-tree.test.mjs`, `tests/sim/joined-program.test.mjs`,
    `tests/sim/saved-game.test.mjs:2935`, `:2964`, `tests/sim/previous-programs.test.mjs:434`,
    `tests/view/condition-edits.test.mjs:337`, `tests/view/condition-window.test.mjs:1220`. The
    removed *violates* „one list holding AND between some of its parts and OR between others” cannot
    be built: a list carries one `connective`, and any other value is refused (`condition-tree`
    „the check refuses what is no condition of the closed list and no list of them”).
- **What stays a pair** is what no test holds: D-491 the expression written as text; D-288 keyboard
  reach of action cells and the phone layout (the indent test reads top-level rules only, so the
  phone `@media` rules stay outside it, consistent with the pair); D-306 the number confirmed by
  leaving its field and a real phone's tap; D-121 the four older cases.
- **The two strengthened assertions fail when the behaviour breaks** (mutants below), and the
  removed `decision:` line of `tests/balance/cli.test.mjs` quoted a D-288 sentence on the chronicle
  that the balance instrument's case does not exercise; the case and its assertions stay, so this is
  no weakening under "Changing an existing test" of `guidelines/testing.md`.
- **Comments** in `src/browser/sim/data/conditions.ts` and `src/browser/view/program-editor.ts` now
  agree with the code (`newCondition` and `conditionPick` treat `itemAtLeast` as `itemBelow`).
- **Settlements:** the report places every accepted row of *Settlements to record*; I checked rows
  7, 8, 9, 10, 11, 13 against D-423, D-121, D-290, D-126, D-127, D-289 — each sentence stands, and
  this step does not touch it. No exclusion of the task is crossed; no entry is deferred or added.
- No trust boundary, no operation that cannot be undone, no reserved choice, no screenshot file in
  the range. No behaviour a user sees changes, as the author's report says.

## Declined to judge

none

## Checks run

Worktree of b8148847 at `.runs/review-return/wt`,
`.the-way` initialized at c81d2fa3, dependencies by `npm ci` (24 s).

| Command | Exit |
|---|---|
| `npm test -- tests/view/item-at-least-editor.test.mjs` | 0 (10 pass) |
| `npm test -- tests/view/condition-window.test.mjs` | 0 (20 pass) |
| `npm test -- tests/balance/cli.test.mjs` | 0 (35 pass) |
| `npm test -- tests/sim/item-at-least.test.mjs` | 0 (7 pass) |
| `npm test -- tests/sim/joined-program.test.mjs` | 0 (12 pass) |
| `npm test -- tests/sim/condition-tree.test.mjs` | 0 (13 pass) |
| `npm test -- tests/view/condition-lines.test.mjs` | 0 (10 pass) |
| `npm test -- tests/view/condition-edits.test.mjs` | 0 (21 pass) |
| mutant M1: `.condition-bracket .condition-bracket { padding-left: 0; }` appended to `src/browser/program-panel.css`, then `npm test -- tests/view/condition-window.test.mjs` | 1 („its parts are set in … got "0px"”), restored |
| mutant M2: `.condition-bracket .condition-bracket { border-left: none; }` appended, same test | 1 („a line at its left … got "medium"”), restored |
| mutant M3: in `newCondition` of `src/browser/view/condition-edits.ts`, `itemAtLeast` taking `items[0]`, then `npm test -- tests/view/item-at-least-editor.test.mjs` | 1 („'berry' !== 'stick'”), restored |
| `python -B .the-way/elements/common/foundation_check.py` (on b8148847) | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` (on b8148847) | 0, 0 error, 0 warn |

Not run: the full `npm test` and the full `progression` measurement, which the handoff forbids; the
full suite is the cycle's own run. StrykerJS not run: the range changes no code of `simulation`
beyond a comment in `src/browser/sim/data/conditions.ts`. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `guidelines/testing.md` lines 1–156 and 251–510 — the dispatch names no guideline, and the
  product's `AGENTS.md` asks for it before reviewing tests.
- The full text of D-491 in `foundations/decisions.md:9033-9064` — to judge which of its sentences
  the clause `tests:` covers.
- `tests/sim/discovery.test.mjs`, `tests/sim/item-at-least.test.mjs`, `tests/sim/joined-program.test.mjs`,
  `tests/sim/condition-tree.test.mjs`, `tests/view/condition-lines.test.mjs`,
  `tests/view/condition-edits.test.mjs`, `tests/view/condition-window.test.mjs`,
  `tests/view/item-at-least-editor.test.mjs` (passages) — the tests named in the new clauses.
- `src/browser/view/condition-edits.ts:77-107`, `src/browser/program-panel.css:770-799`,
  `src/browser/sim/data/actions.ts:383` — what the mutants and the D-121 clause rest on.
- `tests/sim/action-targets.test.mjs`, `tests/sim/pressure.test.mjs` (by search) — the action part
  of D-126's clause.

## Working copies

- `.runs/review-return/wt` — worktree
  of b8148847 with `.the-way` and `node_modules`: removed with `git worktree remove --force`, then
  `git worktree prune`.
- `.runs/review-return/logs` — logs
  of the runs above: removed, and the directory `.runs/review-return` with it. The mutants confirmed
  the tests and show no finding, so no probe is kept; their inputs and commands are in the table
  above. The finding needs no probe beyond the `git show` command given in it.

## Unread material

- `guidelines/testing.md` lines 157–250 (the table of trust boundaries) — the range touches no trust
  boundary.
- `task.md` read whole; `return-report.md` read whole; `return_step.md` read whole. The other
  reports of the cycle were not read; `cycle.md` is not mine to read.

## Searches not found or unclear

- The handoff names no guideline file for the review; I read `guidelines/testing.md` as above and no
  other guideline, the code changed being comments only.
