**Status:** done with concerns

# Slice 27 — report of the executor

Base: `2dd2ecb2b605dee71b08e481ddb00471a34cd9f5` (`git rev-parse HEAD` at the start). `.the-way` at `389d57f135b5a412c9eb4088675ea51271316711`.

## Files changed and commits

- `guidelines/styleguide-browser-view.md` — 38 added, 4 removed (`git diff --numstat`).
- Commit `bf05f488` — docs: :memo: the styleguide of the browser view gives the section of the screen of a map run its decisions, the files of its new parts and its returned rules in short wording, and moves the thicknesses of the bars of the game, a rule the screen Postać shares, to the general rule Bars of the game.

What the commit does:

- Section „The screen of a map run”: *Decision* gains D-515, D-334, D-335, D-336, D-308, D-62, D-64, D-186, D-339, D-383, D-513, D-501 (from *Decisions in play* and the decisions the screen makes true). The line of files names `run-header.tsx` (with `controls/react-more-menu.tsx`), `now-rows.tsx`, `world-area.tsx` (with `controls/react-item-badge.tsx`), `controls/react-tab-bar.tsx`, `tabs-area.tsx`, `end-window.tsx`. The list of rules grows from 1 to 27 items, each with a short reason.
- New general rule `### Bars of the game` (after „A line at a text takes the colour of that text”): every bar of the game as `calc(var(--bar-width) * n)` — 1.5 the header requirement bar and the streak bar of the end window in the same class (row 15), 2 the bar „Teraz” (To do 4), 3 the bar over the mage's head (row 15), the cards of the body row (row 14) and the practice bar of a tree on Postać, 4 the bar „Na co poszedł czas” (row 5, To do 20); round ends at half the thickness except the time bar. The rule „Pasek wprawy ma 6 px …” of the section „The screen Postać” moved into it (a rule a second screen takes, as „Sections of screens” gives).
- Rule „Every background with its text”, line 97: „nazwa i liczby wymagania stoją obok paska” → „nad paskiem” (the words of the requirement stand over its bar since b774d85e/ef2c69cd; D-133 says nothing of the place).

## Size (the hard point)

Characters ÷ 2.5, the method of `.the-way/task-cycle/slice_size.py`, over the five files `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-browser-api-client.md`:

- before (base): 305 488 characters = 122 195.2 tokens;
- after: 312 838 characters = **125 135.2 tokens** (styleguide 157 436 characters);
- net added by this slice: 7 350 characters = **2 940 tokens** (limit given: about 3 500 / 8 800 characters);
- left under the limit 127 000: **1 864.8 tokens**, so the next slice's ~1 000 fits.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`) | 0 | `0 errors` |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | `0 error, 0 warn, 126 info` |
| `git ls-files -z -- ':!.the-way' \| xargs -0 rg -U 'Otwarte\s+dla\s+człowieka'` | 123 | no line printed (no file holds the phrase) |

The full gate (`npm test`) was not run, as the handoff gives (WAY-160). No test was written: the slice changes prose for people (WAY: "prose for people gets no test").

## Own-work check (WAY-164)

- Requirement most likely not met: „each rule with a short reason and nothing a decision or a general rule says” (To do 17, 24).
- Check: for each distinctive term of the new rules (`svh`, „Nic tu jeszcze”, `aria-modal`, `role="dialog"`, Geist Mono, `data-moment-playing`, `SCENE_FIGHT`, `mix-blend-mode`, `holds-marker`, `frame-warming`, `bodyExplanation`, shadow, the blow marker) I counted hits in `foundations/decisions.md` and in the rest of the styleguide, and read the decision passages hit (D-343, D-450, D-185, D-216, D-368, D-46).
- What it showed: three repeats, which I cut before the commit — the words „Nic tu jeszcze nie ma.” (D-343 says them), the scrolling of the end window inside itself (D-368), the roles of the line of what the end gave or cost (D-185, D-216). The rest hit nothing in a decision; the look of „Koniec przejścia”, of the section names and of the „✕” of the end window stay out, since „Section headings, group headings and cards” and „Main button, secondary action and tab” say them.

## The walk

This slice changes no behaviour a user sees in the running product: it changes one guidelines file, and the plan's *Goal* says „No change a player sees: no walk”. **Mismatch:** the handoff's paragraph „The walk” says this slice's Goal names a walk; the plan's Goal says the opposite. I followed the plan and made no walk; `walkthrough.md` and `ui_check.md` were not read for that reason.

## How To Do 24 was sorted (rule numbers of `przewodnik-usuniete-reguly.md`)

- Back in new wording: 36 (head bar, now in Bars of the game), 46 thickness (Bars of the game), 53 look (none — the general rules of Slice 26 hold it), 59 height (Bars of the game), 64 (gone; the „Otwarte dla człowieka” check is clean).
- Counted anew: 37 (scene: the place of the scene takes the card's side padding, threshold from page padding, the area's frame and the widest classic scrollbar, no number written), 63 (phone measurement of the cards of the body row with open explanation and blow, and of the badges).
- Returned shortened: 38, 39, 40, 41, 42, 43, 45 (see concern 1), 46 scale, 47, 48, 49, 50, 51, 53 (font, list, empty), 54 (only the shadow and its reason — panel, `accent` frame are D-40), 55, 57, 58, 59 pieces and legend, 60, 61, 62.
- Not returned, because a decision or a general rule now says them: 44 (roles of name and number of a cell: „States of shared controls”, the button of a cell, already says `text-label` and `text-strong`), 52 (badges of backpack and gear: D-311, D-467, D-455), 56 (the window waiting for the effect and closing at the question: D-311, D-368, D-173).

## Concerns

1. **Rule 45 against To do 8.** To do 24 lists 45 among the rules that return as they were — „komórki w dwóch parach, bez progu szerokości” — but To do 8 sets the body row „na telefonie w dwóch rzędach po dwie”, and commit 45820993 made the layout decide it (`@media (width < 1280px)` in `src/browser/run-screen.css`, `.body-cells`); the part „komórka nie węższa niż jej części w jednej linii” no longer holds either (`.body-cell-pair > * { min-width: 0 }`). I wrote 45 as the code and To do 8 stand: „w komputerze w jednej linii po równo, w telefonie dwie linie po dwie. Powód: tak rysuje makieta.” Way rejected: the old wording „bez progu szerokości”, which would contradict the code and To do 8. Cost if wrong: one line to reword.
2. **A rule of To do 3 not on the list.** To do 3 gives the phone header a gap of `--space-xs` instead of the mockup's 8 px, so that „Pauza”, the pace and „⋯” fit one row at 360 px — a „not X but Y” rule that no decision says. Neither my section of the plan nor To do 17 names it, and the size is tight (about 200 characters), so I left it out. The orchestrator decides whether it belongs on the list.
3. **The reason of row 10.** The task gives row 10 without its reason (Q6 is not in my passages); I wrote „Powód: treść zakładki dostaje wysokość okna.” — my wording, not a quoted reason.
4. **Decisions added to *Decision*.** Besides the five To do 17 names and D-515, I added D-62, D-64, D-186, D-336, D-339, D-383 from *Decisions in play* (lines 310–417 of the frozen task), which the screen makes true; I left out D-21, D-456 and D-508. Cost if wrong: a reference to strike.

## Other places that state what changed

- Searched (Git Bash, `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U`): `wymagania\s+stoją\s+obok`, `podwojon\w*\s+` + backticked `--bar-width`, `Pasek\s+wprawy\s+ma\s+6`, `space-s` + `nie --bar-width`, `grubość\s+podwojon` — no match (xargs exit 123, nothing printed); outside `src` and `tests`, `bar-width\)\s*\*\s*2|grubo\w*\s+pask` (case-insensitive) — only the new rule, `guidelines/styleguide-browser-view.md:1271`.
- Changed in my *Change*: `guidelines/styleguide-browser-view.md:97` („obok paska” → „nad paskiem”); the rule „Pasek wprawy ma 6 px …” of „The screen Postać” moved to „Bars of the game”.
- Named only, outside my *Change*: none found.
- No code was taken over; no repeat.

## Reaches beyond the dispatch

- `.runs/project-refinement/przewodnik-usuniete-reguly.md`, lines 205–354 — the numbered text of rules 36–64, to map the numbers To do 24 uses to the old rules; To do 24 names this file, my *Read* does not.
- `.runs/task-cycles/ekran-wyprawy/frozen-task.md`, lines 31–48 (To do 1–4: bar thicknesses, the header, the phone header gap), 62–66 (To do 8, 9: the body row and the badges), 76 (To do 11), 102 (To do 18), 310–417 (*Decisions in play*) — To do 17 names „grubości pasków (punkty 1, 4 i 8)” and „decyzje z *Decisions in play*”, whose text my passages did not carry.
- `foundations/decisions.md`: the opening of D-133 (6162), D-343 (13215–13236), D-450 (12850–12866), D-216 (6791–6800), the head of D-185 — to check that a returned rule repeats no decision.
- Code, read in parts to check the rules against what stands: `src/browser/view/run-screen.tsx:1-60`; `src/browser/run-screen.css` (bars, `.end-window`, `.now-frame`, `.scene-place`, the 707 px block and its comment, the body cells, the chronicle); `src/browser/styles.css:740-775`; `src/browser/tokens.css` (`--radius-end-window`, `--radius-tree-bar`); `src/browser/character-screen.css` (grep); `src/browser/view/tabs-area.tsx:79`; the list of `src/browser/view/` and `controls/`.

## Working copies

- `.runs/slice-27/` held `old-styleguide.md` (`git show 8a38c9fc:guidelines/styleguide-browser-view.md`), extracts of the frozen task (`pary.txt`, `points.txt`, `dip.txt`) and the outputs of the two checks (`fc.txt`, `ci.txt`). Removed, by its full path, before returning.

## Unread material

- `git show 8a38c9fc:guidelines/styleguide-browser-view.md` lines 1653–2227: read whole.
- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md`: not read — the slice alters nothing a user sees (see The walk).
- Everything else the handoff names was read whole: the two method files, the four styleguide files of *Read*, the three passages of the task and the six rows, D-308, D-311, D-334, D-335, D-368, D-501, D-513, D-515, and `guidelines/styleguide-browser-view.md`.

## Searches not found or unclear

- The handoff's paragraph „The walk” says this slice's Goal names a walk; the plan's *Goal* of Slice 27 says „No change a player sees: no walk”.
- To do 24 sorts rule 45 („komórki w dwóch parach, bez progu szerokości”) among the rules of a thing the rebuild does not change, while To do 8 changes it („na telefonie w dwóch rzędach po dwie”).
- The reason of row 10 of *Settlements to record* (Q6) is not in the passages the handoff gives.
