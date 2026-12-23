# Findings of the review of the whole change (c7bb6455..4e59e2ff)

In the reviewer's words. The two Important findings block; the Minor findings below them are within the task and are fixed too.

## Important

### I-1. The doc comment of `endLoopRun` still gives the old order of the gear and the loot

- **Place:** `src/browser/sim/loop.ts:443-445`
- **Slice:** none
- **What is wrong:** the comment says "At every end the gear of the map run is merged into the character's slot by slot (`teamAtRunEnd`, D-460), after the loot of a completion". The change reversed this order.
- **Why it matters:** the comment is the contract of the exported function. It contradicts the function's own body and the decision it cites. A later author who trusts it restores the loss of gear this task removes.
- **Evidence:** in the same file `takeEnd` says "The gear's merge first, then the loot into the room it left (D-460)" and calls `teamAtRunEnd` before `depositTrip`. The changed D-460 says "these pieces go into the chest first, and the loot takes only the room they leave".
- **Fix:** say that the merge comes before the loot of a completion.
- Contradiction: yes — D-460, row 7 of Settlements

### I-2. `guidelines/testing.md` still lets the browser tests return as soon as their condition is met

- **Place:** `guidelines/testing.md:460` and `:461` (section "Not tested on purpose"); `:66` points at the same condition
- **Slice:** none
- **What is wrong:** the two bullets give the return conditions of D-75 and D-88 with no word of the new limit: the return waits for the end of the craftsman's project, also where a condition is already met.
- **Why it matters:** the same section tells the author and the reviewer to check the return condition at every change (D-89). They read the guideline, find a condition met and raise the return again, which row 12 of Settlements was made to stop. The change edits this file and leaves it stating both decisions more broadly than they now read.
- **Evidence:** line 460 reads "powrót przy błędzie krytycznej ścieżki niewykrytym przez mniejsze testy albo istotnym koszcie powtarzanego sprawdzania ręcznego"; line 461 reads "powrót przy usterce niewykrytej przez ręczny model dokumentu …". The changed D-75 adds "The return waits for the end of the project that brings the craftsman … also where a condition of the return is already met", and D-88 adds the same for "either return".
- **Fix:** add the limit to both bullets. The author's report does not list this place among those searched.
- Contradiction: yes — D-75 and D-88, row 12 of Settlements

## Minor (within the task)

### M-1. The new sentence of D-102 claims more than the server does

- **Place:** `foundations/decisions.md:2766`; quoted in `tests/http.test.mjs:1244`, `:1297`, `:1366`, `:1450`
- **What is wrong:** "Every refusal of an attempt reads „Za dużo prób…”, but for a registration that the account limit … refuses". Taken literally it covers a wrong password (401, D-100), a blocked account (403, D-139) and a taken address (409), which each have their own sentence. The old text spoke of "a limited player".
- **Why Minor:** the question of the entry is the attempt limits, so a reader in context is not misled, and the code is right.
- **Fix:** "Every refusal by a limit, or by the busy check of passwords, reads …", with the four quotations.

### M-2. No test holds the form „pękło”

- **Place:** `src/browser/view/combat-line.ts:36`
- **What is wrong:** with `neuter: "pękło"` changed to `"pękł"` and the code built again, all 3110 tests of `tests/view/*.test.mjs` pass. D-340 names the four forms; the tests hold the masculine, the feminine and the plural.
- **Why Minor:** the two neuter items of `items.ts`, the bear fur and the leather carrier, are no weapons, so no player can see this form today.
- **Fix:** one more assertion beside that of „Nogawice z włókna pękły” in `tests/view/gear-words.test.mjs`.

### M-3. Two doc comments stand over one helper of a test

- **Place:** `tests/sim/data.test.mjs:22-26`
- **What is wrong:** the old comment ("A row of the data without its description…") stayed above the new one over `withoutPinnedWords` and no longer describes it fully.
- **Fix:** delete the old comment.

