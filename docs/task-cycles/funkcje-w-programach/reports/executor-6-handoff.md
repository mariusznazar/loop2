# Handoff: executor of Slice 6

Method: read .the-way/task-cycle/change/SKILL.md whole and follow it. Your variant: "a slice, or the retry of a slice".
- Report path: .runs/task-cycles/funkcje-w-programach/reports/executor-6-report.md (write the file: the cycle's scripts read it; if the write is refused, return the report whole). Your directory for working copies: .runs/executor-6/
- Base of your slice: fbc3037db
- Worktree (work from its root): the worktree
- Branch: task/funkcje-w-programach
- Frozen task: .runs/task-cycles/funkcje-w-programach/task.md ; plan: .runs/task-cycles/funkcje-w-programach/plan.md (read only the passages this handoff names)
- Spec: none. Base of the task: c5b4d6638777df004ae5c0d52f55e12e76a8ab91
- Answers of step 4: trust boundary yes (saved-game reader, carried-*.ts, program-check.ts, assets/icons, screen-address.ts); irreversible operation no.
- Other files of the record directory (cycle.md, other agents' handoffs and reports) are not yours to read unless named here.
- The person who requested the cycle delegated intermediate choices to the orchestrator. Questions come back to me; ask the human nothing.
- New decisions of this task are numbered D-1140 to D-1159, as the plan's table gives.
- Another cycle merges into main first and raises the saved game's version; do not fetch, merge or push, and change no saved-game shape unless your slice says so.
- Machine limits: never run a whole tests/sim or tests/view directory or the full gate; run only the files your Checks name. Before tests or a build at least 5 GB of memory free, tests in 2 processes; npm ci, builds, tests/quality and larger test batches run in the background through: python .runs/heavy/heavy.py -- <command> ; wait for a result in a loop, not with a fixed sleep. Break code as a probe only together with the test that must catch it. A browser: one at a time, only with at least 6 GB free, headless. Dependencies are installed (npm ci done).
- Do not commit with git add -A or -a: add by path; commit messages in English in the repository's form, ending with the line "Co-Authored-By: Claude <noreply@anthropic.com>".

## Working copies (copied word for word from the cycle's skill)
An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.


## Foundation entries of your Read, at their present ranges (these hold over the plan's ranges)
- `foundations/decisions.md:12135-12178` D-291
- `foundations/decisions.md:5447-5477` D-40

Ranges of code and tests in the section below are those of the task's base; where an earlier slice changed a file, find the passage by its name.

## Answers that bind, given after the plan (the day's advisor deciding for the author, not confirmed by the author)
1. „Rozwiń na reguły” stands off, with a sentence why, where the joined condition would be deeper than the program check takes (D-1143).
2. A function used several times and changed in a map run: the chronicle gives one entry, with the number of the first use.
3. The address of a function on Programy is `#/programy/funkcja/{n}`.
4. A function used only by an ended map run: „Nie usuniesz: używa jej zakończone przejście. Zrób „Zakończ”.” — „Restart” keeps the copy.
5. Where the condition of a use holds and no rule of the function has a holding condition, or the function is empty, the collapsed row looks as a plain rule whose condition does not hold, with no reason.
6. The plaques „teraz” and „potem” stand on the collapsed row, and unfolded on the inner rule.
7. The sentences why a button stands off: „Grupa nie ma reguł.” · „Grupa używa już funkcji, a funkcja nie może używać innej.” · „Grupa ma element, który nie działa w tej wersji gry.” · „Warunek reguły ma element, który nie działa w tej wersji gry.” · „Funkcja ma element, który nie działa w tej wersji gry.” · „Połączony warunek byłby zbyt złożony.”
8. With one program: „Nie usuniesz: używa jej 1 program.”
9. The control that unfolds the row of a function is a small triangle button, as at the folding of a rule group.
(Answers 5-9 are the orchestrator's choices, sent to the advisor; they hold until the advisor changes one.)

## Your slice (word for word from the plan)

### Slice 6 — the function has its icon and its plate

- **Goal:** The one icon of every function exists: three rules bound by a golden brace, drawn from the ready grid of 16 × 16 with its own colours into `assets/icons/function.svg` by the rules of the icons of the game, on the sea-coloured plate `#1f5f66`, the token `--plate-function` with its source, Mariusz's choice M3 of the task. `src/browser/sim/data/program-functions.ts` holds the word „Funkcje”, the icon and the description of a function for the player, and nothing else. `src/browser/view/icon-look.ts` gives the look of a function; the class of the plate stands in the new stylesheet `src/browser/program-functions.css`, linked in `src/browser/index.html`, which Slices 7 to 11 fill. The table of roles of the styleguide and the page of samples gain `plate-function`. No screen of the game shows the icon before Slice 9, whose walk covers it; this slice looks at the page of samples.
- **Change:** `src/browser/tokens.css` · `assets/icons/function.svg` · `src/browser/sim/data/program-functions.ts` · `src/browser/view/icon-look.ts` · `src/browser/program-functions.css` · `src/browser/index.html` · `src/browser/kitchen-sink/role-samples.tsx` · `guidelines/styleguide-browser-view.md` · `tests/view/icons.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `src/browser/tokens.css:165-190` the plates · `src/browser/styles.css:1677-1746` the plates · `.runs/inputs/ikony_funkcje_rysunki.json` · `.claude/skills/loop2-scene-art/SKILL.md:686-722` Icons · `.runs/task-cycles/funkcje-w-programach/task.md:51-51` To do, item 22 · `.runs/task-cycles/funkcje-w-programach/task.md:121-126` question M3 · Foundation entries, row 28 · `foundations/decisions.md:11932-11972` D-291 · `foundations/invariants.md:318-328` icon-file-content · `foundations/invariants.md:507-515` design-token-sources · `foundations/invariants.md:477-485` browser-view-token-values
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads about 140 000 tokens and then has to make its change (orchestrator, plan review)
- **Risk:** trust boundary — `assets/icons/**` of the part map
- **Checks:** written first, failing: the case of the icon of a function in `tests/view/icons.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- npm run kitchen-sink`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/icons.test.mjs tests/view/game-icon.test.mjs tests/view/icon-credits.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_design_token*.py"`; `python -B -m unittest discover -s tests/invariants -p "test_icon_file_content.py"`; `python -B -m unittest discover -s tests/invariants -p "test_browser_view_token_values.py"`; `python -B -m unittest discover -s tests/quality -p "test_styleguide_length.py"`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Foundation entries, row 28

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 14 — Funkcja ma jedną ikonę, reguły spięte klamrą, na polu w osobnym, morskim kolorze. — no entry

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 28 — D-291 and D-40, one icon for every use of a function, on the plate `plate-function` that no kind of action has; in D-40 a new sentence, its quoted sentence of the five plates left as it is — D-291

