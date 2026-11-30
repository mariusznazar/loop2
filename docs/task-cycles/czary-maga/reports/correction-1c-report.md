# Report — correction 1, part 3 (remarks 2(b) and 3, M-1 and M-2), task `czary-maga`

**Status:** done

Base: `59443b20` (the head after part 2). Worktree `the task's worktree`, branch `task/czary-maga`. Not pushed.

## Commits

- `28982d78` docs: the source of the two opacities of the glow is a kind of its own in the styleguide, and the tokens name the screenshots (remark 2(b))
- `061607a3` test: the test of the five trees among the predispositions carries the line of D-150 (M-1)
- `2c7dafa4` test: the landing of „Odnów — Tłuk” with an empty hand, with another item in the hand and with a club worn by 1 or by 12 blows (M-2)

## Files changed

- `guidelines/styleguide-browser-view.md` — +15 / −3 (intro of the list of sources: "czterema" becomes "pięcioma" rodzajami with the new date; one new bullet in the list of kinds of source in the rule "Every value with its source")
- `src/browser/tokens.css` — +2 / −2 (the two `Source:` comments grow by the screenshots)
- `tests/sim/spells-data.test.mjs` — +1 / 0 (the line `decision: D-150`)
- `tests/sim/sense-renew.test.mjs` — +58 / −3 (3 new tests; the helper `renewRun` takes `hand === null` for an empty main hand)

## Each remark as made

### Remark 2(b): the two opacities of the glow have no source — fixed at the source
- The values stand: `--scene-otulina-glow-core-opacity: 0.6` and `--scene-otulina-glow-rim-opacity: 0.3`, unchanged.
- The styleguide rule "Every value with its source" got the kind „chosen by looking at the built game”: a value of the look of a scene effect that no place to read it from settles, that the agent chose by looking at the built game in a real browser and that the human accepted by a remark on the request (2026-11-30). Its comment `Source:` carries the agent's choice with the task that leaves it, the date, the statement that the value is read from no place (not loop's page, code, palette or a preview of Mariusz's), and the named screenshots: repository `github.com/mariusznazar/screenshots`, its branch, the commit and the path of each file. A bare "looked at in the game" with no screenshots is not a source of this kind. The kind says the look of the effect with that value is judged by the human on those screenshots, no threshold deciding (D-415).
- Both tokens' comments name (their form is the neighbours' `Source:`, the old text kept and the new part appended after `; kind of source: chosen by looking at the built game, ...`): repository `github.com/mariusznazar/screenshots`, branch `loop2/czary-maga`; commit `9711677891f81f0051a34b3d52f37e918fa3180f`, files `loop2/czary-maga/otulina-glow-stick-672-glow.png` and `loop2/czary-maga/otulina-glow-stick-336-glow.png` (from `executor-17-report.md`, the glow at the sticks at the two sizes of the scene); commit `5b95b9b93b3d4c4a7cb00d0ccd64e7a8a91cf8b7`, files `loop2/czary-maga/otulina-glow-stair-stick-672.png` and `loop2/czary-maga/otulina-glow-stair-stick-336.png` (from `fix-whole-report.md`, the same glow with its edge stepped in whole scene pixels). I checked with `gh api` that the four files exist at those commits (sizes 21437, 14826, 19207, 14093 bytes).
- A decision or invariant the new kind makes untrue or incomplete: none found. `design-token-sources` and D-38 say only that each declaration has a comment opening with `Source:` and some text, and list no kinds; D-415 (the human judges an effect's colour, no threshold) is what the new kind cites and does not alter; D-42 and D-43 have no list of sources. I wrote no decision.
- Where a step of `the-way-maintain-styleguide` needed the human: the skill leads a refinement with the human (settling a meaning, a value, a check). Here the human's remark already settled the kind and that the values stand, so I made only that small change and asked nothing; the wording of the new bullet (Polish, in the form of the neighbouring bullets) is mine and is not settled with the human by any step. The skill's own steps 0–5 were not run (it is a refinement skill, and the cycle is a correction).
- Not done and left to the human: the sentence of the intro that begins „Źródło wartości ustalone z Mariuszem dla loop2” now also covers a kind the human settled by a remark through the advisor, not in a conversation with Mariusz; the new bullet says "człowiek przyjął uwagą do prośby o scalenie".

### Remark 3, M-1: the Verification of D-150
- `tests/sim/spells-data.test.mjs`, the test "the five trees are among the elemental mage's predispositions, after the others", now carries `// decision: D-150 "„Iskra” grows „Rzucanie czaru Iskra”, „Podmuch” grows ..., both trees standing among the elemental mage’s predispositions"`, the quotation from the start of that sentence of D-150 to the words about the predispositions (the sentence begins after a full stop, as the template gives). The foundation check passes (0 errors).
- A thing to name, not changed: the clause of D-150's Verification says "the trees of the five spells among the elemental mage's predispositions", while the sentence of D-150 names the trees of two spells (Iskra, Podmuch) as standing among the predispositions; the test asserts the last five predispositions, of which D-150's two are part. I left the decision alone.

### Remark 3, M-2: the `tests:` clause of D-145 — the tests added (preferred route)
The clause (read whole, with D-451): „Odnów — Tłuk” "read „nic do naprawy” and carried out with no energy taken and no practice given with an empty hand, another item in it or a club that has lost no blow, and carried out with a club worn by 1 blow or by 12, waiting for no number of lost blows". What each part had before and now:
- reads „nic do naprawy” with an empty hand, another item, an unworn club: already held by `tests/sim/spells-actions.test.mjs` (D-380); not changed.
- landing of an unworn club takes no energy: already held (`tests/sim/sense-renew.test.mjs`).
- landing with an empty hand: **new test** in `tests/sim/sense-renew.test.mjs`: energy 50.5 (nothing paid), no practice, the main hand still empty, the worn club of the backpack unchanged and not taken into the hand, the backpack's items and the stick's count as they were (D-145, D-451).
- landing with another item in the hand: **new test** (stick in the hand with a count of 6 lost blows and a worn club in the backpack): the same asserts, the stick's count 6 and the main hand the stick.
- landing with a club worn by 1 and by 12: **new test**: carried out, the piece at wear 0 and at 8, energy 35.5, one practice each — which also holds "waiting for no number of lost blows".
The file is already in `tap.testFiles` (`stryker.config.json`, line 75); no new test file.

## Checks (command, exit)

| Check | Command | Result |
|---|---|---|
| Build | `npm run build` | 0 |
| The tests of renewal (13 pass, 3 new) | `node scripts/test-node-file.mjs tests/sim/sense-renew.test.mjs` | 0 |
| The tests of spells' data (15 pass) | `node scripts/test-node-file.mjs tests/sim/spells-data.test.mjs` | 0 |
| Token sources | `python -B scripts/test.py tests/invariants/test_design_token_sources.py` | 0 |
| Token values | `python -B scripts/test.py tests/invariants/test_browser_view_token_values.py` | 0 |
| Token contrast | `python -B scripts/test.py tests/invariants/test_design_token_contrast.py` | 0 |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 0 ("0 errors"), run again after the commits |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn, 118 info |
| Selection of mutation tests | `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` | 0 |

Not run: the full gate (`npm test`, `python -B scripts/test.py` with no file) — the human asked none start before a signal; the rule-of-size test (`tests/quality/test_function_and_file_size.py`) — I added no product code, only tests and prose; a screen check — no screen changes (a CSS-file comment, the styleguide and tests only).

`npx prettier --check` on the four files: `guidelines/styleguide-browser-view.md` is reported, and it was reported before my change too (checked on the stash of the base); the others pass. I did not reformat the styleguide (a whole-file change that is not part of this remark).

## Own-work check (section 3)
The requirement most likely unmet: the new tests of M-2 would be written to pass on code that already behaves, and so check nothing. The check: break the code for a moment and see them fail. Mutation 1, in `src/browser/sim/spells.ts` `renewed`: the piece taken from the hand or, with the hand empty, from the first piece of the backpack, and the item of the hand no longer compared: `node scripts/test-node-file.mjs tests/sim/sense-renew.test.mjs` failed the two tests (empty hand, another item in the hand), 11 passed. Mutation 2: the threshold `piece.wear === 0` changed to `piece.wear < 2`: the test of the club worn by 1 failed (12 passed, 1 failed). The file was restored from a copy, rebuilt, and the 13 tests pass; `git status` showed no change to `src/browser/sim/spells.ts`. (A first mutation attempt failed on a TypeScript error and was redone with a cast; it changed nothing.)

## Reaches beyond the dispatch
- Read `.the-way/product-guidelines/styleguide/SKILL.md` (named; the steps' files not read).
- `foundations/decisions.md`: D-38 (to see whether it lists kinds of source); entries found with `grep -n "^### D-"`.
- `tests/invariants/test_design_token_sources.py` first 80 lines (the reading of the sentence, to check the form of the comment).
- `src/browser/sim/run.ts` lines 420-470, `src/browser/sim/spells.ts` lines 151-170, `src/browser/sim/program.ts` lines 455-495, `tests/sim/spells-actions.test.mjs` lines 1-70 and 200-390 (the refusal tests, to know what was held already, and the code to mutate).
- `gh api repos/mariusznazar/screenshots/contents/...` — four read-only requests to confirm the screenshot files exist at the named commits (no private data sent).

## Working copies
`.runs/corr-1c/` held a copy of `src/browser/sim/spells.ts` for the mutations, the commit message files and the foundation check's output. I removed the directory with `rm -rf` by its full path. No worktree or clone made.

## Unread material
- `guidelines/styleguide-browser-view.md`: read in part. Read lines 1-541 (Roles, the rules to "Every value with its source" whole, to the start of "The kitchen-sink page"). Not read: 541-2245 (the layouts, screens, scene, body row, Siedziba and the rest), which hold no rule about sources by their headings (listed with `grep "^### "`).
- `guidelines/coding.md` and `guidelines/testing.md`: not read (the handoff names them; I added test code only in the form of the neighbours and no product code; `src/browser/AGENTS.md` read whole). A test of these guidelines about test form was not consulted beyond the form of the neighbouring tests and the template's rule of the line `decision:`.
- `foundations/decisions.md`: D-42, D-43 read whole (their first paragraph and binding sentences; the Rationale of D-42 too), D-415 whole, D-145, D-150, D-451 whole; D-38 read whole. `foundations/invariants.md`: `browser-view-token-values`, `design-token-sources` read whole.
- `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md`: not read; the change alters no screen and no behaviour a user sees.
- `fix-whole-report.md`, `executor-17-report.md`: read the lines that name the screenshots and the glow (by grep, then the end of the executor-17 report), not whole.

## Searches not found or unclear
- None not found. Unclear: the handoff's "(the screenshots of the glow stand in the two reports)" names two sets; I named four files out of fifteen, the sticks at both sizes in each set, and left the others (the bush, moss, fire, combat, pause, tint, dead) out as not showing a different look of the two values; the human may want more of them named.
- Unclear: the clause of D-150 (five spell trees) against the sentence of D-150 (two trees), above.

## Choices
- The new styleguide kind is a separate bullet after the „agent's choice” bullet (the nearest kind), not an extension of that bullet, because its source differs: it reads from no place and names screenshots instead. Rejected: extending the existing bullet, which would blur "read from loop's page or code" with "read from nowhere". Cost if wrong: the bullet gets merged into the other later; no code reads it.
- The comment in the tokens keeps the old text and appends the screenshots, instead of rewriting it; rejected: a rewrite, whose risk is dropping the statements that the earlier correction put in (no threshold, read from no place). Cost if wrong: long comments (they were long already).
- The D-150 line quotes the whole sentence up to „predispositions”, since the quotation must begin at a sentence's start and hold what the test holds. Rejected: a short quotation of the sentence's start, which would not name the predispositions part.
- M-2: tests added rather than the clause corrected (the human's preference); the helper `renewRun` was extended for an empty hand rather than a second helper (the same fixture, one branch).

## Problems as observed
- None in the code. The styleguide file fails `prettier --check` on the base as well (pre-existing, not touched).
