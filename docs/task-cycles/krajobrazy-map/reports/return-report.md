# Report — return step, task krajobrazy-map

**Status:** done with concerns

The concern is one word, "wall", which now has two meanings in the English files; the human chooses the word (see **Problems**). It blocks no check.

Base: 10c9aca7. Commits:

- 41c177e239eb1a638e1ea544205196e07ce16850 — *Verification* of thirteen decisions, and nine lines `decision:` at tests
- 39eba3d10357088d4204a771e83c57b253945471 — comments, one test title and the skill `loop2-scene-art`

Files (added / removed): `foundations/decisions.md` 35 / 39 · `tests/scene-stills.test.mjs` 3 / 0 · `tests/sim/map-landscapes.test.mjs` 2 / 0 · `tests/view/icons.test.mjs` 1 / 0 · `tests/view/scene-host.test.mjs` 3 / 0 · `tests/view/scene-timeline-moments.test.mjs` 1 / 1 · `src/browser/view/stage-light.ts` 4 / 4 · `src/browser/view/stage-things.ts` 1 / 1 · `src/browser/view/scene-timeline.ts` 1 / 1 · `.claude/skills/loop2-scene-art/SKILL.md` and `.agents/skills/loop2-scene-art/SKILL.md` 1 / 1 each.

## Entries

No binding sentence, *Rationale* or *Rejected* changed; only *Verification*. The meaning of each entry stays as `foundation-report.md` gives it. No new entry was written.

| Entry | Mark | Plan row | What the return step changed (en) | Co zmienił ten krok (pl) |
|---|---|---|---|---|
| D-620 | projected, one sentence the cycle's | 1 | Tests hold the map's hour and weather, the warmth, the gold and the 2 s return; the pair keeps the game rules and the look. | Testy trzymają porę, pogodę, ciepło, złoto i powrót w 2 s; w przykładach zostają zasady gry i wygląd. |
| D-621 | row 1 | 2 | Held whole by tests, so the pair is gone. | Całość trzymają testy, więc przykłady znikają. |
| D-622 | the cycle's | 3 | Tests hold the rules of a layout; the pair keeps "by data alone, by hand, nothing like a prop". | Testy trzymają zasady układu; zostaje to, że układ jest ręczny, a nic nie wygląda jak rekwizyt. |
| D-314 | projected | 4 | Tests hold that each map has a kind and a layout of its own. | Testy trzymają rodzaj i własny układ każdej mapy. |
| D-315 | projected | 5 | The clause speaks of the still picture of every kind, not of the forest's alone. | Zapis mówi o obrazie każdego rodzaju miejsca, nie tylko lasu. |
| D-317 | projected, in part | 7 | Tests hold the weather still under reduced motion. | Testy trzymają pogodę stojącą przy ograniczonym ruchu. |
| D-372 | the cycle's | 11 | Tests hold the start at two pixels, outline with fill. | Testy trzymają początek szronu od dwóch pikseli. |
| D-271 | projected in part | 12 | Tests hold pixels alone in all twelve still pictures and no pack picture outside the forest. | Testy trzymają same piksele w dwunastu obrazach i brak obrazków z paczek poza lasem. |
| D-464 | projected | 13 | Tests hold that a rung gives layout, hour and weather and never a kind. | Testy trzymają, że odmiana podaje układ, porę i pogodę, a rodzaju nie. |
| D-553 | row 2 | 14 | Tests hold the weather's tokens and the known words of the map data. | Testy trzymają tokeny pogody i znane słowa w danych map. |
| D-550 | the cycle's | 16 | Tests hold the sets of pictures and the one canvas across kinds. | Testy trzymają zestawy obrazków i jedno płótno dla wszystkich rodzajów. |
| D-551 | projected, one paragraph the cycle's | 17 | Tests hold one still picture for each kind, of the kind's first layout, with nothing drawn in. | Testy trzymają po jednym obrazie na rodzaj, z układem pierwszej mapy i bez dorysowanych rzeczy. |
| D-552 | the cycle's | 18 | Tests hold twelve stills in the build and no waiting on a return. | Testy trzymają dwanaście obrazów w grze i brak czekania przy powrocie. |

Compared and left: D-316, D-320, D-322, D-132, D-349, D-415, D-365, D-18, D-24, D-43, D-389, D-448, D-465, D-466, D-554, D-555, D-600, D-601, D-640, D-720; the glossary's "rung"; the part map (`build-tools` names the script of the stills, every tracked file has a part).

### Where each settlement went

| Row of *Settlements to record* | Place |
|---|---|
| 1, time with weather on maps of one kind | `foundations/decisions.md`, D-621 |
| 2, words in the data, colours in the tokens | `foundations/decisions.md`, D-553 |
| 3, what each of the twelve kinds shows and on what ground | `guidelines/styleguide-browser-view.md` |
| 4, night readable on a phone | `guidelines/styleguide-browser-view.md` |
| 5, falling snow only at 7 °C or less | `guidelines/styleguide-browser-view.md` |

All five were already written by earlier steps; I checked that they stand there. I found no outside source the change rests on that the foundation lacks, so no environment fact was written.

## Checks

| Command | Exit code | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py`, before and after the edits | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `npm run build` | 0 | |
| `npx eslint` on the eight changed code and test files | 0 | |
| `npx prettier --check` on the changed files but the decisions | 0 | |
| `node --test --test-concurrency=3` on `tests/scene-stills.test.mjs`, `tests/sim/map-landscapes.test.mjs`, `tests/view/icons.test.mjs`, `tests/view/scene-host.test.mjs`, `tests/view/scene-timeline-moments.test.mjs`, `tests/view/scene-timeline.test.mjs` | not shown: the output went through `grep` | 189 pass, 0 fail |
| `diff -r .claude/skills .agents/skills` | 0 | equal |

Not run: the full `npm test` (this session's rule: CI on the request is the gate); `npm run typecheck` alone (only comments changed in TypeScript); Stryker, a browser (no behaviour changed); `tests/invariants/test_application_build_output.py`, which D-552's clause relies on, was read in its part on the still pictures and not run.

No check ran longer than 15 minutes. No test was written, so there is no failing first run.

**Own-work check:** requirement: a part a test holds leaves the pair, and the clause names it. I set each part of the thirteen pairs beside the test's body. What I found held by no test stayed, for example that the warmth and the gold leave the brightness as it is: the shader is built for it, and no test measures it.

**Walk:** the step alters no behaviour a user sees; it changes comments, a test title, a skill and the foundation.

**Reaches beyond the dispatch:** none.

**Working copies:** scripts and a build log in `.runs/return-step`, removed. `.runs/return-ent.txt`, removed.

## Other places that state what changed

Searched: `tint`, `forest`, `snow`, `still picture`, "whole set", "every map shows", the names D-620 to D-622, in `src`, `tests`, `guidelines`, `.claude/skills`, `README.md`, `foundations`.

Changed:

- `src/browser/view/stage-light.ts` (four places), `src/browser/view/stage-things.ts`, `src/browser/view/scene-timeline.ts`: "the snow" is now "the ground", as not every kind of place stands on snow.
- `tests/view/scene-timeline-moments.test.mjs`: the plaques come out of "the landscape", not "the forest".
- `loop2-scene-art/SKILL.md`, both copies: D-271 gives the frost 3:1 against the ground, not the snow.

Named and left:

- The heading of D-315 still says "tint": the projected entry the human approved has that heading.
- `src/browser/view/stage-finish.ts:28`: numbers measured on snow, true as they stand.
- `tests/scene-stills.test.mjs:69`: "tint" in its general sense.
- `tests/view/scene-picture.test.mjs`, the specks "over the open snow alone": it reads the still picture of the forest, where that is true.
- `tests/view/scene-frost-contrast.test.mjs`: "without a tint" records an old measurement.

Repeats of taken-over code: none, this step took no code over.

## Unread material

- `plan.md`: the table *Foundation entries* whole, the slices by their headings.
- The executor reports: the sections **Other places that state what changed**, not the rest.
- The change's test files: the tests the clauses rest on, not every line. The pictures were not opened.

## Searches not found or unclear

- D-551: I found no test that shows the run screen picking the still picture of a kind other than the forest (`src/browser/view/run-entry.ts`, `sceneOfRun`); the one test there uses the forest. The example "the still picture of the forest on Zbocze" therefore stays in the pair.

## Choices

- D-620: I dropped the example of falling snow that stands at a stop and is the same in every opening of a moment. Its sentences say nothing of it, and tests check it (the time of the weather in `tests/view/scene-timeline.test.mjs`, the grains in `tests/view/scene-stage-weather.test.mjs`). Rejected: naming it in the clause `tests:`, which names parts of the sentences only. Cost if wrong: one example fewer for a reviewer.
- D-550: the clause names the sets of pictures, although the binding sentences speak of the canvas alone, as the entry did before the change. Rejected: dropping them. Cost if wrong: a clause a little wider than the sentences.
- Glossary: no entry for "layout", "kind of place", "warmth", "weather" or "time of day". The first two are explained where D-314 and D-622 use them, the others have their ordinary meaning. Cost if wrong: one entry to add.

## Problems

**"wall" has two meanings.** The glossary defines it as a map that asks for something new, and the decisions, the balance instrument and its tests use it so. The change uses the same word for a side wall of a landscape: in D-622, in `src/browser/sim/data/scene-landscape.ts` and the landscape files, in the layout tests and in `loop2-scene-art`. By the glossary template (WAY-99) one of the two is renamed and the human chooses the word, so I neither renamed nor added a `TODO`, which the main branch may not hold.

Question for the human, with my recommendation:

- a (recommended): the map keeps "wall", and the landscape's is always "side wall", the words D-622 already uses at its first mention. Cost: a rename in D-622, its quotations in tests, comments and the skill; code names such as `walls` may stay or follow.
- b: the map's word changes. Cost: the glossary, about forty lines of the decisions, the balance instrument, its command line and tests.
- c: both stay. Cost: the rule of the-way is broken; the context mostly tells the two apart.

Known from earlier reports, not touched: the far walls of „Las — jar” vanish in the fog while the bend stays, and the drop of „Zbocze — grań II” is weak in the blizzard.

## Correction after the review: finding 1

**Status:** done with concerns (the word "wall" still waits for the human)

Commit: f1529d9915c05ce5bdde09edf3ad761c38fb8958 — `tests/view/scene-landscape.test.mjs`, 52 added / 0 removed.

My clause in D-622 said that tests hold "an element holding no size", while a test held it for the trees of the forest alone. I took the first way, a test: "no strip, mark, thing or wall of any layout holds a size", with its line `decision: D-622`. It looks at the fields of every element of all layouts, and at the picture each element names, which must be one of its kind's pictures with that picture's own size, so a size cannot come in through the picture either. Made-up elements of each of the four lists show that both faults are named. The clause of D-622 is now true as it stands, so `foundations/decisions.md` did not change.

| Command | Exit code | Result |
|---|---|---|
| `npm run build` with `review-return-probe-size.diff` applied | 0 | |
| `node --test tests/view/scene-landscape.test.mjs` on that build | 1 | the new test alone fails and names `slope2: slope-creeping.png in things`; 26 pass |
| `npm run build` with the probe taken back | 0 | |
| `node --test --test-concurrency=3` on `tests/view/scene-landscape.test.mjs`, `tests/view/scene-stage-landscape.test.mjs`, `tests/sim/map-landscapes.test.mjs` | 0 | 55 pass |
| `npx prettier --check` and `npx eslint` on the changed test | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

Not run: the full `npm test` (CI on the request is the gate).

**Choice:** the older test keeps its check of the forest's trees, which the new one now covers too. Rejected: taking it out, as the fix is of finding 1 only. Cost: a few lines that repeat.

**Defects left uncorrected:** the review's Minor findings 2, 3 and 4, as the orchestrator asked.

**Reaches beyond the dispatch, Unread material, Searches not found or unclear:** none.

**Working copies:** `.runs/return-step` (a script and two test logs), removed. The probe was applied to the worktree itself for one build and taken back before the commit.
