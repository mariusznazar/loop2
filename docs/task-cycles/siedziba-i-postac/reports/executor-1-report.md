done with concerns

# Executor 1 report — slice 1, task `siedziba-i-postac`

Concerns (none blocks the slice): the new file paths the rules must name stand as dead-path warnings until the code slices create them (see Checks); a few readings of mine where the task is silent are listed under "Choices" and "Searches not found or unclear".

## Files changed and commits

- `guidelines/styleguide-browser-view.md` — 401 added, 214 removed lines (the four rules only).
- Commit `4d2ee555` — `docs: :memo: describe Siedziba with its tabs, the cards of the characters, the grid of the chest and the details of an item, and the screen Postać with its header card and tabs, in the styleguide`. Staged and committed with an explicit path; tree clean afterwards; nothing under `.runs/` committed.

## What was written

The four rules keep their headings. The method of `maintain-styleguide` (`styleguide/template.md`: each rule keeps the fields Decision, Invariant, Good, Bad; every meaning from the task's settlements and the decisions; no value written from memory; the body in the language the product writes its guidelines in) was followed; `SKILL.md` and `orchestrated_mode.md` govern the refinement and add nothing to writing a rule.

- The picture band of Siedziba: the band, then the title with its one sentence (D-502), and the order of the rest of the screen.
- The section „Drużyna” of Siedziba: the row of the report above the tabs, the tabs with their counters and the entering rule, the plaque with „ⓘ” and its explanation, the grid, the card of a character (frame, picture, name, line of what it does with the dot, report rows, the button at the foot, the link of the whole card), „+ nowa postać”.
- The section „Skrzynka” of Siedziba: the bar, the grid in both layouts, the item tile, the details (window and sheet, place, closing, layer under the sheet, following the chest, content), the link „Autorzy grafiki” with its window, the shared parts.
- The screen Postać: „← Siedziba”, the header card, the tabs, the tab „Wyposażenie” (sentence at its top, two columns, tiles on `highlight`, wear rows with icons, pick in a block on `highlight`), the tab „Umiejętności” (row in columns, bar 6 px, branches).

The sentences the *Goal* asks for "word for word" are in the file in Polish, the language of the file (`product-guidelines/template.md`, "Language": the body is in the product's language; a mixed-language file is worse). I translated them closely, clause for clause, and checked each by a script that normalises whitespace (own-work check below). If the orchestrator wants the English sentences themselves in a Polish file, say so; that would be a change of the file's language convention.

## Checks (command, exit code)

- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 86 lines, **0 lines about a file of `guidelines/`**. On the slice's base: exit 1, 86 lines, 0 about `guidelines/`; the two outputs are identical when sorted. The 86 are the broken quotations in test files that Slices 3-5 and the code slices re-point (expected by the *Goal*).
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 error, 14 warn, 141 info. On the base: exit 0, 0 error, 0 warn. All 14 warnings are `dead-path` for files the rules must name and which do not exist yet: `src/browser/view/over-screen.tsx`, `src/browser/over-screen.css`, `src/browser/view/item-details.tsx`, `src/browser/item-details.css`, `src/browser/view/character-portrait.tsx`, `src/browser/character-portrait.css`, `src/browser/view/resurrection-plaque.tsx` (the paths of the *Goal*'s "shared parts" sentence, repeated in the rules where each part is used). They disappear when the code slices create the files. A warning does not stop the tests.
- `git ls-files -z -- guidelines | xargs -0 rg -U -n 'Skrzynka\s+22/60'` — first run printed one match, my own text in the *Bad* of the rule „Skrzynka” (I had named the old heading as a bad example); I reworded it and ran again: no match.
- `git ls-files -z -- guidelines | xargs -0 rg -U -n 'Wskrzeszenie\s+drużyny:\s+użycia'` — no match (read from the printed output, which was empty).
- `git diff --cached --check` — clean.
- Not run: the product's full gate (`npm test`), by the cycle's rule; no screenshot or walk (no screen changes).

## Failing test first

None: the change is prose in a guideline, no test is written or changed (`make-change` §2, "prose"). No invariant's test.

## Own-work check (WAY-164)

Requirement most likely not met: the sentences the *Goal* names word for word (focus, place of the window, shared parts) and the settled values of rows 2, 7, 9, 11-15 must all stand in the four rules, in the right rule, with no clause dropped. Check: a script that reads the guideline, collapses whitespace and counts each sentence (focus of the details, of the plaque, of „Autorzy grafiki”, after „Zatrzymaj” in the header card and on a card, after „Zamknij”; the place of the window and „stoi według tej samej reguły przy swojej plakietce”; the shared parts sentence with its four paths; „w skrzynce: 2”; 6 px / `--bar-width` × 3 / 3 px / 6 px; scales 1,3125 and 2,25; the dot with its colours; 56 px columns stretched to the row; the amber frame instead of shadow; „tuż pod jej nazwą”). Result: every one counted exactly once (the last two phrases counted 1 and 2). It also caught one thing: the phrase „Skrzynka 22/60” stood in my own *Bad*; reworded (see Checks).

## Reaches beyond the handoff (what, where, why)

The section's *Read* names the foundation entries by rows 1-3, 6-9, 16-18, 24 and 27. The four rules also cite, and had to agree with, entries outside that list. I read these, each from its heading, as given by the handoff's table of ranges where it gives one:
- D-282 (`foundations/decisions.md:4667`), D-246 first sections (`:10172-10211`), D-389 first part (`:11723-11757`), D-475 and D-474 (`:14524-14553`), D-274 (`:5506-5534`), D-330 (`:11636-11655`), D-280 first sections (`:4527-4555`), D-467 (`:14369-14385`), D-461 (`:14306-14326`), D-445 (`:4940-4964`), D-201 (`:8009-8027`), D-44 (`:5227-5249`), D-276 (`:5568-5596`), D-286 (`:4763-4782`) — why: the rules state the order of Siedziba (D-246 row above the tabs, D-389 band over the heading, D-286 sentence above the band), the main button on the card (D-274, D-330, D-280), the shared-control kinds (D-44), the tabs (D-276), the order of pieces (D-474, D-475), the wear words and the pick (D-467, D-461), and the figure (D-445); I did not rewrite what they hold.
- The styleguide's other rules, read in the ranges *Read* names plus `guidelines/styleguide-browser-view.md:734-920` (Two layouts, Nothing scrolls, Touch, Checked in both layouts) and `:2711-2830` (the end-of-run window) — why: to cite their rule names correctly and to copy the way a block over the screen is described.
- `src/browser/tokens.css` (token names for text sizes and spacing; `--font-size-heading` is the 17 px "name" size of the task's `--fs-name`) — why: the rules name existing tokens only.
- `.runs/executor-1/` held my copies of the check outputs and the splice script; see the working-copy line.

## Choices (way rejected, cost if wrong)

1. Where the parts of the screen go among the four rules (the task fixes the rule headings, not where each part stands): the band rule holds the band, the title and its sentence; the „Drużyna” rule holds the row of the report, the tabs with their counters and the entering rule (both tabs share them) and the plaque; the „Skrzynka” rule holds the shared parts sentence, the details, the place and closing of blocks over the screen and the link „Autorzy grafiki” with its window. Rejected: a fifth rule or heading (the *Goal* says the four keep their headings). Cost if wrong: Slice 2 or a later edit moves a paragraph; no meaning changes.
2. The language of the "word for word" sentences: Polish translation (above).
3. No file path of a module the plan may remove or rename (`headquarters.tsx`, `team-cards.tsx`, `character-screen.tsx`, `team-lines.ts`, `camp.tsx`, `credits-section.tsx`) is named in the four rules; the stylesheets that stay (`src/browser/headquarters.css`, `src/browser/character-screen.css`, `src/browser/styles.css`) and the paths of the *Goal* are. Rejected: keeping the old paths (a dead path the moment the code slices run). Cost if wrong: a reader finds a screen by its name, not by a module path.
4. I did not name token names that do not exist yet; where a length is not a layout size, the rules point to the file of tokens by the rule "No value in place of a design token". Existing names are used (`--font-size-heading`, `--font-size-title`, `--bar-width`, `--touch-target-min`).
5. The rule „Postać” drops the sentence "Ekran nie wnosi ... wartości tokenu" and the same in „Drużyna” and „Skrzynka”: the code slices add lengths to the file of tokens, so the old sentence would become false.

## Adaptations of the plan to the code (small, one line each)

- The *Goal*'s "Added at the foundation step" places („+ postać” at lines 2591, 2592, 2625, 2632; the resurrection line in the *Good* at 2581-2582) were inside the rewritten rule and are gone with it; the *Good* and *Bad* of the rule „Drużyna” now carry „+ nowa postać” and the plaque.
- The *Goal* says the focus sentences are "Choices, „focus”"; I placed each clause in the rule of the thing it concerns (details and „Autorzy grafiki” in „Skrzynka”, plaque and the card in „Drużyna”, header card in „Postać”) with the wording kept, because one paragraph in one rule would describe three screens' behaviour in one place.

## Walk

None: no screen changes in this slice (the handoff).

## Other places that state what changed

Searched the whole repository (`git ls-files` over the files outside `.the-way`, with `rg -U` and `\s+`) for the old shape: „+ postać”, „kafelki sekcji”, „kafelek postaci”, the lead-in words of the old chest list, „lewy / prawy obszar”, „ramka stanu”, „podwojonej `--bar-width`”, „Autorzy grafiki”, „wskrzeszenia”, „Wybierz mapę →”. Every place below is outside my *Change* or in a rule that is Slice 2's; I changed none of them.
- `guidelines/styleguide-browser-view.md`, rule „States of shared controls”, about line 387 — the dashed button as „dziś zamknięte „+ postać” na końcu kafelków Siedziby”, and the Default of the tile of a slot (task 13, Slice 2).
- Same file, rule „Contrast of every pair”, about line 221 — „zielona ramka kafelka postaci w pętli w Siedzibie” (task 13 keeps it true; Slice 2 reads it).
- Same file, rule „Main button, secondary action and tab”, about lines 926-978 — „Wybierz mapę →” of the screen Postać as the only place of the larger button, „Załóż” of „+ postać”, the dashed button and „Anuluj” under „+ postać”, the list of tabs; **and the definition of the secondary action (about line 974: only an action that opens or leaves the state of a form under it)**, which the link „Autorzy grafiki” as a secondary action (task 6, D-275) does not fit — it needs a decision of Slice 2 or the orchestrator: widen the definition, or name the link as a case beside „Anuluj” and „Wróć do logowania”.
- Same file, rule „Section headings, group headings and cards”, about lines 1234-1266 — the list of headings of sections names „Wyposażenie”, „Umiejętności”, „Drużyna” and „Skrzynka” as section headings with a bar, and says „Na Siedzibie i w lewym obszarze ekranu Postać kartami są same sekcje”; with the names of tabs heading the sections (D-287, row 7) both are old. Also line 1254, „Autorzy grafiki” as „podpis wiersza zwijaka” (true on the login card, silent on the link on Siedziba).
- Same file, rule „A name typed by the player breaks in its row”, about line 1092 — „dłuższe od kafelka postaci w Siedzibie” (task 13).
- Same file, rule „Focus does not fall to the page”, about line 1113 — the *Good* „Po „Zatrzymaj” przy postaci w pętli fokus zostaje w kafelku tej postaci, na jej imieniu” (task 13).
- Same file, rule „Menu bar, the menu „Konto” and the list of programs”, about line 1160 — „przy postaci w Siedzibie nie stoi przycisk prowadzący na ekran Mapy (D-330)”; the rule „Two layouts…”, about line 796 — the order of areas of Postać; the rule „The screen Mapy”, about line 1399 — the line of the resurrection under „Kto idzie” (task 3).
- Same file, rule „The body row of a map run”, about line 2465 — „pasek ma grubość podwojonego `--bar-width`, jak pasek wprawy drzewa na ekranie Postać”; the rule „The screen Wiedza” (the row of a tree „jak wiersz drzewa na ekranie Postać”) (task 13, last bullets).
- Same file, rules „Roles” (rows `positive` and `highlight`, lines 18 and 32), „No value in place of a design token” (lines 125-153, the figure and the pictures of the band) and „A stylesheet of its own for each screen and each shared part” (about line 595, the credits rules that name Siedziba) — task 13, Slice 2.
- `guidelines/coding-browser-module.md`, about line 345 — „przerywany przycisk „+ postać” na Siedzibie”, and the example „Ekran w Reactcie: Postać” (task 16, the slice for that file).

## Unread material

- `.the-way/product-guidelines/styleguide/SKILL.md` and `orchestrated_mode.md`: read whole; they hold the refinement's order and add nothing to writing a rule.
- Foundation entries named by the handoff for other rows (rows 4, 5, 10-15 and 19-26, 28-30 that are not in this section's *Read*): D-282, D-475, D-246 (first sections only, to the end of the paragraph on the row above the tabs, not its *Verification* or *Rationale*), D-461, D-445, D-201, D-474, D-39, D-40, D-42, D-44, D-274, D-276, D-280 (first sections only), D-330, D-467 and D-389 (first part, to the first lines of its *Verification*) were read as in "Reaches"; D-446's *Rejected* and D-217's rest were read. The invariant `loop2-container-sprites` (`foundations/invariants.md`, row 29 of the handoff) was **not read**, and neither were D-96 (cited for the 400 px of the login card, taken from the task), D-416 and D-487 (cited for the facts of the details, taken from the task), D-45 and D-285 (D-285 cited only as the contrast the task draws): the rules do not state what they hold beyond what the task quotes.
- `.runs/task-cycles/siedziba-i-postac/task.md` lines 27-73 and 78-96 (read as 20-104, so more than named), 245-251 and 380-400 (read whole); the rest of the task was not read.
- `guidelines/styleguide-browser-view.md`: lines 1-52, 100-161, 922-1056, 1109-1126, 1222-1268, 1550-1756, 2536-2548 and 2558-2680 read as *Read* names (the first and the last two ranges read as 1-165, 1550-1764 and 2530-2690); in addition 734-920 and 2711-2835. The rest of the file was read only through searches.

## Searches not found or unclear

- The background and frame of the header card of the screen Postać: the task gives its picture field, name, line and button, but not whether the card stands on `panel` with a frame in `divider`; D-40 puts the picture field on `highlight` against „the `panel` of the card”. I wrote "na `panel`, jak karta sekcji". If the mockup draws the card otherwise, the sentence changes.
- Whether the link „Autorzy grafiki” stands inside or outside the card of the tab: the task says "ostatnia rzecz ekranu, 32 px pod treścią zakładki"; I wrote "poza kartą".
- The padding of the card of a character: the task says `--pad` (a name from the mockup, not a token); I wrote "odstęp treści od brzegu takim jak w karcie sekcji" without a number.
- The sizes and kinds of „Zatrzymaj” in the header card of Postać: the task gives the 52 px / 17 px for „Wybierz mapę →” only; the rule says nothing of the size of „Zatrzymaj”.
- The mockups themselves (`siedziba.html`, `postac.html`) lie outside the repository and were not opened; every value comes from the task's *To do* and the entries.

## Working copies

`.runs/executor-1/` (inside the worktree, ignored) held `base-fc.txt`, `base-ci.txt`, `after-fc.txt`, `after-ci.txt`, the four text files of the new rules (`band.md`, `druzyna.md`, `skrzynka.md`, `postac.md`) and `splice.py`; removed by its full path `.runs\executor-1\` before I returned. No worktree of the base was made: the base's check results were taken by running the two checks before the first edit.
