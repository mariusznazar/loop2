# Probe: another action plays a movement of gathering and the test passes

In a build of the head commit (worktree `.runs/review-whole/head`, `node scripts/build.mjs`), two plays were
added to the table `PLAYS` of `dist/browser/sim/data/movements.js`:

    sed -i 's/export const PLAYS = {/export const PLAYS = {\n    craft: { movements: "stand", targets: { bandage: { movements: "gatherMoss" } } },\n    drop: { movements: { way: "gatherHerb", place: "stand" } },/' dist/browser/sim/data/movements.js
    node --test tests/view/gathering-movements.test.mjs

„Wytwórz — Opatrunek” then plays the movement of moss and „Wyrzuć” the movement of the herb on its way.
Result: pass 4, fail 0. The test of the invariant `scene-picture-coverage`, "every resource is gathered in a
movement of its own, which no other resource and no other action plays", stays green.
