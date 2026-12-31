import {readFileSync,writeFileSync} from 'fs';import {spawnSync} from 'child_process';
const w='.runs/review-return/w/';
const A='dist/browser/sim/data/actions.js',C='dist/browser/sim/combat.js';
const P=[
['base','combat-effects',C,s=>s],['base','fight-turns',C,s=>s],
['hand-written 70 %, chance 60','fight-turns',A,s=>s.replace('z szansą ${DODGE_CHANCE} %','z szansą 70 %').replace('const DODGE_CHANCE = 70','const DODGE_CHANCE = 60')],
['only a spell leaves an effect','combat-effects',C,s=>s.replace('const left = leaves\n','const left = leaves && isCombatSpell(action.kind)\n')],
['turns written in the engine','combat-effects',C,s=>s.replace('leftOn(did.fight, leaves,','leftOn(did.fight, { ...leaves, turns: 1 },')],
];
for(const [n,t,f,m] of P){const o=readFileSync(w+f,'utf8');const c=m(o.replace(/\r/g,''));if(n!=='base'&&c===o.replace(/\r/g,'')){console.log('NOT APPLIED',n);continue}
writeFileSync(w+f,c);const r=spawnSync('node',['--test','--test-reporter=tap','tests/sim/'+t+'.test.mjs'],{cwd:w,encoding:'utf8'});writeFileSync(w+f,o);
console.log('## '+n+' | '+t+' exit '+r.status+' '+(r.stdout.match(/^# (pass|fail) \d+/gm)||[]).join(' '));for(const l of r.stdout.split('\n'))if(/^\s*not ok/.test(l))console.log('   '+l.trim())}
