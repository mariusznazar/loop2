done

# Slice 26 report — the styleguide: the general rules of the new look

Base: f42ec25e. Commit: 2dd2ecb2 (`guidelines/styleguide-browser-view.md`, +94 / -47 lines). Tree clean.

## What changed (all in `guidelines/styleguide-browser-view.md`)

- Roles: new row `running` (D-334, D-308); `highlight` also the track of the bar „Teraz” and the badge of an item (D-334, D-501); `selected` also the fill of the button in force of a switch of joined buttons; `on-accent` also the text on `selected` (4.5:1); `text-strong` cites D-322.
- Every background with its text: the pair `selected` + `on-accent` next to `accent` + `on-accent`; the track of „Teraz” has no text and its `running` fill is no text (D-334).
- No value in place of a design token: the icon over the mage's head has words beside it; the icon on the plaque of a discovery cites D-322; the "icon size of the plaque is a layout dimension in run-screen.css" sentence now names the flying plaque and the discovery plaque, and the badge of an item reads `--item-badge-icon-size`.
- Contrast of every pair: `running` among the text roles; fill of „Teraz” 3:1 on its track (no new pair); `on-accent` on `selected`; the menu „⋯” in the list of blocks over the screen framed in `accent` and in the list of blocks that cast no shadow.
- States of shared controls: the sentence "ten wygląd zachowują przyciski tempa" replaced (tempo stands in the switch of joined buttons); three new entries with states and reasons (switch of joined buttons, button „⋯” with its menu, badge of an item); the number of a body-row cell in `text-strong`; the tab: a description in `text-secondary` and one height with and without a counter (Settlements row 2, 3).
- The kitchen-sink page: the three controls with their states, the badge on `highlight` framed in `divider`, `running` among the roles.
- Two layouts: the Good example and the phone bullet say one column with the tabs „Program”, „Kronika” and „Plecak”.
- Main button, secondary action and tab: pace button 36 px / 48 × 48 px on the phone; the tabs of the phone; tab with a counter or a description; the pace is not tabs; „Restart” and „Zakończ” in „⋯” on the phone.
- Section headings: the name of a part (Plecak {pieces}/{cap}, Wyposażenie, Rysunek mapy) as the third kind (Settlements row 4), plus a Bad example.
- Decision lists of the rules updated for the new citations (D-334, D-308, D-501, D-130, D-311, D-322, D-40, D-42 where the sentences now cite them).
- Not written: the section "The screen of a map run" (slice 27). Rows 7, 8, 9, 12, 13, 16, 17 of Settlements go to invariants and decisions (not this file); their meaning is cited from the guideline where it touches a general rule.

## Size

Characters added (net) in the five guideline files: 4 781 (300 707 before, 305 488 after; ÷ 2.5 = 122 195 tokens, as `slice_size.py` counts characters of the file read as UTF-8). Headroom to 127 000 tokens: about 12 000 characters for the slice that writes the screen section and the rest. I cut about 450 characters from my own first draft (the ⋯ rules of opening and focus stand in D-501, so the entry only points there).

## Checks (commands, exit codes)

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors" (run after `git add`).
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, "0 error, 0 warn, 126 info".
- `git ls-files -z -- ':!.the-way' | xargs -0 rg -U 'ten\s+wygląd\s+zachowują\s+przyciski\s+tempa'` — no match (rg exit 1, xargs 123).
- `... 'przyciski\s+tempa\s+36\s+px'` — no match.
- `... 'światem,\s+programem\s+i\s+obszarem\s+z\s+zakładkami'` — no match.
- No failing tests (prose slice; the full gate not run, as the handoff says).

## Own-work check (WAY-164)

Requirement most likely missed: "each rule cites its decision, and no sentence of the guide still says the old look". Check: grep of the styleguide for `tempa`, `Kronika`, `Teren`, `plakietk`, `nad głową`, `wybrany w grupie`, `⋯` and reading every hit (listed below), and the three phrase searches above. Showed: the stale places named by the handoff were all found and corrected (lines about the pace buttons ~388-390, 1108, 1138, 1167-1176; the phone layout ~837, 892-894, 1159; the head icon ~134; the Roles table; the icon size ~148). Also checked against code (read, not run): `.joined-switch` rules in `src/browser/styles.css` (selected fill `selected`, text `on-accent`, kept under the pointer, disabled keeps the fill), `.more-menu-block` (panel, `accent` frame, no shadow), `.item-badge` (highlight, `divider` frame, wraps), `.tabs > .button.tab` min-height token, `.value-cell-number` in `text-strong`, phone block giving `.button.pace` the touch target.

No walk: no change a user sees in the running product (the slice writes a guideline).

## Other places that state what changed

Searched: the three phrases of Checks over all tracked files except `.the-way` (no match); by distinctive words (`tempa`, `Kronika`/`Teren` tabs, `plakietk`, `przycisk wybrany w grupie`, `on-accent`, `⋯`, `nad głową`) in `guidelines/styleguide-browser-view.md`, every hit read. Changed in this file as above. Named, not changed (outside my *Change*):
- `guidelines/styleguide-browser-view.md` section "The screen of a map run" (line ~1660, Good/Bad, Decision list, first rule "Warstwy sceny…") — slice 27's; its first rule still says "plakietka nad głową" as in the scene, which stays true.
- Other four guideline files: not searched for the pace/tab words beyond the phrase searches (they match nothing).

Stale places found and corrected that the plan's list did not name: the line about "rozmiar ikony w plakietce" (~148) was ambiguous after the item badge appeared; the "przyciski tempa 36 px z tekstem 13 px" height line; the decision lists of rules that now cite D-334, D-501, D-130.

## Reaches beyond the dispatch

- `.runs/task-cycles/ekran-wyprawy/frozen-task.md` lines 34, 36, 77, 89, 90 (To do points 2, 3, 12, 14, 15), searched by number: the phone layout (what stands above the tabs „Program”, „Kronika”, „Plecak”) and point 15 for the exact words of the name of a part. Why: the plan quotes them only by reference (point 12, 15).
- `foundations/decisions.md` D-311 and D-276 whole (D-311 gives only the computer layout; the phone layout is in the task point 12 and D-276's *Verification*). `foundations/invariants.md` `design-token-contrast` (to confirm `running` and `on-accent` on `selected`). `src/browser/styles.css`, `src/browser/run-screen.css`, `src/browser/tokens.css`, `src/browser/view/controls/react-{joined-switch,more-menu,item-badge,button}.tsx`, `src/browser/kitchen-sink/run-control-samples.tsx` (parts), to describe the controls and their states as built.

## Choices

- The three new controls are written as entries in the exception list of "States of shared controls", in the shape of the existing ones (path, states, reason). Rejected: a new rule per control (more headings, the same content).
- The ⋯ entry does not repeat the opening, closing and focus sentences of D-501 (a rule repeats no decision); cost if wrong: a reader must open D-501 for them.
- The head-icon sentence in "No value in place of a design token" says the icon has words beside it and takes their colour; D-43 now lists only the flying plaque and the map drawing as icons with no text beside.

## Unread material

- The `maintain-styleguide` skill's step files (`recognize.md`, `settle.md` etc.): this slice is the cycle's author writing, not the refinement; I read `SKILL.md`, `styleguide/template.md` and `product-guidelines/template.md` whole. `.the-way/product-guidelines/styleguide/SKILL.md` whole.
- D-308 was cited, not read (D-334 names it for the bar of the running rule).
- Foundation entries row 33 (guidelines, general rules) not read as a separate entry; its content is in the slice's Goal.
- `foundations/decisions.md` D-322 rationale and D-40 *Rationale* read; the long tails of the *Rationale* of D-40 were cut by `cut -c` in my view and not read to the end.

## Searches not found or unclear

- Settlements rows 7, 8, 9, 12, 13, 16, 17: their target is a decision or an invariant, not this file; nothing to write here beyond the citations.
- Phone layout, what stands above the tabs: D-311 gives only the computer layout; the task point 12 was the source ("nagłówek, scena z ramką „Teraz / Potem”, wiersz ciała" over the tabs). Unclear whether the decision on the phone layout ("How is the screen of a map run laid out in the phone layout?") has an identifier in the log; I cited D-311 and D-276.
- The task says the tab keeps one height with and without a counter; code gives both the same `min-height` token (`--tab-height`, `--tab-height-dense`); no test of the height with a counter was found by `grep tab-height tests`.

## Working copies

`.runs/slice-26/` (edit scripts and two check outputs) stood in the worktree and was removed before returning.
