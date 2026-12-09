# Report — the fix of the review's findings, task trzy-bledy-ekranow

**Status:** done

All eight findings are fixed, each as the finding proposes. The new search for the principle found one more decision that still stated it, D-338, which this fix corrects too.

## Commits

On `task/trzy-bledy-ekranow`, after the reviewed head `93310ec2`:

1. `8017fefe` fix: the bar's focus, the card's top wrapper, the table of saved acts, the separation test, the wording of the docstring and comments (Minor 1, 2, 3 in code, 4, 5)
2. `0ce8230e` docs: D-416, D-338, D-311, D-368, D-327, D-167, D-169 (Blocking, Minor 3, 6, 7)

## Files changed (added / removed lines, `93310ec2..HEAD`)

| File | + | − |
|---|---|---|
| `foundations/decisions.md` | 13 | 14 |
| `src/browser/maps-screen.css` | 0 | 8 |
| `src/browser/sim/programs.ts` | 4 | 3 |
| `src/browser/view/map-card.tsx` | 25 | 27 |
| `src/browser/view/maps-choose-bar.tsx` | 23 | 7 |
| `src/browser/view/programs-entry.ts` | 1 | 1 |
| `tests/sim/program-list.test.mjs` | 39 | 25 |
| `tests/view/account-screen.test.mjs` | 9 | 1 |
| `tests/view/maps-screen.test.mjs` | 34 | 0 |

## Each finding, as fixed

- **Blocking — D-416.** I removed „, whose screens are the minimum this game takes” from its *Rejected*. „less than loop” and „a list with no groups reads worse at a dozen things” stay.
- **Same row, found by the new search — D-338.** Its *Rationale* read „the views of loop are the starting point and the least that this game takes, departed from only for the better”. That is the principle stated as a reason. It now reads „and this chronicle takes it as its model”. Only the *Rationale* changed, not the binding sentences. Mark: row 4.
- **Minor 1.** `tests/view/account-screen.test.mjs`, table `ACTS`, has a new row „„Kopiuj””: start `twoPrograms`, address `#/programy/2`, the act presses „Kopiuj”, and the expected state is `copyProgram(start, 2).state`.
  - Seen failing: with `onCopy` emptied for a moment, `npm test -- tests/view/account-screen.test.mjs` exited 1. The new row reported `„Kopiuj”: expected ["saveGame"], got []`.
  - Restored, the same command exits 0 (135 pass).
- **Minor 2.** `tests/sim/program-list.test.mjs`, the test now titled „the program „Kopiuj” makes and the program it copies are apart…”. Each act now starts from a list made of fresh records, and the expected values are written out of other fresh records from `programFromRules`. It now checks six directions: edit, rename and delete, each from either side.
  - Seen failing: I made `withProgramContent` write the content into the old record (`Object.assign(saved.program, program)`). The test failed, beside three older ones, with exit 1.
  - A first version cloned `WANDERING` at the start of the test. It did not fail under that mutation, because an earlier failing test had already changed the shared constant. Hence the fresh records.
  - Restored: exit 0, 39 pass.
- **Minor 3.** The program „Kopiuj” makes is no longer called „a copy” in these places:
  - D-169 *Verification*, *Rationale* („a program „Kopiuj” makes from „Las (2)” reads „Las (2) (2)””) and *Rejected*;
  - D-167 *Rationale* and *Rejected*: the same word stood there, and this fix altered it in D-169;
  - the docstring of `copyProgram` and the comment of `onCopy`;
  - the comments and two test titles of `tests/sim/program-list.test.mjs`, and the title of the page test in `tests/view/account-screen.test.mjs`.
- **Minor 4.** `src/browser/view/maps-choose-bar.tsx`: the watch now receives the bar and the heading. When the section comes into the window while the focus stands inside the bar, the heading takes the focus with `preventScroll`, before the bar leaves.
  - New test in `tests/view/maps-screen.test.mjs`: „where „Kto idzie” comes into the window while the bar's button holds the focus, the focus goes to the heading of „Kto idzie”, with no scroll”.
  - Seen failing with the focus line replaced by `void 0`: exit 1, 1 fail. With the fix: exit 0, 56 pass.
- **Minor 5.** The wrapper `.maps-card-top` is gone from `map-card.tsx`, and its rule is gone from `maps-screen.css`. The heading now stands directly in the card. No other rule named the class.
- **Minor 6.** D-327 *Rejected*: „, with no button at the top” is dropped.
- **Minor 7.** D-311 and D-368 *Rejected*: „a departure from loop” and „a departure from the old Loop” now read „so the player looks for the ways on in two places”. That names what the option costs the player.

### Foundation entries written

| Entry | Mark | Meaning (English) | Znaczenie (po polsku) |
|---|---|---|---|
| D-416 | row 4 | Its *Rejected* no longer calls loop's screens the minimum this game takes. | *Rejected* nie nazywa już ekranów loop minimum tej gry. |
| D-338 | row 4 | The chronicle takes loop's chronicle as its model, with no rule of a minimum. | Kronika bierze kronikę loop za wzór, bez zasady minimum. |
| D-311, D-368 | row 4 | The rejected end with only the way to the opened map is weighed by its cost to the player, not by its departure from loop. | Odrzucony koniec z samą drogą do otwartej mapy jest ważony kosztem dla gracza, nie odejściem od loop. |
| D-327 | row 1 (stays `the cycle's`, as before) | A rejected card no longer counts „no button at the top” among its features. | Odrzucona karta nie liczy już „braku przycisku u góry” wśród swoich cech. |
| D-167, D-169 | rows 2 and 3 | The program „Kopiuj” makes is called by that name, not „a copy”, which the glossary keeps for the program a map run carries out. | Program zrobiony przez „Kopiuj” nazywa się tak, a nie „kopią”, którą słownik rezerwuje dla programu wykonywanego w przejściu. |

None of the binding sentences changed, so no line `decision:` needed a change.

## The search for the principle, once more

I ran `git ls-files -z -- foundations guidelines AGENTS.md CLAUDE.md src/browser/AGENTS.md .claude .agents | xargs -0 rg -U -n -i -o` with these patterns, joined by `\s+`:

- **English:** `minimum (this|the) game`, `minimum of (the )?(views|screens)`, `screens? … minimum`, `the floor of this`, `floor and not`, `no less than (loop|the old|the predecessor)`, `at least as (good|clear|legible|readable)`, `as good as (loop|the old)`, `never (be )?worse`, `better, never`, `starting point`, `departure from (the old )?loop`, `departs? from loop`, `worse than (the )?(old )?(loop|predecessor)`, `poorer than`, `less than loop`, `least that this game`, `the least (this|the) game`, `for the better`, `only (for|where) … better`, `takes (at least|no less)`, `the bar (is|being) (loop|the old)`, `lower bound`, `baseline`, `benchmark`, `must not (fall|be) (below|worse)`, `below (loop|the old|the predecessor)`, `lose nothing of (loop|the old)`, `everything (loop|the old) … (had|has|offers)`.
- **Polish:** `minimum widok`, `punkt wyj[sś]cia`, `nie gorsz`, `gorzej ni[żz]`, `stara gra jako`, `tylko na lepsze`, and over the guidelines and instruction files `minimum`, `lepsz`, `gorsz`, `odchodzi się`, `odstępuj[eą] tylko`, with the touch-target hits filtered out.

What it found:

- **Changed:** D-416 (the blocking finding) and D-338.
- **Left: comparisons with loop that give a cost of their own and state no rule.** D-416 „Poznane” (a departure from loop, and one thing under two names), D-40 (a busier program and a departure from loop), D-296 („less than loop says”, beside its other reason), D-291 („a pick poorer than loop's”), D-311 („less than loop, where the weapon stood…”), D-334, D-337 (a departure from loop's bars, beside its other reasons, and the alarm seen less than loop's pulsing bar), D-342 („less than loop gave”), D-344, D-318 („departs from loop, where the mage walked to the campfire”, an accepted cost).
- **Left: other meanings.** The local starting point of D-06, about the build; „baseline JPEG” in the skill `loop2-scene-art`; the touch-target minimum in the styleguide and the skill `loop2-play`.

## Checks run

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/maps-screen.test.mjs`, focus line taken out | 1 | 55 pass, 1 fail (the new test) |
| same, with the fix | 0 | 56 pass |
| `npm test -- tests/sim/program-list.test.mjs`, `withProgramContent` writing into the old record | 1 | the separation test and three older tests fail |
| same, restored | 0 | 39 pass |
| `npm test -- tests/view/account-screen.test.mjs`, `onCopy` emptied | 1 | 133 pass, 2 fail (the new table row and the page test of „Kopiuj”) |
| same, restored | 0 | 135 pass |
| `npm test -- tests/view/hints-maps-screen.test.mjs` | 0 | 8 pass |
| `npm test -- tests/view/map-lines.test.mjs` | 0 | 18 pass |
| `npm test -- tests/view/program-list.test.mjs` | 0 | 24 pass |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | OK, 4 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | OK, 2 |
| `npx eslint` on the 7 changed code and test files | 0 | clean |
| `npx prettier --check` on the changed files | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

Not run: the full gate `npm test`, which the handoff forbids. No check failed and then passed on a second run. Each failing run above was a deliberate mutation, restored before the commit.

I made no walk in the running product, since a fix makes none. The focus case of Minor 4 is held by the jsdom test only; it was not checked in a real browser.

## Working copies

`.runs/author/` held the mutation backups and logs. It is removed. No browser was opened and no screenshot was taken.

## Other places that state what changed

- The principle: the search above.
- „copy” for the program „Kopiuj” makes: I searched for `copy` near „Kopiuj” in `foundations/decisions.md`, `src/browser/sim/programs.ts`, `src/browser/view/programs-entry.ts` and the two test files. All hits are changed. D-442 says „a program „Kopiuj” appends” throughout, and the styleguide does not name the action.
- The wrapper `.maps-card-top`: `git grep maps-card-top` found only the two places removed.

## Defects left uncorrected

none

## Unread material

none. D-416 and D-338 were read whole before their change. D-311, D-368, D-327, D-167 and D-169 were read whole in the first turn.

## Searches not found or unclear

none
