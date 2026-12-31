import {readFileSync,writeFileSync} from 'fs';import {spawnSync} from 'child_process';
const w='.runs/review-return/w/';
const A='dist/browser/sim/data/actions.js',C='dist/browser/sim/combat.js';
const P=[
['base',C,s=>s],
['description of Odskocz with a hand-written 70 % while the fight draws with 60',A,s=>s.replace('z szansą ${DODGE_CHANCE} %','z szansą 70 %').replace('const DODGE_CHANCE = 70','const DODGE_CHANCE = 60')],
['a character with a rule of Odskocz avoids a counterattack',C,s=>s.replace('function reacted({ creatureId }','function reacted({ creatureId, program }').replace('blowHits(tired, defence.damage)','blowHits(tired, JSON.stringify(program).includes(\'"dodge"\') ? 0 : defence.damage)')],
['a beaten creature gives its counterattack',C,s=>s.replace(/if \(fight\.creatureHealth === 0\)\s+return \{ fight, reaction: null, broken: \[\] \};/,'')],
['the damage of a blow of the character varies by a draw',C,s=>s.replace('const damage = base + skillBonus(skills, "damage", action.kind)','const damage = base + (Math.random() < 0.5 ? 1 : 0) + skillBonus(skills, "damage", action.kind)')],
['the damage of a blow of the creature varies by a draw',C,s=>s.replace(/(function blowHits\((\w+), (\w+)[^)]*\) \{)/,'$1 $3 += Math.random() < 0.5 ? 1 : 0;')],
['no action but a spell leaves an effect (Podciecie leaves none)',C,s=>s.replace('const after = thrownOver(left, action, met, skills)','const after = left')],
];
for(const [n,f,m] of P){const o=readFileSync(w+f,'utf8');const c=m(o);if(n!=='base'&&c===o){console.log('NOT APPLIED',n);continue}
writeFileSync(w+f,c);const r=spawnSync('node',['--test','--test-concurrency=2','--test-reporter=tap',...['fight-turns','skills','random','weakening'].map(x=>'tests/sim/'+x+'.test.mjs')],{cwd:w,encoding:'utf8'});writeFileSync(w+f,o);
console.log('## '+n+' exit '+r.status+' '+(r.stdout.match(/^# (pass|fail) \d+/gm)||[]).join(' '));for(const l of r.stdout.split('\n'))if(/^\s*not ok/.test(l)&&!/test\.mjs/.test(l))console.log('   '+l.trim())}
