# Findings of the review of the whole change (blocking, then Minor within the task) — fix to be made by the author

Review report: reports/review-whole-report.md (head e367c94c).

### Important

**I-1. Reasons the base comments gave are gone (acceptance criterion „Żadne uzasadnienie nie znika”).**
Slice: none (one author, no plan); commits 2807feea, 57c7713a. Within the task.

Each item quotes the base clause that gave a why and shows the head without it:

1. `src/browser/sim/game.ts:818-831` (`advanceMinutes`). Base: "whoever passes it game time then calls
   `settleDeath`, as a saved document holding a death unsettled is refused at the load". Head keeps
   only "since this function knows no real time: whoever passes game time calls `settleDeath` and
   `settleCompletion`". The reason why the call is obligatory — the load refuses an unsettled death
   (D-221, read whole: "A load refuses a saved game state that holds a death unsettled") — is gone.
2. `src/browser/sim/saved-game.ts:916-920` (`neverPicked`). Base: "since „Dorzuć” starts only over a
   burning one and its end adds to the campfire there, one that burns no more included (D-69, D-71),
   so it would light there what nothing else could." Head: "since „Dorzuć” starts only over a burning
   one (D-69, D-71) and would otherwise light there what nothing else could." The middle link — the end
   of „Dorzuć” adds to a campfire that no longer burns — is the whole reason; without it the head
   sentence does not follow (a verb that starts only over a burning fire lights nothing). The author's
   report names this block as one whose reason was kept.
3. `src/browser/sim/saved-game.ts:1323-1324` (in-body comment of `SETTLEMENTS.resurrectionUsed`). Base:
   "From one, as the death spent one, up to the data's count: …". Head: "Up to the data's count: …".
   The reason for the lower bound `integer(read.usesSpent, 1)` is gone. This is a short in-body why
   comment, which the criterion also says stays unchanged.
4. `src/browser/sim/saved-game.ts:1305-1308` (`lostGeneration`). Base: "a number from 2 up, as such a
   death leaves". Head: "from 2 up" — the reason for 2 is gone.
5. `src/browser/view/game-view.ts:158-172` (`createGameView`). Base: the registry draws "from the real
   moment of the clock's latest reading, which the times to the next resurrection need and the state
   never holds". Head stops at "the clock's latest reading": why the registry takes a real moment beside
   the state is gone.
6. `src/browser/view/maps-screen.tsx:311-317` (`useVerticalPlace`). Base: "the screen entered from
   another screen opens at the top, since it begins with no place kept". Head drops the sentence with
   its "since".

Why it matters: the task names "no reasoning disappears" as an acceptance criterion and says that where
a comment mixes a repeat of the code with a why, the why stays. These are the only places in the touched
code where the reason of the code was written down; they were found by comparing every changed comment
block of the range (`.runs/review-whole/d-game.diff`, `d-saved.diff`, `d-runtypes.diff`, `d-rest.diff`)
with the head comments (`.runs/review-whole/c-*.txt`). Fix: put each clause back, shortened if wanted.

Contradiction: no

**I-2. Five shortened comments now state behaviour the code does not have.**
Slice: none; commits 2807feea. Within the task (items 3 — `game.ts` is the exemplar of the simulation
module, D-35, and `saved-game.ts` of saved-game code, D-213; the rule says an exemplar's comments are
copied with it).

The cut removed the qualifier together with the enumeration, so the head sentence is now wider than the
code:

1. `src/browser/sim/game.ts:566-571` (`restart`): "The run's gear goes to the character first". Base:
   "A map run ended before its completion and a death gives its gear to the character first". The code
   calls `teamAtRunStop` (`src/browser/sim/gear.ts:406-410`), which returns the team unchanged for a run
   that has ended — after a death with no use left the gear was taken, not given.
2. `src/browser/sim/game.ts:591-596` (`end`): "The run's gear goes to the character and its carried
   items are lost (D-183)". Base had the same qualifier. For a run that completed, `teamAtRunStop`
   changes nothing, and D-183 (read whole) loses carried items only "When „Zakończ” or „Restart” ends a
   map run before completion"; at a completion the bring list was deposited. The comment states D-183
   more broadly than D-183 does; the code itself complies with D-183.
3. `src/browser/sim/game.ts:639-650` (`teamAfterDeath`): "A character with no practice loses nothing
   the resurrection would have guarded, so the team stays as it is." The code returns `geared`
   (`teamAtRunEnd(…, noneLeft)`) also for a character with no practice, so the gear is taken where no use
   is left. Base carried the exception explicitly ("taken … where no use is left at `nowMs`, a
   character with no practice included"); head dropped it, so the two sentences now read as a
   contradiction.
4. `src/browser/sim/game.ts:818-831` (`advanceMinutes`): "at the first chill the rule "Zawsze →
   Eksploruj" enters the copy …". Base: "where the copy holds no rule with the action "Eksploruj"". The
   code adds it only under `!holdsRuleWith(copy.program, "explore")` (line 871).
5. `src/browser/sim/saved-game.ts:1996-2003` (`loadSavedGame`, the one export of the saved-game
   exemplar): "the reason it gives none, in the order `version`, `archetype`, `shape` (D-213)". The code
   (line 2006) gives `shape` first, for a value with no whole `version`, before `version`; base said so,
   and `guidelines/coding-saved-game.md`, rule "Odmowa zamiast wyjątku", gives that order ("wartość bez
   całkowitej `version` to `shape`, inna wersja niż bieżąca to `version`, …").

Why it matters: the task exists because comments drift from code silently and are copied from the
exemplars; this change introduces such drift in the two exemplar files. An agent reading `end` or
`teamAfterDeath` learns behaviour the game does not have. Fix: either restore the qualifier in a few
words or drop the "what" sentence altogether — both meet the rule.

Contradiction: no — the code complies with D-183 and D-221; the faults are in the comments' wording.
(Item 2 restates D-183 without its qualifier, which is noted here, not graded as a departure of the code.)

### Minor (each within the task unless stated)

- **M-1.** `src/browser/sim/game.ts:313-317` (`startRun`), the comment the rule's *Good* example
  describes ("w dwóch zdaniach: co zaczyna i dlaczego już na starcie zapisuje, czy ukończenie
  zapłaci (D-214)"). The head is one sentence, and its second part, "the state at that moment, not at
  the completion, settles it", repeats what instead of giving the reason D-214 gives (the run is judged
  by its start so that what it pays stays the same on the screen after its end and after a load, and a
  restart after the first completion pays no practice). It also folds the second mark — whether the
  completion returns a use of the resurrection (D-190) — into "will pay"; the in-body comment at line
  329 still names both. Minor: the task's own Context offered nearly this wording.
- **M-2.** `src/browser/sim/game.ts:253-260` (`nowAndNext`): the new reason "the forecast would be
  wrong, so „Potem” is the winner of `ruleSigns`" is not D-335's. D-335 *Rejected* says the forecast
  through an attack would be exact and would betray the attack minutes before it comes; its *Rationale*
  says the copy "cannot show in advance" the change. A reason written into a comment should be the
  foundation's. Fix: "so that the row does not betray an attack, a discovery or an end before it comes
  (D-335)".
- **M-3.** `tests/view/accounts-screen.test.mjs:351`: the new `decision: D-411` line quotes the whole
  sentence, down to "the other three operations act at once, with no confirmation", while the test
  checks only that „Zablokuj” is a destructive button that opens a confirmation with a destructive and a
  plain button; it checks neither the confirmation's sentence nor the other three operations. The
  template allows a quotation to end anywhere after three words
  (`.the-way/elements/decisions/template.md:292-302`), so "„Zablokuj” is a destructive button and opens a
  confirmation" says what the test holds. D-411's *Verification* `tests:` clause also does not name the
  destructive button; the script does not read the clause.
- **M-4.** `src/server/account-policy.ts:16-17` and `:24-25` (exemplar of account-policy, D-116): "D-105:
  at most 30 account messages an hour in total and three for one address …" and "D-155: a confirmation
  link works for 24 hours and a password-reset link for one hour …" put the number of the decision
  first and then copy the numbers the constants right under them already hold — the copy the rule's
  loop2 sentence ("komentarz najwyżej podaje jego numer obok powodu") is there to stop, and one that
  drifts when D-105 or D-155 changes. The author's report counts the rest of `account-policy.ts` as
  meeting the rule. The why in line 17 ("counted for the account, whose address never changes") stays.
