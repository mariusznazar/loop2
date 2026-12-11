Status: done with concerns

# Correction 1: the human's remarks

Base `a25a672d04e6e0002fc660f0b896fc52536ea2b4`, commit `b9bc2d964eba5f7581e54edffaacaa31e1a83e36` on `task/specjalizacja-w-drzewach`. The task's branch is not pushed; only the two screenshots went to their repository.

The concern: „Długi krok”'s third rank was dead only on the maps with a step of 5 minutes. On the maps with a step of 8 minutes (Zbocze, its rungs, Zbocze — grań and its rungs) it took a step from 4 to 2 minutes, and that is now gone.

## Files changed (added / removed)

| File | + | − |
|---|---|---|
| `foundations/decisions.md` | 27 | 24 |
| `guidelines/styleguide-browser-view.md` | 1 | 1 |
| `src/browser/sim/combat.ts` | 3 | 3 |
| `src/browser/sim/data/skills.ts` | 2 | 1 |
| `src/browser/sim/worn.ts` | 3 | 3 |
| `src/browser/view/character-entry.ts` | 2 | 2 |
| `src/browser/view/combat-line.ts` | 7 | 4 |
| `tests/sim/cheaper-spells.test.mjs` | 31 | 0 |
| `tests/sim/deeper-branches.test.mjs` | 1 | 1 |
| `tests/sim/eating-time.test.mjs` | 2 | 2 |
| `tests/sim/shield.test.mjs` | 28 | 8 |
| `tests/sim/skills.test.mjs` | 4 | 3 |
| `tests/view/character-skills.test.mjs` | 33 | 17 |
| `tests/view/combat-line.test.mjs` | 31 | 0 |
| `tests/view/knowledge-lines.test.mjs` | 5 | 6 |
| `tests/view/knowledge-screen.test.mjs` | 3 | 8 |
| `tests/view/spell-trees.test.mjs` | 3 | 3 |

## Each remark and how it was met

1. New effects seen only in tests: asks for nothing; nothing done.
2. Clashes found by the reading, all five fixed:
   - M1: D-440 *Rationale*, among what is accepted, says a purchase of „Parowanie” or „Podcięcie” can make the character do worse than the judging that stays says. No binding sentence changed.
   - M2: D-441 *Rationale*, among what is accepted, says a raise of the stored form's version leaves the former values in the storage, unread; the sentence on the storage not growing now speaks of the same version. D-206 *Verification* says the judgings gone at the new game are those under the current version of the stored form. No binding sentence changed.
   - M3: D-438 *Rationale*: "buys almost everything its reference program needs".
   - M4: D-481 *Verification* and the comments in `combat.ts` and `worn.ts` say "after any waiting reduction".
   - M5: D-287 *Rationale*: "takes the change as any purchase or take-back gives it".
3. Both faults:
   - „Długi krok”: costs `[1, 1, 2]` became `[1, 2]`. The tree of „Eksploracja” costs 10 points against 7 from its levels (70.0 %). Thresholds, tiers and the other branches stand. D-379 (sentence, *Verification*, *Rationale*, *Rejected*), D-374 *Rationale* (it stood on three ranks), the styleguide's Wiedza example and the tests follow. No new saved-game version: version 22 is not deployed, and a save holding a third rank is refused by the rule on ranks above the prices.
   - The bite: `combat-line.ts` writes „{Stworzenie} gryzie: cios zablokowany” for every strike of 0 damage. D-147 has a new paragraph that says it, held by a test in `combat-line.test.mjs`.
4. The four findings:
   - D-144's shield sentence says "taken after any waiting reduction"; its *Rationale* and *Verification* follow, the tests' quotations too, and a new case in `shield.test.mjs` holds a weakening of „Podcięcie” with a shield (7, 2 and 2 leave 3).
   - `deeper-branches.test.mjs`: the D-59 line quotes the whole sentence, satiety cap included.
   - `character-entry.ts`: both comments cite D-409.
   - „Naprawa” is listed in D-199 and D-416, with a case in `character-skills.test.mjs` and a row in `knowledge-lines.test.mjs`.
5. `cheaper-spells.test.mjs` buys „Tańsza zawierucha” without „Zawierucha” (price stays 30), then buys „Zawierucha” (25). D-494 *Verification* names it and its pair of examples is gone.

### Every way a bite comes to 0, and what it reads

The damage is the creature's strike minus the waiting reduction, minus the shield, floored at 0.

| Way | With today's data | Reads |
|---|---|---|
| Shield alone takes the whole strike | a shield piece whose reduction reaches the strike | cios zablokowany |
| Dodge of „Odskocz” and shield together | yes, e.g. 6 and 2 against the wolf's 7 | cios zablokowany |
| Weakening of „Parowanie” or „Podcięcie” and shield together | yes, e.g. 4 and 3 | cios zablokowany |
| A dodge or a weakening alone | no: at most 6 and 4 against a smallest strike of 7 | cios zablokowany |
| Turn lost to „Zawierucha”, creature's dodge | no bite at all | unchanged |

One phrase for all, since the record of a turn holds no cause of a blow of 0. The health cell's blow marker shows only sums of 2 or more (D-450), so a blocked bite marks nothing there, as before.

### „Długi krok”: ways rejected and their cost

| Way | Cost |
|---|---|
| Keep three ranks | a rank for 2 points that gives nothing on a 5-minute map |
| Two ranks at 2 and 2 | tree stays at 11 points (63.6 %), but the first rank doubles in price |
| Two ranks at 1 and 1 | tree at 9 points, 77.8 %, outside 63 to 71 % |
| Two ranks of −3 minutes at 1 and 2 | keeps 8 → 2 on the 8-minute maps; changes the step too, so a larger change. This is the way to take if the human wants those maps kept as they are |
| Bigger step alone, three ranks | the third still gives nothing on a 5-minute map (5 → 2 → 1 → 1) |
| Drop a threshold | changes D-495, and „Czujny krok” stands at level 7, the last one |

No player description in `balance/players/` and no reference program buys the branch.

## Other choices

- D-374 *Rationale* now gives „Szybki posiłek” on a mushroom as the case that needs the floor. Rejected: leaving "three ranks take six from a step of five", which no longer holds. Cost if wrong: wording.
- The invariant test of `action-duration-minimum` (`skills.test.mjs`) changed, because two ranks take a 5-minute step to exactly 1 and no longer reach the floor: its tiles now take 3 minutes (3 − 4 is held at 1). Rejected: ranks written above the data. Cost if wrong: a test only.
- The floor in the branch's preview is no longer reached by any data; `character-skills.test.mjs` holds it with a made-up preview, as it did, and the comment in `knowledge-lines.test.mjs` no longer claims it.
- No pair of examples was added to any entry.

## Foundation entries (all the cycle's, from the remarks and the reading)

| Entry | Meaning | Po polsku |
|---|---|---|
| D-144 | A shield takes its number after any waiting reduction. | Tarcza odejmuje swoją liczbę po każdym czekającym osłabieniu. |
| D-147 | A creature's blow that takes no health reads as a blocked blow, with no number. | Cios stworzenia, który nie zabiera zdrowia, czyta się jako zablokowany, bez liczby. |
| D-199 | „Naprawa” is among the branches with no number on Postać. | „Naprawa” jest wśród gałęzi bez liczby na ekranie Postać. |
| D-206 | The judgings gone at a new game are those of the current stored form. | Przy nowej grze znikają oceny w bieżącej postaci zapisu. |
| D-287 | Another character takes a purchase or a take-back as ever. | Inna postać bierze kupno i cofnięcie jak zwykle. |
| D-374 | Why the one-minute floor is needed. | Dlaczego potrzebny jest próg jednej minuty. |
| D-379 | „Długi krok” has two ranks, at 1 and 2 points. | „Długi krok” ma dwa stopnie, za 1 i 2 punkty. |
| D-416 | „Naprawa” is among the branches with no number on Wiedza. | „Naprawa” jest wśród gałęzi bez liczby na ekranie Wiedza. |
| D-438 | Many maps buy almost everything a reference program needs. | Praktyka wielu map kupuje prawie wszystko, czego trzeba programowi wzorcowemu. |
| D-440 | A purchase may leave a judging too optimistic; accepted. | Po kupnie ocena może być zbyt optymistyczna; to przyjęte. |
| D-441 | Values of a former stored form stay in the storage; accepted. | Wartości starej postaci zapisu zostają w przeglądarce; to przyjęte. |
| D-481 | A blow that any waiting reduction brought to 0 wears no shield. | Cios sprowadzony do 0 przez osłabienie nie zużywa tarczy. |
| D-494 | A test now holds the purchase of „Tańsza zawierucha” without „Zawierucha”. | Zakup „Tańszej zawieruchy” bez „Zawieruchy” trzyma test. |

## Checks

| Command | Result |
|---|---|
| `npm run build` | passed (run before each test run below) |
| `node --test` of the 9 changed test files, tests written and code unchanged | exit 1, 97 pass, 7 fail: the new bite case and six view cases of „Długi krok”, each on the old words or data |
| the same 9 files after the code | exit 0, 104 pass |
| `node --test --test-name-pattern "both ranks of Długi krok" tests/sim/skills.test.mjs`, floor removed for the run | exit 1, actual −1, expected 1 |
| the same, floor restored (`git checkout src/browser/sim/skills.ts`) | exit 0, 1 pass |
| `node --test` of 89 test files: those changed, those that read the branches, the combat line, the combat or these screens, the chronicle and end window ones | exit 0, 1932 pass, 0 fail |
| `node --test tests/view/knowledge-screen.test.mjs` after its reformat | exit 0, 10 pass |
| `npx prettier --check` on the changed code and tests | first run: warning on `knowledge-screen.test.mjs`; after `--write`, all pass |
| `npm test -- tests/quality/test_quality_invariants.py` | first run exit 1, 1 of 8 failed, with the file above unformatted (I did not read the failure's message); second run exit 0, 8 pass |
| `python -B .the-way/elements/common/foundation_check.py` | first run after the entries exit 1, 4 quotation errors in tests; after the quotations, exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| `npm run --silent balance -- progression --out …/correction-1-progression.md` | exit 0, 01:18:03 to 01:25:35 (about 7.5 min, 19 threads) |

Measurement (`reports/correction-1-progression.md`): all 29 maps `Can be solved` yes, all 28 with an opener `Harder than the opener` yes, „Every rule of the best program usable by the character built for its map: 29 maps checked, none failed.”

Not run: the product's gate (`npm test`), held back by the handoff; StrykerJS (the reviewer's).

## Own-work check

Requirement most likely unmet: "no rank may be bought for nothing", beyond „Długi krok”. Check: for each branch that shortens actions, its last rank against the base minutes of its actions in the data. Found: only the third rank of „Szybki posiłek” gives nothing on a mushroom (3 minutes), while it gives a minute on the 5-minute foods; D-199 words this with „do”. No other rank is dead.

## Seen in the running game

Local start from the built `dist/` (`node scripts/local-start.mjs`), Windows 11, Playwright CLI, `https://127.0.0.1:65082`, a made-up account, composed states (a shield of reduction 9, warm clothing, „Eksploracja” at level 4).

| Case | Verdict |
|---|---|
| Postać: „Długi krok” at 0, 1, 2 ranks | ○○, then ●○ with „teraz 3 min → po kupnie 1 min · cena 2”, then ●● with „teraz 1 min”, „Kup” off, „Cofnij” on |
| Wiedza | „2 stopnie · od poziomu 2”, „1 · 2 pkt”, steps 5, 3 and 1 min |
| Encounter on Las — wyręb with the shield | „Wilk gryzie: cios zablokowany” at each turn, then „Wilk odszedł.” |
| Phone width 360 px (no touch) | the paragraph wraps in its frame, no scroll to the side on the run screen or Postać |
| Side observation | console empty at the end; a default character with no rule froze before the first wolf on several maps, which is the cooldown and the cold of those maps, not this change |

The screenshots of this walk were looked at and are not shown. The request's two "after" pictures were retaken, in the next section.

## The request's "after" pictures, retaken

Taken at head `b9bc2d96` on the orchestrator's message, pushed to `mariusznazar/screenshots`, branch `loop2/specjalizacja-w-drzewach`, commit `272ecfa389b4fa7bfca91544ceeebe88bae4a8ab`, as new files; the earlier ones stay.

- Computer, 1280 px: `![after, computer](https://github.com/mariusznazar/screenshots/blob/272ecfa389b4fa7bfca91544ceeebe88bae4a8ab/loop2/specjalizacja-w-drzewach/trees-after-two-ranks-1280.png?raw=true)`
- Phone, 360 px with touch: `![after, phone](https://github.com/mariusznazar/screenshots/blob/272ecfa389b4fa7bfca91544ceeebe88bae4a8ab/loop2/specjalizacja-w-drzewach/trees-after-two-ranks-360.png?raw=true)`

State, built with the game's own functions: the made-up character „Agent”, the two trees known and open, nothing worn; „Eksploracja” 340 practice, „Wprawny krok” 3 of 3, „Długi krok” 1 of 2, „Zwiad” and „Czujny krok” not bought; „Zbieranie małych przedmiotów” 280 practice, „Wprawne oko” 1, „Pełna garść” 0, „Obchód” 1, „Zwinne palce” 0; every other skill 0.

The screen reads the same at both widths:

- „Eksploracja”: „poziom 6”, „340 / 540”, „1 pkt”. „Długi krok” ●○, „teraz 3 min → po kupnie 1 min”, „cena 2”, with „Kup” disabled: the one point left no longer pays the second rank (before this correction it did).
- „Zbieranie małych przedmiotów”: „poziom 5”, „280 / 450”, no point.

No scroll to the side and no e-mail address in either picture. The console at the phone width held one line, the 401 of the account request before sign-in, which `loop2-play` names as ordinary.

For the pictures' caption: „Długi krok” 1 of 2 (the request says 1 of 3). The "before" pictures keep the old screen with three ranks, which is what it showed.

## Working copies

- `.runs/correction-1/`, used again for the retake (the state script, browser scripts, the pictures and a clone of `mariusznazar/screenshots`), and the `.playwright-cli/` the browser tool made: removed after the push.
- `.runs/correction-1/` (edit scripts, test outputs, the walk's state script, a copy of the request's text): removed.
- `.playwright-cli/` in the worktree (walk scripts, state, screenshots, console log): removed.
- Left, made by the product's own tools: `.runs/local-start/`, `dist/`.
- The browser session `corr1` is closed and the local start stopped. The main checkout is clean.

## Reaches beyond the dispatch

- The request's description (`gh pr view 212`), for the text of the findings the remarks name by number.
- D-59, D-206, D-374, D-409, D-416, D-493, D-495: cited or changed by what I touched.
- `.claude/skills/loop2-balance/SKILL.md` and `.claude/skills/loop2-play/SKILL.md` (measurement and walk), `guidelines/styleguide-browser-view.md` (AGENTS.md names it for browser-view files), `src/browser/AGENTS.md`.
- `.the-way/elements/decisions/` (skill, its two reading files, template) and `.the-way/elements/common/way_of_working.md`, `rules.md`, for the foundation step.

## Other places that state what changed

Searched over the tracked files outside `.the-way`, `docs/` and `assets/`: „Długi krok”, "three ranks", "after the/a dodge", "reduction of a/the dodge", „po uniku”, „gryzie:”, "shield wears", "purchase … erases none", "grows old", "storage does not grow", "buys almost everything"; the foundation check found the quotations.

- Changed: `guidelines/styleguide-browser-view.md` (the Wiedza example), D-374, the quotations of D-379, D-199, D-416 and D-144 in the tests, the header comment of `shield.test.mjs`.
- Left as they are: hits that speak of a dodge as one case, which stays true (comments in `combat-spells.test.mjs`, `skills.test.mjs`, `weakening.test.mjs`, one phrase of D-144 *Verification*); D-147 *Rejected*, which quotes loop's „Wilk gryzie: −7”.
- Outside the repository's files: the description of request #212 (items 1 to 3 under "Fix or let through", findings outside the scope 1 to 6, minor finding 3, the pictures and their caption, the quoted pair of D-494).

## Defects left uncorrected

All stood in the request before and no remark asks for them:

- `foundations/decisions.md`, D-379 *Verification*: „Pożywny posiłek” has an example of a violation and none of compliance (minor finding 1).
- `foundations/decisions.md`, D-199 *Verification*: the example speaks of three tiles of a tier; no tier of the data holds more than two (minor finding 2).
- `guidelines/coding-browser-module.md`, "Ekran w Reactcie: Postać": `createCharacterScreen` is given without `onPutOn` and `onTakeOff` (finding 7 outside the scope).

## Unread material

- `guidelines/testing.md`: read except lines 166 to 234, rows of the trust-boundary table.
- `guidelines/styleguide-browser-view.md` (not named by the handoff): read lines 1 to 420, 1208 to 1360 and 2405 to 2544, and searched for the rest.
- The other files and entries the handoff names: read whole.

## Searches not found or unclear

none

## For the request's description (Polish)

> „Długi krok” ma teraz dwa stopnie zamiast trzech, za 1 i 2 punkty. Na mapach, gdzie krok trwa 5 minut, trzeci stopień nic nie dawał, bo dwa schodzą już do 1 minuty. Drugi stopień podrożał z 1 do 2 punktów, żeby punkty z poziomów „Eksploracji” nadal starczały na około dwie trzecie drzewa (7 z 10). Uwaga na koszt: na mapach, gdzie krok trwa 8 minut (Zbocze i Zbocze — grań z ich szczeblami), trzeci stopień skracał krok z 4 do 2 minut i tego już nie ma. Jeśli ma zostać, da się to zrobić dwoma stopniami po 3 minuty. Pełny pomiar przeszedł na wszystkich 29 mapach.
>
> Ugryzienie, które nie zabiera zdrowia, nie pisze się już „Wilk gryzie: −0”, tylko „Wilk gryzie: cios zablokowany” (tak samo przy innych stworzeniach).
