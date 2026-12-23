# Report: first commit, the split of a character into parts

- **Status:** done
- **Commit:** 79135d51abb87277137b945ea0e932a89f65509d (base fe5dce56)
- **Files:** `src/browser/sim/data/figure-parts.ts` +154 −0 (new); `guidelines/coding-content-data.md` +1 −0 (its row)

## What it records

- `FIGURE_PARTS`: farArm, farLeg, nearLeg, torso, head, nearArm, in the usual order back to front, each with its kind and the torso's point it is placed on.
- `PART_KINDS`: for each kind, the point it is placed by, the points it carries, and the common names of its drawings. The comment at each name says what the drawing shows.
- `QuarterTurns`: 0–3, against the clock on a figure facing right. A pixel (x right, y below) of the placing point goes to (y, −x).

| Kind | Placed by | Carries | Drawings |
|---|---|---|---|
| torso | base | neck, nearShoulder, farShoulder, nearHip, farHip | upright, leaning, stooped |
| head | neck | none | level, bowed, raised |
| arm | pivot | hand | straight, slanted, bent, folded |
| leg | pivot | none | straight, ahead, behind, bent |

The limit (4 for a limb, 3 for the torso and the head) is exceeded nowhere.

A held thing is a picture of its own. Its grip pixel belongs to the thing and falls on the arm's `hand`, in any drawing and any turn. It lies just behind its arm, so the closed fist covers the grip.

## Action -> drawings

`a > b` = in turn; `+n` = n quarter turns against the clock. These are possible compositions that test the set, not the movements to be made; tasks 6, 7 and 8 choose those.

| Action | torso | head | near arm | far arm | near leg | far leg |
|---|---|---|---|---|---|---|
| explore | upright | level > raised | bent+1 | slanted > straight | ahead > straight > behind > bent | behind > bent > ahead > straight |
| wander | upright > leaning | level | slanted > slanted+3 | slanted+3 > slanted | ahead > straight > behind > bent | behind > bent > ahead > straight |
| walkTo | leaning | level | bent > slanted+3 | slanted+3 > bent | ahead > straight > behind > bent | behind > bent > ahead > straight |
| walkToCampfire | leaning | level | bent | bent | ahead > straight > behind > bent | behind > bent > ahead > straight |
| gather | leaning > stooped | bowed | slanted > bent | bent > slanted | bent | bent |
| patrol | leaning > stooped | bowed | slanted > bent | bent | bent; walk between: ahead > straight > behind > bent | bent; walk between: behind > bent > ahead > straight |
| drop | leaning > upright | bowed > level | bent > slanted+3 > slanted+1 | straight | ahead | behind |
| craftCampfire | stooped | bowed | slanted > bent | bent > slanted | bent+3 | bent |
| lightCampfire | leaning | bowed | slanted | bent | bent+3 | bent |
| lightItem | upright | level | bent | bent | straight | straight |
| feedCampfire | leaning > stooped | bowed | bent > slanted | bent | bent | bent |
| eat | upright | bowed > level | bent > folded | bent | straight | straight |
| tend | leaning | bowed | folded > bent | bent | bent+3 | bent |
| strike | upright > leaning | level | slanted+2 > slanted+1 > slanted (a thrust: bent > straight+1) | bent | ahead | behind |
| kick | upright | level | bent | slanted+3 | bent > straight+1 > bent | straight |
| dodge | leaning | level | bent | bent | bent > ahead | bent > ahead |
| spark | upright > leaning | level | folded > straight+1 | slanted+3 | ahead | behind |
| gust | upright > leaning | level | bent > straight+1 | bent > straight+1 | ahead | behind |
| gale | upright > leaning | raised > level | straight+2 > slanted+1 | straight+2 > slanted+1 | ahead | behind |
| pressure | leaning | bowed | folded | bent | ahead | behind |
| equip | upright > leaning | bowed | bent > folded (a cap: bent+1; leggings: slanted) | bent > folded (a cap: bent+1; leggings: slanted) | straight | straight |
| craft | leaning | bowed | bent+1 > bent | bent | bent+3 | bent |
| repair | leaning | bowed | bent > folded | bent | bent+3 | bent |
| wrap | upright | bowed > raised | slanted+1 > folded | slanted+1 > folded | straight | straight |
| sense | leaning | bowed > level | slanted | bent | bent+3 | bent |
| renew | upright | bowed | bent | bent > slanted | straight | straight |
| hit | upright, moved back | raised | slanted+1 | slanted | ahead | straight |
| hit held off by a shield | leaning | bowed | bent | bent > straight+1 | ahead | behind |
| death | leaning > stooped > upright+3 | raised > bowed > level+3 | slanted > straight+1 | straight > straight+3 | bent > bent+3 > straight+3 | bent > straight+3 |
| standing | upright | level | straight | straight | straight | straight |

All 26 keys of `ACTIONS` are covered. The rest of the data adds no other act of the character: resources and items are targets of these actions, and creatures strike or dodge themselves. Gathering is one composition for every resource; a thing high on a bush takes `straight+1` or `bent` for the arm in place of `slanted`, with the torso `leaning`.

## Checks

| Command | Exit code |
|---|---|
| `npx prettier --check src/browser/sim/data/figure-parts.ts` | 0 |
| `npx eslint src/browser/sim/data/figure-parts.ts` | 0 |
| `npm run typecheck` | 0 |
| `npm test -- tests/sim/rules.test.mjs` | 0 (6 pass) |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 (6 pass) |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 (2 pass) |
| `node scripts/build.mjs` | 0 |
| `node .runs/task-cycles/ruch-osobno-od-rysunku/reports/parts-coverage.mjs` | 0 (26 actions, 0 problems) |
| `python -B .the-way/elements/common/foundation_check.py` | **1**, 2 errors |

- The two errors of the foundation check: `application-build-drawings` (foundations/invariants.md:531) and `drawings-server-access` (:611) read `test` and no test cites them. This commit changes neither `foundations/` nor a test, so they stand on the base too; I did not run the check on the base itself. It asked for no part map line: `src/browser/sim/**` already claims the new file.
- Not run: the full `npm test` (CI's), and a browser (nothing is drawn).
- No test was added. The file holds constants and types; TypeScript already refuses a part placed on a point the torso does not carry, and a test of the names would only fail on a deliberate change of them. The tests of the task's *To do* 5 will cover the behaviour that reads this file.

## Own-work check

The requirement most likely missed: a common name lacking for some action. `reports/parts-coverage.mjs` holds the table as its input and checks that every action of the built data has a row, every name and turn in it exists, and every drawing is used at least once. It shows that the names cover the table, not that the compositions look right: no drawing exists yet, so nobody has seen them. Reading the table by eye found one wrong turn (the arms of a lying figure pointed up), corrected before the commit; the script could not have caught it.

No behaviour a user sees changes: nothing imports the file yet.

## Choices

- **Names describe the pose, not the action.** Rejected: names such as `strike` or `gather`; each later action would want its own drawing.
- **The arm leans on turns.** `straight` and `slanted` with turns give eight directions of a straight arm. Rejected: a drawing of its own for a raised arm, which would be a fifth. Cost if wrong: a wide sleeve or shading may look odd turned, and a drawing is then added beyond the limit.
- **`behind` is its own drawing of the leg**, since `ahead` stands at less than 45° and no quarter turn gives its reverse.
- **No torso leaning back.** A hit and a dodge use the head `raised`, a shift of the whole figure and the arms. Cost if wrong: a fourth torso drawing.
- **A turn is the part's own.** Turning the torso moves the points it carries and turns no part on them. The spec of task 4 does not say this; its maker should follow it, or a lying figure comes out differently in the two cycles.
- **Every fist is closed.** Rejected: open and closed hands, which would double the arm's drawings.
- **The held thing lies just behind its arm.** The handoff left this open. Cost if wrong: a rule of order in the movement description.
- **`leg.bent` has a level thigh**, for a crouch and kneeling. In a described walk it lifts the knee high; `straight` moved up a pixel is the milder way. Today's walking stays on its sheets.
- **The form of task 4's files is left to it**, as its decision 3 gives; it takes the names of parts, points and drawings from here.

## Other places that state what changed

Searched the guidelines, foundations and README for lists of the data files (by `former-names.ts`, `scene.ts` and `scene-landscape.ts`). Only the table in `guidelines/coding-content-data.md` lists them; changed. No code was taken over.

## Reaches beyond the dispatch

- `src/browser/AGENTS.md`: the instructions ask for it when working in `src/browser/`.
- `gear.ts`, `items.ts`, `resources.ts`, `creatures.ts`, `archetypes.ts`, `skills.ts`, `scene-landscape.ts` in the data directory, in whole or in part: to find every act and held thing.
- `stage-poses.ts` of the three.js trial, read only: which poses its fight used.
- `craftsman-idle.png` and `mage-bend.png`: how today's figures are built.
- `foundations/part_map.md`, searched for `sim/`: which part claims the new file.

## Remaining

- **Working copies:** none made; `.runs/parts-author/` was never created. `reports/parts-coverage.mjs` stays as the input of the check.
- **Unread material:** D-271, D-316 and D-349 were cut at 5000 characters: their rules were read whole, the end of *Verification* or *Rationale* was not. Everything else named was read whole.
- **Searches not found or unclear:** none.
- **Questions:** none.
