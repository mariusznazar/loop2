# Executor report — slice 9 (the screens tell what the breastplate and the branches do)

## Status

done

## Change and commit

Commit `b2d9ec48` — `fix: :speech_balloon: say that the explained fall of temperature is that of a character in armour too`. Not pushed.

- `src/browser/view/body-row.ts` (+14 / -9): `wearsClothing` became `wearsInsulation`, which counts armour beside clothing, so the explanation of temperature says „w tym, co postać ma na sobie” for a character in a breastplate alone; its doc comments say so.
- `tests/view/breastplate-words.test.mjs` (new): the explanation with the breastplate alone (0,0216) and with a cap of 9 % (0,01944).

Unchanged files of the section, already right after slice 8: `gear-lines.ts`, `knowledge-facts.ts`, `knowledge-card-facts.ts`. The description „chroni przed ciosami i słabo grzeje” already stands in `src/browser/sim/data/items-worn.ts`. The preview of „Hartowanie” already reads right and `tests/view/furnace-tree.test.mjs` holds it.

## Checks

| Command | Exit |
| --- | --- |
| `npm test -- tests/view/breastplate-words.test.mjs` before the code | 1 (failed on the missing words, as expected) |
| the same after the code, first run | 1: a fault of the test itself, two React roots in one page; each case then got its own `withPage` |
| the same, final, after `prettier --write` of the test | 0 |
| `npm test -- tests/view/gear-lines.test.mjs` | 0 (4 pass) |
| `npm test -- tests/view/knowledge-facts.test.mjs` | 0 (8 pass) |
| `npm test -- tests/view/body-row-explanation.test.mjs` | 0 (10 pass) |
| `npm test -- tests/view/body-row-clothing.test.mjs` | 0 (6 pass) |
| `npm test -- tests/view/furnace-tree.test.mjs` | 0 (3 pass) |
| `npm test -- tests/view/wearable-words.test.mjs` | 0 (11 pass) |
| `npm run typecheck` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `npx eslint` on the two changed files | 0 |

The full suite was not run (not the slice's to run).

## Own-work check

Requirement most likely to be missed: the explanation of temperature counts the breastplate where it says what worn things take off the cooling. Check: the new test, seen failing without the change (the number already counted the breastplate, the words did not) and passing with it; repeated in the running game.

## Walk through the running product

What the user sees differently: in the explanation of temperature, a character wearing a breastplate and no clothing now reads that the fall is that of a character in what it wears.

System: Windows 11, `npm run local` at `https://127.0.0.1:62311`, Playwright CLI headless (Chromium), desktop layout. State composed with the simulation's functions and sent by the save request: a craftsman in a breastplate worn by 10 blows, a fresh one in the chest, all of the Understanding, „Praca przy piecu” at level 4, a map run on „Las”.

| Case | By what | Verdict |
| --- | --- | --- |
| The chest tile words the breastplate with blows, damage taken off and cooling | Siedziba, „Skrzynka” | pass: „Napierśnik — 40/40 ciosów, zdejmuje 2 obrażenia, −10 % chłodu” |
| The worn breastplate reads blows left of its limit | screen Postać | pass: „Napierśnik — 30/40 ciosów, zdejmuje 2 obrażenia, −10 % chłodu”, the tile led by „Tułów: ” |
| „Hartowanie” preview for blows and uses | Postać, „Umiejętności”, „Praca przy piecu” | pass: „teraz 0 dodatkowych ciosów lub użyć → po kupnie 5 dodatkowych ciosów lub użyć” |
| Wiedza card: protects, warms weakly, its numbers | Wiedza, „Przedmioty”, „Napierśnik” | pass: description „…chroni przed ciosami i słabo grzeje.”, „zdejmuje 2 obrażenia z ciosu · −10 % chłodu · wytrzymuje 40 ciosów · wytwarzanie 40 min” |
| Gear of the map run | screen of the map run | pass: „napierśnik na tułowiu” |
| Explanation of temperature counts the breastplate and says so | click on the temperature cell | pass: „…spada tu o 0,0216 °C na minutę w tym, co postać ma na sobie, …” |
| Side observation | the whole walk | nothing wrong seen (one console error on the login page before signing in, not examined) |

Phone layout (second start, `https://127.0.0.1:50273`, `.playwright/cli.phone.config.json`, 360 x 740, touch): the temperature cell tapped opens the same sentence with 0,0216; `phone-measure.js` gives `scrollsToTheSide` false and empty lists of framesThatScrollToTheSide, textOverItsFrame and touchAreasSmallerThan48. Pass.

What I did not check: the other screens in the phone layout (their words did not change in this slice); the break of the breastplate in the chronicle and its wear in a fight (slice 7's behaviour, not this slice's Goal); a rank of „Hartowanie” bought in the browser (held by `furnace-tree.test.mjs`).

Screenshot (looked at; only the made-up account's game is visible), for the request:

```text
![Explanation of temperature of a character in a breastplate](https://github.com/mariusznazar/screenshots/blob/3bd3447f48d62a637cc2b3e83286aef74fe7d04e/loop2/rzeczy-z-pieca/breastplate-temperature-explanation.png?raw=true)
```

## Other places that state what changed

Searched the tracked files (without `.the-way` and `assets`) for „na sobie”, „where it/that holds clothing”, „holds clothing”, „in what it/the character wears”, and `src/browser` for uses of `.clothing`, `.shield`, `.armour`.

- Changed: the doc comments of `src/browser/view/body-row.ts`.
- Named only, outside my *Change*:
  - `foundations/decisions.md` near line 13381, D-450, *Verification*: „the words saying so where it wears a piece of clothing” and „with a shield and no clothing” do not name armour. Not contradicted by the change, but incomplete.
  - `foundations/decisions.md:6969-6993`, D-58: says the insulation of worn clothing slows the cooling and does not name armour's insulation, although D-1021 cites D-58 for the breastplate's weak warmth and the code counts armour there.
- `tests/view/body-row-explanation.test.mjs` and `body-row-clothing.test.mjs` hold the words for clothing; still true.

## Reach beyond the dispatch

- `foundations/decisions.md` D-450 (lines 13347 on) and D-1021 (15496 on): to see what states the words of the explanation.
- `tests/view/body-row-clothing.test.mjs`, `wearable-words.test.mjs`, `furnace-tree.test.mjs`: what the tests already hold.
- `.the-way/task-cycle/change/ui_check.md`, `.claude/skills/loop2-play/SKILL.md` sections „Show a screenshot to the human” and the start/stop of the game.

## Working copies and outside effects

- `.runs/executor-9/` (compose script, log, screenshot, clone of the screenshots repository): removed.
- `.playwright-cli/state.json` and `send-state.js`: removed. The console and page files Playwright CLI writes by itself stay in the ignored `.playwright-cli/`.
- The local game was stopped (`npm run local:stop`) and the browser session closed; no command of mine is queued or running.
- Pushed to the public repository `mariusznazar/screenshots`, branch `loop2/rzeczy-z-pieca` (commit `3bd3447f`), as the product's skill gives; the task's branch was not pushed.
- The builds (`npm run build`, `npm run typecheck`, the build inside `npm test`) and the single-file tests ran directly, not through the common queue `heavy.py`; 14.3 GB of memory was free at the start.

## Choices

- Armour counts for the words „w tym, co postać ma na sobie” as clothing does (rejected: leaving the words to clothing alone, which would show a fall lowered by the breastplate with nothing saying why). Cost if wrong: one condition.
- No new test of the words of gear and of Wiedza: `wearable-words.test.mjs` and `knowledge-facts.test.mjs` already hold them for the breastplate.

## Unread material

none. `guidelines/coding.md`, `coding-browser-module.md`, `styleguide-browser-view.md` and `testing.md` were read whole, but after the commit; the change was then checked against them, and the one gap it showed, the check of the phone layout, was made. `foundations/part_map.md`: the first 40 lines, which hold the part `browser-view` the plan names.

## Searches not found or unclear

none

## Problems observed

none beyond the above.
