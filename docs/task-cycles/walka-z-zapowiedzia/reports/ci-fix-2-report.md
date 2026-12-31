# Report: ci-fix-2

**Status:** done

## Failing tests, cause and fix (all three: the test expected the old state, no product code changed)

| Test | Cause | Fix |
|---|---|---|
| `tests/sim/fox.test.mjs:57` | 99bf0a9e9 (chronicle) removed the creature field `rules` and added `defenceWords` | the literal drops `rules` and holds `defenceWords: "się nie broni"`; the title and the comment above it no longer speak of a rule |
| `tests/sim/data.test.mjs`, records of wolf, bear, fox | the same | the three literals drop `rules` and hold their `defenceWords` |
| `tests/view/scene-timeline-effects.test.mjs:424` | the signs of the announced blow and of the defence (D-1243) are things drawn behind the character (`scene-fight-shown.ts`, `fightShown`), so `things.at(-2)` is a sign, not the wolf | the case asserts that the wolf is drawn and, as before, that the character is the last thing (above the wolf) |

In the third case the assertion on a fixed position was replaced by presence of the wolf plus the character last; the order "character above the wolf" is still held.

Commit: 3108c59eb. Files: `tests/sim/data.test.mjs` +3 -9, `tests/sim/fox.test.mjs` +3 -3, `tests/view/scene-timeline-effects.test.mjs` +2 -1.

## Checks

- Before the fix, `node --test --test-concurrency=2 <file>` on each of the three files: 1, 3 and 1 failures (the five named), on the `dist/` then present.
- `python .runs/heavy/heavy.py -- npm run build`: exit 0.
- After the build, `node --test --test-concurrency=2 tests/sim/fox.test.mjs tests/sim/data.test.mjs tests/view/scene-timeline-effects.test.mjs`: 124 pass, 0 fail.
- `prettier --check` and `eslint` on the three files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 8 errors. None names one of the three files. Those seen are quotes of D-147, D-290, D-833 and D-379 in other files of `tests/view/`, and they stayed untouched.
- Not run: the full gate (CI on the request).

## Own-work check

Requirement: the records of the creatures are still held whole, the words of the defence included. The three literals compare with `deepStrictEqual` through `withoutPinnedWords`, which does not remove `defenceWords`, so a changed or missing word fails the case.

## Other

- Walk: none, the fix of a review's findings reports none.
- Other places that state what changed: searched `keeps one rule`, `CREATURES.<id>.rules` and `creature.rules` in `src`, `tests`, `scripts`, `balance`, `foundations`; no match.
- Working copies: `.runs/ci-fix-2/` held an edit script and the output of the foundation check; removed.
- Defects left uncorrected: the foundation check errors above, in files outside these three.
- Choice made: `defenceWords` is pinned in the data literals, not stripped by `withoutPinnedWords`; rejected: stripping it, which would leave the data tests silent about the words.
- Reach beyond the dispatch: `guidelines/testing.md`, `src/browser/sim/data/creatures.ts`, `src/browser/view/scene-fight-shown.ts`, D-1240 and D-1243, to find the cause.
- Unread material: `task.md` not opened; `plan.md` searched only.
- Searches not found or unclear: none.
