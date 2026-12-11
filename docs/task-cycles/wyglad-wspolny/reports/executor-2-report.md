# Report — executor of slice 2: the styleguide, the rules of the screens and the windows

- **Status:** done with concerns

Concerns, each for the orchestrator to settle (none blocks the slice):

1. **„Załóż” of the open „+ postać” tile.** To do 7 gives the main button to the buttons that send a form, „formularze ekranów gry” included. No game screen has a form with a submit button: only the login card has one (`<form>` stands in `src/browser/view/account-card.tsx` alone). The rule „The section „Drużyna” of Siedziba” still says „zwykły przycisk „Załóż””, and the plan makes no slice change it. Yet the sentence of slice 1 on the secondary action calls the open tile a state of a form. Recommended answer: „Załóż” stays plain, as at the base of the task, where D-274 gave the main look to a submit button and „Załóż” did not have it. The same holds for the two „Zapisz” of the program names. I changed nothing here.
2. **„od poziomu {n}” in Wiedza.** The task (To do 5 and 16) and slice 7 of the plan call it a group heading. In the code it is a suffix inside the line of a branch (`src/browser/view/knowledge-screen.tsx`, `Branch`), not a heading. I followed the task: the styleguide gives the suffix the look of a group heading (`text-strong`, body size), so a branch line holds a bright suffix after „· {n} stopni” in `text-label`.
3. **„Plan wyprawy” and cards.** The section stands inside the program panel, a block on `panel` on Programy and on the screen of a map run. The rule of To do 5 gives such a section a heading alone, while slice 12 of the plan says it „stands as a card of the program's place”. Slice 12 needs one answer; the styleguide states the general rule only.

## Files and commits

- `guidelines/styleguide-browser-view.md` — +183 −107.
- Commit `900a6535` — docs: :memo: describe the common look of the screens and the windows in the styleguide: section and group headings, cards, the collapser, the levels of buttons and the frames of the blocks over the screen.

Changed: a new rule „Section headings, group headings and cards”, placed right before „The screen Mapy”; the rules „The screen Mapy”, „The screen Wiedza”, „The screen Postać”, „Program editor”, „The window of a rule and of a rule group”, „Hints of the tutorial”, „The picture band of Siedziba”, „The section „Drużyna” of Siedziba”, „The section „Skrzynka” of Siedziba”, „The chronicle of a map run” and „The end-of-run window”. Each place the report of slice 1 listed is changed. No rule above the new one is touched.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 18 errors: quotations in `tests/view/*.test.mjs` (D-40, D-42, D-44, D-274) and the listing at `foundations/invariants.md:498` (`design-token-contrast`). None is about `guidelines/`. The count and the entries are those the report of slice 1 gives for the base; this slice touches no foundation and no test file. Run before the commit and again after it. Broken quotations stand in: account-screen, end-question, end-window, headquarters-screen, maps-screen, program-list, program-panel, rule-editor, rule-window, run-header, shared-controls and trip-plan.
- `git ls-files -z -- guidelines | xargs -0 rg -U -n 'window-frame|▸|▾'` — exit 0, three matches at lines 437–439: the sentence of slice 1 that forbids a bare „▸” or „▾” and keeps the sign of „zmień ▾”. No match describes a fold or a frame of today.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 error, 0 warn.
- Not run: `npm test` (the handoff's limit). No test written: the slice is prose of a guideline.

No check command ran longer than 15 minutes.

## Own-work check

Requirement most likely unmet: a rule from „The screen Mapy” on still states the old look beside a new sentence (a section or group name in `text-label`, a button at its old level, a frame or fold of before). Check: a search of those lines for `text-label`, `selected`, `window-frame`, `hint`, „Restart”, „niszcz”, the plain-button phrases, „zwijak”, „nagłówek w” and „sekcj”, each hit read, and To do 16 read item by item. Showed: the `text-label` left stands at field names, connectives, brackets and dates, and at the counts and notes named under „Other places”; the plain buttons left are ones To do 7 keeps plain.

## Walk

None: the slice changes a guideline file only and no behaviour of the running product.

## Reaches beyond the dispatch

- `docs/task-cycles/wyglad-wspolny/task.md` lines 36–39 (radii, card values, shadows; To do 16 names „the radius of item 1”), 65–66 and 129–141 (Q8 and its answer).
- `docs/task-cycles/wyglad-wspolny/plan.md`, searches and ranges of later slices — how they draw cards, headings and form buttons, so that the styleguide they read does not contradict them.
- `guidelines/styleguide-browser-view.md`, ranges of the common rules of slice 1 (about lines 262–460, 578–592, 695–860, 912–1068, 1114–1197) — to word the screen rules as they do.
- `foundations/decisions.md`: D-40 whole, D-180 whole, parts of D-44, D-52 and D-275, and D-274 and the styleguide at a2d43a64 — the meaning of `text-label` and what a form's button was.
- `src/browser/view/` (headquarters, knowledge-screen, map-catalog, program-panel, team-cards), `src/browser/maps-screen.css`, `src/browser/styles.css` (`.screen-area`), `src/browser/tokens.css` — which blocks hold the sections today and which token names exist.

## Working copies

None made. `.runs/executor-2/` was not created. One file of the output of a check, `.runs/x` under the worktree, was removed.

## Other places that state what changed

Searched the files git lists outside `.the-way`, `src/`, `tests/`, `docs/`, `guidelines/` and `foundations/` for „▸”, „▾”, `window-frame`, the background `hint`, „Opisy”, „Restart” as destructive, „Puść w pętlę” as a plain button and section headings: no hit. In `foundations/` the hits for „▸” and „▾” are the new entries that forbid them. In `guidelines/` nothing else states the old look. `src/` and `tests/` are the later slices'.

Named only, not changed, because the task does not name them: in `guidelines/styleguide-browser-view.md`, `text-label` still stands at „· {n} stopni” and „bez gałęzi” with the step numerals (The screen Wiedza), at the time and „Wykonano {n}×” and the counts of a group header (Program editor), at the percent of the legend and the rule number (The end-of-run window). D-40 gives `text-label` to the name of a field, a date, a joining word and the lines of a bracket; these uses were outside it before this task too.

## Unread material

none

**Searches not found or unclear:**

- The width of the belt of a section heading is 4 px in the task, while the token `--bar-width` is 2 px and the task names no token for the belt: the rule states 4 px and names no token.
- Whether „{m} z {n}” of a region header of Mapy and the count of a „Co daje” header are counters beside a heading (`text-secondary`) or part of it: the task does not say, and the styleguide keeps them parts of the heading, as it did.
- The task's „formularze ekranów gry” (concern 1).

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| One new rule for headings and cards before „The screen Mapy”, which the screen rules point to | the same sentences repeated in each screen rule | a rule moved or split |
| On Siedziba and in the left area of Postać each section is a card, not the block that holds them: „Drużyna”, „Skrzynka” and „Wyposażenie” are cards (To do 5 names only the map card, „Kto idzie” and the end window as heading alone; slices 7 and 8 say cards) | one block with sections that have a heading alone | a few sentences and the markup of slices 7 and 8 |
| The region of the map catalog has a heading alone, since it lies in the catalog's block | a card for each region | one sentence and the markup of slice 9 |
| The titles at 24 px are listed together: screen titles, the map name, the program name, the login form's heading, the title of the end window (plan's choice and slices 7–14) | titles stated only in each screen's rule | a name moved off the list |
| The radii (8, 10, 12 and 4 px) and the sizes are written as numbers, as slice 1 writes them; no token that does not exist yet is named | token names the token slice has not made | a number to keep in step with the token file |
| The rule of the map card's title drops „odczytany z jej strony” and the old game, which the new value of the token makes false | leave the source in the rule | one clause |
| In a rule group header, the space above and below the 48 × 48 px field of the collapser belongs to an element that takes the click and holds no button, keeping the principle of the rule on bare headers | say nothing of that space | a tap beside the collapser folds the group in place of opening it |
| „Załóż” stays described as a plain button (concern 1) | make it the main button | one sentence and one button kind |
