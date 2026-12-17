# Slice 11 report — the screen of a map run, the skill of the scene's pictures, the limit of 120 000 tokens

**Status:** `blocked`. The merge of the four sections and the change of the skill are done and committed. The limit of 120 000 tokens cannot be met by the measures the slice allows; the numbers are under "The limit".

**Commits:** `03ce543a` (on base `8a38c9fc`).

## Files changed

| File | Added / removed lines |
|---|---|
| `guidelines/styleguide-browser-view.md` | 57 added / 588 removed in total with the two skill files (git: 3 files, 57 insertions, 588 deletions) |
| `.claude/skills/loop2-scene-art/SKILL.md` | 3 / 3 |
| `.agents/skills/loop2-scene-art/SKILL.md` | 3 / 3 (byte for byte the same as the other copy, `cmp` says so) |

What the styleguide change does:

- "The scene of a map run", "The body row of a map run", "The chronicle of a map run" and "The end-of-run window" (49 640 characters) become one section "The screen of a map run" (about 19 070 characters) between "The screen Wiedza" and "The list of accounts". It has *Decision* (the old four lists united, plus D-509, D-133, D-135, D-132, D-130, D-122, D-124, D-125, D-280, D-281, D-282, D-288, D-482, D-338, D-507 and the general D-39, D-40, D-44 …), *Invariant* `none`, one *Good* and one *Bad* line, one paragraph of files (the program editor, window of a rule and hint files among them, as the handoff asked) and a list of 30 rules each with its reason where the old text gave one.
- The shared motion times: the general rule "No value in place of a design token" now says that the times of motion of the scene **and of the body row** and the sheet of Siedziba stand in rules with their sources in comments, not in the list of values. This was held by the body row section, the scene section and (by reference) Siedziba, so it moved to the one general rule. Siedziba's reference "(reguła The body row of a map run, akapit o czasach ruchu wiersza)" now points to that general rule.
- References to the four old names in the guide now name "The screen of a map run": `States of shared controls` (value-cell), `Two layouts and one threshold between them` (two places), `The screen Siedziba` (four places), `The screen Postać` (one place).
- The skill, both copies: line 19 names the section "The screen of a map run"; line 138 says "in the order the rule on the layers of the scene in the section "The screen of a map run" of the style guide gives them". The order of the layers is the first rule of the list.

## The limit of 120 000 tokens

Command of *Checks*: prints **146012** (was 158241 on the base). Needed: at most 120000, so at least 26 012 tokens (about 65 030 characters) to remove.

What the slice may remove, in characters (measured): the new section 19 068, "Program editor" 5 258, "The window of a rule and of a rule group" 9 978, "Hints of the tutorial" 6 330, "The screen Programy" 2 504, "The screen Wiedza" 4 565 — together 47 703 characters, 19 081 tokens. Removing **all** of it would leave 126 931 tokens, still 6 931 tokens (about 17 000 characters) above the limit. The rest of the styleguide may not be touched by the slice (Roles table 9 865, the other general rules, Siedziba, Postać, Mapy, the list of accounts). The other four files are 154 494 characters (61 798 tokens) and are not in the slice's *Change*.

So I removed **no rule for length** and shortened no wording for the limit: the shortening would not reach it and would only spend rules of screens that the later tasks rebuild. The smallest fact missing: a decision of the human or the orchestrator either to raise the limit (the plan's 120 000) or to allow the slice to cut general rules of the guide or the other four guideline files (the cut still needed after all allowed material is gone is about 6 931 tokens).

## Checks (command and exit code)

- `python -B -c "... sum of the five files ..."` → prints 146012 — **fails the criterion (≤ 120000)**; exit 0 (the command itself ran).
- `python -B scripts/test.py tests/agent_workflow/test_loop2_scene_art_skill.py` → exit 0, 7 tests OK.
- `python -B .the-way/instruction-files/check_instructions.py` → exit 0, "0 error, 0 warn, 141 info".
- `python -B .the-way/elements/common/foundation_check.py` → exit 1, "70 errors"; none at `guidelines/styleguide-browser-view.md` (grep for `guidelines/` in the report: 0 lines). Every error is `tests/…:line: the quotation stands in no binding sentence of D-39/D-40/D-44` (for example `tests/view/shared-controls.test.mjs:4252`, `tests/view/world-area.test.mjs:750`). I did not run the check on the base `8a38c9fc`, so I do not claim they are the base's; my change touches no test and no decision. **Cause not verified; a guess** is the split of D-39, D-40 and D-44 of the decisions stage whose `decision:` lines the later slices repoint.
- `rg -n '^### ' guidelines/styleguide-browser-view.md` → under `## Rules` the last sections are "The screen Siedziba", "The screen Postać", "The screen Mapy", "The screen Programy", "The screen Wiedza", "The screen of a map run", "The list of accounts", in this order, last. Passes.
- `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'section\s+"The\s+scene\s+of\s+a\s+map\s+run"'` → no match. Passes.
- No full gate was run (held back by the handoff).

## Own-work check

Requirement most likely not met: "a rule stated elsewhere does not stay; a rule another section holds as well moves to the general rules", and "no reference left to the old section names". Checks: (1) a search of the whole repository (outside `.the-way`) with `\s+` between the words for the four old names, after the change: remaining hits are `tests/view/body-row-motion.test.mjs:530` (a comment, outside this slice's *Change*, see below) and non-references ("The end-of-run window" as a plain phrase in `src/browser/*`, `foundations/decisions.md:14710` and `:14720`, tests' comments); no hit in the guide. (2) For each rule I kept I looked in the decisions D-271, D-315, D-316, D-317, D-319, D-320, D-321, D-322, D-337, D-343, D-344, D-349, D-364 to D-367, D-368, D-370, D-372, D-373, D-387, D-407, D-450, D-509, D-512 whole (binding sentences) for the same sentence. What the check showed: nothing more to drop; some rules I kept overlap partly with a decision (listed in "Judgments that may be wrong").

## Rules dropped because stated elsewhere (rule — where)

The old text of the scene:
- The scene is a picture, no text, button or reaction to a click, no flash of its whole area — D-321, D-317, D-272.
- Two sizes (672 × 304 and 336 × 152), no fractional scale, crop of the sides hides nothing — D-349; "the crop is no scrolling" — rule "Nothing scrolls to the side in the phone layout, and no text crosses its frame".
- Badge on `panel`, icon in `text-strong`, bar in `positive` on `highlight` at 3:1, no badge at waiting, in combat, after death and after solving — D-320, D-322 (with D-39, D-40, D-42).
- Light tint as a layer over everything, following the streak, back in 2 s, standing in the pause and at a discovery — D-315, D-316.
- Two flames of the campfire, extinguished campfire in grey — D-373, D-316, D-322.
- Otulina glow stands as long as Otulina lasts, no motion, read from the state — D-316, D-317 (its geometry stays as a rule).
- Frost thickness following temperature, 16 px at most, at the edges only, outline alone at the first pixel — D-372 (its construction stays as a rule).
- Motion by CSS, the walk of 640 ms, frames every 160 ms — D-316, D-319.
- Bending of the mage while gathering, facing the prop — D-364.
- Flying icon, dust of a miss, which readings start an effect, no overdue effect — D-365, D-366, D-367, D-317.
- Run, scuffle, outcome of the combat of the wolf, the wolf stays beside the dead mage — D-316, D-317, D-322.
- Pause greys the scene with `grayscale(1) brightness(0.5)`, dead mage and extinguished fire `grayscale(1) brightness(0.55)` — D-322, D-316.
- Reduced motion of the scene — D-317, D-319.
- The three moments (discovery, death, completion) and what each draws — D-322; "no flash" — D-317.
- The note that the list of values does not name the grey filters — the rule "No value in place of a design token".

The old text of the body row:
- Notes under temperature and satiety and their order, words „marznie” „głoduje” „przy ogniu” „nie stygnie” „otulina” „bez ognia” — D-337.
- Bars empty and full at the values of the data, scale 30 to 41 °C with three zones, the thresholds of alarm — D-337.
- Roles of the fills, the zones, the marker, the frame of the temperature cell, `danger` below the threshold — D-509 (with D-39, D-40).
- Alarm pulse goes on while time stands, none under reduced motion, no fill takes the alarm colour, nature energy no alarm — D-337.
- Frame of the temperature cell says what acts on the character, changes only when that changes — D-337, D-509.
- Explanation opens under the four cells above the backpack, second click closes, at most one open — D-450.
- Blow marker: shakes, "−{n} · {stworzenie}", sum of at least 2, read from events and not from health, at the paces 1×, 2×, 4× only, stands while time stands — D-450, D-04, D-317.
- The row shows values from minute zero and after the end the stopped minute, whatever the player discovered — D-125, D-337.
- Equipment not in the backpack row — D-455.
- Cell states in the list of shared controls, sample on the page of all states — rules "States of shared controls", "The kitchen-sink page".
- Colour and time of the row not written into its sheet — "No value in place of a design token".

The old chronicle: filters, their names, one at a time, the pill, the colours of the entries by kind, minute in a column, newest at the top, the text of an empty chronicle — D-343, D-344, D-338 (the roles of the text of the empty chronicle are kept, see above).

The old end-of-run window: content and order of the sections — D-368; the screen is hidden but stays in the page, window in its place under the menu bar, no backdrop, header and buttons fixed — D-368, D-370; "✕" and Escape, focus to "Koniec przejścia", Escape read on the root, nothing traps the focus — D-368, D-370; the bar of the longest streak in the form of the header's bar — D-368 (D-135, D-133); sections as section headings without cards — the rule "Section headings, group headings and cards"; "✕" without frame and side padding — the rule "Main button, secondary action and tab"; the ring of focus — the rule "Visible focus"; the window opens again at every entry — D-368.

The old note that the colours of the cold layer and of the specks were chosen by Mariusz at the merge request — the rule "Every value with its source" and the comments of the tokens.

## Rules removed for length

None. Nothing is entered for the notes of the project (**Rules for the project's notes:** none).

## Rules that two sections held and what I did

- The times of motion, with their sources in comments (scene, body row, and by reference Siedziba): moved to the general rule "No value in place of a design token" (see above).
- The explanation paragraph in `text-secondary` in the detail size: the section of Siedziba states it for the plaque of resurrections "like the explanation of the cell of the body row"; I left it as a pointer from Siedziba to the rule of this screen and did not move it, since Siedziba's sentence is a pointer and not a copy. If the orchestrator reads it as held twice, the move is one rule of the "States of shared controls" list (the `explain` button or the `value-cell`). Named for the decision.
- "Arkusz od dołu … z uchwytem i „✕” na miejscu, jak okno końca przejścia" and "fokus przechodzi na samo okno … jak w oknie końca przejścia" of Siedziba: pointers to this screen's window, retargeted to "The screen of a map run", not copies.

## Reasons I wrote where the old text gave none (list)

- The new first line of the rule on the second size of the scene: "Powód: obszar strony 360 px ma mieścić scenę 336 × 152 px razem z paskiem przewijania (D-349)" — taken from D-349's own words; no other reason found.
- The rule on the pillars of the Otulina glow: the reason "piksel poświaty jest pikselem sceny przy obu rozmiarach (D-271, D-372, D-349)" is the old text's own sentence; the closing about the human's judgment is D-415.
- All other reasons are the old text's. The following rules **have no reason**, because the old text and the decisions gave none that I found, and I did not invent one: the sheet of the bending frames, the filters of the chronicle and the font, the classes of alarm and of the frame of the temperature cell, the sentences of the explanation, the equipment row, the bar of time, the buttons of the window, the focus of the window, the two "Otwarte dla człowieka" questions.

## Judgments that may be wrong (for the orchestrator or the reviewer)

- The *Decision* list is the union of the four old lists plus the decisions I saw named in `src/browser/view/run-screen.tsx`, `run-header.tsx`, `tabs-area.tsx` and `world-area.tsx` headers (D-280, D-281, D-282, D-288, D-482, D-135, D-132, D-130, D-338, D-507). I did not read all of them whole. If one of them does not hold a sentence this screen carries out, the entry is surplus; it is not wrong in the other direction.
- A few kept rules overlap partly with decisions I did not read whole (D-337's *Verification*, D-450): the equipment row words (D-455, D-467, D-471 were not read), the hatchet-per-pocket rule, "Okno czeka na koniec efektu" (D-311, D-322, D-368 were read only in the binding sentences), and the "Gdy kopia ma niezapisane zmiany" rule (D-173 not read). If D-455, D-467, D-471 or D-173 state them, they should be dropped.
- I kept the cast shadow of the end window as "cień okna samouczka" from the old text; the old *Good* line says "z cieniem" and D-40 says a block over the screen "may cast a shadow", so I found no conflict.
- The two "Otwarte dla człowieka" questions are kept as the last rule: they are open questions about D-40, not rules. Remove them if the human settled them elsewhere.

## Other places that state what changed

Searched: the four old section names with any whitespace between the words (`rg -U`, `\s+`), over the files git lists outside `.the-way`; and the phrase `section "The scene of a map run"`.

- Changed (in my *Change*): the skill in both copies (line 19 and line 138); the guide's references listed above.
- Named, outside my *Change*: `tests/view/body-row-motion.test.mjs:530` — the comment "as the styleguide's rule "The body row of a map run" gives it" now points to a section that does not exist; it should say "The screen of a map run" (task item 9; the orchestrator's choice of slice). `src/browser/credits.css` and the other comments the task lists (`src/browser/headquarters.css`, `maps-screen.css`, `knowledge-screen.css`) did not name my four sections, so I made no search finding there.
- No repeat of code was taken over (no code changed).

## Reach beyond the dispatch

- I read the whole frozen task `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md` (the handoff named only lines 28-33, 54, 60-61, 100-106, 120-125). A mistake of mine in reading, not a gap in the selection; no passage outside those ranges decided anything.
- I read `guidelines/styleguide-browser-view.md` outside the ranges named (the whole file from 1 to the list of accounts), since the ranges named in *Read* (line numbers of the old file) no longer stood; the headings located the sections. I did not read `guidelines/testing.md` or `guidelines/coding.md`: the slice changes no product code and no test (only measured their size).
- Decisions D-271, D-315, D-316, D-317, D-319, D-322, D-349, D-364 to D-367, D-372, D-373, D-343, D-344, D-368, D-370, D-125, D-407, D-387, D-450 — binding sentences only; D-509, D-512 whole; to judge which rules decisions state, since the plan names only D-320 and D-337.
- The first lines of `src/browser/view/run-screen.tsx`, `run-entry.ts`, `run-header.tsx`, `header-rows.tsx`, `end-question.tsx`, `tabs-area.tsx`, `world-area.tsx`, `tile-table.tsx`, `run-screen-reading.ts`, `run-screen-state.ts`: to name the screen's files in the files paragraph (not read for behaviour).
- `.the-way/task-cycle/change/slice.md` — named by the method.

## Unread material

- `guidelines/testing.md` and `guidelines/coding.md` (named in *Read*): not read; the slice changes no code or test, only counts their size. 
- `.the-way/product-guidelines/styleguide/template.md:151-177` (named in *Read*): not read; the rule "Sections of screens" of the guide itself, which states the short form, was read instead, together with the sections "The screen Siedziba", "Postać", "Mapy", "Programy" and "Wiedza" as examples.
- `foundations/decisions.md` D-320 and D-337: read the binding sentences and first part of D-337 (about 66 lines); the rest of D-337 (*Verification* tail, *Rationale*) read in part; D-320 whole.
- The decisions named in the *Decision* list and not mentioned above (for example D-148, D-132, D-133, D-135, D-185, D-188, D-216, D-455, D-467, D-471, D-173, D-122, D-124, D-130, D-338): not read.
- The frozen task: read whole (see reach).

## Searches not found or unclear

- The *Read* ranges of the handoff (line numbers of the old styleguide, such as `2183-2609`, `2890-3037`, and of `foundations/decisions.md`, such as `13613-13659`) did not match the current files; I found the sections and decisions by heading, as the orchestrator's note said.
- `.runs/executor-11/` (directory for working copies): not needed, no working copy made.
- The base's `foundation_check.py` result: not looked for (I did not run it on the base); see the checks above.

## Choices (with the way rejected and its cost if wrong)

- Not shortening the other screens' rules after the arithmetic showed the limit unreachable. Rejected: stripping rules from "Program editor", "The window of a rule…", "Hints", "Programy" and "Wiedza" for no gain. Cost if wrong: a later retry has to do the shortening anyway; nothing is lost, since the git history keeps the text.
- Keeping 30 rules in the list, rather than a shorter list, to avoid loss of rules that no decision states; this section is 19 068 characters (about 7 600 tokens), larger than the sections of finished screens; the retry can cut its wording without a loss of rules if the limit is raised or the other material is cut.
- Not moving the explanation paragraph to a general rule (see above).

## Problems observed

- The sum of the five files stays 26 012 tokens above the limit after the merge; shown above with measured numbers.
- `foundation_check.py`: 70 errors about `decision:` quotations of tests; evidence in the output file I kept at `a scratch file outside the repository` (a scratch file, not in the repository).

## Working copies

None made; nothing to remove. The scratch files of the session (`newsection.md`, `dec.txt`, `d320.txt`, `d337.txt`, `sizes.txt`, `refs.txt`, `fc.txt`) stand in the session scratch directory outside the repository and are not part of the change.
