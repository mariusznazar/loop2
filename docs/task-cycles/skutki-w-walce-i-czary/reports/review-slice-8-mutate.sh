m() { # name file sed
  cp "$2" ../orig; sed -i "$3" "$2"
  if cmp -s ../orig "$2"; then echo "$1: NO CHANGE"; return; fi
  npm run build >/dev/null 2>&1 || echo "$1 build failed"
  for t in combat-discovery completed-understanding fox encounters spells-discovery; do
    echo "$1 $t $(node --test tests/sim/$t.test.mjs 2>&1 | grep -aoE 'fail [0-9]+' | tail -1)"; done
  cp ../orig "$2"
}
U=src/browser/sim/understanding.ts; C=src/browser/sim/completed-understanding.ts
m no-any $U '/{ kind: "attackedByAny" },/d'
m no-named $U '/{ kind: "attacked", creature: attacked.creature },/d'
m carry-always $C 's/return lists.creatures.length > 0;/return true;/'
m carry-never $C 's/return lists.creatures.length > 0;/return false;/'
m carry-two $C 's/return lists.creatures.length > 0;/return lists.creatures.length > 1;/'
npm run build >/dev/null 2>&1
