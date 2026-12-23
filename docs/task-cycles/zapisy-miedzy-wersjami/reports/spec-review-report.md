FAIL

# Review of the spec — zapisy-miedzy-wersjami

Eight findings, the heaviest first. 1 to 4 change behaviour the task or the foundation fixes; 5 to 8 are places where the builder would have to guess, or would leave the foundation saying something untrue. The four chosen ways themselves (the gone part, the rows with a register, the reader beside the strict load, the marked save) fit the task and the code, and I report nothing against them as choices. All findings come from reading; nothing was run.

## Findings

### 1. A document value can make the reader throw: sums and counters that leave the safe integers

- **Spec:** *Constraints* ("The reader throws for no value a document can hold"), *The last gate* ("A refusal there is a defect of the reader's code, so it is thrown"), *Choices, hints, pace, counters* ("the larger of the document's and one above the greatest number in use"), *The closing of outings*, *Rows* ("counts of an item and pieces add up"), *When the reader makes one* ("two of one name … with the counts added").
- **Task:** acceptance criterion 5, "Żadna wartość, jaką może zawierać stary dokument, nie powoduje wyjątku".
- **What goes wrong:** every single value passes its own check, but the reader then adds. The strict load takes only safe integers (`integer`, `count`, `identity` in `src/browser/sim/saved-game.ts`), so the last gate refuses the result and the spec turns that refusal into a thrown error.
  - A character with practice 1 in a skill, and a loop whose waiting practice in that skill is 9007199254740991. The strict load of its own version admits each number. Paid together they are 9007199254740992.
  - A character, or a program, numbered 9007199254740991. The number is readable and not repeated, so the rules keep it, and the counter must then be 9007199254740992.
  - Two trip positions of one gone name, or two items merged by a *became* row, with counts near the bound.
- **Consequence:** the account cannot open its game until a fix is deployed, for a value in the document, which is exactly what the criterion excludes. The builder has no rule for it: cap the sum, or treat the value as unreadable and name it.
- **Needed:** one rule for a sum and for a number whose successor is no safe integer, and these inputs among the tests.

### 2. The unsaved changes of the copy in a manual map run are lost without a word

- **Spec:** *The closing of outings*, last bullet: "the copy of the program in the run … [is] not carried". The carrying report has no entry for it, and the reset's „Mapy” and „Postacie” do not mention it.
- **Against:**
  - Task point 4 lists what is lost at the end of an outing: "Przepada wprawa z trwającej wyprawy ręcznej i czas pętli od ostatniego zapisu". The copy's edits are not on that list. The same point says an ended outing closes "jak „Zakończ”", and D-173 makes „Zakończ” ask „Zapisać, odrzucić, wrócić?” when the copy has unsaved changes.
  - The spec's own *Intent*: the player "loses only what the new version does not understand, and reads what that was".
- **Why it matters:** the copy is saved in the document (`run.copy.program` beside `run.copy.base`), and a player edits it during a map run, or on the screen after a death, before saving it into the program. That is program work, the thing the task exists to protect. A copy whose program was deleted (`programId: null`) exists nowhere else.
- **Needed:** the spec decides what happens to a copy that differs from its base, for carrying and for the closing by „Mapy” (and says what the window tells for „Postacie”): saved as a new program under a free name, saved into its program, or lost and named. The wrong guess loses work silently. Since the task is silent on it, this may be a question for the human.

### 3. The restore can end in a false conflict, because the old game's saver goes on between step 1 and step 3

- **Spec:** choice 4, steps 1 to 3: "the page builds the game on the revision step 1 answered".
- **Code:** after the save before a logout is answered `saved`, the saver goes on: "later moments and checks still send" (`src/browser/view/game-saver.ts`). "The game takes no command" stops the player's acts, not the clock: `take` in `src/browser/view/state-store.ts` calls `saver.moment()` when a manual map run ends or a loop's map run ends, the 30-second check runs while a manual map run passes, and a hidden page sends too.
- **What goes wrong:** any such save during the `GET /api/previous-saved-game` raises the stored revision. Step 3, based on the revision of step 1, is then refused as a conflict: the restore fails and the player reads „Gra została zapisana w innej przeglądarce”, which is untrue. If that save is still in flight when step 3 goes, the order of the two decides.
- **Needed:** say that the clock and the saver stand still from the answer of step 1 until the act ends or fails, and start again on a failure; or that step 3 waits for a save in flight and takes the saver's latest revision.

### 4. The reason of a gone part contradicts D-308, which the spec does not list

- **Spec:** choice 1, *Reason*: „nie działa w tej wersji: {name}” stands "on the rule and on a group with such a condition", "in a map run and outside one".
- **D-308:** a rule group whose condition lies outside the repertoire counts as one whose condition does not hold, and every rule of a group whose condition does not hold "shows dark, with no reason". The code does this: `judgeProgram` in `src/browser/sim/program.ts` gives such rules `unmet` with a null reason, and a group has no reason at all.
- **What the builder must guess:**
  - Does a rule with a gone part show its reason when its group's condition does not hold now? By the spec yes, by D-308 no.
  - Which bar has a group with a gone part in its condition: dark, as D-308 gives, now with a reason beside it, or amber?
  - Do the other rules of that group say anything?
- **Needed:** the answers, and D-308 among the changed decisions, or a wording of the reason that stays within it.

### 5. A partial reset writes no business event, against the list the product promises

- **Spec:** choice 4 keeps the event `saved-game-reset` for „Wszystko” and gives that as a reason to keep the route. It does not say what a partial reset logs.
- **Foundation:** D-252 with `guidelines/coding.md`, *Logging scope*, names the event "poprzedni zapis odłożony przez reset gry (`saved-game-reset`)", and *Business events* says each listed event leaves a line. After the change a partial reset is a reset that puts the previous save aside, and the server cannot tell it from a save after a refused load.
- **Needed:** state that the event covers the whole reset alone and correct the list's line in `guidelines/coding.md`. The spec names that file only for "the examples and lists that name the reader of previous programs".

### 6. After a swap, a remembered judging of one game can stand beside a character of the other

- **Spec:** a partial reset keeps the moment of making and the counters; a strictly loaded restored game "keeps its moment of making, so its old judgings count again where they still fit (D-441)".
- **What goes wrong:** the present game and the previous one then share one moment of making, and each hands out its own next numbers. Example: the next character number is 4; the player resets „Postacie” and creates character 4; restores the old game and creates a different character 4 there, judges it; restores back. Both characters 4 have generation 1 and no judging resets, the program and its content are the same, so the badge of one stands beside the other.
- **Foundation:** D-441 rests on "a program or a character made later cannot meet a value of the number it takes", which the swap makes untrue. The spec does not list D-441 as changed.
- **Needed:** for example, the restored game removes the remembered values of its game at opening, as after a conflict (D-441), or takes a new moment of making. The task's default covers only the partial reset itself, not the swap.

### 7. What a restore does when the reader's code throws is not said

- **Spec:** step 2 of the restore lists no previous save, a failed fetch and an unreadable or unsupported version. It does not list the thrown error of *The last gate*.
- **Why the answer matters:** the opening of a save, which the restore uses, today answers an error of the code by leaving the game and showing „Nie udało się wczytać gry. Spróbuj ponownie.” (`startFrom` and `loadFailed` in `src/browser/view/app.ts`). Reused as it is, that takes the player's good present game off the screen; left uncaught, it stops the page under D-323.
- **Needed:** one line: the present game stays and goes on, one sentence says so, and the page writes the console line of a load failure.

### 8. The list of decisions to correct is incomplete

The spec presents its list as the sentences elsewhere that need a correction. Missing, besides D-308 (finding 4), D-441 (finding 6) and D-252's list (finding 5):

- **D-169** — "a program that the pull of D-401 appends keeps its name where the list holds no program of that name…". The pull disappears, and the spec itself relies on this numbering for carried programs.
- **D-118** — everything but the start "enters the Understanding only when discovered in play", and **D-195** — a tree enters "in the game minute in which the player discovers the first action grown by that skill". Carrying now adds entries and trees outside play (settlement 6).

Left as they are, they contradict the new decisions of the same change.

## Checked, with no finding

- The task's points 1 to 12 against the spec: apart from finding 2, none is dropped or changed.
- The mark `afterRefusedLoad` moves the stored save whatever the versions, in the transaction of the write (`writeSavedGame` in `src/server/database.ts`), so the swap works as described when step 3 is accepted.
- `checkProgram` gets the program before the edit at all three edits of a program or a copy, and saving or discarding a copy does not go through it, so the rule for editing a gone part can be built as written.
- A condition without `kind` is read today as a list, so the one-field shape can be told apart.
- Every resource of the data has an item of the same identifier, as the rows of old names assume.
- That a full reset now fails when the present game is too large to save is a cost the spec states openly. The human may want to know it: the sentence of a too large save (D-208) then remains the only way out.

## Reaches

Beyond what the handoff names:

- `foundations/decisions.md`, by identifier: D-204, D-425 and D-435 whole, because the spec rests on them; D-169 except the end of its rationale and its rejected ways; the rule text alone, without rationale, of D-44, D-97, D-118, D-120, D-167, D-173, D-181, D-190, D-195, D-207, D-208, D-214, D-252, D-280, D-308, D-323, D-440, D-442, D-443, D-455, D-463, D-489, D-491, D-507, D-514, D-532, D-541 and D-543, to judge the *Foundation entries* list and the behaviour the spec touches.
- `foundations/invariants.md`: `content-identifiers`, named by the spec. `foundations/glossary.md`: a search for the previous save.
- Code read to check the spec's claims: in `src/browser/sim/` `saved-game.ts`, `previous-programs.ts`, `program-check.ts`, `programs.ts`, `loop.ts`, `gear.ts`, `trip.ts`, `solving.ts`, `resurrection.ts`, `run-end.ts`, `skills.ts`, `knowledge-seen.ts` whole; `game.ts`, `understanding.ts`, `program.ts`, `types.ts` in part; `data/conditions.ts`, `data/revelations.ts`, `data/resources.ts`. In `src/browser/view/` `game-saver.ts`, `programs-reset.ts`, `page-game-acts.ts`, `app.ts` whole; `state-store.ts`, `clock.ts`, `judging-cache.ts` in part. In `src/server/database.ts` the save and the reset.
- Commit `0b7b33d4`, the raise to version 25, for the difference between versions 24 and 25.

**Unread material:** none

**Searches not found or unclear:**

- The handoff file `reports/spec-review-handoff.md` was empty at the first read, because it was still being written when the reviewer was dispatched; a second read moments later gave its whole text.

## Working copies

None was made; `.runs/spec-review/` was not created, so nothing was left to remove.
