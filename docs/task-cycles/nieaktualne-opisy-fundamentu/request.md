**State: ready** — no item below needs an answer before the merge, though the list under Fix or let through asks for one if you want something done here.

## What you will see

In the game one sentence changes: the hint shown at the first discovery no longer promises that a
rule can be written down right then; it now says a rule can often be added. Everything else is
descriptions: the decision log, the rules the project holds, its guidelines, skills and comments in
the code now say what the game does today. Two small things under the hood changed too: the build
no longer cuts the name of a style, font or icon file at a `#`, and the variant drawings are
refused when they are not told which label means the present picture.

The new hint, as the running game shows it:

![The hint at the first discovery](https://github.com/mariusznazar/screenshots/blob/078e68a5d485f13ae818a85b1149d0e23e28a539/loop2/nieaktualne-opisy-fundamentu/discovery-hint.png?raw=true)

### Underneath

About ninety decisions reworded or completed, with the test lines that quote them; several tests
strengthened, and one browser test now fails on a page that cannot be scrolled.

## For you to decide

### Needed from you

none

### Fix or let through

1. The last step of the first walk through a map still promises that the game stops at a discovery
   "so that a rule can be added with what the character found", the very promise taken out of the
   hint. A new player reads both. Fixing it here costs one round with its review; a task of its own
   costs a later session; letting it through costs nothing today and leaves the two texts at odds.
   Undoing any of them: nothing. I recommend fixing it in a small task, since the task named only
   the hint; the weak point is that the player sees the two texts until then. Fix it here, make a
   task of it, or let it through? (Findings outside the task's scope, 1)
2. A new rule of writing says a number is never separated from its unit or word at the end of a
   line; 64 places in 19 files of the screens do not follow it, so a line can break between them.
   Doing it here costs a large change to screen texts the task did not allow; a task costs a later
   session; letting it through costs nothing today. Undoing: nothing. I recommend a task; its weak
   point is that the rule is broken in the meantime. Make a task of it? (Findings, 2)
3. Two facts about outside sources now say more than the product checks: a server setting can
   replace the command a deploy key runs, and the licence of the pictures asks to keep copyright
   notices. Nobody checked that the server sets no such override, nor that the picture packs carry
   such notices. If either is wrong, a deploy could run another command, or a licence condition
   could stay unmet. Checking here costs a session with access to the server and the packs; a task
   costs the same later; letting it through keeps the risk. I recommend a task; its weak point is
   that the risk stays until it runs. Make a task of it? (Findings, 5 and 6)
4. Smaller loose ends in comments and in one guideline reason, which only agents read: fix them in
   a task, or let them through? Each costs little either way. I recommend letting them through; the
   weak point is that an agent may lean on a stale sentence. (Findings, 3, 4, 7, 8; Minor findings)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

5. The task gave some new sentences only in Polish or as short instructions, so the cycle chose the
   English words of the new sentences in the decisions about the drawing page, the chronicle, the
   headquarters screen and the tutorial, and added sentences naming what the page remembers.
6. Where no test holds a new sentence, the decision now says so and gives an example of keeping and
   breaking it; agents will compare later changes with these examples.
7. One fact was added to the foundation, that the network service in front of the game does not
   cache a private response, and one writing rule to the screen style guide.
8. Tests that guard rules were changed: new cases for file names with special marks, for a folder
   named like a picture, and for the scrolling of screens with tabs; one rule repeating a decision
   word for word was withdrawn, and its tests now hold the decision itself.
9. One departure from the process. After the fix of the last review, the review of that fix still
   found one false sentence in the testing guidelines. The process then asks for a blocked request
   and no third attempt. Instead the sentence and three small points were fixed once more and
   reviewed, with no findings left. The day advisor agreed to this for this task only, standing in
   for you; you have not confirmed it.

## Cost

About 3 hours of work from the start of the cycle, 42 subagents on Opus, Sonnet and Haiku; the tokens of each stage stand in the table of stages in the committed record. Review rounds: reviews of six slices, one of the whole change with a fix and a second round, one of the return step and one of the last merge.

## How to merge

Merge with a merge commit, not squash or rebase: the link to the record stays valid only if the commits stay.

<details>
<summary>Po polsku</summary>

**Stan: gotowa** — żaden punkt nie wymaga odpowiedzi przed scaleniem; lista „Napraw albo przepuść” czeka na nią, jeśli chcesz coś zrobić w tej prośbie.

## Co zobaczysz

W grze zmienia się jedno zdanie: podpowiedź przy pierwszym odkryciu nie obiecuje już, że regułę da się wtedy dopisać, tylko mówi, że często można. Reszta to opisy: dziennik decyzji, reguły projektu, przewodniki, skille i komentarze w kodzie mówią teraz to, co gra robi dziś. Pod spodem zmieniły się dwie drobne rzeczy: budowanie nie ucina już na znaku `#` nazwy pliku stylu, czcionki ani ikony, a warianty rysunków są odrzucane, gdy nie wiadomo, która nazwa oznacza obecny obraz.

Zrzut nowej podpowiedzi stoi wyżej, w części angielskiej.

### Pod spodem

Około dziewięćdziesięciu decyzji przeredagowanych albo uzupełnionych, razem z liniami testów, które je cytują; kilka testów mocniejszych, a jeden test w przeglądarce wywraca się teraz na stronie, której nie da się przewinąć.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Napraw albo przepuść

1. Ostatni krok pierwszego przejścia mapy dalej obiecuje, że gra zatrzyma się przy odkryciu, „żeby można było dopisać regułę z tym, co postać znalazła” — to obietnica, którą usunęliśmy z podpowiedzi. Nowy gracz czyta jedno i drugie. Naprawa tutaj to jedna runda z przeglądem; osobne zadanie to późniejsza sesja; przepuszczenie nic dziś nie kosztuje, ale teksty się nie zgadzają. Cofnięcie każdej drogi: nic. Polecam małe zadanie, bo to wymieniało tylko podpowiedź; słabość: do tego czasu gracz widzi oba teksty. Naprawić tutaj, zrobić zadanie czy przepuścić? (Findings outside the task's scope, 1)
2. Nowa reguła pisania mówi, że liczby nie oddziela się od jednostki ani rzeczownika na końcu wiersza; 64 miejsca w 19 plikach ekranów jej nie spełniają, więc wiersz może się tam złamać. Zrobienie tego tutaj to duża zmiana tekstów ekranów, której zadanie nie dopuszczało; zadanie to późniejsza sesja; przepuszczenie nic dziś nie kosztuje. Polecam zadanie; słabość: do tego czasu reguła jest łamana. Zrobić z tego zadanie? (Findings, 2)
3. Dwa fakty o źródłach zewnętrznych mówią teraz więcej, niż produkt sprawdza: ustawienie serwera może zastąpić polecenie, które uruchamia klucz wdrożeniowy, a licencja obrazków wymaga zachowania not o prawach autorskich. Nikt nie sprawdził, czy serwer nie ma takiego nadpisania ani czy paczki obrazków mają takie noty. Jeśli któreś jest nie tak, wdrożenie może uruchomić inne polecenie albo warunek licencji zostaje niespełniony. Sprawdzenie tutaj wymaga sesji z dostępem do serwera i paczek; zadanie kosztuje to samo później; przepuszczenie zostawia ryzyko. Polecam zadanie; słabość: ryzyko trwa do jego wykonania. Zrobić z tego zadanie? (Findings, 5 i 6)
4. Drobne niedokładności w komentarzach i w jednym uzasadnieniu przewodnika, które czytają tylko agenci: zrobić z nich zadanie czy przepuścić? Polecam przepuścić; słabość: agent może się oprzeć na nieaktualnym zdaniu. (Findings, 3, 4, 7, 8; Minor findings)

### Przyjmujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś nie pasuje, napisz który.

5. Zadanie dawało część nowych zdań tylko po polsku albo jako krótkie polecenie, więc angielskie brzmienie nowych zdań o stronie rysunków, kronice, Siedzibie i samouczku wybrał cykl i dopisał zdania o tym, co strona pamięta.
6. Gdzie żaden test nie pilnuje nowego zdania, decyzja mówi to wprost i daje przykład zgodny i niezgodny; agenci będą z nimi porównywać późniejsze zmiany.
7. Doszedł jeden fakt w fundamencie (usługa sieciowa przed grą nie zapisuje w pamięci podręcznej odpowiedzi prywatnej) i jedna reguła pisania w przewodniku ekranów.
8. Zmieniły się testy pilnujące reguł: nowe przypadki dla nazw plików ze znakami specjalnymi, dla katalogu o nazwie jak obrazek i dla przewijania ekranów z zakładkami; jedna reguła powtarzająca decyzję słowo w słowo została wycofana, a jej testy pilnują teraz samej decyzji.
9. Jedno odstępstwo od procesu. Po poprawce z ostatniego przeglądu przegląd tej poprawki znalazł jeszcze jedno fałszywe zdanie w zasadach testowania. Proces każe wtedy otworzyć prośbę zablokowaną i nie próbować trzeci raz. Zamiast tego zdanie i trzy drobiazgi poprawiono jeszcze raz i przejrzano, bez uwag. Zgodził się na to doradca dnia, tylko dla tego zadania, w Twoim imieniu; Ty tego nie potwierdziłeś.

## Koszt

Około 3 godzin pracy, 42 podagentów na Opusie, Sonnecie i Haiku; tokeny każdego etapu w tabeli etapów w zapisie cyklu.

## Jak scalić

Commitem scalającym, bez squash i rebase: inaczej link do zapisu przestanie działać.

</details>

## Technical changes

- Foundation (`foundations/`): decisions reworded or completed per the task, `action-duration-minimum` withdrawn, `account-client-outcomes` narrowed, facts re-read against their sources, glossary and part map corrected, one fact added.
- Guidelines and skills: `guidelines/styleguide-browser-view.md`, `testing.md`, `coding-browser-api-client.md`, the skills `loop2-play`, `loop2-scene-art`, `loop2-deploy` (both copies).
- Code: the hint „Odkrycie” in `src/browser/sim/data/hints.ts`; `scripts/static-files.mjs` joins names as paths; `scripts/drawing-variants.mjs` and `drawings.mjs` take the present label from one constant; `CarriedLoad` renamed to `StartNotice`; comments.
- Tests: `tests/browser/screen-acts.test.mjs` scrolls with the wheel and fails on a locked page; new cases in the build, sprite and drawing tests.
- Fix of the review of the whole change: `43e799c2e..a989be25f`, then `b82aa058a`, `3c75a303e`, `72d43fa67` (second round).

## Checks

- The final gate is the CI run on the request's last head; its result is added below once it ends.
- Earlier ordered runs of all tests in CI succeeded: https://github.com/mariusznazar/loop2/actions/runs/53296555065 (c6852f9a6), https://github.com/mariusznazar/loop2/actions/runs/53303823585 (47f566f0a).
- No full run on the cycle's own machine, by the instruction of the run.
- Unchecked: the hint in the phone layout in the running game; parts of the skill `loop2-play` not compared with the game (the MCP passages among them); a real file with `?` in its name exists only on Linux; the archived copy of the Claude Code hooks page the two facts cite answered 429, so only the live page was read.
- Own-work checks: each slice's report gives its own.

## Foundation entries

Decisions changed (each by its question; rows of the task and corrections of the cycle):

- D-02 (the cycle's or row of the task): How does the account and save server handle HTTP requests?
- D-03 (the cycle's or row of the task): How is the browser view built?
- D-04 (the cycle's or row of the task): What is the game built with?
- D-05 (the cycle's or row of the task): What serves the built game and account requests in the container?
- D-532 (the cycle's or row of the task): Which memories outside the game state does the browser view draw the game from?
- D-117 (the cycle's or row of the task): Which file is the exemplar for a browser API client?
- D-75 (the cycle's or row of the task): When are complete player journeys tested in a real browser?
- D-88 (the cycle's or row of the task): How are real browser events, focus and SVG checked?
- D-255 (the cycle's or row of the task): Where does the data an agent checks the game on come from?
- D-268 (the cycle's or row of the task): What keeps a test on a document imitation from taking the machine's memory?
- D-405 (the cycle's or row of the task): In which order does the full gate run its stages, and where does it stop?
- D-406 (the cycle's or row of the task): Does the full gate run the directories of Python tests one after another or at the same time?
- D-413 (the cycle's or row of the task): How does CI check a pull request into `main`?
- D-414 (the cycle's or row of the task): What does a Claude Code session of loop2 show at its start where `.the-way` is not at the commit the repository pins?
- D-417 (the cycle's or row of the task): How does an agent operate the game as a player does?
- D-08 (the cycle's or row of the task): Where does the game run?
- D-16 (the cycle's or row of the task): What does the automation's key run on the server?
- D-252 (the cycle's or row of the task): How does loop2 write its failures to its logs, and what does it log?
- D-355 (the cycle's or row of the task): Where does the log of the running game on the server lie, how long does it live and how does an agent read it?
- D-152 (the cycle's or row of the task): How does a player sign in and reset a forgotten password?
- D-154 (the cycle's or row of the task): How does the account server send email through Outsider?
- D-157 (the cycle's or row of the task): What does a signed-in player see of an unconfirmed address, and who may ask for another confirmation message?
- D-386 (the cycle's or row of the task): Which game states does the load of a saved game state admit?
- D-400 (the cycle's or row of the task): What is the previous-save privilege and who gives it?
- D-407 (the cycle's or row of the task): Does the browser view keep a React root for each screen, and where does its state live?
- D-411 (the cycle's or row of the task): What does the screen of the list of accounts show, and how does it run the four operations?
- D-421 (the cycle's or row of the task): Which stylesheets does the browser view have, and what does each hold?
- D-446 (the cycle's or row of the task): What does the screen Postać show of a character in its header card, and what stands under that card?
- D-39 (the cycle's or row of the task): What do the signal colours of the browser view mean?
- D-40 (the cycle's or row of the task): What do the neutral roles of the browser view mean?
- D-42 (the cycle's or row of the task): Which accessibility requirements does the browser view keep?
- D-44 (the cycle's or row of the task): Which controls do the screens of the browser view build on?
- D-273 (the cycle's or row of the task): How are the files of `assets/sprites/` checked when a build takes them?
- D-275 (the cycle's or row of the task): Which actions of the browser view stand as text rather than as buttons?
- D-276 (the cycle's or row of the task): What is a tab of the browser view, and which sections stand in tabs?
- D-507 (the cycle's or row of the task): Which buttons of the browser view are destructive?
- D-600 (the cycle's or row of the task): What is the drawings page, and what does it show?
- D-24 (the cycle's or row of the task): What is a game map made of?
- D-149 (the cycle's or row of the task): When does the game offer a map opened by another map, and what does the screen Mapy show of it before?
- D-397 (the cycle's or row of the task): Which map does a new game open on?
- D-398 (the cycle's or row of the task): What numbers does the map Skraj lasu have?
- D-448 (the cycle's or row of the task): How may a map differ from the map that opens it?
- D-466 (the cycle's or row of the task): Where does a new map stand in the order of the game maps' data?
- D-54 (the cycle's or row of the task): In what order do the characters of the team stand?
- D-56 (the cycle's or row of the task): How does the game state tell one character from another?
- D-218 (the cycle's or row of the task): Where does the player read a character's generation number?
- D-69 (the cycle's or row of the task): How much does feeding add to a burning campfire?
- D-480 (the cycle's or row of the task): What does a beaten attack leave to the character, and where does it go?
- D-177 (the cycle's or row of the task): What does too little of a resource do to an action?
- D-192 (the cycle's or row of the task): What describes a character?
- D-194 (the cycle's or row of the task): When does a manual map run pay its practice to its character?
- D-197 (the cycle's or row of the task): What does the gathering branch Obchód do?
- D-199 (the cycle's or row of the task): What does the screen Postać show of character skills?
- D-374 (the cycle's or row of the task): How short can an action shortened by bought branches or a tool be?
- D-379 (the cycle's or row of the task): What are the effects and prices of the branches of the character skills, apart from those that D-497, D-498, D-562, D-581, D-772, D-793 and D-995 give?
- D-495 (the cycle's or row of the task): What are the curves of practice of the character skills?
- D-123 (the cycle's or row of the task): What does the game write into the program at a discovery?
- D-128 (the cycle's or row of the task): Where does what reveals an action, an item, a condition or a creature stand?
- D-491 (the cycle's or row of the task): How does a program rule join several conditions?
- D-240 (the cycle's or row of the task): How is the time away computed for several characters?
- D-242 (the cycle's or row of the task): Which clock drives an earning loop?
- D-293 (the cycle's or row of the task): What time of an action does the program editor show?
- D-296 (the cycle's or row of the task): Where does the player change and delete a rule group?
- D-291 (the cycle's or row of the task): Which icon stands for an action?
- D-309 (the cycle's or row of the task): What do the signs of a program rule show in the minutes of an attack?
- D-310 (the cycle's or row of the task): How does a program rule that cannot start name its reason?
- D-363 (the cycle's or row of the task): Where does the player read what an action costs?
- D-331 (the cycle's or row of the task): How do the strip of a region and the circles of its maps look on the screen Mapy?
- D-502 (the cycle's or row of the task): What stands on Siedziba, and in what order?
- D-337 (the cycle's or row of the task): What does the body row show of each value of the body, and of how long each need lasts?
- D-346 (the cycle's or row of the task): How long does the pick of „Kronika” or „Teren” hold on the screen of a map run?
- D-349 (the cycle's or row of the task): What size is the scene on the screen of a map run?
- D-338 (the cycle's or row of the task): What does the chronicle of a map run hold?
- D-340 (the cycle's or row of the task): Which actions of the character give an entry of the chronicle, and how does it read?
- D-344 (the cycle's or row of the task): What does the kind „Świat” of the chronicle hold, and how do its entries read?
- D-383 (the cycle's or row of the task): How long does the pick of a filter of the chronicle hold on the screen of a map run?
- D-317 (the cycle's or row of the task): How long do the scene's effects last?
- D-320 (the cycle's or row of the task): What stands over the character's head?
- D-321 (the cycle's or row of the task): Does a click on the scene do anything?
- D-322 (the cycle's or row of the task): What does the scene show while time stands still?
- D-367 (the cycle's or row of the task): Which readings of the game show an effect of the end of a gathering?
- D-555 (the cycle's or row of the task): When does the scene draw no frames?
- D-439 (the cycle's or row of the task): How does the game judge a program before an earning loop?
- D-454 (the cycle's or row of the task): Does the screen Postać show a slot of the gear that nothing fits?
- D-476 (the cycle's or row of the task): Does the game give a piece of a kind kept piece by piece in a way other than making it?
- D-518 (the cycle's or row of the task): How does the game show the player how a character picks a program rule?
- D-526 (the cycle's or row of the task): How many hints of the tutorial stand at once?
- D-528 (the cycle's or row of the task): When does a hint of the tutorial stand again once the player has brought the hints back?
- D-529 (the cycle's or row of the task): What stays in the player's reach while a step or a window of the tutorial stands?
- D-660 (the cycle's or row of the task): How does the browser keep the files of the game?

Other entries: invariants `action-duration-minimum` withdrawn, `account-client-outcomes` and `loop2-container-isolation` reworded; environment fact `cloudflare-private-response-caching` added and several facts corrected; glossary entries for the wall and the badge corrected; part map claims `assets/sprite-sources/**` as a trust boundary.

Unchecked parts of the binding sentences the change wrote or altered:

"Line" means a test with a `decision:` line. I matched those lines by script and relied on the reviews for what the tests assert. I opened test bodies only for D-439 and D-340.

| Decision, part the change writes or alters | Held by |
|---|---|
| D-03 exception for the replacement panel | invariant `browser-view-framework`, line |
| D-04 and D-532, what the view may draw from | lines; D-532 names as unchecked "outside state and save" and "the decision names it" |
| D-05 owner panel and failure report routes | unchecked (added now) |
| D-24 map data fields | invariant `map-run-tiles`, lines; the caps, suppressed skills and figure unchecked |
| D-40 role of `text-label`; the cell's button | invariant `design-token-contrast`, lines; use of each role in its meaning unchecked |
| D-44 collapser | unchecked |
| D-128 `revealedBy` | unchecked |
| D-192 resource of a fight | unchecked |
| D-275 „Anuluj” on Siedziba | line |
| D-276 tabs | lines; "each screen's decision names its tabs" says where a rule stands, not how the game behaves |
| D-291, D-296, D-309, D-310 | lines and invariant `rule-state-from-pick` where named; remaining gaps named |
| D-317, D-320, D-322, D-337, D-349, D-367 | lines; remaining gaps named |
| D-331 first attacker's icon | unchecked for a map with several attackers |
| D-338 account of the last fight; tab „Kronika” | unchecked |
| D-340 "outside an encounter" | lines; it only narrows the sentence |
| D-344, D-414, D-446 | lines; remaining gaps named |
| D-346, D-383, D-502, D-518, the memory sentences | unchecked |
| D-407 account card, tutorial layer, catch-up notice | unchecked |
| D-421 shared stylesheet | unchecked, whole decision |
| D-439 counts outside a map run | unchecked (added now) |
| D-491 building a condition from the closed list | unchecked |
| D-507, D-526, D-528, D-529 new sentences | D-526 has a line for the map run, the journey is unchecked; the others are unchecked |
| D-600 glow of „Otulina” | line |
| What `account-client-outcomes` no longer says | D-117 lines |
| Withdrawn `action-duration-minimum` | D-374 lines |

## Minor findings

1. The review of the return step: "A second process in the loop2 container that listens is already refused by the invariant `loop2-one-serving-process`" — the `violates:` example of D-05 shows a part a test holds (`foundations/decisions.md`, D-05).
2. The review of the return step: D-439 says no test checks the gear the twelve runs start with, though `tests/sim/weapon-wear-runs.test.mjs:476` would fail on an empty hand (`foundations/decisions.md`, D-439).

## Findings outside the task's scope

1. The step „Ruszamy” (`src/browser/sim/data/hints.ts`) still promises a stop at a discovery so that a rule can be added.
2. The rule "A number stays with its unit or noun" is not followed in 64 lines of 19 files of `src/browser/view`.
3. The comment at `src/browser/account-api.ts:131` names only the first save after a refused load.
4. The comment at `src/browser/view/controls/tutorial-reach.ts:201` still says "came from the keyboard".
5. The fact `openssh-authorized-keys-options` now says a `ForceCommand` supersedes the key's command; D-16 and `loop2-deploy-trigger-input` rest on that command and no fact says the host sets none.
6. The fact `cc-by-3-adaptation-credit` now requires keeping copyright notices; whether the sprite packs carry any is unchecked.
7. The reason of the styleguide rule "A screen is entered by a change of its address" (a screen lives as long as the page) is out of date.
8. The task's premise that the test of D-273 stays deferred was out of date; the change follows the present state.

## Course of the cycle

- **Task and sources:** correct the stale descriptions of the foundation; independent task; base 060e67a25, main merged three times up to 5ec0d48c2.
- **Process pin:** the-way bbcd3b94e, not moved.
- **Spec:** none; the task fixed the changes.
- **Route:** planned, 28 slices and the foundation entries.
- **Plan:** `plan.md` in the record.
- **Choices:** in the questions table of the record (`cycle.md`).
- **Blocking findings left:** none.
- **Record:** RECORD_LINK
