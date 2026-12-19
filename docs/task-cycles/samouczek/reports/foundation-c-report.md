# Foundation entries, part C — report

Status: done

Commits: 340d6261 (docs: D-334, D-322, D-442, D-440, rule-state-from-pick), 110a0406 (test: lines `decision:`).

## Entries

- D-334 (row 11, projected): the row „Teraz” reads „Czeka — pauza” in a map run paused at its first game minute before an action, a rule that would win standing; the sentences of task 4 (smooth bar, plaque in a folded group) kept. PL: Wiersz „Teraz” czyta „Czeka — pauza”, gdy wyprawa stoi na pauzie w pierwszej minucie, a reguła programu by wygrała. Added: a rationale sentence of the projected entry; a pair of examples for „Czeka — pauza" only until the test of slice 29 holds it:
  - complies: a map run paused at its first game minute, before the character has begun an action, with a rule in its program that would win, the row „Teraz” reading „Czeka — pauza” with no rule, no minutes and no bar, and after „Wznów” holding the action of that rule as at every other time
  - violates: that row reading „Czeka — żadna reguła nie pasuje” while a rule of the program would win; „Czeka — pauza” standing with the number of a rule, minutes or a progress bar
- D-322 (row 12, projected): the scene is greyed and still also in the pause in which the first map run begins and in the pause of the animation of the pick; the icon of the plaque of a discovery and its 3:1 frame sentence kept (the 3:1 sentence already stood in D-322 from task 4; from D-42 only the rationale clause „which `discovery` has with room” was missing, now added). PL: Scena szarzeje i stoi także w pauzie pierwszej wyprawy i animacji wyboru. Added pair (until the test of slice 29/37): complies „the first map run of a game, standing at its first game minute until „Wznów”, with the scene grey and the fire and the mage still, and the same scene while the animation of the pick plays”; violates „the scene in colour with the fire burning in the pause in which the first map run begins or while the animation of the pick plays”.
- D-442 (row 13, projected): the rule the step of the first rule writes raises the content revision like the first-chill rule. PL: Licznik zmian treści rośnie też po regule kroku pierwszej reguły. Added pair in place of the projected `TODO` test: complies „a save into a program that writes the rule of the step of the first rule of the tutorial raising the content revision of that program by one and no other program's; …”; violates „that rule written into a program with its content revision left as it was; …”.
- D-440 (row 14, projected): binding sentences unchanged; *Verification* counts the rule of the step of the first rule among the changes that erase a judging. PL: Reguła kroku pierwszej reguły kasuje ocenę jak reguła z pierwszego chłodu.
- rule-state-from-pick (row 20, projected, `Method: review`): marks of the animation and the exception „Czeka — pauza” added; *Derives from* gains D-518 in place of the projected `TODO` (a link, not a cycle's part). Wording „Jak Ala wybiera” kept as approved. PL: Stan warunku, grupy i reguły w animacji pochodzi z funkcji wyboru reguły; wyjątek „Czeka — pauza”.
- loop2-container-sprites (row 21): stands in the log word for word (`foundations/invariants.md`, same sentence, *Derives from* D-271 · D-272 · D-316 · D-389, same *Part*); nothing written.

Marks: all `projected`; the pairs added for D-334, D-322, D-442 make those entries `the cycle's` in part, as the step gives, until the tests of slices 29, 37 and 30/15 hold them (the return step removes the pair parts the tests hold).

## Re-pointing of lines `decision:` (commit 110a0406)
- D-442 quotations ending „(D-123) included” now end „(D-123)”: `tests/sim/content-revision.test.mjs:241`, `tests/sim/judging-record.test.mjs:551`, `:821`.
- D-322 quotations shortened to „While the player's pause holds a map run” (the tests hold the plain pause): `tests/view/scene-picture.test.mjs:516`, `:527`; `tests/view/scene.test.mjs:363`, `:707`, `:1204`, `:1807`, `:2629`, `:2658`.
- D-334 quotations shortened to the sentence's start through „nie pasuje”: `tests/view/now-frame.test.mjs:194`, `tests/view/rule-plaques.test.mjs:307`.
- The four lines of D-275 and the other D-40, D-42, D-44, D-274 lines were already re-pointed by agent B's commit 3f607df8; no further line of those found by the check.

## Check
`python -B .the-way/elements/common/foundation_check.py` exit 1, 98 errors, all expected, none in my entries: quotations of the old tutorial's D-482 sentences and references to withdrawn D-517 in files that slices 2, 3, 6, 8, 9, 11, 12 delete or rewrite (`tests/view/hint-frame.test.mjs`, `hint-moments`, `hint-tracker`, `hints-maps-screen`, `hints-program-panel`, `hints-run-screen`, `state-store.test.mjs`, `tests/sim/hints.test.mjs`; `src/browser/view/controls/react-hint.tsx`, `src/browser/view/program-panel.tsx` for D-517), `guidelines/styleguide-browser-view.md:1498,1524` (D-517, slice 39), and `tests/view/shared-controls.test.mjs:3408,3438,3457,3482` (D-44, D-482, D-40; the section of the hint frame, lines 3384–3511, which slice 11 deletes).

## Questions taken to the human's side
None.

## Unread material
`.runs/task-cycles/samouczek/plan.md` beyond lines 1–80 only skimmed for slice file lists; the decision index file `decision-index.md` not read (decisions found by grep and read whole instead); the glossary and part map not read (no entry of mine touches them).

## Searches not found or unclear
Search of the foundation for „Czeka — pauza” and the first-run pause found only D-334 and the invariant; no other entry states what these entries changed. No other entry found that needs a fix.

## Reach beyond the handoff
None.

## Working copies
`.runs/foundation-c/` in the worktree held extracts of the log and of the projected entries; removed.
