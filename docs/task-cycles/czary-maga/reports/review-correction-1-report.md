PASS 2c7dafa474864a5e75c9c124a5d1c41118f4c33f

# Review of correction 1 of the open request (PR #191) — task `czary-maga`

- Range: `1a21bc9a..2c7dafa4`, 4 commits:
  - `59443b20`: the Polish plural of the units after a number;
  - `28982d78`: the new kind of source „chosen by looking at the built game”, and the glow tokens' comments;
  - `061607a3`: the line `decision: D-150`;
  - `2c7dafa4`: the landing tests of „Odnów — Tłuk”.
- Size: 11 files, +310 −28.
- `git rev-parse HEAD` in the reviewed worktree is `2c7dafa474864a5e75c9c124a5d1c41118f4c33f`.
- Method: `.the-way/task-cycle/review/SKILL.md`, and `.the-way/task-cycle/review/fix.md` read whole. The human's remarks in `reports/correction-1-remarks.md` take the findings file's place and bind.
- The agents' reports `correction-1a-report.md`, `correction-1b-report.md` and `correction-1c-report.md` were read as claims to verify (see Unread material for what was read of each).
- Remarks 1 and 2(c) say „let through”, so they ask for no change. Remark 4 accepts the rest of the description.

## Each remark

**2(a) „teraz 4 ciosów” — made.**
- The source:
  - `src/browser/sim/data/skills.ts` gives each unit that inflects by its number three forms (`UnitForms`): damage, blows, steps, and the extra blows of „Mocne wiązanie”.
  - Units that do not inflect stay single strings: „min”, „szt.”, „%”, „energii natury”, „zdrowia”, „zdrowia na minutę” and „min skrócenia”. Each is an abbreviation or a genitive that does not change with the number.
  - `rankValue` in `src/browser/view/character-skills.ts` picks the form by the value it shows, after the floor of the data, through the game's one rule `countedName` (`src/browser/view/counted-name.ts`): 1 → one; 2–4 but not 12–14 → few; anything else → many.
- Both screens read `rankValue`, so the fix applies on each:
  - Postać, in „teraz → po kupnie”;
  - Wiedza, in the line of steps.
- Tests, each passing:
  - `tests/view/character-skills.test.mjs` writes out the edges 0, 1, 2, 4, 5, 11, 12, 14, 21, 22 and 25. It also checks the form after the floor and a single-string unit („1 min”, „2 min”, „5 min”).
  - `tests/view/character-screen.test.mjs` checks the screen Postać: „3 obrażenia → 4 obrażenia”, „4 obrażenia → 5 obrażeń”, „4 ciosy → 6 ciosów”.
  - `tests/view/knowledge-lines.test.mjs` and `tests/view/knowledge-screen.test.mjs` check Wiedza.
  - `tests/sim/spells-data.test.mjs` checks that a unit given in three forms has whole numbers and non-empty forms (7 such units).
- Existing assertions: only the expected texts that held the wrong plural changed („teraz 4 obrażeń” → „teraz 4 obrażenia”, „teraz 4 ciosów” → „teraz 4 ciosy”, in `character-skills.test.mjs` and `spell-trees.test.mjs`). The expected data of the previews in `spells-data.test.mjs` now hold the three forms. No other assertion changed and none was weakened.
- No text beyond the plural changed: a search of the foundation, the guidelines and `src/browser` finds no other pinned „{n} ciosów”, „{n} obrażeń” or „{n} kroki” after a number, apart from the fixed texts „z 10 ciosów” and „Sznur cofa 10 ciosów”, which are right.

**2(b) the two opacities of the glow — made.**
- The styleguide rule „Every value with its source” (`guidelines/styleguide-browser-view.md:490-529`) gains the fifth kind: values chosen by looking at the built game (2026-11-30). It asks for:
  - the agent's choice with its task and its date;
  - the note that the value is read from no place;
  - the named screenshots: repository, branch, commit and the path of each file.
  It also says that „obejrzano w grze” with no screenshots is no source of this kind, and that the human judges the look on those screenshots (D-415).
- The values 0.6 and 0.3 are kept.
- Their `Source:` comments (`src/browser/tokens.css:112-113`) now name the kind and four screenshots in `github.com/mariusznazar/screenshots`:
  - at commit `9711677…`: `otulina-glow-stick-672-glow.png` and `otulina-glow-stick-336-glow.png`;
  - at commit `5b95b9b…`: `otulina-glow-stair-stick-672.png` and `otulina-glow-stair-stick-336.png`.
  I checked through `gh api`: each file exists at its named commit.
- `tests/invariants/test_design_token_sources.py` and `test_browser_view_token_values.py` pass. This closes M-c of the review of the whole change.

**2(d), first bullet („Załóż — Tłuk” in combat reads „już założone” while the other rows read „trwa walka”) — not made; the agent was right not to make it.**

The agent's reading of the decisions is right. I checked it against their words:
- D-140: „Combat verbs can be carried out only in combat, and only they can be carried out in it, but for „Załóż” (D-458).” „Załóż” is the one action that runs in combat besides the combat verbs. The other rows read „trwa walka” because their actions cannot run in combat at all.
- D-309 (`foundations/decisions.md:10555`): „A rule with „Załóż”, which D-140 lets be carried out in combat, is amber with neither reason, in those minutes or outside them.” „Neither reason” means neither „trwa walka” nor „tylko w walce”.
- D-380, third paragraph: „Załóż — {rzecz}” „where the slot it fits already holds the thing „już założone: {rzecz}””. That is the reason the row reads.
- D-310 puts the combat reason first only among the reasons of an action that cannot be carried out, and „Załóż” has no combat reason.
- Tests hold the present wording: `tests/sim/gear-combat-wear.test.mjs` (run here, 10 pass) and `gear-wear.test.mjs`.

Making the row read „trwa walka” would tell the player that combat blocks an action that combat does not block. It would also make D-140, D-309 and D-380 untrue and need their change.

The remark rests on a premise the decisions contradict: that the rows differ for no reason. The correction cannot meet it without the human changing those decisions. Leaving the code as it is is right.

- What is still due: the description of the request must answer this remark with the decisions named, D-309's sentence above, so that the human either accepts the wording or asks for a change of D-140, D-309 and D-380 in a task of its own.
- This is not a finding of the correction. The remark cannot be met „although it could be”, since meeting it would break three decisions the remark does not ask to change.

**2(d), second bullet (the chest after „Zakończ” on an unfinished run) — met by leaving it, with the decision named.**
- D-183 says it word for word: „When „Zakończ” or „Restart” ends a map run before completion, or „Zatrzymaj” stops an earning loop in the middle of a map run, that map run's carried items — brought in and gathered — are lost.” Its *Rejected* refuses „„Zakończ” before completion giving back to the chest what the character brought in”.
- The invariant `trip-run-end` (`foundations/invariants.md:988-990`): „Death, ending or restarting an unfinished map run, or stopping the earning loop it belongs to, returns none of its carried items to the chest”.
- Its test `tests/sim/trip.test.mjs` passes (24 pass).
- The gear is no carried item (D-183), so a club in the main hand would have stayed with the character. The club and the rope that were observed stood in the backpack, so D-183 says they are lost.
- The remark asks, for this case, to „leave it and name that decision in the description”. The code is left as it is.
- Still due: the request description must name D-183. That is the orchestrator's step; this range holds no description.

**3, M-1 and M-2 — made.**
- M-1: `tests/sim/spells-data.test.mjs` gains the line `decision: D-150` with the sentence of „Iskra”, „Podmuch” and „Zawierucha”. That is on the test that holds the trees among the predispositions. The foundation check passes, so the quotation is exact.
- M-2: `tests/sim/sense-renew.test.mjs` gains three cases (13 pass):
  - „Odnów — Tłuk” landing with an empty hand;
  - landing with another item, the worn stick, in the hand;
  - landing with a club worn by 1 blow or by 12.
- The first two show: no energy taken, no practice, the hand, its piece and the counts unchanged, and the worn club of the backpack as it was.
- The third shows the renewal of 1 → 0 and of 12 → 8, 15 energy and one practice.
- With the refusal „nic do naprawy” already held in `tests/sim/spells-actions.test.mjs`, the clause of D-145 (`tests: … „Odnów — Tłuk” read „nic do naprawy” and carried out with no energy taken and no practice given with an empty hand, another item in it or a club that has lost no blow, and carried out with a club worn by 1 blow or by 12, waiting for no number of lost blows`) now has a test behind each of its parts. The case of a club that has lost no blow was held before this range.

## The correction's diff inspected

- Nothing else in the diff. The 11 files are those the four remarks and the minor findings name. `src/browser/sim/saved-game.ts`, the trust boundary, is untouched: `git diff 1a21bc9a..HEAD -- src/browser/sim/saved-game.ts` is empty.
- No assertion weakened: only expected texts that held the wrong plural changed, and the other changes add cases.
- No code that passes a test without meeting the requirement (WAY-409).
- No new Critical, Important or Minor finding.

## Declined to judge

- A wrong plural in other texts, outside the previews of the branches (for example „z 1 ciosów” if a limit of blows ever stood at 1). The remark asks for the unit after a number in the preview of a branch („for every branch”), and the data hold no limit of 1 today.

## Checks run

| Check | Where | Exit | Result |
|---|---|---|---|
| `git rev-parse HEAD` | reviewed worktree | 0 | `2c7dafa4…` |
| `python -B .the-way/instruction-files/check_instructions.py` | reviewed worktree | 0 | 0 errors, 0 warnings, 118 info |
| `python -B .the-way/elements/common/foundation_check.py` | reviewed worktree | 0 | 0 errors |
| `npm run build` | worktree of `2c7dafa4` | 0 | — |
| `node scripts/test-node-file.mjs` on `tests/sim/{spells-data, sense-renew, skills, gear-combat-wear, trip}.test.mjs` and `tests/view/{character-skills, character-screen, knowledge-lines, knowledge-screen, spell-trees, counted-name}.test.mjs` | same | 0 each | 15, 13, 26, 10, 24, 11, 19, 5, 8, 6, 3 pass, 0 fail |
| `python -B scripts/test.py` on `tests/invariants/test_design_token_sources.py`, `test_browser_view_token_values.py`, `tests/quality/test_quality_invariants.py`, `test_function_and_file_size.py` | same | 0 each | OK |
| `gh api repos/mariusznazar/screenshots/contents/<path>?ref=<commit>` for the four screenshots the sources name | — | 0 | each exists (21 437, 14 826, 19 207, 14 093 bytes) |

Not run: `npm test` (forbidden); a real browser, because the plural is held by tests on both screens and no layout changed.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-183's first paragraph, D-309's sentence on „Załóż” (line 10555), the paragraph of D-380 on „Załóż”, and the *Verification* of D-145 on „Odnów”.
- `foundations/invariants.md:988-990`: `trip-run-end`.
- The repository `github.com/mariusznazar/screenshots`, through `gh api`: whether the four files the sources name exist. The request carried no personal data.

## Working copies

- `.runs/review-correction-1/head` was a worktree of `2c7dafa4`, with `.the-way` populated and `node_modules` a junction to `the main checkout of the repository/node_modules`.
  - The junction was removed first with `rmdir` on the link, and `the main checkout of the repository/node_modules` was checked intact.
  - The worktree was then removed with `git worktree remove --force`, followed by `git worktree prune`.
- The directory `.runs/review-correction-1/` was removed by that full path.
- Remainder: none. `git status --short` of the reviewed worktree is empty.

## Unread material

- `correction-1a-report.md` and `correction-1c-report.md`: not read. I judged their commits by the diff and by running the tests. `correction-1b-report.md` was read whole.
- The probe of 1b, `correction-1b-repro-end.mjs`: not run. D-183, `trip-run-end` and its passing test hold the behaviour.
- D-140, D-309, D-310 and D-380 were read whole in my earlier reviews of this cycle or through the index. D-183 was read only in its first paragraph and the start of its *Verification*; its *Rejected* was taken from the 1b report's quotation, without checking it myself.
- The styleguide: only the changed rule „Every value with its source”, besides what the review of the whole change read.

## Searches not found or unclear

- A decision that would let „Załóż” read „trwa walka” in combat: not found. D-309 says the opposite.
- A decision that gives back the carried items at „Zakończ” before completion: not found. D-183 and `trip-run-end` say they are lost.
- Another place where a branch's unit after a number stands in one form: not found (search above).
