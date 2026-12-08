FAIL 8880a4bfb51732df06c2cc0a67d968c5476ca64d

# Review of correction 1 — potem-po-czynnosci

Range `3674106570096d0bd6c4c4a5545a9d06c7e105fe..8880a4bfb51732df06c2cc0a67d968c5476ca64d`, one
commit, `8880a4bf`. `git rev-parse HEAD` in the reviewed worktree is the head given; `.the-way` at
the pinned `06d828db98251f6433149fa2faf33df354b0a15a` (gitlink and checkout agree). Bounded by the
remarks `reports/correction-1-remarks.md`; the correction answers remarks 1 and 3, and remarks 2 and
4 to 7 ask for no change. The diff touches `foundations/decisions.md` (the *Rationale* of D-309) and
`tests/sim/rule-signs.test.mjs`; no product code.

Result: remark 1 made; remark 3 made for its test title, and for D-309 made in part — the old claim
is gone, but the sentence written in its place restates D-335 without its qualifications. Counts:
blocking 1, Minor 0, out of scope 0.

## Findings

### Important

**1. The new sentence of D-309's *Rationale* says „Potem” always names the pick at the end of the
action outside the minutes of an attack, which D-335 denies in four cases.**

- Place: `foundations/decisions.md:10934-10936`, D-309 *Rationale*:
  „Fixing it once keeps every sign that names the rule that wins now, and „Potem” in the minutes of
  an attack, from counting those minutes in its own way; outside them „Potem” names the rule the
  pick takes when the action ends (D-335).”
- What is wrong: the clause after the semicolon states D-335 without the qualifications D-335's own
  binding sentences give. Outside the minutes of an attack, D-335 (`foundations/decisions.md:11796-11808`)
  and the code (`src/browser/sim/game.ts:293-313`) name another rule in these cases:
  1. an attack, a discovery, a death or a completion up to the end minute — the rule that wins now
     („Where an attack, a discovery, the death of the character or the completion of the map falls
     in the minutes up to that end, the end minute included, the row names the rule that wins now”;
     `game.ts:304-312`);
  2. the minute an attack resolves — the rule of the action started in that minute, not the pick at
     its end („In the minute an attack resolves … the row names the rule of the action that the game
     started in that minute”; `game.ts:294-299`). The code counts that minute outside the attack
     (`run.activeCombat` is null there, as the test „the minute an attack resolves names the rule of
     the action that started in it …” asserts as a precondition), so it falls under „outside them”;
  3. the screen after the end of a map run — the rule that wins at the stopped minute („On the
     screen after the end of a map run it names the rule that wins at the stopped game minute”;
     `game.ts:293`);
  4. no action under way or under a minute left — the rule that wins now (`game.ts:300-301`).
- Why it matters: remark 3 asked for this text to be corrected because „a contradiction left in a
  decision misleads the next agent”. The old text said „Potem” names the rule that wins now; the new
  one says, without a qualification, that outside an attack it never does. The first case above is
  exactly where it does. An agent reading D-309 alone — the decision a change of the attack's signs
  reads first — takes the fallback of D-335 for absent. The „(D-335)” pointer does not repair it:
  the sentence reads as a summary of D-335, not as a reference to it.
- Grade: Important by WAY-263 — the change writes D-309 and its file restates D-335 more broadly,
  without a qualification. The fix is one clause, for example „outside them „Potem” follows D-335”,
  or „outside them „Potem” names the rule the pick takes when the action ends, save where D-335 gives
  another”.
- Evidence: the two passages quoted above, side by side; the code lines named; the existing tests
  „a discovery in the minute the action ends gives the rule that wins now, the end minute included”,
  „an attack drawn from the generator before the end of the action gives the rule that wins now”,
  „the minute an attack resolves names the rule of the action that started in it …” and „after a
  death Potem names the rule that wins at the stopped minute”, each of which passes on the head
  (run below) and shows a case outside the attack's minutes where „Potem” does not name the pick at
  the end of the action.
- Contradiction: yes — D-335, its binding sentences on the fallback up to the end minute, on the
  minute an attack resolves and on the screen after the end of a map run.

## Remarks

- **Remark 1 — made.** The new test „after a won fight an action that starts later names the rule the
  pick takes when it ends, not the action itself” (`tests/sim/rule-signs.test.mjs:1308-1350`) starts
  from the resolution fixture advanced to minute 206, asserts as preconditions a fight with a result
  behind it (`resolveMinute` 186), no death, no active combat, an action starting in this minute and
  the wander (8) winning now, and expects the explore (7). The expected value comes from D-335's first
  sentence, not from the code: the test's own check of the pick at the wander's end is marked as a
  precondition. I broke the condition myself in a worktree of the head:
  `resolveMinute === run.minute` → `resolveMinute <= run.minute` (the earlier review's probe) and
  → `true` (the StrykerJS survivor of the earlier review). Each gives exit 1, 50 pass, 1 fail — the
  new test, at its final assertion (`rule-signs.test.mjs:1345`, actual wander 8, expected explore 7),
  not at a precondition. StrykerJS over `game.ts:293-299` now leaves no surviving mutant of the
  resolution-minute comparison (below). The comparison of the documents with the code and the
  refresh from the main branch, also named in remark 1, come after this review, as the handoff says.
- **Remark 3, the test title — made.** „a death after the end of the action leaves the forecast in
  force, counted from a later minute of the action” (`tests/sim/rule-signs.test.mjs:1238`) says what
  the test asserts (the wander, the forecast); its `decision:` line now quotes D-335's sentence on the
  copy rewound to the minute the action ends, which the test checks. The body is unchanged.
- **Remark 3, D-309 — made in part.** The claim „„Potem” among them” is removed, but the sentence in
  its place restates D-335 too broadly: finding 1.
- **Remarks 2, 4, 5, 6, 7 — no change asked; none made** (the diff touches neither the view, nor the
  console errors, nor the full run).

## Review of the correction's diff (section 2)

- Against the task and D-335: the new test fills the gap the remark names and asserts behaviour
  D-335 requires; nothing in the diff adds behaviour.
- Against the foundation: D-309's binding sentences, *Verification* and *Relations* are unchanged;
  only the *Rationale* changed (finding 1). No invariant test changed.
- Against `guidelines/testing.md`: the new test's name gives behaviour and condition (recipe „unit
  test”, *Shape*); its preconditions are marked „precondition” and stand before the action
  (*Behaviour, not implementation*); the expected rule number is what D-335 names, the rule the pick
  takes, not a detail of implementation; the data stand in the case (*Data*). Its second `decision:`
  line quotes the resolution-minute sentence of D-335, whose qualifier „in the minute an attack
  resolves” the test checks from the other side; that is apt. The renamed test is a correction of a
  test's name with its reason in the remark (*Changing an existing test*); its assertion is unchanged.
- Code that passes a test without meeting the requirement: none — the range changes no product code.
- The author's own-work check names the requirement where the correction was weakest (the
  resolution-minute comparison) and its breaks would catch it; my runs confirm both breaks.

## Declined to judge

- none

## Checks run

- `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree): exit 0, „0 errors”.
- `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree): exit 0,
  „0 error, 0 warn, 112 info”.
- `git worktree add --detach …/.runs/review-correction-1/head 8880a4bf`, `git submodule update --init
  -- .the-way` (checked out `06d828db`), `npm ci --no-audit --no-fund`: exit 0.
- `npm test -- tests/sim/rule-signs.test.mjs` (worktree of the head): exit 0, 51 pass, 0 fail.
- Mutant `run.lastCombat.resolveMinute <= run.minute &&` (by `sed` on `src/browser/sim/game.ts`;
  `git apply` of `reports/review-fix-1-probe-resolve-minute.diff` refused it, exit 1, the file's
  line endings and byte-order mark not matching), then `npm test -- tests/sim/rule-signs.test.mjs`:
  exit 1, 50 pass, 1 fail (the new test, at line 1345); restored with `git checkout`.
- Mutant `true &&` in place of the same comparison, same command: exit 1, 50 pass, 1 fail (the same
  test, same line); restored.
- `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/game.ts:293-299"`
  (worktree of the head, 23:49:25 to 23:51:04, under 2 minutes): exit 0; 14 mutants, 10 killed, 4
  survived — `:293` `if (false)` and its logical operator, `:297` `true` and its optional chaining,
  the four the earlier review classified as equivalent (`:293`: an ended run and the minutes of an
  attack reach the winner now by the later fallbacks; `:297`: in the resolution minute an action, or
  none, starts at that minute). No survivor at `:296`.
- Not run: the full `npm test` (the handoff leaves it to CI); `tests/view/*` (no view file changed).

## Reaches beyond the dispatch

- `src/browser/sim/game.ts:255-325` (`nowAndNext`, `nextLine`, `pickedLine`): to set the new D-309
  sentence and the new test against what the code does outside the minutes of an attack.
- `tests/sim/rule-signs.test.mjs:700-830` (`EXPLORE_RULE`, `WANDER_RULE`, `fighting`) and
  `:1236-1365`: the fixture the new test starts from and the neighbouring tests.
- A search of `foundations/` for „Potem”” to find other sentences restating D-335; the hits outside
  the diff (D-147's *Rationale*, the decisions at `foundations/decisions.md:11552-11784`, the invariant
  `rule-state-from-pick`) were not judged, being
  outside the correction's diff and not named by the remarks.

## Working copies

- `.runs/review-correction-1/head`, a
  worktree of `8880a4bf` with `.the-way` populated and `npm ci` run (StrykerJS's `.stryker-tmp/`
  inside it), and the logs beside it in `…/.runs/review-correction-1/`. The worktree removed with
  `git worktree remove --force` (exit 0), then `git worktree prune`; the directory
  `…/.runs/review-correction-1` removed whole. No remainder. The reviewed worktree, its index and
  branch were not changed (`git status --short` empty, HEAD `8880a4bf`).
- Nothing kept in `reports/`: finding 1 rests on quoted text, not on a probe.

## Unread material

- D-309, D-335 and D-147 read whole; `guidelines/testing.md` read whole (lines 1-510).
- `task.md`: not opened; the remarks, D-335 and the earlier review's report carried what the
  correction answers.

## Searches not found or unclear

- `git apply` of the earlier review's probe diff failed on the head (byte-order mark and line
  endings); the same mutant was made by `sed` instead.
- The title of the new test says „a won fight”; its preconditions assert a fight with a result and
  no death, not the result's kind. The code reads only that a result exists, so the title's „won” is
  not what the test checks; I do not count it as a finding.
