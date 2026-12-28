PASS c05445ac26caac4de4da8f7ad74bfc0dbf78b606

# Review of Slice 9, a trust boundary (stage `review-slice-9`), range e6dfff2b..c05445ac

No Critical and no Important finding. Two Minor findings.

## Trust boundary

`assets/icons/lantern-flame.svg` is one `svg` element with one `path`: no script, no `foreignObject`, no event attribute, no reference outside the file. Against `.runs/project-refinement/kucharz/ic/lorc_lantern-flame.svg` the only differences are the removed black background path and the fill `#fff` changed to `#f4f4f5`; the path data is the same. The credit gives the title of the environment fact `game-icons-lantern-flame-title`, Lorc, the page and the change. `test_icon_file_content.py` and `icon-credits.test.mjs` pass.

## Findings

### Minor 1 — at the camp, a making that ends without the energy still counts as made and practises „Płomyk”

- Place: `src/browser/sim/camp-landing.ts`, `endRefusal` (case `craft` returns `materialsRefusal`, which reads pieces only) and `campLanded` (does not check whether `finishUse` returned the landing unchanged); `src/browser/sim/camp-pick.ts`, `materialsRefusal`.
- What is wrong: with 6 sticks, 2 fibres and energy 0, `campLanded` gives `made: "lantern"`, `reason: null`, `practice: {flameSpell: 1}`, while the chest keeps the pieces and gets no lantern. `finishUse` refuses for the energy (the new recipe field), and the camp path does not see the refusal.
- Why it matters: the Goal says that where a part of the price is lacking at the end nothing is made. The pieces and the energy are indeed kept, but the camp reports a lantern that does not exist and pays practice for it. In this range a camp program can reach it, since nothing asks for the energy at the start either (Slice 13).
- Why Minor: once the start asks for the energy, nothing lowers a character's energy during its own making, so play no longer reaches this; a loaded save with a making under way still could. A check of Slice 13 put only into `makingRefusal` would leave it; put into `materialsRefusal` (which `endRefusal` reads) it closes both. If Slice 13 lands with no start check, this is Important.
- Evidence: `reports/review-slice-9-camp-probe.mjs`, run with `node` against a build of c05445ac (the probe imports `./head/dist/...`, so it needs a built checkout at `head/` beside it). Output:
  - `0 {"made":"lantern","reason":null,"practice":{"flameSpell":1},"chest":{"stick":6,"fiber":2},"pieces":[],"energy":0}`
  - `40 {"made":"lantern","reason":null,"practice":{"flameSpell":1},"chest":{"lantern":1},...}` (the control).

### Minor 2 — no new test holds the 10 minutes of the recipe, though the test's name says it does

- Place: `tests/sim/lantern.test.mjs`, the test „the price of the lantern is ... and no branch changes it or its 10 minutes”: `actionMinutes(10, "craft", skills, "lantern") === 10`.
- What is wrong: the 10 is the test's own input, never read from the row; `madeAfter` also sets `startMinute` and `endMinute` by hand. The assertion holds only that no branch changes a time given to it.
- Evidence: in a copy of c05445ac, `recipe.minutes` of the lantern changed from 10 to 20 in `items.ts`; `npm test -- tests/sim/lantern.test.mjs` still passed 7 of 7, exit 0.
- Why Minor: the data are right, and the value is a data constant. Reading `ITEMS.lantern.recipe.minutes` as the input would make the assertion say what its name says.

## Judged and found holding

- Price, refusal and end on a map: `natureEnergyCost` and `actionPrice` take the recipe's energy; `actionRefusal` gives „brak energii natury: …”; `finishUse` takes pieces and energy together or nothing, and `run.ts` gives no practice where nothing took hold.
- The piece: `lamp` in `NUMBERED` with fixed minutes, no step of the generator, wear limit 360, no `tool`, `repair`, `binding`, `sharpen` or `patch` (D-469, D-471).
- `grownBy` of `flameSpell` with `craft`/`lantern` (D-479); `revealedBy` met `cook` (D-1017, the lantern half); the identifier is in the register of former names.
- No reserved choice; no code written for a test's input.

## Declined to judge

- The camp's check of nature energy at the start of a making — Slice 13 (handoff). The end of the making is Minor 1.
- The comments of `actions.ts` and of `finishUse` that call the price a spell's — added to Slice 10's Goal (handoff).
- Tests listed in the Goal as left failing — Slices 14–19, 24–26; not rerun, the executor's count of 77 is unverified by me.
- *Verification* of D-469, D-471, D-479, D-1016 and D-1017 still calls unchecked some parts that `lantern.test.mjs` now holds — the return step's work (`task-cycle/skill/return_step.md`).
- The words of the lantern's minutes in the views — Slice 20.
- The walk of the making, the chest and the reveal on screen — Slice 23 (Goal).

## Checks

Run in a detached worktree of c05445ac unless said otherwise.

| Command | Exit |
|---|---|
| `npm test -- tests/sim/lantern.test.mjs` | 0 |
| `npm test -- tests/sim/former-names.test.mjs` | 0 |
| `npm test -- tests/view/icon-credits.test.mjs` | 0 |
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `node scripts/build.mjs --check` (typecheck) | 0 |
| `npx prettier --check` on `src/browser/sim` and the two changed test files | 0 |
| `npx eslint src/browser/sim tests/sim/lantern.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (in the reviewed worktree) | 0 (0 errors) |
| the mutant of Minor 2 | 0 (the test did not catch it) |
| the probe of Minor 1 | 0 |

- By hand: the diff of the icon against its source (above).
- Not run: the full gate (CI is the gate) and the other test files.

## Reach beyond the dispatch

- `src/browser/sim/camp-landing.ts`, `camp-pick.ts`: the end of a making at the camp.
- `src/browser/sim/run.ts` (landing of an action), `rule-faults.ts`, `types.ts`, `skills.ts`, `data/archetypes.ts`, passages: practice, the price's readers, the fixtures of the probe.
- `foundations/environment_facts.md`, `game-icons-lantern-flame-title`: the title in the credit.
- `.the-way/elements/decisions/template.md` "Verification" and `task-cycle/skill/return_step.md`, passages: whose work the *Verification* fields are.
- The executor's report and `task.md` whole.

## Working copies

`.runs/review-slice-9/` held a detached worktree of c05445ac (`head/`, its `node_modules` a junction, removed first as a link so the reviewed worktree's `node_modules` stayed), the probe and the logs. The worktree was removed with `git worktree remove --force` and pruned, and the directory removed. No remainder. The probe is kept as `reports/review-slice-9-camp-probe.mjs`. The reviewed worktree, its index and branch were not changed.

## Unread material

none

## Searches not found or unclear

- none
