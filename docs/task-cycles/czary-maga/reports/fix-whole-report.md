# Report of the fix of the review of the whole change — task `czary-maga`

**Status:** done with concerns

Base of the fix: `407cbdb14dc248d433965173be949778578e4974`. Head: `af247462`. Branch `task/czary-maga`, worktree `the task's worktree`, `.the-way` at `45802dc2` (unchanged).

## Commits

| Commit | What |
|---|---|
| `44c583bf` | fix: I-1 — the glow drawn of squares of one scene pixel on the grid of the mage's frame; the styleguide's scene paragraph says so |
| `455a7205` | docs: M-a (comment of `scene-otulina.tsx`, and the stale header sentence of its test) and M-c (sources of the three glow tokens) |
| `8d198498` | test: M-h, M-i, M-j (simulation part) |
| `497da751` | test: M-d, M-e, M-j (saved-game part) — new file `tests/sim/saved-game-spells-cast.test.mjs`, the documents of three test files given the branches the stricter load now needs, the new file in `tap.testFiles` |
| `3225eaac` | fix: M-d, M-e — the load's new refusals; `wrapMost` in `spells.ts` |
| `606cb552` | style: Prettier 3.9.10's output alone for my glow mask lines, my M-i test line, and `tests/view/scene-otulina.test.mjs` (unformatted since slice 16, see "Problems") |
| `af247462` | chore: `606cb552` named in `.git-blame-ignore-revs` |

Files changed (added / removed lines, base to head): `.git-blame-ignore-revs` +3/−0; `guidelines/styleguide-browser-view.md` +10/−7; `src/browser/run-screen.css` +151/−35; `src/browser/sim/saved-game.ts` +58/−51; `src/browser/sim/spells.ts` +19/−7; `src/browser/tokens.css` +3/−3; `src/browser/view/scene-otulina.tsx` +5/−4; `stryker.config.json` +1/−0; `tests/sim/combat-spells.test.mjs` +23/−0; `tests/sim/otulina.test.mjs` +21/−0; `tests/sim/saved-game-spells-cast.test.mjs` +287/−0 (new); `tests/sim/saved-game-spells.test.mjs` +42/−16; `tests/sim/saved-game.test.mjs` +43/−18; `tests/view/combat-line-spells.test.mjs` +10/−4; `tests/view/scene-otulina.test.mjs` +13/−4.

## Each finding

### I-1 — fixed (way (a), D-271 unchanged)

- What changed: `src/browser/run-screen.css`, the rule `.scene-mage:has(~ .scene-otulina)::before`.
  - The smooth `radial-gradient` is gone. The glow is two bands of one colour, a core and a rim. Each band is a stepped ellipse. A scene pixel belongs to a band when its middle lies inside that band's ellipse. The core has 60 % of the rim's half-axes, the ratio the gradient used.
  - Each band is a union of rectangles of whole scene pixels, centred in the glow's box, one per row width. Each rectangle is one `mask` layer, and the layers are stacked bottom-up:
    - the rim's rectangles, added;
    - one layer that keeps the rim's share of the core's opacity (`--scene-otulina-glow-rim-opacity / --scene-otulina-glow-core-opacity`), by `intersect`;
    - the core's rectangles, added.
  - The box is filled with the token colour at the core's opacity. On screen the core stands at the core's opacity and the rest of the rim at the rim's, as before. No token value changed.
- Where it lies, in the 64 × 64 mage frame:
  - Standing: a box of 51 × 56 px, columns 7–57, rows 20–75. The figure spans columns 20–44, so the glow reaches 13 px past each side and 12 px above the head and below the feet. A mage facing left is mirrored, so its box starts one pixel to the left.
  - Lying after a death: a box of 68 × 40 px, columns 9–76 (−13 to 54 when facing left), rows 36–75.
  - The old standing ellipse was 52 wide around a half-pixel middle (column 32.5), so it could not stand on the grid. 51 is the width that is exactly 13 px past each side of a 25 px figure.
- The element and its role are kept: `.scene-otulina` stands while Otulina lasts. The glow stays a lasting state of the scene, with no animation and no pack picture.
- The styleguide paragraph (`guidelines/styleguide-browser-view.md:1568-1592`) now describes the stepped bands on the grid, like the frost (D-271, D-372). It no longer says „eliptyczne pierścienie … w granicach D-271”.
- Check: the built game in Chromium (Playwright CLI 0.1.22), `https://127.0.0.1:58592` from `npm run local`, Windows 11, device pixel ratio 1.
  - For each state, a shot of `.scene` with the glow and one with the mage's `::before` hidden. `fix-whole-analyse-grid.mjs` compares each pair pixel by pixel (results in `fix-whole-grid-672.txt`, `fix-whole-grid-336.txt` and `fix-whole-still.txt`).
  - At 672 × 304 (scene element at `top: 100.78`, so its blocks start at screen row 1):
    - every changed screen pixel lies in a 2 × 2 block that changed whole;
    - 0 changed scene pixels lie outside the expected staircase, at the sticks, the moss, the clearing (both facings), the lying mage (both facings) and a paused combat;
    - 4–8 blocks per shot hold two colours one level apart (97 vs 98 of 255; `fix-whole-mixed.mjs` lists them). That is rounding in the blend, not an edge.
  - At 336 × 152 (window 600 px wide): 0 mixed and 0 outside, for the sticks, the paused sticks and the lying mage facing left.
  - The running combat shots count 737 changed pixels "outside". Those are frames of the scuffle cloud and the wolf that changed between the two shots. With the run paused (`combat-672-paused`) or under reduced motion (`combat-672-still`) the count is 0.
  - In the browser: computed `animation-name: none`; the composite list reads `add…, intersect, add…` with 27 layers standing and 25 lying (the probe output in this session).

### M-a — fixed

- `src/browser/view/scene-otulina.tsx:1-8` now says what the element is: the mark, standing after the mage, with no look and no place of its own. The glow is the mage's own `::before`, drawn only while this element stands (`.scene-mage:has(~ .scene-otulina)`). "The next slice" is gone.
- The test header of `tests/view/scene-otulina.test.mjs` had the same stale "Its look is the next slice's". I rewrote that one sentence. The test passes: `node scripts/test-node-file.mjs tests/view/scene-otulina.test.mjs` exit 0, 5 pass.

### M-c — fixed, with one gap the rule cannot close (for the human)

`src/browser/tokens.css:111-113`. Each `Source:` now gives what the rule "Every value with its source" asks for:
- **Who chose and when:** the agent's choice, left to it by task czary-maga (To do 11, Q4), on 2026-11-30.
- **Threshold:** none of D-42 bounds these values. D-271 gives a least ratio for the frost alone, and D-415 leaves the glow's colour against the ground and the prop to the human.
- **Where each value was read from:**
  - The colour was read from this file, `src/browser/tokens.css`: it is the value of `scene-tint-warm`, which is Mariusz's choice from the preview of the values of appearance, 2026-11-11, variant A.
  - The two opacities were read from no place: neither loop's page, nor its code, nor its palette was read for them, and no preview of Mariusz's gave them.

The gap: the rule's list of source kinds (`guidelines/styleguide-browser-view.md:490-533`) has no kind for "read from no place, chosen by viewing the built game". The list is "ustalone z Mariuszem" (settled with Mariusz), so I did not add a kind myself. The values themselves were not changed (`src/browser/AGENTS.md`: a changed value needs its source settled with the human). The invariant test passes: `python -B scripts/test.py tests/invariants/test_design_token_sources.py` exit 0.

### M-d — fixed: both refusals added; each loads the game's own states

`src/browser/sim/saved-game.ts`:
- **`wrap(value, skills)`:** a timed Otulina is read up to `wrapMost(skills).minutes`, which is 60 plus 20 per bought rank of „Dłuższa otulina”. A lasting one is read up to `wrapMost(skills).blows`, the blows of „Druga skóra”, 0 when it is not bought. So a character without „Druga skóra” cannot hold blows. `skills` are the skills of the map run's character, at both places: the map run, and the result of its last combat.
  - `wrapMost` is a new export of `src/browser/sim/spells.ts`. `castWrap` now uses it too, so the load reads exactly the numbers the game casts.
  - The data-wide `WRAP_MINUTES_MOST`, `WRAP_BLOWS_MOST` and `BRANCH_EFFECTS` are removed. A per-character bound never exceeds them.
- **`exchanges`:** a turn the creature lost stands only in an encounter holding a turn whose character action takes turns. That is decided by the data (`losesTurns`), which today means „Zawierucha”.
- **Why no state the game writes is refused:**
  - Code: a map run keeps the skills of its start (`purchaseOpen` and `buyBranch` in `skills.ts`; D-200). `castWrap` gives exactly `wrapMost` and is refused while Otulina lasts. `wrapMinute` only lowers minutes. `Fight.lostTurns` starts at 0 in each `resolveCombat`, and only `castInCombat` of a `losesTurns` spell sets it.
  - Test: `tests/sim/saved-game-spells-cast.test.mjs`, with states made by `createCharacter`, `buyBranch`, `send`, `advanceMinutes` and `resolveCombat`. Otul cast at 0, 1 and 2 ranks of „Dłuższa otulina” (60, 80, 100 minutes) and with „Druga skóra” (3 blows, still 3 after minutes 6–8) all load back. So does a gale fight with lost turns, and a kick-only fight.
  - Probe (`fix-whole-probe-played.mjs`, output `fix-whole-probe-played.txt`):
    - set-up: 5 mages × 3 programs × 3 map runs, up to 900 minutes each, saved and loaded after every game minute;
    - result: 17 657 saves, 0 refused;
    - what the runs held: 7 018 states with an Otulina of blows, 8 764 with one of minutes, 80 flights, and 2 states with lost turns. That last number is thin; the composed test covers the case directly.
- **Crafted cases refused as `shape`:**
  - the cast minutes + 1, at each place (61, 81 and 101 for 0, 1 and 2 ranks);
  - 1 and 3 blows with no „Druga skóra”, at each place;
  - 4 blows with „Druga skóra”;
  - blows for a mage holding a branch of another tree („Zawierucha”);
  - each cast of „Zawierucha” turned into a kick, or into no action;
  - a lost turn written into a kick-only fight.

### M-e — fixed for the turns the finding names

`characterAction` now refuses damage other than 0 in a turn of a combat spell whose data give no damage (`isCombatSpell && combatDamage(action, null) === null`): „Podmuch” and „Zawierucha”. The game writes 0 there (`castInCombat` returns `damage: 0` for a flight and for lost turns; `combat.ts:216`). The game's gust flight and gale fight load back. Damage of 6 or 0.5 in either is refused.

„Iskra” is not compared with its data's damage: see Choice 4.

### M-h — fixed

`tests/sim/combat-spells.test.mjs`, „with „Druga skóra” an encounter that ends right after the third bite leaves no Otulina”. The set-up: „Iskra” of one rank deals 8, so the wolf (24) falls in turn 3, right after its third bite. The test asserts three strikes, `creatureDefeated` and `wrap === null`.

Against the mutant `left.blows >= 1` (StrykerJS-style, with `// @ts-nocheck` and `tsc -p tsconfig.browser.json`): 8 pass, 1 fail (this case). On the real code: 9 pass. Both lines are in `fix-whole-mutants.txt`.

### M-i — fixed

`tests/sim/otulina.test.mjs`, „with „Druga skóra” and a branch of another tree bought, „Otul” gives an Otulina of 3 blows in the form of blows, and the minutes keep it so”. The mage holds „Druga skóra” and one rank of „Mocniejsza iskra”.

The finding's example, „Dłuższa otulina” beside „Druga skóra”, cannot be bought. The tree of Otulina has 3 points (thresholds 5/15/35) and „Druga skóra” costs 3 (`data/skills.ts:99`, `:368`). So the test uses a branch of another tree; the mutant breaks on any other bought branch.

Against the mutant `true &&` at `lastingBlows`: 13 pass, 1 fail. On the real code: 14 pass.

### M-j — fixed

- The same test asserts the raw shape `{ kind: "lasting", blowsLeft: 3 }` right after the landing (`castWrap`) and 45 minutes later (`wrapMinute`). Mutants `kind: ""` at the old lines 55 and 78: each 13 pass, 1 fail. These were run on the code before `wrapMost`; the `kind: "lasting"` literal of `castWrap` is unchanged by that refactor.
- `tests/sim/saved-game-spells-cast.test.mjs` saves and loads the Otulina of „Druga skóra” that the game cast. A document with `kind: ""` would be refused, so that test fails too.

### M-k — contested, with evidence

- The existing case `tests/sim/sense-renew.test.mjs:109` already tells the tie from its reverse. Its tiles 2 and 5 are both one step away, and it expects the earlier one. With the reverse comparator `b.place - a.place` it fails (9 pass, 1 fail; `fix-whole-mutants.txt`).
- The mutant the finding names, `a.place + b.place`, is equivalent on this engine; no test can kill it:
  - **Why:** `Array.prototype.sort` in V8 calls the comparator with the later item first, and the list is built in place order. For a tie both `a.place - b.place` and `a.place + b.place` are then positive.
  - **Probe** (`fix-whole-probe-tie-sort.mjs`, Node v24.17.0):
    - 20 000 lists of 2 to 400 items: 0 ordered differently;
    - 22 707 504 comparator calls: every one had the later item first.
  - **With the real file:** the mutant passes (10 pass).
- So no test was added. The tie rule's missing sentence in the foundation is M-b, for the return step.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run build` (after each change; last after `af247462`) | 0 | — |
| `node scripts/test-node-file.mjs tests/sim/saved-game-spells-cast.test.mjs`, **failing run against the load of the base** (`saved-game.ts` of `407cbdb1` built in place, then restored; `fix-whole-cast-before.txt`) | 1 | 0 pass, 3 fail, each at its first refusal: "0 ranks of „Dłuższa otulina”: 61 minutes in the map run", "each cast of „Zawierucha” a kick", "„Zawierucha” with 6 damage"; the game's own states loaded before each |
| same, after `3225eaac` | 0 | 3 pass |
| `node scripts/test-node-file.mjs` on 45 files (list and counts in `fix-whole-focused-node.txt`): `tests/sim/{saved-game-spells-cast, saved-game-spells, saved-game, saved-game-pieces, previous-programs, catch-up, content-revision, death, discovery, judging-record, loop-record, loop, pressure, program-list, team, weapon-wear, spells-data, spells-actions, spells-discovery, otulina, sense-renew, combat-spells, rozblysk, combat, encounters, acceptance, first-map-balance, new-account-first-pass}`, `tests/view/{combat-line-spells, scene-otulina, body-row-otulina, account-screen, end-question, end-window-game, game-saver, judging-cache-page, login-card-focus, owner-panel, previous-save, scene-picture, scene, trip, uncaught-failure}`, `tests/balance/agreement.test.mjs`, `tests/account-api.test.mjs` | 0 each | all pass |
| the same, rerun after the formatting commit for the 11 files touched | 0 each | all pass |
| Mutants M-h, M-i, M-j ×2, M-k ×2 (above; `fix-whole-mutants.txt`) | — | as stated per finding |
| `python -B scripts/test.py tests/quality/test_quality_invariants.py`, first run | 1 | `test_prettier_source_format`: `src/browser/run-screen.css` (my new mask lines) and `tests/view/scene-otulina.test.mjs` (unformatted at the base too) |
| same, after `606cb552` | 0 | 8 tests OK |
| `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` (after `git add` of the new file) | 0 | OK |
| `python -B scripts/test.py tests/quality/test_node_test_selection.py` | 0 | OK |
| `python -B scripts/test.py tests/quality/test_function_and_file_size.py` | 0 | OK |
| `python -B scripts/test.py tests/invariants/test_browser_view_token_values.py` | 0 | OK |
| `python -B scripts/test.py tests/invariants/test_design_token_sources.py` | 0 | OK |
| `python -B scripts/test.py tests/invariants/test_design_token_contrast.py` | 0 | OK |
| `python -B scripts/test.py tests/invariants/test_program_closed_lists.py` | 0 | OK |
| `python -B scripts/test.py tests/invariants/test_character_team.py` | 0 | OK |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings, 110 info |

Not run:
- the full gate (`npm test`, `python -B scripts/test.py` with no file), which the handoff forbids;
- StrykerJS over the changed simulation files: that is the reviewer's run (`guidelines/testing.md`, "Mutation testing"). I ran the six named mutants by hand instead.
- Firefox and Edge: not opened.

## Own-work check

The requirement this fix most likely breaks is D-386: "the game never writes a saved game state that its own load discards". The new refusals compare the document with the character's skills and with the turns, and a missed path would discard a player's whole save.

The check:
- the composed tests of `tests/sim/saved-game-spells-cast.test.mjs`;
- the play probe `fix-whole-probe-played.mjs`: 17 657 saves after every game minute of 45 map runs, for 5 mages (no branch; „Dłuższa otulina” ×2; „Druga skóra”; „Druga skóra” + „Zawierucha” + „Rozbłysk”; „Zawierucha” alone) and 3 programs casting „Otul”, „Zawierucha”, „Iskra”, „Podmuch”, kick and explore, on Las and Las — głębiej, with deaths and completions settled;
- the 45 focused test files.

What it showed: 0 refusals. The probe reached only 2 states holding lost turns, so the lost-turn path rests mainly on the composed test (a real `resolveCombat` with „Zawierucha” bought).

## Look of the glow (`ui_check.md`; checks of `.claude/skills/loop2-scene-art/SKILL.md`)

Composed state: `fix-whole-compose-otulina.mjs`, the game's own functions, with a 60-minute Otulina on Skraj lasu. It loads under the new rules. It was sent by the page's save request (`fix-whole-load.sh`) and shot by `fix-whole-shoot.sh` and `fix-whole-shoot.js`. States:
- the sticks and the moss (gathering), the clearing, and a combat with the wolf;
- facing left, and the lying mage in both facings, forced by setting `data-facing` and `data-standing="dead"` in the page, as slice 17 did. A composed death of cold is not used.

1. **Scale.** The box is 51 × 56 scene pixels standing (13 px past the 25-px figure's sides, 12 above and below) and 68 × 40 lying. That is the same reach as slice 17, one pixel narrower. A scene pixel is 2 × 2 screen px at 672 × 304 and 1 px at 336 × 152.
2. **Colour against the ground and the prop.** Same colour and opacities as slice 17. Measured on still shots (reduced motion; `fix-whole-still.txt`), contrast of each glow pixel against the same pixel without the glow:

   | Shot | Band, over | Pixels | Median contrast | Range |
   |---|---|---|---|---|
   | sticks | rim, ground | 1 116 | 1.08 | — |
   | sticks | core, ground | 342 | 1.18 | — |
   | sticks | core, sticks | 36 | 1.46 | 1.18–3.97 |
   | sticks | rim, sticks | 145 | 1.22 | — |
   | combat | core, wolf box | 88 | 1.18 | — |
   | combat | rim, wolf box | 282 | 1.08 | — |

   No threshold decides (D-415); this is for the human.
3. **What covers it.** Unchanged from slice 17. The figure covers the middle. The badge covers part of the upper rim (32 × ~36 screen px). The glow lies over the wolf's snout in combat, and under the scuffle cloud, the flying icon and the tint. The pause greys it.

Motion: none. The glow appears and goes with the element; computed `animation-name: none`.

Screenshots shown to the human: repository `github.com/mariusznazar/screenshots`, branch `loop2/czary-maga`, commit `5b95b9b93b3d4c4a7cb00d0ccd64e7a8a91cf8b7`. They show the scene only, no account.

- ![The stepped glow of Otulina at the sticks, scene 672 × 304](https://github.com/mariusznazar/screenshots/blob/5b95b9b93b3d4c4a7cb00d0ccd64e7a8a91cf8b7/loop2/czary-maga/otulina-glow-stair-stick-672.png?raw=true)
- ![The same glow, a crop scaled 4×, showing the staircase of whole scene pixels](https://github.com/mariusznazar/screenshots/blob/5b95b9b93b3d4c4a7cb00d0ccd64e7a8a91cf8b7/loop2/czary-maga/otulina-glow-stair-stick-672-zoom4.png?raw=true)
- ![The stepped glow in a combat with the wolf, 672 × 304](https://github.com/mariusznazar/screenshots/blob/5b95b9b93b3d4c4a7cb00d0ccd64e7a8a91cf8b7/loop2/czary-maga/otulina-glow-stair-combat-672.png?raw=true)
- ![The stepped glow at the sticks, scene 336 × 152](https://github.com/mariusznazar/screenshots/blob/5b95b9b93b3d4c4a7cb00d0ccd64e7a8a91cf8b7/loop2/czary-maga/otulina-glow-stair-stick-336.png?raw=true)
- ![The stepped glow round the lying mage, facing left (standing forced in the page)](https://github.com/mariusznazar/screenshots/blob/5b95b9b93b3d4c4a7cb00d0ccd64e7a8a91cf8b7/loop2/czary-maga/otulina-glow-stair-dead-left-672.png?raw=true)

Not checked:
- the glow during a walk: it is the walking element's pseudo-element, as before;
- a real death, discovery or completion (forced attributes stand in);
- the phone layout with touch: the scene was shot at a 600 px window only, which gives the 336 size;
- Firefox, Edge and Safari: `mask` with per-layer `intersect` was seen in Chromium alone;
- a frost over the glow.

Walk (`walkthrough.md`): the fix of a review's findings makes no walk (WAY-406). The look check above stands in for `ui_check.md`.

## Reaches beyond the handoff

- **D-144**, read in part (`foundations/decisions.md`, its heading to its fourth paragraph). Reason: to quote its sentence in a `decision:` line of the new test.
- **The code of `src/browser/sim/skills.ts`:** `skillProgress`, `purchaseOpen`, `buyBranch`. Reason: to confirm that a map run keeps its starting skills, and that the tree of Otulina gives 3 points.
- **The code of `src/browser/sim/combat.ts`:** `creatureTurn`, `characterTurn`, `combatTurn`, `resolveCombat`. Reason: to confirm how lost turns and spell damage are recorded.
- **The code of `src/browser/sim/program.ts`:** `combatDamage`. Reason: the new damage check rests on it.
- **The data of `src/browser/sim/data/skills.ts`:** the trees and branches of the spells. Reason: the per-character bounds come from them.
- **The data of `src/browser/sim/data/scene.ts`:** the mage's places. Reason: to place the glow's box on the grid.
- **`tests/sim/saved-game.test.mjs`, from 1570 to 1700 and from 2330 to 2390.** Reason: its document of version 15 held a lasting Otulina and a lost turn that the new load refuses.
- **`tests/view/combat-line-spells.test.mjs`, from 20 to 270.** Reason: the same.
- **`tests/sim/sense-renew.test.mjs`, from 26 to 140.** Reason: M-k.
- **`.claude/skills/loop2-play/SKILL.md`, whole.** Reason: to run the game and push the screenshots.
- **`.the-way/task-cycle/change/ui_check.md` and `walkthrough.md`.** Reason: named in decision 1 of the handoff.
- **Slice 17's and slice 23's scripts and the rest of slice 17's report** in `reports/` (`executor-17-report.md:90-200`). Reason: named in the handoff as material to reuse.
- **`.github/workflows/deploy.yml`, from 1 to 25.** Reason: to check that version 15 has reached no server before I changed the test document of version 15 without a version raise. It deploys from `main` only.
- **`.git-blame-ignore-revs`.** Reason: the rule "Reformatting commits" of `guidelines/coding.md`.
- **`tests/quality/eslint-size-rules.mjs`, the thresholds.** Reason: to decide whether the new tests go into a new file.

## Working copies

- `.runs/fix-whole/` held the scripts, the shots, the outputs, the clone `.runs\fix-whole\screenshots` of `github.com/mariusznazar/screenshots` and the start's log. I removed it with `rm -rf` by that full path.
- `.playwright-cli/` held the CLI's working files of session `fixwhole`, all from this session. I removed it by that full path after `playwright-cli -s=fixwhole close`. `npm run local:stop` said "Local starts stopped: 1".
- The start's database under `.runs/local-start/` stays, as `loop2-play` says it does.
- No worktree was made.
- Kept beside this report in `reports/`, with the prefix `fix-whole-`:
  - scripts: `glow-css.mjs` (it generated the mask lines), `staircase.mjs`, `analyse-grid.mjs`, `analyse-colour.mjs`, `mixed.mjs`, `compose-otulina.mjs`, `load.sh`, `shoot.sh`, `shoot.js`;
  - probes with their output: `probe-tie-sort.mjs` and `.txt`, `probe-played.mjs` and `.txt`;
  - outputs: `grid-672.txt`, `grid-336.txt`, `still.txt`, `colour.txt`, `mutants.txt`, `cast-before.txt`, `focused-node.txt`.
- Remainder: none. `git status --short` is empty.

## Unread material

- `foundations/decisions.md` D-206, D-221 and D-25: read whole. D-141, D-58, D-386, D-316, D-317, D-271, D-372 and D-415: read whole.
- Guidelines: all read whole, as the handoff names them:
  - `guidelines/coding.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `coding-browser-module.md`, `testing.md` and `src/browser/AGENTS.md`;
  - `guidelines/styleguide-browser-view.md`, read whole in five parts.
- Code named: `src/browser/run-screen.css` read from 978 to 1630 only. That covers the scene's rules and the frost. Not read: the rules before the scene and the motion rules after 1630, which the glow does not touch.
- `src/browser/sim/saved-game.ts` read from 800 to 1130 and from 1315 to 1450, plus the imports. Not read: the rest, which the change does not touch.
- `.runs/task-cycles/czary-maga/task.md` and `spec.md`: not read. No finding needed a passage of them. The handoff's decisions and the findings carried what the fix needed.

## Searches not found or unclear

- **A kind of source for a design-token value "read from no place, chosen by viewing the built game"**, in `guidelines/styleguide-browser-view.md:490-533`: not found (M-c).
- **A way to tell `a.place + b.place` from `a.place - b.place` by a test:** none on V8, by the probe (M-k).
- **The finding M-i's example, „Dłuższa otulina” bought with „Druga skóra”:** unreachable by the points of the tree. Used a branch of another tree instead.
- **Whether a saved game of version 15 exists anywhere:** `deploy.yml` deploys `main` only, and version 15 exists only on `task/czary-maga`. Local starts of the cycle's agents hold such saves in `.runs/local-start/`. I take those as no server.

## Choices, with the way rejected and the cost if wrong

1. **The stepped glow as mask layers on the mage's `::before`, alone in CSS.**
   - Rejected: drawing the bands as React elements (row-runs) inside the mage element from `scene-otulina.tsx`. That needs `scene.tsx` to move `SceneOtulina` into the mage and change the order `tests/view/scene-otulina.test.mjs` holds. It also adds dozens of elements while Otulina lasts.
   - The mage's frame is a fixed 64 × 64 box, so a scene pixel is a fixed share of it. No TypeScript value is needed, unlike the frost's `--pixel-x`.
   - Cost if wrong: about 52 mask lines of CSS that only the generator `fix-whole-glow-css.mjs` reproduces. It also relies on per-layer `intersect` in `mask`, which only Chromium was seen to support.
2. **The rim drawn at the core's opacity multiplied by the rim's share, `intersect`, in place of two separately coloured layers.**
   - Rejected: two pseudo-elements stacked. Their core would compound to 1 − 0.4 × 0.7 = 0.72 in place of 0.6, or need a new token value, which `src/browser/AGENTS.md` forbids without the human.
   - Cost if wrong: if the rim's opacity token is ever above the core's, the share exceeds 100 % and the rim shows at the core's opacity.
3. **The standing box 51 px wide in place of 52.** This is the only width centred on the 25-px figure that keeps 13 px on each side. Cost: the glow is one scene pixel narrower than the human saw in slice 17.
4. **„Iskra”'s damage not compared with its data.**
   - Rejected: requiring 6 + 2 per rank. `guidelines/coding-saved-game.md:127` keeps the load from comparing a piece's numbers with the data's range, "bo zmiana … w danych odrzuciłaby egzemplarze, które gra sama zrobiła (D-472, D-386)". A retune of „Iskra” would likewise discard every save whose last combat holds an „Iskra” turn.
   - M-e names „Podmuch” and „Zawierucha” only. Their zero damage comes from the absence of a damage effect in the data, not from a tunable number.
   - Cost if wrong: a crafted „Iskra” with any damage of its range still loads. Only the player's own record would be affected.
5. **The lost-turn check is "the encounter holds a „Zawierucha”", not its position or count.**
   - This is what the handoff names.
   - Rejected: also requiring the cast in an earlier turn, or the same turn with „Rozbłysk", and at most 2 lost turns after each cast. A wrong positional rule would refuse a game-made state.
   - Cost: a crafted lost turn placed before the cast still loads.
6. **The new tests in a new file**, `tests/sim/saved-game-spells-cast.test.mjs`, added to `tap.testFiles`.
   - Rejected: adding them to `saved-game-spells.test.mjs`, which is 955 lines and near the 800-code-line threshold of D-425.
   - The new file sits after `saved-game-spells.test.mjs`, the order the list uses for `saved-game` before `saved-game-pieces`. `test_mutation_test_selection.py` passes.
7. **The test documents of version 15 changed without raising the version**, in `tests/sim/saved-game.test.mjs` (`OLA_FLARE_SKILLS`, `LOST_TURN`, trees), `tests/sim/saved-game-spells.test.mjs` (`documentWithSpells` and its users) and `tests/view/combat-line-spells.test.mjs`.
   - The cause is the stricter load, not a shape change, so the guideline's version rule does not ask for a raise. Version 15 has reached no server either.
   - The comment over `DOCUMENT` says so, as `coding-saved-game.md` asks for that exception.
   - The two positional assertions on the Understanding's last trees (`saved-game.test.mjs` „Opatrywanie…” and „Wytwarzanie…” cases) follow the added tree `gustSpell`. The cause is the requirement: a rank needs its tree in the Understanding.
8. **Practice written into the team's character in the composed states**, the ranks then bought with `buyBranch`.
   - Rejected: earning the practice by play, which takes hours of game minutes for each test.
   - Cost: the practice itself is no state the game reached by play in the test. Everything the new checks read — the ranks, the Otulina and the turns — comes from the game's functions.
9. **Formatting commit `606cb552` plus its `.git-blame-ignore-revs` entry.**
   - Rejected: folding the formatting into the fix commits, which mixes reformatting with change ("Reformatting commits").
   - It includes `tests/view/scene-otulina.test.mjs`, which was already unformatted at the base (slice 16, `9e0e960e`). That made `test_prettier_source_format` fail for the task.

## Problems as observed

- **Prettier.** At the base, `tests/view/scene-otulina.test.mjs` was not in Prettier's format (`git show 407cbdb1:… | prettier --stdin-filepath …` differs in two places). So `test_prettier_source_format` failed for the task before this fix. The review did not run it. Fixed in `606cb552`.
- **Guidelines this fix makes incomplete.** I did not change them: they are not in my Change. For the return step:
  - `guidelines/coding-saved-game.md:127` still describes the Otulina's bounds as the most the data give (100, 3). Since the load now refuses more ("Wolno odmówić więcej"), that sentence is true but no longer complete. It does not name the lost turn's tie to „Zawierucha” or the zero damage of „Podmuch” and „Zawierucha” either.
  - The trust-boundary row of `src/browser/sim/saved-game.ts` in `guidelines/testing.md:176` does not list the three cases of `tests/sim/saved-game-spells-cast.test.mjs`.
- **D-58 *Verification*** says „Druga skóra” Otulina "breaking at its third blow". The new combat case holds that and the field still says "no test holds yet": part of M-f, for the return step.
- **The look check rests on forced attributes** for the lying mage. A composed death is not used, and slice 17 found its death of cold refused by the load. I did not search for the cause; a guess is the settlement fields of the death.

## Concerns for the orchestrator and the human

1. The glow's look changed: stepped edges, and one pixel narrower standing. By D-415 the human judges its colour against the prop and what covers it, from the screenshots above.
2. M-c: the token rule has no source kind for opacities "read from no place". Whether to add such a kind, or to ask Mariusz for the two values, is the human's call. Until then the two comments say plainly that no place was read.
3. M-k is contested: the named mutant is equivalent on V8. The existing test already rejects the reversed tie rule.
