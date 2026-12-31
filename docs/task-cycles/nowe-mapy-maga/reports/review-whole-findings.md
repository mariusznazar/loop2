# Findings of the review of the whole change (reviewed head fa0839a37)

## Important

### I1 — Part of the binding sentence of D-1340 is neither tested nor named as unchecked (blocking, within the task)

- **Place:** `foundations/decisions.md:17273`, the entry D-1340, its sentence "…and it may suppress others of its own, which neither its land nor a journey takes over", and its `- **Verification:** none`.
- **What is wrong:** three parts of the sentence are held by `tests/sim/land-bounds.test.mjs`: a map suppresses every skill of its land, it may suppress more, and its land does not take those over. The fourth, that a journey does not take them over, has no invariant and no test, and *Verification* does not say so. `git grep suppress -- 'src/browser/sim/journey*'` finds nothing: the code of a journey handles no suppressed skill yet, so no test could hold the part today. The two `decision: D-1340` lines in `tests/sim/land-bounds.test.mjs` quote the whole sentence, so they read as if they held it.
- **Why it matters:** the change that lets a journey suppress skills could copy them from a map, against D-1340, with every test green and nothing telling its reviewer. WAY-419 grades this Important. D-1161, the entry D-1340 derives from, names its own unchecked part about journeys.
- **Evidence:** the search above; the mutation in `reports/probes/review-land-suppresses-mutation.txt` shows that the land part is held (the four combat spells added to the land Pustkowie turn the test red).
- **Smallest fix:** name the part in *Verification*, with a pair of examples in the form D-1161 uses.

## Minor

All four are within the task.

### M1 — The skill for the scene still says what was true before the new maps

- **Place:** `.claude/skills/loop2-scene-art/SKILL.md:620-627` and the list of files of the map rows under "Where they stand" (lines 578-582), and the same in `.agents/skills/loop2-scene-art/SKILL.md`.
- **What is wrong:** it says that `slope1` to `slope11` each belong to a map, lists the pairs of time and weather that the maps of Zbocze take and ends "every other pair is free". `slope12` and the pair `dusk` with `blizzard` are now taken by Zbocze — zamieć. The list of files of the map rows lacks `map-rows-mage.ts`.
- **Why it matters:** the author of the next map of Zbocze is told that a taken pair is free. `tests/sim/map-landscapes.test.mjs` (D-621) would catch it, so the cost is a wasted round; hence Minor. The author's report says "No other place found". Commit 907a54de5 updated this same passage for Zbocze — hala.
- **Evidence:** the lines named; `src/browser/sim/data/map-rows-mage.ts`, the row `slopeBlizzard`.

### M2 — A comment says a weapon costs no nature energy

- **Place:** `src/browser/sim/data/map-rows-mage.ts:11-12`, "so spells alone do not carry the fights, and a weapon, which costs none, does".
- **What is wrong:** since D-1260 a mage pays nature energy for a strike: `src/browser/sim/data/actions.ts:561`, `fightCost: { stamina: 40, natureEnergy: 4 }`. The sentence comes from the task, written before the new combat. The comment over `forestHuntSword` in `tests/sim/reference-programs.mjs` says it rightly: a strike costs less than a spell.
- **Why it matters:** the comment is the stated reason for the numbers of Las — naganka, and it contradicts the rules of the game and the other comment.

### M3 — A comment on the sword fight claims what the author's own measurement contradicts

- **Place:** `tests/sim/reference-programs.mjs`, the comment over `SWORD_FIGHT`: "It strikes into the defence of a bear too: the blow that answers takes less than one more round of the fight would."
- **What is wrong:** one more rule, a dodge while the bear prepares its defence, solves more of Las — trzy niedźwiedzie: 94 % against 91 % on the seeds 1-100, 94 % against 89 % on 1-500, with less damage taken (90 against 109 on average). I ran the author's `bears.mjs` again and got these numbers.
- **Why it matters:** the reason given for the rule is not true on the one map where it applies. Correct the comment; the program itself may stay, since nothing requires the best one.

### M4 — The walk left the text after a solving unread

- **Place:** `reports/author-report.md`, the walk, the row "The text after a solving".
- **What is wrong:** To do 7 asks for that text, and the walk read only that the window opens. I read the five texts in the data: they follow the form of the older maps ("Las — naganka rozwiązany", "Zbocze — zamieć rozwiązane"). Nothing wrong is known in them; only the look at the screen is missing.

