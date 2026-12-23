# Handoff — the record and the description of the merge request (steps 12 and 13 of implement-task)

You prepare, for the orchestrator, the end of one task cycle of the-way. Worktree (run everything from it, edit only under it):
.runs/worktrees/wytwarzanie-rzemieslnika. Record directory R = docs/task-cycles/wytwarzanie-rzemieslnika.
Request: https://github.com/mariusznazar/loop2/pull/245 (draft, open). Head of code: bb5edf0b. Base f4565ab3; main merged last as 3c63816d.

Read: .the-way/task-cycle/skill/SKILL.md from "## Long checks" to "## Correction after review"; .the-way/task-cycle/skill/request_template.md
and long_checks.md, whole; .the-way/task-cycle/record_template.md; R/cycle.md; R/task.md; R/stages.md (totals by model);
R/reports (the reviews, their Minor and out-of-scope findings, executor reports' concerns, foundation-report.md, return-report.md).

## Your work
1. Complete R/cycle.md by the record template: models actually worked on from R/stages.md in the rows of Events and Slices,
   Questions table, Artifacts, Verification (a row for the final gate as step 10 gives: CI on the request; long checks: the full
   progression runs and CI), Return step, Request handoff. Run remarks_check.py and record_form_check.py until they exit 0.
2. Write R/request.md by the template; run request_check.py (--task R/task.md) and private_paths_check.py until both exit 0.
   The task document is in Polish, so the <details> block repeats the top part in Polish, in plain Polish (no jargon, no file
   names, no entry identifiers). Leave the clear placeholders {{CI_RESULT}}, {{RECORD_SHA}} and {{COPY_CHECKS}} where the CI run of
   the last head, the record's commit SHA and the checks of the copy go; say in your report where they are.
3. Copy the record to docs/task-cycles/wytwarzanie-rzemieslnika/, clean it and run the four checks on the copy
   ("The record before it is committed"). Leave out of the copy every image file and the *.mjs probes and *.patch/*.log files
   if a check or cleanliness asks. Then commit the copy (git add by path), and commit its removal immediately after. Do NOT push,
   do not publish the description, do not amend or rebase.

## Facts the files may not hold
- A person (the author) delegated the cycle's questions to a deputy session ("the deputy"); its decisions are not the author's own words.
- Full measurements (`npm run --silent balance -- progression --jobs 8`): run 1 on a433af13, 2027 s, one failure (Las — wyręb II not
  harder than Las — wyręb, 86.4 % against 83.6 %); run 2 with the craftsman moved to Las — głębiej, 1756 s, the same one failure, so
  he stays on Zbocze (the task's rule); run 3 on 34f0ec7a, 1680 s, all 29 maps pass. Tables: R/reports/progression-full-a433af13.md,
  -moved.md, -34f0ec7a.md. It stays valid for bb5edf0b (later changes: main's scene and figure data, comments).
- Before the change: R/reports/progression-main-full.md is a full run of 2026-12-23 whose output is byte-identical to main's base
  (made by another task that changes no balance). The description shows ONE table with all 29 maps, without contents of programs:
  map | main: best share | main: with opener's character | branch: best share | branch: with opener's character | harder (branch).
  Say plainly that Las — matecznik, Martwa strefa II and III swing strongly after a change of one take list (between run 1 and
  run 3: matecznik 56 → 77.2 %, Martwa strefa II 45.6 → 28 %, III 26.4 → 12.6 %).
- Las — wyręb II: one list change (the bandage program takes 1 stick; it was 2 on main and 0 after slice 20). Seeds 1-500:
  0 sticks 86.4 (fail), 1 stick 83.2 (pass), 2 sticks 86.8 (fail), against 83.6 of Las — wyręb (84 with 2 and 91.8 etc. are
  single-program shares, ignore them). Seeds 501-1500: 82.5 / 83.9 / 85.1 against 84.5 (R/reports/progression-seeds501-stick*.md).
  Deputy's rule: keep 1 stick, and say in the description plainly that the two maps are today about equally hard, give all these
  numbers, and that the check passes only through the choice of the program. No new task is to be proposed for it: the deputy has
  recorded the improvement with the existing later task about the craftsman's maps.
- Las — matecznik: the stock of the programs gives 2 of the 3 bandages the program takes; the deputy accepted it (a departure from
  the task, with numbers). The instrument counts things brought from two maps while a player can bring things from many maps: say so.
- Dependency updates (task point 13): the Dependabot alerts that stay open, the 27 bundled inside npm@12.2.1 and alert 30 (tar,
  high, < 8.0.2), which the author's table left out (R/reports/executor-4-report.md, review-slice-4-report.md).
- Acceptance counts: craftsman solves Skraj lasu 11 of 12 seeds and Las 8 of 12; mage with forestBest 11 and 9.
- Unchecked: the walk of slice 38 came before slice 39, so the walk of the figure to the fire at „Skrzesaj — ognisko” was never seen
  in the running game (tests only); cases the walk did not check are in executor-38-report.md; the four new icons' look at 24 px is
  for the human; StrykerJS did not run (does not start with the project's settings); no screen test of the previews „Wytrzymałe
  narzędzia”, „Ciepły splot”, „Trwałe szwy”, „Mocna tarcza”; executors 28 and 42 did not read the coding and testing guidelines whole.
  Screenshots exist in R/reports/executor-38-shots/ but were not published; see the template on screenshots and the foundation's
  settled place for them, and do not publish anything yourself.
- The whole review read a part of the decisions of its selection (kind 14 of the template).
- Review reminder: `review_reminder.py origin/main` gave tag foundation-review/2026-11-13, merges 131, threshold 60, reminder yes;
  an open line "Przegląd fundamentu loop2 (skill `the-way-review-foundation`)" stands in the backlog (date 2026-12-26).
- Other sessions build on this branch (spells, orders): merge with a plain merge commit, keep the commits; this request merges first.
- CI: the first runs failed on a cross-part import and on the list of mutation tests, fixed in 34f0ec7a; later runs passed; the
  longest passing run lasted 15 min 50 s (a long check by WAY-255: follow long_checks.md).
- Save version stays 27 (one raise over main's 26, unreleased).

Report to R/reports/description-report.md and return: the two commits, the check results, the placeholders, and anything you
could not ground in a file. Invent nothing; where a number has no source, say so.
