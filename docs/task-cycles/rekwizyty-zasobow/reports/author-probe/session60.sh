#!/bin/sh
# session.sh <config> <script.js> <name>: waits for memory, opens, signs in, runs, saves console, closes.
until sh .runs/author/open.sh "$1" > .runs/author/open.log; do
  grep -q REFUSED .runs/author/open.log || { cat .runs/author/open.log; exit 4; }
  sleep 60
done
cat .runs/author/open.log
playwright-cli --raw run-code --filename .playwright-cli/login.js
timeout 540 playwright-cli --raw run-code --filename "$2" > ".runs/author/$3.json"
mkdir -p .runs/checks
playwright-cli --raw console debug > ".runs/checks/rekwizyty-$3-console.txt"
playwright-cli close
