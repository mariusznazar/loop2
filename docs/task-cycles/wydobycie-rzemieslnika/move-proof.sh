#!/bin/sh
# Full measurement after the move of slice 1, in a copy of its commit.
set -e
root=the worktree's root
cd "$root/.runs/move-proof"
git submodule update --init -- .the-way
npm ci
npm run --silent balance -- progression --full --jobs 2 --out "$root/.runs/task-cycles/wydobycie-rzemieslnika/measurements/progression-move-full.md"
