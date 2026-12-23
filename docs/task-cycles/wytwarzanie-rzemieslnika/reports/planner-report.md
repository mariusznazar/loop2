# Planner's report — wytwarzanie-rzemieslnika

- Status: done with concerns
- Plan: `docs/task-cycles/wytwarzanie-rzemieslnika/plan.md`, 40 slices, base f4565ab3
- Size report: `docs/task-cycles/wytwarzanie-rzemieslnika/plan-size.md` — every slice fits; slices 6 and 11 fit by ranges of one large test file

## Checks

- `slice_size.py`: exit 0.
- `foundation_check.py` on the unchanged worktree: 0 errors. `.the-way` stands at its pinned commit.
- `private_paths_check.py` on the plan: nothing listed.
- Every two slices that change one file have a path of dependencies between them (own script).
- Not run: the full gate, any balance measurement, `handoff_rows_check.py` (it needs a slice's handoff).

## Prototype

Input: `reports/planner-prototype/patchA.py`, `patchB.py`, `patchC.py`, applied in turn to a worktree at f4565ab3 with `python patchX.py <worktree>`; between A and B the line `skill: "toolmaking"` in `src/browser/sim/data/actions.ts` becomes `skill: "weaponmaking"`. Command after each: `node scripts/build.mjs`, then `node --test --test-concurrency=6 "tests/sim/*.test.mjs" "tests/view/*.test.mjs" "tests/balance/*.test.mjs"`.

| State | Pass | Fail | Test files with a failure |
|---|---|---|---|
| base f4565ab3 | 5559 | 0 | 0 |
| A — weapon tree moved to the craftsman | 5453 | 106 | 33 |
| B — tools and clothing too, the old tree gone | 5418 | 141 | 35 |
| C — the flint and the four actions in the data | 5281 | 278 | 57 |

The files stand in `failing-A.txt`, `failing-B.txt`, `failing-C.txt`. Most of what C adds comes from one cause: an icon with no author in `credits.ts` breaks every page that draws the credits. So the plan borrows icons until slice 32. The prototype shows which tests a move breaks. It is no design: its effects of the new branches and its refusals are placeholders.

## Concerns

1. **Guideline files read by ranges.** The method asks for each guideline file whole. `guidelines/testing.md` has about 185,000 characters, of which about 136,000 are the tables of trust boundaries, mostly padding of table cells; the styleguide has about 206,000. Together they exceed the limit of 150,000 tokens. Slices 2, 8, 17, 20, 23, 25–28, 30, 32–34, 39 and 40, and those the script could not fit otherwise (6, 7, 9–16, 19, 29, 31, 35), read `testing.md` without those tables and with their own lines of them. Slices of the view read the styleguide's opening rules and the sections of their screens. Proposal: cut the padding of the tables in `testing.md` as a task of its own; then nearly every slice can read it whole.
2. **A long red stretch.** After slice 8 tests stay red until slices 9–12, 14–17 and 19; after slices 23 and 25 until 24, 28, 31, 33 and 39. Each slice names the tests and the slice that mends them. Slices 31 and 37 run whole directories.
3. **The scene slice (39) is measured on the old layout.** After main is merged the orchestrator runs `slice_size.py` again and checks the names of the test files. On the scene branch at 2e16d1e0 `goalOf` is in `scene-actions.ts` and `USES_BACKPACK` in `scene-gathering.ts`, as the handoff says. That branch also changes `package-lock.json`, `decisions.md` and `testing.md`, so its merge moves the line ranges of the plan and may conflict with slice 4.
4. **Two files near 800 lines of code after the change**: `src/browser/sim/data/skills.ts` and `src/browser/sim/program.ts`, estimated at about 760 each. The way out stands under *Choices*.
5. **D-96 has 577 of 600 words** and gains two sentences; the foundation agent shortens it or gives the notice its own entry.
6. **Order of the start.** Slices 1–3 come before the foundation agent, since the task makes the shortening of D-380 the first step. The agent then writes to D-380 once more.
7. **Dependabot.** Of 29 open alerts only `cross-spawn` is certainly closable within the parents' ranges. Most others lie bundled inside `npm@12.2.1`, and `promzard` has no corrected version.

## Answers to the questions carried to the cycle

No difference found changes what the game is to do, and no field the task counts on is missing.

- **After the earlier tasks.** The saved game's version is 26 and becomes 27. D-310 holds „nie działa w tej wersji: {name}” before every other reason. D-542 already says „Skraj lasu and Las”, so row 8 of *Settlements to record* needs no entry. The changes of the lost-answer task touch no code this plan changes.
- **Fields.** Archetype: `word`, `hasNatureEnergy`. Item: `gender`, `accusative`, `instrumental`; „pękło” comes from the gender. Branch: `preview.atMost` gives „do {n} min skrócenia” and 0 without „do”.
- **„robi to {archetyp}”.** Derived for every pair of action and target, but only among archetypes the Understanding knows. The task says to change it then: slice 14. There is no such reason outside a map run.
- **First target.** Already the first one not greyed, for every archetype.
- **Tests expecting „robi to mag” at „Tłuk” and „Napraw”.** In `archetype-reason.test.mjs` and `archetype-picks.test.mjs`: slice 14.
- **Reader, former names.** A row works for a skill and a branch. „Przepadło” also names a gone skill at practice 0, and names its tree again as a discovery. The task says to change it: slice 12.
- **Reader, `knowledgeSeen`.** Counts only seen entries that stay, so it is right after a tree leaves the middle.
- **Reader, completion.** A tree from a known action with a known thing, then the actions of the tree, repeated. It guesses no event, so a flint is not revealed.
- **Reader, bounds.** The same `PIECE_NUMBER_BOUNDS` as the strict load; shortening starts from 1 today and from 0 after slice 21.
- **Meeting map.** `composeRung` leaves the figure out for every rung, so the trial move is data alone.
- **Instrument.** `fullUnderstanding` holds both archetypes and `CREATED_ARCHETYPE` builds the mage, so the measured character is a mage.
- **Words of 600.** D-416 599, D-199 595, D-379 548.
- **Lines of code of 800.** `understanding.ts` 718, `program.ts` 712, `run.ts` 636; `landUse` has 144 of 200.

## Guidelines and the styleguide's example

- Missing or uncertain: only the length of `testing.md` above. The sentence of `coding-saved-game.md` on the bound of 1 changes with the code in slice 21.
- The styleguide's example of an order goes from tokens to a screen to its states. This change adds no token, font or control; the data comes first, then the words, the picks and the cards, then the walk.

## Reaches beyond the handoff

- `cycle.md` and the listing of the cycle's directory, read before the handoff file existed; the handoff then excluded `cycle.md`. Nothing in the plan rests on it.
- The plan and the planner's report of the cycle spotkanie-rzemieslnika at commit ec024335, for the form.
- Lines of the size report and of the planner's report of the cycle scena-na-three-js, for how it treated the guidelines; and the branch `task/scena-na-three-js` at 2e16d1e0, by `git grep`, `git ls-tree` and `git diff --stat`, for the two layouts.
- In `.the-way`: `planning.md`, `foundation_step.md`, `long_checks.md`, `way_of_working.md`, `product-guidelines/reading.md`, `slice_size.py`, and the head of `handoff_rows_check.py`.
- `.claude/skills/loop2-balance/SKILL.md`, for the measurement and its time.
- The Dependabot alerts of the repository, by `gh api`.

## Working copies

- `.runs/planner/proto`, a git worktree at f4565ab3 with `.the-way` and dependencies: removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/planner/`, scripts and test outputs: removed

**Unread material:** `guidelines/styleguide-browser-view.md`, `guidelines/testing.md` (its boundary tables) and the large test files read in parts, by section or by search; the entries of `foundations/` read by identifier, not the whole files.

**Searches not found or unclear:** no test of a full backpack at „Obchód” and none of „Zapal — ognisko” short of nature energy (slice 1); no test of the craftsman's frames on the scene (slice 39). Unclear: whether the badge test of `tests/view/scene-picture.test.mjs` is red for a list of its own or for the borrowed icon alone.

**Open questions:** none.
