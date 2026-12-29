---
title: "loop2: podpowiedź samouczka zamyka się sama, bez okna pod nią, i trzy drobne porządki"
status: draft
created: 2026-12-30
updated: 2026-12-30
tags: [zadanie]
related: ["the author's note of the project", "the author's note of the tidy-up review"]
---

## Po co to

- **Jak jest dziś:** podpowiedź samouczka, która pojawi się przy otwartym oknie dużej mapy, leży na mapie, a „Rozumiem” zamyka razem z nią okno.
- **Kto to odczuwa:** nowy gracz, bo na początku gry odkrycia i podpowiedzi są częste.
- **Co jeśli nic:** gracz otwiera mapę od nowa po każdej podpowiedzi.

# loop2: podpowiedź samouczka zamyka się sama, bez okna pod nią, i trzy drobne porządki

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- „Rozumiem” zamyka samą podpowiedź, a okno, które było pod nią otwarte, zostaje.

### To do

1. Naciśnięcie „Rozumiem” w podpowiedzi samouczka i zamknięcie jej w każdy inny sposób nie zamyka okna dużej mapy.
2. Sprawdzić, czy inne okna gry zamykają się tak samo razem z podpowiedzią. Jeśli tak, naprawić to raz, we wspólnym miejscu, a nie w każdym oknie osobno.
3. Trzy drobiazgi z PR 300 (https://github.com/mariusznazar/loop2/pull/300, „Fix or let through” 4):
   - zdanie o `resourceTargets` w `guidelines/coding-simulation-module.md` nie pasuje do czynności sprawdzanych przez `checkTargetResource`, gdzie brak wiersza odrzuca każdy zasób; zdanie ma mówić prawdę o obu przypadkach;
   - „nie podaje minut” w `guidelines/coding-saved-game.md` jest luźniejsze niż warunek w kodzie (`minutes` równe `null`); zdanie ma podawać ten warunek;
   - żaden test nie zauważa, gdy `cooksAt` w `src/browser/sim/waited-things.ts` zawsze zwraca prawdę; dochodzi test, który to wykrywa.

### Acceptance criteria

- Przy otwartym oknie dużej mapy podpowiedź się pojawia, „Rozumiem” ją zamyka, a okno zostaje; pilnuje tego test.
- Opis prośby o scalenie wymienia sprawdzone okna i mówi, które zachowywały się tak samo.
- Test `cooksAt` pada, gdy funkcja zawsze zwraca prawdę.

### Questions to settle

none

## Context

- Skąd to jest: PR 302 (https://github.com/mariusznazar/loop2/pull/302), „Fix or let through” 2, i PR 300.
- Równolegle powstaje the author's note of the cook's first map, która zmienia dużo plików zasad gry; zmiana ma być mała.

## Human actions

none

## Out of scope

- Zasady gry i wersja zapisu.
- Wygląd i treść podpowiedzi oraz to, że podpowiedź leży nad oknem.
