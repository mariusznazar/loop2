Status: done

# Correction 1 of the one author — the human's remarks on request #208

Worktree `the task worktree`, branch `task/przyspieszyc-pomiar-balansu`, from `004e4a7d` to `36bfc84a`. Method: `make-change`, a correction for the human's remarks (`reports/correction-1-remarks.md`, each remark binding).

## Commit and files

- `36bfc84a` refactor: :recycle: the doc of withThreads says its measureProgram on threads takes the stock from the measurement alone and rejects one without it, and progression.mjs keeps programStock to itself, since no file imports it.
- `balance/threads.mjs` (+8 −5, the doc of `withThreads` only), `balance/progression.mjs` (+1 −1, `export` dropped from `programStock`).

## Each remark as made, and how

**4. "The two leftovers: fix both in this request — make the description of the thread-pool function say exactly when it gives the same as the plain function, and stop exporting the stock function nothing imports. If either change touches the instrument, run the repeated full measurement of item 1 after it."** — done.
- The doc of `withThreads` now reads that each measurement gives a promise of what the function of its name gives for the same input, "but for one case: on more than one thread, `measureProgram` takes the stock of a measurement only from the measurement's `stock`, as every measurement of the mode `progression` holds one, and for a measurement without it gives no row but a rejected promise, where the function of that name brings the stock out itself." Checked by `.runs/author/probe-nostock.mjs` (the pool's `measureProgram` on 2 threads with a measurement holding no stock): `rejected: Cannot read properties of undefined (reading 'chest')`, exit 0 of the probe.
- `programStock` is no longer exported. Search of the whole repository: `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U 'programStock\b'` — the only hits are in `balance/progression.mjs` itself (its definition, `measureProgram`'s fallback and two doc comments that name it); no test or other file imports it, so no test's reach changed.
- Both changes touch the instrument, so the repeated full measurement of item 1 ran after this commit.

**1. "The full measurement made before the last change: repeat it in this request on the final head … The start signal is given with this remark (nothing else heavy runs). Put its time and its comparison with the pattern in *Checks* and in *What you will see*."** — done, on `36bfc84a`.
- Command, from the worktree root: `npm run --silent balance -- progression --out .runs/task-cycles/przyspieszyc-pomiar-balansu/reports/after-progression-final.md`, standard error to `after-progression-final.err` beside it; run by `.runs/author/finalrun.sh` in the background (kept with its log in `reports/author-evidence/`).
- Time from `date` at its own start and end: start 2026-12-09 16:42:31, end 16:48:53 — **6 min 22 s (382 s)**, exit 0. Standard error: `balance: counting on 19 threads` and the line of the file written.
- Comparison with the pattern (`git show ec943c0f2b34740eff916efe1e2d652bae04c290:docs/task-cycles/stopnie-drabiny/reports/executor-11-progression.md`), `diff` exit 1, the only difference two lines added at the end: an empty line and `Every rule of the best program usable by the character built for its map: 29 maps checked, none failed.` The file is byte for byte the same as run b's (`cmp`, exit 0).
- Load seen: nothing else heavy ran; a 5 s sample one minute into the run: the measurement's `node` about 15.7 cores, Chrome processes about 0.2–0.4 core each, 11.5 GB of memory free.

**2, 3** ("let through, no task") and **5–10** (accepted) — nothing changed for them, as the handoff gives.

## Checks (command, exit code), on `36bfc84a`'s tree

- `node --test tests/balance/*.test.mjs` — 0 (202 pass, 0 fail).
- `npm run --silent typecheck` — 0; `npx eslint balance tests/balance` — 0; `npx prettier --check balance/threads.mjs balance/progression.mjs` — 0; `node tests/quality/eslint-size-rules.mjs` — "0 functions and files over a threshold in 480 files".
- `python -B .the-way/elements/common/foundation_check.py` — 0 errors; `python -B .the-way/instruction-files/check_instructions.py` — 0.
- The full measurement: above. Not run: the full `npm test` (no signal; CI is the final gate).

## Own-work check

The remark most likely unmet: that the new doc says "exactly" when the pool's `measureProgram` differs — checked by the probe above, which shows the rejection the doc names; with a stock, the same result as the plain function is what the invariant `balance-instrument-threads` test and the full run hold.

## Other places that state what changed

Searched for `programStock\b` and `each\s+giving\s+a\s+promise\s+of\s+what\s+the\s+function` over `git ls-files` (`':!.the-way'`): `programStock` is named only inside `balance/progression.mjs`, where its docs say what it gives, which still holds; the sentence of `withThreads` stood only in its own doc, now rewritten. None left saying the old thing.

## Defects left uncorrected

none

## Unread material

none

## Searches not found or unclear

none

## Working copies

`.runs/author/probe-nostock.mjs` and `.runs/author/finalrun.sh` with its log, under my directory for working copies; the script and the log are kept in `reports/author-evidence/` for this report. No worktree made.
