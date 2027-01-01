PASS 76ab191fe05f5ef93d721b5ddf5b144a8145e494

Review of the two merges of `main`, range `bb25ff4f4..76ab191fe`.

## Critical

None.

## Important

None.

## Minor

1. **No permanent test holds the three new conditions in a fight.** `tests/sim/journey-signposts.test.mjs` reads them only between fights, and no other test file joins them with one. The task, "To do" 5, says they work in a fight too, and with `main`'s attacks a fight on a journey now happens. The behaviour is right today (probe 1 below), and the reading in `src/browser/sim/program.ts`, `kindHolds`, takes no context of the fight, so the risk is low. A case beside "a fight keeps the numbers of the tile it began on" in `tests/sim/journey-attacks.test.mjs` would hold it.

## Do the two sides hold together

- **The merge itself.** The first merge has no manual change (`git show --remerge-diff 0ce070aa9` is empty). In the second, product code differs from the automatic merge only in the version number, 56. Both sides' decisions stand whole, D-1510 to D-1513 first, then D-1575 and following.
- **Farthest tile and a fight.** An attack is drawn in the minute of the step onto a new tile and keeps that tile's distance. `reached(run)` in `passMinutes` runs after that, in every path of the minute, so the saved `farthest` is never below the distance of the fight, which `journeyOf` would refuse. Probe 1 loaded every minute of 111 journeys, 93 fights among them, with no refusal.
- **The new conditions in a fight.** A kick guarded by each of the three conditions was carried out exactly where the condition held, in all 93 fights.
- **„Czas do możliwej napaści” beside them.** In one rule with „Jestem w”, „Odległość od obozu” and „Najdalej w tej podróży”, with „Czujność” bought, the rule started in every one of the three programs. D-1511 and the code agree: the tile the character stands on alone.
- **The example in the skill `loop2-play`.** The program with 12 tiles came home from 199 of 200 worlds with attacks on and died in one fight. With 10 tiles it came home from 200 of 200. The text stands beside the new paragraph on attacks and does not contradict it; the two copies of the skill are equal.
- **Older versions.** The document of version 55 equals `WITH_JOURNEY` of `main`'s fixture, and the two documents of version 53 were equal, as the author says. A version 55 game with a fight on a journey is carried too.
- **Crafted input.** 1792 documents, of version 55 and 56, with and without a fight: hostile values in `land`, `away`, the numbers, `tilesToCamp` together with `farthest`, and the new keys on kinds that do not take them. Nothing threw. The strict load took only a land of the data, `away: true` and finite numbers. Every carried game loaded again, and every loaded journey that goes on played five minutes.

## Declined to judge

- Whether 2 % a tile or the quiet of 120 minutes is a good balance: `main`'s numbers, outside this task.
- `farthest` and `tilesToCamp` of a last fight may be any safe whole number in a crafted save: `main`'s rule, by D-386, and no failure follows.
- The taken port in `tests/invariants/test_local_start_access.py`: outside the task, in no file this branch changes.

## Checks

| Check | Result |
| --- | --- |
| `git rev-parse HEAD`, `git status --short` | the given head, clean |
| `git show --remerge-diff` of both merges | read; the large made documents by comparison only |
| Comparison of the documents of 55 and 53 with their sources | both equal |
| `tsc -p tsconfig.sim.json --noEmit false --outDir dist/browser/sim` in the working copy | no errors |
| Probe 1: `node --test tests/sim/zz-probe.test.mjs`, kept as `review-merge-probe.test.mjs` | run twice for the journeys, 25 and 12 worlds for each condition, the second with „Czujność”: pass. The crafted documents: pass, after two faults of my script were corrected |
| Probe 2: `node tests/sim/zz-home.mjs`, kept as `review-merge-home.mjs` | numbers above |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `gh run view 53151356682` | success, attempt 2, on `76ab191fe` |

Both probes stood in `tests/sim/` of a worktree of the head with the simulation built. No test file of the product was run, since CI ran them on this commit.

Not run: a walk in a browser. The author's walk on the merged state had no attack in it and says so; the view of a fight on a journey comes from `main` unchanged, and the probes cover the rules under it.

No check command ran longer than 15 minutes. The handoff asks for none of the invariant tests to be named as changed; `carried-versions`, `saved-game` and `carried-fields-versions` took the new version numbers and lost no check.

## Reaches beyond the dispatch

- `.claude/skills/loop2-play/SKILL.md`: both sides change it.
- D-118, D-142, D-147, D-376, D-1471 in `foundations/decisions.md`: whether a sentence contradicts the other side.
- `src/browser/sim/data/branches-without-number.ts`: which branch opens „Czas do możliwej napaści”.
- `src/browser/sim/rule-faults.ts`, `carried-save.ts`, `carried-closing.ts`: readers of the joined state.

## Working copies

`.runs/review-merge/wt`, a worktree of `76ab191fe`: removed, with its directory.

## Unread material

- `guidelines/testing.md`: read to about its line 127, the rest not.
- `guidelines/coding.md`, `guidelines/coding-simulation-module.md` and `guidelines/styleguide-browser-view.md`: not read whole, only their changes in the range. The merges make no product code of their own beyond the version number.
- D-290, D-305, D-443, D-548, D-988: read as this change's differences, not whole.

## Searches not found or unclear

- No other place naming version 54 or 55 as the current one was found in `src`, `guidelines` and `.claude/skills`.
