# Findings to fix — review of the return step (head `880d23d6`)

In the reviewer's words.

## Blocking

### I1. D-600 no longer holds the part "a change that brings a new kind of drawing of the scene adds it to the page" where the new drawing brings no new picture

- **Place:** `foundations/decisions.md`, D-600, *Verification*; the lines `decision:` at `tests/view/drawings-list.test.mjs:60` and `:307`.
- **What is wrong:** the step took out of the pair "a change that brings a new kind of drawing of the scene also putting it on the page" and "a new kind of drawing of the scene left off the page", saying in the new clause `tests:` that "every picture the scene loads, and whatever the data add, standing on the page's list" is held. The tests hold less. One compares the set of picture files the scene loads with the files on the page. The other adds an entry to a table that `GAME_DRAWINGS` already names. A new background, state or other drawing made of pictures already on the page, kept in data the page's list does not name, passes both.
- **Why it matters:** this is the part of the sentence that needs a person or an agent to look (row 2 of *Settlements to record*; task, *To do* 13), and the case is near: the approved wording for D-314 in the task says "maps of one kind share its landscape in a layout of their own", so new landscapes with the same tree pictures are planned. With the pair gone and the clause claiming "whatever the data add", an agent comparing a later change with D-600 is told that a test covers it. The foundation step gave this part its pair, so WAY-419 grades its loss Important.
- **Evidence:** `review-return-probe.diff` beside this report, applied to `880d23d6`: a landscape `SCENE_GLADE` with the forest's pictures, drawn by `scene-host.ts` and absent from the page. `npm run build` exit 0; the four files `tests/view/drawings-*.test.mjs` 61 of 61 pass. (`tests/view/scene-host.test.mjs`, not run on the probe, compares the landscape drawn with the forest; it says nothing of the page.) Control: a new file added to `SCENE_PICTURES` and not to the page fails "every picture the scene loads is on the list".
- **Fix:** put the part back into the pair, narrowed to what no test holds, for example complies "a new landscape or a new state of a thing, drawn from pictures the page already shows, also put on the page", violates the same left off it; and narrow the clause to "every picture file the scene loads, and an entry added to a table of the data the page reads, standing on the page's list".

Contradiction: no
