# Handoff — review of the whole change

You are dispatched by the task cycle of the-way; you made none of this change. Method: .the-way/task-cycle/review/SKILL.md (review-change), the review of the whole change, read whole. Select your own foundation and guidelines by the parts of the change.

## Range
- Worktree (read only for tracked files): .. Head b97a905c.
- The change under review is `git diff 1e83181b...b97a905c` (53 files): origin/main 1e83181b is wholly merged, so this diff holds the task's own work and the resolutions of its merges, and none of others' work.
- The task started on fe5dce56 (branch of the drawings page, another task, since merged into main). Merges made on the way: conflicts were resolved in a95edac8 (by the orchestrator; scripts/static-files.mjs, guidelines/testing.md), 0864ae23 (main with the own mage and wolf; judged by the review of slice 16) and b97a905c (main with the resource props; report reports/merge-props-report.md). a95edac8 and b97a905c had no review: judge their resolutions (git show --remerge-diff <sha>).

## Read
- The frozen task, whole: .runs/task-cycles/ruch-osobno-od-rysunku/task.md. The spec: .runs/task-cycles/ruch-osobno-od-rysunku/spec.md. The plan: .runs/task-cycles/ruch-osobno-od-rysunku/plan.md.
- The task document moved no pin of the-way.

## Slices (base..head, review of its own)
| Slice | Range | Own review | Report |
|---|---|---|---|
| parts split | fe5dce56..79135d51 | no | reports/parts-report.md |
| Foundation entries | commit d9e94e4f | no | reports/foundation-report.md |
| 1 | commit 892dda94 | no | reports/slice-1-report.md |
| 2 | 892dda94..18390592 | no | reports/slice-2-report.md |
| 3 | 6176eba4..683e8791 | yes, PASS | reports/review-slice-3-report.md (slice-3-report.md for its walk) |
| 4 | 78ba19ef..8a017129 | yes, PASS | reports/review-slice-4-report.md (slice-4-report.md for its walk) |
| 5 | e7acee11..2173c9a8 | no | reports/slice-5-report.md |
| 6 | 2173c9a8..16859adc | no | reports/slice-6-report.md |
| 7 | 16859adc..82a97b6e | no | reports/slice-7-report.md |
| 8 | 3a327d9e..8fce4f63 | no | reports/slice-8-report.md |
| 9 | no commit (pixel comparison) | no | reports/slice-9-report.md |
| 10 | e8eb76ad..62b081af | yes, FAIL then PASS | reports/review-slice-10-report.md, slice-10-report.md, slice-10-fix-report.md |
| 11 | a95edac8..da0b9f58 | no | reports/slice-11-report.md |
| 12 | 27cbccff..84cfd991 | no | reports/slice-12-report.md |
| 13 | d9e8e0d9..ba8c4f88 | yes, PASS | reports/review-slice-13-report.md, slice-13-report.md (walk) |
| 14 | b8793f85..31d1d0bb | no | reports/slice-14-report.md |
| 15 | 31d1d0bb..5748b0db | no | reports/slice-15-report.md |
| 16 | 0864ae23..f9498375 | yes, PASS | reports/review-slice-16-report.md, slice-16-report.md (walk) |

Mechanical-check mismatches passed on: slices 10, 13 and 16 changed a file outside their Change, each named in its report. Merges between a slice's base and head are others' work.
All report paths are under .runs/task-cycles/ruch-osobno-od-rysunku/.

## Minor and out-of-scope findings of the slice reviews
In review-slice-3-report.md, review-slice-4-report.md, review-slice-10-report.md and review-slice-13-report.md, under their Minor and out-of-scope headings.

## Carried to you
- The reviewer of the spec read guidelines/styleguide-browser-view.md only in the lines on the scene, guidelines/testing.md only in about its first 24000 characters, and not the end of D-316's Rejected. A rule of appearance or of tests from those parts that the change breaks surfaces at your review or nowhere.
- The agent of b97a905c read testing.md in part and not the styleguide nor coding-browser-module.md.
- The agent of slice 14 left AGENTS.md:21 unchanged (it names "a picture or an effect", not a movement), since it did not take an agent's message as leave to edit an instruction file.

## Run
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/review-whole-report.md. Your directory for working copies: .runs/review-whole/.
- No operation that cannot be undone. Screenshots are already in the screenshots repository.
- Memory is scarce: tests at most 3 processes at once, never the full gate (CI runs it); a browser only if a finding needs it, one at a time, with at least 6 GB free, closed at once. the three.js trial copy beside the repository is read only.
