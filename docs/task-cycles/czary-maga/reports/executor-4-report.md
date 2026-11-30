# Executor report — slice 4 of `czary-maga`: what reveals each spell

**Status:** done
**Base:** `0475148a26e7df3b19068356ce103704b4b6277f`
**Commit:** `5acc081f` (test files only; no code change)
**Check result:** all focused checks pass (build, four changed test files, `new-account-first-pass`, foundation check, format check on the four files); the full gate was not run, as the handoff forbids.

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/sim/spells-discovery.test.mjs` (new) | 160 | 0 |
| `tests/sim/discovery.test.mjs` | 36 | 18 |
| `tests/sim/encounters.test.mjs` | 41 | 4 |
| `tests/sim/craft-and-tend.test.mjs` | 31 | 0 |

No file under `src/`, `foundations/` or `guidelines/` changed. The worktree's `.the-way` was not touched.

## Checks

Every command ran from the worktree root after `npm run build`.

| Command | Exit | Base (`0475148a`) |
|---|---|---|
| `npm run build` | 0 | — |
| `node scripts/test-node-file.mjs tests/sim/spells-discovery.test.mjs` | 0 | not failing on base (see below) |
| `node scripts/test-node-file.mjs tests/sim/discovery.test.mjs` | 0 | exit 1: 27 of 52 tests failed |
| `node scripts/test-node-file.mjs tests/sim/encounters.test.mjs` | 0 | exit 1: 2 of 29 tests failed |
| `node scripts/test-node-file.mjs tests/sim/craft-and-tend.test.mjs` | 0 | exit 0: 35 of 35 pass; now 36 of 36 |
| `node scripts/test-node-file.mjs tests/sim/new-account-first-pass.test.mjs` | 0 | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | — (0 errors) |
| `node node_modules/prettier/bin/prettier.cjs --check` on the four files | 0 | — (after `--write` on `discovery.test.mjs`, which changed only my lines) |

**Base failures.** The failing tests on the base are the ones the plan names: the slice-1 data makes the first chill bring „Otul” and its tree, the first finished exploration bring „Wyczuj” and its tree, and the first wolf attack bring „Zawierucha” with the tree of „Podmuch”. Their expectations in `discovery.test.mjs` and `encounters.test.mjs` did not yet list them. Examples of the base diffs: the chill's discovery was `actions: ["wander", "wrap"], trees: ["wrapSpell"]` against the expected `["wander"]` and `[]`; the wolf attack's discovery carried `spark`, `gust`, `gale`, `sparkSpell`, `gustSpell` and `wrap` beyond the old lists. These were fixed by updating the expectations, with the event minute and the tree of each spell.

**The new file on base.** `tests/sim/spells-discovery.test.mjs` passed on its first run on the base, because the slice-1 data already gives these reveals. So it guards the behaviour and did not fail first. To see it catch a break, I changed the reveal of „Otul” in `src/browser/sim/data/actions.ts` from `{ kind: "chilled" }` to `{ kind: "explored" }`, rebuilt, and ran the file: exit 1, with 2 of 4 tests failing (the first-chill test and the first-exploration test). I restored the file with `git checkout --`, rebuilt, and the file matches HEAD again.

## Own-work check

- **Requirement judged weakest:** the first wolf attack brings „Iskra” and „Podmuch” with their trees, and „Zawierucha” enters with the tree of „Podmuch”, all in minute 181 (D-143, D-121, D-195). The check was the mutation above, run on the data-side reveal of the chill, and the exact expectation of the attack's discovery in `spells-discovery.test.mjs`, which excludes „Odnów” and any spell known before the attack. It showed the chill mutation fails and the attack expectation holds on the current data. I did not run a mutation on the attack reveal, so that link has only the exact expectation behind it.

## Walk of `walkthrough.md`

This slice alters no behaviour a user sees: it changes test files only, so no screen, answer or command differs. `ui_check.md` does not apply for the same reason.

## Reaches beyond the handoff

- `guidelines/testing.md` was read in three parts (lines 1–352) with a Read call, then the rest was skipped; see Unread material.
- Foundation entries read: D-121, D-143, D-195, D-128 (whole, at the handoff's ranges); invariants `first-exploration-discovery` and `new-account-first-pass` (whole).

## Each working copy and its removal

- No worktree, clone or copy was made for a check; the checks ran in the worktree itself.
- A temporary mutation of `src/browser/sim/data/actions.ts` (described above) was applied and reverted with `git checkout --`; nothing of it is kept.
- `.runs/executor-4/` holds only the run logs (`base-*.log`, `after-*.log`, `final-*.log`, `mut-spells.log`, `foundation*.log`, `prettier.log`, build logs). These are output files, not working copies, and are ignored by git. No copy needs removing.

## Unread material

- `guidelines/testing.md` lines 353–510 (the rest of the file after "Test files in the gate"); the read I did covered lines 1–352, which hold the rules the new file and the edits follow.
- `foundations/part_map.md:34-65` (simulation): not read; the part is `simulation` by the test directory `tests/sim/`, which `guidelines/testing.md` lists under the simulation part.
- `tests/sim/program-fixture.mjs`: not read; the new file does not import it, and the edited files import it unchanged.
- `ui_check.md` and `walkthrough.md`: not read, since the slice alters no user-visible behaviour.
- The plan's Foundation entries D-121 and D-143 were read at the handoff's ranges, not in the plan file itself; the handoff's word-for-word passages were taken as the source of the task and plan text.

## Searches not found or unclear

- none.

## Choices, with the way rejected and its cost if wrong

1. **New test for the club in `craft-and-tend.test.mjs`, not an added assertion in the existing club test.** Rejected: adding to "neither the first rope crafted nor the first club crafted reveals the club or anything else of the items", whose name is about items only. Cost if wrong: a little duplicated setup.
2. **Targeted `includes` assertions in the chill and exploration tests of `spells-discovery.test.mjs`, not exact lists.** Rejected: exact lists, which would repeat `discovery.test.mjs`. Cost if wrong: an extra spell in a discovery would slip past this file; `discovery.test.mjs` still checks the exact list.
3. **Order of the `learned` and `explored` understanding arrays in `discovery.test.mjs`** follows the order of discovery (for `learned`: explore, walkTo, gather, patrol, sense, wander, wrap). Rejected: sorting the arrays in the test. Cost if wrong: an order-sensitive `deepEqual` fails after a later change to the order of discovery, not to what is discovered.
4. **"A later revealed tile" test:** I added `sense` and `senseSpell` to its known understanding, instead of letting the exploration's discovery show up in that test. Rejected: an expected `sense` discovery there, which would mix the first-exploration event into the item test. Cost if wrong: none found; the test still checks items only.
5. **Prettier `--write` on `discovery.test.mjs`.** It reflowed only lines I added (the diff touches only my edits). Cost if wrong: none; the check passes.
6. **The wolf state in `spells-discovery.test.mjs`** reuses the `HIT = 35` generator state from `encounters.test.mjs`, with the understanding set to the start (`explore`, `always`). Rejected: a full understanding, which would already hold the spells. Cost if wrong: the state depends on that draw, as the encounters tests do.

## Problems as observed

- The spells file passed on its first run. That is expected for this base (slice 1 is in it), but it means the file is a guard, not a driver; the mutation above is the evidence that it catches a break.
- The `git commit` and a `node -e` file-rewrite attempt were each blocked once by a hook that asks the agent to read a rules file first. I read the rules, did the mutation with the Edit tool instead of the script, and reran the commit with the same message. No repository file was written by a script.
- `npm test` and the instruction check (`check_instructions.py`) were not run, by the handoff's rule; the focused checks above are the only checks run.
