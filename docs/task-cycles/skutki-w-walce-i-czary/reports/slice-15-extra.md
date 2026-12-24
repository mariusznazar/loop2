## Notes of the orchestrator

- Your worktree is a side worktree at 6e917033 (this task merged with a433af13 of the task `wytwarzanie-rzemieslnika`, which holds `main`), on its own branch; the orchestrator brings your commit, if any, to the task branch. `node_modules` is installed.
- The merge into `main` that *Depends on* names has not happened: the day advisor, who answers for the human, decided that slices 14–16 do not wait for it.
- All Node tests of the merged state run in the background at the start of your slice, in the task worktree; write the script and make the trial on a small set meanwhile. Start the full sets only when no `node --test` process runs on this computer. Use at most 4 worker threads, and watch the free memory (at least 6 GB).
- Rows of the plan: 4 is D-140, D-144 or their neighbours, 13 is D-581.
