# Screenshots for the pull request

Taken on a local start of the head `f400095e` (`npm run local`), Playwright CLI. Computer layout: 1280 px wide.
Phone layout: 360 px wide with touch (`.playwright/cli.phone.config.json`). Test accounts `zrzuty@example.test`
and `telefon@example.test`, character names Ala, Ola, Ewa. Published on the branch
`loop2/zapisy-miedzy-wersjami` of `github.com/mariusznazar/screenshots`, commit
`c28377d79075fa20adc878d13748e2120647fc52`. All files are under `R/screenshots/`. Each was looked at.

## the screenshot of the start-anew window on a computer
The whole window „Zacznij od nowa” on Programy (account with the permission): the six fields with their lines,
the warning about the previous save, „Zacznij od nowa” (disabled, nothing ticked) and „Wróć”. Viewport 1280x1220.
https://github.com/mariusznazar/screenshots/blob/c28377d79075fa20adc878d13748e2120647fc52/loop2/zapisy-miedzy-wersjami/window-desktop.png?raw=true

## the screenshot of the start-anew window on a phone
The same window in the phone layout, whole, down to both buttons. Viewport 360x900.
https://github.com/mariusznazar/screenshots/blob/c28377d79075fa20adc878d13748e2120647fc52/loop2/zapisy-miedzy-wersjami/window-phone.png?raw=true

## the screenshot of the notice of a carried game on a computer
The notice above the game after a saved game of version 24 is carried over, with all five sentences: new version,
outings ended, „Przepadło: hammerstone × 2.”, „Programy z elementami, które nie działają w tej wersji: Las nocą.”,
the program „Program 2 (z wyprawy)” made from the run, and „Zamknij”. Viewport 1280x720.
The save is `tests/sim/saved-game-version-24.json` (`onManualRun`) with two changes made for the picture: two
`hammerstone` (an identifier the game does not know) in the chest, and one rule of „Las nocą” that crafts it.
https://github.com/mariusznazar/screenshots/blob/c28377d79075fa20adc878d13748e2120647fc52/loop2/zapisy-miedzy-wersjami/notice-desktop.png?raw=true

## the screenshot of the notice of a carried game on a phone
The same notice in the phone layout; „Zamknij” is 48 px high, no sideways scroll. Viewport 360x740.
https://github.com/mariusznazar/screenshots/blob/c28377d79075fa20adc878d13748e2120647fc52/loop2/zapisy-miedzy-wersjami/notice-phone.png?raw=true

## the screenshot of the loss notice on a computer
Computer layout, not retaken (made by the fix round on the same commit): Siedziba with the loss notice
„Przepadło: patyk × 4.” and „Zamknij” after a part reset.
https://github.com/mariusznazar/screenshots/blob/c28377d79075fa20adc878d13748e2120647fc52/loop2/zapisy-miedzy-wersjami/reset-loss.png?raw=true

## the screenshot of the loss notice on a phone
Phone layout, on Programy right after a reset of „Mapy” with a full chest and 4 sticks in a run:
„Poprzednia gra czeka jako poprzedni zapis.” and below it „Przepadło: patyk × 4.” with „Zamknij”. Viewport 360x740.
https://github.com/mariusznazar/screenshots/blob/c28377d79075fa20adc878d13748e2120647fc52/loop2/zapisy-miedzy-wersjami/reset-loss-phone.png?raw=true

## Seen on screen, nothing fixed
- A gone element shows under its raw English identifier („hammerstone × 2”). Here the identifier was invented for
  the picture; a real removed element with no former name would presumably show the same way. Not checked.
- On the computer the window „Zacznij od nowa” is about 828 px high inside the narrow left column, so at 1280x720
  it does not fit on one screen and the buttons are reached by scrolling the page. On the phone it is about 875 px
  high against a 740 px page area.
- A `PUT` of the version-24 document on an account already holding a current save answers 409 „Zapis pochodzi ze
  starszej wersji gry.” (my own second send; the one console error, expected), so the phone notice used a second account.

## Left behind
Local start stopped, browser closed, `.playwright-cli/` and `.runs/screenshots/` removed. The console of the last
session is in `.runs/checks/screenshots-console.txt`.
