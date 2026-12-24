# Findings of the review of Slice 11 (the reviewer's words; blocking only)


### Critical

None.

### Important (blocking)

**1. The load refuses a warm meal longer than 60 minutes, which is a limit of the game's balance data and not the range of a number.**

- Place: `src/browser/sim/saved-game.ts`, `WARM_MEAL_MOST_MINUTES` and `warmMeal()` (`if (minutesLeft > WARM_MEAL_MOST_MINUTES) refuse();`); the refusal of 61 is fixed by `tests/sim/saved-game-meal.test.mjs` (second test of each place).
- What is wrong: a well-formed state `{ minutesLeft: 61 }` is refused. The 60 minutes are the duration of the meal (D-58), a number the game holds in its data (D-18; Slice 12 adds the effect "warm meal" with 50 % and 60 minutes to the data). D-386: the load compares no state with a limit of the balance data. D-213: the load loads a well-formed state that today's rules and data would not make, and "a new refusal of a well-formed game state that the load gains with no change of this decision" is named under *violates*; its tests list an Otulina beyond what the skills give as loading. `guidelines/coding-saved-game.md`, "Odmowa zamiast wyjątku", *Bad*: "odmawia dobrze zbudowanemu dokumentowi za liczbę ponad limitem z danych". The range a number has by its type is what that section means (insulation 0 to 100 percent); 60 minutes is no such range. The task says the minutes come back "jak minuty Otuliny", and those have no upper bound (probe: an Otulina of 100000 minutes loads, a meal of 61 does not).
- Why it matters: the constant is a second copy of a number the data will hold, and nothing ties the two. The task names the meal's duration as the first number to tune after play (`task.md`, point 9). Raised in the data above 60 with this constant forgotten, the game writes saves its own load refuses; the reader then ends every map run and loop of that player (D-213, D-546) - the loss D-386 exists to prevent. Lowered and raised again is harmless only while the constant happens to stay above. The author's report names this cost itself; a rationale there does not lower the grade. The plan's *Goal* asks for the refusal of 61: a defect the plan mandates is still a finding.
- Evidence: the lines above; probe `reports/review-11-probe.mjs` with its output `reports/review-11-probe.txt` (`meal61 shape`, `meal90 shape`, `manual otulina 100000 true`).
- Fix I recommend: read `minutesLeft` with `identity` alone, delete the constant, say in the test that 61 (and a far larger number) loads as it stands, drop "from 1 to 60" as a promise of the load from the comments (the game's own functions may keep to it), and correct the *Goal* of Slice 11 in the plan. Keeping the refusal instead takes a changed D-213 and D-386, which I do not recommend: it gains nothing, since the simulation only counts the minutes down.
- Contradiction: yes - D-213 and D-386

### Minor

None.

