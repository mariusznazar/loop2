#!/usr/bin/env bash
# usage: sweep.sh <checkout> <out directory>
set -e
out=$2
mkdir -p "$out"
cd "$1"
npm run build >/dev/null
npm run --silent balance -- sweep --map forestDeep --program forestDeepBest --seeds 1-500 --chest stick=8,berry=7 --out "$out/forestDeepBest.json" >/dev/null
npm run --silent balance -- sweep --map forestRavine --program ravineClub --seeds 1-500 --chest club=2,berry=5 --out "$out/ravineClub.json" >/dev/null
