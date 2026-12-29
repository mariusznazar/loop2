const ts = require('typescript'), fs = require('fs'), path = require('path');
const root = path.resolve(process.argv[2] || 'src/browser/sim');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : /\.tsx?$/.test(e.name) ? [path.join(d, e.name)] : []);
const files = walk(root), graph = new Map();
const rel = f => path.relative(root, f).replace(/\\/g, '/');
for (const f of files) {
  // transpile so that type-only imports are dropped as the running code drops them
  const out = ts.transpileModule(fs.readFileSync(f, 'utf8'), { compilerOptions: { target: 99, module: 99, verbatimModuleSyntax: false }, fileName: f }).outputText;
  const deps = ts.preProcessFile(out, true, true).importedFiles.map(i => i.fileName).filter(s => s.startsWith('.'))
    .map(s => { const b = path.resolve(path.dirname(f), s).replace(/\.js$/, ''); return [b + '.ts', b + '.tsx', path.join(b, 'index.ts')].find(c => files.includes(c)); }).filter(Boolean);
  graph.set(f, [...new Set(deps)]);
}
let i = 0; const idx = new Map(), low = new Map(), st = [], on = new Set(), sccs = [];
function sc(v) { idx.set(v, i); low.set(v, i++); st.push(v); on.add(v);
  for (const w of graph.get(v)) { if (!idx.has(w)) { sc(w); low.set(v, Math.min(low.get(v), low.get(w))); } else if (on.has(w)) low.set(v, Math.min(low.get(v), idx.get(w))); }
  if (low.get(v) === idx.get(v)) { const c = []; let w; do { w = st.pop(); on.delete(w); c.push(w); } while (w !== v); if (c.length > 1) sccs.push(c); } }
files.forEach(f => idx.has(f) || sc(f));
console.log('files', files.length, 'groups', sccs.length);
for (const c of sccs) { console.log('group of', c.length, c.map(rel).sort().join(' ')); if (process.argv[3] === 'edges') for (const f of c) console.log('  ', rel(f), '->', graph.get(f).filter(d => c.includes(d)).map(rel).join(' ')); }
