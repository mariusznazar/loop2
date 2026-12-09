Probes of the reviewer of the whole change (task przyspieszyc-pomiar-balansu), each run in a detached
worktree of 42d75721 with `npm ci` and `npm run build` done, the patch applied with `git apply`, then:

m1, m2: node --test --test-name-pattern="with tuning seeds a map and its opener" tests/balance/progression.test.mjs
m3:     node --test --test-name-pattern="a map fails where its best program" tests/balance/progression.test.mjs

Each mutant passed (exit 0, 1 pass, 0 fail); outputs in m1.out, m2.out, m3.out.
compare-list.txt and compare.sh: the narrowed comparisons base (8e70d4b7) against head; compare.log their result.
probe-d488.mjs: neededBranches and usesEveryRule of forestLairClub at 9, 10 and 11 practice of tending (false, true, true).
