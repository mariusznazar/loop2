PASS e6c8ae641375466e85ddfdcdedea453b6b15802c

# Review — correction 1 for the human's remarks on the request, task katalog-przedmiotow

Range `d1a226367e12fbae5ef695a9086269d427a1a1d0..e6c8ae641375466e85ddfdcdedea453b6b15802c` (three commits: `9c431175`, `f49fb192`, `e6c8ae64`); `git rev-parse HEAD` in the worktree is the given head. Diff and log computed by the reviewer.

## Findings

### Critical

none

### Important

none

### Minor

1. `src/browser/sim/data/skills.ts:204-208` with `src/browser/view/character-skills.ts:77-82` — the mark `atMost` is typed for every preview, the one of a unit of three forms included, while the rule that keeps its words right — „do” takes the genitive, so it suits a unit of one string alone — stands only in the doc comment of the field. A later branch with `atMost: true` and a `UnitForms` unit would read „do 2 ciosy” where Polish says „do 2 ciosów”, and no type or test stops it. Today no such branch exists (only `quickMeal`, unit „min skrócenia”), so the player sees nothing wrong; polish for a later change: narrow the type (a preview with `atMost` takes `unit: string`) or let the view choose the genitive form. Within the task; does not block.

## The remarks, each as made or not

- **Remark 2 („610 z 610 min”, „13 z 16 ciosów”) — made.** `wearWords` (`src/browser/view/gear-lines.ts:23`) and `pieceWords` (`src/browser/view/gear-lines.ts:46`) now write `{n}/{limit}`; every screen line of the wear of a worn piece reads them (gear line of a map run, wear lines, pick header, tile name and pick cells on Postać, chest list of Siedziba), as the call sites and the passing view tests show. D-467 (`foundations/decisions.md:13619-13630`) changes its form, its examples, its Verification, and gains the stroke in *Rationale* and the „z” form and the „z”/„ze” rule in *Rejected*, as the orchestrator's choice asks. The style guide rules „The screen Postać”, „The body row of a map run” and „The section „Skrzynka” of Siedziba” and the comments in `src/browser/character-screen.css:129-130`, `src/browser/view/character-gear.tsx:122`, `src/browser/view/gear-lines.ts` follow. My own search of every tracked file outside `.the-way` (digits or placeholders around „z”/„ze” before „ciosów”/„min”, templates `} z ${`, `{n} z {`, `z {limit}`, wrapped line ends) finds only what the choice keeps: the refusal of D-380 („za małe zużycie: {n} z 10 ciosów”, `src/browser/sim/program.ts:411`, `tests/sim/actions.test.mjs`, `tests/sim/piece-wear.test.mjs`), the minutes of an action („zostało {n} z {m} min”), the map catalog, the judging and the bear's record („niedźwiedź: {n} z {zdrowie}”) — none of them the wear of a worn piece — and the quotation of the former form in D-467's *Rejected*.
- **Remark 3 (third rank of shorter eating shows 3 min, a mushroom loses 2) — made.** `rankValue` (`src/browser/view/character-skills.ts:81`) writes „do ” before a value above 0 of a preview marked `atMost`, and only `quickMeal` carries the mark (`src/browser/sim/data/skills.ts:340`); „Sprawne ręce” (`skills.ts:399`, also „min skrócenia”) stays bare, as the choice requires. Postać reads „teraz 0 min skrócenia → po kupnie do 1 min skrócenia” at rank 0 and „do 1/2/3 min skrócenia” above. „do N” is true: D-379 shortens eating by one minute a rank never below one minute, so the most any food loses at rank N is N (a 5-minute berry loses 3 at rank 3) and none loses more. The correction also writes „do ” in the line of steps of Wiedza, the other reader of `rankValue`, and records it as a paragraph of D-416; the orchestrator's choice names „the preview of the branch” without saying whether Wiedza is meant, but the line of steps is the same preview of the same data, and leaving it bare would show on Wiedza the very number the remark forbids, so I take it as within the remark, not as something added. D-199 gains the sentence, its Verification clause, *Rationale* and *Rejected*; D-416 the sentence and its Verification clause. Each holds a test that quotes it (`tests/view/character-skills.test.mjs`, case „the preview of „Szybki posiłek” reads „do ” before each value above 0 …”; `tests/view/knowledge-lines.test.mjs`, case „the line of steps of „Szybki posiłek” reads „do ” …”).
- Remarks 1, 4, 5 and 6–14 ask for no change in this request; the range makes none for them.

## Against the foundation, the guidelines and the tests

- D-467, D-199, D-416 as changed say what the code does; no departure found. D-380's refusal and D-379's effect are untouched, as the choice requires.
- Trust boundary: the range touches no file the part map names as a trust boundary (`foundations/part_map.md:26-32`) nor `src/browser/sim/saved-game.ts` or `src/browser/sim/previous-programs.ts`; nothing of a saved game or a reading changes.
- No reserved choice. No screenshot file among the commits.
- Changed expectations of existing tests (nine files under `tests/view/` for the stroke; one case of `character-skills.test.mjs` for „do”) have their cause in the remarks, as the testing guideline's rule on changing a test requires; each still asserts the exact string, so a return to „z” or a dropped „do” fails them. The two new tests assert exact strings at ranks 0–3 and at each step, so removing the mark from the data, the mark's check or the `value > 0` guard changes an asserted string. No code in the range exists to make a test pass.
- Coding guidelines: the mark lives in the data, and the view names no branch, as „Nazwy treści z danych” of `guidelines/coding-browser-module.md` asks; no hook or effect touched; functions small.
- Style guide: the changed rules keep their roles; no new role, token or layout rule. The wear lines get shorter, so the phone-layout claims of the rules (lines wrapping within their frames at 360 px) cannot get worse by this change; the author's browser walk reports them holding.
- The author's own-work check names the weakest point of remark 3 (is „do N” true for every food) and probes it on the built simulation; my reading of D-379 and the data agrees with its result.

## Declined to judge

- The „z”/„ze” rule of the bear's record on Mapy and the other counts with „z” (catalog, judging, minutes of an action, energy refusal) — not the wear of a worn piece; the orchestrator's choice keeps them.
- Whether other shortening branches („Sprawne ręce”, „Wprawna dłoń”, branches with a floor of one minute) also promise more than some target gives — the remark and the choice exclude widening.
- The `div.world-area` 330 > 318 entry of the author's measurement on the map run screen — the change only shortens text there; whether that entry is the clipped scene is a question of the screen as it stood before this range.

## Checks run

- `npm test -- tests/view/character-skills.test.mjs` — exit 0, 12 pass.
- `npm test -- tests/view/knowledge-lines.test.mjs` — exit 0.
- `npm test -- tests/view/gear-lines.test.mjs` — exit 0.
- `npm test -- tests/view/wearable-words.test.mjs` — exit 0.
- `npm test -- tests/view/character-gear.test.mjs` — exit 0, 12 pass.
- `npm test -- tests/view/character-gear-pick.test.mjs` — exit 0, 12 pass.
- `npm test -- tests/view/character-gear-pieces.test.mjs` — exit 0, 4 pass.
- `npm test -- tests/view/chest-pieces.test.mjs` — exit 0, 3 pass.
- `npm test -- tests/view/hand-piece-words.test.mjs` — exit 0, 6 pass.
- `npm test -- tests/view/team-lines.test.mjs` — exit 0, 21 pass.
- `npm test -- tests/view/world-area.test.mjs` — exit 0, 20 pass.
- `npm test -- tests/sim/spells-data.test.mjs` — exit 0, 15 pass (the one sim test that compares preview objects whole; it covers spell branches, not `quickMeal`).
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 error, 0 warn, 120 info.
- `npx prettier --check` on the changed TS, MJS and CSS files — exit 0; `npx eslint` on the changed TS and MJS files — exit 0.
- Manual: searches of all tracked files for the former form (see remark 2) and for „min skrócenia” and every reader of `preview`/`rankValue` — none missed.
- All run one at a time, in the reviewed worktree (the builds the test command makes are the product's own output).

Not run:
- StrykerJS on `src/browser/sim/data/skills.ts` (the testing guideline gives it to the reviewer for a changed simulation file): its dry run executes every `tests/sim/` file, which this cycle's limit on memory and its „focused checks only” rule exclude. Reasoned instead: the range adds a type field (no runtime code) and `atMost: true`; its BooleanLiteral mutant would survive the sim tests, since no sim test reads the mark, and is killed by the two view tests above, which Stryker does not run — a gap of the tool's scope, not of the gate. Unverified by the tool.
- Full `npm test` (forbidden by the handoff); CI (nothing pushed); the browser in both layouts (left to the author's walk, which reports it; no screen layout rule changed).

## Reach beyond the dispatch

- `foundations/decisions.md`, passage of D-481 (`13632-13681`) — read as it stood inside the range given for D-467–D-471, to confirm the wear words of clothing and the shield come from no decision.
- `src/browser/view/knowledge-lines.ts:152-168` (`stepValues`) — the second reader of `rankValue`, to judge the Wiedza part of remark 3.
- `.the-way/task-cycle/review/fix.md` — named by the method for a correction.
- `.runs/task-cycles/katalog-przedmiotow/task.md` — passages found by search (Postać, chest, „Szybki posiłek”, „ciosów”), as the handoff gives; none fixes the form of the wear count.

## Working copies

- `.runs/review-correction-1/` — logs of the focused checks; removed. No worktree, clone or screenshot made. The worktree's `git status` is clean.

## Unread material

- D-379 and D-380: only the passages found by search (D-379 whole effect paragraph, Verification and *Rationale*; D-380's sentence on the repair refusal), as dispatched.
- The frozen task: the passages found by search only, as dispatched.

## Searches not found or unclear

- The orchestrator's choice for remark 3 says „the preview of the branch” without naming the line of steps of Wiedza; taken as included, for the reason under remark 3.
