PASS 113c3891

# Review of the fix of Slice 13 (8d357980..113c3891)

## Findings of the review it answers

1. **Important — three tests of `tests/sim/spells-data.test.mjs` fail: fixed.**
   - The file's 16 tests pass on 113c3891.
   - Each new expectation agrees with the decision read on its own, not only with the data. Czary `wrap, sense, summon, renew, greatRenewal` and `throwWeapon` after `strike`, `kickPaw` after `kick`: D-290, second paragraph. Thresholds 500, 710 and 220, 325: D-495, last paragraph. `renewSpell.grownBy` with `greatRenewal`: D-773 ("One finished „Wielka odnowa” gives one practice of „Rzucanie czaru Odnowa”").
   - No assertion is weakened: every one is still a full equality. No file under `src/` changed, so nothing in the product was bent to a test (WAY-409).

## Findings in the fix diff

### Critical, Important

None.

### Minor

1. `tests/sim/spells-data.test.mjs`, the test "the combat spells stand in Żywność i walka ..." (starting at line 173). Its `// decision:` comment quotes only the first paragraph of D-290, whose list for „Żywność i walka” holds neither „Rzuć” nor „Kopnij w łapę”, while the expectation now holds both. They rest on the second paragraph of D-290. The quote is still verbatim in D-290, but read alone it contradicts the assertion under it. The Czary test (line 156) likewise quotes the opening sentence alone. No guideline requires the comment (D-82), so nothing blocks.
2. `foundations/decisions.md`, D-290 *Verification*: "For the places of the five actions and of the condition that branches open and for the columns of the cells of a pick, which no test holds yet". After this fix the data order of „Przywołaj”, „Wielka odnowa”, „Rzuć” and „Kopnij w łapę” is held by the two tests. The sentence stays true for „Rozbierz — ognisko” in this file, the condition, the columns and the rule panel. D-495 *Verification* ("For the two amounts more of the seven skills ... which no test holds yet") is likewise now held for the two spell trees; `tests/sim/great-renewal.test.mjs:283` already held 220 and 325 before the fix. The effect is only that an agent compares by hand what a test also checks. It can be corrected where the cycle updates *Verification* lines.

## Declined to judge

- `SKILLS.senseSpell.grownBy` (with `summon`) is not asserted by this file: it was not asserted before the fix either, and no finding asked for it.

## Checks

| Check | Result |
|---|---|
| `node --test --test-concurrency=2 tests/sim/spells-data.test.mjs` (8.6 GB free) | exit 0, 16 pass, 0 fail |
| `node_modules/.bin/prettier --check tests/sim/spells-data.test.mjs` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `git rev-parse HEAD`; `.the-way` head against its gitlink | 113c3891; both 49639a42 |

The test ran against the existing `dist/` (built 08:03, after the commit 8d357980 of 08:01; the fix changes nothing under `src/`). No new build was run. Not run: the whole gate (the handoff leaves it to CI), mutation testing (a test-only change), no browser.

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-290, D-495, D-773 read whole: to check each new expected value.
- `reports/review-13-report.md` and `reports/review-13-handoff.md`: named by the handoff.
- A search of `tests/**/*.mjs` for the new actions and amounts: to see what else holds them.

## Working copies

None made; `.runs/review-13b/` was not created.

## Unread material

Of the selection in `review-13-handoff.md`: `guidelines/testing.md` and `guidelines/coding.md` read whole. Not read: `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `guidelines/coding-content-data.md`, `src/browser/AGENTS.md`, D-27 and the two icon invariants — the fix changes one test file and reaches none of them.

## Searches not found or unclear

A search of `guidelines/` for a rule on the `// decision:` comment of a test found none beyond D-82 in `guidelines/testing.md`.
