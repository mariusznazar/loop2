# Findings of the review of the return step — to fix

Cut from `reports/review-return-report.md` (first line `FAIL 02c95a8c8130e5a49ca81a7661633791afee0add`) in the reviewer's words: the one blocking finding.

### Important

1. **The help of `--jobs` and the docstring of `threadPlan` restate D-483's default as "the logical
   processors", without the qualification the step itself gives everywhere else.**
   - Place: `balance/cli.mjs:141-143` (the help printed by `node balance/cli.mjs help`):
     "default the smaller of the parallelism Node.js estimates (the logical processors) less one and
     the threads the free memory at the start holds beyond …"; `balance/threads.mjs:47`:
     "the computer's `processors`, the parallelism Node.js estimates for it (its logical processors)".
   - What is wrong: the return step changed D-483's binding sentence precisely because the default does
     not count "the computer's logical processors": it counts "the parallelism Node.js estimates for a
     program on the computer". The fact the step adds, `node-os-available-parallelism`, says Node.js
     gives that estimate *instead of* the count of the logical CPU cores of `os.cpus()`. The help and
     the docstring now say the estimate is the logical processors, as a general rule. Only the
     skill qualifies it correctly ("here its 20 logical processors",
     `.claude/skills/loop2-balance/SKILL.md:335`), and so does D-483's rationale ("which is the
     parallelism Node.js estimated there").
   - Why it matters: where the estimate is smaller than the logical processors — a process with
     restricted CPU affinity, a container with a CPU quota — a person who reads the help works out a
     default that the instrument will not use. The help is the instrument's own description for its
     user, and the docstring describes the function that applies the rule. By WAY-263 a file of the
     change that restates an entry the change writes differently, here more narrowly and without
     its qualification, is Important.
   - Evidence: the two lines quoted above, set against `foundations/decisions.md:13373` (D-483) and
     `foundations/environment_facts.md:903` (`node-os-available-parallelism`). The source passage was
     checked: the Node.js 24.17.0 `os.md`, § os.cpus(), says "`os.cpus().length` should not be used to
     calculate the amount of parallelism … Use `os.availableParallelism()` for this purpose".
   - Fix: drop the parenthesis, or qualify it as the skill does, such as "(on this computer its 20
     logical processors)".
   - Contradiction: yes — D-483 (its binding sentence as the step writes it) and the environment fact
     `node-os-available-parallelism`.
