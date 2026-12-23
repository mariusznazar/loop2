t(){ node scripts/mage-sprites.mjs 2>&1 | cut -c1-200; echo "code ${PIPESTATUS[0]} sprites: $(ls assets/sprites 2>/dev/null | wc -l)"; }
t; for m in idle run bend death; do cmp assets/sprites/mage-$m.png ../$m.png && echo same $m; done
node scripts/mage-sprites.mjs x; echo code $?
mv assets/sprites ../made
M=assets/sprite-sources/mage
cp $M/body.png ../b.bak; cp $M/parts.json ../p.bak; cp $M/frames.json ../f.bak
echo truncated; head -c 600 ../b.bak > $M/body.png; t
echo huge; node -e 'const f=require("fs");const z=require("zlib");const b=f.readFileSync("../b.bak");b.writeUInt32BE(2000000000,16);b.writeUInt32BE(z.crc32(b.subarray(12,29)),29);f.writeFileSync(process.argv[1],b)' $M/body.png; t
cp ../b.bak $M/body.png
echo proto; sed 's/"idle"/"__proto__"/' ../f.bak > $M/frames.json; t
echo base-huge; sed '0,/\[32, 5[0-9]\]/s//[1000000000, 56]/' ../f.bak > $M/frames.json; t
cp ../f.bak $M/frames.json; echo cell-out; sed '0,/"at": \[[0-9]*, [0-9]*\]/s//"at": [999, 0]/' ../p.bak > $M/parts.json; t
