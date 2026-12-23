---
title: "loop2: serwer i kopie bazy — log awarii, liczba kont, limit próśb o maile, reset po zgubionej odpowiedzi, pliki gry w przeglądarce"
status: draft
created: 2026-12-22
updated: 2026-12-23
tags: [zadanie]
related: "the project note in the author's private notes"
---

## Po co to

- **Jak jest dziś:** dwa polecenia administratora nie zapisują w logu części awarii, instrukcja zawyża około dwa razy liczbę kont, których kopie się zmieszczą, reset gry po zerwanym połączeniu kończy się nieprawdziwym zdaniem o innej przeglądarce, a gra pobiera się w całości przy każdym otwarciu.
- **Kto to odczuwa:** Mariusz przy awarii i przy każdym otwarciu gry, a także pozostali gracze, jeśli już są.
- **Co jeśli nic:** ile kont jest dziś na serwerze i czyje są, nie wiadomo. Jeśli grają też inni, zagrożenie maili jest już dziś; do tego ktoś policzy miejsce na kopie dwa razy za wysoko, a jedna osoba może na godzinę zablokować wszystkie maile o haśle i potwierdzeniu adresu.

# loop2: serwer i kopie bazy — log awarii, liczba kont, limit próśb o maile, reset po zgubionej odpowiedzi, pliki gry w przeglądarce

Status: ready for cycle
Project relation: independent
Defect introduced by: https://github.com/mariusznazar/loop2/pull/46 · https://github.com/mariusznazar/loop2/pull/71 · https://github.com/mariusznazar/loop2/pull/96

## Description

### Need

- Gdy polecenie blokady konta albo polecenie uprawnienia do poprzedniego zapisu padnie na nieprzewidzianym błędzie, ślad zostaje tylko na ekranie, a agent szukający przyczyny w pliku logu nic nie znajduje.
- Dziennik decyzji i instrukcja wdrożenia podają zawyżoną liczbę kont, warunki już spełnione i zdania o stanie, którego już nie ma.
- Gracz, którego reset całej gry się udał, ale odpowiedź zginęła, czyta, że reset się nie udał, a potem, że grał w innej przeglądarce.
- Gracz pobiera całą grę przy każdym otwarciu, bo serwer zabrania przeglądarce zachowywać pliki.
- Jedna osoba może zużyć 30 maili na godzinę, które serwer wysyła wszystkim, prosząc o nowe hasło dla dziesięciu kont albo klikając „Wyślij ponownie”; przez tę godzinę nikt nie dostanie maila z hasłem ani z potwierdzeniem adresu.
- Plik bazy kont ma 799 z 800 dozwolonych linii, więc następna zmiana w nim zacznie się od podziału.
- Zadanie idzie równolegle z projektami 3 i 5, więc nie obejmuje kodu gry, który one zmieniają.

### To do

1. Instrukcja wdrożenia, skill `loop2-deploy`: gotowe polecenia, które człowiek uruchamia dla `account-block` (rozdział „Blocking a player account”) i `account-previous-save`, dopisują do `/var/log/loop2-app.log` także linię nieprzewidzianej awarii tego polecenia (`"failure":"uncaught"` z jego nazwą w `"place"`), tak jak robi to już polecenie dla `account-role`. Zdania obok poleceń mówią to samo; znika „is not appended”.
2. Decyzja D-230 i akapit „The limit per backup is about 25 MB” w `references/backup_and_restore.md` podają liczbę kont przy dwóch pełnych zapisach na konto, bieżącym i poprzednim (razem 128 KiB):
   - dziś wybrany sposób, siedem kopii i ósma w trakcie wysyłki: ok. 190 kont;
   - odrzucone sposoby liczone tak samo, z jedną kopią w trakcie wysyłki: 14 kopii ok. 100 kont, 28 kopii ok. 50, 3 kopie ok. 380;
   - z instrukcji znika „against the 440 expected”, a w to miejsce nie wchodzi inne porównanie.
3. Decyzja D-228: zdanie „Mikrus Strych is the destination when it passes…” brzmi „Mikrus Strych is the destination; when backups stop fitting there or a restore from it fails, another device outside the game server host is used.” Z uzasadnienia znika „need a practical check”, a przykłady w *Verification* pasują do nowego zdania.
4. Serwer przyjmuje z jednego adresu sieciowego najwyżej 5 próśb o wiadomość w kroczącej godzinie, licząc razem prośby o odnośnik do nowego hasła i prośby „Wyślij ponownie” o potwierdzenie adresu (Q5):
   - liczy się każda poprawnie zapisana prośba o nowe hasło, także o adres bez konta, oraz każda prośba „Wyślij ponownie” zalogowanego gracza z niepotwierdzonym adresem; wiadomość wysłana przy zakładaniu konta się nie liczy, a prośba odmówiona przez ten limit nie zajmuje miejsca;
   - ponad limit prośba o nowe hasło dostaje dokładnie tę samą odpowiedź co zawsze, przed jakąkolwiek pracą na koncie, a serwer nic nie zapisuje i nie wysyła;
   - ponad limit „Wyślij ponownie” dostaje dzisiejszą odpowiedź o limicie i zdanie „Za dużo wiadomości. Spróbuj ponownie za godzinę.”;
   - adres sieciowy bierze się tą samą drogą co przy limicie zakładania kont, licznik stoi w pamięci z tymi samymi granicami (D-103), a gdy tabela adresów jest pełna, prośba jest traktowana jak ponad limit; tabela adresów jest wspólna z logowaniem i zakładaniem kont;
   - odmowa przez ten limit nie zostawia linii w logu (D-252);
   - limity D-105 zostają. Decyzja D-223 opisuje nowy limit zamiast jego braku i nie mówi już o kontach samego operatora ani o późniejszym przeglądzie.
5. Decyzja D-111 mówi, że w produkcji jedynym dozwolonym trybem pośrednika jest `cloudflare-tunnel`. Istniejący test odmowy startu z trybem `loopback-proxy` w `tests/startup.test.mjs` wskazuje to zdanie.
6. Fakt `mikrus-tunnel-outbound-tcp` traci drugą część zdania, od „; this observation establishes…”. Uzasadnienie D-10 zamiast „container connectivity still needs observation on the host” mówi, że kontener łączący grę z Cloudflare widziano na serwerze 2026-11-14 w stanie „healthy”, który jego sprawdzenie daje tylko przy czynnym połączeniu.
7. Fakt `local-storage-lasting` mówi tyle, ile jego cytat: „spans multiple windows”, bez „of a site”.
8. `references/backup_and_restore.md` przy każdej wzmiance, że w logu kopii szuka się wpisu z 03:17, mówi, że log zapisuje czas UTC, więc wpis ma zimą godzinę 02:17, a latem 01:17.
9. `SKILL.md` i `references/backup_and_restore.md` skilla `loop2-deploy` wymieniają poprzednie zapisy graczy wśród tego, co trzyma baza i jej kopia.
10. Skill `loop2-play` mówi, że przeglądarka bez okna domyślnie nie pokazuje pasków przewijania, więc nie widać w niej zwężenia układu, które gracz ma w Chrome na Windows. Cykl sprawdza to zdanie w przeglądarce, zanim je zapisze, a gdy sprawdzenie pokaże co innego, zapisuje to, co zobaczył.
11. Gra rozpoznaje własny reset całej gry („Zacznij od nowa” → „Wszystko”), którego odpowiedź zginęła albo nie mówi, co się stało, np. strona błędu tunelu albo błąd 500 lub 503 serwera, tak jak przy zapisie (D-209):
    - od razu pobiera zapis z serwera; gdy serwer nie ma żadnego, reset się udał i gracz widzi nową grę ze zdaniem „Gra zaczyna się od nowa, a poprzednia czeka jako poprzedni zapis.”;
    - gdy serwer dalej ma zapis, stoi dzisiejsze zdanie o nieudanym resecie i gra idzie dalej;
    - gdy zapisu nie da się pobrać, stoi to samo zdanie i gra idzie dalej;
    - w obu tych przypadkach gra pamięta, że wyniku resetu nie zna, dopóki serwer nie przyjmie jej następnego zapisu (Q7);
    - gdy serwer odmówi następnego zapisu i nie ma żadnego zapisu gry, a gra pamięta taki reset, gracz widzi nową grę, bez zdania o innej przeglądarce, a nad nią, aż je zamknie, jak zdanie o stracie z D-286: „Gra jednak zaczęła się od nowa. To, co zdarzyło się po komunikacie, że się nie udało, przepadło. Poprzednią grę przywróci „Przywróć poprzedni zapis” na ekranie Programy.” (Q1);
    - gdy to zapis przed „Wyloguj”, wylogowanie idzie dalej, jak dziś po odmowie;
    - gdy to zapis przed ponownym „Zacznij od nowa” albo „Przywróć poprzedni zapis”, gracz widzi tę samą nową grę ze zdaniem wyżej, a ponowna czynność się nie wykonuje;
    - brak sesji prowadzi tam, gdzie dziś; prawdziwy zapis z innej przeglądarki dalej wygrywa.
12. Przeglądarka zachowuje pliki gry, ale przy każdym otwarciu pyta serwer, czy są aktualne, i gdy się nie zmieniły, dostaje odpowiedź 304 bez treści. Pliki idą z nagłówkiem `Cache-Control: private, no-cache` i z odciskiem pliku (ETag). Strona główna (`index.html`, także pod `/`) i każda odpowiedź pod `/api/` zostają `no-store`, tak jak każda inna odpowiedź, która ma go dziś, np. 404 i przekierowanie (Q2). Wystarcza odcisk, który Express liczy z rozmiaru i czasu pliku, więc po wdrożeniu, które na nowo zbudowało grę, gracz raz pobiera całość (Q8).
13. `src/server/database.ts` dzieli się tak, żeby został w nim zapas przed granicą 800 linii, bez zmiany zachowania serwera i bez nowego wyjątku od limitu. Połączenie z bazą, schemat i transakcje zostają w tym pliku, który dalej jest wzorem (D-114), a lista plików w `guidelines/coding-database-access.md` obejmuje nowe (Q3).
14. Uzasadnienie D-137 mówi, że ryzyko przejęcia zalogowanej przeglądarki właściciela (podgląd adresów graczy i blokowanie kont z panelu) jest przyjęte także przy obcych graczach, że przyjął je doradca dnia, a Mariusz jeszcze go nie potwierdził, i że sposobem na później jest ponowne pytanie o hasło w panelu. Znika „while the server holds five accounts, all the human's” i „to be judged again when the game opens to others” (Q6).
15. Każda zmiana skilla stoi tak samo w `.claude/skills/` i `.agents/skills/`.

### Acceptance criteria

- Ponad limitem z punktu 4 odpowiedź na prośbę o nowe hasło ma ten sam status, treść i nagłówki co poniżej limitu.
- Żadna zmiana nie wymaga czynności na serwerze ani nowej wersji bazy kont.
- Po zmianie pliku gry na serwerze przeglądarka, która zachowała poprzedni, dostaje nowy przy najbliższym otwarciu gry.

### Questions to settle

- Q1. Gra nie zna wyniku resetu, gracz gra dalej, a następny zapis ujawnia, że reset zaszedł. Co widzi gracz?
  - Answer: nową grę ze zdaniem, że reset się jednak udał, że gra od poprzedniego komunikatu przepadła i jak wrócić do poprzedniego zapisu.
  - Not chosen:
    - stara gra idzie dalej i zapisuje się na serwerze — reset trzeba powtórzyć, a reset zrobiony w tym czasie w innej przeglądarce też by cofnęło
    - bez zmiany — fałszywe zdanie o innej przeglądarce i ta sama strata
  - Source: doradca dnia w imieniu Mariusza, 2026-12-23: „1a”; „tekst komunikatu mówi też, że gra od poprzedniego komunikatu przepadła, jeśli gracz grał dalej, i jak wrócić do poprzedniego zapisu”; „tekst o resecie przyjęty”
- Q2. Czy przeglądarka zachowuje pliki gry?
  - Answer: tak, i przy każdym otwarciu pyta serwer, czy są aktualne; strona główna zostaje bez zachowywania.
  - Not chosen:
    - nazwy plików zależne od treści — zmienia skrypt budowania, który zmienia projekt 5; zysk ponad wybrany sposób to ok. 20 krótkich zapytań przy otwarciu
    - bez zmiany — pełne pobieranie przy każdym otwarciu, ok. 395 kB, po krajobrazach ok. 510 kB
  - Source: doradca dnia w imieniu Mariusza, 2026-12-23: „2a (z rezygnacją z b)”
- Q3. Czy plik bazy kont dzielimy teraz?
  - Answer: tak, bez zmiany zachowania.
  - Not chosen:
    - przy pierwszej zmianie, która go dotknie — tamto zadanie będzie dłuższe
  - Source: doradca dnia w imieniu Mariusza, 2026-12-23: „3a”
- Q4. Co z dwiema uwagami o skillach wydzielonymi na później?
  - Answer: trafiają do zadania o nieaktualnych opisach, które idzie po projektach 3 i 5.
  - Not chosen:
    - osobne zadanie — jeszcze jedna pozycja na liście dla dwóch drobiazgów
    - porzucić — agent może trafić na nieaktualny opis
  - Source: doradca dnia w imieniu Mariusza, 2026-12-23: „bez nowego zadania. Obie uwagi dopisuję do istniejącego zadania o nieaktualnych opisach”
- Q5. Czy prośby o nowe hasło dostają limit na adres sieciowy, zanim zagrają inni?
  - Answer: tak, 5 na godzinę, wspólnie z „Wyślij ponownie”; limit nie zdradza, czy konto istnieje.
  - Not chosen:
    - limit tylko dla nowego hasła — droga przez „Wyślij ponownie” zostaje
    - bez limitu, z zapisanym ryzykiem — jedna osoba może blokować maile bez końca
  - Source: doradca dnia w imieniu Mariusza, 2026-12-23: „1a”; „limit nie może zdradzać, czy konto istnieje, więc po przekroczeniu odpowiedź przy nowym haśle jest dokładnie taka jak zwykle. Adres sieciowy bierz tą samą drogą co limit zakładania kont.”
- Q6. Czy panel właściciela zostaje, jak jest, gdy grają inni?
  - Answer: tak; ryzyko przyjął doradca dnia, Mariusz go jeszcze nie potwierdził.
  - Not chosen:
    - panel pyta ponownie o hasło, gdy od logowania minęło np. 15 minut — nowe okno, nowa ścieżka na serwerze i zmiana kilku decyzji; sposób na później
    - blokowanie tylko poleceniem na serwerze — znika funkcja zrobiona celowo, a adresy graczy dalej widać
  - Source: doradca dnia w imieniu Mariusza, 2026-12-23: „2a”; „w dzienniku zapisz, że ryzyko przyjął doradca dnia, a Mariusz go jeszcze nie potwierdził, i że wariantem na później jest ponowne pytanie o hasło”
- Q7. Czy gra pamięta reset o nieznanym wyniku także wtedy, gdy zaraz po nim serwer miał jeszcze zapis?
  - Answer: tak, do następnego przyjętego zapisu.
  - Not chosen:
    - pamięta tylko wtedy, gdy zapisu nie dało się pobrać — gdy serwer wykona reset chwilę później, zostaje fałszywe zdanie o innej przeglądarce
  - Source: doradca dnia w imieniu Mariusza, 2026-12-23: „1a, 2a, przyjmuję cały dokument”
- Q8. Czy po wdrożeniu gracz pobiera od nowa także pliki, których treść się nie zmieniła?
  - Answer: tak, raz po każdym wdrożeniu, które na nowo zbudowało grę.
  - Not chosen:
    - odcisk liczony z treści pliku — 304 także po wdrożeniu, za trochę kodu serwera i testów
  - Source: doradca dnia w imieniu Mariusza, 2026-12-23: „1a, 2a, przyjmuję cały dokument”

## Context

- Materiał: `the foundation review of 2026-12-22 in the author's private notes`, F-15–F-20 i grupa R-3; `the critique of decisions of 2026-12-22 in the author's private notes`, punkt 21. Zalecenia F-15–F-20 Mariusz przyjął 2026-12-22; F-15 zastępuje Q5. Na pytania z 2026-12-23 odpowiadał doradca dnia, wyznaczony do tego przez Mariusza.
- Słowa Mariusza z 2026-12-23: „pchałbym tak dużo na razj ka się da, bo mam furę tokenów do wykorzystania i mało czasu, więc może być drożej, byle było szybciej”.
- Decyzja doradcy dnia z 2026-12-23: kolejność „po projekcie 3” nie obowiązuje, zadanie idzie równolegle z projektami 3 i 5, a pozycje, które dotykają kodu gry zmienianego przez nie, są wydzielone na później.
- Gałęzie `task/krajobrazy-map`, `task/strona-przegladu-rysunkow` i `task/wytwarzanie-rzemieslnika` porównano z `main` (80866e7c) 2026-12-23: żadna nie zmienia `src/server/`, `src/browser/view/page-swap-acts.ts`, `src/browser/view/game-saver.ts` ani skilli `loop2-deploy` i `loop2-play`. Wspólne pliki to `foundations/decisions.md` i, z wytwarzaniem, `foundations/environment_facts.md`, w innych wpisach.
- Skrypt budowania `scripts/build.mjs`, `scripts/static-files.mjs` i `tests/invariants/test_application_build_output.py` zmienia projekt 5; to zadanie ich nie rusza.
- Liczby kont: Strych daje 200 MB. 200 MB / 8 = 25 MB, a 25 MB / 128 KiB ≈ 190. Przy 14, 28 i 3 kopiach dzielnik to 15, 29 i 4: ok. 102, 53 i 381. Dotychczasowe liczby odrzuconych sposobów (220, 110, 1000) nie liczyły kopii w trakcie wysyłki, a liczba główna ją liczyła.
- „440” zgadza się z rachunkiem 200 MB / 7 / 64 KiB ≈ 436, czyli bez ósmej kopii. To wniosek z liczb; źródła liczby nie znaleziono.
- Poprzedni zapis do 65 536 bajtów trzyma tabela z `src/server/database.ts`, komentarz „in a table of its own, so the reset's delete…”.
- Uwaga przeglądu o powtarzaniu wyszukiwania w kroku 8 odtwarzania (loop2#148-2) jest już spełniona: oba miejsca mają warunek „the printout has as many lines as the number after `tail -n`”.
- Dziś nagłówek `Cache-Control: no-store` nadaje `src/server/app.ts` każdej odpowiedzi na żądanie z danymi pośrednika, także plikom gry. Odpowiedzi kont pod `/api/` zostają `no-store` (D-109).
- Lokalna próba z 2026-12-23: Express z `private, no-cache` podał `main.js` z odciskiem pliku (ETag), a ponowne zapytanie z tym odciskiem dostało 304.
- Dokumentacja Cloudflare, czytana 2026-12-23: „If origin returns `private` in `Cache-Control` then preserve it.” (https://developers.cloudflare.com/cache/concepts/cache-control/, tabela „Conditions”, wiersz „Browser Cache TTL is set.”). O połączeniu `private, no-cache` i o przekazaniu odpowiedzi 304 strony nie mówią wprost.
- Reset: `resetWhole` w `src/browser/view/page-swap-acts.ts`; wzór rozpoznania własnego zapisu: `answered` w `src/browser/view/game-saver.ts`. Serwer odpowiada na reset 204 także wtedy, gdy nie ma czego przenieść.
- Limit w pamięci: `admitRegistration` w `src/server/account-policy.ts`; prośby: `paths.passwordResetMessage` i `paths.confirmationMessage` w `src/server/account-routes.ts`. Test „a reset message counts against the limits shared…” w `tests/http.test.mjs` wysyła z jednego adresu więcej niż 5 próśb i trzyma zdanie D-223, więc zmienia się razem z decyzją.
- Ile kont istnieje dziś na serwerze i czyje są, nie sprawdzano; ocena w Q5 i Q6 zakłada, że grają też inni.
- Wytyczne części, których zadanie dotyka: `guidelines/coding.md`, `coding-http-application.md`, `coding-database-access.md`, `coding-browser-module.md`, `testing.md`, `styleguide-browser-view.md`. Braków w nich nie znaleziono.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

### D-10 — How do players reach loop2 on the server?

> Players reach loop2 at `https://loop2.mariusznazar.com/` through an encrypted remotely managed Cloudflare Tunnel, whose `cloudflared` connector is a second service of the loop2 Compose project with its own memory limit and forwards internally to `http://app:3000`. The application publishes no host port, and the tunnel's published hostname replaces loop2's proxied AAAA record, Origin Rule and Configuration Rule. Deployment pins the official connector image by version and digest, uses HTTP/2 over IPv4, and waits for both application health and an active connector connection before reporting success.

- Zmienia się tylko uzasadnienie (punkt 6).

### D-111 — When is account configuration sufficient to start the server?

> Production requires valid `LOOP2_DATABASE_PATH`, `LOOP2_SESSION_SECRET_FILE`, `LOOP2_PUBLIC_ORIGIN`, `LOOP2_PROXY_MODE`, `LOOP2_MAIL_FROM`, `LOOP2_SMTP_HOST`, `LOOP2_SMTP_PORT`, `LOOP2_SMTP_USER` and `LOOP2_SMTP_PASSWORD_FILE`, and every partial or invalid explicit configuration refuses before listening; wholly unconfigured non-production may serve public files with JSON 503 from known account routes, without anonymous gameplay or generated-secret, in-memory-database or MemoryStore fallback. The configured origin is HTTPS without credentials, non-root path, query or fragment; the signing file is at most 16 KiB of UTF-8 JSON containing a nonempty array of distinct base64url strings, each encoding exactly 32 random bytes with the newest first; the sender is one address of printable ASCII with exactly one `@` and no whitespace or address delimiter, the SMTP host at most 253 characters of labels of ASCII letters, digits and hyphens joined by dots, the port a decimal integer from 1 to 65535, the login text of at most 254 characters without whitespace or control character, and the password file a regular file of at most 1 KiB of UTF-8 that decodes to a password with no control character that is nonempty once every U+FEFF is taken out, so an empty file, a file of byte-order marks and nothing else and a trailing newline are refused while a byte-order mark followed by other characters is accepted with the mark dropped by the decoder, read once; unreadable or invalid settings report their setting or path rather than contents, and startup does not contact the mail service. After configuration and required resources validate, a start with neither listen variable set retains `127.0.0.1:3000` and the existing occupied-address error, and startup failure or shutdown disposes opened resources.

- Dochodzi człon o trybie pośrednika w produkcji (punkt 5). Akapit zostaje w granicy długości wpisu.

### D-223 — Does a request for a password-reset link have a limit of its own per client address?

> A request for a password-reset link has no limit of its own per client address, and only the limits of D-105 bound it. This holds while only the operator has accounts, and the decision is reviewed before the game's address is given to other players, if abuse has become real.

- Zmienia się cała: limit na adres sieciowy jest (punkt 4, Q5). Źródło w *Based on* zostaje.

### D-102 — How are account attempts limited?

> Five failed logins for one normalized email address within a rolling 15-minute window lock that address for 15 minutes from the fifth failure; success clears pre-lock email history but not IP failures, a locked address remains locked even for correct credentials, and a successful password reset clears that address's failures and lock and leaves the client address's failures as they are. One client IP admits at most 20 failed logins per rolling 15 minutes and five successfully created accounts per rolling hour, with in-flight reservations counted before asynchronous password work so concurrency cannot overshoot those limits. Invalid or duplicate registrations do not consume successful-account slots, and a capacity refusal is not a credential failure.
>
> Every refusal by a limit, or by the busy check of passwords, reads „Za dużo prób. Spróbuj ponownie za kilka minut.”, but for a registration that the account limit of its client address refuses, which reads „Z tej sieci założono już kilka kont. Spróbuj ponownie za godzinę.”.

- Obowiązuje; jej limit zakładania kont jest wzorem okna i adresu dla punktu 4.

### D-103 — Where are attempt counters kept and how is password work bounded?

> Attempt histories live in bounded process memory, with at most 10,000 live email keys and 10,000 live IP keys, fixed-size digests for email keys and threshold-bounded histories; restart or deployment clears them. Expired entries release capacity, live restrictions are not evicted to admit another key, and full capacity refuses work. One bounded admission gate without a waiting queue covers password hashing and verification, including dummy verification for an unknown account, with a concurrency cap selected by measurement within the container memory budget and slots released only when the actual operation completes.

- Obowiązuje także dla nowego licznika (punkt 4).

### D-105 — How is sending account email limited?

> The account server sends at most 30 account messages per hour in total and at most three per email address per hour (per account, whose address never changes, D-159). Above either limit no message is sent and the player is told to try later, by the sentence of D-157 for a confirmation message and, for a password-reset message, by the ending of the one answer of D-222, „Gdy wiadomość nie przyjdzie, spróbuj ponownie później.”; no monthly sending cap applies.

- Zdania wiążące zostają; uzasadnienie „accepts through D-223 that the hourly limit too can be exhausted” zmienia się razem z D-223.

### D-157 — What does a signed-in player see of an unconfirmed address, and who may ask for another confirmation message?

> A signed-in player whose email address is unconfirmed sees in the menu „Konto” „Adres e-mail niepotwierdzony.” in `text-secondary` and the shared button „Wyślij ponownie”, both gone once the address is confirmed. Only a signed-in player asks for another confirmation message, and it goes only to the address of that player's own account. Right after registration and after each sending asked for, the sentence in that place gives the outcome of the sending: „Wysłaliśmy odnośnik potwierdzający na <adres>.” in `text-secondary` when the message was sent, „Za dużo wiadomości. Spróbuj ponownie za godzinę.” above a limit of D-105, „Nie udało się wysłać wiadomości. Spróbuj ponownie później.” when the sending failed and the account client's sentence of its failure when the request for a message fails for another reason than an address already confirmed, the last three in `warning`, each beside „Wyślij ponownie”.

- Zdanie „Za dużo wiadomości. Spróbuj ponownie za godzinę.” stoi też ponad nowym limitem (punkt 4).

### D-222 — What does a request for a password-reset link answer?

> Every request for a password-reset link whose address is well formed under D-99 gets one and the same answer, which leaves before any work on an account and without waiting for the mail server, so neither its content nor its time tells what became of the request; the page then shows „Jeśli to konto ma potwierdzony adres, wysłaliśmy na niego odnośnik. Gdy wiadomość nie przyjdzie, spróbuj ponownie później.” under the form „Nie pamiętam hasła”, in `text` with a bar on its left in its own colour (D-279) and never in `positive`, and the form stays with its address field empty and with „Wróć do logowania”. An address not so written gets „Podaj adres e-mail w postaci nazwa@domena.” under the field and nothing is sent: the form holds that condition, and so does the server, which refuses such an address with that sentence. Only after the answer does the server record and send a link, and only for an account with a confirmed address that is not blocked and within the limits of D-105, and a failure of that work shows only in the server's log.

- Odpowiedź zostaje jedna; ostatnie zdanie wymienia obok limitów D-105 także nowy limit (punkt 4).

### D-137 — How is a player account blocked and unblocked?

> The operator blocks and unblocks a player account, named by its email address normalized as at login, with a command run in the `loop2` container, which reports that the account was blocked or unblocked, that it was already in the state asked for, or that no account has that address, and which changes nothing when it refuses. Blocking marks the account blocked, deletes every session of the account and stops every emailed link of the account in one transaction; unblocking clears the account's blocked mark and restores no session and no link. The `loop2-deploy` skill describes the command, and only a human runs it on the server.
>
> An account with the owner role (D-410) also blocks and unblocks a player account, named by its email address in the body of `POST /api/owner/block` or `POST /api/owner/unblock` of the owner panel, which the server answers only to a valid session of such an account, with the same effects in the same one transaction and the answers `blocked`, `already-blocked`, `unblocked` or `not-blocked`, JSON 404 with the code `unknown-account` where no account has that address, and which changes nothing when it refuses. The panel never blocks an account that has the owner role, the caller's own included: the transaction of the block reads the role and the server answers JSON 409 with the code `owner-not-blockable`, also where a second connection gave the role just before the block, and the command stays beside the panel as the emergency way, for a panel that does not work and for an account with the owner role that is to be blocked. The address in the body of the four routes of the panel is normalized as at login, and an address written as no address is the address of no account.

- Zmienia się tylko uzasadnienie (punkt 14).

### D-286 — How long does the page's sentence stand above the game?

> A sentence the page puts above the game, such as „Adres e-mail potwierdzony.”, stands above the first screen the game opens on and leaves at the first change of screen. A sentence that says what the player has lost or has to fix — the notice of a carried game and the sentence of a discarded saved game state (D-96) — stands instead above every screen, through each change of screen, until the player closes it with a button of its own, or until the game it stands above is no longer on the page. The notice of what a reset of a part of the game lost (D-546) stands the same way.
>
> A sentence the player closed does not come back after a reload, and one not closed may be gone after a reload, no field of the saved game state being kept for it. Where no save of a carried or a new game was stored before the reload, the page opens the same document anew, and the sentence of that opening stands.

- Dochodzi zdanie z Q1, które stoi, aż gracz je zamknie (punkt 11).

### D-228 — Which failure does the database backup survive?

> A completed, consistent backup of the account and save database is stored outside the game server host, so the accounts and saved game states can be restored to the latest retained backup after that host is lost. Mikrus Strych is the destination when it passes a capacity and restore check with the planned retained backups; otherwise another device outside the game server host is used.

- Drugie zdanie zmienia się jak w punkcie 3.

### D-230 — How often is a database backup made, and how many stay?

> One backup of the account and save database is made each night, seven stay at the destination, and the latest is at most a day old. The seven are the weekday files `loop2-accounts-<1..7>.sqlite.age`, one for each day of the week by the UTC date of the run, so a night's backup replaces the one made seven days earlier. Only the schedule a human installed or a human's hand run replaces a backup, no command deletes one, and nothing reads the destination's list of files.

- Zdania wiążące zostają; zmieniają się liczby w uzasadnieniu i w *Rejected* (punkt 2).

### D-355 — Where does the log of the running game on the server lie, how long does it live and how does an agent read it?

> Just before a deployment replaces the containers of the game, it appends the whole log of the application and of the tunnel connector to `/var/log/loop2-app.log` on the test server, and when that append fails it says so in the deploy log and goes on; both services run under the `local` log driver of Docker with its default rotation, which bounds the log of a running container at about 100 MB. `logrotate` rotates the file weekly, or sooner when it grows large, and keeps four rotated generations, so a line of the game's log lives in its container until the next deployment and in the file for about four weeks, and a human's run of `account-block`, of `account-previous-save` or of `account-role` appends to the same file the JSON lines of the command, those only. An agent reads the log of a running container with `docker compose logs --tail`, and the file and its generations with a bounded `tail`, `grep` or `zgrep`, each through the `mikrus` MCP server, while a human creates the file with the owner of the deployment account, installs the rotation configuration and reinstalls the deploy script.

- Bez zmiany; punkt 1 doprowadza do niej instrukcję.

### D-402 — How does an account with the privilege start the game anew, in whole or in part?

> An account with the previous-save privilege has on the screen Programy the control „Zacznij od nowa”, which opens a window with the fields „Postacie”, „Skrzynka”, „Mapy”, „Odkrycia” and „Programy” and the shortcut „Wszystko”, which ticks all five and which all five ticked by hand equal; „Odkrycia” ticks and locks „Postacie”, and the window says why. The window says before the confirmation what vanishes, that the present game goes to the place of the previous save, from which it can be restored (D-544), and that a previous save already there is replaced. The click that opens the window changes nothing, with no field ticked the window cannot be confirmed, and an account without the privilege has no such control.
>
> „Postacie” takes the characters with their practice, branches, gear and loops and the manual map run with its backpack, and brings the resurrection back in full; „Skrzynka” empties the chest and leaves worn gear, the map run and the loops; „Mapy” leaves open the maps a new game opens, makes the characters forget which maps they completed and closes the map run and the loops as D-546 gives; „Odkrycia” brings the Understanding back to that of a new game; „Programy” leaves one empty program, the map run and the loops going on with their copies. „Mapy” acts before „Skrzynka”, so with both the backpacks are lost, and with „Mapy” alone what does not fit in the chest is, and the window says so. „Wszystko” gives a new game, its hints from the start, while every other scope keeps the moment the game was made, the hints shown, the pace and the counters of numbers.
>
> After the confirmation the page saves the present game first, the game standing still from then on as D-207 gives, with the control disabled and „Wyloguj” not pressable, and where that save does not succeed, nothing is reset, the game goes on and one sentence says so. A reset of a part then makes the next game from the state just saved, at the revision that save was given, and saves it at once with the mark of D-204, one sentence above it saying that the previous game waits as the previous save. That sentence names as well the program kept from the copy of a map run, and what did not fit in the chest is named in a notice of its own above the game, which stands as D-286 gives (D-546).
>
> For „Wszystko” the page then sends `POST /api/saved-game-reset`, and the server, in one transaction that reads the account's blocked state, its privilege and its saved game state, moves the saved game state to the previous save (D-399) and leaves the account with none, answering 204 also where there was nothing to move. On 204 the page replaces the game with a new one built as for an account with no saved game state, revision 0 and no save sent at once, with one sentence above it that the game starts anew and the previous game waits as the previous save; D-209 is unchanged, so a save of the old game that reaches the server later, based on a revision other than 0, is refused.
>
> Where an error that no code of the game handled came first (D-323), a reset that succeeds closes the game that stood, with its saving, and builds none, so the page shows the waiting screen with the sentence of the failure alone. An outcome of the saver of the game a reset built is not held for the logout of the old game, which may still wait for its answer.

- Akapit o „Wszystko” zyskuje regułę resetu o nieznanym wyniku (punkt 11, Q1), a z uzasadnienia znika „a reset whose answer is lost shows its failure sentence and heals itself…”.

### D-209 — Which browser's save of the game state does the server accept?

> The server gives each save of the game state it accepts a revision one higher than the one before, starting at 1, and accepts a save only when it names as its basis the revision of the saved game state the server holds, or 0 where the account has none, refusing every other. The browser whose save it refuses so drops its unsaved game state, loads the server's saved game state — a manual map run that went on coming back paused (D-212) — shows „Gra została zapisana w innej przeglądarce. Wczytano ten zapis.” in `warning` on the header line of D-208 until its first successful save, and plays on from the loaded state, saving as D-207 gives, except where the next paragraph lets its game go on.
>
> Where the game does not know the outcome of a save it sent since the last revision it learned, because no answer came or the answer does not say what became of the save, it first fetches the server's saved game state, and when the save time of that state (D-248) is that of one of those saves, the state is its own save: the game takes over its revision and at once sends the current game state, with no sentence of another browser, nothing taken back and a map run going on, and the save found counts as accepted, also for the mark of D-204. The game remembers each such save, however many, until it learns a revision from the server. Another browser's save of the same millisecond is taken for the game's own and overwritten, which is accepted.

- Obowiązuje; dochodzi wyjątek: odmowa zapisu, gdy serwer nie ma żadnego, a gra pamięta reset o nieznanym wyniku, nie jest zapisem z innej przeglądarki (punkt 11).

### D-05 — What serves the built game and account requests in the container?

> One Node.js process running Express 5 serves both the built game's static files and the `/api/` account and save routes in the loop2 container. An unmatched `/api/` request receives an API error, not the game's HTML page.

- Bez zmiany; jej uzasadnienie wymaga ostrożnych reguł zachowywania plików (punkt 12).

### D-114 — Which file is the exemplar for database access?

> The exemplar for kind `database-access` is `src/server/database.ts`, and its kind guidelines are read before adding or changing a database-access file. Database access owns the SQLite connection, transactional schema initialization, bound SQL values and connection disposal, independently of HTTP and password hashing.

- Bez zmiany znaczenia; po podziale wzorem zostaje `src/server/database.ts` (punkt 13).

### D-425 — How large may a function and a file of the code be?

> A function holds at most 200 lines of code and a file at most 800, lines counted without comments and blank lines and the lines of a nested function counted in the function that holds it. The limit on a function covers every file that ESLint checks under D-29 — the application, the scripts, the tests, the balance instrument, the JavaScript of the three agent-workflow directories D-29 names and the two root configuration files — and the limit on a file covers the same files outside `tests/`.
>
> Two exceptions stand whole over a threshold and no other does: the function `accountRoutes` in `src/server/account-routes.ts`, which is the one function that registers the routes of the server, nearly all of its lines being functions nested in it, and the file `src/browser/sim/saved-game.ts`, which keeps the whole turning of a saved document into game state, or into a refusal, in one checked file at a trust boundary. Adding an exception takes a human-accepted change of this decision.
>
> The rule runs as an ESLint run of its own, with the two size rules of ESLint alone, apart from the run on `eslint.config.mjs` that D-29 holds; that run leaves the rule set of D-29 and its configuration as they are, and is no change of D-29.

- Bez zmiany; żaden nowy wyjątek (punkt 13).

### D-252 — How does loop2 write its failures to its logs, and what does it log?

> Loop2 adopts all six rules on failures and logs of the coding template of its pinned the-way and departs from none of them. A log line of its Node.js code is one JSON object on one line, written through `console` with no library and under fixed field names, while its Bash scripts keep their own text, a line in the browser's console is plain text, and what a command prints to whoever ran it — the readiness line of the server, the sentence of `account-database-check` in the log of an image build, the report of `measure-passwords` for the script that ran it — is no log line, and where the command works on no value of a player's, as `account-database-check` does on a temporary database and `measure-passwords` on made-up passwords, its failure keeps the error's text there and gets no failure line in the log form of this decision, with `failure`, `kind`, `code` and `place`; the sentence by which `account-block`, `account-previous-save`, `account-role` or `account-backup` answers the operator is the matter of D-354.
>
> The product logs changes of a player's account and of access to it and operations that change what runs on the server or its backup, and no progress of a game and no housekeeping, and an agent adds alone an item that fits this principle, an identifier of a thing included, while anything that points to a person takes the human's consent. A change of the role of an account and each operation of the owner panel are such changes: each leaves one line with the number of the account changed, written after a change only, and no address and no number of the account of the owner who acted.

- Bez zmiany; odmowa przez nowy limit nie zostawia linii w logu (punkt 4).

## Settlements to record

Candidates: 7 shown, 7 accepted — 2026-12-23

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Gdy odpowiedź na reset całej gry zginie, gra pyta serwer o zapis i, gdy nie ma żadnego, pokazuje nową grę; gdy wyjdzie to dopiero przy następnym zapisie, mówi też, że gra od nieudanego komunikatu przepadła. | sentence of D-402 | Q1 | czy zachować starą grę |
| 2 | Przeglądarka zachowuje pliki gry i przy każdym otwarciu pyta serwer, czy są aktualne; strona główna i odpowiedzi pod `/api/` nie są zachowywane. | decision | Q2; „If origin returns `private` in `Cache-Control` then preserve it.”, https://developers.cloudflare.com/cache/concepts/cache-control/, „Conditions”, czytane 2026-12-23 | czas zachowywania plików i nazwy zależne od treści |
| 3 | Z jednego adresu sieciowego serwer przyjmuje najwyżej 5 próśb o wiadomość na godzinę, razem o nowe hasło i o potwierdzenie adresu, i nie zdradza przy tym, czy konto istnieje. | sentence of D-223 | Q5 | liczbę, wspólność licznika i odpowiedź ponad limit |
| 4 | Panel właściciela zostaje bez ponownego pytania o hasło także przy obcych graczach; ryzyko przyjął doradca dnia, Mariusz go jeszcze nie potwierdził. | sentence of D-137 | Q6 | czy ryzyko jest dalej otwarte |
| 5 | Kopie idą na Mikrus Strych; inne miejsce wchodzi, gdy przestaną się mieścić albo odtworzenie się nie uda. | sentence of D-228 | punkt 3; przyjęte zalecenie F-17, Mariusz, 2026-12-22 | czy wybór miejsca dalej jest warunkowy |
| 6 | W produkcji jedynym trybem pośrednika jest `cloudflare-tunnel`. | sentence of D-111 | punkt 5; przyjęte zalecenie F-19, Mariusz, 2026-12-22 | czy warunek w kodzie jest zamierzony |
| 7 | Na kopie wystarczy miejsca dla ok. 190 kont z dwoma pełnymi zapisami. | sentence of D-230 | punkt 2; przyjęte zalecenie F-16, Mariusz, 2026-12-22 | podstawę rachunku odrzuconych sposobów |

## Out of scope

- Nazwy plików gry zależne od treści: zmieniają skrypt budowania, który zmienia projekt 5.
- Sprawdzenie zdania o kolorze klatki w skillu `loop2-scene-art` i porównanie całego skilla `loop2-play` z ekranami gry: po projektach 3 i 5, w zadaniu o nieaktualnych opisach: `the task about outdated descriptions in the author's backlog` (Q4).
- Ponowne pytanie o hasło w panelu właściciela: sposób na później (Q6).
- Próba odtworzenia kopii (D-234) i każda inna czynność na serwerze.

## Podjęcie

```text
/the-way-implement-task the task's note in the author's backlog
```
