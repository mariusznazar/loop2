# Handoff — executor of slice 1

You are one agent of a task cycle of the-way. The orchestrator holds the delegation of the person
who requested the cycle; no answer you get is that person's approval.

## Worktree and method

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".
- Base of your slice: `cbe328163fb3693a47c8ed97754b1aaf1680ca58`, branch `task/nieaktualne-opisy-fundamentu`.
- The frozen task is `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`, the plan `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`; you open neither whole —
  what you need of them stands below. `cycle.md` and other files of the record are not yours.
- Git: English commit message with an emoji as in `git log`, `git add` by path.
- Report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/slice-01-report.md`. It is the input of the cycle's scripts,
  so write it as a file.

## Working copies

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

Your directory: `.runs/slice-01/`.

## Rules of this cycle and of this machine

- Do not touch D-207, D-208, D-239, D-247, D-404 or the invariant `new-account-first-pass`: a
  parallel task changes them. D-448, D-449, D-980 and D-1030 are read in their present wording.
- A new decision, should one be needed, is numbered from D-1675.
- The repository is public: no private path, no title of a private note, in a file or a commit.
- `npm ci` has run in this worktree; do not run it again without need.
- Before every test run or build, check that at least 5 GB of disk is free. Tests run in 2
  processes: set `LOOP2_INVARIANT_PROCESSES=2`, and do not run two test files at once.
- `npm test -- <file>` takes exactly one file. Never run the whole gate, nor the whole of
  `tests/sim` or `tests/view`.
- `tests/quality/*` and any larger batch of test files (and `npm ci`) run in the background
  through the shared queue of this machine, also for your own agents:
  `python the shared heavy-run queue script -- <command>`. The time a command waits in
  the queue does not count against its limit. Wait for a result by reading the output in a loop,
  not by one long fixed sleep.
- Break code on trial only together with the test that is to catch the break, and restore it.
- Never use `git stash`: other sessions share its stack.
- A Bash hook of this machine may refuse a first call and print a file of rules: read it and
  repeat the call.

## Your section of the plan (copied from `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`)

The line *Read* is given under "What to read" with the current ranges; "Depends on" is done.

### Slice 1 — facts, glossary, part map and the decisions of building and running

- **Goal:** The ready words of each entry are in the plan's section Ready wordings, item by item, and in the rows of the task named in *Read*; they are taken word for word, and only what joins them to the sentence is the executor's. The fifteen facts of the environment that the Ready wordings name, the glossary entries `reading` (without „the third form”) and `wall`, and the invariant `loop2-container-isolation` stand in their new words, the fact of Foundation entries, row 2 stands already, written before this slice; `cloudflare-origin-cache-control` stays, and D-660 names the new fact in *Based on*. The part map says what *To do* 4 asks except its first item, the boundary of `assets/sprite-sources/**`, which another slice makes: `agent-workflow` depends on `browser-view` and no longer gives the reading of the reference programs as the reason of its dependence on `balance-tools`, `build-tools` says „for a test the gate runs that needs a Docker daemon” and depends on `deployment`, `test-helpers` depends on `product-foundation`. The decisions D-02, D-05, D-08, D-16, D-152, D-154, D-240, D-242, D-255, D-268, D-355, D-405, D-406, D-411, D-413, D-414 and D-417 stand as their rows and the Ready wordings give; D-417 gives the numbers of question 6 as a calculation and names no private note. `tests/flaky-tests.md` loses the line numbers 1234 and 1221, and `.git-blame-ignore-revs` gains acc52c903, 479f426de and ff5ecc5db, each by its full hash with a comment as the entries there have. In each decision this slice touches in its binding words, in *Verification* or in a test that holds it, the clause `tests:` leaves *Verification* (*To do* 2): first each part the clause names is matched with a test that carries a `decision:` line for it; a part whose test lacks the line gets one only where this slice changes that test file, and any other part with no such line goes to the unchecked parts, with what an agent compares. Nothing left gives `none`. Here that is D-355 and D-414. Every changed decision holds at most 600 binding words.
- **Change:** `foundations/decisions.md` · `foundations/environment_facts.md` · `foundations/glossary.md` · `foundations/invariants.md` · `foundations/part_map.md` · `tests/flaky-tests.md` · `.git-blame-ignore-revs`
- **Read:** see below
- **Model:** same — many entries of five kinds of the foundation, and a source of each fact to open and quote exactly
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/agent_workflow/test_the_way_pin_hook.py` · `npm test -- tests/invariants/test_cross_part_imports.py` · `npm test -- tests/agent_workflow/test_tracked_file_private_paths.py`
- **Depends on:** none

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — `private` nie pozwala Cloudflare zachować pliku we wspólnej pamięci podręcznej, dopóki reguła pamięci podręcznej nie nadpisuje nagłówka serwera. — `cloudflare-private-response-caching`

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — `private` keeps a file out of the shared cache of Cloudflare until a cache rule with an Edge Cache TTL overrides the headers of the server — `cloudflare-private-response-caching`

## What to read (ranges as the files stand now)

A file is read whole before you change it, save where it is too large for that: then by these
ranges and by search.

- `.the-way/elements/decisions/template.md`
- `.the-way/elements/decisions/skill/SKILL.md`
- `.the-way/elements/environment-facts/template.md`
- `.the-way/elements/environment-facts/skill/SKILL.md`
- `.the-way/elements/glossary/template.md`
- `.the-way/elements/glossary/skill/SKILL.md`
- `.the-way/elements/invariants/template.md`
- `.the-way/elements/invariants/skill/SKILL.md`
- `.the-way/elements/part-map/template.md`
- `.the-way/elements/part-map/skill/SKILL.md`
- `guidelines/testing.md`
- `foundations/environment_facts.md:887-891` loop2-host-installed-copies-agree
- `foundations/environment_facts.md:881-885` loop2-app-log-file-names
- `foundations/environment_facts.md:114-118` eslint-recommended-rules
- `foundations/environment_facts.md:120-124` typescript-eslint-typechecked-rules
- `foundations/environment_facts.md:126-130` ruff-default-rules
- `foundations/environment_facts.md:132-136` shellcheck-default-bash-checks
- `foundations/environment_facts.md:959-963` claude-code-hook-exec-form
- `foundations/environment_facts.md:953-957` claude-code-session-start-hook-output
- `foundations/environment_facts.md:1050-1054` cloudflare-origin-cache-control
- `foundations/environment_facts.md:9-13` openssh-authorized-keys-options
- `foundations/environment_facts.md:78-87` cc-by-3-adaptation-credit
- `foundations/environment_facts.md:234-238` cloudflared-image-identity
- `foundations/environment_facts.md:312-316` argon2-native-platform
- `foundations/environment_facts.md:324-328` express-session-store-contract
- `foundations/environment_facts.md:366-370` session-proxy-security
- `foundations/glossary.md:278-282` reading
- `foundations/glossary.md:328-332` wall
- `foundations/invariants.md:105-113` loop2-container-isolation
- `foundations/invariants.md:125-133` loop2-deploy-trigger-input
- `foundations/part_map.md:3-35` browser-view
- `foundations/part_map.md:83-138` build-tools
- `foundations/part_map.md:152-171` agent-workflow
- `foundations/part_map.md:218-229` test-helpers
- `foundations/part_map.md:181-216` deployment
- `foundations/decisions.md:2031-2044` D-10
- `foundations/decisions.md:2070-2088` D-12
- `foundations/decisions.md:21-42` D-02
- `foundations/decisions.md:201-221` D-05
- `foundations/decisions.md:1979-2003` D-08
- `foundations/decisions.md:2147-2174` D-16
- `foundations/decisions.md:3591-3605` D-152
- `foundations/decisions.md:3623-3634` D-154
- `foundations/decisions.md:11653-11677` D-240
- `foundations/decisions.md:11724-11773` D-242
- `foundations/decisions.md:1424-1490` D-255
- `foundations/decisions.md:1628-1707` D-268
- `foundations/decisions.md:2411-2424` D-355
- `foundations/decisions.md:1756-1771` D-405
- `foundations/decisions.md:1773-1786` D-406
- `foundations/decisions.md:5181-5192` D-411
- `foundations/decisions.md:1788-1805` D-413
- `foundations/decisions.md:1807-1822` D-414
- `foundations/decisions.md:1824-1889` D-417
- `foundations/decisions.md:18239-18250` D-660
- Foundation entries, row 2 — `cloudflare-private-response-caching`

## Passages of the task and the plan

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 144-144 (Decisions in play):

- D-414 (loop2#136-3, #136-6): „each time with both commits and the repair command” → „each time with the pinned commit, what `.the-way` stands on, and the repair command”; w *Rationale* „git missing or no submodule pinned” → „git missing, no repository, or no submodule pinned”.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 158-159 (Decisions in play):

- D-255 (F-70): „a solved map needs a tuned program that the repository does not hold”, „the repository holds no program that solves a map” i „a tuned program that the repository lacks” → znikają; dochodzi, że stan po rozwiązanej mapie daje też program wzorcowy z testów. Wybór zostaje.
- D-268 (F-73): „the largest file of tests, which peaked at 1076 MiB, would have only 1.4 times its peak as room” → odrzucenie opiera się na szczycie 1279 MiB sprzed podziału tego pliku. Limit zostaje.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 163-166 (Decisions in play):

- D-405 (F-71): „the Node tests take about one minute” i „about 15 minutes” → liczby z F-71, z datą: etap Node 191–205 s, jego szczyt pamięci 5,1–5,7 GiB, bramka lokalnie 17–26 minut. Zdania, które z nich wynikają („nobody has measured that peak”, zysk około minuty, „the gate keeps that minute”), też się zmieniają; wybór zostaje.
- D-406 (F-72): „a run of the whole gate takes 23 to 31 minutes against 18 to 20 minutes” → mówi, że to pomiar wczesnej wersji bramki, i podaje późniejsze przebiegi z F-72: od 17 min 8 s do 26 minut, po naprawie z #228 około 19. To przebiegi równoległe, a nowego pomiaru po kolei nie ma, i zdanie to mówi.
- D-413 (loop2#135-2): „so a Linux machine is the one the tests of containers are made for” → „so a Linux machine runs the tests of containers without Docker Desktop”.
- D-417 (loop2#144-1): „A cropped picture of the scene costs far less than a picture of the whole screen, and a text read of the game is not cheaper than a screenshot of it” → „a text read of the game is not automatically cheaper”; zdanie mówi, że to ocena z wyliczenia, a nie pomiar, z liczbami z odpowiedzi 6, i że zapis tego wyliczenia nie jest dostępny dla czytelnika repozytorium.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 170-170 (Decisions in play):

- D-660 (loop2#239, punkt 5): „`private` keeps out of shared caches, the one in front of the server included” → bez zmiany; *Based on* dostaje nowy fakt z *To do* 6.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 179-179 (Decisions in play):

| D-05 | „the `/api/` account and save routes” | „the `/api/` routes: account, save, the owner panel and the report of a browser failure” | Ten sam proces obsługuje też panel właściciela (`src/server/owner-routes.ts`) i zgłoszenie błędu przeglądarki (`/api/browser-failure`). | luka |

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 37-41 (To do):

4. Mapa części, `foundations/part_map.md`:
   - (F-59) `assets/sprite-sources/**` wchodzi do *Trust boundary* części `browser-view`, a tabela granic w `guidelines/testing.md` dostaje wiersz o tym katalogu, który wskazuje testy odmowy w `tests/craftsman-sprites.test.mjs`. Skrypt sklejający te obrazki nie jest nową drogą wejścia do `assets/sprites/`, więc odroczenie testu z D-273 zostaje.
   - (F-59) `agent-workflow` dostaje w *Depends on* `browser-view`, bo `.claude/skills/loop2-scene-art/preview.mjs` czyta obrazek sceny.
   - (loop2#155-3) Zdanie o `agent-workflow`, które zaczyna się od „It holds as well the skill to measure the balance”, nie podaje już czytania programów wzorcowych jako powodu zależności od `balance-tools`. Zależność zostaje, bo skill uruchamia przyrząd balansu.
   - (loop2#89-1) W zdaniu o `build-tools` „for a test of the test gate that needs a Docker daemon” staje się „for a test the gate runs that needs a Docker daemon”.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 42-49 (To do):

5. (loop2#151-7) Hasło `reading` w `foundations/glossary.md` nazywa odczyt w fakcie o otoczeniu bez słów „the third form”.
6. Fakty o otoczeniu, `foundations/environment_facts.md`:
   - (F-14, F-78) `loop2-host-installed-copies-agree` i `loop2-app-log-file-names` zaczynają się od „On 2026-11-14”.
   - (F-77) `eslint-recommended-rules`, `typescript-eslint-typechecked-rules`, `ruff-default-rules` i `shellcheck-default-bash-checks` podają liczbę i miejsce reguł zamiast pełnych list, w brzmieniu z F-77.
   - (F-79, F-80) `claude-code-hook-exec-form` i `claude-code-session-start-hook-output` dostają cytaty ze strony, która się zmieniła, nową kopię w archiwum i datę odczytu. W pierwszym „the project root where the session started” staje się „the directory the session started in”.
   - (loop2#239, punkt 5) Dochodzi fakt: Cloudflare nie zachowuje we wspólnej pamięci podręcznej pliku, którego nagłówek `Cache-Control` ma `private`, dopóki reguła pamięci podręcznej z ustawieniem Edge Cache TTL nie nadpisuje nagłówków serwera. Opiera się na nim D-660. Fakt `cloudflare-origin-cache-control` zostaje, bo mówi o czym innym: że Cloudflare nie usuwa `private` z nagłówka. Źródła, czytane 2027-01-01:
     - https://raw.githubusercontent.com/cloudflare/cloudflare-docs/210b0049bf37704aa47e8f3b156f1bc121e2e11c/src/content/docs/cache/concepts/default-cache-behavior.mdx § Default cache behavior — „unless an [Edge Cache TTL cache rule](/cache/how-to/cache-rules/settings/#edge-ttl) overrides the headers.” · „Cloudflare **does not** cache the resource when:” · „The `Cache-Control` header is set to `private`, `no-store`, `no-cache`, or `max-age=0`.”
     - https://raw.githubusercontent.com/cloudflare/cloudflare-docs/210b0049bf37704aa47e8f3b156f1bc121e2e11c/src/content/docs/cache/how-to/cache-rules/settings.mdx § Edge TTL — „Completely ignore any cache-control header on the response and instead cache the response for a duration specified in the timing dropdown.”

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 66-66 (To do):

10. (loop2#199-11) `.git-blame-ignore-revs` dostaje commity `acc52c903`, `479f426de` i `ff5ecc5db`, które tylko formatują.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 106-107 (Questions to settle):

- 6. Czy zdania D-417 o koszcie obrazka sceny i odczytu tekstu opierają się na pomiarze? (loop2#144-1)
  - Answer: nie, to wyliczenie i oszacowanie. Obraz ekranu 1280 × 800 to około 1334 tokeny, a wycinek sceny 400 × 240 około 135, oba z wzoru w dokumentacji modelu. Odczyt tekstu gry miał 5184 znaki, czyli około 1300 tokenów przy przyjętych czterech znakach na token.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 220-220 (Settlements to record):

| 2 | `private` nie pozwala Cloudflare zachować pliku we wspólnej pamięci podręcznej, dopóki reguła pamięci podręcznej nie nadpisuje nagłówka serwera. | environment fact | „To do” 6, loop2#239, punkt 5; przyjął doradca dnia za autora 2027-01-01, z warunkiem, niepotwierdzone przez autora | czy D-660 dostaje źródło i czy fakt podaje warunek |

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 414-429 (Ready wordings, facts of the environment):

- `loop2-host-installed-copies-agree`: begins „On 2026-11-14, on the test server's host, `cmp` prints no difference …”, the rest unchanged.
- `loop2-app-log-file-names`: begins „On 2026-11-14, the names that `ls -1 /var/log/loop2-app.log*` lists …”, the rest unchanged.
- `eslint-recommended-rules`: „The `recommended` set in @eslint/js 10.0.1 holds 64 rules, each at `error` with no configured options.”
- `typescript-eslint-typechecked-rules`: „The flat `recommendedTypeChecked` set in typescript-eslint 8.71.2 composes `base`, the TypeScript-file `eslintRecommended` compatibility rules and `recommended-type-checked`, and so enables 47 rules at `error` with no configured options and disables 26.”
- `ruff-default-rules`: „Ruff 0.17.1 selects by default, without preview, the 407 rules its constant `DEFAULT_SELECTORS` lists.”
- `shellcheck-default-bash-checks`: the sentence stays; of its quotations two stay, `Analyzer.hs § checkers` and `Interface.hs § emptyCheckSpec`, and the other places stand without one.
- These four keep their addresses and places; the source of each of the first three quotes the one line that opens the list.
- `claude-code-hook-exec-form`: „the project root where the session started” → „the directory the session started in”. The second quotation and the last one are replaced by § Exec form and shell form — "Exec form and shell form support the same path placeholders. In either form, your script can read the CLAUDE_PROJECT_DIR environment variable." and § Reference scripts by path — "${CLAUDE_PROJECT_DIR}: the directory the session started in, which is the worktree when you start with the --worktree flag."
- `claude-code-session-start-hook-output`: the sentence stays; the first quotation is replaced by § Hook input and output — "To show the user a message, return the systemMessage field, which some events discard or deliver elsewhere." · § SessionStart decision control — "Return the field for each one, in addition to the JSON output fields available to all hooks:"
- Both facts of Claude Code take the archived copy https://web.archive.org/web/20261222145959/https://code.claude.com/docs/en/hooks, 2026-12-22, and the date of the executor's own reading of it.
- `openssh-authorized-keys-options`: after the `SSH_ORIGINAL_COMMAND` environment variable comes „, unless a `ForceCommand` directive of sshd_config supersedes it,”; the source adds "Also note that this command may be superseded by a sshd_config(5) ForceCommand directive." D-16 and the invariant `loop2-deploy-trigger-input` are read beside it: they speak of no `ForceCommand`, and the report says whether the exception touches them.
- `cc-by-3-adaptation-credit`: „to provide, reasonably to the medium,” → „to keep intact all copyright notices for the work and to provide, reasonably to the medium,”; the source adds "keep intact all copyright notices for the Work and provide, reasonable to the medium or means You are utilizing:".
- `cloudflared-image-identity`: the quotation is “ENTRYPOINT ["cloudflared", "--no-autoupdate"]”, without backslashes.
- `argon2-native-platform`: the sentence ends at „tested on Ubuntu 22.04 x86-64.”; the words on this product's target image go.
- `express-session-store-contract`: the source adds, from the same README, "This required method is used to get a session from the store given a session ID (sid)." · "This required method is used to destroy/delete a session from the store given a session ID (sid)." · “This recommended method is used to "touch" a given session” · "potentially resetting the idle timer."
- `session-proxy-security`: the source adds, from the same function `issecure`, “var header = req.headers['x-forwarded-proto'] || '';”.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 351-353 (Ready wordings):

- D-02, *Rationale*: „the saved-state size limit and input checks still need to be designed with the API, and no default request-size limit is assumed to fit” → „the saved-state size limit and the input checks are the project's own, since no default request-size limit is assumed to fit”
- D-08, Rationale: the remark of the operator's check of the Cloudflare panel repeats D-10 almost word for word: leave it in D-10 and point to D-10 here
- D-16, *Rationale*: „the operator's count of 2026-11-13 found 5 accounts, none of another person” → point to D-12, which holds the count

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 366-367 (Ready wordings):

- D-152, *Rejected*: „while the game's final domain is unsettled” → struck
- D-154, *Based on*: „10.0.14” → the manifest of version 10.2.1, the one installed (`package-lock.json`; fact `nodemailer-require-tls`); open that manifest before naming it

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 375-376 (Ready wordings):

- D-240, heading: „When and how is the time away computed?” → „How is the time away computed for several characters?”
- D-242, Relations: add „derives from D-190”, nothing else

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 378-381 (Ready wordings):

- D-255, *Rationale*: „and a solved map needs a tuned program that the repository does not hold” → strike; say that a reference program of the tests (`tests/sim/reference-programs.mjs`) also gives a state after a solved map
- D-255, *Rationale*: „the repository holds no program that solves a map” → struck
- D-255, *Rejected*: „every state after a solved map needs a tuned program that the repository lacks” → struck
- D-268, *Rejected*: „which peaked at 1076 MiB” → the rejection rests on the peak of 1279 MiB the file had before its division; the limit stays

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 390-391 (Ready wordings):

- D-355, *Verification*: „naming no user” → „naming no user but root”
- D-355, *Rationale*: „may refuse to rotate without a user to rotate as” → strike the risk: `su root root` removes its cause

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 398-400 (Ready wordings):

- D-405, *Rationale*: „the Node tests take about one minute” → dated measurements: the Node stage 191–205 s, its peak of memory 5.1–5.7 GiB, the gate 17–26 minutes on a developer's machine; a gain of over 3 minutes at most, against a peak that is now measured and speaks for keeping the stages apart; the sentences that follow („nobody has measured that peak”, „the gate keeps that minute”, „about 15 minutes”) go with it, in *Rejected* too; the choice stays
- D-406, *Rejected*: „23 to 31 minutes against 18 to 20 minutes” → say that it measured an early version of the gate; later parallel runs took from 17 min 8 s to 26 minutes, about 19 after the repair of pull request #228; no new measurement one after another exists, and the sentence says so
- D-411, *Scope*: „browser-view, account-server” → „browser-view · account-server”

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 409-410 (Ready wordings):

- `loop2-container-isolation`, invariant: „mounts no volume other than the account volume of loop2” in place of the clause without a verb
- `wall`, glossary: A wall is a map that asks for something new that improves the result — an item, a spell or another idea of a program — as distinct from a map that brings a new rule into its solving condition (D-448).
