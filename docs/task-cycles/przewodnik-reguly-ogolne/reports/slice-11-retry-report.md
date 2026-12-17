# Slice 11 retry report — the screen of a map run, the skill of the scene's pictures, the limit of 120 000 tokens

**Status:** `done with concerns`. The five guideline files measure **119 860** tokens (limit 120 000), after both measures of the task's item 3 in their order. The concerns: the margin is 140 tokens (350 characters), so the next addition to the styleguide breaks the limit again; the lists of the finished screens are now terse; the rebuilt parts keep one rule in all (the order of the layers of the scene stays as the plan requires, and one rule of the program editor); see "Concerns".

**Commits:** `039d2650` on base `8a38c9fc` (branch `task/przewodnik-reguly-ogolne`, not pushed).

## Files changed

| File | Added / removed lines |
|---|---|
| `guidelines/styleguide-browser-view.md` | 146 / 757 |
| `.claude/skills/loop2-scene-art/SKILL.md` | 3 / 3 |
| `.agents/skills/loop2-scene-art/SKILL.md` | 3 / 3 (byte for byte the same as the other copy; `cmp` and the skill's test say so) |

What the styleguide change does:

- The four sections "The scene of a map run", "The body row of a map run", "The chronicle of a map run" and "The end-of-run window" become one section "The screen of a map run", between "The screen Wiedza" and "The list of accounts": *Decision* (the four old lists united, without D-45, D-47, D-275, D-285 and D-325, which named the kitchen-sink page, the focus rule, the secondary action, the menu „Konto” and a comparison with Mapy, none carried out by this screen, plus D-280, D-281, D-282, D-346, D-288, D-482, D-133, D-135, D-507, D-509, D-512), *Invariant* `none`, *Good* and *Bad* in one line each, one line of files (the screen, the scene, the body row, the editor `rule-list.tsx`, the window `rule-window.tsx` and the hint `controls/react-hint.tsx`), and one rule: the order of the layers of the scene, with the glow of Otulina in the layer of the mage.
- Every screen's list is shortened in wording, the finished screens' (Siedziba, Postać, Mapy, the list of accounts) without removing a rule; their *Good*, *Bad* and file lines are shortened too. Sizes in characters, base → now: Siedziba 10 888 → 5 537, Postać 17 238 → 7 172, Mapy 13 942 → 8 438, the list of accounts 2 800 → 1 533.
- The rules of the rebuilt parts are removed for length, all but one of "Program editor" (the element of the text of a row that takes the tap and holds no button, for Chromium's retargeting of taps): "Program editor" 5 258 → 977, "The window of a rule and of a rule group" 9 978 → 480, "Hints of the tutorial" 6 330 → 371, "The screen Wiedza" 4 565 → 455 (no rule left), "The screen Programy" 2 504 → 730 (it had none), the map run 49 640 (the four old sections) → 1 504.
- The general rule "No value in place of a design token": its sentence on the times of motion now names the times of the body row and of the sheet from below of Siedziba as well, and `src/browser/over-screen.css` beside `src/browser/run-screen.css` (the rule the body row and Siedziba both held, moved to the general rule).
- References to the vanished sections in the general rules now name the decision that states the thing: "States of shared controls" (`value-cell`: the frame of the temperature cell, "(reguła The body row of a map run)" → "(D-337, D-509)"), "Two layouts and one threshold between them" (two places, → "(D-349)"), "Contrast of every pair" ("reguła sceny wymaga" → "D-320 wymaga" for the bar over the head and "D-322 wymaga" for the frame of the plaque of a discovery; both decisions read, each states the 3:1).
- The skill `loop2-scene-art`, both copies: line 19 names the section "The screen of a map run"; step 3 of the checks says "in the order of the layers of the scene that the section "The screen of a map run" of the style guide gives".

## The limit: the measures, in the task's order

Command of *Checks* (`python -B -c "…print(-(-2 * n // 5))"`), the five files:

| State | Tokens |
|---|---|
| Base `8a38c9fc` | 158 241 (styleguide 241 108 characters; the other four files 154 494) |
| After the final change | **119 860** (styleguide 145 156 characters) |

The arithmetic that set the work: the limit leaves 300 000 − 154 494 = 145 506 characters for the styleguide; its general part, which the slice may not cut (task *Out of scope*), with the header, `## Examples` and `## Where in code`, holds about 117 965 characters, so all screens and the three shared parts had to fit in about 27 500 characters, against 123 143 at the base.

1. **Shorter wording first.** I shortened the wording of every list of the finished screens, and their *Good*, *Bad* and file lines, from 44 868 to 22 680 characters, without removing a rule (two rules of Siedziba, the grid of cards and the button at the bottom of a card, are joined in one item; nothing of either is lost). The file lines name only the screen's main file with what to look for and the files of the shared parts the screen has; the shortened form with paths relative to `src/browser/view/` drew 54 `dead-path` warnings from `check_instructions.py`, so every path is written whole. With the finished screens at 22 680, the screens and parts had about 4 800 characters left for the six rebuilt parts, whose bare form (*Decision*, *Invariant*, *Good*, *Bad*, the file line) takes about 3 600. A shortened list of the rebuilt parts could therefore not fit: at half their present wording (≈ 23 800 characters) the five files would stand at about 127 500 tokens. I did not write that halved wording, since the arithmetic showed it would be removed anyway.
2. **Then removal**, only in the parts the task allows (the screen of a map run, "Program editor", "The window of a rule and of a rule group", "Hints of the tutorial", "The screen Wiedza"; Programy had no rule): every rule but the order of the layers of the scene (which the plan keeps for the skill) and the one rule of the editor named above, which fitted into what was left. That brought the files from about 137 100 tokens (finished screens shortened, rebuilt parts whole) to 119 860.

Nothing of the general rules was cut: the general part, with the header, `## Examples` and `## Where in code`, holds 117 959 characters against 117 965 at the base (the sentence on the times of motion grew, the repointed references shrank).

## Rules removed for length

Each by name; the full text, reason and task N of each stand under **Rules for the project's notes** below (64 rules). The one rule of "Program editor" that stays, in shorter wording, is the one whose text begins „Tekst wiersza reguły (uchwyt, numer, warunek…”.

- "Program editor" (8): three degrees of brightness of the row; the number in a column of its own; the lines of a condition; the state bar; the header of a group; the indent and the lines between rules and groups; the buttons at the right end of the first line in the computer layout; „tu wyląduje” in `text-strong`.
- "The window of a rule and of a rule group" (16): the place of the window with no height, the window as a layer, `inert`; no curtain, no `aria-modal`, focus on the field, `role="dialog"`; background, frame and corner, no shadow; the header and „Opisy”, „✕”; the sentences of the copy and of the group; field labels and two columns of picks; the bar at the bottom in the phone layout and the focus after arrows and deletion; the switch „wszystkie / którykolwiek”; the row of a condition and what it unfolds; the bracket; „+ warunek” and „+ nawias”; the controls of the rows of a condition; „W nawias”, the arrows by a bracket, the disabled „Usuń warunek”; the focus after „W nawias”, an arrow and a deletion; „✕” and Escape; no sample on the kitchen-sink page.
- "Hints of the tutorial" (6): the frame is no area of the screen of a map run; the corner, the inset of the frame and its width; the numbers, moments and places of the eight hints; one stack per area; the focus to „✕” of the frame over a control; the window of a rule over the stack of hints.
- "The screen Wiedza" (5): the columns of a group, at least 12em; the name, description and lines of origin; the row of a tree; a branch of an unfolded tree; the line of steps.
- "The screen of a map run" (29, the rules of the first executor's merged section, checked against my reading of the four old sections): the bar over the head; the second size of the scene and its threshold; the layer of the tint; the glow of Otulina; the frost; the sheet of bending frames; the creatures' sheets and `SCENE_FIGHT.sink`; the last image of a moment; the four cells as `value-cell`; two pairs of cells; the bar and the scale; the alarm; the frame of the temperature cell; the explanation of a cell; the label of a blow; the motion of the row; the equipment row; the filters and the font of the chronicle; the end-of-run window: its look, its height, waiting for the effect and the question „Zapisać, odrzucić, wrócić?”, title and sections, „Ostatnie minuty”, the bar of time, its buttons, its root and focus, no kitchen-sink sample; the check of the phone layout of the body row; the two questions „Otwarte dla człowieka”.

## Rules dropped because a decision or a general rule states them

In the finished screens (only a part of a rule each, the rule stays):

- Siedziba, the sheet from below: "with the time of motion in the rule and its source in a comment beside it" — now the general rule "No value in place of a design token" (moved there, see above). Its comparisons "as the explanation of a cell of the body row" and "as the end-of-run window" (twice) are dropped as pointers to vanished sections, not rules.
- Postać, "← Siedziba": "the role of the text unchanged under the pointer" — the hover state of "States of shared controls". The numbers of wear: "(reguła The body row of a map run)" dropped with the vanished section; the sentence says the run screen names the hand and the pockets.
- Mapy, the circles: "the middle of a circle at 36 % and 62 % of the strip's height" — "No value in place of a design token"; the icon "drawn as a mask in the same colour (D-43)" — the Roles table (`accent` of the waiting map) and D-43; the circle not found: "its pair is held by `design-token-contrast` (rule Contrast of every pair), so the share is counted anew when the palette changes" — "Contrast of every pair".

In the map run, the first executor's list (its report, section "Rules dropped because stated elsewhere"), which I adopt: what I read myself confirms the items resting on D-320 (badge, bar, icon in `text-strong`, no badge while waiting and in combat), D-322 (pause grey `grayscale(1) brightness(0.5)`, dead mage `grayscale(1) brightness(0.55)`, the three moments, the cold layer over the tint and under the frost, effect of the end alone in the minute of a discovery, the 3:1 frame of a plaque), D-337 (the notes and their order, bars empty and full, the scale 30–41 °C, thresholds, pulse while time stands, the frame of the temperature cell), D-349 (two sizes, no fractional scale, the crop hides nothing, small elements at a size of their own) and D-509 (roles of fills, zones, marker and frame). The items the first executor put on D-315, D-316, D-317, D-319, D-364–D-367, D-372, D-373, D-343, D-344, D-368, D-370, D-450, D-455 and D-125 I did not verify (those decisions unread); where one of them does not state its item, the item is in the base text named below and in no rule now.

Rules no list held whole and the old text of the four sections described: for task 4 the whole text stays at `git show 8a38c9fc:guidelines/styleguide-browser-view.md`, lines 1653–2227. Items of it in neither the 29 rules below nor a decision I read, which I could not place: "a change of target on the way turns the mage from where it is", "the mage turns toward the wolf and stays turned after the fight", "the wolf stands beside the mage at a distance from the scene's data, to the left and mirrored at the right edge", "the run of the wolf: 300 ms, five frames, from the right edge; after a load, a return and a stop it stands at once", "„Koniec przejścia” in the header reopens the window and stands before „Restart”", "only the middle part of the window scrolls". They may stand in D-316, D-317 or D-368 (unread).

## Rules that two sections held, and what I did

- The times of motion with their sources in comments (scene, body row, Siedziba's sheet from below): one general rule, "No value in place of a design token".
- Siedziba's comparisons with the end-of-run window and with the explanation of a cell: pointers, dropped with the sections they pointed to; nothing moved.

## Reasons I wrote where the old text gave none

None invented. The reason of the layers rule ("the tint colours what lies under it, while the frost and the plaques keep their own colours (D-320, D-322)") is the old text's (lines 1694–1701 of the base). Reasons I reworded in shortening keep their sources; the rule of the list of accounts on the empty list and the refusal keeps, as at the base, no "Powód:" beyond its references (D-325, D-44).

## Checks (command and exit code)

- `python -B -c "from pathlib import Path; n = sum(…five files…); print(-(-2 * n // 5))"` → prints **119860**, exit 0. Passes (≤ 120000).
- `python -B scripts/test.py tests/agent_workflow/test_loop2_scene_art_skill.py` → exit 0, "Ran 7 tests … OK".
- `python -B .the-way/instruction-files/check_instructions.py` → exit 0, "0 error, 0 warn, 141 info". (A run before the file lines were written with whole paths gave exit 0 with 54 `dead-path` warnings at the styleguide; corrected, then the run above.)
- `python -B .the-way/elements/common/foundation_check.py` → exit 1, "70 errors"; none at `guidelines/` (`grep -c 'guidelines/'` on its output: 0). Every error is `tests/…: the quotation stands in no binding sentence of D-39/D-40/D-44`. On the base, in a worktree of `8a38c9fc`, `python -B .the-way/elements/common/foundation_check.py .runs/executor-11r/base` → exit 1, "70 errors", the same 70 places (`diff` of the sorted places: none). Not this slice's.
- `rg -n '^### ' guidelines/styleguide-browser-view.md` → under `## Rules`, after the general rules and the three shared parts: "The screen Siedziba", "The screen Postać", "The screen Mapy", "The screen Programy", "The screen Wiedza", "The screen of a map run", "The list of accounts", last. Passes.
- `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'section\s+"The\s+scene\s+of\s+a\s+map\s+run"'` → no match printed (exit 123 from `xargs`, no batch matched). Passes.
- A script check that every file path written in the new sections exists → none missing.
- No full gate run (held back by the handoff); no `npm test`.

## Own-work check

Requirement most likely not met: "shorten the wording of every list … without removing a rule" of the finished screens — a terse rewrite can drop a clause. Check: I compared every rule of Siedziba, Postać, Mapy and the list of accounts at the base with its new wording, clause by clause, after the last cut. What it showed: four clauses had fallen and I restored them (Mapy: „przed tekstem pola” of the search field, the item name „z danych, wielką literą” and „gdy krok odstaje od większości map” in the facts of a map; Postać: the icon of a piece's pick cell; the list of accounts: „Wróć” closes the confirmation). What remains dropped is listed above as stated elsewhere, or is a comparison with a vanished section. Second check, for "no rule stated elsewhere stays": the references the finished screens make to rules or decisions point to places that exist (headings by `rg`, decisions D-320, D-322, D-337, D-349, D-509 read).

## Walk through the running product

The change alters no behaviour a user sees: it changes a guideline file and the text of a skill, no code that draws or computes (the task's acceptance criterion "Żaden ekran nie zmienia wyglądu ani zachowania"). No walk made; `walkthrough.md` and `ui_check.md` not read for that reason.

## Other places that state what changed

Searched, over the files git lists outside `.the-way`, with `rg -U` and `\s+` between words: the four old section names; the phrase `section "The scene of a map run"`; the names of the rebuilt parts' rules ("Program editor", "Hints of the tutorial", "The window of a rule", "The screen Wiedza", "The screen Programy") and "styleguide" near "scene", "body row", "chronicle", "end-of-run".

Changed, in my *Change*: both copies of the skill (lines 19 and 138–139); the styleguide's references listed above.

Named, outside my *Change* (not changed):

- `tests/view/body-row-motion.test.mjs:530` — the comment "as the styleguide's rule "The body row of a map run" gives it" points to a section that no longer exists, and the rule it meant (the label of a blow under the bar) is removed for length (rule 50 of the notes below).
- Comments citing styleguide rules whose content left for length (the headings stay, the content they describe does not): `src/browser/program-panel.css:241` and `:579` ("Program editor"), `:601` and `:740` ("The window of a rule and of a rule group"); `src/browser/maps-screen.css:626`, `src/browser/styles.css:1834`, `src/browser/run-screen.css:106`, `src/browser/view/maps-screen.tsx:128`, `src/browser/view/run-screen.tsx:134`, `src/browser/view/controls/react-hint.tsx:120` ("Hints of the tutorial"); `src/browser/knowledge-screen.css:9`, `:62` and `:86` ("The screen Wiedza", the 12em column among them).
- The other hits are no references: "The end-of-run window" as a plain phrase in `src/browser/run-screen.css:372`, `:435`, `:598`, `src/browser/view/end-window.tsx:2`, `src/browser/view/run-screen.tsx:14`, `foundations/decisions.md:14710` and `:14720`, and comments of tests; `decision:` lines quoting D-166, D-180, D-350, D-486, D-466, D-311.

No code was taken over; no repeat to merge.

## Reach beyond the dispatch

- `guidelines/styleguide-browser-view.md` outside the *Read* ranges: the ranges of the handoff are line numbers of an older file (the base has 2268 lines; "1-1401", "2183-2609", "2890-3037" do not match its sections), so I found the sections by heading, as the orchestrator's note says, and read the whole file from line 1 to the end of "The list of accounts" (2244), since the slice shortens every screen's list and has to know which rules a general rule states.
- `foundations/decisions.md`: D-320 and D-337 whole, D-349 to its *Rationale*, D-507, D-508, D-509, D-512 whole, D-322's binding sentences — to know which rules decisions state and to choose the screen's *Decision* list; found by heading.
- `.the-way/elements/common/foundation_check.py:1178-1194` — how it takes a root, to run it on the base.
- `tests/agent_workflow/test_loop2_scene_art_skill.py` — its test names, to see what it checks of the skill.
- `src/browser/*.css`, a search for `prefers-reduced-motion` — which sheet holds the motion of the sheet from below (`src/browser/over-screen.css:113`).
- The first executor's report and its commit `03ce543a` (named by the handoff).

## Working copies

- `.runs/executor-11r/base` — a worktree of `8a38c9fc` for the foundation check on the base; removed with `git worktree remove --force`, then `git worktree prune` (`git worktree list` shows none).
- `.runs/executor-11r/` — the drafts of the new sections, the assembly scripts, the outputs of the checks and a copy of the first executor's styleguide (`git show 03ce543a`); removed whole by its full path after this report was written. Nothing remains.

## Unread material

- `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md`: read exactly the named ranges (28–33, 54, 60–61, 100–106, 120–125).
- `foundations/decisions.md:13613-13659` and `:12384-12512` (named as D-320 and D-337): those line numbers no longer hold them; I read D-320 (13757–13806) and D-337 (12494–12621) by heading instead, D-320's *Rejected* in part.
- Everything else the handoff names was read whole: `guidelines/testing.md`, `guidelines/coding.md`, `.the-way/task-cycle/change/SKILL.md`, `.the-way/task-cycle/change/slice.md`, `.the-way/product-guidelines/styleguide/template.md:151-177`, the first executor's report.

## Searches not found or unclear

- The *Read* ranges of the styleguide (`1-1401`, `2183-2609`, `2890-3037`) and of the decision log (`13613-13659`, `12384-12512`) did not match the files at the slice's base; the sections and decisions were found by heading.
- Whether each removed rule concerns a thing the rebuild of tasks 4–7 does not change: the frozen task's passages I was given do not say what each rebuild changes, so I could not sort the removed rules into "changed by the rebuild" and "not changed"; every removed rule therefore stands below for the notes, with N by its subject as item 3 gives it.
- Six items of the old text of the map run whose place (a decision or a rule) I could not find, listed above under "Rules dropped because a decision or a general rule states them".

## Choices (with the way rejected and its cost if wrong)

- Shortening the finished screens' lists to about half and removing the rebuilt parts' rules, rather than keeping rebuilt rules in short form: the arithmetic left no room for them. Rejected: a halved wording of the rebuilt lists, which would leave the files at about 127 500 tokens. Cost if wrong: none to the limit; a terser finished list may read less clearly than before.
- Keeping, of all rebuilt rules, the order of the layers of the scene (the plan requires it for the skill) and the editor's rule on the element that takes a tap (a rule against a platform behaviour, Chromium retargeting a tap to the nearest button, which any rebuild of the editor must keep, and whose break deletes or moves a rule on a mis-tap). Rejected: spending the room on a hint's place or the window's focus. Cost if wrong: small; the removed rules stand in the notes.
- File lines naming only the main file of a screen and the files of the shared parts it has, with whole paths, instead of every module: the template asks for "the file of the screen and what to look for in it"; the other modules are reached from it. Cost if wrong: a reader opens one more import.
- Every removed rule given for the notes, not only those whose subject the rebuild does not change: the sorting needs what each rebuild changes, which I lack (see above). Cost: the orchestrator writes or filters more points.
- References to the vanished scene and body-row sections in the general rules repointed to the decision that states the thing (D-320, D-322, D-337, D-509, D-349), not to "The screen of a map run", since that section no longer holds those rules.

## Concerns

- The margin under the limit is 350 characters (140 tokens): the next rule, decision citation or example added to the styleguide, or to `guidelines/testing.md` (104 257 characters), breaks the criterion again. The plan of tasks 4–7, whose cycles write the sections of their screens, has to count on that.
- The finished screens' lists are telegraphic; a reviewer may find a clause I judged implied (for example "the window of details stands in the page and moves with its tile" written as "w stronie, z kaflem").
- The *Good* and *Bad* lines of the rebuilt parts are thin, one short example each, resting on decisions (D-288, D-499, D-507, D-510, D-44, D-482, D-416, D-500, D-320, D-322).
- Code comments citing rules that left (listed under "Other places") now point to headings that do not hold what they cite.

## Rules for the project's notes

Each removed rule with its name, full text (as it stood at the slice's base, or, for the map run, as the first executor's merged section phrased it from the old text), its reason and N: the task its subject belongs to by the task's item 3 (the editing of a rule, the column of a program and the window of a rule: 5; the tutorial, its windows and moments: 6; Wiedza: 7; the rest of the screen of a map run: 4). For the orchestrator to write as „DO TURY 1 ZADANIA N” points; the slice did not touch the notes file. For task 4, the full old text of the four map-run sections also stands at `git show 8a38c9fc:guidelines/styleguide-browser-view.md`, lines 1653–2227.

### Program editor — zadanie 5

Źródło tekstu: `git show 8a38c9fc:guidelines/styleguide-browser-view.md`.

1. **Wiersz reguły ma trzy stopnie jasności:** (linia 1451)
   - Tekst: Wiersz reguły ma trzy stopnie jasności: warunek w `text`, słowa łączników, „→” i numer w `text-label`, czynność w `text-strong` w wadze `--font-weight-emphasis`. Za czynnością stoi powód, gdy reguła nie może ruszyć, w `warning`, a po nim czas (D-293) i „Wykonano {n}×” (D-93) w `text-label` w rozmiarze `--font-size-label`, rozdzielone „·”; w wąskim wierszu przechodzą pod czynność razem. Ikona czynności stoi przy czynności i jest rysowana maską w kolorze tekstu obok (D-291, D-43). Powód: warunek jest treścią do przeczytania, nie dopiskiem (D-40).
   - Powód: warunek jest treścią do przeczytania, nie dopiskiem (D-40).
   - N: 5

2. **Numer reguły stoi w osobnej kolumnie przed liniami, o …** (linia 1452)
   - Tekst: Numer reguły stoi w osobnej kolumnie przed liniami, o najmniejszej szerokości `--space-xl`, a druga linia wraca pod tekst. Powód: tekst każdej reguły zaczyna się w tym samym miejscu.
   - Powód: tekst każdej reguły zaczyna się w tym samym miejscu.
   - N: 5

3. **Linie warunku:** (linia 1453)
   - Tekst: Linie warunku: przed tekstem stoi kolumna na każdą listę, w której warunek jest, wszystkie jednej szerokości, ze słowem łącznika przy prawym brzegu, a pierwsza część listy słowa nie ma; kolumna nawiasu ma po lewej linię o grubości `--bar-width` (D-511). Tekst, który się nie mieści, łamie się pod swoim początkiem. Powód: warunki jednej listy i warunki grupy z jej regułami zaczynają się w jednym miejscu.
   - Powód: warunki jednej listy i warunki grupy z jej regułami zaczynają się w jednym miejscu.
   - N: 5

4. **Pasek stanu stoi przy każdym wierszu reguły i nagłówku …** (linia 1454)
   - Tekst: Pasek stanu stoi przy każdym wierszu reguły i nagłówku grupy po lewej, ma grubość `--bar-width` i zostaje przy wierszu otwartym; paski są wcięte razem z wierszami, więc paski grupy i jej reguł stoją w dwóch kolumnach. Wiersz pod kursorem stoi na `highlight`, o ile nie ma tła stanu (D-308).
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 5

5. **Nagłówek grupy reguł stoi inaczej niż wiersz reguły:** (linia 1455)
   - Tekst: Nagłówek grupy reguł stoi inaczej niż wiersz reguły: numer i nazwa w `text-strong` w rozmiarze `--font-size-heading` i wadze `--font-weight-emphasis`, obok nich liczba reguł i suma „Wykonano” w `text-label` w rozmiarze podpisu, rozdzielone „·”, a pod nimi warunek w liniach, w `text`, którego pierwsza kolumna jest szersza o wcięcie reguł. Powód: nagłówek ma być widać wyraźnie inaczej niż wiersz.
   - Powód: nagłówek ma być widać wyraźnie inaczej niż wiersz.
   - N: 5

6. **Reguły grupy stoją pod jej nagłówkiem wcięte o `--space-m` …** (linia 1456)
   - Tekst: Reguły grupy stoją pod jej nagłówkiem wcięte o `--space-m` w układzie komputera i o `--space-s` w układzie telefonu, a na tym samym wcięciu „+ reguła” i „Pusta grupa — przepuszcza dalej.” (D-301) w `text-secondary`. Wiersze reguł rozdziela cienka linia w `divider` o grubości `--frame-width`, w obu układach; grupy rozdziela taka sama linia z odstępem `--space-l` po ostatniej części grupy i `--space-m` nad następnym nagłówkiem, a odstęp należy do grupy. Powód: bez linii nie widać, gdzie kończy się jedna reguła, a zaczyna następna, a reguła przeciągnięta nad odstępem ląduje w grupie.
   - Powód: bez linii nie widać, gdzie kończy się jedna reguła, a zaczyna następna, a reguła przeciągnięta nad odstępem ląduje w grupie.
   - N: 5

7. **W układzie komputera „↑”, „↓” i „Usuń” wiersza reguły …** (linia 1457)
   - Tekst: W układzie komputera „↑”, „↓” i „Usuń” wiersza reguły oraz „↑”, „↓” i „✕” nagłówka grupy stoją na prawym końcu pierwszej linii, a tekst łamie się przed nimi w swojej kolumnie (D-288, D-296).
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 5

8. **Napis linii upuszczenia, „tu wyląduje”, stoi w `text-strong`, a …** (linia 1459)
   - Tekst: Napis linii upuszczenia, „tu wyląduje”, stoi w `text-strong`, a sama linia bierze jego kolor (reguła A line at a text takes the colour of that text).
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 5

### The window of a rule and of a rule group — zadanie 5

Źródło tekstu: `git show 8a38c9fc:guidelines/styleguide-browser-view.md`.

9. **Miejsce okna w liście nie ma wysokości;** (linia 1470)
   - Tekst: Miejsce okna w liście nie ma wysokości; okno ma wysokość swojej treści i leży na wierszach niżej jako warstwa (`position: absolute`), z szerokością najbliższego pudełka z pozycją, czyli obszaru programu. Każdy wiersz, nagłówek, „+ reguła”, „+ dodaj grupę” i zdanie pustej grupy pod oknem dostaje na czas okna atrybut `inert`, a gdy okno sięga niżej niż koniec listy, lista rośnie do jego dolnej krawędzi (`min-height`, wymiar układu, którego D-43 nie liczy), więc okno nie leży na niczym poza listą i stosem podpowiedzi kolumny programu (reguła Hints of the tutorial). Powód: wiersze pod oknem mają być poza zasięgiem klawiatury i myszy (D-288).
   - Powód: wiersze pod oknem mają być poza zasięgiem klawiatury i myszy (D-288).
   - N: 5

10. **Okno nie ma zasłony ani `aria-modal` i nie zatrzymuje …** (linia 1471)
   - Tekst: Okno nie ma zasłony ani `aria-modal` i nie zatrzymuje fokusu, jak okno końca przejścia (D-370), bo wiersze nad nim i pod nim zostają dostępne. Odchodzi od tego wzoru w dwóch rzeczach. Jest warstwą nad częścią listy, którą D-370 odrzuca dla okna końca przejścia, bo klawiatura sięgałaby pod warstwę, a przyciski spadałyby pod dolną krawędź okna przeglądarki; tu warstwa stoi pod wierszem, który ją otworzył, lista rośnie, żeby ją pomieścić, a wiersze pod nią są `inert`. I bierze fokus na komórkę otwartego pola albo na pole liczby, nie na swój korzeń, bo gracz zaczyna pisać od razu (D-306). Korzeń ma `role="dialog"` i nazwę z nagłówka przez `aria-labelledby`, a Escape czyta korzeń okna, nigdy dokument (D-370).
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 5

11. **Okno ma tło `panel`, tekst w `text`, ramkę w …** (linia 1472)
   - Tekst: Okno ma tło `panel`, tekst w `text`, ramkę w `accent` o grubości `--frame-width` i róg zaokrąglony o promieniu 10 px (D-40, D-499), i nie rzuca cienia. Powód: okno leży na kolumnie, która też stoi na `panel`, więc ramka w `divider`, prawie w kolorze tła, zlewałaby je z kolumną, a bursztynowa mówi, że to warstwa nad listą; cień przyciemniałby tekst wierszy pod dolną krawędzią okna poniżej progu D-42.
   - Powód: okno leży na kolumnie, która też stoi na `panel`, więc ramka w `divider`, prawie w kolorze tła, zlewałaby je z kolumną, a bursztynowa mówi, że to warstwa nad listą; cień przyciemniałby tekst wierszy pod dolną krawędzią okna poniżej progu D-42.
   - N: 5

12. **Nagłówek w `text-strong`:** (linia 1473)
   - Tekst: Nagłówek w `text-strong`: „Grupa {n} „{nazwa grupy}”” albo „Reguła {n.m} w grupie „{nazwa grupy}””, z nazwą zapisaną w grupie, a przy nazwie pustej albo z samych spacji „Grupa {n}” i „Reguła {n.m}”; nazwę wpisał gracz, więc łamie się w nagłówku (reguła A name typed by the player breaks in its row). Na prawym końcu nagłówka stoi przełącznik „Opisy” (D-486, D-501) i za nim „✕” z etykietą „Zamknij okno”, w obu układach; nagłówek, który się nie mieści, łamie się przed nimi. Powód: „Opisy” niczego w regule nie zmienia, więc nie stoi w dolnym pasku układu telefonu, a tam trzyma cel dotyku jak każdy przycisk.
   - Powód: „Opisy” niczego w regule nie zmienia, więc nie stoi w dolnym pasku układu telefonu, a tam trzyma cel dotyku jak każdy przycisk.
   - N: 5

13. **Pod nagłówkiem okna kopii stoi zdanie „Zmiana zeruje passę …** (linia 1474)
   - Tekst: Pod nagłówkiem okna kopii stoi zdanie „Zmiana zeruje passę tego przejścia.” (D-302) w `text-secondary`; okno grupy ma pod swoim warunkiem zdanie „Gdy warunek grupy nie jest spełniony, program pomija wszystkie jej reguły.” w `text-secondary`. Powód: oba zdania są wyjaśnieniem (D-40).
   - Powód: oba zdania są wyjaśnieniem (D-40).
   - N: 5

14. **Podpisy pól okna stoją w `text-label`.** (linia 1475)
   - Tekst: Podpisy pól okna stoją w `text-label`. W układzie telefonu wybór każdego pola stoi w dwóch kolumnach, jak warunki (D-290), a strzałki klawiatury idą po kolumnach, które siatka rysuje, nie po stałej liczbie (`drawnColumns` w `src/browser/view/rule-pick.tsx`). Powód: przy czterech kolumnach komórka ma około 70 px, za mało na słowo „niewykupiona” w powodzie wyszarzonej komórki.
   - Powód: przy czterech kolumnach komórka ma około 70 px, za mało na słowo „niewykupiona” w powodzie wyszarzonej komórki.
   - N: 5

15. **W układzie telefonu na dole okna stoi pasek oddzielony …** (linia 1476)
   - Tekst: W układzie telefonu na dole okna stoi pasek oddzielony linią w `divider`: „↑” i „↓” z lewej, z prawej „Usuń” w oknie reguły i „Usuń z regułami” w oknie grupy (D-288, D-507), z dala od „✕” w nagłówku, które zamyka okno. Po „↑” i „↓” okno idzie za regułą albo grupą, a fokus zostaje na strzałce albo przechodzi na drugą, gdy naciśnięta stała się wyłączona. Po usunięciu (D-303) okno się zamyka, a fokus dostaje wiersz, który stoi na miejscu usuniętego, inaczej wiersz przed nim, inaczej nagłówek grupy; po grupie nagłówek grupy na jej miejscu, przed nią albo „+ dodaj grupę” (reguła Focus does not fall to the page). W układzie komputera paska nie ma.
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 5

16. **Przełącznik „wszystkie / którykolwiek” nad listą z co najmniej …** (linia 1477)
   - Tekst: Przełącznik „wszystkie / którykolwiek” nad listą z co najmniej dwiema częściami to dwie pigułki wspólnego przycisku (wariant `combiner-pill`), wybrana jak przycisk wybrany w grupie (D-44), narysowana nad drugą, żeby jej ramkę w `selected` było widać w całości. Pod nim stoją części listy, każda po słowie łącznika, „i” albo „lub”, w `text-label`, w kolumnie jednej szerokości; pierwsza stoi bez słowa. Warunek z jednego wiersza to lista tego wiersza, bez przełącznika.
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 5

17. **Wiersz warunku to wspólny przycisk ze zdaniem swojego warunku, …** (linia 1478)
   - Tekst: Wiersz warunku to wspólny przycisk ze zdaniem swojego warunku, szeroki jak jego lista. Otwarty jest naraz jeden wiersz, wybrany w swojej grupie, a pod nim stoi wcięte, z linią w `selected` po lewej (D-279), to, co wiersz rozwija. Okno otwiera się na pierwszym wierszu w kolejności, w jakiej czyta się warunek, wchodząc w nawiasy. W układzie telefonu to, co wiersz rozwija, zajmuje całą szerokość pola, także pod wierszem w nawiasie: cofa się o kolumnę słów i o każdy nawias, w którym wiersz stoi, a tłem okna przykrywa tam linie nawiasów. Powód: komórki wyboru są na każdej głębokości tak szerokie jak przy wierszu na górze.
   - Powód: komórki wyboru są na każdej głębokości tak szerokie jak przy wierszu na górze.
   - N: 5

18. **Nawias stoi wcięty, z linią po lewej w `text-label` …** (linia 1479)
   - Tekst: Nawias stoi wcięty, z linią po lewej w `text-label` (D-511), w kolorze słów łączników obok. Głębsza lista stoi na wcięciu listy, w której jest, jej linia na linii tamtej, a słowo jej łącznika nad nią; głębokość pokazują linie w `text-label` u jej góry i dołu, które z linią po lewej rysują „[”, i napis „poziom {n}” u góry, w rozmiarze podpisu (D-288).
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 5

19. **Pod każdą listą, na jej wcięciu, stoją „+ warunek” …** (linia 1480)
   - Tekst: Pod każdą listą, na jej wcięciu, stoją „+ warunek” i „+ nawias”, małe wspólne przyciski, nigdy wyłączone: „+ warunek” dokłada na końcu listy wiersz „Zawsze”, a „+ nawias” nawias z jednym takim wierszem, z łącznikiem innym niż łącznik listy; nowy wiersz otwiera się na wyborze warunku, z fokusem. Zmiana, po której warunek byłby za głęboki dla sprawdzenia programu, niczego nie zmienia (D-491).
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 5

20. **Kontrolki wierszy warunku stoją w oknie w każdym układzie, …** (linia 1481)
   - Tekst: Kontrolki wierszy warunku stoją w oknie w każdym układzie, na końcu tego, co rozwija otwarty wiersz: „↑” i „↓” z etykietami „Warunek w górę” i „Warunek w dół”, „W nawias” i „Usuń warunek”; pod przełącznikiem listy z co najmniej dwiema częściami „W nawias” z etykietą „Lista w nawias”, a na początku nawiasu „Usuń nawias”. „Usuń warunek” i „Usuń nawias” to małe przyciski niszczące (D-507), „W nawias” mały zwykły przycisk, a „↑” i „↓” kwadraty z samym znakiem (D-44). W układzie telefonu usuwanie stoi na prawym końcu swojej linii, z dala od strzałek i „W nawias”. Powód: nazwy różnią się od „W górę”, „W dół” i „Usuń” reguły, bo w układzie telefonu stoją w jednym oknie z nimi.
   - Powód: nazwy różnią się od „W górę”, „W dół” i „Usuń” reguły, bo w układzie telefonu stoją w jednym oknie z nimi.
   - N: 5

21. **„W nawias” wiersza bierze go w nowy nawias z …** (linia 1482)
   - Tekst: „W nawias” wiersza bierze go w nowy nawias z samym nim, z łącznikiem innym niż łącznik jego listy, a warunek z jednego wiersza liczy się przy tym jako lista „wszystkie”; „W nawias” listy bierze ją w nową listę z samą nią, z łącznikiem innym niż jej. Strzałka obok nawiasu zamienia wiersz z całym nawiasem i do niego nie wchodzi; na końcach listy jest wyłączona, a nawias strzałek nie ma. Nawias, z którego znika ostatnia część, znika razem z nią, a lista na górze, w której zostaje jeden wiersz, ustępuje temu wierszowi. „Usuń warunek” jedynego wiersza, po którym warunek zostałby pusty, jest wyłączone. Żadna z tych kontrolek nie pyta (D-303), a każda, po której zapisany warunek jest inny, zmienia regułę, także przestawienie wierszy, choć reguła działa wtedy tak samo.
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 5

22. **Po „W nawias” i po strzałce ten sam wiersz …** (linia 1483)
   - Tekst: Po „W nawias” i po strzałce ten sam wiersz zostaje otwarty na tym samym polu i idzie za swoim nowym miejscem, jak reguła przesunięta strzałką (D-306), a fokus zostaje na naciśniętej kontrolce w jej nowym miejscu albo przechodzi na drugą strzałkę, gdy naciśnięta stała się wyłączona. Po usunięciu fokus idzie na wiersz, który stoi na miejscu usuniętej części, inaczej na wiersz przed nią, inaczej na „+ warunek” jej listy; usunięty otwarty wiersz ustępuje wierszowi, który dostał fokus, a gdy fokus poszedł na „+ warunek”, pierwszemu wierszowi. Po zdjęciu samych nawiasów otwarty wiersz zostaje otwarty na tym samym polu, a fokus idzie na pierwszy wiersz, który nawias trzymał. Na ekranie przejścia strona rysuje nowy program chwilę później, więc fokus czeka, aż okno go narysuje. Powód: fokus nie ma spaść na stronę (reguła Focus does not fall to the page).
   - Powód: fokus nie ma spaść na stronę (reguła Focus does not fall to the page).
   - N: 5

23. **„✕” i Escape zamykają okno i oddają fokus wierszowi …** (linia 1484)
   - Tekst: „✕” i Escape zamykają okno i oddają fokus wierszowi reguły, a przy zwiniętej grupie nagłówkowi grupy; gdy ten wiersz albo nagłówek leży pod ramką podpowiedzi, fokus dostaje jej „✕” (reguła Hints of the tutorial). Zamknięcie potwierdza liczbę i nazwę grupy wpisane w pole, które ma fokus, tak jak wyjście z pola (D-306).
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 5

24. **Strona wszystkich stanów nie ma próbki okna;** (linia 1485)
   - Tekst: Strona wszystkich stanów nie ma próbki okna; jego przyciski i przełącznik stoją tam w swoich stanach.
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 5

### Hints of the tutorial — zadanie 6

Źródło tekstu: `git show 8a38c9fc:guidelines/styleguide-browser-view.md`.

25. **Ramka nie jest obszarem ekranu przejścia, więc nie zmienia …** (linia 1496)
   - Tekst: Ramka nie jest obszarem ekranu przejścia, więc nie zmienia tego, co obszar świata trzyma od góry (D-311). Ramka leżąca nad górą świata nie jest częścią sceny, a jej tekst stoi na jej tle, nie na obrazie (D-272).
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 6

26. **Róg ramki jest zaokrąglony o promieniu 8 px.** (linia 1497)
   - Tekst: Róg ramki jest zaokrąglony o promieniu 8 px. Powód: blok ma się nie zlewać z grą pod nim (D-40, D-499). Ramka stoi o `--space-2xs` do środka od krawędzi bloku. Powód: po obu jej stronach jest `panel`, więc trzyma próg kontrastu także tam, gdzie blok leży na obrazie sceny, jak podpowiedź 2 na górze świata; ramka wprost na krawędzi bloku dotykałaby kolorów obrazu, wobec których progu nie trzyma (D-42). Ramka ma w obu układach szerokość obszaru, w którym leży — świata, programu, kolumny karty „Wyślij na wyprawę” albo okna reguły; to wymiar układu, którego D-43 nie liczy.
   - Powód: blok ma się nie zlewać z grą pod nim (D-40, D-499). Ramka stoi o `--space-2xs` do środka od krawędzi bloku. Powód: po obu jej stronach jest `panel`, więc trzyma próg kontrastu także tam, gdzie blok leży na obrazie sceny, jak podpowiedź 2 na górze świata; ramka wprost na krawędzi bloku dotykałaby kolorów obrazu, wobec których progu nie trzyma (D-42). Ramka ma w obu układach szerokość obszaru, w którym leży — świata, programu, kolumny karty „Wyślij na wyprawę” albo okna reguły; to wymiar układu, którego D-43 nie liczy.
   - N: 6

27. **Numery to numery ośmiu podpowiedzi samouczka;** (linia 1498)
   - Tekst: Numery to numery ośmiu podpowiedzi samouczka; przy każdym stoi jego chwila, a podpowiedź staje przy takiej chwili, dopóki nie liczy się jako pokazana, więc po „Pokaż podpowiedzi od nowa” przy następnej, nie tylko przy pierwszej w grze (D-482). Miejsca:
       - 1, od otwarcia strony mapy z postacią do „Wejdź jako {imię} →”: przy liście „Program” karty „Wyślij na wyprawę”, w kolumnie karty. Górna krawędź ramki leży na górnej krawędzi listy „Program” wybranej postaci, więc ramka zakrywa tę listę z oceną zapamiętaną obok niej, „Wejdzie: …” i ostrzeżenie o przyciętym planie; kafelki postaci nad listą zostają odsłonięte, żeby dało się wybrać postać, a „Wejdź jako {imię} →” zostaje odsłonięte, bo dolna krawędź ramki leży nad jego górną krawędzią w obu układach (D-329, D-482);
       - 2, w przejściu, o passie: tuż pod nagłówkiem ekranu przejścia, na górze świata;
       - 3, przy czekaniu z kopią bez reguły: tuż pod „Teraz”, na „Potem” i wierszu ciała;
       - 6, przy marznięciu: tuż pod czterema komórkami wiersza ciała, a gdy stoi otwarte objaśnienie wartości, pod nim; leży na plecaku i wierszach pod nim;
       - 4 (pasek odkrycia), 7 (pasek odkrycia, który nazywa ognisko), 8 (zmiana kopii) i 5 (dwie reguły w kopii): w jednym stosie w kolumnie programu, tuż pod nagłówkiem kopii i jej linią „Niezapisane zmiany.” z przyciskami, a gdy „Zapisz jako nowy program” otwarło pole nazwy, pod tym polem, przed „sprawdzane od góry”, w kolejności 4, 7, 8, 5; pole nazwy stoi przed stosem, więc żadna ramka go nie zakrywa i gracz wpisuje nazwę bez zamykania podpowiedzi „✕”;
       - 7 w drugim miejscu, po przywróceniu podpowiedzi: w oknie reguły tuż pod jego nagłówkiem, a w oknie kopii pod zdaniem D-302, na polach okna. Drugie miejsce zaczyna się, gdy gracz wybierze wśród czynności otwartego okna reguły, na ekranie przejścia albo na ekranie Programy, wytwarzanie, zapalanie albo zasilanie ogniska — cokolwiek jest celem tej czynności — a podpowiedzi zostały przywrócone i podpowiedź 7 nie jest pokazana; okno otwarte na regule, która już ma jedną z tych czynności, wyborem nie jest. Raz zaczęta, stoi w tym oknie, aż okno się zamknie — przez „✕”, Escape, usunięcie jego reguły albo pytanie D-173 — jakąkolwiek czynność gracz potem wybierze; przejście okna na inną regułę i wyjście z ekranu przy otwartym oknie niczego nie kończą.
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 6

28. **Podpowiedzi, które stoją naraz w jednym obszarze, leżą jedna …** (linia 1505)
   - Tekst: Podpowiedzi, które stoją naraz w jednym obszarze, leżą jedna pod drugą w jednym stosie w miejscu najwyższej z nich, nigdy jedna na drugiej. Ramka może zakryć to, co stoi pod jej miejscem w jej obszarze, a stos wyższy niż obszar także to, co stoi pod obszarem na tym samym ekranie, jak zakładki „Kronika” i „Teren” pod programem w układzie telefonu; niczego przy tym nie przesuwa (D-482). Nie zakrywa paska menu ani wiersza ostrzeżeń pod nim, nagłówka ekranu przejścia ani innej ramki i nigdy nie sprawia, że strona przewija się w bok.
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 6

29. **Gdy fokus ma dostać kontrolka, która leży pod ramką …** (linia 1506)
   - Tekst: Gdy fokus ma dostać kontrolka, która leży pod ramką — wiersz albo nagłówek po zamknięciu okna reguły albo grupy przez „✕”, przez Escape albo przez usunięcie z dolnego paska okna, po przesunięciu albo usunięciu w liście reguł strzałka, przycisk, wiersz albo nagłówek — dostaje go „✕” tej ramki, a ta kontrolka zostaje poza zasięgiem. Powód: fokus nie ma spaść na stronę (reguła Focus does not fall to the page). Na stronie mapy po „Puść w pętlę” fokus dostaje kafelek postaci, na którą przeszedł wybór, a gdy żadna postać nie da się wybrać, nagłówek „Wyślij na wyprawę” karty (reguła The screen Mapy); żadne z nich nie leży pod ramką podpowiedzi 1, więc ramka niczego tam nie przejmuje.
   - Powód: fokus nie ma spaść na stronę (reguła Focus does not fall to the page). Na stronie mapy po „Puść w pętlę” fokus dostaje kafelek postaci, na którą przeszedł wybór, a gdy żadna postać nie da się wybrać, nagłówek „Wyślij na wyprawę” karty (reguła The screen Mapy); żadne z nich nie leży pod ramką podpowiedzi 1, więc ramka niczego tam nie przejmuje.
   - N: 6

30. **Okno reguły w kolumnie programu leży nad stosem podpowiedzi …** (linia 1507)
   - Tekst: Okno reguły w kolumnie programu leży nad stosem podpowiedzi tej kolumny, nie pod nim: części ramek pod oknem są przez nie schowane; „✕” ramki, którego pudełko okno zakrywa całe, jest poza zasięgiem klawiatury i myszy, dopóki okno stoi, a „✕”, którego choć część widać, zostaje w zasięgu. Powód: widoczny przycisk, który nic nie robi, przeczy temu, co gracz widzi. Ramka niczego wewnątrz okna nie wyłącza z zasięgu i liczy się jako ta, która stała na ekranie, tylko póki jakaś część jej pudełka leży poza pudełkiem okna, więc ramka, którą okno zakryło całą przez jej chwilę, niczego nie zużywa; gdy okno się zamyka, stos stoi znów cały.
   - Powód: widoczny przycisk, który nic nie robi, przeczy temu, co gracz widzi. Ramka niczego wewnątrz okna nie wyłącza z zasięgu i liczy się jako ta, która stała na ekranie, tylko póki jakaś część jej pudełka leży poza pudełkiem okna, więc ramka, którą okno zakryło całą przez jej chwilę, niczego nie zużywa; gdy okno się zamyka, stos stoi znów cały.
   - N: 6

### The screen Wiedza — zadanie 7

Źródło tekstu: `git show 8a38c9fc:guidelines/styleguide-browser-view.md`.

31. **Rzeczy grupy stoją w kolumnach, w obu układach tyle, …** (linia 1647)
   - Tekst: Rzeczy grupy stoją w kolumnach, w obu układach tyle, ile zmieści szerokość obszaru, i co najmniej dwie: najmniejsza szerokość kolumny to 12em, szerokość, w której ikona i nazwa „Wytwórz — ognisko” stoją w jednej linii, a gdzie pół obszaru bez odstępu między kolumnami jest węższe, kolumna ma to pół, więc najwęższy obszar też mieści dwie kolumny. Dłuższa nazwa łamie się między słowami w swojej kolumnie i nie wychodzi poza nią. Szerokość kolumny to wymiar układu, którego D-43 nie liczy. Powód: lista ma rosnąć wszerz, nie w dół, bo projekt dokłada rzeczy do poznania, a wąskie okno komputera jest telefonem i dostaje tyle kolumn, ile zmieści (D-396).
   - Powód: lista ma rosnąć wszerz, nie w dół, bo projekt dokłada rzeczy do poznania, a wąskie okno komputera jest telefonem i dostaje tyle kolumn, ile zmieści (D-396).
   - N: 7

32. **Nazwa rzeczy stoi w `text`, a pod nią zawsze …** (linia 1648)
   - Tekst: Nazwa rzeczy stoi w `text`, a pod nią zawsze opis w `text-secondary`, jak opis gałęzi w prawym obszarze; linie pochodzenia i wartości bazowych stoją w `text-secondary` w rozmiarze szczegółu, jak szczegół wiersza „Co tu jest” na stronie mapy, i każda łamie się między słowami w kolumnie swojej rzeczy; liczba i jej jednostka albo rzeczownik stoją razem, złączone twardą spacją. Powód: wąska kolumna nie rozdziela ich, jak nie rozdziela stopnia linii stopni.
   - Powód: wąska kolumna nie rozdziela ich, jak nie rozdziela stopnia linii stopni.
   - N: 7

33. **Wiersz drzewa stoi na całą szerokość obszaru, oddzielony od …** (linia 1649)
   - Tekst: Wiersz drzewa stoi na całą szerokość obszaru, oddzielony od sąsiednich cienką linią w `divider`, i nie ma poziomu, paska ani punktów; zwijak na jego początku ma nazwę drzewa jako nazwę dostępną i mówi `aria-expanded`, potem stoi nazwa w `text-strong`, a przy prawym brzegu „{n} gałęzi” w `text-secondary` w rozmiarze podpisu, jak liczniki obszarów. Kliknięcie w dowolne miejsce wiersza rozwija albo zwija drzewo (D-416, D-500).
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 7

34. **Gałąź rozwiniętego drzewa stoi pod wierszem, wcięta:** (linia 1650)
   - Tekst: Gałąź rozwiniętego drzewa stoi pod wierszem, wcięta: nazwa w `text-strong` i „· {n} stopni” w `text-label`, pod nazwą opis w `text-secondary`, a ceny wszystkich stopni po kolei, „1 · 1 · 2 pkt”, w `text` w osobnej kolumnie po prawej. Powód: tak stoją ceny w starym Loopie.
   - Powód: tak stoją ceny w starym Loopie.
   - N: 7

35. **Linia stopni:** (linia 1651)
   - Tekst: Linia stopni: „bez gałęzi” i numer rzymski stopnia w `text-label`, „· {cena} pkt” w `text-secondary`, oba w rozmiarze podpisu, a wartość, którą stopień daje, w `text`. Stopień jest jednym kawałkiem, który się nie łamie w środku; linia łamie się między stopniami, gdy obszar jest za wąski, i stoi wtedy w kilku rzędach stopni. Linia nie ma słów „teraz”, „po kupnie” ani strzałki. Powód: bierze liczby z tych samych danych co podgląd „teraz → po kupnie” ekranu Postać, ale nie mówi o żadnej postaci.
   - Powód: bierze liczby z tych samych danych co podgląd „teraz → po kupnie” ekranu Postać, ale nie mówi o żadnej postaci.
   - N: 7

### The screen of a map run — zadanie 4

Źródło tekstu: `git show 03ce543a:guidelines/styleguide-browser-view.md` (scalona sekcja pierwszego wykonawcy).

36. **Pasek nad głową maga ma grubość `calc(var(--bar-width) * 2)` …** (linia 1667)
   - Tekst: Pasek nad głową maga ma grubość `calc(var(--bar-width) * 2)` w obu rozmiarach sceny. Powód: drobny element sceny ma rozmiar własny, niezależny od jej skali (D-349).
   - Powód: drobny element sceny ma rozmiar własny, niezależny od jej skali (D-349).
   - N: 4

37. **Drugi rozmiar sceny w układzie telefonu daje reguła w …** (linia 1668)
   - Tekst: Drugi rozmiar sceny w układzie telefonu daje reguła w blokach układu telefonu: próg szerokości okna, przy którym mieści się 672 px, liczony z odstępów układu telefonu i z szerokości klasycznego paska przewijania, którą warunek `@media` liczy w szerokości okna, z tą arytmetyką w komentarzu; to jedyny próg `@media` poza progiem 1280 px (reguła Two layouts and one threshold between them). `width` i `height` tła zostają 672 × 304. Powód: obszar strony 360 px ma mieścić scenę 336 × 152 px razem z paskiem przewijania (D-349).
   - Powód: obszar strony 360 px ma mieścić scenę 336 × 152 px razem z paskiem przewijania (D-349).
   - N: 4

38. **Warstwa odcienia `scene-tint` miesza się ze sceną trybem `mix-blend-mode:** (linia 1669)
   - Tekst: Warstwa odcienia `scene-tint` miesza się ze sceną trybem `mix-blend-mode: color`; jej kolor to mieszanka chłodnego i ciepłego odcienia w `oklch` w proporcji `t` (`--tint`, od 0 do 1, z TypeScriptu jako liczba w stylu warstwy), a krycie idzie liniowo z `t` od krycia chłodnego do krycia ciepłego; oba odcienie i oba krycia to tokeny `--scene-tint-*`. Utrata passy daje warstwie nowy element, który startuje od odcienia, jaki stał, a animacja CSS prowadzi `--tint` do nowej wartości; powrót przerwany wyjściem z ekranu stoi na odcieniu, do którego szedł, i po powrocie nie gra od początku. Powód: żaden kolor nie jest składany z liczb w kodzie (D-43); odcień i szron leżą w scenie, więc filtr pauzy szarzy je razem z nią.
   - Powód: żaden kolor nie jest składany z liczb w kodzie (D-43); odcień i szron leżą w scenie, więc filtr pauzy szarzy je razem z nią.
   - N: 4

39. **Poświata Otuliny nie ma własnej warstwy:** (linia 1670)
   - Tekst: Poświata Otuliny nie ma własnej warstwy: to `::before` elementu maga, za jego figurą, więc leży pod odcieniem, który ją koloruje, i pod szamotaniną, lotem ikony i plakietką nad głową. Składa się z kwadratów jednego piksela sceny na siatce klatki maga: dwa pasma elips o schodkowym brzegu, rdzeń o 60 % półosi obrzeża, wokół stojącego maga pole 51 na 56 pikseli (po 13 za bokami figury, po 12 nad głową i pod stopami), wokół leżącego po śmierci 68 na 40. Kolor to `--scene-tint-warm`, a krycia to tokeny `--scene-otulina-glow*`, 0,6 rdzenia i 0,3 obrzeża, wybrane przez agenta 2026-11-30 w zadaniu `czary-maga` i obejrzane w zbudowanej grze przy obu rozmiarach sceny. Powód: piksel poświaty jest pikselem sceny przy obu rozmiarach (D-271, D-372, D-349); kontrastu poświaty wobec gruntu i rekwizytu przewodnik nie daje, ocenia go człowiek (D-415).
   - Powód: piksel poświaty jest pikselem sceny przy obu rozmiarach (D-271, D-372, D-349); kontrastu poświaty wobec gruntu i rekwizytu przewodnik nie daje, ocenia go człowiek (D-415).
   - N: 4

40. **Szron leży nad odcieniem, więc jego kolor nie zmienia …** (linia 1671)
   - Tekst: Szron leży nad odcieniem, więc jego kolor nie zmienia się z passą, i pod plakietką nad głową. Jego grubość w pikselach sceny, liczba całkowita, i wielkość jednego piksela sceny jako część kadru przychodzą z TypeScriptu; CSS buduje szron z kwadratów jednego piksela sceny, z masek na czterech elementach, w kolorach tokenów `--scene-frost-*`: wzdłuż każdej krawędzi pas pełny nieco cieńszy od szronu, nad nim dwa rzędy zębów o różnych okresach, na bokach w innych okresach, a kryształki to pojedyncze piksele w dwóch kratach o różnych okresach, tylko w wypełnieniu. Obrys, jeden piksel sceny, to piksel, który wypełnienie, cieńsze o jeden piksel, zostawia pod wewnętrznym brzegiem każdej kolumny. Test `tests/view/scene-frost-contrast.test.mjs` pilnuje tokenu obrysu wobec próbek śniegu zmierzonych pod chłodnym odcieniem, pod pełnym złotem i pomiędzy; zmiana tokenów odcienia, która zmienia śnieg pod szronem, wymaga nowego pomiaru. Szron nie ma ruchu, więc jego każda zmiana pokazuje od razu swój koniec.
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 4

41. **Klatki schylenia maga, który zbiera, leżą w osobnym arkuszu …** (linia 1672)
   - Tekst: Klatki schylenia maga, który zbiera, leżą w osobnym arkuszu z obrazkiem pierwszej klatki, pełnym schyleniem, na którym mag staje pod ograniczeniem ruchu.
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 4

42. **Scena zbiera arkusze i położenie stworzenia z jego identyfikatora …** (linia 1673)
   - Tekst: Scena zbiera arkusze i położenie stworzenia z jego identyfikatora w danych i obniża jego klatkę o `SCENE_FIGHT.sink`, liczbę rzędów z danych sceny (wilk 0, niedźwiedź 4, lis 16). Powód: łapy niedźwiedzia i lisa nie stoją w dolnym rzędzie klatki, więc bez obniżenia unosiłyby się nad linią gruntu. Wilk ma klatki 64 × 32, niedźwiedź 64 × 64; arkusze patrzą w lewo, a po lewej stronie maga i przy odbiegnięciu za prawy brzeg odbija je CSS, jak maga. Lis ma z paczki same rzędy chodu, więc jego bieg i stanie to klatki chodu bez zmiany pikseli, gryzienie to dwie z nich na przemian, a śmierć to jego klatki chodu, dwie ostatnie odwrócone do góry nogami; żaden piksel nie jest dorysowany. Kłąb szamotaniny to ten sam plik kurzu co chybienie, osiem klatek w pętli w takcie klatek sceny, między stworzeniem a magiem, mały, nie zakrywa żadnego z nich.
   - Powód: łapy niedźwiedzia i lisa nie stoją w dolnym rzędzie klatki, więc bez obniżenia unosiłyby się nad linią gruntu. Wilk ma klatki 64 × 32, niedźwiedź 64 × 64; arkusze patrzą w lewo, a po lewej stronie maga i przy odbiegnięciu za prawy brzeg odbija je CSS, jak maga. Lis ma z paczki same rzędy chodu, więc jego bieg i stanie to klatki chodu bez zmiany pikseli, gryzienie to dwie z nich na przemian, a śmierć to jego klatki chodu, dwie ostatnie odwrócone do góry nogami; żaden piksel nie jest dorysowany. Kłąb szamotaniny to ten sam plik kurzu co chybienie, osiem klatek w pętli w takcie klatek sceny, między stworzeniem a magiem, mały, nie zakrywa żadnego z nich.
   - N: 4

43. **Ostatni obraz chwili, gdy czas stoi, to styl elementu …** (linia 1674)
   - Tekst: Ostatni obraz chwili, gdy czas stoi, to styl elementu bez animacji, a efekt jest animacją dodawaną do elementu, póki scena ma `data-moment-playing`; reguła zatrzymania wyłącza z wstrzymania animacji tylko elementy oznaczone jako część efektu. Odczyt, że chwila właśnie nastała, bierze się ze zdarzeń wywołania symulacji (D-04), nie ze stanu gry; ostatnia animacja efektu, a przy scenie schowanej w czasie efektu anulowanie animacji, mówi scenie, że efekt się skończył. Powód: scena narysowana ponownie na tej samej chwili i scena pod ograniczeniem ruchu pokazują od razu ostatni obraz, bez ruchu.
   - Powód: scena narysowana ponownie na tej samej chwili i scena pod ograniczeniem ruchu pokazują od razu ostatni obraz, bez ruchu.
   - N: 4

44. **Cztery komórki wiersza ciała to przyciski rodzaju `value-cell` wspólnego …** (linia 1675)
   - Tekst: Cztery komórki wiersza ciała to przyciski rodzaju `value-cell` wspólnego przycisku (D-44, D-509): ekran daje im tylko to, co jego własne — kolor wypełnienia, skalę, alarm i ramkę komórki temperatury — jako klasy, których wspólna kontrolka nie zna i którym nie nadaje wyglądu. Nazwa wartości stoi po lewej w `text-label`, jej liczba po prawej w `text`, dopisek pod paskiem w `text-secondary`, mniejszy od wartości; liczba zachowuje swoją jednostkę, temperatura stoi w dziesiątych z przecinkiem, pozostałe w całych liczbach. Powód: D-40 nie nazywa ról nazwy i liczby w spoczynku.
   - Powód: D-40 nie nazywa ról nazwy i liczby w spoczynku.
   - N: 4

45. **Komórki stoją w dwóch parach, temperatura z sytością i …** (linia 1676)
   - Tekst: Komórki stoją w dwóch parach, temperatura z sytością i zdrowie z energią natury; komórka nie jest węższa niż jej części ułożone każda w jednej linii, a para nie jest węższa niż jej dwie komórki. Gdzie obie pary nie mieszczą się obok siebie, druga schodzi pod pierwszą, a gdzie mieszczą się, cztery dzielą wiersz po równo. Żaden próg szerokości o tym nie decyduje, więc reguła stoi w arkuszu bez bloku `@media (width < 1280px)`, a cel dotyku czterech przycisków trzyma blok każdego `.button` w `src/browser/styles.css`. Powód: żaden napis nie wychodzi poza ramkę komórki (D-396).
   - Powód: żaden napis nie wychodzi poza ramkę komórki (D-396).
   - N: 4

46. **Pasek komórki ma grubość podwojonego `--bar-width`, a długość toru …** (linia 1677)
   - Tekst: Pasek komórki ma grubość podwojonego `--bar-width`, a długość toru jest wymiarem układu. Skala temperatury ma wysokość paska; jej liczby (końce skali, początek strefy przegrzania, udziały stref) stoją w `temperatureZones` w `src/browser/view/body-row.ts`, strefy rozdziela przerwa o szerokości `--frame-width`, przez którą widać `panel`, a kreska ma jasny środek o szerokości `--bar-width` i po obu jego stronach ciemny bok o szerokości `--frame-width`. Powód: kreska cała ciemna wyglądałaby w środku strefy jak jeszcze jedna przerwa, a stref dotykają tylko ciemne boki (D-509).
   - Powód: kreska cała ciemna wyglądałaby w środku strefy jak jeszcze jedna przerwa, a stref dotykają tylko ciemne boki (D-509).
   - N: 4

47. **Alarm niosą klasy `alarm` i `note-danger` komórki, a na …** (linia 1678)
   - Tekst: Alarm niosą klasy `alarm` i `note-danger` komórki, a na skali kreska razem ze strefą, w której stoi, klasa `holds-marker`; puls schodzi do krycia `--alarm-pulse-dim-opacity` i wraca do pełnego, płynnie i bez końca. Długość wypełnienia i miejsce kreski zmieniają się płynnie, a przy pierwszym rysowaniu wiersza i pod ograniczeniem ruchu stają od razu.
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 4

48. **Ramkę komórki temperatury znaczą klasy `frame-warming` i `frame-cooling`;** (linia 1679)
   - Tekst: Ramkę komórki temperatury znaczą klasy `frame-warming` i `frame-cooling`; ma grubość ramki przycisku, nie pulsuje i nie rusza się, więc ograniczenie ruchu jej nie dotyczy. Od obwódki fokusu, którą rysuje wyłącznie reguła Visible focus, odróżnia ją to, że obwódka jest grubsza i odsunięta od komórki.
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 4

49. **Objaśnienie komórki stoi jako akapit w `text-secondary` w rozmiarze …** (linia 1680)
   - Tekst: Objaśnienie komórki stoi jako akapit w `text-secondary` w rozmiarze szczegółu, jak dopiski; jest linią przepływu, więc plecak i to, co pod nim, schodzą o jego wysokość. Słowa składa `bodyExplanation` w `src/browser/view/body-row.ts`. Objaśnienie zdrowia mówi, że straty z zimna i z głodu się sumują i że straty i powrót działają poza walką; nie nazywa progu, od którego liczba zdrowia stoi w `danger`, ani siły ciosów. Spadek temperatury w objaśnieniu to spadek w tym, co postać nosi, więc zdanie brzmi „temperatura spada tu o {y} °C na minutę w tym, co postać ma na sobie” przy co najmniej jednej sztuce odzieży, „temperatura spada tu o {y} °C na minutę” bez niej, także z samą tarczą, a na mapie, która ciała nie chłodzi, „ciało tu nie stygnie”; otwarte objaśnienie idzie za wyposażeniem przejścia, więc sztuka, która pęka, przestaje się w nim liczyć. To, które objaśnienie stoi otwarte, jest stanem komponentu wiersza, nie stanem gry ani zapisu, a przycisk mówi o tym przez `aria-expanded`.
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 4

50. **Napis ciosu stoi w komórce zdrowia, w jej prawym …** (linia 1681)
   - Tekst: Napis ciosu stoi w komórce zdrowia, w jej prawym dolnym rogu, pod paskiem, w `danger`, nieruchomo, i tylko gaśnie, płynnie, wolno na początku; nie unosi się, jak napis starego Loopa, i nie przekracza ramki komórki. W rzędzie czterech komórek komórka z napisem ma wysokość komórek z dopiskiem, a w układzie telefonu wysokość celu dotyku, który trzymają przyciski komórek (`src/browser/view/body-blow.ts`). Powód: pod paskiem komórka ma miejsca tyle, ile zajmuje napis, więc unoszący się wszedłby na pasek i zasłonił jego koniec, a nad komórką stanąłby na wierszu „Potem” albo na ramce komórki obok (D-396).
   - Powód: pod paskiem komórka ma miejsca tyle, ile zajmuje napis, więc unoszący się wszedłby na pasek i zasłonił jego koniec, a nad komórką stanąłby na wierszu „Potem” albo na ramce komórki obok (D-396).
   - N: 4

51. **Ruch wiersza daje sam CSS, w regułach wiersza w …** (linia 1682)
   - Tekst: Ruch wiersza daje sam CSS, w regułach wiersza w `src/browser/run-screen.css`, a TypeScript tylko znaczy: `data-standing` niesie to, jak stoi czas gry, czytane z tego samego odczytu co ruch sceny (`src/browser/view/scene-picture.ts`), `data-blow` niesie parzystość numeru ciosu, która zaczyna drganie od nowa przy nowym ciosie. Wiersz nie czyta ustawienia ograniczenia ruchu w TypeScripcie — D-04 pozwala to widokowi tylko dla sceny — tylko w regule `@media (prefers-reduced-motion: …)`, a reguły ruchu sceny stoją pod `.scene`, więc żadna nie sięga wiersza. Krycie przygaszonej fazy i odstępy ruchu są tokenami.
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 4

52. **Wiersz wyposażenia stoi pod wierszem plecaka, tym samym tekstem, …** (linia 1683)
   - Tekst: Wiersz wyposażenia stoi pod wierszem plecaka, tym samym tekstem, w tej samej roli i wielkości, bez paska, z ręką przed kieszeniami: „Wyposażenie: patyk w ręku (Patyk — 8/8 ciosów), 2 × opatrunek pod ręką”, „Wyposażenie: toporek pod ręką (Toporek — 24/30 użyć), 2 × opatrunek pod ręką”, a gdy postać nic nie trzyma, „Wyposażenie: nic”. Wiersz plecaka liczy egzemplarze po rodzaju, jak inne przedmioty, więc dwa tłuki to „tłuk 2” (D-455). Słowa w nawiasie stoją tylko po ręce głównej, gdy trzyma broń, te same co na ekranie Postać (`pieceWords` w `src/browser/view/gear-lines.ts`, D-467, D-471): dla broni liczonej w sztukach z liczb przejścia, dla egzemplarza z egzemplarza w ręce w tym przejściu; ręka z rzeczą, która nie jest bronią, i kieszenie niczego w nawiasie nie mają, poza toporkiem, który stoi osobno w kolejności kieszeni jako „{rzecz} pod ręką ({Przedmiot} — {n}/{limit} użyć)”, z egzemplarza w jego kieszeni i bez minut skrócenia; przedmiot liczony w sztukach stoi raz, z liczbą sztuk, tam, gdzie trzyma go pierwsza kieszeń. Wiersz łamie się między słowami, więc przy obszarze strony 360 px stoi w kilku liniach w ramce świata (D-396).
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 4

53. **Pasek filtrów kroniki, siedem przycisków wybranych w grupie jak …** (linia 1684)
   - Tekst: Pasek filtrów kroniki, siedem przycisków wybranych w grupie jak przyciski tempa, nie ma wyglądu zakładek (D-343), a jego tekst ma czcionkę wspólnego przycisku, nie Geist Mono; lista wpisów stoi na `panel` i cała jest w Geist Mono (D-46). Pusta kronika i filtr bez wpisów mówią „Nic tu jeszcze nie ma.” w `text-secondary`, jak „Nic nie pasuje do „{zapytanie}”.” na ekranie Mapy (D-325).
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 4

54. **Okno końca przejścia ma tło `panel`, tekst w `text`, …** (linia 1685)
   - Tekst: Okno końca przejścia ma tło `panel`, tekst w `text`, ramkę w `accent` o grubości `--frame-width`, róg o promieniu 12 px i cień okna samouczka, w kolumnie treści ekranu, o takiej wysokości, że pod nim zostaje miejsce na pasek menu i wiersz ostrzeżeń. Powód cienia: okno stoi w miejscu ekranu przejścia, więc pod jego dolną krawędzią i po bokach nic nie zostaje pod ręką, a tekst paska menu nad nim, na `page`, trzyma próg D-42 także przy brzegu cienia.
   - Powód: okno stoi w miejscu ekranu przejścia, więc pod jego dolną krawędzią i po bokach nic nie zostaje pod ręką, a tekst paska menu nad nim, na `page`, trzyma próg D-42 także przy brzegu cienia.
   - N: 4

55. **Najwyższą wysokość okna zadaje `max-height` w jednostce `vh`, a …** (linia 1686)
   - Tekst: Najwyższą wysokość okna zadaje `max-height` w jednostce `vh`, a w układzie telefonu w `svh`, wysokości okna z widocznym paskiem adresu; jej wartość stoi w regule `end-window` w `src/browser/run-screen.css`, a wyższa treść przewija się w oknie, nie wypycha go. Powód: okno otwiera się przy stronie przewiniętej do góry, gdy pasek adresu telefonu stoi; to wymiar układu, którego D-43 nie liczy.
   - Powód: okno otwiera się przy stronie przewiniętej do góry, gdy pasek adresu telefonu stoi; to wymiar układu, którego D-43 nie liczy.
   - N: 4

56. **Okno czeka na koniec efektu śmierci albo rozwiązania w …** (linia 1687)
   - Tekst: Okno czeka na koniec efektu śmierci albo rozwiązania w scenie i otwiera się od razu tam, gdzie scena pokazuje ostatni obraz od razu (D-311, D-322). Gdy kopia ma niezapisane zmiany, „Restart” i „Zakończ” zamiast tego zamykają okno i stawiają pytanie „Zapisać, odrzucić, wrócić?” w panelu kopii; okno nie stoi, póki pytanie stoi, i po „Wróć” zostaje zamknięte, aż gracz otworzy je przyciskiem „Koniec przejścia” (D-173).
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 4

57. **Tytuł okna stoi w `text-strong`, a napis „Koniec przejścia” …** (linia 1688)
   - Tekst: Tytuł okna stoi w `text-strong`, a napis „Koniec przejścia” nad nim wygląda jak nagłówek grupy (reguła Section headings, group headings and cards); sekcje oddziela linia w `divider`, ich treść stoi w `text`, a numer reguły w „Nie zadziałały ani razu” w `text-label`. Wiersz tego, co koniec dał albo kosztował, stoi w `text-secondary`, a w `danger`, gdy wskrzeszenie nie miało żadnego użycia (D-185, D-216); odkrycie stoi samym tekstem w `discovery` z belką w kolorze tego tekstu (D-279), bez przycisku (D-122, D-124).
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 4

58. **„Ostatnie minuty” i akapit ostatniego starcia stoją czcionką Geist …** (linia 1689)
   - Tekst: „Ostatnie minuty” i akapit ostatniego starcia stoją czcionką Geist Mono jak kronika (D-46), minuta w `text-label`, a tekst wpisu w roli swojego rodzaju; reszta okna stoi czcionką tekstu gry.
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 4

59. **Pasek czasu „Na co poszedł czas” ma tor w …** (linia 1690)
   - Tekst: Pasek czasu „Na co poszedł czas” ma tor w `highlight` i kawałki wypełnione w `text`, rozdzielone odstępem `--frame-width`, wysokość `--space-s`, nie `--bar-width`; długość kawałka jest jego udziałem w minutach, a pod paskiem stoi legenda z nazwą i procentem, procent w `text-label`. Kawałki mają jeden kolor, a odróżnia je kolejność, szczelina, długość i legenda w tej samej kolejności; serii wypełnień ani koloru przy pozycji legendy nie ma.
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 4

60. **Wszystkie przyciski okna — „✕”, „Restart”, „Zakończ” i „Otwarte:** (linia 1691)
   - Tekst: Wszystkie przyciski okna — „✕”, „Restart”, „Zakończ” i „Otwarte: …” — to wspólne przyciski `ReactButton` (D-44): okno nie tworzy własnego elementu `<button>`, nie ustawia ich czcionki i nie zmienia ich wyglądu; „Zakończ” jest przyciskiem niszczącym (D-507), a „Restart” i pozostałe zwykłymi (D-311); w oknie nie ma akcji pobocznej ani zakładki (D-275, D-276). Ostrzeżenie o przyciętym planie wyprawy stoi obok „Restart” w `warning` (D-188).
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 4

61. **Korzeń okna to element `section` z `role="dialog"`, nazwany tytułem …** (linia 1692)
   - Tekst: Korzeń okna to element `section` z `role="dialog"`, nazwany tytułem przez `aria-labelledby`, z `tabIndex` równym −1; bierze fokus raz, gdy okno się pojawia, i nie bierze go więcej, póki stoi, więc kliknięcie w okno zostawia fokus w oknie i Escape działa. Część przewijana ma `tabIndex` równy 0, bo bez kontrolki w środku klawiatura nie ma inaczej jak ją przewinąć; Tab idzie po kolei: „✕”, część przewijana, kontrolki w niej, przyciski u dołu. Okno nie ma `aria-modal`.
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 4

62. **Strona wszystkich stanów nie ma próbki okna końca przejścia;** (linia 1693)
   - Tekst: Strona wszystkich stanów nie ma próbki okna końca przejścia; jego przyciski stoją tam w swoich stanach (D-45).
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 4

63. **Układ telefonu wiersza ciała sprawdza pomiar ze skilla `.claude/skills/loop2-play/SKILL.md` …** (linia 1694)
   - Tekst: Układ telefonu wiersza ciała sprawdza pomiar ze skilla `.claude/skills/loop2-play/SKILL.md` przy obszarze strony 360 px, na wierszu z otwartym objaśnieniem i pokazanym napisem ciosu (reguły Nothing scrolls to the side in the phone layout, and no text crosses its frame i A change is checked in both layouts).
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 4

64. **Otwarte dla człowieka:** (linia 1695)
   - Tekst: Otwarte dla człowieka: czy D-40 ma nazwać wypełnienie paska czasu w oknie końca przejścia w `text`, jak nazywa wypełnienie paska wymagania w nagłówku, i czy pasek ma mieć nazwaną grubość zamiast stopnia skali odstępów; użycie roli, które mieści się w słowach D-40, ale nie zostało zatwierdzone dla tego miejsca: tor paska czasu w `highlight`.
   - Powód: bez osobnego „Powód:”; uzasadnienie, jeśli jest, stoi w samym tekście (odwołania do decyzji albo zdanie z „bo”)
   - N: 4
