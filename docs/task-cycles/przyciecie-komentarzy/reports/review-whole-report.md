FAIL e367c94c5192fd3e9a7c4e77d3ccee8033ebf997

# Review of the whole change — przyciecie-komentarzy

Range `90de073b..e367c94c` (five commits, one author, no plan). `git rev-parse HEAD` in the reviewed
worktree = `e367c94c5192fd3e9a7c4e77d3ccee8033ebf997`, the head given. `.the-way` stands at the pinned
`389d57f1`.

Summary: the rule `### Comments`, the narrowing of D-82, `guidelines/testing.md`, the CSS comment and
the two `decision:` lines are made as the task gives them, and the code of every touched file stands
token for token as on the base (own check below). Two findings block: six reasons that the base
comments gave are gone (acceptance criterion 2), and five shortened comments now state behaviour the
code does not have, because a qualifier was cut with the "what".

## Findings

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

### Out of scope

none

## The author's claims, checked

- Six pattern files left unchanged (`src/browser/sim/data/resources.ts`, `src/server/app.ts`,
  `src/server/passwords.ts`, `src/server/session-store.ts`, `src/server/account-mail.ts`,
  `src/browser/account-api.ts`): every comment read whole (`.runs/review-whole/c-saved.txt`,
  `c-server.txt`, `c-view.txt`). `passwords.ts` has no comment. The others hold why comments and
  short contracts the types do not give (routes, refusal codes, the source of product text). I agree
  with the claim for these six; the remaining comments of `account-policy.ts` the author also counted
  are M-4.
- "No comment refers to a task document": confirmed; searched the touched and pattern files for
  `task N`, `slice`, `plan`, `zadani`, version history — only the schema-history comment of
  `database.ts:114-117`, which says how to add a step, not what each step added.
- `SAVED_GAME_VERSION` (`saved-game.ts:106-115`): the eight lines on when to raise the version stay,
  the history of 13–22 is gone, "a game of version 11" became "an old game" — as the task gives.
- `landUse` (`run.ts:260-267`), `minuteBeforePick` (`run.ts:557-568`), `createGameView` header, header
  of `maps-screen.tsx`: the enumerations removed are behaviour the code and its tests state; the kept
  reasons ("needs no room, since the recipe uses at least one piece", the order of events in a minute)
  are there. The losses found are in I-1 and I-2. The two comments the task names as exemplary in
  `maps-screen.tsx` (lines 275-276, 288-289) are untouched; "task 6 replaces the hint" is gone.
- Rule `### Comments` (`guidelines/coding.md:312-326`): placed after `### Size of a function and a file`
  and before `### Reformatting commits`; *Decision* D-28, *Invariant* none; *Good* and *Bad* word for
  word as in *To do* 1; the five sentences of the template in Polish; the loop2 sentence word for word
  as Q2 gives it; "Reguła obejmuje cały kod, także testy i skrypty"; the last sentence takes the
  template's "the review of each change compares its comments with the rule". Compared with
  `.the-way/product-guidelines/coding/template.md` (rule "Comments", order of rules): it agrees.
- D-82 (`foundations/decisions.md:1068-1081`): the binding sentence ends at "… kept in the record of a
  task cycle included."; *Verification* `complies` lost exactly the third point; *Rationale* now reads
  "The foundation is where a requirement that matters for the code stands for every reader." and goes
  on with "An expectation such as 2 + 2 = 4 …". As row 1 and *To do* 2 give. No other file states the
  old sentence (searched "nothing the code needs", "understood by itself", "przenosi ją do
  fundamentu", "zrozumiały sam" over the repository outside `.runs/`: no hit; positive control "2 + 2 =
  4" found both places).
- `guidelines/testing.md:99-106`: the sentence about a comment carrying information to the foundation
  is gone; "Oczekiwanie takie jak 2 + 2 = 4 nie potrzebuje źródła." stands as its own sentence.
- Item 5: `src/browser/styles.css:428-434` now reads "The destructive button, whose members D-507
  lists (D-44)." The „Odbierz” test (`tests/view/headquarters-screen.test.mjs:2210`) extends its
  existing D-44 line to the end of the sentence, "… and is the plain button in all else". That is the
  right form: the template lets a quotation begin only at the start of a sentence and wants one line
  per decision for each test (`template.md:292-302`), and the test checks `class` equal to
  `"button positive"` — no other kind — so it holds that tail. `foundation_check.py` accepts both
  lines.

## Size of the guideline files (handoff item 5)

Own count of characters ÷ 2.5 of `guidelines/coding.md`, `testing.md`, `styleguide-browser-view.md`,
`coding-browser-module.md` and `src/browser/AGENTS.md`: 297 730 characters = 119 092 on the base,
298 646 = 119 458 on the head (+366). I found no limit of 120 000 tokens, nor any limit on a set of
guideline files read together, in the foundation, the guidelines, `AGENTS.md`, `src/browser/AGENTS.md`
or `.claude/skills` (searched "120 000", "120000", "120_000", "tokens", "tokenów"); the one related
constant is `.the-way/task-cycle/slice_size.py` (`READ_LIMIT_TOKENS = 150_000`, a limit on the reading
of a slice of a plan, 2.5 characters per token), which this set stays under. So I cannot say that the
change makes any set exceed a limit: I found none.

## Declined to judge

- Comments of code files outside items 3–4 of *To do*: the task's *Out of scope* leaves them to later
  changes.
- Whether the narrow route of Q1 (no tool survey, no review of kinds) was right: settled by the task.
- Whether the comment of `game-view.ts:44-48` (`client`) lost a reason ("so the other accounts' games
  never call them"): read as a contract of who calls, not a why; not raised.

## Checks run

- `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree, head) → exit 0, "0
  errors" (`.runs/review-whole/review-whole-fc.txt`).
- `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree, head) → exit 0, "0
  error, 0 warn, 136 info" (`.runs/review-whole/review-whole-ci.txt`).
- `python -B .the-way/task-cycle/change_file_sizes.py 90de073b e367c94c` → exit 0; every code file
  shorter or equal (−199 lines in all); `guidelines/coding.md` +16.
- Size rule of D-425: `node tests/quality/eslint-size-rules.mjs` on the head (reviewed worktree) and
  `node tests/quality/eslint-size-rules.mjs .runs/review-whole/base` on a worktree of `90de073b` → both
  exit 0, both "0 functions and files over a threshold in 528 files"
  (`.runs/review-whole/size-base.txt`, `size-head.txt`). The invariant is not marked violated, so no
  mark was taken off.
- Code character for character (own check, not the author's emitter): `.runs/review-whole/tokens.mjs`
  parses each touched code file at base and head with the TypeScript 6.0.2 parser of `node_modules`
  and compares the sequences of tokens (kind and text) with comments and JSDoc left out → SAME for all
  13 files (`balance/engine.mjs`, `game.ts`, `run.ts`, `saved-game.ts`, `types.ts`, `account-card.tsx`,
  `game-view.ts`, `maps-screen.tsx`, `program-editor.ts`, `account-policy.ts`, `database.ts`, both test
  files; `.runs/review-whole/tokens-result.txt`). Positive control: a copy of base `game.ts` with one
  `===` turned into `!==` → DIFF at that token. `styles.css`: the diff touches only lines inside the one
  `/* … */` block (read).
- `npx prettier --check` on the 14 touched non-Markdown files → exit 0.
- Comments of the files of items 3–4 dumped whole with the code line after each
  (`.runs/review-whole/comments.mjs` → `c-sim.txt`, `c-saved.txt`, `c-view.txt`, `c-server.txt`) and
  read; every changed block compared with its base text in the diffs.
- Not run: `npm test` (the cycle's run, as the handoff says); the focused runs of the two test files
  (their tokens are identical to the base, and the `decision:` lines are checked by
  `foundation_check.py`); ESLint (no code token changed).
- No command ran longer than 15 minutes; the longest, the two size runs, took 25 s together.

## Reaches beyond the dispatch

- D-183 and D-221, whole (`foundations/decisions.md`), to check the comments of `end`/`restart` and the
  lost reason of `advanceMinutes`.
- `src/browser/sim/gear.ts:340-410` (`teamAtRunEnd`, `teamAtRunStop`), `src/browser/sim/understanding.ts:672-700`
  (`withFirstChillRule`), `game.ts:560-700` and `832-1003`, `saved-game.ts:1960-2015`: the code the
  comments of I-2 describe.
- `.the-way/elements/decisions/template.md:292-302`: the form of a `decision:` quotation, for item 5.
- `guidelines/styleguide-browser-view.md:795-864` and `guidelines/coding-balance-instrument.md:155-174`:
  the passages a search for comment rules ("koment") found.
- `tests/quality/eslint-size-rules.mjs`: that the size rule skips comments and takes a directory.
- `.the-way/task-cycle/slice_size.py` (by search): the only token limit found.

## Working copies

- `.runs/review-whole/base` — a detached worktree of `90de073b` for the size run and the token
  comparison; removed (`git worktree remove`), `git worktree list` holds no entry of it.
- `.runs/review-whole/ctl` — the mutated copy for the positive control; removed.
- Remainder, kept as the evidence this report cites: `.runs/review-whole/`
  (`tokens.mjs`, `tokens-result.txt`, `comments.mjs`, `c-*.txt`, `d-*.diff`, `d183-221.txt`,
  `index.md`, `sections.md`, `size-*.txt`, `review-whole-fc.txt`, `review-whole-ci.txt`). It lies under
  the ignored `.runs/`; nothing in the reviewed worktree's index or branch changed (`git status` clean).

## Unread material

Decisions of the index of my selection read whole: 3 of 52 listed in full (D-82, D-214, D-335); the
other 49 read by their binding sentences in the index (`.runs/review-whole/index.md`), and the 441
headings outside the two topical sections ("Code rules, exemplars and static checks", "Testing
discipline") run through, which led to D-183 and D-221 (reaches above).

Decisions bearing on the change and not read whole: D-28 (binding sentence only), D-44, D-411, D-507
(binding sentences and *Verification* lines, not *Rationale*), D-362, D-425, D-246, and the exemplar
decisions D-34, D-35, D-36, D-37, D-113–D-117, D-162, D-213, D-437 (binding sentences only).

Guideline files not read whole:
- `guidelines/styleguide-browser-view.md` (154 KB): only lines 795–864 and a search for comment rules;
  the change alters no user interface, only one CSS comment.
- `guidelines/coding-browser-module.md`, `coding-content-data.md`, `coding-http-application.md`,
  `coding-password-hashing.md`, `coding-database-access.md`, `coding-session-store.md`,
  `coding-account-policy.md`, `coding-browser-api-client.md`, `coding-mail-sending.md`: only a search
  for comment rules (none found); `coding-balance-instrument.md`: lines 155–174 (its rule on the header
  comment; `engine.mjs`'s header is unchanged).
- Read whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-saved-game.md`,
  `guidelines/coding-simulation-module.md`, `foundations/part_map.md`.

Invariants and glossary entries of the touched parts: not read; the change alters no test that cites an
invariant and no code token.

## Searches not found or unclear

- A limit of 120 000 tokens on guideline files read together: not found (see "Size of the guideline
  files").
- The decision of the-way's coding template that a comment must stay true to the code: not found as a
  sentence; I-2 rests on the code and on D-183, D-221 and `coding-saved-game.md`, not on a rule that
  says so.
