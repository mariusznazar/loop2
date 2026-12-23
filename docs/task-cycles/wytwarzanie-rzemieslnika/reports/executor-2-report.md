# Executor report — slice 2 (D-380 keeps only the reasons of the order)

**Status:** done with concerns

**Worktree:** .runs/worktrees/wytwarzanie-rzemieslnika
**Slice base:** 4aa41316cf17cde81b583a7acb3d952c4b6e90c9

## Commits and files
- `01513a3b` — `docs: :memo: shorten D-380 to the reasons of the order of refusals`
- foundations/decisions.md (+7 −15); tests/sim/actions (+2 −2), combat (+1 −2), craft-and-tend (+1 −5), drop (0 −1), gear-combat-wear (+1 −2), gear-combat (0 −1), gear-wear (+3 −3), otulina (0 −1), rule-signs (+1 −8). In the tests only `decision: D-380` lines changed.

## Foundation entry
D-380, mark `row 20`, `Foundation entries, row 1`.
- English: D-380 says only why one refusal reason is named before another; the words of each refusal and their conditions stay in code and tests.
- Polish: D-380 mówi już tylko, który powód odmowy stoi przed którym; słowa odmów i ich warunki trzymają kod i testy.

New question: "Which reason does a refused action name before another?" Binding sentences: 76 words, two paragraphs. Verification names the checked order, with no refusal words and no pair of examples. Rationale keeps the reasons of the order. Rejected keeps the ways that concern what stays and adds the way of row 20 (split the entry in two).

## Checks
| Command | Exit / result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 4 errors, the four files below |
| `python -B .the-way/elements/common/foundation_check.py` | 4 errors, exactly these: tests/sim/piece-wear.test.mjs:270, tests/sim/pressure.test.mjs:263, tests/sim/spells-actions.test.mjs:243, tests/view/rule-editor.test.mjs:1441 (announced by the slice's Goal, slice 3 repairs them); re-run after the commit, same |
| `npm test -- tests/sim/actions.test.mjs` | 0; 35 pass, 0 fail |
| `npm test -- tests/sim/rule-signs.test.mjs` | 0; 53 pass, 0 fail |
| `npm test -- tests/sim/gear-wear.test.mjs` | 0; 18 pass, 0 fail |

On the base, `foundation_check.py` gave 0 errors.

Not run: the other changed test files (only comment lines changed in them), the full `npm test` (forbidden), `check_instructions.py` (not in this slice's Checks). The npm runs were made on the final content of the commit.

## Concerns
1. The plan lists `--skip-test-citations` as a check apparently expected to be clean. It still reports the four quotation errors: the switch skips only invariants that no test cites.
2. Two test names still describe the old entry and were left, since nothing else of a test may change: tests/sim/actions.test.mjs:712 ("... in the words of D-380") and tests/sim/rule-signs.test.mjs:97 ("each refusal of an action gives the reason of its row in D-380").
3. Until slice 3, no passing quotation holds the two "„Ucisk”/„zdrowie pełne”" sentences; the test that holds them (tests/sim/pressure.test.mjs:262, cases for full pockets and for full health with full pockets) exists and only its quotation is stale.

## Own-work check
Requirement (task, Decisions in play, D-380): the word list and the conditions leave, the five reasons of order stay, Verification names only the checked order. Most likely miss: a kept sentence that no test holds once the old words leave (in particular "full health before full pockets"). Check: read the cases of tests/sim/pressure.test.mjs:262-345 — "full, every pocket taken by other items, a bandage in the backpack" expects „zdrowie pełne”. Held. The other kept sentences: Napraw (actions.test.mjs, two tests), state before lack (combat, craft-and-tend, gear-combat-wear, gear-wear, rule-signs), second hatchet (gear-wear, two tests). Binding sentences within limits: the foundation check reports no limit error.

## Walk
The change alters no behaviour a user sees: one foundation entry and test comments.

## Choices
- First binding sentence limits the order "state before lack" to "the reasons of the world and the backpack", so it does not collide with D-310 (combat, world and backpack, nature energy). Rejected: the sentence with no limit; cost if wrong: one sentence and the quotations of five test lines.
- The „Ucisk” sentence keeps the condition "thing in the backpack, full pockets": without it, "full pockets read „kieszenie pełne”" is false for a bandage that lies nowhere. Cost if wrong: one sentence.
- Where a test holds none of the new sentences, its D-380 line went rather than getting a sentence it does not exercise.
- gear-wear "the reason of a refusal reads ..." got two lines, since it holds both "state before lack" and "second hatchet".
- Relations: dropped D-309 and D-457, which no binding sentence rests on now; kept D-308, D-310, D-458, D-145.

## Other places that state what changed
Searched: `D-380` over the tracked files outside .the-way; "Which words name", "words of each refusal", "words of D-380", "row in D-380", "words of its/their row", Polish "słowa ... odmów" (line breaks allowed); in decisions.md also „kieszenie pełne”, „już założone”, „zdrowie pełne”, "words of its own", "names the reason".
Found, only named (all outside my Change unless said):
- src/browser/sim/program.ts comments citing D-380 for words or conditions it no longer states: about lines 519 ("The spell has one reason"), 779 („brakuje 1 × {rzecz}”), 801-805, 828; lines 450 and 535 cite it for behaviour partly still in it (order of Napraw, state before lack).
- foundations/decisions.md, D-145 Rationale (about line 7802): "a new reason of refusal with words of its own (D-380)" — a Rationale, left as it is.
- foundations/decisions.md, D-458 (about line 14526): "is refused „już założone: {rzecz}” (D-380)" — D-380 now says only that the second hatchet is refused; D-458 itself gives the words.
- The test names of concern 2, and the comment at tests/sim/drop.test.mjs:157 ("in the words of its row").
- The four stale quotations: slice 3.
Changed: none beyond the Change.

## Reaches beyond the dispatch
- .the-way: way_of_working.md, rules.md, foundation_step.md, decisions template.md, read.md, decide_entry.md, change/slice.md: named by the methods.
- decisions.md: searches above; D-458 and D-145 passages for Relations.
- Test bodies of the quoting tests, and pressure.test.mjs:262-345 (not in my Change): to tell which kept sentence each test holds.
- executor-1-report.md: its table of conditions and tests (the start of it and the lines on Ucisk, Załóż, zdrowie pełne).

## Working copies
No worktree or clone. .runs/executor-2/ (decision index, one rewrite script, three test logs) stood in the worktree and was removed.

## Unread material
The decision template and the files the plan's Read names were read. From the method of "Reading the foundation": the generated index was not read through, the part map, invariants, glossary and the decisions' examples.md were not read; D-308, D-145, D-457, D-458 were not read whole.

## Searches not found or unclear
None.
