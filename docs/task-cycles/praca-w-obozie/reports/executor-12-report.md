# Executor 12: the card says what a character at the camp does or why its work stops

**Status:** done with concerns

## Concerns

1. The Goal's example „W obozie · robi: Zjedz — jagoda” has a small „j”. The program shows the action as „Zjedz — Jagoda” (`actionSentence`, `view/rule-sentence.ts`). I followed the rule of the same sentence, "its name as the program shows it", so the card reads „W obozie · robi: Zjedz — Jagoda”, and the test holds that.
2. Outside my slice: the screen Postać still shows „Postacie jeszcze nie pracują w obozie. Program zacznie działać po jednej z następnych zmian gry.” under „Program w obozie” (`src/browser/view/team-lines.ts:32`, asserted by `tests/view/camp-programs.test.mjs:57`; seen in the walk). To do 2 of the task says this sentence disappears. It is not in my Goal or Change, so I left it. I do not know whether a later slice takes it.

## Files and commits

Commit `b35cf337` (feat):

| File | + | - |
| --- | --- | --- |
| `src/browser/view/camp-lines.ts` (new) | 57 | 0 |
| `src/browser/view/character-status.ts` | 5 | 3 |
| `src/browser/view/headquarters.tsx` | 32 | 7 |
| `tests/view/camp-lines.test.mjs` (new) | 104 | 0 |
| `tests/view/headquarters-screen.test.mjs` | 35 | 0 |
| `guidelines/coding-browser-module.md` (file-table row, from the handoff note; outside *Change*) | 1 | 0 |

Total: 234 insertions, 10 deletions.

`camp-lines.ts` exports `campStopText(stop, leaveAtLeast)` (for slice 14) and `campLine(state, characterId)`, which `statusLine` calls.

## Checks

Tests written first, on empty stubs:
- `npm test -- tests/view/camp-lines.test.mjs`: 0 of 4 passed, then 4 of 4, exit 0.
- `npm test -- tests/view/headquarters-screen.test.mjs`: the new case failed (expected „W obozie · praca stoi: ognisko zgasło”, got „W obozie”), then 70 of 70, exit 0.

The two halves of the redraw case, each broken for a moment and restored:
- team compared by identity again: exit 1 (React reports an update outside act);
- `campLines` left out of `sameDrawn`: exit 1.

After the commit:
- `npm test -- tests/view/camp-lines.test.mjs`: exit 0
- `npm test -- tests/view/headquarters-screen.test.mjs`: exit 0
- `npm test -- tests/view/character-screen.test.mjs`: exit 0 (49 of 49)
- `npm run typecheck`: exit 0
- `python -B .the-way/elements/common/foundation_check.py`: exit 0
- `npx eslint src/browser/view` with the two test files: exit 0 (before the commit)

Not run: the full gate (handoff limit), Stryker (no change in `simulation`).

## Own-work check

Requirement most at risk: "a minute that changes satiety alone draws Siedziba no second time". Every minute of the camp builds a new `team` object, so comparing `team` by identity redraws Siedziba every minute, and adding the lines to `drawnOf` alone would not meet it. `sameTeam` in `headquarters.tsx` compares the team by what it holds. The case and the two temporary breaks above show it.

## Walk

Windows 11, Chromium through Playwright CLI 0.1.22 (headless, session `exec12`), local start `https://127.0.0.1:64908`, made-up account. A composed state with four characters, all texts produced by one game minute of the simulation except the action under way, which was set by hand (a rope of 600 minutes).

| Case | By what | Verdict |
| --- | --- | --- |
| Working: „W obozie · robi: sznury” on the card and on Postać | browser, 1280x720 and 360x740 touch | pass |
| Standing: „W obozie · praca stoi: brakuje: jagoda” | same | pass |
| Hungry, no program, no food: „W obozie · głód” | same | pass |
| Hungry, program with no „Zjedz”: „W obozie · praca stoi: głód, program nie ma reguły Zjedz” | same | pass |
| Long lines break between words and cross no frame | element boxes, both screens, both layouts; screenshots | pass |
| Phone measure on Siedziba and on Postać: no scroll to the side, no text over its frame | `phone-measure.js` | pass. Siedziba lists no small touch area. On Postać it lists only controls covered by the tutorial step |
| No button, dot or colour changed | screenshots and diff | pass |
| Side observation | | the sentence of concern 2 |

What I did not check: the card changing live in the browser when an action ends (the jsdom case covers a changed line being drawn); the lines of a full chest, a number to leave and a dead fire in the browser (texts covered by the unit cases); Firefox, Edge and a real phone.

Screenshot (Siedziba at 360 px, all four states), pushed to branch `loop2/praca-w-obozie` of the screenshot repository:
`![Siedziba: karty czterech postaci w obozie](https://github.com/mariusznazar/screenshots/blob/05cd114ddf2f96089ae2ea90b7a9b1bdeb10a017/loop2/praca-w-obozie/camp-lines-headquarters-360.png?raw=true)`

## Foundation entries, row 17

Three cases of `camp-lines.test.mjs` carry `decision: D-447 "What stands after „W obozie”, …"`. Parts that *Verification* calls unchecked and a test now holds: what stands after „W obozie” (the thing made, the action as the program shows it, the reason of a stop, „W obozie” alone where neither, a character with no program that is not hungry). Still unchecked: where the header card's button stands in either layout. No entry was changed.

## Choices

- The thing made is named by `plural.few` of the item („suszone jagody”, „sznury”), as the example asks. Rejected: the singular name. Cost if wrong: one line.
- The thing in a stop reason is the singular name after the colon („brakuje: jagoda”, „zostaw co najmniej 6: patyk”). Rejected: the plural. Cost if wrong: two lines and two cases.
- „W obozie · głód” is chosen where the stop is hunger with no food and the character has no camp program now.
- An action under way comes before a stored stop.
- The redraw compares the team field by field, characters one by one, and the lines of the characters at the camp as one string. Rejected: the lines alone, which would not stop the redraw each minute.

## Reaches beyond the dispatch

- `task.md`: I printed its first 200 lines, more than the passages of *Read*.
- `foundations/decisions.md`: the lines around D-447 came with the range I printed.
- `sim/types.ts`, `camp-pick.ts`, `camp-landing.ts`, `camp-minutes.ts`, `programs.ts`, `gone-parts.ts`, `data/items.ts`, `data/camp-programs.ts`, `view/rule-sentence.ts`: the shape of the camp entry, the names, and why the team is new each minute.
- `tests/view/page-document.mjs`, the two screen tests: how a redraw is caught.
- `tests/sim/understanding-fixture.mjs`: the composed state.
- `.claude/skills/loop2-play/SKILL.md`, section "Show a screenshot to the human".
- D-425 and `tests/quality/eslint-size-rules.mjs`: the size thresholds.

## Working copies

`.runs/executor-12/` (compose script, state, browser scripts, logs, screenshots and their clone), `.runs/executor-12-*.log` and `.playwright-cli/` are removed. The browser is closed and the local start stopped. `.runs/local-start/` keeps the database of the start, as the skill leaves it.

## Other places that state what changed

Searched: „W obozie” in quotes across tracked files outside tests and the decision log; „nie pracują”.
- Changed: the doc comments of `character-status.ts` and `headquarters.tsx` (texts' sources, and what makes the screen draw).
- Named only, outside *Change*: `src/browser/view/team-cards.tsx:60-62` says the line is „W obozie” with no mention of what follows it; `src/browser/headquarters.css:362` names „W obozie” as the line a stop stands under, which still holds; `src/browser/view/team-lines.ts:32` (concern 2).
- No code was taken over, so no repeat.

**Unread material:** none.

**Searches not found or unclear:** none.
