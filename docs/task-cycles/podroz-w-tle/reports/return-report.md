# The return step

- **Status:** `done with concerns`. One fault in the code was found by comparing it with D-1220 and corrected, and D-1472 got a new sentence. Both came after the last commit the reviewer was given.
- **Range compared:** `5e4e7628a..42e950517`. main was not merged.
- **Commit:** `caf05c699`. Not pushed.

## What no longer matched, and what was done

1. **D-1220 and D-811 against the code.** After an editing of a rule closes, its row is to stand whole "under the bars held at the top of the window". `stuckBarBottom` in `src/browser/view/list-place.ts` counted only a bar of tabs at the very top edge. While a journey waits, its row stands there and the bar of tabs of a phone 48 px lower, so neither was counted and the rule's row could stay hidden under them. Both now count. A new test in `tests/view/rule-return.test.mjs` failed before the code (a row at 47 px stayed there instead of going to 304) and passes after it. Not looked at in a browser.
2. **D-276 and D-504 against D-1472.** They say that the bar of tabs stays, and the card „Wyślij na wyprawę” is held, at the top of the window; while a journey waits both stand under its row. No precedence was recorded. D-1472 now states it in one sentence and names `narrows D-276 · narrows D-504`.
3. **D-118.** Its changed sentence ends "and no other"; that the earning loops and the work at the camp go on at a discovery had no test and was not named. *Verification* names it now and points to the examples of D-250. The test of the map run and the journey now carries a `decision:` line of D-118.

## Entries written in this step

| Entry | Mark | Meaning |
|---|---|---|
| D-1472, second paragraph | the cycle's | EN: what else a screen holds at the top of the window, such as a bar of tabs or the card „Wyślij na wyprawę”, stands under the row of a waiting journey while the row is there. PL: cokolwiek innego ekran trzyma przy górnej krawędzi okna, jak pasek zakładek albo kartę „Wyślij na wyprawę”, stoi pod wierszem czekającej podróży, dopóki ten wiersz jest. |
| D-118, *Verification* alone | none | The meaning is unchanged |

The passage of the accepted task that gives the precedence, To do 5: „Te trzy napisy po przewinięciu strony stoją przy górnej krawędzi okna, na komputerze i na telefonie. Nie zasłaniają niczego, co już się tam przykleja, na przykład paska zakładek ekranu przejścia na telefonie: taki pasek staje pod znakiem.”

## Settlements and the projected entry

Each stands where its row sends it: row 1 and row 2 in D-1472, row 3 in D-283, row 4 in D-242, row 5 in D-1550, row 6 in D-250 (and D-118). The projected entry is D-1550, its text word for word. D-1551 and the changed D-1193 are the cycle's. Nothing was missed.

No glossary term, no environment fact and no invariant is due: the change uses no word in a meaning of its own that an entry lacks, rests on no outside source, and the task sets no rule for an invariant. The part map still fits: no tracked file was added, and the text of `browser-view` names nothing that changed.

## Parts and their checks:

| Part | Held by |
|---|---|
| D-1550: one minute per second, doubled at most, a pace of its own | `tests/sim/journey-pace`; `journey-clock`, "a journey passes at its own pace…" |
| D-1550: goes on on another screen and beside a map run | `journey-clock`, "a journey and a map run pass beside each other…" |
| D-1550: one journey and one map run at a time | `tests/sim/journey-beside`; `journey-page`, "while a journey stands the button is off…" |
| D-1550: stands under „Pauza”, while the game is closed, from a discovery | `journey-clock`, "the screen of a journey that stands…"; `journey-screen`, "after a load…"; `tests/sim/journey-run`, "a discovery enters…" |
| D-1550: a sign on every screen | `journey-links`, "every screen but the journey's own…" and "the link says what the journey does…" |
| D-1550: a tab not visible; a fight | `journey-clock`, one test each |
| D-283: goes on at leaving; the question and the animation; neither the player nor a discovery; after „Rozumiem” | `journey-screen`, "leaving the screen lets…", "leaving under the question…", "a journey the player paused…", "the animation of the pick that a hint plays…" |
| D-242: loops before the map run for the last use | `clock`, "in a reading that ends an earning loop's map run in a death…" |
| D-242: the map run before the journey | `journey-clock`, "of two deaths of one reading…" and "the use of the resurrection that a map solved…" |
| D-242: the clock of the returns from the moment of the death (sentence shortened) | `catch-up-death-moment`; `tests/sim/catch-up`. What was unchecked before stays named |
| D-250: pause, discovery and end, both ways | `journey-clock`, "a discovery, a pause and an end…" and "a return off the screen…"; `journey-screen`, "„Jak Ala wybiera” plays on the journey…" |
| D-118: the outing of the discovery stops, the other does not | `journey-clock`, "a discovery, a pause and an end…" |
| D-118: the loops and the camp go on | unchecked, named in *Verification* |
| D-1472: the five things the sign tells; the last three until the three buttons | `journey-links`, "the link says…", "the sign of a waiting journey stands…" |
| D-1472: a row of its own under the bar | `journey-links`, "a waiting journey has its link under the bar…" |
| D-1472: the row at the top edge, and what else is held there under it | the stylesheet's rules in `journey-links`, "what sticks to the top…"; in a page that is laid out unchecked, named in *Verification* |
| D-1193: the bar at the foot of the row; the row in both layouts | `tutorial-step`, the two tests of what sticks over the element |
| D-1193: no bar on a computer; the choice among scrolls | unchecked, named in *Verification* as before |
| D-1551: the row comes, both kinds of step; otherwise no scroll | `tutorial-step`, "a step scrolls the page again…" |

The pairs of examples of D-118, D-242, D-250 and D-1193 stand only for parts no test holds.

## Checks

| Check | Result |
|---|---|
| `npm run build` | exit 0 |
| `rule-return`, before the code | exit 1, the new test, as meant |
| `rule-return`, `rule-list*`, `journey-links`, `journey-clock` | exit 0, 57 pass |
| `rule-fault-both` (D-811, the other user of the measure) | exit 0 |
| `foundation_check.py`, `check_instructions.py` | 0 errors, 0 warnings |
| ESLint, Prettier on the changed files | exit 0 |

Not run: the full gate, whole directories, `tests/quality`, a browser.

## Choices

- The fault was corrected here and not only reported, since the change itself caused it and it is one function.

## Left as it is

- The code of `signMoved` scrolls also when the row leaves, which D-1551 no longer says; the second round allowed it.
- M-5 of the review, outside the task.

## Searches

Searched `foundations`, `guidelines`, `src`, `tests`, the skills and `README.md` for the old behaviour of a journey (on its screen only, pausing on leaving, no sign, all time stopping at a discovery), for D-21, D-118, D-212, D-242, D-250, D-283 and D-1472 where they are cited, and for what sticks to the top of the window. Beside the above nothing states the old behaviour; what remains stands in *Rationale* and *Rejected*. None unclear.

## Unread material

The decisions the search found were read in their binding sentences, D-504 and D-276 in part of their *Rationale*. `foundations/invariants.md` was searched, not read whole.
