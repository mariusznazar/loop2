done with concerns

# Executor 2 report — slice 2, task `siedziba-i-postac`

## Files and commits

- `guidelines/styleguide-browser-view.md`: 127 added, 58 removed lines. One commit: `15b9bccb` (on base `4d2ee555`). Nothing under `.runs/` committed; tree clean.

## What I changed (rules outside the four Slice 1 rewrote)

- Roles: `panel` (new blocks over the screen named), `highlight` (standing background of a thing set apart on its card, with the control-on-it rule), `positive` (frame of the card, dot before the line of what the character does, also in the header card, `text-secondary` dot at the camp).
- No value in place of a design token: list and paragraph name the picture of a character (`character-portrait.tsx`, field and part of the frame in TypeScript, idle-sheet file and 64 px frame read from `scene.ts`); Decision field gets D-445 · D-446 · D-272.
- Contrast of every pair: the green frame of the card (touches `panel` of the tab's card and `highlight`); the frame of blocks over the screen names the item details, the plaque explanation and the window „Autorzy grafiki”, and the new sentence says they cast no shadow, no dimming under the sheet, the amber frame separates them, a conscious exception (Settlements row 2).
- States of shared controls: Default and Hover of the standing `highlight` kinds; dashed „+ nowa postać” after the cards of the tab „Drużyna”; tile of a slot (standing `highlight`, no change under the pointer); two new bullets for `item-tile` („kafel przedmiotu”, D-503) and `explain` („przycisk objaśnienia”, D-217, with the „ⓘ” aside, Settlements rows 5, 6, 10).
- Main button, secondary action and tab: „Wybierz mapę →” in the header card and on the card at the camp; „Podejrzyj wyprawę” a plain button (Good/Bad); „+ nowa postać” and its „Anuluj”; tabs of Siedziba and Postać in the list of the game's tabs; the sentence „póki tej karty nie ma” removed; „na kaflu postaci” became „na karcie postaci”.
- A stylesheet of its own: the credits rules named as in the folded section on the login card and in the window on Siedziba, staying in `credits.css`.
- A name typed by the player; Focus does not fall to the page (Good examples, incl. the focus after „Zatrzymaj” in the header card).
- Menu bar, menu „Konto”: the sentence that no button leads from a character on Siedziba to Mapy is replaced by D-330.
- Two layouts: the tab „Wyposażenie” in the phone layout, figure and tiles first (D-282).
- The screen Wiedza and The body row: comparisons with the Postać tree row said in their own words, look unchanged.
- The bar of the practice of a tree, 6 px: already stands in the rule „The screen Postać” (Slice 1, `calc(var(--bar-width) * 3)`, twice the bar of the header, like the bar over the mage's head); I found no other sentence of the file stating the old 4 px, so nothing more to change for row 13.
- Sentences that stay (untouched): „jak „Siedziba” na swoim ekranie”, the sentence of „The screen Mapy” on „Kto idzie”.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 84 errors, none of them about a file of `guidelines/`; the same 84 errors (sorted output identical) on the slice's base — they are the quotations in tests (slices 3-6) and the `loop2-container-sprites` note. Not this slice's.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0 (0 error, 16 warn, 141 info).
- `git ls-files -z -- guidelines | xargs -0 rg -U -n 'jak\s+„rozwiązana”\s+na\s+liście'`: no match (rg 1, xargs 123).
- `git ls-files -z -- guidelines | xargs -0 rg -U -n 'odnośnika\s+nie\s+ma\.'`: no match (same exits).
- Failing test written first: none; prose for people gets no test (`make-change` section 2).

## Own-work check (WAY-164)

- Requirement most likely unmet: no sentence outside the four rules still states the old Siedziba or Postać. Check: searched the file for `+ postać`, `kafelk`/`kafl` with `postaci`, `póki tej karty`, `Siedzib`, `ekranie Postać` and read each hit outside the four rules. Showed: the four places the foundation step named are gone; remaining hits are about the map tile (line 2461, D-316), about other screens, or are correct. Two rules outside my *Read* ranges still stated the old shape and I changed them (see Reach).

## Reach beyond the handoff

- „Section headings, group headings and cards” (`guidelines/styleguide-browser-view.md`, now lines ~1290-1340): it still listed „Wyposażenie”/„Umiejętności” of Postać and „Drużyna”/„Skrzynka” of Siedziba as headings of sections, „Autorzy grafiki” as a caption of a collapser row (on Siedziba), and „kartami są same sekcje” on Siedziba and the left area of Postać. All false after the change; changed (the name of the tab is the heading of the section in a tab, D-287; the link on Siedziba; the cards of Siedziba and Postać), Decision field gets D-276 · D-287. Why: it states the old shape and is in my *Change* file.
- „The kitchen-sink page”: its list of shown controls now names the item tile and the explanation button (D-44, D-503, D-217), Decision field extended. Why: task To do 12 says the page shows them, and the rule enumerates the kinds.
- Read of decisions D-499 (whole entry head, lines 5653-5659), D-27 (to its rationale) and `plan.md` section *Choices* and the task lines 44-56 and 138-142 (the names of the kinds and the states of the item tile). Why: the Postać/Skrzynka rule wording to be consistent, and the choice „picture of a character” lives in the plan's *Choices*, which the Goal cites.

## Choices

- `highlight` row names the six things of the task's point 81 and then „a także innych rzeczy tego rodzaju, które nazywa D-40”, not the five extra things of Settlements row 1 (tile of a character in „Wyślij na wyprawę”, badge of an item, clock): other tasks build them and their rules are not yet written; D-40 already names them. Rejected: listing all eleven in the table. Cost if wrong: one clause to add.
- States of the two new kinds: Disabled written „jak u każdego wyłączonego przycisku” for both (the task and D-44/D-217 do not say), error/empty/loading marked not applying with reasons; the item tile's open state is the `accent` frame only (no attribute named, the task names none); the explain button's open state is `aria-expanded` (Slice 1 text). Cost if wrong: one bullet each.
- Secondary action: see Concerns 1.

## Concerns for the orchestrator

1. **D-275 does not give the link „Autorzy grafiki” as a secondary action.** The handoff note asks to read D-275 whole and make the rule say what it gives so that the link fits. D-275 (`foundations/decisions.md:5535-5566`, unchanged by the foundation step) says: an action that opens or leaves a state of a form and stands under that form is a secondary action; „Every other action of the browser view keeps the button D-44 gives it.” The link opens a window and stands under a tab, not a form. The task (To do 6) and Slice 1's rule „The section „Skrzynka” of Siedziba” call it a secondary action „(D-275)”. I made the rule „Main button, secondary action and tab” say: the actions of the login card and „Anuluj” of the tile, *and likewise* the link, citing D-275 and D-27 — which says more than D-275's sentence. Either D-275 is widened by an entry (foundation step) or the link takes another look; the guideline and the decision now differ. I did not change the foundation.
2. `accent` row of Roles (D-499): „poza tymi użyciami nie stoi nigdzie” — the list does not name the fill of the bar of the chest (D-499 gives it). Not my row; left.
3. Height of the tabs of Siedziba: the list „zakładki mają 52 px na ekranach Mapy, Postać i Wiedza” does not name Siedziba, and neither the task passages I read nor D-276 give a height. Left.
4. „Section headings, group headings and cards”, *Bad*: „belka w `accent` przy … „Autorzy grafiki”” stays; the window's own heading „Autorzy grafiki” (Slice 1) is not styled by any rule I read — left as is.
5. Slice 1's three readings (header card on `panel` with `divider` frame; the link outside the card; the card's padding as the card of a section) were not changed. My sentences depending on them: the Contrast bullet says `panel` of the tab's card; the cards sentence in „Section headings…” says the header card of Postać is a card.

## Unread material

- `.the-way/product-guidelines/styleguide/SKILL.md` read whole; `orchestrated_mode.md` whole. Task passages 77-96 and 380-400 read whole. Foundation entries D-39, D-40, D-42, D-44, D-274, D-276, D-330, D-217, D-272 read whole; D-27 read to the end of its rationale's first paragraph. Rules read as the handoff gave (some of *Read* ranges 1-269, 270-606, 734-808, 922-1126, 1139-1221, 1469-1549, 2364-2440 read whole); the four Slice 1 rules read whole to align wording. `guidelines/styleguide-browser-view.md:1127-1138` and the rules between the ranges not read except where greps led.

## Searches not found or unclear

- Where the styleguide states a height of the tabs of Siedziba: not found (Concern 3).
- Where D-275 gives the link „Autorzy grafiki”: not found (Concern 1).

## Other places that state what changed

Searched: `+ postać`, `póki tej karty`, `kafel* postaci`, the credits phrase. Outside my *Change* (named only):
- `guidelines/coding-browser-module.md:345` — „przerywany przycisk „+ postać” na Siedzibie” (Slice 16).
- `.claude/skills/loop2-play/SKILL.md:93` and `.agents/skills/loop2-play/SKILL.md:93` — „„+ postać”” (the skill's copies).
- Code and tests with „+ postać”: `src/browser/styles.css:819`, `src/browser/headquarters.css:3,292`, `src/browser/view/team-cards.tsx`, `src/browser/view/headquarters.tsx:8`, `src/browser/view/controls/react-button.tsx:17`, `src/browser/kitchen-sink/control-samples.tsx:564`, `tests/view/shared-controls.test.mjs`, `tests/view/headquarters-screen.test.mjs`, `tests/view/account-screen.test.mjs` (later slices).
Inside my *Change*: changed as listed above.

## Walk

None; no screen changes.

## Working copies

One, `.runs/executor-2/` (a copy of the new file and the base's foundation-check output, to compare 84 errors on the base); removed by its full path, `.runs\executor-2`. I also removed two scratch output files directly under `.runs/`.

## Changed after the return to the agent

Commit: see the log line below (`docs: :memo: say in the styleguide that the content of a tab of Postać stands under the bar of tabs ...`), only `guidelines/styleguide-browser-view.md`, 16 added and 11 removed lines.

Sentences (before -> after, Polish as in the file):
- Rule „The screen Postać”, opening paragraph: „… i treść wybranej zakładki w karcie sekcji (reguła Section headings, group headings and cards).” -> „… i treść wybranej zakładki, która stoi wprost pod paskiem zakładek, na tle strony, bez karty wokół siebie, w odstępie, jaki dzieli karty (reguła Section headings, group headings and cards; na Siedzibie treść zakładki stoi w karcie sekcji).”
- Rule „Section headings, group headings and cards”: „Na Siedzibie kartą jest treść wybranej zakładki, a na ekranie Postać karta nagłówka postaci i treść wybranej zakładki; żaden blok nie obejmuje ich razem z paskiem zakładek.” -> „Na Siedzibie kartą jest treść wybranej zakładki; na ekranie Postać kartą jest tylko karta nagłówka postaci, a treść wybranej zakładki stoi wprost pod paskiem zakładek, na tle strony, bez karty; żaden blok nie obejmuje jej razem z paskiem zakładek.” (Siedziba stays in a card.)
- Rule „The screen Postać”, the bar of the practice: „… bo tor w `highlight` ledwo widać na `panel` karty — z co najmniej 2:1 wobec `panel`, które pilnuje test kontrastu (D-42) — a wypełnienie w `text`” -> „… bo tor w `highlight` ledwo widać na tle strony, na którym drzewo stoi, bez karty — z co najmniej 2:1 wobec `panel`, które pilnuje test kontrastu (D-42), a wobec `page`, na którym tor stoi, ma więcej, bo `page` jest ciemniejsze od `panel` — a wypełnienie w `text`”.
- „Contrast of every pair”: „… żeby tor nie zlał się z tłem bloku;” -> „… żeby tor nie zlał się z tłem, na którym stoi; tor stoi na `page`, ciemniejszym od `panel`, więc ma tam więcej niż ten próg, a test pilnuje pary z `panel`, ostrzejszej;”.
- Depending sentences: Roles row `text-disabled` „z progiem 2:1 wobec `panel` (D-42)” -> „z progiem 2:1 wobec `panel`, który na `page`, gdzie tor stoi, trzyma z zapasem (D-42)”; *Bad* of „The screen Postać” „którego na `panel` prawie nie widać” -> „którego na tle strony prawie nie widać”, plus „karta wokół treści zakładki ekranu Postać” added to the same *Bad*; *Good*: „bez nagłówka sekcji w zakładce” -> „bez nagłówka sekcji w zakładce i bez karty wokół jej treści”.

The pair holds. Values from `src/browser/tokens.css`: `--text-disabled` #5e5348, `--page` #12100e, `--panel` #1c1814, `--highlight` #29221c; by the WCAG formula `text-disabled` is 2.537:1 on `page`, 2.358:1 on `panel`, 2.095:1 on `highlight`. The styleguide states no number, only that `page` gives more than `panel`, which the test checks. The invariant's text and D-42/D-40 still say „against `panel`, the background of the area it stands in”; that wording is now not exactly true (the track stands on `page`) — not changed, foundation, for the orchestrator.

Checks (no full gate):
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 20 errors, none about a file of `guidelines/`; all in `tests/` (e.g. `tests/view/character-parts.test.mjs`, `decision:` lines), not this return's.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0.
- `npm test -- tests/invariants/test_design_token_contrast.py`: exit 0, 3 tests OK.

Working copy: I wrote one edit script one level too high (`the main checkout's .runs\executor-2-edit.py`, not in my directory); removed after the run; two scratch outputs under the worktree's `.runs/` removed.
