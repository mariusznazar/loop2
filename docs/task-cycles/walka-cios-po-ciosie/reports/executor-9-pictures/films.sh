set -e
F=forest-scene.png; O=.runs/executor-9/f; R=".runs/executor-9/film.mjs"
node $R $O/wolf-steady.png 2 $F wolf elementalMage steady
node $R $O/bear-steady.png 2 $F bear elementalMage steady
node $R $O/wolf-flash.png 2 $F wolf craftsman flash
for c in wolf bear fox; do node $R $O/signs-$c.png 2 $F $c elementalMage signs; done
node $R $O/stills.png 3 $F fox elementalMage stills
