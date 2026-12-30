# Temporary probe: give the saved-game fixture the fields this task adds to the current document.
import re
p='tests/sim/saved-game-fixture.mjs'
s=open(p,'rb').read().decode('utf-8')
nl='\r\n' if '\r\n' in s else '\n'
s=re.sub(r'(?m)^( *)(mossBrew: \d+,)',lambda m:m[1]+m[2]+nl+m[1]+'mushroomsWithBerries: 0,',s)
s=re.sub(r'(?m)^( *)(furnace: )',lambda m:m[1]+'fed: null,'+nl+m[1]+'fedStreak: 0,'+nl+m[1]+m[2],s)
s=re.sub(r'(?m)^( *)(longestStreak: \d+,)',lambda m:m[1]+m[2]+nl+m[1]+'longestFedStreak: 0,',s)
open(p,'wb').write(s.encode('utf-8'))
