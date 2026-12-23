# Cycle record — Ruch osobno od rysunku

- Task source: the task's note in the author's backlog, ready for cycle, updated 2026-12-23, sha256 38ebfc5773a6
- Task relation: plan item: plan_projektu_5_loop2.md — ruch-osobno-od-rysunku
- Product repository: mariusznazar/loop2
- Process pin: `49639a422dcbe4d2b8e4b1ed68c20b922b8250ad`
- Target branch and base: main; base fe5dce56 (head of task/strona-przegladu-rysunkow, by the human's instruction at start; that task merges first)
- Task branch: task/ruch-osobno-od-rysunku
- Status: request open

## Instructions of the human at start
Strongest model allowed: opus. New decisions D-710..D-719. Node tests may run in the background, one run at a time; no full gate locally, CI on the request suffices. Memory is scarce: one browser at a time, only with at least 6 GB free, closed at once. loop2-wt/proba-threejs is read only. Questions go to the session "Pętla /doradca-dnia". First step: the split into parts in its own commit, its number sent to loop2-mag-i-wilk-wdrozenie.

## Two questions at start
- Trust boundary: no
- Irreversible operation: no

## Spec and execution route
- Open design choice at start: how a movement is described in the data (parts composed or frames), how the scene composes the figure, how the held thing is turned, when the arm pictures load (the task's Questions carried to cycle) — a spec is written after the first commit
- Reserved choice: none
- Execution route and reason: planned slices; after the reviewed spec the change spans new data, new view modules, the stage, hand-drawn arms of two characters, the drawings page, tests and skill docs, more than one agent holds
- Author:
- Strongest class: session 1: asked opus, the probe worked on claude-opus-5-6; fixed: claude-opus-5-6
- Plan: 14 slices, every one fits (slice 6 by ranges of a test file)
- Discarded attempt: none
- Slices returned too large: none
- Agent waiting: native completion notification
- Whole-change review: reports/review-whole-report.md, range 1e83181b...b97a905c
- Review rounds:
  - spec `reports/spec-findings.md`: the spec review failed with 5 findings; the designer revised and the reviewer passed the revision
  - review `reports/review-slice-3-report.md`, PASS: slice 3, range 6176eba4..683e8791
  - review `reports/review-slice-4-report.md`, PASS: slice 4, range 78ba19ef..8a017129
  - findings `reports/review-slice-10-findings.md`, contradiction yes: slice 10, its row of Slices holds the range, the reviews and the fix
  - review `reports/review-slice-13-report.md`, PASS: slice 13, range d9e8e0d9..ba8c4f88
  - findings `reports/review-whole-findings.md`, contradiction no: the whole change, range 1e83181b...b97a905c, PASS with 7 Minor; fix a78a7668 of Minor 1-4 and 7, its review PASS with 1 new Minor
  - review `reports/review-slice-16-report.md`, PASS: slice 16, range 0864ae23..f9498375
  - review `reports/review-slice-17-report.md`, PASS: slice 17, range 0d7c7c87..79e8d2f5
  - review `reports/review-return-report.md`, PASS: the return step, range 79e8d2f5..94a5853f
- Weakest-point checks:

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries | ec7115de | the-way-stage, strongest, claude-opus-5-6 | none | | | judged by the whole-change review |
| 1 | 3f2c62c4 | same, claude-sonnet-5-6 | none | 892dda94 | clean tree, range non-empty, files equal Change, report complete | judged by the whole-change review |
| 2 | 892dda94 | strongest, claude-opus-5-6 | none | 18390592 | clean tree, range non-empty, files equal Change, report complete | judged by the whole-change review |
| 3 | 6176eba4 | strongest, claude-opus-5-6 | trust boundary assets/sprites | 683e8791 | clean tree, range non-empty, files equal Change, report complete | PASS reports/review-slice-3-report.md, 3 Minor kept for the whole-change review |
| 4 | 78ba19ef | strongest, claude-opus-5-6 | trust boundary assets/sprites | 8a017129 | clean tree, range non-empty, files equal Change, report complete | PASS reports/review-slice-4-report.md, 1 Minor kept for the whole-change review |
| 5 | e7acee11 | same, claude-sonnet-5-6 | none | 2173c9a8 | clean tree, range non-empty, files equal Change, report complete | judged by the whole-change review |
| 6 | 2173c9a8 | same, claude-sonnet-5-6 | none | 16859adc | clean tree, range non-empty, files equal Change, report complete | judged by the whole-change review |
| 7 | 16859adc | strongest, claude-opus-5-6 | none | 82a97b6e | clean tree, range non-empty, files equal Change, report complete; two stale places given to slice 14 | judged by the whole-change review |
| 8 | 3a327d9e | cheaper, claude-sonnet-5-6 | none | 8fce4f63 | clean tree, range non-empty, files equal Change, report complete | judged by the whole-change review |
| 9 | 8fce4f63 | same, claude-sonnet-5-6 | none | no commit | 0 differing pixels in 720 comparisons (31 after a redraw), report complete | judged by the whole-change review |
| 10 | e8eb76ad | cheaper, claude-sonnet-5-6 | trust boundary scripts/drawings.mjs | 62b081af | clean tree; guidelines/testing.md changed outside Change because sent back | FAIL (1 Important, D-273), fix 62b081af, PASS; 2 Minor kept; out of scope: stylesheet, font and icon copies cut a name at # |
| 11 | a95edac8 | same, claude-sonnet-5-6 | none | da0b9f58 | clean tree, files equal Change; size test fails on tests/png-check.test.mjs of task 2 (also at its head); two repeats moved to a new slice 15 | judged by the whole-change review |
| 12 | 27cbccff | cheaper, claude-sonnet-5-6 | none | 84cfd991 | clean tree, files equal Change; one repeat added to slice 15 | judged by the whole-change review |
| 13 | d9e8e0d9 | strongest, claude-opus-5-6 | trust boundary assets/sprites and the page's pictures | ba8c4f88 | clean tree; movement-rows.ts changed outside Change (adaptation, reported) | review of the slice PASS, 3 Minor |
| 14 | b8793f85 | cheaper, claude-sonnet-5-6 | none | 31d1d0bb | clean tree; parts-coverage 26 actions, 0 problems; AGENTS.md:21 left for the human (request) | judged by the whole-change review |
| 15 | 31d1d0bb | cheaper, claude-sonnet-5-6 | none | 5748b0db | clean tree | judged by the whole-change review |
| 16 | 5748b0db | strongest, claude-opus-5-6 | trust boundary assets/sprites and scripts/mage-sprites.mjs | f9498375 | clean tree; trial-movement.ts changed outside Change (reported) | review of the slice PASS, no findings |
| 17 | a78a7668 | strongest, claude-opus-5-6 | trust boundary assets/sprites and scripts | 79e8d2f5 | clean tree; report complete | review of the slice PASS, 1 Minor |

## Events
| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| start | setup | orchestrator, claude-sonnet-5-6 | plan_member.md: plan item depends on task 1, done; definition fingerprint 6bef9e63 matches sha256 b08713b34bcd of the definition | - | worktree created from fe5dce56; remove_merged_worktrees --apply --target main exit 0 |
| start | model probe 1 | the-way-stage, claude-opus-5-6 | answer ready | ready | strongest class fixed |
| 1 | parts commit | the-way-stage, asked for opus | reports/parts-handoff.md, make-change | reports/parts-report.md | dispatched |
| 1 | parts commit returned | the-way-stage, claude-opus-5-6 (asked) | fe5dce56..79135d51 | reports/parts-report.md | done, 79135d51; focused checks pass, foundation_check exit 1 with 2 errors on invariants this commit does not touch; number sent to loop2-mag-i-wilk-wdrozenie and the advisor |
| 2 | spec | the-way-stage, asked for opus | reports/spec-handoff.md, write-spec | reports/spec-report.md, spec.md | dispatched |
| 3 | spec returned | the-way-stage, asked for opus | - | reports/spec-report.md, spec.md | done, open choices settled in spec |
| 4 | spec review | the-way-stage, asked for opus | reports/spec-review-handoff.md | reports/spec-review-report.md | dispatched |
| 5 | spec review returned | the-way-stage, asked for opus | - | reports/spec-review-report.md | FAIL, 5 findings; spec kept as spec-reviewed.md |
| 6 | spec revision | designer resumed | reports/spec-handoff.md, reports/spec-findings.md | spec.md | dispatched |
| 7 | spec revision returned, review of the revision | designer and reviewer resumed, asked for opus | reports/spec-findings.md | reports/spec-review-report.md | PASS |
| 8 | merge of task 2's new commits | orchestrator | 042656b2, by the human's instruction | merge commit | the page now exists on the branch; next the plan |
| 9 | plan | the-way-stage, asked for opus | reports/plan-handoff.md, plan-task | reports/plan-report.md, plan.md, plan-size.md | dispatched |
| 10 | plan returned and reviewed | the-way-stage (asked opus); orchestrator | - | reports/plan-report.md, plan.md, plan-size.md | 14 slices; orchestrator changed the gate of slices 10-14 (task 2's commits on its branch, not its merge to main) and added D-322 to slice 7; size script exit 0; go-ahead provisional |
| 11 | foundation entries | the-way-stage, asked for opus | reports/foundation-handoff.md, make-change | reports/foundation-report.md | dispatched |
| 12 | foundation entries returned | the-way-stage (asked opus) | - | reports/foundation-report.md | done, d9e94e4f; D-710, D-711 new; D-18, D-317, D-271, D-550 changed |
| 13 | merge of task 2's new commit | orchestrator | c61989b7 | 3f2c62c4 | no conflict |
| 14 | slice 1 | the-way-stage, asked for sonnet (same) | reports/slice-1-handoff.md, make-change, base 3f2c62c4 | reports/slice-1-report.md | dispatched |
| 15 | slice 1 returned | the-way-stage (asked sonnet) | - | reports/slice-1-report.md | done, 892dda94 |
| 16 | slice 2 | the-way-stage, asked for opus (strongest) | reports/slice-2-handoff.md, base 892dda94 | reports/slice-2-report.md | dispatched |
| 17 | slice 2 returned | the-way-stage (asked opus) | - | reports/slice-2-report.md | done, 18390592 |
| 18 | merge of task 2's new commit | orchestrator | aa46bc12 | 6176eba4 | no conflict |
| 19 | slice 3 | the-way-stage, asked for opus (strongest) | reports/slice-3-handoff.md, base 6176eba4 | reports/slice-3-report.md | dispatched |
| 20 | slice 3 returned | the-way-stage (asked opus) | - | reports/slice-3-report.md | done, 683e8791 |
| 21 | review of slice 3 | the-way-stage, asked for opus | reports/review-slice-3-handoff.md, review-change, 6176eba4..683e8791 | reports/review-slice-3-report.md | dispatched |
| 22 | review of slice 3 returned | the-way-stage (asked opus) | - | reports/review-slice-3-report.md | PASS, 3 Minor |
| 23 | merge of task 2's new commits | orchestrator | 084de9ab | 78ba19ef | no conflict |
| 24 | slice 4 | the-way-stage, asked for opus (strongest) | reports/slice-4-handoff.md, base 78ba19ef | reports/slice-4-report.md | dispatched |
| 25 | slice 4 returned | the-way-stage (asked opus) | - | reports/slice-4-report.md | done, 8a017129 |
| 26 | review of slice 4 | the-way-stage, asked for opus | reports/review-slice-4-handoff.md, 78ba19ef..8a017129 | reports/review-slice-4-report.md | dispatched |
| 27 | review of slice 4 returned | the-way-stage (asked opus) | - | reports/review-slice-4-report.md | PASS, 1 Minor |
| 28 | merge of task 2's new commits | orchestrator | 3f86c583 | e7acee11 | no conflict |
| 29 | slice 5 | the-way-stage, asked for sonnet (same) | reports/slice-5-handoff.md, base e7acee11 | reports/slice-5-report.md | dispatched |
| 30 | slice 5 returned | the-way-stage (asked sonnet) | - | reports/slice-5-report.md | done, 2173c9a8 |
| 31 | slice 6 | the-way-stage, asked for sonnet (same) | reports/slice-6-handoff.md, base 2173c9a8 | reports/slice-6-report.md | dispatched |
| 32 | slice 6 returned | the-way-stage (asked sonnet) | - | reports/slice-6-report.md | done, 16859adc |
| 33 | slice 7 | the-way-stage, asked for opus (strongest) | reports/slice-7-handoff.md, base 16859adc | reports/slice-7-report.md | dispatched |
| 34 | slice 7 returned | the-way-stage (asked opus) | - | reports/slice-7-report.md | done, 82a97b6e; stale places added to slice 14 |
| 35 | merge of task 2's new commits | orchestrator | 624ad982 | 3a327d9e | no conflict |
| 36 | slice 8 | the-way-stage, asked for sonnet | reports/slice-8-handoff.md, base 3a327d9e | reports/slice-8-report.md | dispatched |
| 37 | slice 8 returned | the-way-stage (asked sonnet) | - | reports/slice-8-report.md | done, 8fce4f63 |
| 38 | slice 9, pixel comparison | the-way-stage, asked for sonnet | reports/slice-9-handoff.md, base 8fce4f63 | reports/slice-9-report.md | dispatched |
| 39 | slice 9 returned | the-way-stage (asked sonnet) | - | reports/slice-9-report.md | 0 differing pixels in 720 comparisons, 31 after a redraw; no commit |
| 40 | merge of task 2's branch with origin/main in it | orchestrator | 2f25e091 | e8eb76ad | no conflict; npm ci; 305 focused view tests pass |
| 41 | slice 10 | the-way-stage, asked for sonnet | reports/slice-10-handoff.md, base e8eb76ad | reports/slice-10-report.md | dispatched |
| 42 | slice 10 returned, sent back for one place | the-way-stage (asked sonnet) | - | reports/slice-10-report.md | done, 68387f7a |
| 43 | review of slice 10 | the-way-stage, asked for opus | reports/review-slice-10-handoff.md, e8eb76ad..68387f7a | reports/review-slice-10-report.md | dispatched |
| 44 | review of slice 10 returned | the-way-stage (asked opus) | - | reports/review-slice-10-report.md | FAIL, 1 Important (D-273), 2 Minor |
| 45 | fix of slice 10 | executor resumed, asked for sonnet | reports/review-slice-10-findings.md | reports/slice-10-fix-report.md | dispatched |
| 46 | fix of slice 10 and its review | executor and reviewer resumed | reports/review-slice-10-findings.md | reports/slice-10-fix-report.md, review-slice-10-report.md | PASS at 62b081af |
| 47 | merge of task 2's branch, conflicts in scripts/static-files.mjs and guidelines/testing.md resolved by the orchestrator | orchestrator | 421a741f | a95edac8 | both sides kept (folder named *.png refused inside checkPictureFiles); 500 focused view tests and the two invariant tests pass; the whole-change review checks the merge |
| 48 | slice 11 | the-way-stage, asked for sonnet | reports/slice-11-handoff.md, base a95edac8 | reports/slice-11-report.md | dispatched |
| 49 | slice 11 returned | the-way-stage (asked sonnet) | - | reports/slice-11-report.md | done, da0b9f58; slice 15 added for two repeats; png-check size failure reported to task 2's session |
| 50 | merge of task 2's newest commits | orchestrator | 5615d270 | 27cbccff | no conflict |
| 51 | slice 12 | the-way-stage, asked for sonnet | reports/slice-12-handoff.md, base 27cbccff | reports/slice-12-report.md | dispatched |
| 52 | slice 12 returned | the-way-stage (asked sonnet) | - | reports/slice-12-report.md | done, 84cfd991; repeat added to slice 15 |
| 53 | merge of task 2's fix of the size failure | orchestrator | 17807d78 | d9e8e0d9 | no conflict |
| 54 | slice 13 | the-way-stage, asked for opus (strongest) | reports/slice-13-handoff.md, base d9e8e0d9 | reports/slice-13-report.md | dispatched |
| 55 | order with tasks 4 and 5, agreed with their sessions | orchestrator | messages | - | whoever merges second moves the new mage or craftsman by this description; task 4's mage is in assets/sprite-sources/mage/ (parts.json, layers) and the game gets only joined sheets, so a parts file in assets/sprites/ is needed then; check the order at the request |
| 56 | slice 13 returned | the-way-stage (asked opus) | - | reports/slice-13-report.md | done with concerns, ba8c4f88; six screenshots in the screenshots repository |
| 57 | merge of main with task 2 | orchestrator | 443308b8 | b8793f85 | no conflict |
| 58 | review of slice 13 | the-way-stage, asked for opus | reports/review-slice-13-handoff.md, d9e8e0d9..ba8c4f88 | reports/review-slice-13-report.md | dispatched |
| 59 | review of slice 13 returned | the-way-stage (asked opus) | - | reports/review-slice-13-report.md | PASS, 3 Minor |
| 60 | slice 14 | the-way-stage, asked for sonnet | reports/slice-14-handoff.md, base b8793f85 | reports/slice-14-report.md | dispatched |
| 61 | slice 14 returned, sent back for AGENTS.md, which its agent left for the human | the-way-stage (asked sonnet) | - | reports/slice-14-report.md | 31d1d0bb |
| 62 | slice 15 | the-way-stage, asked for sonnet | reports/slice-15-handoff.md, base 31d1d0bb | reports/slice-15-report.md | dispatched |
| 63 | slice 15 returned | the-way-stage (asked sonnet) | - | reports/slice-15-report.md | 5748b0db |
| 64 | main holds task 4's mage, so this branch moves it: slice 16 added | orchestrator | advisor session's message | plan.md | added |
| 65 | slice 16 | the-way-stage, asked for opus (strongest) | reports/slice-16-handoff.md, base 5748b0db | reports/slice-16-report.md | dispatched |
| 66 | slice 16 returned | the-way-stage (asked opus) | - | reports/slice-16-report.md | done, merge 0864ae23 and f9498375; 0 differing pixels against origin/main |
| 67 | review of slice 16 | the-way-stage, asked for opus | reports/review-slice-16-handoff.md, 0864ae23..f9498375 | reports/review-slice-16-report.md | dispatched |
| 68 | review of slice 16 returned | the-way-stage (asked opus) | - | reports/review-slice-16-report.md | PASS, no findings |
| 69 | merge of origin/main with task rekwizyty, five conflicts | the-way-stage, asked for opus | reports/merge-props-handoff.md, 1e83181b | reports/merge-props-report.md | dispatched |
| 70 | merge of main with task rekwizyty returned | the-way-stage (asked opus) | - | reports/merge-props-report.md | done, b97a905c; 0 of 1976 comparisons differ |
| 71 | review of the whole change | the-way-stage, asked for opus | reports/review-whole-handoff.md | reports/review-whole-report.md | dispatched |
| 72 | review of the whole change returned | the-way-stage (asked opus) | - | reports/review-whole-report.md | PASS, 7 Minor, 1 out of scope |
| 73 | fix of the Minor findings 1-4 and 7 | the-way-stage, asked for sonnet (orchestrator's class) | reports/fix-whole-handoff.md, reports/review-whole-findings.md, base b97a905c | reports/fix-whole-report.md | dispatched |
| 74 | fix of the Minor findings returned | the-way-stage (asked sonnet) | - | reports/fix-whole-report.md | done, a78a7668; 1 defect left uncorrected |
| 75 | review of the fix | reviewer of the whole change resumed | b97a905c..a78a7668 | reports/review-whole-report.md | dispatched |
| 76 | main holds task 5's craftsman: slice 17 added, by the advisor's answer that the request holds mage 2 and craftsman 3 | the-way-stage, asked for opus | reports/slice-17-handoff.md, base a78a7668 | reports/slice-17-report.md | dispatched |
| 77 | review of the fix returned | the-way-stage (asked opus) | - | reports/review-whole-report.md, Review of the fix | PASS a78a7668, 1 new Minor |
| 78 | slice 17 returned | the-way-stage (asked opus) | - | reports/slice-17-report.md | done, merge 0d7c7c87 and 79e8d2f5; 0 of 752 pixel comparisons differ |
| 79 | review of slice 17 | the-way-stage, asked for opus | reports/review-slice-17-handoff.md, 0d7c7c87..79e8d2f5 | reports/review-slice-17-report.md | dispatched |
| 80 | review of slice 17 returned | the-way-stage (asked opus) | - | reports/review-slice-17-report.md | PASS, 1 Minor for the request's list |
| 81 | return step | the-way-stage, asked for sonnet (orchestrator's class) | reports/return-handoff.md, base 79e8d2f5 | reports/return-report.md | dispatched |
| 82 | return step returned | the-way-stage (asked sonnet) | - | reports/return-report.md | done, 94a5853f |
| 83 | review of the return step | the-way-stage, asked for opus | reports/review-return-handoff.md, 79e8d2f5..94a5853f | reports/review-return-report.md | dispatched |
| 84 | review of the return step returned | the-way-stage (asked opus) | - | reports/review-return-report.md | PASS, 1 Minor |
| 85 | request opened as a draft | orchestrator | request.md, request_check 0, private_paths 0 | https://github.com/mariusznazar/loop2/pull/246 | next the record |

## Questions and autonomous choices
| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q1 | The task asks for the split commit first; the method puts a spec before code | the split and the names of the drawings are committed before the spec | task To do 1; human's instruction at start | spec first: task 4's drawing waits | the spec amends the data file | parts commit |
| Q2 | Task 4's spec proposes a split | adopted, plus common names of the drawings | task-4 spec decisions 2-3; advisor's message | own split | two splits to reconcile | parts commit |
| Q3 | figure.json for a variant of the drawings page (spec decision 9) | left out | task To do 4 asks for a labelled gap only; step 6: never widen the task | keep it: task 4's mage seen in the trial before the choice | task 4 adds it when it merges | spec revision |
| Q4 | the spec reviewer read the styleguide and testing guidelines in part, and the end of D-316's Rejected not at all | carried to the reviewer of the whole change | spec-review-report.md, Unread material | resume the reviewer | a rule of appearance or of tests surfaces at the change's review | whole-change review |
| Q5 | slices 10-14 waited for task 2 to merge into main (plan) | they wait only for task 2's page, server and build checks committed on its branch and merged here | the human's instruction: base is that branch, later commits joined by merge, the page merges first | wait for the merge to main | page slices redone if task 2 changes them | plan |
| Q6 | what model 'cheaper' and 'same' mean here | both claude-sonnet-5-6 (the orchestrator's), 'strongest' claude-opus-5-6 | the human allows at most opus | haiku for cheaper | a little more tokens on small slices | plan, slices |

## Artifacts
| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|

## Verification
| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| gate on the base | none | not run: the human ordered no full gate locally; a failing test of the CI run will be run on the base | unchecked |
| final gate | CI | the final gate is the CI run on the request's last head; the cycle has no local time of it, and its result stands in *Checks* of the request's description, not in the copy | - |
| `python -B task-cycle/private_paths_check.py docs/task-cycles/ruch-osobno-od-rysunku` | orchestrator, the record copy | exit 0, 1 run, nothing listed | none |
| `python -B task-cycle/image_files_check.py docs/task-cycles/ruch-osobno-od-rysunku` | orchestrator, the record copy | exit 0, 1 run, nothing listed | none |
| `python -B task-cycle/remarks_check.py docs/task-cycles/ruch-osobno-od-rysunku` | orchestrator, the record copy | exit 0, 1 run, nothing listed | none |
| `python -B task-cycle/record_form_check.py docs/task-cycles/ruch-osobno-od-rysunku` | orchestrator, the record copy | exit 0, 1 run, nothing listed | none |
| `python -B task-cycle/review_reminder.py origin/main` | orchestrator | exit 0; tag foundation-review/2026-11-13, merges 129, threshold 60, reminder: yes | none |

## Request handoff
- Request URL and status: https://github.com/mariusznazar/loop2/pull/246, draft
- Description: request.md, form check exit 0, private paths check exit 0
- Writes to the task's line in the backlog: none
- Working copies left: none
- Directories of earlier tasks kept:
  - krajobrazy-map | task/krajobrazy-map | commits not on origin; not merged
  - serwer-i-kopie | task/serwer-i-kopie | uncommitted changes; not merged
  - skutki-w-walce-i-czary | task/skutki-w-walce-i-czary | commits not on origin; not merged
  - skutki-w-walce-i-czary-fundament | task/skutki-w-walce-i-czary-fundament | commits not on origin; not merged
  - strona-przegladu-rysunkow | task/strona-przegladu-rysunkow | commits not on origin; not merged
  - testy-karty-i-python | task/testy-karty-i-python | uncommitted changes
  - base | detached | a base copy named for no task, which goes only with the directory that holds it
  - testy-w-przegladarce | task/testy-w-przegladarce | uncommitted changes; not merged
  - tury-walki-z-gory | task/tury-walki-z-gory | not merged
  - wlasny-mag-i-wilk | task/wlasny-mag-i-wilk | commits not on origin; not merged
  - wytwarzanie-rzemieslnika | task/wytwarzanie-rzemieslnika | uncommitted changes; commits not on origin; not merged
- Corrections after the request opened: none
- Process remarks on the-way:
  - plan, docs/task-cycles/ruch-osobno-od-rysunku/reports/plan-report.md: No glossary entry for scene, figure, movement or drawing; the plan uses the words the spec defines.
  - plan, docs/task-cycles/ruch-osobno-od-rysunku/reports/plan-report.md: `python -B .the-way/elements/common/foundation_check.py` was not run here. The report of the first commit gives its two errors, both on invariants of task 2 with no test yet, so the plan runs it with `--skip-test-citations` until task 2 is merged.
  - review of the whole change, docs/task-cycles/ruch-osobno-od-rysunku/reports/review-whole-report.md: `node --test` and the Python tests for the invariant `content-identifiers`: the test is a Node file under `tests/sim/`, not under `tests/invariants/` where I looked first.
  - slice 10, docs/task-cycles/ruch-osobno-od-rysunku/reports/slice-10-report.md: `.runs/quality-venv/Scripts/ruff.exe` does not exist in the task worktree.
  - slice 13, docs/task-cycles/ruch-osobno-od-rysunku/reports/slice-13-report.md: the ranges of the styleguide in the handoff pointed at other sections; "The screen of a map run" was found by its name.
  - spec, docs/task-cycles/ruch-osobno-od-rysunku/reports/spec-report.md: none for the foundation. No reason was found for the two rules of `stage-things.ts` named above.
