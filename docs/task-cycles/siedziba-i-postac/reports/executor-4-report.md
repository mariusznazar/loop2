done with concerns

# Executor report — slice 4 (quotations of D-27, D-330 and D-217 in the tests of the icons, the credits and the first click)

## Summary

Slice 4 is made for every quotation the foundation check reported in its five files, except four
D-217 quotations that no binding passage of the written entry holds (see "Concerns"). Commit
`6d5603ff` changes three files; the other two files of the *Change* (`tests/view/spell-trees.test.mjs`,
`tests/view/character-skills.test.mjs`) needed no change, since the check reports none of their lines.
No assertion, no case and no behaviour changed.

## Commits

- `6d5603ff` test: :white_check_mark: quote the written wording of D-27 and D-330 in the tests of the icons, the credits and the first click to a map run, where the foundation check reports the old one
  - `tests/view/icons.test.mjs`: 16 lines (8 quotations of D-27 replaced, 8 lines changed; 8 added, 8 removed)
  - `tests/invariants/test_icon_credits.py`: 1 line (D-27 quotation replaced)
  - `tests/view/account-screen.test.mjs`: 4 lines changed (D-330 ×2, D-27 ×2; the D-217 lines are unchanged)
  - total: 3 files changed, 13 insertions, 13 deletions

## Replaced quotations (each holds the requirement its case checks)

- `tests/view/icons.test.mjs` 375, 392, 429, 444, 459, 483, 499 (D-27): the cases check that the section credits each icon with its title, author, page and licence and says how the file differs. Replaced by the entry's sentence "A section of credits, folded and opened with one click, stands on the login card as its last part, and the same section opens on Siedziba in a window over the screen (D-40) from the link „Autorzy grafiki”, the last thing of that screen; it credits each icon with its title as game-icons.net gives it, its author, its page on game-icons.net and its licence, and says how the icon file differs from its source" (no trailing full stop, as the old quotations had none).
- `tests/view/icons.test.mjs` 592 (D-27) and `tests/invariants/test_icon_credits.py` 414 (D-27): the case checks the folded collapser row „Autorzy grafiki” on the login card. Replaced by "On the login card the section of credits stands folded under the row of its collapser (D-500), whose caption reads „Autorzy grafiki”."
- `tests/view/account-screen.test.mjs` 5565 (D-27): the case checks that no credits stand on a waiting screen; the entry's "stands on the login card" holds it. Quotation shortened to "A section of credits, folded and opened with one click, stands on the login card as its last part".
- `tests/view/account-screen.test.mjs` 6208 (D-27): the case checks the folded row as the last part of the card. Replaced by the same collapser sentence as for icons 592.
- `tests/view/account-screen.test.mjs` 2905 (D-330): the case checks that Siedziba sends nobody, with no sending button in a row. Replaced by "„Wybierz mapę →” picks no map and no character.", the sentence of the entry that says the Siedziba button sends nobody.
- `tests/view/account-screen.test.mjs` 4561 (D-330): the case checks the three clicks from Siedziba through „Mapy”, the row and „Wejdź”. Replaced by the entry's first sentence in full ("The first of the three clicks ... is the main button „Wybierz mapę →” on the card of a character at the camp, or the item „Mapy” of the menu bar, and the row of the map and „Wejdź” follow it.").

## Concerns (not changed, per the handoff)

- `tests/view/account-screen.test.mjs` 3328, 3329, 5325, 5326 (D-217) still stand in no binding sentence, so the foundation check still reports them. The case at 3320 ("a clock tick rewrites the resurrection line of the headquarters at the clock's moment...") and the case at 5318 ("a clock tick rewrites the resurrection line of Siedziba, of Postać and of Mapy while a manual map run waits") check the line of Siedziba (`team-resurrection`, text with the time "następne za ... czasu realnego" and its rewriting on each tick), and the case at 5318 also checks the line on Postać (`character-screen-resurrection`). The new D-217 (binding paragraphs 1 and 2) puts on Siedziba and on Postać a plaque „♥ Wskrzeszenia {u} z {c}” without the time, and the time only in its explanation behind a click. Only the line in the section „Kto idzie” of the card of a map (binding paragraph 3) still carries the time text the cases assert, and it does not hold the rewriting on each tick (that wording stands only in the entry's *Verification*, which the check does not read as binding). No binding passage holds what the four quotations check, so I changed nothing there.
  - Recommended answer: leave these four cases for the slice that changes Siedziba's and Postać's resurrection line to the plaque (the decision's new text is what makes them stale), and let that slice change them with the cause named. The orchestrator decides whether that is a later slice of this cycle or a follow-up.
- `tests/view/account-screen.test.mjs` 4561: the case's comment says it catches "a first click that is no item of the bar". The new D-330 allows the first click to be the card's button „Wybierz mapę →” too. The assertions are unaffected (the case walks the bar item, which D-330 still allows), but the comment is stale. Not changed here (outside the quotation; the orchestrator may add it to a later slice).
- The current code still passes these cases (see checks below): the screen of this slice's base still shows the old line on Siedziba. That is consistent with the four cases still describing today's code, and it is why I did not alter them.

## Checks

Working files: `.runs/executor-4/` (outputs of the checks below; removed before return, see the working-copy line).

- `python -B .the-way/elements/common/foundation_check.py` on the slice's base (before my change): exit 1, 83 lines, including the 15 of my five files (the listed quotations).
- `python -B .the-way/elements/common/foundation_check.py` after the commit: exit 1, 68 errors. My five files: four remain, all D-217 in `tests/view/account-screen.test.mjs` (3328, 3329, 5325, 5326; see Concerns). The rest of the 68 is outside my *Change*: `tests/view/character-gear-pick.test.mjs` (4), `character-gear-pieces.test.mjs` (3), `character-gear.test.mjs` (3), `character-screen.test.mjs` (12), `chest-pieces.test.mjs` (3), `gear-lines.test.mjs` (1), `headquarters-screen.test.mjs` (16), `maps-screen.test.mjs` (2), `program-editor.test.mjs` (4), `rule-editor.test.mjs` (2), `shared-controls.test.mjs` (6), `team-lines.test.mjs` (7), `wearable-words.test.mjs` (1), and one invariant error at `foundations/invariants.md:1218`: `loop2-container-sprites` reads `test`, its sentence changed, and no file citing it changed (`tests/invariants/test_loop2_container_sprites.py`, `tests/view/scene-picture.test.mjs`). That invariant is row 29 of the handoff; it belongs to another slice or to the foundation step, and I did not touch it.
- `npm test -- tests/view/icons.test.mjs`: exit 0, 47 pass, 0 fail.
- `npm test -- tests/invariants/test_icon_credits.py`: exit 0, 3 tests OK.
- `npm test -- tests/view/spell-trees.test.mjs`: exit 0, 7 pass, 0 fail.
- `npm test -- tests/view/character-skills.test.mjs`: exit 0, 15 pass, 0 fail.
- `npm test -- tests/view/account-screen.test.mjs`: exit 0, 135 pass, 0 fail.
- `node node_modules/prettier/bin/prettier.cjs --check` on the four JavaScript files: exit 0, all files use Prettier style.
- Test first: not applicable. The changes are quotations in comment lines; no behaviour, assertion or case changed, so no test was seen failing for the quotation change. The invariant tests were not changed in behaviour, so no invariant was seen failing.
- The full suite was not run (the cycle holds it back; `npm test` with no file is not run by this agent).

## Own-work check (WAY-164)

- Requirement: each replaced quotation must hold the requirement its case checks, and no assertion may change.
- Check: the foundation check run after the commit (no report for any of the replaced lines), the five focused test commands above (all exit 0), and `git diff HEAD~1 HEAD` showing only the comment lines `// decision:` / `# decision:` changed (13 insertions, 13 deletions).
- Result: met for the 13 replaced lines; four D-217 lines unmet by design (not changed, reported).

## Reaches beyond the handoff

- `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/change/slice.md`: read whole (needed by the method).
- `.the-way/elements/common/foundation_check.py`, lines 70–106 (the definition of binding sentences and quotations): read in part, to know what the check counts as a binding sentence.
- `guidelines/testing.md`, section "Changing an existing test" (lines 129–141): read as a range, as the handoff names the guideline.
- `foundations/decisions.md` D-40 and D-500 (named inside the replaced D-27 sentences): not read; the replaced quotations quote the D-27 entry, which I read whole, and do not depend on those two entries.

## Unread material

- `guidelines/coding.md` — named by the handoff's *Read* and by the cycle's rules to read whole: **not read**. The change is in test comments only; I judged it not needed for a quotation change, but it is unread.
- `guidelines/coding-browser-module.md` and `src/browser/AGENTS.md` — named by the handoff's rules for the cycle: **not read**, since no product code or browser-view file was changed by this slice.
- `guidelines/testing.md` — read in part only (the "Changing an existing test" section, lines 129–141); the rest not read.
- `foundations/decisions.md` D-199 (range 7917–7985) — **not read**. The D-199 lines of `tests/view/spell-trees.test.mjs` and `tests/view/character-skills.test.mjs` are not reported by the check, so I changed nothing there.
- Foundation entries D-502, D-503, D-447, D-184, D-246, D-445, D-461, D-201, D-389, D-474, D-499, D-39, D-40, D-42, D-44, D-274, D-276, D-272, D-280, D-287, D-467, D-282, D-475, D-446: not read (not named by the replaced quotations of this slice; the handoff lists them for the whole cycle).
- `foundations/invariants.md` lines 319–341 (`icon-file-content`, `icon-credits`): read whole.
- `foundations/decisions.md` D-27, D-330, D-217: read whole (the entries the replaced quotations come from).
- `tests/view/account-screen.test.mjs`, `tests/view/icons.test.mjs`, `tests/view/spell-trees.test.mjs`, `tests/view/character-skills.test.mjs`, `tests/invariants/test_icon_credits.py`: read in the ranges of their cases named by the handoff, not whole (each case quoting a replaced line was read whole).
- `.runs/task-cycles/siedziba-i-postac/task.md` lines 97–105: read.
- `.runs/task-cycles/siedziba-i-postac/plan.md`: only the slice's section, as copied in the handoff.

## Searches not found or unclear

- Whether the D-217 line of Siedziba on this base is meant to stay with the time text until a later slice: unclear from the handoff and the slice; the entry says the plaque, the code still shows the line. Named in Concerns.
- Whether the case at 4561 should walk the card's button path as well: not in the slice's *Goal*; not searched further.

## Other places that state what changed

- Places outside my *Change* that state the quoted D-27 or D-330 wording (the foundation check's list, in the Checks section): the files of other slices listed there. I did not change them.
- Within my *Change*, the places that still state the old D-217 wording are the four D-217 lines named in Concerns.

## Walk

None; nothing a user sees changes in this slice.

## Working copies

- `.runs\executor-4\` — holds the check outputs (`fc_before.txt`, `fc_after.txt`, `t1.log` to `t5.log`, `prettier.log`, `checks_start.txt`, `all_done`). Removed after this report was written; the results are in the Checks section above.
