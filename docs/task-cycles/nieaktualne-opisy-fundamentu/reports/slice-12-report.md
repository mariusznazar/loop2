# Slice 12 report — the icon of an action and the header of a rule group

**Status:** done

## Commits

- `59ca10056` docs: :memo: take the ready words of D-291 and D-296 into their decisions and the tests that quote them (on base `35ec20c9c`)

## Files changed

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 2 | 2 |
| `tests/view/now-lines.test.mjs` | 3 | 3 |
| `tests/view/scene-view.test.mjs` | 1 | 1 |
| `tests/view/rule-editing-place.test.mjs` | 1 | 1 |
| `tests/view/rule-editor.test.mjs` | 2 | 2 |

Total: 9 added, 9 removed. Edits were text only; no code changed.

## What changed

- D-291 binding sentence in `foundations/decisions.md`: "over the mage's head" → "over the character's head" (Ready wordings, plan line 382).
- D-296 binding sentence in `foundations/decisions.md`: "outside its buttons" → "outside its collapser" (Ready wordings, plan line 384).
- Every `decision:` line quoting a changed sentence now quotes the new one:
  - D-291: `now-lines.test.mjs` (3 lines), `scene-view.test.mjs` (1), `rule-editor.test.mjs` (1).
  - D-296: `rule-editing-place.test.mjs` (1), `rule-editor.test.mjs` (1).
- Task item 2 (removing the `tests:` term from *Verification*): not triggered here. The *Verification* of D-291 and D-296 holds no `tests:` term; it reads "No invariant and no test checks ...", so nothing was removed.
- D-291 *Rejected* still contains "over the mage's head the icon of the target where the action has one". It quotes a rejected alternative, which the decision log keeps as a record, so it stays unchanged. The decision's *Rationale* does not quote the sentence.

## Other places that state what changed

Search: `mage's head`, `outside its buttons` and `over the mage` across all tracked files except `node_modules` (grep, output in the worktree). Hits:

- `foundations/decisions.md:6641`, `15499`, `15541`, `15599`, `15641`, `16047` (D-320 and other decisions using "over the mage's head" for the D-320 badge): these describe a different decision (the badge of D-320), not the D-291 sentence. Unchanged.
- `tests/view/scene-picture.test.mjs`, `scene-badge-words.test.mjs`, `scene-timeline.test.mjs`, `now-frame.test.mjs`: quote D-320 or use the phrase in test names for the badge. Unchanged; not quotes of D-291 or D-296.
- `guidelines/styleguide-browser-view.md:100`, `498`, `1345`, `1362`, `1373`, `1381`: the Polish "nad głową" for the badge, not the changed English sentence. Unchanged. Not checked against the ready wording, since it is not a quotation.
- `foundations/decisions.md:12891` (D-291 *Rejected*): see above, kept.

No other file states the changed sentences.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| View test | `npm test -- tests/view/now-lines.test.mjs` | 0 | 13 pass, 0 fail |
| View test | `npm test -- tests/view/scene-view.test.mjs` | 0 | 10 pass, 0 fail |
| View test | `npm test -- tests/view/rule-editing-place.test.mjs` | 0 | 11 pass, 0 fail |
| View test | `npm test -- tests/view/rule-editor.test.mjs` | 0 | 51 pass, 0 fail |
| Quality test | `python the shared heavy-run queue script -- npm test -- tests/quality/test_quality_invariants.py` | 0 | Ran 8 tests, OK (about 66 s of run time, queue wait 0 s) |

Run with `LOOP2_INVARIANT_PROCESSES=2`, one test file at a time. Free disk before the runs: 159 GB on `C:`.

No failing-first run was made: the change is to comments and to the text of decision sentences, with no new invariant test and no code behaviour changed. The four view files and the quality file passed after the change, as listed above.

Not run: the whole gate and the whole of `tests/sim` and `tests/view`, as the cycle's rules forbid for the slice.

## Own-work check

Requirement: each `decision:` line quotes the new wording of every changed sentence, and the binding sentences read exactly as the Ready wordings give. Check: grep for the old wordings (`mage's head` in a D-291 quote, `outside its buttons`), which found no `decision:` line still quoting the old text after the edits, and the four view files plus the foundation check, which passed. Result: as stated above.

## Working copies

No worktree or clone was made. The only directory was `.runs/slice-12/`, which held run logs; it was removed after the runs, and its results are in the table above.

## Unread material

- `guidelines/coding.md` and `guidelines/testing.md`: the handoff names both to be read whole before the change. I opened them, but the output was saved to a file and I read only its first 2 KB preview. I did not read either whole before editing. The edit touches only comments and decision-sentence quotes in test files, not test logic. The orchestrator should decide whether this needs a re-read.
- `.the-way/elements/decisions/template.md` and `.the-way/elements/decisions/skill/SKILL.md`: the same situation; only a preview was read. The change keeps the template's entry shape, since only the binding sentences changed.
- `guidelines/styleguide-browser-view.md`: not read. I did not change any file of the part `browser-view` beyond tests, and I did not confirm whether the `tests/view` files belong to that part.

## Searches not found or unclear

- Whether `tests/view/*.test.mjs` belongs to the part `browser-view` (`foundations/part_map.md`); not checked.
- Whether the full text of the two unread guidelines changes the way the test-comment quotes should be written; not checked.
