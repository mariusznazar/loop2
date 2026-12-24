FAIL 100a6e5156e85e7dd63b0445ca37e5036b053e94

# Review of the return step, 91661558..100a6e51

Blocking: 1. Minor: 3. Out of scope: 0.

## Critical

None.

## Important

### 1. The new binding sentence of D-316 says more than the code does (blocks)

Place: `foundations/decisions.md:13802` (the sentence), with its part in *Verification* and `narrows D-720` in *Relations*. Code: `src/browser/view/scene-memory.ts:225-249` (`standingFaces`, `facingAfter`), `src/browser/view/scene-memory.ts:258-268` (`mageAfter`), `src/browser/view/scene-timeline.ts:479-485` (`characterThing`).

The entry now binds: "While a defeated creature lies on the last image of a moment, the character faces it, also where its next action would turn it the other way." The code only stops the *place* of the next action from turning a character that stands still. In four other cases the character stands with its back to the beaten creature for the whole moment:

| Case | Mage | Wolf | What turns the mage away |
|---|---|---|---|
| Fought at the berry bush, next action „Eksploruj” (watched, no load) | x 224, faces right | x 165, on its left | `facingAfter` returns the direction of the next walk, although the walk is held at its start |
| Fought at the berry bush, next action „Zbierz” of berries | x 224, faces right | x 165, on its left | `toProp` comes before everything else in `characterThing` |
| Fought at the moss, the fibre or the herb, next action „Zbierz” of the same | x 32, 14, 187, faces left | on its right | the same `toProp` |
| Load at the stop, next action „Eksploruj” | x 275, faces right | x 216, on its left | the memory starts with `facing: "right"`, and with a creature lying nothing turns it |

All are the same under reduced motion. The first two rows and the third are the very case the sentence names ("also where its next action would turn it the other way").

Why it matters: a player who beats the first wolf at the berry bush sees the mage with its back to it on the image that stands until „Wznów”, which the added *Rationale* gives as the fault the sentence prevents. Later work would take the sentence as true of the scene. The one test under the sentence (`tests/view/scene-fight-end.test.mjs:198`) covers only a mage that fought at the right edge and has no walk to make, so it cannot show the gap; the clause `tests:` names that narrow case, and no pair of examples covers the rest.

Evidence:
- `reports/review-return-probe.mjs`, run as `node docs/task-cycles/walka-cios-po-ciosie/reports/review-return-probe.mjs` from the worktree: 20 lines "TURNS ITS BACK" (10 for each setting of motion). Its first line is the control, the tested case, which faces the wolf.
- The state of the last row also comes out of the game itself: `advanceMinutes` over a real attack in `forestDeep`, with the wolf's items not yet known and the program "kick, else explore", stops at a discovery in minute 186 with `creatureDefeated` and `current` = explore; drawn at that stop, the mage stands at 275 facing right and the wolf lies at 216. For the watched rows the states were built by the fixtures of the tests, not played in full.

Graded by WAY-263: the change's files fail to do what an entry the change writes requires. The product code predates this range; the entry that makes it wrong is written in it.

Two ways out. Recommended: make the code do what the sentence says (a creature that lies turns the character ahead of the walk, of the prop and of the first draw), with a test for each of the rows above. Or: narrow the sentence to the case the code holds, which then leaves the back turned at the berry bush, a defect of its own.

Contradiction: yes — D-316 (its new sentence, written by this change)

## Minor

### 2. Two parts of the clause `tests:` of D-834 rest on tests with no line `decision:`

Place: `foundations/decisions.md`, D-834 *Verification*: "its images frames of that creature's own sheets moved by whole pixels, timed and repeated as a character's movement is". The tests exist and hold it (`tests/view/creature-movements.test.mjs`, "every image of every row is a frame…", "a row is timed by the beats…", "a row that repeats…"), but none carries a line for D-834; the only such line in the repository stands at the test of the rows. The template says each test that holds a part of the sentences carries its own line, and that the lines are how the tests of the clause are found. The return report lists the entries it added lines for and does not list D-834.

### 3. The precedence over D-720 is recorded without the passage that gives it

Place: `foundations/decisions.md`, D-316 *Relations*, `narrows D-720`; return report, "Entries and places corrected". By WAY-25 and `foundation_step.md` a writer who records a precedence keeps in its report the accepted passages that give the outcome, quoted, for the request to name. The report marks the sentence as the cycle's and says why the relation is there, but quotes no passage. The nearest I found is the projected D-316 in the task, "and the character turns toward it". If the author holds that nothing accepted gives the outcome, the request has to say so plainly.

### 4. D-831 no longer names a part a test holds

Place: `foundations/decisions.md`, D-831 *Verification*. The removed example "one bite stretched over five seconds" stood for "no movement goes slower than its own length". The clause `tests:` does not name that part, though a test holds it (`tests/view/scene-fight-plan.test.mjs:64`, "…ends with its steps at their own length"). Nothing is unprotected; a reader of the entry is not told.

## What was checked and holds

- All 18 added lines `decision:` quote their entry word for word.
- Each part of a pair of examples that the step removed was matched to a test: D-316, D-317, D-320, D-322, D-349, D-711, D-720, D-830 to D-835. Apart from finding 4 each is named in a clause `tests:`, and none lost its only protection.
- The test of the new sentence fails when the guard it stands for is taken out of the code, and the other 14 tests of its file still pass.
- Settlement row 7 stands in the styleguide where the report says (line 1879).
- Search for other places that state the facing rule, over `src`, `foundations`, `guidelines`, `.claude`, `README.md`, `tests`: only comments in the code, which describe what the code does; no conflicting text.
- The range changes comments in tests and the foundation alone; no invariant test, no product code, no screenshot, no reserved choice.

## Declined to judge

- The fox's muzzle at the mushroom between the two places of the herb: left for the human by the return step, not changed in this range.
- A sign of an effect that shows before its spell lands: the same.

## Checks

| Check | Result |
|---|---|
| `node --test --test-concurrency=2` on the eight changed test files | 129 pass, 0 fail |
| `node --test --test-concurrency=2` on seven more files the clauses rest on (creature-movements, fight-movements, fight-coverage, scene-timeline-view, scene-timeline-fight, scene-memory-fight, scene-host-fight) | 67 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `npx --no-install prettier --check` on the eight files | exit 0 |
| `git diff --check` on the range | clean |
| `.the-way` at the pinned commit | yes, 49639a42 |
| Probe of the facing | finding 1 |
| Test of the new sentence on a copy with its guard removed | fails, as it should |

The tests ran on the `dist/` that stood in the worktree; I made no build, and the range changes no source file.

Not run: `tests/quality` (the range adds comments and prose alone; the full run before the request covers it), the full gate (excluded by the handoff), a real browser (the facing is read from what the scene hands to the drawing). No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md` and `skill/SKILL.md`, in part, and the beginning of `.the-way/task-cycle/skill/foundation_step.md`: the rules of *Verification*, *Relations* and the return step.
- Product code `scene-memory.ts`, `scene-timeline.ts`, `scene-archetype.ts`, `scene-fight.ts`, `scene-round.ts`, `data/scene.ts`, `data/movements.ts`, in part: whether the new sentence is true.
- The tests the clauses rest on, listed under Checks, in part.

## Working copies

`.runs/review-return/` in the worktree: removed. Kept as evidence: `reports/review-return-probe.mjs`.

## Unread material

- `.the-way/elements/decisions/template.md`: from *Relations* to *Origin* only. `foundation_step.md`: the first 15 000 characters at most.
- The other entries that the changed entries name in *Relations* were not read.
- `guidelines/testing.md` and `guidelines/coding.md`: not read; the range adds only comment lines to tests, and the handoff names no guideline file.

## Searches not found or unclear

- An accepted passage that says which way the character faces beside a creature that lies: not found in the task (finding 3).
- The handoff names no foundation entries by identifier; I took the thirteen entries the diff changes.
