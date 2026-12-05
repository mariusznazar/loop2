# Planner repair report — samouczek

- **Status:** done with concerns. The concerns of `reports/planner-report.md` still stand; this repair adds none.
- **Plan:** `.runs/task-cycles/samouczek/plan.md`, still 20 slices
- **Size report:** `.runs/task-cycles/samouczek/plan-size.md`. I ran `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/samouczek/plan.md` again and it exited 0, every slice fitting. Slice 8 now reads 109 618 tokens, up from 107 854, because it now reads `src/browser/view/now-lines.ts`. The script does not count a slice's own section, and the *Goals* of Slices 5–14 grew by the choices they now quote word for word.

I hold none of the five points wrong. Each one is repaired below.

## 1. The second place of hint 7

The point is right: *To do* 4 runs the moment „od chwili, gdy gracz wybierze w nim czynność … aż okno zamknie”, and the plan had it stand only while the action chosen was one of the three.

- **New Choice C19:**
  - The second place begins at the player's pick of crafting, lighting or feeding the campfire, whatever its target, in an open window of a rule, on either screen, once the hints have been brought back and hint 7 is not shown.
  - A window opened on a rule that already holds one of those actions is no pick.
  - Once begun, the hint stands until the window closes (by „✕”, Escape, a deletion of its rule or the question of D-173), whatever the player picks after.
  - The window moving to another rule ends nothing, and neither does the player leaving the screen with the window open.
- **Tracker:** it gets `began(id)` and `ended(id)`. The `ruleWindowAction` fact is gone.
- **Slices changed:**
  - Slice 1 quotes C19 in place of „while the action chosen is …”.
  - Slice 7 tests that hint 7 stands on after another action is picked, that it starts only at a pick and only after the hints come back, and that it is marked shown at `ended`.
  - Slice 8 makes this.
  - Slice 11 tests `began` at the pick, the hint after another pick, `ended` at „✕”, Escape and deletion but not at a move to another rule, and no hint in a window opened on such a rule.
  - Slice 12 makes this and walks it.
- **Other rows:** the *Coverage* row of *To do* 4 cites C19. Choice C12 was kept, since it gives places only.

## 2. The start of hint 3

The point is right. The table of question 1 starts hint 3 at „Postać czeka, a kopia programu nie ma żadnej reguły” and ends it at „Kopia dostaje pierwszą regułę”.

- **New Choice C20:**
  - Hint 3 begins in a manual map run that has not ended, while the character waits as „Teraz” writes it („Czeka — żadna reguła nie pasuje”, `WAIT_TEXT` of `src/browser/view/now-lines.ts`) and the copy holds no rule.
  - Once begun, it lasts until the copy's first rule or the end of the run, also through minutes of an attack.
- **Slices changed:**
  - In Slice 7, `momentHolds` gives for hint 3 the start alone and holds that it is false in a minute of an attack. The tracker holds that the moment lasts once begun.
  - Slice 8 makes this and reads `now-lines.ts`.
  - Slice 9 states its first-minute case with the character waiting and quotes C20.

## 3. What ends a moment

The point is right: *To do* 3 says „gracz, który zszedł z ekranu jej miejsca i wrócił, widzi ją znowu”, and *To do* 1 ends hint 1 at the „Wejdź” of any character on any map.

- **New Choice C21:**
  - A moment ends only by the event the task names for it. Leaving the screen of its place only stops its frame being drawn.
  - The moments of 2, 4, 6, 7 at the band and 8 are states of the game, which `observe()` reads after each result.
  - The moments of 3 and 5 begin at a state and last in the tracker's page memory until their end.
  - The moment of 1 begins when a card of an open map with a character is drawn (`standing({ mapCard: true })`). It ends only at the next „Wejdź”: the store's `send` tells the tracker `sent()`. This holds also after the hints are brought back, when characters entered maps before.
  - The second place of 7 runs from `began` to `ended`.
  - A reload empties the page memory, and a hint not yet counted stands again at the next start of its moment.
- **Interface:**
  - `momentHolds(id, state)` now gives only the part of a moment the game state holds.
  - `standing(facts)` takes `{ mapCard }` and gives each hint with its place.
  - The tracker gains `began`, `ended` and `sent`.
- **Slices changed:**
  - Slice 7 states the rule word for word. Its cases hold that a left place marks nothing and the hint stands again, that hint 1 is marked at `sent()` and not on leaving Mapy, including after `restoreHints` in a game with earlier map runs, and that hint 3 lasts through an attack.
  - In Slice 8, the store also calls `sent()` from its `send`.
  - Slices 9 and 10 cover a screen left and found again.
  - Slices 13a and 14 cover hint 1 again after leaving Mapy, gone only after the next „Wejdź”.
- **Other rows:** the *Coverage* rows of *To do* 1 and *To do* 3 cite C21.

## 4. The stack of the column of the program while a window of a rule stands

The point is right: Choice C14's words „the window of a rule included” left this open.

- **New Choice C18:**
  - The window of a rule lies over the stack, not under it, and hides the parts of the frames beneath it.
  - The controls of a frame whose boxes lie under the window's box are out of reach while the window stands, and a frame takes nothing inside the window out of reach.
  - A frame counts as having stood only while some part of its box lies outside the window's box, so a frame covered whole through its moment spends nothing (*To do* 3).
  - When the window closes, the stack stands whole again.
- **Why not the other way:** „+ reguła” opens the window under the new first rule, right under the stack's place, at the very moment hint 8 begins. A stack over the window would cover the window's header with its „✕” and the cells the player is about to pick.
- **Choice C14:** now covers a frame's own area alone and points to C18.
- **Slices changed:**
  - `ReactHints` gains `over`, the layer lying over the stack.
  - Slice 1 writes C18 into the styleguide's rule.
  - Slice 5 tests that nothing inside `over` is taken out of reach, that „✕” under `over` is, and that `onShown` waits until part of a frame lies outside `over`.
  - Slice 6 makes this.
  - Slice 11 tests it after „+ reguła”.
  - In Slice 12, the panel gives the open window as `over`, and the walk covers it.
- **Other rows:** the *Coverage* rows of *To do* 1 and *To do* 3 cite C18.

## 5. The class of Slice 7

The model of Slice 7 is now `same`, for the reason the orchestrator gives: its cases define when a hint counts as shown, so a case worded wrongly loses a hint for good in the code written to it.

## Working copies

None was made.

**Unread material:** none beyond what `reports/planner-report.md` lists.

**Searches not found or unclear:**
- Whether the windows of a rule survive leaving their screen: both `src/browser/view/run-entry.ts` and `src/browser/view/programs-entry.ts` have `lives: "always"`, so I read the windows as surviving, and C19 rests on that reading. I did not confirm it against the code of the windows themselves.
