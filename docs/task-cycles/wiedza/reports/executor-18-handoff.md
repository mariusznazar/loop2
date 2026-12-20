# Handoff to the executor of slice 18 (stage `make-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`. Slice base: `2cece7d1`. Make your commits on this branch, by path (`git add <path>`, never `-A`), messages in English as the log does.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice". Read a file it names (`task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`...) only when the step that names it comes.
- Report: `.runs/task-cycles/wiedza/reports/executor-18-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Required sections: **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check; `none` is an answer.
- Your directory for working copies: `.runs/executor-18/`.
- `cycle.md` and other files of the record directory are not yours to read unless named here.

## Working copies (word for word)
An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason.

Remove your copies before you return and say in the report where each stood.

## Limits on running checks
The product's full gate (`npm test` with no file argument) is held back by the human's instruction: do not run it. Run the focused checks of your slice's *Checks*. Where your slice's *Change* alters what a user sees in the running product, walk through that change in the running product as `task-cycle/change/walkthrough.md` gives; this walk is NOT held back (the held-back gate does not hold back your browser). Read `.claude/skills/loop2-play/SKILL.md` to run the game.

## Foundation check
Before you return run `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` and read every error: the six errors "the quotation stands in no binding sentence of `D-416`" in `tests/view/knowledge-lines.test.mjs` and `tests/view/knowledge-screen.test.mjs` are expected until Slices 18 and 21; any other error — above all a `decision:` or `invariant:` line of a test you wrote or changed that quotes no binding sentence — is yours to fix before you return. Each such line quotes, in the entry's exact words, the sentence the case holds.

## Answers of step 4
Trust boundary: yes (`src/browser/sim/saved-game.ts` — saved games read from the network). Irreversible operation: no. No open design choice, no reserved choice.

## Inputs
- Frozen task: `.runs/task-cycles/wiedza/task.md`; read the passages your slice's *Read* names (line ranges of the task file). Other documents of *Read* by their paths; the ranges of `foundations/decisions.md` and `foundations/invariants.md` in *Read* come from the base — a foundation commit (`00b5a86b`) has moved the entries since: find each entry again by its heading. The foundation entries the foundation step wrote (D-416, D-531 what is new, D-532 memories, D-533 bar of the phone, D-534 tree plaque and first tab, D-535 tile of a thing, invariant `understanding-order`) are in `foundations/decisions.md` and `foundations/invariants.md` by those identifiers.
- Guidelines: those your slice's *Read* names, each whole (read per `.the-way/product-guidelines/reading.md`).

## Your slice's section of the plan (word for word)

### Slice 18 — the screen Wiedza draws the new view

- **Goal:** (Added by the orchestrator from the report of Slice 16: the counts the entering reads stand now in the closure of `createKnowledgeScreen` with a `seen` field exposed for a test; this slice moves them into the state of the screen's own component (D-407, the plan's *Choices*) and removes the test-only field, changing `tests/view/knowledge-entering.test.mjs` with it, and holds that file in its *Change*.) `createKnowledgeScreen` in `src/browser/view/knowledge-screen.tsx` draws the frame of Slice 17 (`knowledge-view.tsx`: title, sentence, the bar of tabs with counters and dots, the grids of tiles with plaques and the trees) with the counts held before the entering that Slice 16 gives it; the view of today — the two areas, the groups, the words under each thing — goes from the module with what only it used, and the knowledge of the tests moves with it: `tests/view/knowledge-screen.test.mjs`, whose remaining cases test that view, is deleted, each of its cases replaced by the cases of `knowledge-view.test.mjs` or going with the requirement the projected D-416 drops (rule „Changing an existing test”, its cause named), and `knowledge-view.test.mjs` gets a case of the boundary drawing the frame with the counts it is given. The rules of the old areas in the screen's stylesheet go in Slice 21. The walk, which this slice takes for what the product now shows — its cases drawn from the task's *To do*, items 1, 2, 3, 6 and 8, the acceptance criteria and the *Context* on entering, and covering what Slices 6, 7, 9, 16 and 17 left to it: at 1280 × 720 and at 360 px with touch, a new game showing the one tab „Czynności” with „1” and no dot; a game state with discoveries since the last visit showing the dot at each tab holding something new, the tab of the entering, plaques on the new tiles, and at the next entering none of them; the bar sticking under scrolling and scrolling sideways on the phone; no element of the old look in any state.
- **Change:** `src/browser/view/knowledge-screen.tsx` · `tests/view/knowledge-screen.test.mjs` · `tests/view/knowledge-view.test.mjs` · `src/browser/view/knowledge-entry.ts` · `tests/view/knowledge-entering.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `tests/view/knowledge-screen.test.mjs:1-92` its imports and helpers, the file this slice deletes · `.runs/task-cycles/wiedza/task.md:27-29` To do, items 1 to 3 · `.runs/task-cycles/wiedza/task.md:32-32` To do, item 6 · `.runs/task-cycles/wiedza/task.md:34-34` To do, item 8 · `.runs/task-cycles/wiedza/task.md:48-50` Acceptance criteria · `.runs/task-cycles/wiedza/task.md:144-144` Context, the entering of a screen · `.claude/skills/loop2-play/SKILL.md:1-103` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:104-281` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:403-474` Compose a game state · `.claude/skills/loop2-play/SKILL.md:599-615` End the check · Foundation entries, rows 1, 2, 11
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/knowledge-view.test.mjs` (the case of the boundary written first) · `npm test -- tests/view/knowledge-entering.test.mjs` · `npm test -- tests/view/knowledge-trees.test.mjs` · `npm test -- tests/view/screen-registry.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 16, 17

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Drzewo umiejętności zyskane od ostatniej wizyty nosi plakietkę „nowe” obok nazwy w swoim wierszu, tę samą co na kaflu, a zakładka „Umiejętności” kropkę; zdania o rolach tej plakietki stoją w tej samej decyzji.
- row 2 — Przy wejściu na ekran Wiedza stoi pierwsza zakładka, w której czeka coś nowego, a gdy nic nowego nie czeka — „Czynności”.
- row 5 — Plakietka „nowe” to pigułka wypełniona `discovery` z napisem w `page`, a zdania o tym wypełnieniu i napisie stoją w decyzjach miejsc plakietki — kafla z wiersza 4 oraz karty i wiersza drzewa w decyzji z wierszy 1–2 — z relacjami `narrows D-39 · narrows D-40`.
