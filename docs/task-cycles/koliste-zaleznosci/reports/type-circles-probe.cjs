const root=process.argv[2];const ts=require(root+'/node_modules/typescript');const fs=require('fs'),p=require('path').posix;
const S=root+'/src/browser/sim';const cfg=ts.parseJsonConfigFileContent(ts.readConfigFile(root+'/tsconfig.browser.json',ts.sys.readFile).config,ts.sys,root).options;
console.log('verbatim',cfg.verbatimModuleSyntax,'isolated',cfg.isolatedModules);
const F={};for(const n of fs.readdirSync(S,{recursive:true}).map(x=>String(x).replaceAll('\\','/')).filter(n=>n.endsWith('.ts')))F[n]=fs.readFileSync(S+'/'+n,'utf8');
for(const types of [true,false]){const G={};for(const n in F){const s=types?F[n]:ts.transpileModule(F[n],{compilerOptions:cfg,fileName:n}).outputText;
G[n]=ts.preProcessFile(s,true,true).importedFiles.map(i=>i.fileName).filter(x=>x[0]=='.').map(x=>p.join(p.dirname(n),x).replace(/\.js$/,'.ts'))}
const R={};for(const n in G){const s=new Set(),q=[...G[n]];while(q.length){const x=q.pop();if(s.has(x)||!G[x])continue;s.add(x);q.push(...G[x])}R[n]=s}
const on=Object.keys(G).filter(n=>R[n].has(n));console.log('types',types,'files',Object.keys(G).length,'on circle',on.length);
for(const n of ['cooking.ts','enchanting.ts','furnace.ts'])console.log(' ',n,'direct imports that reach it:',G[n].filter(x=>R[x]&&R[x].has(n)).join(' '))}
