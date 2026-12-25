# Fix of the findings of the review of the whole change

Status: done

Head: `42c2411952e8` on `task/przyrzad-zapas-skrzynia`, two commits on `6f960394`:

- `91fcb4fe` perf: count each list of a second or a fed attempt as its own chunk (M1, M2)
- `42c24119` test: hold each part of D-952 (I1)

Files (added/removed): `balance/stock.mjs` 28/50, `balance/threads.mjs` 1/1,
`.claude/skills/loop2-balance/SKILL.md` 27/27 and its twin in `.agents/` 27/27,
`tests/balance/progression-feed.test.mjs` 167/19.

## Findings

### I1 — fixed

Five tests in `tests/balance/progression-feed.test.mjs`, each quoting its sentence of D-952. The
reviewer's mutation script, adapted to the new name `fedTries`, run on the fixed tree:

| Part | Break | Now |
|---|---|---|
| a. candidate's runs of a fed attempt | `candidate's runs of a fed attempt bring all` | killed |
| b. supplier's „Zabierz” in a fed attempt | `fed need without the supplier's Zabierz` | killed |
| c. own „Zabierz” in a second attempt | `second attempt need without the program's Zabierz` | killed |
| d. second attempt only where no first one holds the list | `second attempt though a first one completes` | killed |
| e. fed attempts only after the second ones | fed attempts chosen by the first attempts alone | the new order test fails |

No production line changed for I1. The five tests are not test-first: the behaviour was already there,
and the breaks above are their failing runs.

Two mutants of the script still survive:

- `second attempt without the full chest`: the part D-952 already names unchecked in *Verification*.
- `fed attempts though a second attempt completes`: it hands `fedTries` every attempt marked not
  complete, but `ownItemsOf` (`balance/stock.mjs:208`) gives only items the chest holds fewer of than
  the list asks, so a complete chest gets no fed try either way. It is an equivalent change, not the
  order of e; the order break of the table is what tests e.

*Verification* of D-952 is unchanged.

### M1 — fixed

`balance/stock.mjs`: a second and a fed attempt are one chunk for each candidate and list
(`fedGroups` became `fedTries`). A first attempt stays one chunk for each candidate with all the lists,
since they share one line of runs. A script over three lists showed `stockAttempts:3` for each first
chunk and one list in each `stockAttempts` (lacked only) and `fedAttempts` chunk. In the quick
measurement two fed chunks of the same candidate and own items share a line by key, as before by
grouping; `openLine.results` counts only the entries it lacks, so asking it from two chunks at once is
safe (read in `balance/lines.mjs:124-138`; the saved and quick progression tests pass). Results are
unchanged: the test that lists brought out together equal each brought out alone passes. The wall time
on a real map was not measured.

The comment of `balance/threads.mjs` and the "Threads" paragraph of the skill say the new chunking.

### M2 — fixed

The paragraphs of the skill that hold the changed sentences are rewrapped to the width around them;
the twin is byte-identical (`cmp`).

## Also altered by the fix

The new tests needed a general program helper, `keeping`; `larderProgram` and `quarryProgram` of the
same test file now call it, with the same rules in the same order.

## Checks (on the tree of the head)

| Command | Exit |
|---|---|
| `node --test --test-concurrency=2` of progression-feed, progression, lines, pieces, progression-archetype, map-watch, fingerprint, quick-progression, saved-progression, threads (through the queue): 153 pass, 0 fail | 0 |
| reviewer's mutations, adapted, through the queue: results above | 0 |
| `python -B .the-way/elements/common/foundation_check.py`: 0 errors | 0 |
| `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings | 0 |
| `npx eslint` and `npx prettier --check` (the changed `.mjs` files) | 0 |
| `node tests/quality/eslint-size-rules.mjs`: 0 over a threshold | 0 |

Run before the last two edits (a comment reflow in `threads.mjs` changes no code, and a test-file merge
of helpers), so on the same production code:
`python -B tests/invariants/test_balance_instrument_file_writes.py` (3 OK) and
`..._repeatability.py` (2 OK).

The reviewer's probe, run on the fixed `stock.mjs`: its four `head` lines are the same as in
`review-whole-probe.log`.

Not run: the full gate and `tests/quality` (not on this computer); the measurement of all maps (the
orchestrator repeats it on the head); the probe of the four club programs on the two maps
(`author-probe-stock.mjs`), since the fix changes only how the lists are cut into chunks. No command
took over 15 minutes.

## Own-work check

The diff of the two commits was read; the tracked tree is clean; the commits carry the repository's
author address. No walk (a fix reports none). Nothing was touched outside the worktree.

## Working copies

`.runs/author/` (edit scripts, mutation
and chunk scripts, logs): removed. `.runs/base/` and `.runs/measure/` were left as they were.

## Other places that state what changed

`balance/threads.mjs` header and the "Threads" paragraph of both skill files, changed. The doc comment
of `fedTries`, changed. A search for "candidate by candidate" and "list by list" in the decisions, the
invariants and `balance/` found no other statement of the chunking.

## Defects left uncorrected

None found.

## Unread material

None of what the fix needed: the findings file, `fix.md`, the reviewer's two scripts and two logs.

## Searches not found or unclear

None.

## Choices

- One chunk for each candidate and list in the second and fed attempts. Rejected: splitting a group
  only by the number of threads, since `stock.mjs` does not know it. Cost if wrong: more, smaller
  tasks in the pool.
- A test, not a mention in *Verification*, for e. Rejected: the mention. Cost if wrong: one more test
  that depends on a made-up map whose fed attempt takes fewer runs (stated as a precondition in it).

## Problems observed

None beyond the findings.
