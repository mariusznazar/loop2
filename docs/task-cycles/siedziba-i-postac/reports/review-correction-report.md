PASS 73c14e1f761ec20661267eadec2a67920be04945

# Review of correction 1 and of the fix of the reading's findings — task `siedziba-i-postac`

Range `3003a08118b5468f9333bdc8567ac6d8dedf8188..73c14e1f761ec20661267eadec2a67920be04945`; `git rev-parse
HEAD` of the worktree `the task's worktree` is `73c14e1f…`, the head
given. Six commits: `7a33b8a3`, `3d517b75`, `af029dee` (correction 1 for the human's remarks) and `78d9732c`,
`adf8e8b8`, `73c14e1f` (the fix of `reports/reading-findings.md`). 15 files, +273 −32. Reviewed as
`.the-way/task-cycle/review/fix.md` gives, the remarks of `reports/correction-1-remarks.md` in place of a
findings file for the first part. The agent's report `reports/correction-1-report.md` was read as claims and
checked against the diff, the mockups and focused runs.

Counts: 0 blocking findings, 1 Minor finding new in the diff (within the task), 0 out of scope; the findings
file: 7 fixed, 1 contested and kept unchanged (Minor, blocks nothing).

## The human's remarks (correction 1)

- **Remark 1** (unseen states let through) — nothing asked; nothing changed. Made.
- **Remark 2, tabs** — made. The shared tab reads `padding-inline: var(--tab-padding-inline, var(--space-l))`
  (`src/browser/styles.css`, `.tabs > .button.tab`), and each screen gives its bar the value of its mockup
  through a token with its source: Siedziba 28 px (`siedziba.html` line 182, `#app:not(.phone) .ptabs button
  { flex:none; padding:4px 28px }`) and 2 px in the phone layout (lines 153–154, `.ptabs button { flex:1; …
  padding:4px 2px }`); Postać 20 px (`postac.html` line 123, `padding:10px 20px`) and 4 px (line 125, `.phone
  .tabs button { flex:1; padding:6px 4px }`); the screen of a map run the default 16 px (`przejscie.html` line
  122, `padding:6px 16px`) and 2 px (line 123, `flex:1; padding:6px 2px`); the login card, which no mockup
  draws, the default. I read each cited line in the mockups: every value and line number is right. In the phone
  layout the tabs take `flex: 1 0 0%`, `min-width: max-content`, no gap and the container's ring room pulled out
  by `margin-inline: calc(-1 * var(--space-xs))`, so two tabs take two halves of the bar, as `postac.html` draws
  two and `siedziba.html` draws its three. `ReactTabBar` stands in `headquarters.tsx`, `character-screen.tsx`,
  `account-card.tsx`, `tabs-area.tsx` and the kitchen-sink page alone (search); each was covered by the agent's
  walk, and the shared change is held by a new case in `tests/view/shared-controls.test.mjs` and a case per
  screen (`headquarters-screen`, `character-screen`, `tabs-area`), all green in my run. The `.tabs` class is used
  by the bar alone. See n1 for the width of a tab in a bar that does not fit.
- **Remark 2, pick cell** — made. `.button.pick-cell` reads `background: var(--pick-cell-fill, transparent)`,
  and `.gear-pick-place` sets `--pick-cell-fill: var(--panel)`: the cells stand on `panel` in the block of the
  pick on `highlight`, as `postac.html` line 81 draws (`.pick .cell { … background:var(--panel) }` in `.pick {
  background:var(--panel2) }`, `--panel2` being the value of `highlight`). Only `character-gear.tsx` sets that
  class (search: `ReactPickCell` stands in `character-gear.tsx` and `rule-pick.tsx`), so the rule panel's cells
  keep no fill. The greyed cell under the pointer keeps the place's fill (`.button.pick-cell.greyed:hover`).
  Contrast: the cell's text, reason and frame stand on `panel` in roles the invariant `design-token-contrast`
  already holds there (every text role but `text-disabled` 4.5:1 on `panel`, `control-border` 3:1);
  `tests/invariants/test_design_token_contrast.py` passes.
- **Remark 2, archetype and „Kieszeń”** — let through; nothing changed. Made.
- **Remark 3** — made. `tests/view/accounts-screen.test.mjs:363`, `tests/view/character-gear.test.mjs:718`
  and `tests/view/character-screen.test.mjs:262` now say what the assertions hold; the case of the chest tiles
  in `tests/view/headquarters-screen.test.mjs` carries `decision: D-44 "The screens build from the shared
  controls as well the tile of a slot of the gear (D-461), …"`, the whole fourth paragraph of D-44, which names
  the item tile; the foundation check accepts the quotation.
- **Remark 4** — nothing asked; nothing changed. Made.
- **Remark 5** — the reading itself (`reports/review-reading-report.md`); its findings are the second part
  below.
- **Remarks 6–11** — accepted by merging; nothing changed.

## The findings file (`reports/reading-findings.md`)

- **B1 — fixed.** D-499's *Verification* now reads „… with its size and its colour in `text-strong`, on the
  screens Wiedza and Mapy, in the region headers of the catalog of maps and in the section „Plan wyprawy”; …”
  (`foundations/decisions.md:5671`); nothing else of the entry changed.
- **B2 — fixed.** D-40's *Rationale* names „the field of the picture in the header card of the screen Postać”
  among the things on `highlight` and adds „The field of the picture on the card on Siedziba keeps `panel`, as
  D-446 gives it.”; its *Rejected* names „the field of the picture in the header card”. D-40 and D-446 now agree,
  and so does the code (`character-portrait.css`).
- **m1 — fixed.** The messages at `:280`, `:637`, `:718`, the names at `:605` and `:665` and the comments at `:4`
  and `:603` of `tests/view/character-gear.test.mjs` speak of the sentence at the top of the tab and the second
  column; assertions unchanged. The remaining „under the heading „Wyposażenie”” are D-287's quoted words and
  the heading of the pick, a real element: right to leave.
- **m2 — fixed.** The header-card case quotes D-446 „At the top of the screen Postać, under „← Siedziba”,
  stands across the content the header card of the character”.
- **m3 — fixed.** The rule „The section „Drużyna” of Siedziba” says D-499 gives the frame to what stands open
  beside or over its list, as a tile of the chest or a row of a list, and that the plaque stands in no list.
- **m4 — fixed.** D-421's *Verification* (complies) names „the rules of the folded credits of the login card
  and of the window „Autorzy grafiki” over Siedziba in `src/browser/credits.css`”.
- **m5 — fixed.** The rule „Main button, secondary action and tab” lists Siedziba among the screens with tabs
  of 52 px, and the source of `--tab-height` adds `siedziba.html` line 163 (`.tv-line .ptabs button {
  min-height:52px; … }`), which I read there.
- **m6 — contested by the orchestrator, kept as it stands.** The rules still repeat values and decisions against
  `.the-way/product-guidelines/template.md`; I recommended letting it through, it is Minor and blocks nothing,
  and it goes to the request's list as the orchestrator says. Not reopened.

### The direct edit of the foundation

The three entries were edited in `foundations/decisions.md` directly. Against
`.the-way/elements/decisions/template.md` and the skill's rules: no binding sentence of D-499, D-40 or D-421
changed (the diff touches *Verification* of D-499 and D-421 and *Rationale* and *Rejected* of D-40 only), so the
limits the script counts on binding paragraphs (1–3 sentences, 300 words each, 600 in all) are untouched, and
no line `decision:` can lose its quotation (quotations stand in binding sentences alone). D-499's *Verification*
keeps the form `invariants: … tests: <parts in words>. An agent compares …` with no path or test name; D-421's
keeps `an agent compares a change with the decision:` with its `complies`/`violates` pair, the violating example
unchanged; D-40's *Rationale* and *Rejected* stay whole, as a decision whose sentences tests hold must keep them.
The new *Rationale* sentence cites D-446 by its number, which the foundation holds. `foundation_check.py` exits 0
with 0 errors.

## New findings in the diff

### Minor

- **n1 — within the task.** `src/browser/styles.css`, the phone block, `.tabs > .button.tab { flex: 1 0 0%;
  min-width: max-content; }`: `max-content` replaces the `min-width: var(--touch-target-min)` every `.button`
  takes in the phone layout, so a tab of a bar whose tabs do not fit, with a name narrower than about 44 px at
  2 px of padding (such as „Teren”), would stand under the 48 px width D-396 requires („Every control of the
  phone layout … has a touch target at least 48 px high and 48 px wide”). No screen shows it today: every bar
  of the game fits its width, so its tabs grow to equal parts (the agent's walk: 149–172 px), and the
  kitchen-sink's four made-up tabs are 70–91 px. The comment of the phone block of `styles.css` (about line 1306,
  every button „at least `--touch-target-min` high and wide”) and the styleguide's *Bad* of „Everything is done
  by touch…” („przycisk … węższy niż `--touch-target-min`”) now hold an exception they do not name. Fix:
  `flex: 1 0 var(--touch-target-min)` in place of `flex: 1 0 0%` (an equal basis keeps the parts equal, and with
  no shrink no tab falls below 48 px), keeping `min-width: max-content`; the case in
  `tests/view/shared-controls.test.mjs` then reads that basis. Minor: a latent breach with no screen that shows
  it.

## Declined to judge

- The 8 px gap between the tabs in the computer layout, which the mockups do not draw: the remark asks for the
  width of a tab, and the human let the rest of the differences from the mockups through (remark 2, „resztę
  przepuść”).
- The fill of the pick cells of the rule panel and the program editor (`program.html` line 120 draws `panel2`):
  the remark names the pick of an item; the agent left them as they were, and the human let the rest through.
- `prettier --check` failing on the table of `guidelines/styleguide-browser-view.md`: at the base too, outside
  the scope of the invariant `prettier-source-format`, not made worse.
- The 4 px of the tab bar's container that the phone measurement of the loop2-play skill now lists as signs:
  they lie inside the page's padding, the agent measured no scroll to the side, and no rule counts them.

## Checks

| Check | Command or method | Result |
|---|---|---|
| Head | `git rev-parse HEAD` in the worktree | `73c14e1f…`, as given |
| Pin | `git -C .the-way rev-parse HEAD` in my worktree of `73c14e1f` | `c81d2fa3…`, the pinned commit |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree, read-only) | exit 0, „0 errors” |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree) | exit 0, 0 error, 1 warn (the agent reports it as there before), 128 info |
| Dependencies | `npm ci --no-audit --no-fund` in my worktree | exit 0 (05:54:38–05:55:03) |
| Focused tests (my worktree), each `npm test -- <file>` | `tests/view/shared-controls.test.mjs`, `headquarters-screen.test.mjs`, `character-screen.test.mjs`, `tabs-area.test.mjs`, `character-gear.test.mjs`, `character-gear-pick.test.mjs`, `accounts-screen.test.mjs`, `account-screen.test.mjs`; `tests/invariants/test_design_token_contrast.py`, `test_design_token_sources.py`, `test_browser_view_token_values.py`, `test_application_build_kitchen_sink.py` | exit 0 each (05:55:08–05:56:30) |
| Formatter | `node node_modules/prettier/bin/prettier.cjs --check` on the five changed stylesheets and the eight changed test files | exit 0 |
| Linter | `node node_modules/eslint/bin/eslint.js` on the eight changed test files | exit 0 |
| Mockups | read `siedziba.html` lines 150–184, `postac.html` 78–82 and 120–127, `przejscie.html` and `samouczek.html` 119–124 | every cited value and line holds |
| Other bars and cells | search for `ReactTabBar`, the class `tabs`, `ReactPickCell` and `pick-cell` in `src/browser` | as listed above |
| Other places of the old values (WAY-420) | search for the tab's padding and natural width and the pick cell with no fill in `src`, `guidelines`, `foundations`, `tests` | the changed places only, but n1's comment and *Bad* |
| Not run | the full gate (held back by the cycle's start argument); a walk in a real browser (the agent's walk and screenshots are claims I checked against the mockups and the code, not re-walked) | unverified |

No command ran longer than 15 minutes.

## Reaches beyond the message

- `.the-way/task-cycle/review/fix.md` (read whole); `correction.md` named in the message does not stand in
  `task-cycle/review/` of the pinned the-way (only `SKILL.md`, `fix.md`, `whole_change.md`), so `fix.md`'s
  paragraph on corrections was my rule.
- `.the-way/elements/decisions/template.md`, sections *Verification* and *Binding sentences* and the table of
  fields; the skill's rules by search for *Rationale*: to judge the direct edit.
- `src/browser/styles.css` lines 560–640 and the phone block (the bar of tabs) and
  `guidelines/styleguide-browser-view.md` lines 900–960 (the touch rule): for n1.

## Working copies

My worktree `.runs\review-reading\head2` (detached
`73c14e1f`, `.the-way` populated, `npm ci`) was removed with `git worktree remove --force`; my diffs and run logs
in `.runs/review-reading/` were deleted. Remains, from the reading:
`.runs\review-reading\index-head.md`. The reviewed
worktree is unchanged (`git status --short` empty).

## Unread material

- `reports/reading-findings.md` read in its headings only: its B1, B2 and m1–m6 are those of my report of the
  reading, copied, and I judged each against that wording and the diff.
- `.the-way/elements/decisions/skill/SKILL.md` searched for *Rationale* only, not read whole; the template read in
  the sections named above.
- `guidelines/styleguide-browser-view.md`: read in the changed lines and the rules around them (500–512,
  1060–1110, 1644, 1801, 2749) and the touch rule; not whole.
- The agent's screenshots were not opened.

## Searches not found or unclear

- `.the-way/task-cycle/review/correction.md`, which the message names: not found at the pinned commit.
- The mockup of the login card's tabs: none draws them (the agent says the same); the default 16 px stands.
