PASS 66ec8d4e647c54fc1343677a568ec024c9ede416

# Review of correction 1, task pierwsze-narzedzie

Range `84e61445ec0faa578fd96f26bdf07ff4f4a40441..66ec8d4e647c54fc1343677a568ec024c9ede416`, three
commits (`ace74da3`, `796ff16b`, `66ec8d4e`); `git rev-parse HEAD` in the worktree is the head given.
Method: `.the-way/task-cycle/review/SKILL.md` and `fix.md`, read whole. The remarks
(`reports/correction-1-remarks.md`) are word for word those of the handoff.

Counts: blocking 0, Minor 2 (one in the correction's diff, one outside it), out of scope 0; Declined
to judge 2 lines.

## The remarks, as made

| Remark | Made | Evidence |
|---|---|---|
| „Napraw albo przepuść” 1 (balance from rules has no hatchet) | no change, as the orchestrator's answer 1 gives | The sentence for the *Open questions* of the project plan lies outside the product repository and is not this cycle's work; it stays for whoever holds the project plan. |
| „Napraw albo przepuść” 2 and 3 | no change, by the remark itself | — |
| „Napraw albo przepuść” 4, the first click on „Wytwórz” at 1280 × 720 | made: compared with the base, cause found, small fix with a test | Base `f56b65ba` shows the fault (`reports/correction-1-click-base.out`: on mouse down `scrollY` 371 → 358, the cell moves 549 → 562, `picked:false`, in two tries); the mechanism alone on the base (`reports/correction-1-mechanism-base.out`: page 1145 → 1132 → 1145, `scrollY` 425 → 412 and stays). Head: the same probe keeps `scrollY` and the cell on mouse down and picks on the first click in both tries (`reports/correction-1-click-head.out`). The fix is local to `useCoverBelow` in `src/browser/view/rule-window.tsx`; no shared control and no layout changed. The new case in `tests/view/rule-window.test.mjs` fails on the code before the fix and on the fix without its following clause (my probes, below). |
| Minor 1, „Załóż — Toporek” run to its end, D-456 example back | made | New case `tests/sim/gear-wear.test.mjs:199`: hatchet of 5 / 31 / wear 3 in the backpack, bandage in pocket 1, action carried for its one minute by `stepMinute`; asserts the gear (pocket 2), the piece with its numbers and wear in pocket 2, the backpack's count 0 and pieces empty. It fails if the piece lost its numbers or wear, went into a taken pocket, or stayed in the backpack. D-456 *Verification* (`foundations/decisions.md:13536`) names it in the clause `tests:`, as the orchestrator's answer 3 asks. Passes (18/18). |
| Minor 2, four lines `decision:` | made | `data.test.mjs:1221` and `gear-state.test.mjs:83` quote „The hatchet fits a pocket of the belt too”, a prefix of D-456's sentence; `hatchet-gathering.test.mjs:157` and `hatchet-time.test.mjs:66` quote the new D-387 sentence „A hatchet leaves „Obchód — Patyk” and the gathering of other resources as they are.”, which is what those cases check (minutes of a patrol and of other gatherings). See Minor 1 below for the effect of that split on the next sentence. |
| Minor 3, D-145 „Restart” into the next map run | made, by the case | `hatchet-gathering.test.mjs:422-426` now reads `restarted.run.character.gearPieces.pocket1.wear` (4) on the map run that `restart` starts (`src/browser/sim/game.ts:603-615` starts it by `startRun`); the clause of D-145 *Verification* („„Zakończ” and „Restart” into the next map run”) now agrees with the case. Passes (15/15). |
| Findings outside the task's scope 2, comment of `withCatalogItems` | made | `tests/sim/saved-game.test.mjs:38-40` now says that a backpack holds every item of the data and the chest may hold any subset; the eight uses (`:464`, `:657`, `:1011`, `:1105`, `:1225`, `:1407`, `:4231`, `:4945`) are all counts of a backpack of a map run or of a combat result. No other test comment still says „a backpack or a chest holds every item” (search of `tests/sim/saved-game*.test.mjs`). |
| „Przepuść bez zadania”, „Przyjmujesz scalając 5–9”, the line on the review of the foundation | no change, by the remarks | — |

## Findings

### Critical

none

### Important

none

### Minor

1. **`foundations/decisions.md:6772` (D-387) — after the split, „Every hatchet shortens it” has its
   antecedent two sentences back.** Before the correction the sentence before it had „„Zbierz —
   Patyk”” as its subject; now the sentence between is „A hatchet leaves „Obchód — Patyk” and the
   gathering of other resources as they are.”, so the nearest singular nouns before „it” are
   „Obchód — Patyk” and „the gathering of other resources”. A reader resolves it to „Zbierz — Patyk”,
   since the sentence just before says a hatchet leaves the other two as they are, so the binding
   meaning has not changed and the code agrees with it; that is why this is Minor and not a
   restatement under WAY-263. Naming the action in the third sentence („Every hatchet shortens
   „Zbierz — Patyk” by at least one game minute…”), together with the quotation at
   `tests/sim/hatchet-gathering.test.mjs:137`, which quotes that sentence from its start, would remove
   it. In the correction's diff; blocks nothing (fix.md, WAY-162).

2. **`tests/sim/hatchet.test.mjs:57` and `:95` — the fault of remark Minor 2 in two places the
   remark does not name.** Each quotes D-456's whole hatchet sentence, including „it leaves the
   strike, the weapon of the main hand and the shield of the second hand as they are without it”,
   which D-456 *Verification* says no test holds; the case at `:57` checks that the hatchet is no
   weapon, the case at `:95` the pockets and that no strike takes it. The correction names both under
   „Defects left uncorrected”. Outside the correction's diff, so a note (fix.md); within the task.

## Review of the diff (section 2)

- **The fix of `useCoverBelow`.** The old hook took the list's `min-height` away at the start of
  each `lay` and in the cleanup that React runs before each new commit's effect, so at every drawing
  of the window the browser saw a shorter page for one read of the boxes and clamped a page
  scrolled to its end. The new hook never clears it while the window stands in the list: once set,
  `lay` keeps setting it to the window's lower edge (a minimum below the list's own height changes
  nothing), and it is cleared only on unmount (the first layout effect) or when the window stands
  in another list or none (`held`). I looked for what this could break: a window that ends higher
  than the list's end (minimum below the content, no effect — the walk's case 4 and the case's last
  assertion); a list whose content shrinks while the window stands (held at the window's edge,
  which is what the styleguide rule „The window of a rule and of a rule group” asks: „Gdy okno sięga
  niżej niż koniec listy, lista rośnie do jego dolnej krawędzi”); the close (existing case, `min-height`
  empty after „✕”); React's development double mount (release, then the effect sets it again).
  Nothing found. The rule „Hooki” of `guidelines/coding-browser-module.md`: both hooks are at the
  top level; „Efekty”: the effect with `[]` reads only a ref, which is no reactive value, and the
  main effect keeps its cleanup. The doc comment says what the code does. D-288's sentences („the
  list of rules under it does not change”, the rows below its lower edge reachable) and its
  *Verification* clause „the list made as tall as a window that reaches below its end” still hold.
- **The new view case.** It records the list's `min-height` at every box read during a redraw
  caused by the focus a mouse press gives, so it fails exactly where a read sees the height taken
  away, and its last assertion fails where the list keeps an old height once the window ends
  higher. Its preconditions are marked. The box model it substitutes (`max(440, minHeight)`) is a
  model of a browser's layout, not of the code under test.
- **Tests in general** (`guidelines/testing.md`): no expected value of an existing assertion
  changed; the Minor 3 case adds an assertion and weakens none; the expected values (wear 3 → 4, the
  piece's numbers) are written out in the cases. No code in the product exists for a test's input.
- **Walk and screenshot.** The author's walk (Programy 1280 × 720, a group window, Escape, phone
  360 × 740, run screen during a running map run) follows from the remark and the styleguide rule;
  each unchecked case gives a reason. The screenshot lies where D-418 settles (branch
  `loop2/pierwsze-narzedzie` of `mariusznazar/screenshots`); no screenshot file is among the commits
  of the range (WAY-316).
- **Trust boundary.** No file of `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`
  or `assets/icons/**` changed; `tests/sim/saved-game.test.mjs` changed only in a comment.
- **Foundation entries.** D-456: the clause added to *Verification* states what the new case
  holds. D-387: see Minor 1; the binding meaning is unchanged, and every quotation of D-387 in
  `tests/` still matches the entry (search of `decision: D-387 "`).
- **Reserved choices:** none taken.

## Declined to judge

- Whether a page at its end moves by the same mechanism on the screen of a map run in the computer
  layout or at each game minute on the base: the author marks it unobserved; the remark asks about
  Programy at 1280 × 720, and the fix removes the mechanism wherever it acts.
- The writing of the gap of the balance measurement into the *Open questions* of the project plan
  (remark 1): outside the product repository, left to the orchestrator by its answer 1.

## Checks

| Check | Exit | Result |
|---|---|---|
| `npm test -- tests/view/rule-window.test.mjs` (task worktree, head) | 0 | 11/11 |
| `npm test -- tests/sim/gear-wear.test.mjs` (task worktree, head) | 0 | 18/18, the new case among them |
| `npm test -- tests/sim/hatchet-gathering.test.mjs` (task worktree, head) | 0 | 15/15 |
| `python -B .the-way/elements/common/foundation_check.py` (task worktree, head) | 0 | 0 errors |
| probe 1: worktree of `66ec8d4e`, `.the-way` at the pinned `a1037baf`, `npm ci`; `src/browser/view/rule-window.tsx` replaced by its version at `84e61445`; `npm test -- tests/view/rule-window.test.mjs` | 1 | 10 pass, 1 fail, the new case: `expected ["600px"], got ["","600px"]` |
| probe 2: the same worktree, head's `rule-window.tsx` with ` \|\| list.style.minHeight !== ""` removed from line 101; same command | 1 | 10 pass, 1 fail, the new case: `expected "500px", got "600px"` |
| manual: each changed line `decision:` compared with the text of its entry | — | each quotes from the start of a sentence of the entry as it now stands |

The commands and outcomes of both probes: `reports/review-correction-1-probes.out`.

Not run: the tests of `data`, `gear-state`, `hatchet-time`, `saved-game`, `program-panel` and
`rule-editor` (only comments changed in the first four, and the author ran all six on the fixed
code; one check at a time on this computer); the whole suite (the cycle's own run); Stryker (no file
of `simulation` changed); `check_instructions.py` (no instruction file changed); a walk of my own in
the running game (the author's probes and walk cover the remark, and my probes show the case fails
on the base's mechanism).

## Reaches beyond the dispatch

- `reports/review-return-report.md` Minor 1 to 3 and `reports/review-whole-report.md` Minor 8, 16
  and "Out of scope": the findings the remarks name, as the handoff allows.
- D-471, the sentence on the wear of a piece (`foundations/decisions.md`, by search): quoted by the
  new case.
- D-418 (heading and first paragraph): where the screenshot belongs.
- `src/browser/sim/game.ts:603-620` (`restart`): for Minor 3.
- `tests/sim/gear-wear.test.mjs` helpers (`runWith`, `carrying`, `after`), `tests/sim/hatchet.test.mjs:57`,
  `:95`, `tests/sim/saved-game.test.mjs` uses of `withCatalogItems`, `guidelines/coding-saved-game.md`
  by search for the backpack: to check the new case, Minor 2 and the comment.
- The correction's probe outputs `reports/correction-1-click-base.out`, `-click-head.out`,
  `-mechanism-base.out`.

## Working copies

- `.runs/review-correction-1/` of the task's worktree: a worktree of `66ec8d4e` at
  `.runs/review-correction-1/wt` (`.the-way` populated, `npm ci`), removed with
  `git worktree remove --force`, then `git worktree prune`; the two copies of `rule-window.tsx` and
  the outputs of my runs, removed with the directory. One output file first written to
  `.runs/review-correction-1-rw.out` was moved into that directory and removed with it.
- `npm test` in the task's worktree rebuilt `dist/`, the product's own output.
- Kept beside this report: `reports/review-correction-1-probes.out`.

## Unread material

- `task.md`: not read; the correction is reviewed against the remarks, which stand in place of a
  findings file.
- `guidelines/styleguide-browser-view.md`: only the rules „Program editor” and „The window of a rule
  and of a rule group”, as the handoff names.
- `reports/review-whole-report.md`: only Minor 8, 16, "Out of scope" and "Declined to judge".

## Searches not found or unclear

- none
