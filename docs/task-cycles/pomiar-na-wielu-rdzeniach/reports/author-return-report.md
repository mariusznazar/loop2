# Report of the return step — task `pomiar-na-wielu-rdzeniach`

**Status:** `done`

## Commits (from `afd98ae61c9bfefd2d7345c3b0ca83116980590e`)

1. `f3ff290d` docs:
   - two new environment facts, `node-os-available-parallelism` and `node-os-free-memory`;
   - D-483's binding sentence counts the default from the parallelism Node.js estimates;
   - D-483's *Based on* names both facts;
   - D-483's *Rationale* reads "parts", not "pieces", for the units of work.
2. `02c95a8c` refactor:
   - in `balance/threads.mjs`, `balance/worker.mjs` and `tests/balance/threads.test.mjs`, the unit of
     work handed to a worker is a "chunk" (`CHUNKS`, `RUN_SEEDS_PER_CHUNK`, `inChunks`…), no longer a
     "piece";
   - the help of `--jobs`, the comments and the skill's "Threads" name the parallelism Node.js
     estimates;
   - no behaviour changed.

## Files changed (`afd98ae6` to `02c95a8c`)

| File | What |
|---|---|
| `foundations/environment_facts.md` | two facts added after `node-process-rss` |
| `foundations/decisions.md` | D-483: binding sentence, *Based on*, *Verification* `tests:` wording, *Rationale* |
| `balance/threads.mjs`, `balance/worker.mjs` | piece → chunk; comments on the parallelism |
| `balance/cli.mjs` | help and comments name the parallelism Node.js estimates |
| `tests/balance/threads.test.mjs` | piece → chunk; the default case's name and comments say "parallelism" |
| `.claude/skills/loop2-balance/SKILL.md`, `.agents/skills/loop2-balance/SKILL.md` | "Threads": the parallelism Node.js estimates (`os.availableParallelism()`, here its 20 logical processors) |

## What the comparison found, and where each settlement went

1. **D-483 against the code.** The binding sentence said "the computer's logical processors, as the
   operating system reports them". The code reads `os.availableParallelism()`. By the documentation
   of Node.js 24.17.0 that is an estimate of the parallelism a program should use, and Node.js
   advises against counting the logical CPU cores of `os.cpus()` for this purpose.
   - The sentence now reads "the parallelism Node.js estimates for a program on the computer less
     one". On this computer that estimate is 20, its logical processors, as the *Rationale* now says.
   - The meaning the human gave stays: Q-10's 20 less one, 19 threads here. The code stays.
   - Place: D-483.
2. **Sources outside the product the change rests on** — written as facts, place
   `foundations/environment_facts.md`, both named in D-483's *Based on*:
   - `node-os-available-parallelism`: https://raw.githubusercontent.com/nodejs/node/v24.17.0/doc/api/os.md,
     § os.availableParallelism() and § os.cpus(), read 2026-12-05;
   - `node-os-free-memory`: same edition, § os.freemem(), read 2026-12-05;
   - `node-worker-threads` stood already.
3. **A word against its meaning in the product.** In the game and the instrument "piece" means an
   item kept piece by piece (D-469, `chestPieces`). The change used it for a unit of work on threads.
   The use is corrected to "chunk" in code, test and D-483's rationale. No glossary entry is needed,
   since the word now keeps its one meaning.
4. **The invariant `balance-instrument-threads`** still matches the code and its three citing cases.
   Unchanged.
5. **Choices of the cycle that may bind after the merge**, put through "Where it goes" of the
   decisions template:
   - Q-10 (logical processors less one) — D-483, the binding sentence above.
   - Q-11 (GB as 1024³, MB as 1024² bytes) — D-483, the binding sentence, as written.
   - Q-6, Q-7, Q-8 and Q-9 — no entry; they stay rows of the questions table. Each is a way of
     making the change whose outcome the invariant `balance-instrument-threads` and its tests hold:
     - Q-6, the split into chunks; the chunk sizes are constants of `balance/threads.mjs`;
     - Q-7, the overlays handed to the workers;
     - Q-8, asynchronous calls;
     - Q-9, worker threads, `--jobs 1` in the calling thread, and the opener's stocks used again.

     A later change may make any of these another way as long as the results stay the same, so no
     one who did not know them would break something a test does not catch. The one cost a later
     change could miss is recorded where it applies: Q-8's (a caller that lays an overlay must await)
     stands in the docstring of `withOverlays`. Worker threads rest on `node-worker-threads` in
     D-483's *Based on*.
6. **The human's change of the threshold** (at least 4.5 times faster, in place of 8): no foundation
   entry, guideline or skill states the threshold. The skill's "Timing" gives measured times and
   5.7× for 19 copies of one sweep, which still hold. Nothing to correct, and no entry, since an
   acceptance criterion of the task does not bind after the merge.
7. **The part map** of `balance-tools`, `agent-workflow` and `product-foundation` still matches:
   - `balance/threads.mjs` and `balance/worker.mjs` fall under `balance/**`;
   - the skill under `.claude/**` and `.agents/**`;
   - the facts under `foundations/**`.
8. **Searched the foundation** for the names and words the change's code adds: "thread", "worker",
   "jobs", "chunk", "piece", "free memory", "parallelism", "availableParallelism", "freemem",
   "overlay", "budget".
   - What the search found: the glossary entry `overlay`, which is still true, since each worker
     lays the overlays for the time of one measurement; D-425, D-429 and D-437; the guidelines
     table; the invariants `balance-instrument-file-writes` and `balance-instrument-repeatability`.
   - The decision near line 1460 of `foundations/decisions.md`, on the memory limit of tests, read
     by its hits on "worker thread" and "20 cores": it is about another measurement and stays.
   - No other entry needed a change.

## Checks run

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 error, 0 warn) |
| `npm test -- tests/balance/threads.test.mjs` | 0 |
| `npm test -- tests/balance/cli.test.mjs` | 0 |
| `npm test -- tests/balance/check-map.test.mjs` | 0 |
| `npm test -- tests/balance/progression.test.mjs` | 0 |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 |
| `npm test -- tests/invariants/test_balance_instrument_file_writes.py` | 0 |
| `npm test -- tests/invariants/test_balance_instrument_repeatability.py` | 0 |
| `npm test -- tests/invariants/test_cross_part_imports.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 |
| `npx eslint balance tests/balance`; Prettier on the changed files | 0 |

- Not run, as the handoff binds: the full gate, any full `progression` and any full comparison of a
  wall.
- The other files of `tests/balance/` were not rerun: this step changes no line they reach.
- The facts' passages were checked against the downloaded edition with `grep`, word for word, with
  markup dropped.

## Foundation step entries of this step

- **`node-os-available-parallelism` (environment fact), `the cycle's`.**
  - EN: Node.js's `os.availableParallelism()` returns an estimate, always above zero, of the default
    parallelism a program should use, and Node.js gives it, not the count of `os.cpus()`, for the
    parallelism available to an application.
  - PL: `os.availableParallelism()` w Node.js zwraca oszacowanie, zawsze większe od zera, domyślnej
    równoległości, jakiej program powinien użyć, i to je, a nie liczbę rdzeni logicznych z
    `os.cpus()`, Node.js wskazuje jako miarę równoległości dostępnej aplikacji.
- **`node-os-free-memory` (environment fact), `the cycle's`.**
  - EN: Node.js's `os.freemem()` returns the free system memory in bytes.
  - PL: `os.freemem()` w Node.js zwraca wolną pamięć systemu w bajtach.
- **D-483, changed, `row 1`** (its row's meaning kept).
  - EN: the default counts the parallelism Node.js estimates less one, and the default rests on the
    two facts above.
  - PL: domyślna liczba wątków to oszacowana przez Node.js równoległość minus jeden, a decyzja stoi
    na dwóch faktach powyżej.
  - Where it goes beyond its row: the source of the processor count is the cycle's wording, set
    against the code (Q-10).

## Working copies

`.runs/author/src`, the downloaded `os.md` of Node.js 24.17.0 and the `misc.rst` of libuv, is
removed with `.runs/author/`. The passages quoted in the facts stand at the edition's address.

## Other places that state what changed

- "logical processors, as the operating system reports them": D-483, `balance/threads.mjs`,
  `balance/cli.mjs` (help and comments), the skill in both copies, the test's name and comments. All
  changed.
- "piece" in the sense of a unit of work: `balance/threads.mjs`, `balance/worker.mjs`, the threads
  test and D-483's rationale. All changed.
- The commit messages of `caa9daf4` and `24a01fe8` still say "piece"; history stays as it is.

## Unread material

none

## Searches not found or unclear

- The libuv documentation of `uv_available_parallelism`, which says what Windows counts, stands only
  on the moving branch `v1.x`, which is not an edition. It is not cited, and the fact rests on the
  Node.js edition alone.
