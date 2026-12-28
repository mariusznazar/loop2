PASS f307f03d62ea162d32e14170d162f38eaafdf888

# Review of slice 4, range 198624f2..f307f03d

No blocking finding. The new file `assets/icons/chef-toque.svg` holds one `svg` and one `path`, with no script, handler, `href`, `url()`, DOCTYPE or entity. Its path data is that of `delapouite/chef-toque.svg` at commit 82d94881 of game-icons/icons; the refinement copy is byte-identical to that upstream file (`cmp`). So concern 4 of the executor is closed: the comments of `src/browser/view/credits.ts` stay true. Credit, author, page and title agree with `foundations/environment_facts.md` (`game-icons-chef-toque-title`). The archetype's name, word, energy flag, eight predispositions, revelation and place before the craftsman agree with task items 1, 2 and 4 and with D-541. `passedOverWords` in `carried-programs.ts` (the saved-game side) still picks the craftsman, since the cook teaches no skill the mage lacks.

## Minor

**M1. The move of the fibre's far place to -14 cuts figures at the left edge of the scene.** `src/browser/sim/data/scene.ts`, `SCENE_PROPS.fiber.across`. Measured on the ready frames, pixels left of column 0 at -14 and at the base value -12:

| Character | Frames | At -14 | At -12 |
| --- | --- | --- | --- |
| mage, no gear | death, frame 4 | 4 pixels | none |
| craftsman, no gear | death, frame 5 | 10 pixels | none |
| cook, no gear | death, frame 5 | 7 pixels | none |
| cook, „hideCarrier” | run, all 6 frames | 3 pixels each | none |
| cook, „hideCarrier” | death, frames 0-2 and 5 | 33, 22, 22, 7 | 8, 3, 3, none |

- A player can see the mage's and the craftsman's cut today: one image of a death at the far side of the fibre. The cook's cuts are not reachable until a map places it.
- The comment this change edits says the place is far enough right "for the whole character to keep clear of the frame's edge, also as it runs across"; for the cook with a carrier that is false. The comment of `tests/view/layout-rules.mjs` ("starts at column 2") is false for it too, since it starts at column -1.
- The tests do not see it: the running test of `tests/view/scene-props.test.mjs` dresses no carrier, and no test covers the death frames there.
- The gathering images themselves (D-364, "the whole figure in the frame") are not cut, with or without the carrier.
- Graded Minor by the effect: a few pixels at the frame's edge in a rare image. Ways out: accept it and correct the two comments, or keep -12 and draw the cook's torso or carrier narrower (the materials are outside this slice).
- Probes: `reports/review-slice-4-probe-cut.mjs` (output `.txt` beside it) and `reports/review-slice-4-probe-patrol.mjs` (output `.txt`); run each with `node` from a directory two levels under the worktree.

**M2. Two comments say every figure lies within the envelope 20 to 44, which the cook does not.**
- `src/browser/view/scene-archetype.ts:5`: "the envelope of columns `SCENE_FIGHT.mageFigure`, which the figure of every archetype lies within". This is false after this change, and neither the diff nor the report's list of places names it.
- `src/browser/sim/data/scene.ts:210-212`: the sentence says the envelope "holds each character standing" and then in brackets that the cook reaches past it.

**M3. The new tests hold requirements that the foundation does not carry.** `tests/sim/archetypes.test.mjs:64-99` expects the order of the three archetypes, the name „Kucharz”, the word and the eight predispositions of the cook. These come from task item 1; a search of `foundations/decisions.md` found no entry with the list, the name or the order (D-175 holds the missing nature energy, D-541 the revelation). `guidelines/testing.md`, "Where the expected value comes from": a requirement a test needs goes into the foundation first. The craftsman's list in the same file stands the same way, so this is for the return step's entries, not a fault of the values.

## Out of scope

- `beside()` in `scene-archetype.ts:54-55` sets `fits` from `mageFigure.left` = 20. A met cook placed on the left could be cut by up to 4 columns while `fits` says true. No map places the cook yet; this belongs to the slice that walks its meeting (slice 7). Read from the code and the frame extents (cook standing 16 to 46), not run in a scene.

## Declined to judge

- The cook's figure and clothes as drawings, the scarf on tilted heads and the lantern: the handoff says the human accepted the first and the others are redrawn elsewhere.
- `SCENE_GLOWS.cook`, not looked at by anyone: the cook casts no spell, so the game cannot show it (outside the task).
- `cook` left out of `CHARACTERS` in `tests/mage-sprites.test.mjs` (open finding M3 of slice 3's review): outside this slice; `tests/cook-sprites.test.mjs` holds the standing cook to columns 16-47.
- "both characters" and like wording in `.claude/skills/loop2-scene-art/SKILL.md`, its copy in `.agents/`, `guidelines/testing.md` and test comments: documentation outside the slice's *Change*; the report names them.
- `scene-pictures.test.mjs` and `icons.test.mjs` failing: the first stands on the base by the report, the second is announced by the Goal; neither doubted nor rerun.

## Judged and accepted

- The edits outside *Change* (register of identifiers, content tripwire, `mage-sprites` list, the landscape wall widths, the comment of `layout-rules.mjs`) follow from the data. The wall tests keep their rule at the new edge.
- The new tests of `archetypes.test.mjs` state expected values from the task, not from the code. No invariant test changed. No code made only to pass a test.
- The walk's judgment (two changes a player sees: the credits line and the fibre's far place) agrees with the change.

## Checks

One script through `heavy.py` in the reviewed worktree (15.7 GB free; it writes only ignored build output):

| Command | Exit |
| --- | --- |
| `npm run typecheck` | 0 |
| `node --test --test-concurrency=2` of `tests/sim/archetypes`, `tests/ready-hands`, `view/scene-figure`, `view/worn-coverage`, `view/weapon-hand`, `view/icon-credits`, `sim/former-names`, `sim/content-identifiers`, `view/scene-props`, `view/scene-landscape`, `view/scene-fight-places`, `tests/mage-sprites`, `sim/archetype-reason` (all `.test.mjs`) | 0 (202 of 202) |
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 (2 tests) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `npm test -- tests/quality/test_function_and_file_size.py`, through `heavy.py` in a second run | 0 (2 tests) |

Also: the probes above and a measurement of standing columns and rows with every weapon and a full dress (mage 20-44, cook 16-46, craftsman 20-46), which agrees with the new comment on the screen Postać. `.the-way` stands on the pinned commit. Not run: the full suite (CI is the gate), the Docker tests of `loop2-container-icons` (unverified, not in the slice's checks), a browser walk. No command ran over 15 minutes.

## Reaches beyond the dispatch

- D-364, D-372, D-539, D-541 in `foundations/decisions.md`, whole: the failing prop rule, the frame and the archetype's arrival.
- `foundations/environment_facts.md`, the title fact: the credit's title.
- `scene-archetype.ts`, `carried-programs.ts`, `scene-props.test.mjs`, `layout-rules.mjs`, `credits.ts`: callers and tests of the changed data.
- One request to raw.githubusercontent.com for the public icon file at the pinned commit: its provenance.

## Working copies

`.runs/review-slice-4/` of the worktree (probes, check script and log, the downloaded `dl/upstream.svg`): removed. The probes and their outputs are kept in `reports/`.

## Unread material

None of the guideline files of the slice's *Read*: `guidelines/coding.md`, `testing.md`, `coding-simulation-module.md` and `coding-content-data.md` whole, the styleguide at lines 340-410 (it concerns `tokens.css`, which the change does not touch). `coding-simulation-module.md` reaches no file of this diff. Of the other material: task items from `task.md`, `assets/icons/anvil.svg` by its first and last bytes.

## Searches not found or unclear

No decision or invariant states the envelope of columns 20 to 44; it stands in code and test comments only.
