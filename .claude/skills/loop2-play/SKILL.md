---
name: loop2-play
description: How an agent runs the game on this computer and operates it in a real browser as a player does - npm run local over HTTPS, an account through the login card, Playwright CLI with Playwright MCP where the CLI fails, the phone layout with touch, motion from frames, a screenshot, ending the start. Use to check a screen or a change in the running game or to run it locally.
---

# loop2-play

`npm run local` builds the game and runs it on this computer over HTTPS, with a database made for
that start. An agent operates it in a real browser with Playwright CLI, and with Playwright MCP
where the CLI fails (D-417). A check made here touches neither the test server nor a player's save.

This inspection adds to what a person checks and replaces none of it. Nothing of it stays in the
repository of loop2: no script, no frame, no snapshot, no screenshot. The permanent tests in a real
browser stand apart, in `tests/browser/`, and `npm test` runs them (D-75, D-88, D-405). They hold
the measure of every screen and of the login card in both layouts, the tabs while a screen scrolls,
a rule dragged to another group, a copied rule group in sight under the tabs of the phone layout, the
focus after a change of the address, a save whose answer was lost, the card with the drawing of the
map of a journey keeping its height, and the table under it its place, as other tiles are marked in
the computer layout, and the window „Autorzy grafiki” scrolled, its „✕” on no text of its list. Their
browser runs with hidden scrollbars, so they see none: neither that of a page, which narrows the
layout for a player, nor that of a frame that scrolls. You
still look at what no test of them sees: whether the changed screen looks right and reads well, its
other states, the motion, and every act of the player outside that list. Passed tests are no look
at the screen. A defect you mend that only a browser shows gets a scenario there
(`guidelines/testing.md`, the recipe of the level browser test). A screenshot you show the human
goes to the public repository `github.com/mariusznazar/screenshots` and reaches the description of
the request as an image (section "Show a screenshot to the human"); the rest of its evidence goes
into the report.

Run every command below in the repository's root: Playwright CLI finds its setting for the local
certificate, `.playwright/cli.config.json`, from the directory it is called in. The setting of the
phone layout, `.playwright/cli.phone.config.json`, is named in the command that uses it (section
"Check the phone layout").

## Start the game

Run `npm run local` as a background command and wait for its line:

```text
Local game: https://127.0.0.1:53211 (Ctrl+C or npm run local:stop ends it)
```

That address is the game, and the system picks its port at each start, so read it from the line.
The line above it, `Loop: http://127.0.0.1:…`, is the server behind the address; a browser cannot
sign in there. A line with `"failure":"mail"` and `"code":"ESOCKET"` in the output is expected:
mail goes to an address where nothing answers.

Each start has a database of its own under `.runs/local-start/` and removes those of the starts it
does not find running, so an account lives until the next start; a start whose process number is
in use and whose port takes a connection and stays silent counts as running. Two starts side by side
stay apart in two browsers or sessions: in one, they share the session cookie, so signing in on one
signs you out of the other.
Every account is made through the login card, with a made-up address at `example.test`.

**An account with the owner role.** The owner panel, the list of accounts, is for an account whose role is
`owner` (D-410), and only a person gives that role, with the command `account-role`. In a local
start, make the account first, then give the role with that command against the database of the
start, never by editing the database. The database is
`.runs/local-start/<process>-<port>-<mark>/accounts.sqlite`, the directory being the one whose port
is the port of the line `Local game:`. Run from the repository's root while the start runs
(`npm run local` has built `dist/server/`):

```sh
LOOP2_DATABASE_PATH=.runs/local-start/<process>-<port>-<mark>/accounts.sqlite node dist/server/account-role.js owner owner@example.test
```

The command exits 0 when the account has the role. Sign in with that account after it, and the menu
„Konto” holds the link „Panel właściciela”. To fill the list with several accounts at once, the
request of the card does it: `POST /api/accounts` with the body `{"email", "password",
"passwordConfirmation"}` and the header `Origin` set to the address of the start; make the password
of ASCII letters, since a non-ASCII one sent from a shell of this computer is mangled and the account
then does not sign in.

## Operate the game with Playwright CLI

Playwright CLI is the first way of operating the game (D-417).

The browser `playwright-cli open` starts has no window, and such a browser shows no scrollbars by
default. So it does not show how the layout narrows for a player in Chrome on Windows, where the
scrollbar of a page takes its width from the page.

`playwright-cli` is a program installed on the computer, not a dependency of the repository. Where
`playwright-cli --version` fails, stop and tell the human: installing it is their step.

```sh
playwright-cli open https://127.0.0.1:53211
playwright-cli snapshot
playwright-cli fill <ref> "agent@example.test"
playwright-cli click <ref>
playwright-cli --raw eval "() => console.log('--- reload ---')" && playwright-cli reload
playwright-cli eval "document.body.innerText.match(/Minuta[^\n]*/)[0]"
```

Wherever this skill says to reload, reload with that whole line: it first writes the mark of the
reload into the console (section "Save the console and the chronicle", which gives the way of
Playwright MCP too).

`snapshot` lists the page with a reference for each element; references change after a reload, so
take a new snapshot before the next click. The session has no window and closes by itself after an
hour. Its working files go to `.playwright-cli/`, which git ignores.

The steps of the tutorial stand at the first visit of Siedziba with a character in the team, of Mapy
and of Postać, and a window such as „<name> nabiera wprawy” where a part first opens. Nothing under
them takes a click: „Pomiń” closes the steps of a screen, and a window has a button of its own.

The way into a map run:

1. The page opens on the login card, on „Zaloguj się”. Press „Załóż konto” in its switch first, then
   fill „Adres e-mail”, „Hasło” (at least 12 characters) and „Powtórz hasło”, and click „Załóż konto”
   under the fields. The menu „Konto” then says „Nie udało się wysłać wiadomości. Spróbuj ponownie
   później.”, which is expected here.
2. In „Drużyna”, fill „Imię nowej postaci” in the tile at the end of the cards and click „Załóż”. A new
   team has that tile open; a team that holds a character opens it with „+ nowa postać” first.
3. Click „Mapy” in the bar, then the circle „Skraj lasu” on the strip of the region „Las” (a link named by
   its state and its map, „Czeka Skraj lasu” before the map is solved), which opens the page of the map,
   then „Wejdź jako <name> →” in its card „Wyślij na wyprawę”. It sends the character picked in the card,
   the first that can be sent unless you pick another tile. The first map run of a game starts paused, under the
   window „Jak myśli <name>”: the line reads „Minuta 0 (pauza)” and no minute passes until „Wznów”. „Pomiń samouczek”
   in the window leaves the map run paused; click „Wznów” after it. Then the line „Minuta …” appears and its number
   grows once a second at the pace 1×. A later map run, and a „Restart”, start running.
4. After a reload the same map run comes back paused, with „(pauza)” in that line. Click „Wznów”.
   A map run also stops by itself at a discovery, again with „Wznów”.

## Send a character on a journey

The journeys open once the map „Las — głębiej” is solved. Until then the screen Mapy holds no strip
„Podróż”, and the address of the page of a journey leads to Siedziba. To get there without playing,
compose a state with that map in `solvedMaps` (section "Compose a game state").

1. **Set off.** On Mapy, tab „Krainy”, click „Wyrusz w podróż →” on the strip „Podróż” over the
   regions. It leads to `#/mapy/podroz`. In the card „Wyślij w podróż” pick the character and its
   program and click „Wyrusz jako <name> →”; in the phone layout the bar at the bottom holds
   „Wyrusz →” too. One journey goes on at a time.
2. **Watch.** The screen is `#/postac/<number>/podroz`. A journey starts running. Where the tutorial has
   not yet shown its step „Jak <name> wybiera regułę”, that step comes at once for a program of two
   rules or more and holds the journey in „(pauza)” until „Wznów” or until you leave the screen. The
   header gives the minute and the land with the distance from the camp, such as „Las · 4 kafelki od
   obozu”. The switch holds „1×” and „2×”. The journey goes on off its screen too: on every other screen
   of the open game, beside a map run of another character, and while the tab is hidden. Neither leaving
   its screen nor coming back changes whether it goes. It stops under „Pauza” and at a discovery of its
   own, and a loaded game brings it back paused, each time until „Wznów”; on its screen the question
   „Zapisać, odrzucić, wrócić?” and the play of „Jak <name> wybiera” hold it too, until the player
   leaves the screen or, for the play, presses „Wznów”. A pause, a discovery or an end of the map run
   does not stop it, nor the other way round. So to look at a fixed minute of a journey from another
   screen, press „Pauza” before you leave.
3. **Read its sign.** On every screen but its own, the journey's link is its sign and leads to its
   screen: an item of the menu bar while the journey goes or stands under „Pauza”, and a row of its own
   under the bar once it waits for the player. The strip on Mapy holds „Wróć do podróży →” besides.

   | The journey | The sign says |
   |---|---|
   | goes on | „Wróć do podróży · Las · minuta 213”, with the land and the minute |
   | stands under „Pauza” or after a load | the same with „(pauza)” at its end |
   | made a discovery | „Podróż: nowe odkrycie →” |
   | ended with the return | „Podróż: postać wróciła →” |
   | ended with a death | „Podróż: postać zginęła →” |

   The last three are the row, `.journey-sign`, each with a colour of its own, in both layouts. The row
   stays at the top edge of the window when the page is scrolled, and what else sticks there, such as
   the bar of tabs on a phone, stands under it. These three signs stand until „Wznów”, „Restart” or
   „Zakończ” is pressed on the screen of the journey; looking in there does not clear them. A discovery
   in the minute of the end shows the end. Coming to the screen after it shows the band of the discovery
   with „Wznów”, or the window „Koniec podróży”.
4. **Watch the border of two lands.** When the header names another land, the picture passes into the
   landscape of that land over 1.5 s (D-1490), at 1× and at 2× alike. To get there at once, compose a
   state whose journey stands one minute before such a step, on a seed and at a tile where two lands
   meet: `journeyTile` of `src/browser/sim/journey-tiles.ts` gives the land of a tile. To look at it
   frame by frame, set the clock of the browser on an empty page before the game is open: go to
   `about:blank`, call `page.clock.install()` there and only then go to the address of the journey
   (section "Hold the clock" says why). On the screen of the journey call `page.clock.pauseAt` with a
   time a minute ahead, click „Wznów”, and take a screenshot of
   `.journey-screen .scene` after each `page.clock.runFor(50)`; end with `page.clock.resume()`,
   since the browser answers no further command while its clock stands.
   „Pauza” half way holds the passage. The landscape stands at once, with no passage, after a load, a
   return to the screen or to the tab, and under reduced motion.
5. **Bring it to an end.** The character returns when a rule with „Idź — obóz” leads it onto the camp
   tile, or it dies. A program of „Wędruj” alone is a short way to a death, by cold. One program goes
   out and returns with no change on the way: first the rule „Najdalej w tej podróży co najmniej 12”
   → „Idź — obóz”, then „Zawsze” → „Wędruj — dalej od obozu”. The farthest distance from the camp
   never falls in a journey, so the first rule, once met, stays met, and the character turns back at
   the twelfth tile. Turning back is no state of a journey: a first rule that the way back ends, such
   as „Odległość od obozu co najmniej 12”, sends the character out again, and it circles there.
   A rule that names an action or a condition the game does not know yet is passed over, and a new
   account knows neither of the two of that program: compose the state from `newKnowingGame()` of
   `tests/sim/understanding-fixture.mjs`, which knows everything.
   Either way of ending opens the window „Koniec
   podróży”, with „Restart” and „Zakończ”. „Zakończ” in the header, under „⋯” in the phone layout,
   ends a journey that is still going on, and its backpack is lost.

**Records and practice.** Each character keeps two distances from the camp: „Najdalej”, the farthest it
has been, and „Najdalej z powrotem”, the farthest of the journeys it came back from. Both are 0 for a new
character and stay after „Zakończ”, „Restart” and a death, save that a death that takes all the
practice of the character sets „Najdalej z powrotem” to 0 and leaves „Najdalej”. Where to see them:

- the line „Podróże: najdalej 31 kafelków, z powrotem 18” on the card of the character in Siedziba, under
  everything the card says of its state, with „Zatrzymaj” included; it is absent while „Najdalej” is 0;
- the strip „Podróż” on Mapy, in the place of „Las · Pustkowie · Martwa strefa”: the character picked in
  the switch above the tabs, or with „Cała drużyna” (or no switch) the one with the largest „Najdalej”,
  of equal ones the first of the team; with „Najdalej” at 0 the names of the lands stay;
- the section „{imię} w podróży” on the page of a journey, above „Krainy”, for the character picked in
  the card „Wyślij w podróż”. In the phone layout it stands under that card. The screen Postać has none.

A journey pays practice only for what had an effect farther from the camp than „Najdalej z powrotem”
stood at the start of that journey, on the way out and back, and the sentence on the page says the
threshold: „Wprawę daje tylko to, co … zrobi dalej niż 18 kafelków od obozu, jeśli wróci.”, at a threshold
of 0 „… zrobi poza obozem”. Practice is paid at the return, and at the carrying of a journey going on to
a new version of the saved game state (D-206), alone: a death, „Zakończ” or „Restart” before them pays
nothing. On the screen of the journey the line reads „Wprawa dopiero dalej niż 18 kafelków od
obozu.” until the first action counts, then „Wprawa w tej podróży: …” with only what the return pays; it
stays after the end. The window at the end says „Wprawa: …” after a return, or „Bez wprawy: …” with the
threshold when nothing counted; it adds „ · nowy rekord powrotu” after a return past the threshold, and
after a death „ · nowy rekord” past the former „Najdalej”, with no practice line.

A rank bought on the way: „Kup” on the screen Postać works for the travelling character for the whole
journey, paused too, save while a manual map run goes on (D-200), for the points it already has, and the
rank acts from the next game minute. „Cofnij”
is inactive while the journey goes on, and the tab „Umiejętności” says why: „Postać jest w podróży.
Kupiony stopień działa od razu, a cofnąć go można dopiero po podróży.” The practice gathered on the way
still comes only with the return.

A composed state with records: set `farthest` and `farthestReturn` on the character of the saved document
(`farthestReturn` is never above `farthest`, and the load refuses it otherwise). A journey that has
already ended loads only where the fields of its end agree with each other, so reach one by playing,
as above, or let the simulation end it before you save the state. After a death, settle it too, with
`settleJourneyDeath(state, Date.now())` of `src/browser/sim/journey.ts`, or the load refuses the
document.

**Attacks and fights.** A journey is attacked by the opponents of the land of the tile the character
stands on, from the distance from the camp that `attackers` of `LANDS` in
`src/browser/sim/data/lands.ts` give them; the page of a journey names them under each land. The quiet
before an attack is 120 game minutes at the camp, 4 fewer for each tile and never under 5, counted
from setting off and from the end of each fight, and each minute after it draws the chance. At 1× a
game minute is a real second, so a fight near the camp takes two real minutes to come and then some.
It is watched on the screen of the journey as a fight of a map is: the scene, the row of the creature
under the body row, the chronicle and, at a death, the window „Koniec podróży”. The first attack of a
creature the account does not know stops the journey at a discovery, with „Wznów”. To reach a fight at
once, send a composed state (section "Compose a game state") whose journey the script has already
passed to it: `startJourney` and `advanceJourney` of `src/browser/sim/journey.ts`, minute by minute
until `state.journey.activeCombat` stands, going on after each pause with `setJourneyPaused`.

„Wędruj” reveals no tile; „Eksploruj” reveals the tile the character stands on. A journey has two
drawings (D-1476, D-1100, D-1595):

- **„Okolica”**, the small drawing of the computer layout: every tile up to 3 steps from the
  character, which stands in the middle, with the distance from the camp under it.
- **„Cały odkryty świat”**: the revealed tiles, one ring around them, the camp and the tile the
  character is on, however far from those. In the computer layout „Powiększ” opens it in a window that
  holds the whole world with no scroll. In the phone layout it is the card of the tab „Teren”, with
  tiles of one size in a frame, `.journey-world-frame`, that follows the character until the player
  moves the world; „Pokaż postać” then appears in the frame and leads back to the character.

An arrow points from the character to the camp on „Okolica” and in the frame of the phone while the
camp is more than 3 steps away; the window has none.

## Check the phone layout

A window whose page area is narrower than 1280 px shows the phone layout, made for a phone held
upright with a page area 360 px wide (D-396). The page area is the area of the page inside the
window, which `innerWidth` and `document.documentElement.clientWidth` give; it is no screen
resolution. A fault of the phone layout is checked in Chromium, at a page area 360 px wide in a
window taller than wide, and with touch. The CLI of this computer, version 0.1.22, has no command
that taps and no switch for touch on `open`, but `open` takes `--config`, and the context options
of that file give touch (`playwright-cli open --help` lists the switches). A tap is then made by
`page.tap` in `run-code`.

**Open it as a phone.** Close any open session, then open the game with the file of the phone. The
CLI reads it instead of `.playwright/cli.config.json`, so it holds the setting for the local
certificate too:

```sh
playwright-cli close
playwright-cli open --config=.playwright/cli.phone.config.json https://127.0.0.1:53211
playwright-cli --raw eval "() => ({ width: innerWidth, height: innerHeight, touch: navigator.maxTouchPoints, phone: matchMedia('(width < 1280px)').matches })"
```

It answers `width` 360, `height` 740, `touch` 1 and `phone` true. The file holds a page area of
360 × 740 px, `hasTouch` and `isMobile`; the page has a `viewport` meta tag, so `isMobile` makes
no wider layout viewport than the window.

**Tap, not click.** Operate the page as before (`snapshot`, `fill`, `reload`, `eval`), but tap where
the player taps. `click` of the CLI is a click of a mouse: the page gets a pointer of the kind `mouse`, and a rule
that waits for `touch` ignores it. Tap a reference of the last snapshot, or an element by its
role and name:

```sh
playwright-cli --raw run-code "async (page) => { await page.locator('aria-ref=e84').tap(); return page.url(); }"
playwright-cli --raw run-code "async (page) => { await page.getByRole('link', { name: 'Mapy', exact: true }).tap(); return page.url(); }"
```

`page.touchscreen.tap(x, y)` taps a point of the page, for a tile of a picture that has no
name. The two commands above answer with the address, which shows whether a tap on a link led
anywhere; after a tap on a button read the page with `eval` or `snapshot`.

**Tap a tile of the drawing of a map.** The tile is a `<g data-tile="x,y">` of the drawing, and a
plain `tap` on its polygon waits until it times out, since the icon at the middle of the tile
intercepts the touch. Force the tap: the touch then reaches the icon, and the drawing finds the
tile by its `data-tile` ancestor, as it does for a finger. Only a revealed tile marks its row, and
the row is in the table under the tab „Teren” in both layouts, so pick that tab first; in the phone
layout, with its four tabs „Program”, „Kronika”, „Plecak” and „Teren”, the drawing stands under
„Teren” too (D-19, D-311, D-515, D-1420):

```sh
playwright-cli --raw run-code "async (page) => { await page.locator('.terrain-drawing [data-tile=\"1,0\"] polygon').tap({ force: true }); }"
```

On a journey tap a tile that stands in sight in the frame: for another one Playwright first scrolls
the frame to it, which counts as the player moving the world.

**Move the world of a journey.** A swipe is a row of touch events of the browser's protocol. This one
moves the finger 100 px left and 100 px up and answers with where the camp stands from the corner of
the frame, before and after; read no `scrollLeft`, which the frame sets anew once it rests. The world
glides on a little after the finger leaves it, and stops where nothing is left to show. A swipe nearly
along one axis moves the frame along that axis alone, as on a phone:

```sh
cat > .playwright-cli/swipe.js <<'EOF'
async (page) => {
  const [right, down] = [-100, -100];
  const frame = page.locator(".journey-world-frame");
  const place = () =>
    frame.evaluate((el) => {
      const [camp, box] = [el.querySelector(".journey-world-camp"), el].map((each) => each.getBoundingClientRect());
      return [camp.left - box.left, camp.top - box.top].map(Math.round);
    });
  const box = await frame.boundingBox();
  const at = (part) => [{ x: box.x + box.width / 2 + right * part, y: box.y + box.height / 2 + down * part }];
  const before = await place();
  const session = await page.context().newCDPSession(page);
  const touch = (type, touchPoints) => session.send("Input.dispatchTouchEvent", { type, touchPoints });
  await touch("touchStart", at(0));
  for (let step = 1; step <= 10; step += 1) await touch("touchMove", at(step / 10));
  await touch("touchEnd", []);
  await page.waitForTimeout(500);
  return { before, after: await place() };
}
EOF
playwright-cli --raw run-code --filename .playwright-cli/swipe.js
```

**Measure.** Read that nothing scrolls to the side, no text crosses the border of its frame and no
control takes the touch on less than the touch target. The permanent tests in `tests/browser/` run
this measure on each screen with each of its tabs, on the open pick of an action and on the forms of
the login card, in one state of the game (D-691). Run it yourself on every other state of a screen
you changed: an open window, a warning, an empty list. It is the file `phone-measure.js` of this
skill, the same one the tests read; run it on the open page after each change of the screen:

```sh
playwright-cli --raw run-code --filename .claude/skills/loop2-play/phone-measure.js
```

It scrolls the page to each control to feel for its touch, and puts the page back where it stood.

- `scrollsToTheSide` is `false`, or gives the width of the content and of the window where the page
  scrolls to the side.
- `framesThatScrollToTheSide` lists each frame the player can scroll to the side, with both widths.
  A bar of tabs (`div.tabs`, D-276), the strip of a region on the screen Mapy
  (`div.region-scroll`, D-331) and the world of a journey under „Teren”
  (`div.journey-world-frame`, D-1595) may stand there, and nothing else.
- `textOverItsFrame` lists each text a part of which stands outside its frame, with where the text
  and the frame lie. The list is empty.
- `touchAreasSmallerThan48` lists each control whose touch reaches it over less than 48 px in height
  or in width, the touch-target minimum of D-396, with the size measured. It measures the area that
  takes the touch and not the drawn button, so a collapser 40 px wide whose row folds stands on no
  list. The list is empty in the phone layout, and means nothing in the computer layout. For another
  size, copy the file under `.playwright-cli/`, change `const min = 48;` in the copy and run the copy.
- `linksInsideSentences` lists the links D-396 exempts from that minimum. Read that each stands
  inside a sentence: a link that stands by itself as a control holds the minimum.
- `campPictureFigures` lists the buttons over the characters of the camp picture of Siedziba
  (`button.camp-view-figure`), which D-396 exempts from that minimum too. It may be filled, since a
  touch takes the nearest character and the arrows of the close-up, which stay measured, lead to
  each one (D-1691).

A box whose content is wider than itself stands on no list while nothing scrolls and no text goes
over a frame, such as the boxes above the bottom bar of the page of a map.

**Take another page area.** `resize` on the open session takes another page area, for instance the
one of a fault seen at 1100 px; the touch stays and the layout is the phone layout below 1280 px:

```sh
playwright-cli resize 1100 800
playwright-cli resize 360 740
```

**Go back to 1280 × 720 px.** For the page area of 1280 × 720 px, the computer layout, as a mouse
sees it, close the session and open one with the ordinary setting, which has no touch and a page
area 1280 × 720 px. `resize 1280 720` alone keeps the touch of the session and is no return.

```sh
playwright-cli close
playwright-cli open https://127.0.0.1:53211
```

Playwright MCP has a way to touch too, and it takes no file of settings, so the phone is made on
the open tab through the protocol of the browser (the way into the page is the one of section
"Where the CLI fails: Playwright MCP"). Through `browser_run_code_unsafe`, once for each new tab,
with the address of the start:

```js
async (page) => {
  const session = await page.context().newCDPSession(page);
  await session.send("Security.setIgnoreCertificateErrors", { ignore: true });
  await session.send("Emulation.setDeviceMetricsOverride", { width: 360, height: 740, deviceScaleFactor: 1, mobile: true });
  await session.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 1 });
  await page.goto("https://127.0.0.1:53211/");
}
```

`page.tap` refuses on such a page, since its context was not made with touch, so a tap is a pair
of touch events at the middle of the element:

```js
async (page) => {
  const box = await page.getByRole("link", { name: "Mapy", exact: true }).boundingBox();
  const touch = [{ x: box.x + box.width / 2, y: box.y + box.height / 2 }];
  const session = await page.context().newCDPSession(page);
  await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: touch });
  await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  return page.url();
}
```

The measurement of step 3 is the same function: give `browser_run_code_unsafe` the text of
`phone-measure.js` as its code.
`browser_resize` takes another page area. To go back to 1280 × 720 px with no touch, run this on
the tab:

```js
async (page) => {
  const session = await page.context().newCDPSession(page);
  await session.send("Emulation.clearDeviceMetricsOverride");
  await session.send("Emulation.setTouchEmulationEnabled", { enabled: false });
  await page.setViewportSize({ width: 1280, height: 720 });
}
```

## Read the console

`playwright-cli console` lists the console of the open page; `playwright-cli console error` keeps
the errors. The game writes one line of its own when something went wrong that no code of it
handled, and the screen then says „Coś w grze się zepsuło — odśwież stronę.” under the menu bar
(or in the card); save the console and the chronicle before you reload (section "Save the console
and the chronicle"):

```text
[ERROR] uncaught kind=TypeError code=none place=view/last-resort.installLastResort @ https://127.0.0.1:53211/main.js:8
```

The line gives the kind of the error, its code and the place that handled it, never its text, so
reproduce the error from the steps that led to it. The same line stands once until the page is
reloaded.

The scene of a map run or a journey has a line of its own too, written each time it can no longer be
drawn; the screen then shows the still picture of the kind of place (the map's, on a journey that of
the land of the character's tile) and, under it, „Nie da się teraz pokazać animacji,
ale gra działa dalej.”:

```text
[ERROR] scene-not-drawn kind=none code=context-lost place=view/scene-host.createSceneHost @ https://127.0.0.1:53211/main.js:4232
```

Its code is `webgl-unavailable`, `context-lost`, `pictures-missing` or `scene-error`, the last with
the kind of the error.

An entry the browser makes itself for a failed request is no failure of the game: a
`Failed to load resource … 401 (Unauthorized)` for the account request before anyone has signed in
is the server's answer to a browser with no session, and ordinary; only a line that begins
`uncaught`, `saved-game-load` or `scene-not-drawn` is the game's own. The page names an icon of its
own, so a 404 for `/favicon.ico` is no longer ordinary.

## Save the console and the chronicle

The chronicle and the console the page shows live until the page is reloaded, and a console file
the browser tool writes lives until it is deleted. Right after you notice an error, before any
reload, and at the end of a check, save the browser's whole console and the whole chronicle,
scrolled to its oldest entry with no filter, to a file under `.runs/checks/`, outside the record of
a task cycle, where it lives until the end of the task's cycle. Delete the files
`.playwright-mcp/console-*.log` that Playwright MCP left only after the last save, once
`browser_close` has closed the browser (D-347): a file deleted while the browser is open comes back
at the next line of the console, holding only the lines after the deletion. The directory is the
`.runs/checks/` of the root you run from; git ignores it. A line of the console may hold an
account's number or a password-reset token, so the file goes into no commit and no request.

The console: its lowest level, `debug`, gives the messages of every level, while the command with
no level drops those of `debug`. The command answers with the messages since the page was last
loaded, and with about the last 200 of them at most, so save beside its answer the console files
the tool wrote under `.playwright-cli/`: they hold each message of level `info` and above, also
from before a reload. A hash address of the game is no reload, so the console keeps its lines from
one screen to the next.

The copy writes each file's name before its lines; where the tool has written no file yet, it prints
that there is nothing to copy and writes no file of them. A file starts anew at a `goto` of the
tool, not at a `reload`, so one file may hold lines from both sides of a reload: the mark
`--- reload ---`, which the reload line of "Operate the game with Playwright CLI" writes, shows where
it fell.

```sh
mkdir -p .runs/checks
playwright-cli --raw console debug > .runs/checks/<name>-console.txt
dir=.playwright-cli
if ls "$dir"/console-*.log > /dev/null 2>&1; then
  for file in "$dir"/console-*.log; do
    printf '== %s\n' "$file"
    cat "$file"
  done > .runs/checks/<name>-console-files.txt
else
  echo "Nothing to copy: no console file in $dir/."
fi
```

The chronicle stands on the screen of a manual map run; „Wróć do przejścia” in the bar leads there
with no reload. The list draws the newest entries and more at each scroll near its end, so this
picks the tab „Kronika”, by its name before its counter, and the filter „Wszystko” and scrolls
until no entry is added. It does so also under the end-of-run window, which „✕” cannot close after
an error. A page with no chronicle, as in an earning loop, says so in the file.

```sh
cat > .playwright-cli/chronicle.js <<'EOF'
async (page) =>
  page.evaluate(async () => {
    const painted = () =>
      new Promise((done) => requestAnimationFrame(() => setTimeout(done)));
    const press = async (text) => {
      [...document.querySelectorAll("button")]
        .find((button) => button.firstChild?.textContent === text)
        ?.click();
      await painted();
    };
    await press("Kronika");
    await press("Wszystko");
    const list = document.querySelector(".chronicle-list");
    if (list === null)
      return (
        document.querySelector(".chronicle-empty")?.textContent ??
        "this page holds no chronicle"
      );
    for (let rows = 0; rows !== list.children.length; ) {
      rows = list.children.length;
      list.scrollTop = list.scrollHeight;
      list.dispatchEvent(new Event("scroll"));
      await painted();
      await painted();
    }
    return [...list.children]
      .map((row) => [...row.children].map((cell) => cell.textContent).join(" "))
      .join("\n");
  })
EOF
playwright-cli --raw run-code --filename .playwright-cli/chronicle.js \
  | node -e 'process.stdout.write(JSON.parse(require("node:fs").readFileSync(0, "utf8")))' \
  > .runs/checks/<name>-chronicle.txt
```

On Playwright MCP, call `browser_console_messages` with `level` `debug`, `all` true, which gives
the messages since the start of the session and not only since the last navigation, with the same
limit of about 200, and `filename` `.runs/checks/<name>-console.txt`. Save the files
`.playwright-mcp/console-*.log` beside it with the loop above and `dir=.playwright-mcp`. Write the
mark of a reload with `browser_evaluate` and the function `() => console.log('--- reload ---')`,
then reload with `browser_run_code_unsafe` and `async (page) => { await page.reload(); }`;
`browser_navigate` is a `goto`, which starts a new console file. For the chronicle, give
`browser_evaluate` the inner function of the code above, the one `page.evaluate` takes, as its
function, and `.runs/checks/<name>-chronicle.json` as its filename. The tool writes the answer there
as JSON, one line with `\n` between the entries, so make the lines of it, as the code above does, and
delete the JSON file:

```sh
node -e 'process.stdout.write(JSON.parse(require("node:fs").readFileSync(0, "utf8")))' \
  < .runs/checks/<name>-chronicle.json > .runs/checks/<name>-chronicle.txt \
  && rm .runs/checks/<name>-chronicle.json
```

## Compose a game state

Playing reaches the combat actions in the Understanding, or a bought branch, only after hours. Build
the state with the functions of the simulation and send it by the ordinary save request, the one the
page itself makes:

1. `npm run build`; the script imports the built simulation from `dist/browser/sim/`.
2. `node .claude/skills/loop2-play/compose-state.mjs > .playwright-cli/state.json` prints the saved
   document: one character, „Agent”, with the verbs of combat in the Understanding and the branch
   „Obchód” bought. It holds no account, no session and no address and writes no database. To make
   another state, copy it to `.playwright-cli/` as `frames.js` is copied and change what it builds:
   `newGame`, `createCharacter`, `buyBranch`, `send` and `discover` are in `src/browser/sim/`, and
   the document of a state that the game would not load is refused on loading, so check a new state
   with `loadSavedGame` of `src/browser/sim/saved-game.ts` before sending it.
3. Start the game, open it and make the account through the login card (step 1 of the way into a
   map run); create no character, since the document brings it.
4. Send the document from the signed-in page: `GET /api/saved-game` gives the `revision` held, then
   `PUT /api/saved-game` takes `version`, `basedOn` (that revision, 0 where `save` is null) and
   `game`; the form stands in `src/browser/account-api.ts`. The code below goes to
   `playwright-cli run-code`, which has no file system, so this builds its file with the document
   in it:

```sh
{ printf 'async (page) => {\n  const saved = '; tr -d '\n' < .playwright-cli/state.json; cat <<'EOF'
;
  return page.evaluate(async (saved) => {
    const current = await (await fetch("/api/saved-game")).json();
    const reply = await fetch("/api/saved-game", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        version: saved.version,
        basedOn: current.save?.revision ?? 0,
        game: saved.game,
      }),
    });
    return `${reply.status} ${await reply.text()}`;
  }, saved);
}
EOF
} > .playwright-cli/send-state.js
playwright-cli --raw run-code --filename .playwright-cli/send-state.js
```

   It answers `200 {"revision":…}`. On Playwright MCP, which takes no such file, give
   `browser_run_code_unsafe` the same function with the document pasted in as `saved`.
5. Reload with the line of "Operate the game with Playwright CLI". The team now holds „Agent”; close
   the window and the steps of the tutorial that stand (section "Operate the game with Playwright
   CLI"), click „Mapy”, the circle „Skraj lasu” on its strip and „Wejdź jako Agent →” in the card of
   its page. The screen of the map run stands, with the rule list; click „+ reguła” (or a rule's row)
   to open the editing of that rule, which takes the place of the list and leaves the tabs as they
   were. Click the row of the action under „Co robi”: its first step, „1 Czynność”, shows the names of
   the seven groups of actions over the cells of the group the rule's action stands in. Click „Walka”
   for the cells of combat, „Uderz”, „Kopnij” and „Odskocz” among them, and „Zbieranie” for „Obchód”.
   A strike names its weapon as a target in step „2”, and a rule that strikes with the stick reads
   „Uderz — Patyk”.

The page saves too, so send the document before the page does anything else to the save, and reload
at once. A document of the current version that the game refuses to load is read for what it holds, and
the game shows „Zapis był uszkodzony. Gra wczytała z niego to, co się dało.” above it. A document that the
reader discards whole (D-206) shows „Zapis był uszkodzony i nie dał się wczytać. Zaczynasz od nowa.”
(or „Zapis pochodził z innej wersji gry i nie dał się wczytać. Zaczynasz od nowa.” for another version) and
a game that starts anew.

**A character in an earning loop, and the report of a return.** The button „Puść w pętlę” stands
only at a character that has completed the map itself (D-490), and a new character has completed
none, so compose it: add the map to `solvedMaps` of the state and to the `completedMaps` of the
character in `team.characters`, then start the loop with
`startLoop(state, { mapId, characterId }, realMs)` of `src/browser/sim/loop.ts`, which refuses a
map the character has not completed. `loadSavedGame` refuses a character that holds a map the state
does not hold as solved, and a document whose loop breaks the rules of `earningLoop` in
`src/browser/sim/saved-game.ts`: the map must be among those the character completed, the run going
on and the character's own, `completed` below `runNumber`, and `inARow` not above `loopRecord`,
which is not above `completed`. To get the report of a return — the sentence „Bez ciebie …”
above „Drużyna” and its lines in the cards of the characters —
stamp the document with a time hours back, `savedGame(withSaveTime(state, Date.now() - 6 * 3600 *
1000))`, send it as above and reload at once.

## Read motion from a stream of frames

The text of a page shows no motion, and one screenshot misses what lasts a moment. With a map run
going, read the frames of the next three seconds into files:

```sh
playwright-cli --raw run-code --filename .claude/skills/loop2-play/frames.js | node .claude/skills/loop2-play/save-frames.mjs
```

It prints the path of each frame, a JPEG image, in `.playwright-cli/frames/`, with its milliseconds
since the first frame. Open the frames you need; each costs tokens. The stream gives a frame when
the screen changes. The scene is a canvas that the game draws frame by frame while the map run or the
journey goes, so a going one gives some tens of frames a second, and a paused one a single frame. To watch
something else, copy `frames.js` to `.playwright-cli/` and change what it waits for.

## Check the look of the scene

Tests hold what the scene is to show; how it looks, an agent checks in a real browser, in a scene
that the graphics card draws (D-554). The commands below are those of Playwright CLI, run on
Windows.

**Start a browser that draws with the card.** The arguments of the browser stand in a file of
settings, made here from the one the CLI reads by itself, so that the local certificate stays
accepted. For the phone layout, name `.playwright/cli.phone.config.json` in the first command
instead. `d3d11` is the drawing interface of Windows.

```sh
mkdir -p .playwright-cli
node -e 'const fs = require("node:fs");
const config = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
config.browser.launchOptions = { args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] };
fs.writeFileSync(".playwright-cli/gpu.config.json", JSON.stringify(config));' .playwright/cli.config.json
playwright-cli close
playwright-cli open --config=.playwright-cli/gpu.config.json https://127.0.0.1:53211
```

**Prove that the card draws.** With the screen of a map run open, read the name of the renderer from
the canvas of the game itself, and whether the still picture of the map's kind of place stands in the
place of the scene:

```sh
playwright-cli --raw eval '() => { const gl = document.querySelector(".scene canvas").getContext("webgl2"); const info = gl.getExtension("WEBGL_debug_renderer_info"); return { renderer: gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER), still: document.querySelector(".scene .scene-still") !== null }; }'
```

It answers `still` false and the name of the card, such as
`ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`.
Both are needed: with `still` true you look at the still picture and not at the scene, and a name
with `SwiftShader`, `llvmpipe` or `Microsoft Basic Render Driver` is drawing in software, which
proves nothing. The command fails where the page holds no canvas. Put the name in your report beside
the screenshots. Where the browser of this computer draws without a card, report the look as
unchecked and do not merge a change of it.

**Hold the clock.** For the same picture of the same moment, hold the clock of the browser from
outside, before the game enters the screen of the map run. The scene takes its time from the page
alone, so the game holds no switch for this and gets none (D-554). Set the clock on an empty page,
before the game is open, never on a page with the game: `page.clock.install` first sets the clock of
the running page to 1970 and the right time only in a step after it, and the game reads the clock
every 200 ms, so a reading between the two steps makes it catch up 57 years of the camp, which burns
the sticks of its campfire (D-242). With a map run going and its tutorial closed, write the script and
run it on the screen of that map run, where the script starts: it goes to Siedziba and comes back by
„Wróć do przejścia”. `2300` is the number of milliseconds the game goes on after „Wznów”, to the
moment you want:

```sh
cat > .playwright-cli/held-clock.js <<'EOF'
async (page) => {
  await page.getByRole("link", { name: "Siedziba" }).click();
  const address = page.url();
  await page.evaluate(() => console.log("--- reload ---"));
  await page.goto("about:blank");
  await page.clock.install();
  await page.goto(address);
  const back = page.getByRole("link", { name: "Wróć do przejścia" });
  await back.waitFor();
  await page.clock.pauseAt(new Date(Date.now() + 60000));
  await back.click();
  await page.locator(".scene canvas").waitFor();
  await page.getByRole("button", { name: "Wznów" }).click();
  await page.clock.runFor(2300);
  await page.waitForTimeout(400);
  await page.locator(".scene").screenshot({ path: ".playwright-cli/held-a.png" });
  const first = await page.evaluate(() => performance.now());
  await page.waitForTimeout(1000);
  await page.locator(".scene").screenshot({ path: ".playwright-cli/held-b.png" });
  const second = await page.evaluate(() => performance.now());
  await page.clock.resume();
  return { first, second };
}
EOF
playwright-cli --raw run-code --filename .playwright-cli/held-clock.js
cmp .playwright-cli/held-a.png .playwright-cli/held-b.png && echo equal
```

The two numbers are the same, since the clock stood, and the two files are equal byte for byte. The
picture is taken at least 200 ms of real time after the last `runFor`: the bar of the badge over the
character moves by a CSS transition of that length, which the held clock does not hold. To go further
on, call `runFor` again and wait again. `resume` stands last, since without it `run-code` does not
return; where the script fails before it, close the session. Where the two files differ after that
wait, holding the clock does not hold the scene: stop and report it, and add no switch to the game.

**Take the drawing away.** On a drawn scene, this loses the drawing context of the canvas and gives
it back. The canvas leaves the page while it is lost, so the handle on the loss is kept in `window`:

```sh
cat > .playwright-cli/loss.js <<'EOF'
async (page) => {
  const read = async () => ({
    canvas: await page.locator(".scene canvas").count(),
    still: await page.locator(".scene .scene-still").count(),
    note: await page.locator(".scene-note").allInnerTexts(),
  });
  await page.evaluate(() => {
    const gl = document.querySelector(".scene canvas").getContext("webgl2");
    window.loop2Loss = gl.getExtension("WEBGL_lose_context");
    window.loop2Loss.loseContext();
  });
  await page.waitForTimeout(500);
  const lost = await read();
  await page.evaluate(() => window.loop2Loss.restoreContext());
  await page.waitForTimeout(500);
  return { lost, restored: await read() };
}
EOF
playwright-cli --raw run-code --filename .playwright-cli/loss.js
```

While lost there is no canvas, the still picture and the sentence stand and the console holds the
line `code=context-lost`; restored, the canvas is back with neither of the two.

**Block the pictures.** The still pictures come inside the script of the page and cannot be blocked;
every other picture of the scene is a file of its own under `/sprites/`. The first entry to a map asks
for the pictures every map shows and those of its kind of place, and the page keeps what it has loaded
until a reload, so block before that entry. A journey asks at its start for the pictures of every land,
so one blocked kind of a land keeps its whole scene away.
To block one kind of place alone, stop the requests of its
files, whose names stand at the kind in `src/browser/sim/data/`, for example every
picture of the slope with `await page.route("**/sprites/slope-*", (route) => route.abort())`, and let
them through again with `page.unroute` and the same pattern. To block every picture, the script below
makes the decoding of a picture fail in the page. The game tries once more after 3 s. Run
this with a map run open:

```sh
cat > .playwright-cli/blocked.js <<'EOF'
async (page) => {
  const read = async () => ({
    canvas: await page.locator(".scene canvas").count(),
    still: await page.locator(".scene .scene-still").count(),
    note: await page.locator(".scene-note").allInnerTexts(),
  });
  const enterBlocked = async () => {
    await page.getByRole("link", { name: "Siedziba" }).click();
    await page.evaluate(() => console.log("--- reload ---"));
    await page.reload();
    await page.evaluate(() => {
      window.loop2Decode = HTMLImageElement.prototype.decode;
      HTMLImageElement.prototype.decode = () => Promise.reject(new Error("blocked"));
    });
    await page.getByRole("link", { name: "Wróć do przejścia" }).click();
    await page.waitForTimeout(1000);
    return read();
  };
  const unblock = () =>
    page.evaluate(() => {
      HTMLImageElement.prototype.decode = window.loop2Decode;
    });

  const onceBefore = await enterBlocked();
  await unblock();
  await page.waitForTimeout(3000);
  const onceAfter = await read();

  const first = await enterBlocked();
  await page.waitForTimeout(3000);
  const throughout = await read();
  await unblock();
  await page.getByRole("link", { name: "Siedziba" }).click();
  await page.getByRole("link", { name: "Wróć do przejścia" }).click();
  await page.waitForTimeout(1000);
  return { onceBefore, onceAfter, first, throughout, nextEntry: await read() };
}
EOF
playwright-cli --raw run-code --filename .playwright-cli/blocked.js
```

Blocked once, the still picture stands without the sentence (`onceBefore`) and then the scene
(`onceAfter`), with no line in the console. Blocked throughout, `throughout` holds the still picture
and the sentence and the console the line `code=pictures-missing`; the next entry, unblocked, draws
the scene.

## Show a screenshot to the human

Of what a check makes, only a screenshot reaches the description of the request; describe motion
in words and keep logs and outputs in the report. A screenshot you show lies in
`github.com/mariusznazar/screenshots`, a public repository that holds only the screenshots of public products,
in the directory `loop2` and in it a directory named as your cycle (the name of the cycle's
directory under `.runs/task-cycles/`), as D-418 settles. The repository is public and keeps its
history, so look at the screenshot
before you push it: it may show only the made-up account of this start, an address at
`example.test`, and no real address, password or token. Never write an access value into a file of
the repository or into a request.

```sh
playwright-cli screenshot --filename=.playwright-cli/<name>.png
```

On Playwright MCP, call `browser_take_screenshot` with the `filename` `.playwright-cli/<name>.png`
in its place. Then push it yourself, with the owner's `gh` account, already signed in on this
computer, and no step of the human (D-419). The push goes to a branch named `loop2/<cycle>`, never to
`main`, so that two cycles pushing at once do not meet; the clone stands in `.runs/`, which git
ignores:

```sh
gh repo clone mariusznazar/screenshots .runs/screenshots
git -C .runs/screenshots switch loop2/<cycle> || git -C .runs/screenshots switch -c loop2/<cycle>
mkdir -p .runs/screenshots/loop2/<cycle>
cp .playwright-cli/<name>.png .runs/screenshots/loop2/<cycle>/<name>.png
git -C .runs/screenshots add loop2/<cycle>/<name>.png
git -C .runs/screenshots commit -m "loop2: screenshot <name> of <cycle>"
git -C .runs/screenshots push -u origin loop2/<cycle>
git -C .runs/screenshots rev-parse HEAD
```

A cycle has several checks, and the clone is deleted at the end of each. The second command takes
the branch of your cycle from the repository where an earlier check pushed it, and makes the branch
where none did; a new branch made from `main` while the repository already holds the branch would
be refused by the push. Where the clone already stands, for a further screenshot of the same check,
leave out the first command. The last command prints the commit that holds your file; read it after
each push.

The request embeds the screenshot by a link to the file in that commit, never to a branch and never
to an address on `raw.githubusercontent.com`:

```text
![<what the screen shows>](https://github.com/mariusznazar/screenshots/blob/<commit>/loop2/<cycle>/<name>.png?raw=true)
```

Put this link beside the screenshot in your report, so that the request can embed it. Do not copy
the file into the repository of loop2 or into the record of the cycle. Where the push fails, for
instance because `gh` is not signed in, set up no credentials and keep no screenshot in the
repository: say in your report that the screenshot was looked at and is not shown, and why, and go
on.

## Where the CLI fails: Playwright MCP

Use this way only from a session of the agent that started in the worktree of your cycle (D-420). Playwright
MCP by default keeps one browser profile for the workspace root of its client, which is taken to
be the directory the session started in, and a profile serves one browser at a time, so two
sessions started from one directory block each other.

Playwright MCP has no setting for the local certificate here, so its first navigation ends in
`ERR_CERT_AUTHORITY_INVALID`. Run this through `browser_run_code_unsafe`, with the address of the
start, once for each new tab:

```js
async (page) => {
  const session = await page.context().newCDPSession(page);
  await session.send("Security.setIgnoreCertificateErrors", { ignore: true });
  await page.goto("https://127.0.0.1:53211/");
}
```

After that `browser_navigate`, `browser_snapshot`, `browser_click` and the other tools work on the
game as usual.

The stream of frames is the same one, on one condition: `page.screencast` gives nothing on a page
MCP opened until `page.setViewportSize` has given it a viewport. With a map run going, run this
through `browser_run_code_unsafe`; it answers with the number of frames:

```js
async (page) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  const frames = [];
  await page.screencast.start({
    quality: 60,
    onFrame: ({ data, timestamp }) =>
      frames.push({ timestamp, data: data.toString("base64") }),
  });
  await page.waitForTimeout(3000);
  await page.screencast.stop();
  await page.evaluate((all) => {
    window.loop2Frames = all;
  }, frames);
  return `frames: ${frames.length}`;
}
```

The frames wait in the page, because in an answer each would cost tokens as text. Call
`browser_evaluate` with the function `() => window.loop2Frames` and the filename
`.playwright-mcp/frames.json`, then make images of that file:

```sh
node .claude/skills/loop2-play/save-frames.mjs .playwright-mcp/frames.json
```

The images stand in `.playwright-cli/frames/`, as above. The viewport stays on that tab, so a layout
judged after this is the one at 1280×720. The MCP server takes a file only under the
directory it started in, so `browser_run_code_unsafe` gets this code as text, not as a file of a
worktree, and where the server started elsewhere the path of `.playwright-mcp/frames.json` is that directory's.

## End the check

Before you close the browser, save the console and the chronicle (section "Save the console and the
chronicle"); a closed browser holds neither.

```sh
playwright-cli close
npm run local:stop
```

`npm run local:stop` ends every start of this checkout and says how many; a person at the console
uses Ctrl+C. It needs no process number. The database stays until the next start and is no leftover
to clean up. Delete `.playwright-cli/`, `.playwright-mcp/frames.json` and `.runs/screenshots/` when
the evidence is in your report, and, only after the save above, the files
`.playwright-mcp/console-*.log`; the files under `.runs/checks/` stay until the end of the task's
cycle. On Playwright MCP, `browser_close` takes the place of `playwright-cli close`.

## What this start cannot check

- Mail: no message leaves, so confirming an address and setting a new password end on the test
  server, where a person goes through them.
- The tunnel in front of the test server: this start's HTTPS proxy stands in for it, and headers
  made up here prove nothing about that route.
- Late states reached by composing: the state is built by the game's own code, so it agrees with
  the game even where both are wrong, and a loaded save carries no events, so what the scene and
  the chronicle show of them may stand empty until the game passes a stretch. Whether a state can
  be reached by playing is not checked here.
