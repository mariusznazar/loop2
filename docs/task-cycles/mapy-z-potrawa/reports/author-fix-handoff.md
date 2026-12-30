# Handoff: fix after the measurement ordered by the orchestrator

You are the same author; your variant of the method (.the-way/task-cycle/change/SKILL.md) is "the fix of a review's findings", with the failing measurement in place of a findings file (.the-way/task-cycle/skill/ordered_runs.md, "A long measurement" and "A red run").

The result on e85ad8c9a (reports/measurement-1-compare.md, reports/measurement-1-short.md):
- best program without the dish, P66: 38 % on seeds 1-500;
- the soup program, P67: 69.4 %; ratio 1.83, and the task requires at least 2 („program z zupą wygrywa co najmniej 2 razy częściej niż najlepszy program bez potrawy”);
- the other requirements are met (without the dish at least 10 %, can be solved, harder than Las — polana).

Fix it as the task gives, word for word: „najwyżej dwie próby, każda od liczb z opisu ze zmianą jednej liczby zasobów mapy, w granicach krainy „Las” (D-1161). Nie zmienia się celu mapy, temperatury (D-1029), czasu przejścia ani tego, że patyki nie odrastają. Gdy i to nie wystarcza, zablokowana prośba o scalenie z pytaniem i wynikami prób.” The programs do not change („przy poprawkach zmienia się tylko mapę”).

You tune numbers, so order the measurement yourself and wait for it: commit, push the branch task/mapy-z-potrawa (never force), then
gh workflow run measure-progression.yml --ref task/mapy-z-potrawa -f flags="--maps forestSaplings --thing-program forestSaplingsSoups"
It took 7 minutes. Wait in the background with gh run watch <id> --exit-status --interval 60, take the result with gh run download <id> --name progression --dir .runs/author/<folder>. Keep each result file as reports/measurement-<n>-compare.md (n from 2) and give in your report, for each attempt, the number changed, both shares, the ratio, the commit and the run's link. The ratio is judged on the printed shares.

If both attempts fail, say so; do not try a third, and leave the branch with the numbers you think the human should see (name them).

Rules of this computer and working copies: as in reports/author-handoff.md. Report: reports/author-fix-report.md. The pull request body will need the comparison table with the name of the dish beside the row and the numbers that differ from the task; name them in your report.
