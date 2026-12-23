# Report — revision of the spec

Status: done
Spec: `docs/task-cycles/wlasny-mag-i-wilk/spec.md`
Findings answered: `docs/task-cycles/wlasny-mag-i-wilk/reports/spec-findings.md`, all three accepted.

## What changed for each finding

**1. The permanent test rested on requirements the foundation does not hold.** I took the smaller of the two ways offered.

- The bounds of decision 6 left the permanent test. They are measured once for every variant, mages as well as wolves, and the numbers go into the request.
- The case that a worn item hides the starting clothes of its gear place left phase 1. The reviewing agent checks it there on the kaftan's frames, and the permanent case comes in phase 2 with the new decision, whose meaning under *Foundation entries* now includes the rule.
- What stays in the test is relations written out by hand on small figures, the refusals, and the comparison of the committed frames with what the script makes.

**2. The numbering of corrected versions broke the shared number of a style** (decision 4).

- The number now names the style for good. A correction keeps it and takes a letter: `1b` with `1b-kaftan`, then `1c`. Only a new style gets a new number.
- Letters of the mage and of the wolf are counted apart, so `1b` of one does not suggest a pair with `1b` of the other; the number alone pairs them.
- A new label is due only once the variants have been shown to the human. Before that a correction changes the drawing under its label.

**3. The placing of a part was not determined** (decisions 2, 3 and 5).

- A table names the point each of the six parts is placed by. The torso got one it lacked, its base in the middle between the hips.
- The recipe places the torso alone. The head, the arms and the legs are placed on the torso's points, with a shift of at most 2 pixels where a frame needs it and none in the first standing frame.
- "Misplaced" is defined: outside the drawing's cell, or on a pixel that is transparent in the body layer.
- Joining does not use the hand points, so nothing in a sheet would show a wrong one. The script therefore gives their place in each frame, the test checks that place on a small figure, and the reviewing agent looks at them marked on a picture.
- The file form stays provisional, as decision 3 says; only the meaning is bound.

## Questions sent and their answers

None sent. Each finding named what would settle it.

## Ways weighed

| Choice | Taken | Rejected, and why |
|---|---|---|
| Source for the test's expectations | cases with no source leave phase 1 | entering the decision now and removing it if the human keeps today's mage: an entry written for a choice not made |
| Label of a correction | number and letter | a new number: splits the style; a hyphenated suffix such as `1-2`: reads like a pair of styles |
| Placing the parts | on the torso's points, with a limited shift | the recipe places every part and the script compares: the same place written twice |

## The four checks

1. Placeholders or empty sections: none. The provisional form of decision 3 remains a marked agreement.
2. Contradictions: decisions 2, 3 and 5 now give one source for a part's place; decision 8 and *Foundation entries* agree on when the hiding rule gets its test. None other found.
3. Several independent changes: no, as before.
4. Requirements readable two ways: "misplaced", "a corrected version" and "shown to the human" are now defined.

## What to know besides

- **The limit of 2 pixels for a shift is my number.** Within it, a shift can still make up for a slightly wrong point in frames other than the first standing one. The review of the points by eye is the guard there.
- **The other cycle should see decision 2 as it now stands.** The torso's base, and the rule that the other parts hang on the torso's points, are new since the first version.
- The order of the new labels was checked with the comparison the page uses: `1`, `1-kaftan`, `1b`, `1b-kaftan`, `1c`, `2`. All fit the reader's pattern for labels.
- No test, gate or browser was run, and nothing has been drawn.

## Reaches beyond the dispatch

None in this revision. `reports/spec-reviewer-report.md` and `cycle.md` were not opened.

**Unread material:**

- D-82 in `foundations/decisions.md`: I relied on the finding's quotation and on the section "Where the expected value comes from" of `guidelines/testing.md`, which I read for the first version, and did not open the entry.
- Not read further since the first report: the parts of `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `foundations/glossary.md` and `foundations/part_map.md` listed there as unread.

**Searches not found or unclear:** none

## Working copies

None made. Two short scripts that applied the edits stood in `.runs/` (`rev.py`, `rev2.py`), outside the directory the handoff gives me, and were removed.
