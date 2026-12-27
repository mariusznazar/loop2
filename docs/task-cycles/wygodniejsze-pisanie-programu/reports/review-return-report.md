PASS ed7ad687852ffe19619a91718ef8b2672eec5bf5

Range `0a71ef73a83d1f285c9dcd01e9a79d00a1a018cd..ed7ad687852ffe19619a91718ef8b2672eec5bf5`, the return step. No line of product behaviour changed in it: the code files change in comments alone.

## Findings

**Critical:** none. **Important:** none.

**Minor**

1. **D-990: no test holds an absent resource named by a rule group's own condition, or one held inside a list of conditions.** Place: `tests/sim/absent-resource-edit.test.mjs:40` and `:107`, `foundations/decisions.md:10284`; the code is `heldResources` in `src/browser/sim/program-check.ts:220`.
   - What is wrong: every program the tests send holds the resource in a rule's action or in a rule's plain condition, and every group condition there is „Zawsze”. „the condition put into a bracket” puts a bracket into the edit, never into the copy before the edit. D-990 says "a condition or an action" and "a rule group that names it can be copied", and a group names a resource in its own condition too.
   - Evidence: two broken versions pass all of `tests/sim` and `tests/view` (the `drawings*` files left out): (a) `visit(group.condition)` removed from `heldResources`; (b) its walk into `parts` removed. With (a), every edit that keeps such a group is refused, which is the older error this point fixes, for groups. The code as it stands is right: `review-return-probe.test.mjs` passes on it and fails on both versions.
   - Why Minor: each clause of D-990 has a test, the code is correct, and what is missing is two more positions of the same clause. The author's row "a rule and a group that name it can be copied" is true only of a group whose rules name it. Two entries more in the table of the first test close it: a copy sent with a group condition, and one with a bracket, that names the stone. *Verification* `none` of D-990 would then be exact.
2. **D-990, *Rationale*, says a little too much.** `foundations/decisions.md:10292`: a check that refused what the program names "would keep nothing the player does in the editor until the map run closes". An edit that deletes the rule with the resource passed also under the older check, since the edited program no longer named it. "nothing the player does in the editor while the rule stands" would be true. No binding sentence is touched.
3. **D-990, *Rationale*, tells how the decision was reached** (its last sentence, on the agent that advises the author). The template of a decision keeps that out of the prose (WAY-05). The sentence is honest that the human did not say it himself, and that fact must not be lost: it belongs in the request, as the mark `the cycle's`, whatever becomes of the sentence. No reader reads the entry wrongly for it (WAY-364).
4. **A comment was not carried along.** `tests/view/action-suggestion.test.mjs`, the `Breaks:` lines above „a rule opened again, an old one, a moved one, …” name an old and a copied rule, not the moved one the test now holds.

## What was checked and holds

- **D-990 against the code:** a resource outside the map is taken only in the kind that named it in the copy before the edit (`editorReading`, `setProgram` hands over `run.copy.program`); a saved program is checked against every map. It does what the added point asks: the edit is saved and the rule stays unchanged. The entry says the human did not confirm it. Scope and section fit. `Rejected: unknown` is the form for an entry the cycle writes whole.
- **D-987:** "duplicate" in place of "copy" keeps the meaning, and the glossary's "copy" is the program of a map run. Every `decision:` line follows. "the copy of a program takes its name (D-169)" stays, being „Kopiuj” of a program.
- **D-988:** the added part on a deletion does what the task's point 5 leaves open and the code does; its test tells the deleted condition's thing (berry) from that of the condition left and the first of the list (stick).
- **D-306 "until its editing closes"**, the moved rule of D-988, and the counts of a copied group: the added assertions hold them; versions broken for the first and for the counts fail.
- **Moved rule:** the test hands over the program a drag would make, after „Gotowe”. No drag is possible while an editing is open, since the editing takes the place of the list.
- **Weakened tests:** none. In the test of the group's condition the expected actions are now read before the pick, since the earlier steps change them; it still shows the pick changes none.
- **Code made to pass a test, reserved choice, screenshot in the range, changed invariant test:** none.
- **Other places that state what changed** (my own search over foundation, guidelines, source and tests, for the absent resource and for a copied rule or group): none left behind. D-990 stands once in this log, and `origin/main` as fetched has no D-987 to D-990.
- **User interface:** the range alters nothing a user sees, so no walk and no screenshot is due.

## Declined to judge

- The rightness of the marks given to the entries of rows 1 to 9 beyond D-987, D-988 and D-990: the range does not write those entries.

## Checks

| Check | Exit | Result |
|---|---|---|
| `node scripts/build.mjs` in a worktree of the head | 0 | |
| `node --test` on `absent-resource-edit`, `action-suggestion`, `program-copy` | 0 | 24 pass |
| `npx prettier --check`, `npx eslint` on the changed code and tests | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | | 0 errors; exit code not read, the output went through a pipe |
| `python -B .the-way/instruction-files/check_instructions.py` | | 0 error, 0 warn; exit code not read, for the same reason |
| nine broken versions of the built code against those three files (`review-return-mutate.py`) | 0 | six fail as they should; two survive, finding 1; one, the key of the editing ignored in `useActionSuggestion`, survives and changes nothing the probe of a second new rule can show |
| the two survivors of finding 1 against all of `tests/sim` and `tests/view` without `drawings*`, 6 processes, through the queue | 0 | both survive |
| `review-return-probe.test.mjs` (stands in `tests/view/` when run) | 0 | 3 pass on the code; fails on both survivors of finding 1 |

**Not run:** the full gate, as the handoff gives. `tests/browser/screen-acts.test.mjs`: the range changes one comment line in it. StrykerJS: the range changes no line of code in `simulation`; the broken versions above were made by hand.

**Longer than 15 minutes:** `review-return-mutate.py all`, the run of the two survivors, took about 16 minutes for two passes over 6 processes, from about 20:45 to at most 21:02, about 8 minutes a pass. It runs in parallel by `--test-concurrency`.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-124, D-166, D-289, D-290, D-306, D-376, D-547, D-989, which the entries name or lean on; the glossary's "copy", for the word corrected in D-987.
- `guidelines/coding.md` and `guidelines/testing.md`, whole, and the decision template of the-way: the handoff named no guidelines, and the range changes tests, comments and entries.

## Working copies

`.runs/review-return/tree`, a worktree of the head with its own `.the-way` and `npm ci`, and the scripts beside it in `.runs/review-return/`: removed, and the worktree list pruned. The probe and the script of the broken versions are kept beside this report.

**Unread material:** `.the-way/elements/decisions/template.md`, read in passages, not whole. Of what the handoff names, none.

**Searches not found or unclear:** the handoff names no guideline file, so I chose the two above.
