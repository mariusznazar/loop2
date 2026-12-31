# Handoff: affected checks after the merge of main

- The orchestrator merged `origin/main` (`47a900b30`) into the task branch: merge commit `707d02dc6`, no conflict.
- Run the checks your change affects again on the merged tree: build, the focused test files you named plus those the merge brought that touch the same files, lint and format of your files, the foundation and instruction checks, the size and styleguide-length tests. Run the larger batch through the shared queue. Change nothing unless a check fails because of the change and the merge together; then return what failed, with your fix committed.
- Report path: `.runs/task-cycles/zakladka-mapa-na-telefonie/reports/author-merge-report.md`.
