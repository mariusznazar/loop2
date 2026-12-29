#!/usr/bin/env bash
# Run from the root of a checkout of 7ba758240. $1 = a directory outside it for the junction.
work=$1
echo "--- import with a later argument that is no file"
for s in build kitchen-sink local-start test-node-file static-files measure-passwords; do
  node --input-type=module -e "await import('./scripts/$s.mjs')" not-a-file >"$work/out" 2>&1
  echo "$s $? $(grep -om1 'ENOENT[^,]*' "$work/out")"
done
echo "--- crafted arguments"
for a in "" "." "-x" "scripts" "--test-only"; do node scripts/test-node-file.mjs "$a" >"$work/out" 2>&1; echo "test-node-file [$a] $?"; done
node scripts/build.mjs --check --check >"$work/out" 2>&1; echo "build repeated $?"
node scripts/kitchen-sink.mjs --build-only x >"$work/out" 2>&1; echo "kitchen-sink extra $?"
node scripts/local-start.mjs --stop --stop >"$work/out" 2>&1; echo "local-start repeated $?"
python -B scripts/audit_dependencies.py "" >"$work/out" 2>&1; echo "audit empty $?"
echo "--- link"
node -e 'require("fs").symlinkSync(process.cwd(), process.argv[1], "junction")' "$work/link"
node "$work/link/scripts/build.mjs" --bad >"$work/out" 2>&1; echo "linked $?"
node --preserve-symlinks-main "$work/link/scripts/build.mjs" --bad >"$work/out" 2>&1; echo "linked, --preserve-symlinks-main $? [$(cat "$work/out")]"
node -e 'require("fs").rmdirSync(process.argv[1])' "$work/link"; echo "junction removed $?"
