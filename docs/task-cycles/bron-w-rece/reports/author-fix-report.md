# Author's report of the fix — bron-w-rece, review of the whole change

## Status

`done`

Commit `44483edd` on `task/bron-w-rece`, over `366b6b90`. All six findings are fixed, none is contested.

## Files changed

- `.agents/skills/loop2-scene-art/SKILL.md` +5 −3
- `.claude/skills/loop2-scene-art/SKILL.md` +5 −3
- `foundations/decisions.md` +4 −4
- `guidelines/styleguide-browser-view.md` +1 −1
- `guidelines/testing.md` +2 −1
- `src/browser/sim/data/movements-branches.ts` +8 −9
- `src/browser/sim/data/movements-doings.ts` +11 −12
- `src/browser/sim/data/movements-fight.ts` +9 −10
- `src/browser/sim/data/ready-hands.ts` +11 −8
- `tests/view/figure-pixels.mjs` +1 −1
- `tests/view/hand-piece-words.test.mjs` +1 −1
- `tests/view/scene-fight-clothes.test.mjs` +17 −4
- `tests/view/weapon-hand.test.mjs` +2 −7

## Findings

1. **Blocking, D-930 and the damage in a pocket: fixed.** The sentence now reads "The badge of a weapon kept piece by piece in the main hand gives its damage beside its wear, and the badge of a tool kept piece by piece in a pocket the uses it has left (D-467)." The `decision:` line of `tests/view/hand-piece-words.test.mjs` quotes it. *Verification* of D-930 now names the hatchet in a pocket, which `tests/view/item-badges.test.mjs` already held, and the *Rationale* speaks of the weapon of the main hand. `foundation_check.py`: 0 errors. No code changed, since the code was right.
2. **Minor 1, the spells: fixed.** The test in `tests/view/scene-fight-clothes.test.mjs` goes through the kick and every action of a fight that costs energy of nature, read from `ACTIONS`; today that is `spark`, `gust`, `gale`, `ember` and `frost`, and a spell to come is taken in by itself. It asserts first that the turns of the fight hold the action. The character of the test has the branch that opens „Zawierucha”. Seen failing: with the hand made busy and the poses removed in the built data of `WHIRLS`, `HURLS_FIRE` and `FREEZES`, one at a time, the test failed at `gale`, `ember` and `frost`.
3. **Minor 2, the exception of the craftsman's dying: fixed** in `guidelines/styleguide-browser-view.md` and in both copies of `loop2-scene-art/SKILL.md`, which stay the same byte for byte.
4. **Minor 3, the comma in *Rejected* of D-832: fixed.**
5. **Minor 4, the testing guidelines: fixed.** `tests/ready-hands.test.mjs` stands in *Files* of the integration test and in the list of places.
6. **Minor 5, the repeated names: fixed.** The eight directions of a held thing stand once, exported from `src/browser/sim/data/ready-hands.ts`, and the three files of movements import those they use; their values are the same. `handPoint` uses `turned` of `tests/view/figure-pixels.mjs`.

## Checks

- `node scripts/build.mjs --check` — exit 0; `node scripts/build.mjs` — exit 0.
- `node --test tests/view/scene-fight-clothes.test.mjs` — exit 0; exit 1 in each of the three broken builds above.
- Through the queue, `node --test --test-concurrency=2 "tests/view/*.test.mjs" tests/ready-hands.test.mjs tests/mage-sprites.test.mjs tests/craftsman-sprites.test.mjs` — exit 0, no failure.
- Through the queue, from their own directories: `test_quality_invariants`, `test_function_and_file_size`, `test_cross_part_imports`, `test_simulation_isolation`, `test_simulation_type_check`, `test_node_script_rules`, `test_loop2_scene_art_skill`, `test_tracked_file_private_paths` — exit 0.
- `eslint` on `src/browser/sim/data` and `tests/view` — exit 0; Prettier on the changed files of `src` and `tests` alone, none of Markdown.
- `python -B .the-way/elements/common/foundation_check.py` — 0 errors; `python -B .the-way/instruction-files/check_instructions.py` — 0 error, 0 warn.
- Not run: the full gate, by the handoff; the browser, since nothing the player sees changed.

No check ran longer than 15 minutes.

## Choices

- The shared directions stand in `ready-hands.ts` and not in a file of their own: the three files imported from it already. Rejected: a new file, whose name would fit better, at the price of a new row in the guidelines. Cost if wrong: one move of eight lines.

## Foundation entries

- **D-930** (`row 2`; an entry of its own: `the cycle's`) — EN: the card names the weapon with its damage and wear, a tool of a pocket with the uses it has left, and what is worn by name and place alone. PL: karta podaje broń z obrażeniami i zużyciem, narzędzie z kieszeni z liczbą pozostałych użyć, a rzeczy noszone samą nazwą i miejscem.
- **D-832** (`the cycle's`) — EN: a comma in *Rejected*, no change of meaning. PL: przecinek w odrzuconych sposobach, sens ten sam.

## Other places that state what changed

Searched all tracked files but `.the-way` for "gives its damage beside its wear" and for the names of the directions in `src/browser/sim/data`. Beside the places above, the title of a test in `tests/view/world-goods.test.mjs` says it of a club in the hand, which is true. `WEAPON_AHEAD` in `movements-gathering.ts` is one pose with a shift of its own and stays.

## Working copies

`.runs/author/` of the worktree (output of the checks, two helper scripts), removed.

## Defects left uncorrected

none

## Unread material

none

## Searches not found or unclear

none
