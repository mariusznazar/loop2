# Report — executor of Slice 3

- **Status:** done

## Files and commits

Base `3b7b6b2ff`, commit `0362fce80` "refactor: :recycle: read from the price and the data what an action takes from the backpack".

| File | Added | Removed |
|---|---|---|
| `src/browser/view/rule-picks.ts` | 19 | 18 |
| `src/browser/view/scene-gathering.ts` | 18 | 41 |
| `tests/view/rule-picks.test.mjs` | 58 | 0 |

- `takesTargetFromBackpack(kind)` (rule-picks): false for an action of a fight and for `addsToBackpack: "returns"`; otherwise true for `putsBack`, or where the price with no skills of some item target names that target.
- `usesBackpack(kind)` (scene-gathering): false for an action of a fight; true for `makes`, `putsBack`, `returns`, or where the price with no skills (bare verb or some item target) takes pieces.

No foundation entry changed. The first new test carries two `decision: D-306` lines; no part that D-306's *Verification* gives as unchecked is covered by it, so the field stays.

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/view/rule-picks.test.mjs`, test written first, both functions stubs returning false | non-zero | both new cases failed on the assertion, `actual: []`; the exit code was not printed for this run (piped through `tail`) |
| `npm test -- tests/view/rule-picks.test.mjs` | 0 | 19 of 19 |
| the same with `putsBack` cut from the first function and `returns` from the second, then restored | 1 | 17 of 19; `equip` and `dismantleCampfire` missing |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 | 88 of 88 |
| `npm test -- tests/view/cooking-scene.test.mjs` | 0 | 3 of 3 |
| `npm test -- tests/view/program-editor.test.mjs` | 0 | 61 of 61 |
| `npx prettier --check` and `npx eslint` on the three files | 0 | after the edit |
| `python -B .the-way/elements/common/foundation_check.py` (files staged) | 0 | 0 errors |

The first edit script stopped half-way (my stub lay inside the block it had just removed). ESLint and the four test files ran once on that broken state and failed; the runs above are on the finished code.

The full suite was not run, as the method gives.

## Own-work check

Requirement most at risk: "what the player sees does not change". Check: the two test cases compare the computed sets over every action of the data with the lists of the base, written out. Both pass.

## Walk

Run on Windows 11, Chromium through `playwright-cli` 0.1.22 (session `ex3`), page area 1280 × 720, local start `https://127.0.0.1:53353`, account `agent3@example.test`. The state was composed with the simulation's functions (a knowing game, a map run of Las holding 5 sticks, 2 berries, 1 bandage) and sent by the save request.

| Case | By what | Verdict |
|---|---|---|
| Targets of „Zjedz”, „Nakarm”, „Wyrzuć”, „Zapal”, „Zasil”, „Opatrz”, „Załóż” show „{n} w plecaku” or „brak w plecaku — reguła poczeka” (D-306) | second step of the pick of a rule | pass: „Jagoda 2 w plecaku”, „Patyk 5 w plecaku”, „Opatrunek 1 w plecaku”, others „brak w plecaku — reguła poczeka” |
| Targets of „Uderz”, „Wytwórz”, „Zaklnij płomykiem” carry no note | the same pick | pass |
| Targets of „Zbierz” still say „leży na tej mapie” | the same pick | pass |
| A making runs in the scene and takes its pieces | „Zbierz — Patyk”, then „Wytwórz — ognisko”, map run screen | pass: „Teraz: Wytwórz — ognisko” while it ran, then 6 sticks gone, the campfire drawn, the rule saying „tu już stoi ognisko” |
| Side observation | console | no errors during the pick and making runs; nothing else noticed |

What I did not check:
- A reading in which a making and a gathering end together (the one case where `usesBackpack` changes what is drawn): it cannot be timed in the running game; the lists are held by the new test and the effect by `scene-picture.test.mjs`.
- „Skrzesaj” and „Dołóż do pieca” notes in the game (need a craftsman and a map with a furnace); held by the new test, and „Skrzesaj” by an existing one.
- No screenshot was published: the slice changes nothing a screen shows. I inspected local screenshots and removed them; none caught the figure in the middle of the making movement.
- The phone layout: no look changed.

## Working copies

`.runs/executor-3/` (edit script, state script, walk scripts, logs, screenshots), `.playwright-cli/` and four stray logs `.runs/executor-3-*.log`: all removed. The browser is closed and the local start stopped (`npm run local:stop`); its database under `.runs/local-start/` stays until the next start, as the play skill gives.

## Reaches beyond the dispatch

- `src/browser/view/rule-picks.ts`, `scene-gathering.ts`, `tests/view/rule-picks.test.mjs`: the files of my *Change*, read whole.
- `src/browser/sim/data/actions.ts` (whole), `action-targets.ts`, `action-kinds.ts`, `tools.ts`: the data and functions the sets are computed from.
- `foundations/decisions.md` D-306 (its long binding paragraphs cut by the search tool; its sentence on the backpack read from the quotation in the existing test and matched against it) and D-317: what the note and the effect must keep.
- `.the-way/elements/decisions/template.md` "Verification": form of the `decision:` line.
- `.claude/skills/loop2-play/SKILL.md` "Compose a game state" and "Show a screenshot to the human", `compose-state.mjs`, `walkthrough.md`, `ui_check.md`: the walk.
- `tests/sim/understanding-fixture.mjs`: used to compose the state.

## Other places that state what changed

Searched the files git lists, outside `.the-way`, for `TAKE_FROM_BACKPACK`, `USES_BACKPACK` and `addsToBackpack`: the two lists were named only in their own two files, both changed. No guideline, foundation or skill file named them.

Code taken over: none. The two functions answer different questions and share only the call of `actionPrice`.

## Unread material

`guidelines/styleguide-browser-view.md`: read lines 1-804 of about 1426; the rest (sections of single screens) was not read. The plan's other rows and slices are not mine.

## Searches not found or unclear

none

## Choices

- Two exported functions evaluated at each call, not two sets built at load; rejected: module constants. Reason: the same as `itemTargets`, which reads the tables at each call. Cost if wrong: a few price calculations per drawn cell or reading.
- "Does not give the thing back or take it apart" is read as `addsToBackpack !== "returns"`. „Załóż” is included through `putsBack`, since its price names no piece; the plan's sentence on the price alone would leave it out, and its mention of `addsToBackpack` covers it.
- For the scene, "adds to it" is `makes`, `putsBack`, `returns`; `gathers` and `brings` are left out, since they are the change the gathering effect reads.
- No shared helper for the two functions, so that the scene does not import the rule panel and no file outside *Change* is added.
