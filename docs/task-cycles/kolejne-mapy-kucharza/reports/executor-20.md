# Report: executor of slice 20

- **Status:** done

## Files and commits

- `tests/view/icons.test.mjs` (+5, -0)
- `tests/view/send-lines.test.mjs` (+13, -0)
- Commit `5c020d4e7` "test(browser-view): :white_check_mark: know the two dishes and the two groups in the icon and send card tests" (branch `task/kolejne-mapy-kucharza-s20`)

What changed:

- `icons.test.mjs`: one entry more in `ALLOWED_REPEATS`, "those fed wanderers" with "those fed traders", with the reason that the human chose the present picture for both groups (D-1060).
- `send-lines.test.mjs`: one test more, "no archetype is warned off the hut on the slope or the wrecked wagon": `cannotMakeSentence` is `null` for `elementalMage`, `cook` and `craftsman` on `slopeHut` and `wastelandWreck`. It carries the `decision:` line of D-1331.
- No assertion was changed or removed.

## Checks

Before each test run a loop waited for at least 5 GB of free memory and disk (about 12 GB and 50 GB at each run). One test file at a time.

| Command | Exit | Result |
| --- | --- | --- |
| `python .runs/heavy/heavy.py -- npm ci` | 0 | packages installed |
| `npm test -- tests/view/icons.test.mjs`, with the file as on the base (the data of this branch) | 1 | fails on "one picture has one meaning": `['those fed traders', 'those fed wanderers']` |
| `npm test -- tests/view/icons.test.mjs` | 0 | 47 pass, 0 fail, 0 skipped |
| `npm test -- tests/view/send-lines.test.mjs` | 0 | 16 pass, 0 fail, 0 skipped |
| the same, with `eats` of the traders set for a moment to `{ meat: 50 }` | 1 | the new test fails ("elementalMage on wastelandWreck"); "no other map warns of dressing" fails too |
| the same, after `fed-people.ts` was restored | 0 | passes |
| `npx eslint` on the two files | 0 | |
| `npx prettier --check` on the two files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

Not run: the whole suite and any directory of tests (the handoff forbids it). No command ran longer than 15 minutes. No long measurement is left to the orchestrator.

The failure of `icons.test.mjs` on the base is the one this slice repairs: the traders' shared icon came with an earlier slice.

## Own-work check

- Requirement most at risk: "every icon and sprite the data now name has its file and every file its name". For icons the test "each icon the data and the interface name exists as a file, and each file is named by one of them" passes. For the sprites of those fed I compared the `fed-*.png` names in `src/browser/sim` with the `fed-*.png` files in `assets/sprites/`: the two lists are equal (`diff` exit 0, 12 names).
- Also: "the warning never appears on the two maps" could pass without the new test catching anything; the run with the broken `eats` above shows it does.

## Walk

The slice changes tests only, so it alters no behaviour a user sees.

## Reaches beyond the dispatch

- `src/browser/view/send-lines.ts`, `src/browser/sim/fed.ts`: to see what gives the warning and what the new assertion must call.
- `src/browser/sim/data/map-rows-cook.ts`, the rows `slopeHut` and `wastelandWreck`: map identifiers, and that neither asks for a made or extracted thing, so `null` is the right expectation.
- `foundations/decisions.md`, D-1331 whole (line 13717): the sentence the new test holds.

## Working copies

- `.runs/wt-20/.runs/executor-20/` (full path `.runs/wt-20/.runs/executor-20`): logs, the wait script and saved copies of two files for the base run and the break. Removed.
- `node_modules` and `dist` stay in the worktree as products of `npm ci` and `npm test`.

## Other places that state what changed

Searched the files git tracks, without `.the-way`, for `ALLOWED_REPEATS`, "allowed repeat(s)", "dozwolonych powtórzeń" and "share one/the icon/picture". Found: the list itself and its uses in `tests/view/icons.test.mjs`; `.claude/skills/loop2-scene-art/SKILL.md:741` and its copy `.agents/skills/loop2-scene-art/SKILL.md:741`, which tell to add a repeat to the list and do not enumerate it; `foundations/decisions.md` D-1060 and line 12779, which states another allowed repeat. Nothing else to change. No code was taken over.

## Unread material

none

## Searches not found or unclear

none

## Choices

- The new test asserts `null`, not only the absence of the word "oprawia". Rejected: a match on the words of the warning. Cost if wrong: a later order on one of these maps that gives another warning would need this test changed.
- The three archetypes and the two maps are written out by identifier. Rejected: a loop over `ARCHETYPES`. Cost if wrong: a fourth archetype is not covered until added.
