PASS dbe2f7e2

# Review of slice 32 — the four picked icons, range bf4a94ca..dbe2f7e2

## Findings

- Critical: none.
- Important: none.
- Minor: none.
- Out of scope: none.

## What was checked against the slice and the foundation

- The four SVG files are byte-identical to the upstream sources at `ICON_SOURCE_COMMIT` (82d948812bfe3f269ef8f731dcdb07b08160edc4) after two edits: the black background path removed and `fill="#fff"` changed to `#f4f4f5`. So the change text "zmienione (bez tła, jasny kolor)" is true of them, and the authors (Delapouite three times, Lorc for `sewing-needle`) match the upstream folders.
- Trust boundary `assets/icons/**`: each file is one `path` in an `svg` root, with no script, `foreignObject`, `on*` attribute or outside reference. The `icon-file-content` test covers the new files (probe below).
- Titles in the data, the credits tests and the four environment facts (`game-icons-flint-spark-title`, `-sparkles-title`, `-stone-wheel-title`, `-sewing-needle-title`) agree. The `icon-credits` *Rests on* already lists the four facts, so rows 34 and 35 need nothing new.
- The flint and the four actions name the new icons. The hatchet keeps `hatchet`, „Napraw” keeps `auto-repair`, both „Zapal” keep `match-tip`, both „Skrzesaj” share `sparkles` (D-291) and give one credit line.
- A search of `foundations`, `guidelines`, `src`, `.claude`, `balance` and `scripts` for the old icons and the "for now" wording found no other place that still states the borrowed icons.
- Test changes only add entries to expected lists; no assertion is weakened or removed.

## Can the tests fail (they were not seen failing first)

Yes. Each probe was made in the review worktree and reverted after it.

| Probe | Test run | Result |
|---|---|---|
| flint back to `hatchet` / "Hatchet icon" | `tests/view/icons.test.mjs` | exit 1, 2 fail |
| „Załataj” back to `auto-repair` | same | exit 1, 12 fail |
| title of the first „Skrzesaj” set to "Match tip icon" | same | exit 1, the file fails as a whole |
| `stone-wheel` credit removed | `tests/view/icon-credits.test.mjs` | exit 1, 1 fail |
| `sparkles` author set to Lorc | same | exit 1, 1 fail |
| `<script>` added to `sewing-needle.svg` | `python -B -m pytest tests/invariants/test_icon_file_content.py -q` | fails, "holds a script element" |

## Declined to judge

- none

## Checks

- `npm test -- tests/view/icon-credits.test.mjs`: exit 0, 3 pass.
- `npm test -- tests/view/icons.test.mjs`: exit 0, 51 pass.
- `npm test -- tests/sim/data.test.mjs`: exit 0, 71 pass.
- `npm test -- tests/view/login-card.test.mjs`: exit 0, 27 pass.
- `python -B -m pytest tests/invariants/test_icon_file_content.py -q` (clean tree): 2 passed, 22 subtests passed.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 0, 0 errors.
- Manual: `curl` of the four sources, the two edits applied with `sed`, `cmp` against `git show dbe2f7e2:assets/icons/<name>.svg`: all four identical.
- Not checked: the icons drawn in a real browser (the slice changes what the player sees only by which icon is drawn; the author opened no browser and gave no walk). The live game-icons.net pages were not re-read; the titles rest on the recorded environment facts. The full gate and the mutation run were not run (handoff; the change is data only).

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/task-cycle/review/SKILL.md`: the method.
- `tests/view/icon-credits.test.mjs`, `tests/view/icons.test.mjs`, `tests/invariants/test_icon_file_content.py`: to judge whether the tests can fail.
- `raw.githubusercontent.com/game-icons/icons` at the pinned commit: to verify the four files against their source.
- Searches named above, including one line of `foundations/decisions.md` (14775, about the hatchet's icon; not affected).

## Working copies

- `.runs/worktrees/review-slice-32` (detached worktree of dbe2f7e2, `node_modules` as a junction to the task worktree's): junction removed first, then the worktree, then pruned. The task worktree's `node_modules` is intact.
- `.runs/review-slice-32/` (downloaded sources): removed.

## Unread material

- none of what the dispatch names: the guideline passages at the ranges it gives, D-27, D-291, both icon invariants and the four facts were read. Of `assets/icons/hatchet.svg` only the first 300 characters were read (its form).

## Searches not found or unclear

- `foundations/environment.md` does not exist; the facts are in `foundations/environment_facts.md`.
