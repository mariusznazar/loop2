# Handoff — the fix of the blocking finding of the review of the return step

You took the return step of this task cycle; its review failed on one blocking finding and you are
resumed, as the agent whose work it concerns, to fix it (one fix and one review of the fix are
allowed). The person who requested the cycle delegated every intermediate choice to the orchestrator;
nothing you write is that person's approval. You never ask the human.

- Worktree: `the task's worktree root`, branch `task/przedmioty-jako-egzemplarze`;
  the head under review is `9fa4002bdaa4fd9e73ceaa9a20004a6ac1a77d43`; your fix range runs from it.
- Your stage: **the fix of a review's findings**: read whole `.the-way/task-cycle/change/fix.md`, and
  `.the-way/elements/decisions/skill/SKILL.md` and the template it names, since the fix changes a decision.
- The findings file (the reviewer's words, one blocking finding): `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/fix-return-findings.md`.
- **The orchestrator's direction** (the reviewer left the choice to the orchestrator): take the first way —
  add to D-467's binding sentences (its third sentence, or the nearest place the entry's structure asks)
  that the words of a piece kept piece by piece give its damage beside its wear wherever they stand: on the
  screen Postać too, in the line under the tiles, in the header of the pick and in the name of the tile —
  with an example for a club that carries the damage. Reason: the code, its test
  (`tests/view/character-gear.test.mjs:261-308`), the styleguide and D-461's second paragraph already go
  that way, and the task's *To do* 7 asks for the numbers of the piece a slot holds on that screen. Keep
  the entry within the word limit the foundation check enforces (D-311 had to be split for it, so measure:
  if the clause does not fit, say so in your report and return `questions` instead of splitting an
  entry without the orchestrator). Keep every sentence of D-467 that still holds word for word, keep the
  lines `decision:` of the tests that quote it valid (requote anew in the test where a sentence you
  rewrite is quoted), and make D-467's *Verification* and its pair of examples agree with the new
  sentence. D-467 is marked `the cycle's` (no row carries it): say so in your report as before.
- Checks (you run **no full gate**): `python -B .the-way/elements/common/foundation_check.py`,
  `python -B .the-way/instruction-files/check_instructions.py`, and, one file per
  `npm test -- <file>`, the tests that quote or hold D-467 (`tests/view/character-gear.test.mjs`,
  `tests/view/gear-lines.test.mjs`, `tests/view/world-area.test.mjs`, `tests/view/hand-piece-words.test.mjs`
  and any test the search for `D-467` in `tests/` finds).
- Working copies: directly under `.runs/return-step/` as before (the cycle's rule stands: a copy goes under
  `.runs/`, is removed before you return, and the report names any remainder).
- Report: `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/fix-return-report.md`; its first line is your
  status; it holds your commits, each check with command and exit code, your own-work check, what you changed
  in D-467 (the new sentence word for word, in English and one sentence of its meaning in Polish), the
  reach beyond this handoff, **Unread material** and **Searches not found or unclear** (`none` where none).
- `cycle.md` and the other files of the cycle's record directory are not yours to read unless this
  handoff names them.
