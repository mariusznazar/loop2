#!/bin/bash
# usage: p.sh load <doc.json> [route]   |   p.sh measure
cd the task's worktree
case "$1" in
  load)
    .runs/executor-23/send.sh "$2" >/dev/null
    playwright-cli reload >/dev/null 2>&1; sleep 1
    playwright-cli goto "https://127.0.0.1:63418/#/${3:-postac/1/przejscie}" >/dev/null 2>&1; sleep 1 ;;
  measure)
    playwright-cli --raw run-code --filename .playwright-cli/phone-measure.js 2>&1 ;;
esac
