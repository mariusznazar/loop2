FAIL b22ce4875daea29411c76853333ca650c5fb11b3

Review of the return step, range `d82299d2..b22ce487`. The pin `.the-way` stands on `41f4444b`, as recorded. 3 blocking findings, 1 Minor, 0 out of scope.

## Critical

None.

## Important

### 1. D-271 says a test checks the colour of the specks of light; none does

- **Place:** `foundations/decisions.md:5655-5659`, *Verification* of D-271, written in this step: "No invariant and no test checks … that the colour of an effect other than the frost and the specks of light stands out from the ground."
- **What is wrong:** the sentence takes the specks out of the unchecked part, so a reader learns that a test holds their colour. The tests on the specks hold where they rise (`tests/view/scene-picture.test.mjs:1649`), their timing, and that the tokens are read (`scene-look.test.mjs`, with made-up colours). None compares the colour with the ground. The clause `tests:` that the step removed spoke only of "the specks of light rising over the open ground of the clearing alone", and the field before the step named "the colours of the effects" as unchecked. So the step made the entry say less than was true before.
- **Why it matters:** *Verification* is where an agent learns which part no run checks. Specks that cannot be seen on snow would pass every test, and the entry would tell the agent not to look. The entry also contradicts itself: its *violates* example still holds "a speck in a colour that does not stand out from the ground it rises over", and a pair stands only for an unchecked part. The content of an entry the step writes does not agree with the tests (WAY-263, WAY-364, WAY-419).
- **Evidence:** in a copy of the head I set `--scene-speck-light` and `--scene-speck-dark` of `src/browser/tokens.css` both to `#bccae5`, the colour of the forest's snow without a tint. The build passed, and of the 2532 tests of the selected files, which hold every test file of `tests/view` and of the top of `tests/` that names a speck, the look of the scene or D-271, none failed for it. The three that failed belong to the other change of the same run (finding 2).
- **Fix:** name the specks' colour among the unchecked: "that the colour of an effect other than the frost stands out from the ground".

### 2. The test that holds the three forests still orders their removal, and D-601 says no test checks that they stay

- **Places:** `tests/view/forest-variants.test.mjs:1-4`; `foundations/decisions.md:6178`, *Verification* of D-601, written in this step.
- **What is wrong, the header of the test:** it says "The three forests of the game's own that wait for the human's choice (D-601) … The change that brings the chosen one into the game removes the variants and this file." The human decided: "na mapie Las zostaje obecny las, a warianty lasu a, b i c zachowaj na przyszłe mapy", and D-601 now says that the three stay. `assets/sprite-variants/README.md:7` says it rightly ("wait for no choice"). The return step has to correct every place that states as today's what the change altered, a comment included (WAY-420); its report says no stale statement was found.
- **What is wrong, the entry:** D-601 says "No invariant and no test checks … that the three variants of the forest stay". This very file checks it. It has no line `decision:`, so by the template the part reads as unchecked until the line is added. The step added such lines to three tests of D-720 for this same reason and missed this one. The report's table repeats "the forests a, b and c stay: unchecked".
- **Why it matters:** the comment cites D-601 for the opposite of what D-601 says, at the one place a person removing the variants would meet, since that test then fails. It tells them to delete the test too, and the exception the human asked for goes without a sound.
- **Evidence:** in the copy I removed `assets/sprite-variants/landscapes/forest/b`. Three tests failed, all of this file: "the variant b of the forest has a picture of every tree", "the variant b keeps the rules of a layout …", "no tree of a variant is a picture of the present forest or of another variant".
- **Fix:** rewrite the header by D-601; put at the test of the pictures the line `decision: D-601 "The variants `a`, `b` and `c` of the forest are the exception: …"`; take "that the three variants of the forest stay" out of *Verification*, and with it the example on removing them from the pair.

### 3. D-601 does not name as unchecked that Las keeps its present forest

- **Place:** `foundations/decisions.md:6173` (binding sentence, new in this change) and `:6178` (*Verification*).
- **What is wrong:** the sentence has two parts: Las keeps its present forest, and the three variants stay. The author's report lists the first as unchecked, but *Verification* does not name it. What it does name, "that the present drawing stays until the human chooses", is the general rule and does not cover it: here the human has chosen, and the present forest stays for good. No *violates* example covers it either.
- **Why it matters:** it is the human's own decision about what a player sees on Las. A part of a new binding sentence with no invariant, no test under a line `decision:` and no mention that it is unchecked is Important (WAY-419).
- **Evidence:** a search of `tests/` for a line `decision: D-601` finds none. `scene-landscape.test.mjs` compares the forest with the data's own table and does not pin its files. The last test of `forest-variants.test.mjs` would catch a variant's tree copied over a present one while the variants stay, but it has no line and does not say so.
- **Fix:** either a line `decision:` at a test that holds the part, or its words in *Verification*, such as "that Las keeps its present forest", with an example of the breach.

## Minor

### 4. The pair of D-271 still holds an example of what a test holds

- **Place:** `foundations/decisions.md:5668`, *complies*: "the smaller flame of the campfire a sprite file made from the frames of the full one with pixels of its flame alone taken away".
- **What is wrong:** `tests/view/scene-picture.test.mjs:1153` holds exactly this. The step removed the examples about pixels alone for this reason, and a pair carries only the unchecked part. Nobody is misled into a wrong change by it, so it is Minor.

## What was compared and holds

- **D-373:** the tests with its lines hold the moment of 20 minutes, the full flame's stones, frames, colours, size, place and beat, and the extinguished fire. The part named as unchecked is the right one.
- **D-720:** the three added lines stand at tests that hold the quoted sentence: `fight-coverage` (a thing in the hand, none where none is used), `scene-round` („Zbierz” stays at the prop), `scene-picture` (each of the seven resources leads to its own prop). The beat at a faster pace is tested for a gathering alone, so naming the others as unchecked is right. The new pair is about that unchecked part.
- **`src/browser/sim/data/movements-branches.ts`:** the corrected header agrees with D-720.
- **D-364:** it may keep its clause `tests:`: the change alters its *Rationale* and neither its binding sentences nor its *Verification*.
- No assertion and no behaviour a user sees changed in the range, no reserved choice was taken and no screenshot was committed.
- **Invariant tests:** none changed in this range except the added line `decision:` in `fight-coverage`.

## Declined to judge

- The variants of the fibre and the herb, and which drawings are better: the human's choice, outside the return step.
- The picture behind the login card still showing the campfire of Pixel Crawler: the report puts it before the human, and the range does not touch it.
- Whether the clause `tests:` of decisions whose tests changed only in a number in the correction, such as D-365 and D-366, had to go: these tests still check the same thing.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD` | `b22ce487`, the head of the range |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `node scripts/build.mjs` in the copy with both changes of findings 1 and 2 | built |
| `node --test --test-concurrency=2` over 155 test files in that copy | exit 1; 2529 pass, 3 fail, all three from the removed forest `b`, none from the colour of the specks; 159 s |
| Search for the old statements: movement and prop of its own, Smoke & Fire, cut down to the pit, D-601, the variants of the forest | the header of finding 2 |

The unchanged head was not tested on its own here; the author's report gives 232 pass on ten files. `npm test` whole was not run, as the handoff asks. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, "Verification": what a touched decision must say of its checks.
- `foundations/invariants.md`, the invariants the four decisions name; D-364 in `foundations/decisions.md`: to compare them with the entries.
- The tests with a line `decision:` for D-271, D-373, D-601 and D-720, `tests/view/forest-variants.test.mjs`, `assets/sprite-variants/README.md`, the skill `loop2-scene-art` on variants and `src/browser/tokens.css`: evidence for the findings.
- The diff of the whole branch on `foundations/decisions.md` and `tests/view`: to see which binding sentences and tests the change altered.
- The report of the correction and that of its review, by a search for the forest: to see whether finding 2 was known. It was not.

## Working copies

`.runs/return-review/`, with a detached worktree of the head in `wt`. Both were removed and the worktree is no longer registered; the reviewed worktree is clean.

## Unread material

*Rationale* and *Rejected* of D-271 and D-373 were read in part and as the diff of the branch, not whole. The guideline files were not read, since the handoff names none; the changes of text were compared with the template of decisions alone.

## Searches not found or unclear

- A test comparing the colour of the specks with the ground: not found.
- A line `decision: D-601` in any test: not found.
