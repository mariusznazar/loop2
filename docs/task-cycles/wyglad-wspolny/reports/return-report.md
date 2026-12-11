# Return step — wyglad-wspolny

**Status:** done

## Commits and files

- `4c471ea4` — `docs: :memo: bring the foundation to what the common look made true: …` (range starts at the reviewed head `7d58498a`)
- `foundations/decisions.md` +62 −46 (with `src/browser/styles.css`: 2 files, 62 insertions, 46 deletions in all)
- `src/browser/styles.css` — two comments only (no rule changed)

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors`.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, `0 error, 0 warn, 126 info`.
- `npm test -- tests/view/shared-controls.test.mjs` (focused run, after the comment edit in `styles.css`) — exit 0, 129 pass, 0 fail.
- Not run: `npm test` with no file (the handoff forbids it; the final gate is CI on the request).

## The foundation compared with the code

Compared D-499, D-500, D-501, D-39, D-40, D-42, D-44, D-274, D-275, D-276, D-277, D-279, D-27, D-199, D-311, D-396, D-180, D-298, D-261, D-416, D-288, D-296 with the code and the tests of the range, and the part map, the glossary, the invariants and the environment facts. What the foundation step wrote (rows 1–23) holds against the code; the places below stood untrue and are corrected.

## Decisions changed by this step (each in `foundations/decisions.md`)

Places that stated as holding what the change altered:

- **D-272** (*Verification*): „the band over the screen's panel and its heading” is now „the band over the title and the cards of Siedziba”.
- **D-389** (*Verification*): „the band over the panel of Siedziba” is now „the band over the title and the cards of Siedziba”. Its *Rationale* („over the screen's panel”) stays, as a *Rationale* does.
- **D-421** (binding sentence): the list of what `src/browser/styles.css` holds now names the card of a section (`.card`, `.card-stack`, `.dense-place`), the headings (`.section-heading`, `.group-heading`, `.group-heading-count`) and the shared controls with the kinds and variants of the button, the collapser, the switch of a setting and the bar of tabs. The one paragraph of 314 words (limit 300) is split in two at „It holds also the common layout”; no word of the rest changed.
- **D-343** (binding sentence and *Verification*): „a row of filter buttons in the look of the pace buttons” is now „each a rounded pill of the shared button with its text at 12 px, the picked one in the look of the picked pace button (D-130)”; the *Verification* says „as rounded pills, the picked one in the look of the picked pace button, and not as tabs”. The quoted start of the sentence („Over the list of the chronicle stands a row of filter buttons”) is unchanged for the tests that quote it.
- **D-331**: read whole against `src/browser/maps-screen.css`; its binding sentence and *Verification* hold (the picked row of the catalog stays on `highlight` with a bar in `positive`, and „its bar in `selected`” stays a violation); its *Rejected* is left. No change.

Verification clauses: where a test now holds part of a sentence the part is named by `tests:` and taken out of the pair of examples (the tests are those that carry a line `decision:` for the entry, or the ones the quotation of a sentence names):

- **D-500**: the whole *Verification* is now `tests:` (the collapser 32 px / 40 px, framed in `control-border`, its chevron; the rows of the trees of Postać and Wiedza, the header of a rule group, „Plan wyprawy”, the row of the solved maps and the row of the credits each starting with it; the row on `highlight` and folding on a click; the keyboard at the collapser alone with `aria-expanded`; a click off the collapser on a group's header opening the group; no bare „▸”/„▾” and no `details`; the touch target in the phone layout). The pair is gone: no part is left for it.
- **D-501**: `tests:` added (the switch as a button with `aria-pressed`, text the label alone, track and knob hidden from the reader, in the roles of D-40 in each state); the pair stays for „Opisy” standing as the switch in the window of a rule and for a switch made by a screen for itself, which no test holds.
- **D-499**: `tests:` added for the bar in `accent` at the left of a section heading (Siedziba, Postać, Wiedza, Mapy, the region headers of the catalog, „Plan wyprawy”); the pair stays for the other uses, which tests of D-274, D-276 and D-40 hold under their own sentences, not under this one.
- **D-40**: `tests:` gained the switch of a setting in the roles of its states (off, on, disabled, pointer changes the background alone) and the window of the end of a run on `panel` in `accent` with its own shadow; from the pair left out the hint and window on `panel` in `accent`, „Opisy” off and on, the violations „a hint on a background of a hue of its own or on a signal colour”, „the label of „Opisy” in `text` while it is off or on” and „a hint framed in `divider`”.
- **D-276**: `tests:` now holds the look of a tab (chosen: `text-strong` and a line in `accent`; unchosen: `text-secondary`; counter in `text-label`, `accent` while it invites, `text-disabled` locked), the bar at the top and the bar that scrolls sideways (fade, chevron, snap, chosen tab into view); the pair keeps only the login card switch drawn as tabs, the absence of arrow keys and `role="tab"`, and the pace buttons not drawn as tabs.
- **D-274**: `tests:` now holds the three levels with their states, „Wybierz mapę →” as the larger main button, „Zapisz”, „Zapisz w programie” and „Załóż” as main, and „Kup”, „+ reguła”, „+ dodaj grupę”, „Oceń na 12 ziarnach” and „Puść w pętlę” as actions of a section, „Cofnij” plain; the pair keeps „Zaloguj się” as the main button of the login form, „Restart” plain in the header and its violations (two main buttons in a header, „Restart” in `accent`, a role besides `accent` and `on-accent`).
- **D-279**: `tests:` added (the frame of a destructive button in `danger` at rest and under the pointer); the pair no longer holds „Zakończ” in `danger`.
- **D-44**: `tests:` gained „Pauza”/„Wznów” main, „Restart” plain and „Zakończ” destructive in the header and in the end window, and the main button and the action of a section as kinds of the shared button; the pair no longer holds those.
- **D-311**: `tests:` gained „Pauza” or „Wznów” main, „Restart” plain, „Zakończ” destructive; the pair no longer holds „Pauza” filled with `accent`, „Restart” plain, „Zakończ” in `danger`, and „Zakończ” filled or main.
- **D-396**: `tests:` gained the collapser drawn 40 px with its row taking the touch over 48 px and the switch holding the touch target; the pair no longer holds the collapser example.
- **D-180**: `tests:` says the section folds by the collapser that starts its row; the pair no longer holds „the folded line with the collapser” and „folded by a bare „▸””.
- **D-199**: `tests:` gained „Kup” as the action of its section, „Cofnij” plain and the tree folded by the collapser; the pair no longer holds „the small sign „▸”” and „„Kup” filled with `accent`”.
- Left as they were, because no test holds more of them than their clause already says, or the change wrote nothing of them: D-277 (the tests quote only the item marked; the look of the mark stays a pair), D-27, D-298, D-261, D-275, D-39, D-42, D-45, D-416, D-288, D-296.

Searched (every tracked file outside `.the-way`, any whitespace between words, line breaks included) for `window-frame`, `--hint`, `` `hint` ``, `<details`/`<summary`, „▸”/„▾”, „Restart” with destructive, „Wejdź”/„Załóż”/„Zapisz” with plain, the pace buttons, counts of looks and roles, the old text sizes. Found in the foundation and the guidelines only the new entries that forbid the old forms, the *Rationale* and *Rejected* of decisions and *Bad* examples. The „Wejdź — wybierz postać” bar is a plain button in the code and in the styleguide (D-327, D-44), consistently; no decision calls it main.

Product comments corrected (the only code touched, `src/browser/styles.css`):

- the comment above `.button` counted „ten looks beside the plain one” and listed ten and the main look: now „eleven looks beside the plain one”, listing all;
- the comment of the shell of the phone layout named „the area and its frame”: now „the area, a card of a dense place, and its frame”.

## Invariants, environment facts, glossary terms, part map

- **Invariants:** none written or changed by this step. `design-token-contrast` was changed by the foundation step (row 23) and its test by Slice 3; its text agrees with `tests/invariants/test_design_token_contrast.py`.
- **Environment facts:** none written. The change rests on the author's mockups and on his choices of values; the mockup folder is private notes, not a source of a fact in the sense of the template, and the styleguide's rule „Every value with its source” carries its kinds of source (Settlements rows 1 and 5). WCAG 2.2 and Android's guidance are held by the facts already there.
- **Glossary terms:** none new beyond the three the foundation step wrote (`collapser`, `action of a section`, `switch of a setting`). „Belt”, „dense place”, „card” and „pill” stand in the code and the styleguide only; no sentence of the foundation's English text uses them in a meaning that a reader of the field would read wrongly (I used „bar” in the clause I wrote).
- **Part map:** no change; the new files stand under the globs of `browser-view` (`src/browser/view/**`, `tests/view/**`), and the foundation check finds no file claimed by none.

## Projected entries written whole or in part

By the foundation step, commit `0127dd4f`, rows 1–23 of the plan's table (D-499, D-39, D-40, D-42, D-44, D-274, D-276, D-277, D-279, D-261, D-298, D-500, glossary `collapser`, `action of a section`, `switch of a setting`, D-27, D-199, D-311, D-275, D-396, D-180, D-501, invariant `design-token-contrast`), each the part the code makes true. This step changed their *Verification* as above. No projected entry was left unwritten that the code makes true; the three the cycle added (D-416, D-288, D-296) stand as the foundation step wrote them.

## Rows of *Settlements to record*

All eight go to the styleguide (`guidelines/styleguide-browser-view.md`), written by Slices 1 and 2 and later slices; compared with the code and left as they are:

1. Kinds of source of the mockups' values — rule „Every value with its source”, list of kinds (about line 669).
2. Screen title 24 px in the phone layout — rule „Two layouts and one threshold between them” (about line 783).
3. The end-of-run window frame in `accent`, its item „Otwarte dla człowieka” — rule „The end-of-run window” (about lines 2717 and 2804).
4. The one larger main button, 52 px / 17 px — rule „Main button, secondary action and tab” (about lines 917 and 953).
5. The source of a value a threshold of contrast changed — the same list of kinds (about line 672).
6. Sizes of shared controls by place — rule „Main button, secondary action and tab” (about lines 981–1010).
7. Section headings, group headings, the credits' caption and cards — rule „Section headings, group headings and cards” and the rules of the screens.
8. Which blocks over the screen cast a shadow — the rules „Hints of the tutorial”, „Menu bar, the menu „Konto” and the list of programs”, „The window of a rule and of a rule group” and „The end-of-run window”.

No row is written to a decision; no choice stayed that binds after the merge and is not a row (the rows of the cycle's questions table that remain are the cycle's: for example which token of text size passes into which size).

## Other places that state what changed

- Searched as above. Changed: the places listed under *Decisions changed* and the two comments of `styles.css`.
- Named only, outside this step: `src/browser/program-panel.css` (about lines 114–130) holds the rules `.trip-editor`, `.trip-editor h3, h4` and `.trip-editor section`, which match no element of `src/browser/` and still write `text-label` for headings (from Slice 12's report): dead CSS the change did not cause.
- Found and left as true: `README.md:78` and `:92` (taken from Slice 15's report, not re-read), `.claude/skills/loop2-play/SKILL.md:92` and `.agents/skills/loop2-play/SKILL.md:92` („Załóż” without a kind; my own search found no kind stated), the styleguide and `guidelines/coding-browser-module.md` (they already say the new look, the kinds, the variants and the shared controls).
- Items the slices named as untrue: the `camp.tsx` comment, the lines of the styleguide on „+ warunek”/„+ nawias”, the list of kinds of the shared button in the browser-module guidelines, the rule on the stylesheets in the styleguide — each was already corrected by a later slice; checked against the file.

## Defects left uncorrected

- The dead rules above in `src/browser/program-panel.css`.
- D-44's list of kinds does not name the collapser, while D-500 calls it a kind of the shared button (the foundation step's choice, kept: the projected D-44 did not name it).

## Unread material

The task document I read whole to line 170 and in part after it: *Questions to settle* Q1–Q11 whole, *Context*, *Questions carried to cycle*, *Decisions in play* (the projected entries), *Settlements to record*; I did not read the *Out of scope* tail. The plan: *Foundation entries* whole, the other sections not. The executors' reports: their sections „Other places that state what changed” and, for Slice 7, „Left for the orchestrator” (as the handoff directs), not the rest. `review-whole-report.md` and `review-whole-fix-report.md`: not read (the handoff names them for the review of the whole change, whose items are not about places that state the old); `fix-whole-report.md`: its „Other places” section only. `elements/*/examples.md`: not read. The decisions' *Rationale* of D-40 and D-42 I read whole; the other decisions only in the parts named.

## Searches not found or unclear

- The projected entries' „tests: TODO — …” clauses the handoff speaks of: none stood in `foundations/` (the foundation step had left none); I named the tests in the clauses above.
- Unclear: whether a test that quotes a sentence of one decision holds the same fact under another decision's example (for example the chosen-tab line in D-40's pair, held by tests of D-276). I removed from a pair only what a test quotes under that decision's own sentence and left the rest.

## Reaches beyond the dispatch

- `foundations/environment_facts.md`, `foundations/glossary.md`, `foundations/invariants.md` (headings and the entries `design-token-contrast`, `design-token-sources`), `foundations/part_map.md` (the head): to compare the other elements with the code.
- `.the-way/elements/decisions/template.md` (section „Verification”), `.the-way/elements/environment-facts/` (`SKILL.md`, `decide_entry.md`, `template.md`), `.the-way/elements/glossary/template.md` (section „Which words take an entry”): for the rule of the pair and the clause `tests:` and to decide that no fact and no term is due. Not named in the handoff.
- The test files named in the clauses above (cases and their `decision:` lines): to check what each holds.

## Working copies

`.runs/return/` in the task's worktree held my scan and dump scripts and their outputs. It was removed; nothing remains. No worktree or clone was made.
