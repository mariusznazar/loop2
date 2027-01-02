# Slice 1 — report

## Status
done with concerns

## Commits and files
Commit 81cba4523 (base cbe328163). Added/removed lines:
- `.git-blame-ignore-revs` 9/0
- `foundations/decisions.md` 53/40
- `foundations/environment_facts.md` 20/20
- `foundations/glossary.md` 2/2
- `foundations/invariants.md` 1/1
- `foundations/part_map.md` 5/5
- `tests/flaky-tests.md` 2/3

## Checks (all after `git add`)
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors. One listed line: `loop2-container-isolation` reads `test` and its sentence changed while its test file did not. For the request: the sentence now says "mounts no volume other than the account volume of loop2".
- `npm test -- tests/agent_workflow/test_the_way_pin_hook.py` — exit 0 (10 tests)
- `npm test -- tests/invariants/test_cross_part_imports.py` — exit 0 (11 tests)
- `npm test -- tests/agent_workflow/test_tracked_file_private_paths.py` — exit 0 (1 test)
- No test written first: prose only. The full gate was not run.

## Own-work check
Requirement most likely unmet: every new or added quotation stands in its source, and every stated count is true. A script matched the quotations of the eight facts whose passages changed or were re-read against the downloaded pages, and counted the sets: eslint 64, typescript-eslint 47 enabled and 26 disabled, Ruff 407. Nodemailer 10.2.1 manifest: built-in types, Node >=20, no `dependencies`. Two OpenSSH passages did not match by script because of mdoc markup; they were read by eye in the raw lines and stand. cc-by-3, cloudflared, argon2, express-session and session-proxy all matched. Opening lines of the three rule lists matched. The first run of the script showed False for old Claude Code quotations that this slice replaces; the run after the edit shows all new ones True.
- NOT verified: the archived copy of the Claude Code page (web.archive.org, 20261222145959) answered HTTP 429 to all four attempts. The new quotations were verified on the live page (`https://code.claude.com/docs/en/hooks.md`, 2027-01-02) only. Somebody has to open the archived copy before the merge.

## Walk
The change alters no behaviour a user sees: prose of the foundation, a register of flaky tests and a git-blame list.

## Concerns for the orchestrator
1. `cc-by-3-adaptation-credit` now also requires keeping intact all copyright notices. The invariant `sprite-credits` rests on it, and so do the decisions at `foundations/decisions.md` that name it in *Based on* (the window of credits, the pictures of the scene). None of their sentences speaks of copyright notices. I changed none of them (no ready wording). Whether the packs carry notices to keep is not checked.
2. ForceCommand and D-16 / `loop2-deploy-trigger-input`: neither mentions it. The exception does touch them: both stand on the forced `command=` of the key, and a `ForceCommand` in the host's sshd_config would supersede it. No fact of the foundation says the host's sshd_config holds none. Not changed.
3. Plan mismatch, D-355: the ready wording "naming no user" -> "naming no user but root" stands in the `tests:` clause that the same slice removes. Each part of the clause has a test with a `decision:` line (dump: `test_loop2_deploy_dump.py`; driver and stanza: `test_loop2_log_storage.py`), so nothing moved to the unchecked part and the words are gone with the clause.
4. `typescript-eslint-typechecked-rules`: with the first passage cut to `rules: {` as the ready wording asks, no quotation shows that `recommended-type-checked` composes `base` and `eslintRecommended` (the two other places still quote those two modules).
5. `shellcheck-default-bash-checks`: eight places now stand without a passage, as the ready wording asks; the template of a fact gives a passage for each place. The foundation check accepts it.
6. D-405: "December 2026" dates the measurements. The stage times and gate lengths are from the runs of pull requests #199 to #228 (6 to 20 December). D-268 gives no date for the peak of 5.1–5.7 GiB; I took December from the file counts (111 and 121) matching pull request #228. The Rationale says the records are not open to a reader, as D-406 does, though the summaries in those pull requests are public.

## Choices made
- D-05 *Rationale* also said "the account and save routes"; I changed it to the four routes, or it would contradict the binding sentence. Rejected: leave it. Cost if wrong: one sentence.
- D-414 *Verification*: the checkout that git cannot read has a test without a `decision:` line and this slice does not change that test file, so it is named as unchecked, with a pair of examples. I named the three systems and Codex as unchecked too, since no line holds them.
- `reading` in the glossary: "the form of `Source` that quotes a command" (the backticked `reading:` would hold the term, which the template forbids).
- The `agent-workflow` sentence: "which reads the reference programs ... and runs the balance instrument; because it runs the instrument, it may depend on `balance-tools`".
- D-268 *Rejected*: dropped "1.4 times its peak as room" instead of computing a new ratio.
- Facts whose passages were re-read got the read date 2027-01-02; passages not re-read keep their dates.
- D-154 got the read date 2027-01-02 for the manifest of 10.2.1.

## Other places that state what changed
Searched with `git ls-files | xargs rg -U` (without `.the-way`): 10.0.14, the old heading of D-240, "the third form", "test of the test gate", "account and save routes", "both commits", "mounts only the account", "unsettled" with the domain, "about one minute", "15 minutes", "23 to 31", "are made for", "far less than", "cheaper", "naming no user", "solves a map", "1076", "ForceCommand", "reads the reference programs", "copyright notice", "certifying this product", "project root where the session".
- Changed: the places in my files named above.
- Named only, outside my Change: `tests/invariants/test_loop2_container_isolation.py` lines 2 and 12 still word the clause as "mounts only the account volume of loop2" (same meaning as the old words; the test itself is not judged here).
- The comment of `tests/view/memory-limit.mjs` on the largest file belongs to another slice (To do 9).
- No code taken over.

## Reach beyond the dispatch
- The frozen task and plan: lines about the context, *To do*, F-numbers and the ready wording of the invariant, by search — for the dates D-405 needs.
- The author's private review notes: findings F-71, F-72, F-77, F-79, F-80 — for the measurements' source and the quotation form of the rule lists.
- `gh pr view` of #199, #201, #226, #228 — dates of the measurements.
- `deploy/loop2-app.logrotate`, the tests holding D-355 and D-414, `package-lock.json`, decisions D-101, D-190, D-448, invariant `sprite-credits`.
- One search command reached for the main checkout's `.runs`; it timed out into the background and I stopped it. It changed nothing.

## Working copies
`.runs/slice-01/` of the worktree held the downloaded source pages and three throwaway scripts; removed. No worktree or clone was made. Nothing needed to be kept beside the report.

## Unread material
- `foundations/part_map.md`, `foundations/environment_facts.md`, `foundations/glossary.md`, `foundations/invariants.md`: read by the named ranges, changed by search.
- Long passages of environment facts (the former rule lists and quotations) and of decisions were read in output truncated per line in places; the diff was read by word.
- The files `read.md`, `decide_entry.md`, `draft.md`, `write.md` beside the element skills, and `elements/common/rules.md` and `way_of_working.md`, were not read; the templates and `SKILL.md` files were.

## Searches not found or unclear
- The dates of the measurements of F-71 are given nowhere as dates (concern 6).
- "the clause without a verb" of the ready wording for `loop2-container-isolation`: the clause on the base holds the verb "mounts"; I replaced "mounts only the account volume of loop2".

## Added after the orchestrator's message: changed outside your Change
- Commit 3453a0df8: `tests/invariants/test_loop2_container_isolation.py`, the docstring's two wordings of the clause (the opening sentence and the line of its reading) now say "mounts no volume other than the account volume of loop2"; the lines were rewrapped. No code of the test changed. This replaces the "Named only" item on that file above.
- `npm test -- tests/invariants/test_loop2_container_isolation.py` (`LOOP2_INVARIANT_PROCESSES=2`): passed, 3 tests, OK; it needs no Docker. The output was piped to `tail`, so the exit code was not captured.
- `python -B .the-way/elements/common/foundation_check.py` after `git add`: 0 errors.
- The listed line on the invariant's changed sentence under Checks was measured before this commit; now that a file citing the invariant changes, the request should name both the new sentence and this changed invariant test.
