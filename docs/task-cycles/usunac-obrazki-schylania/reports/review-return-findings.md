# Findings — blocking findings of the review of the return step

## Findings

### Critical

none

### Important

**1. D-539 loses the only check of "never by the build".** Blocking, within the task (D-539 is an entry the task changes).

- Place: `foundations/decisions.md:6138-6140` (*Verification* of D-539).
- What is wrong: the step removed the violating example "a script that joins parts run by the build of the application". The binding sentences say of both scripts "run by hand before the commit and never by the build". No invariant and no test holds that part, and *Verification* does not name it as unchecked. The tests at `tests/mage-sprites.test.mjs:582` and `tests/craftsman-sprites.test.mjs:157` quote the whole sentence in their lines `decision: D-539`, but they only run the script on a copy and compare its pictures with the committed ones. They never look at the build. The return report says so itself under *Choices*.
- Why it matters: WAY-419 and section 3 of the review method grade as Important a part that the base gave a pair and the change leaves with no invariant, test or pair. The template of a decision keeps the pair for "the part no test holds", so a line that quotes a whole sentence does not make every part of it held. A later change that runs the joining in the build would pass the gate's relevant tests, and a reviewer would have nothing to compare it with.
- Evidence: probe `reports/review-return-probe-build.py` makes `scripts/build.mjs` run both scripts. With it, both tests that carry the line `decision: D-539` for this sentence pass (56 of 56 and 7 of 7), as do `test_application_build_output.py`, `test_sprite_file_content.py` and `test_application_build_drawings.py`.
- Limit of the evidence: the container tests were not run on the probe. By reading, `Dockerfile` does not copy `assets/sprite-sources/`, so an image build would fail for the missing materials. That is a side effect which one more `COPY` line removes, and it holds nothing of D-539.
- Fix: put the example back and name "that the scripts are never run by the build" among the unchecked parts, or write a test that holds it.

**2. D-710 loses the only check that a movement is written once for every archetype.** Blocking, within the task (D-710 is an entry the task changes).

- Place: `foundations/decisions.md:14828-14829` (*Verification* of D-710).
- What is wrong: the step removed the whole pair ("a blow of a new action written once in the data of movements, for every archetype" / "a movement written once for the mage and once for the craftsman"). The report says tests hold the first sentence. They hold only parts of it:
  - `tests/view/scene-figure.test.mjs:692` shows that one made-up description can move each figure. It does not look at the game's movements.
  - `tests/view/branch-fight-movements.test.mjs:13` shows that "Rzuć" and "Kopnij w łapę" have a described movement no other row repeats. It names no archetype and covers two actions.
  - Neither fails when the game gives the craftsman a movement of its own, and *Verification* does not name that part as unchecked.
- Why it matters: this is the case WAY-419 names as an example, a return step that removes the whole pair while no test holds one part the pair held. It is also the main point of the decision: a new character takes the movements with none written anew.
- Evidence: probe `reports/review-return-probe-movement.py` is the removed violating example written as code. It adds a second description of the blow, `strikeCraftsman`, with its own beat, and plays it for the craftsman alone. The game builds (exit 0) and all of `tests/view/*.test.mjs` with `tests/ready-hands.test.mjs` pass, 4134 of 4134, both tests above among them.
- Fix: put the pair back and name "that no movement of the game is written separately for one archetype" as unchecked, or write a test that holds it.

### Minor

none

### Out of scope

none

