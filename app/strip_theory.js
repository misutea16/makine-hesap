// Site paketinde araçların 'theory' metinlerini boşaltır (sayfada statik HTML olarak zaten var).
const fs=require('fs');const acorn=require('acorn');
const src=fs.readFileSync(0,'utf8');const ast=acorn.parse(src,{ecmaVersion:'latest'});const cuts=[];
(function walk(n){if(!n||typeof n.type!=='string')return;
 if(n.type==='Property'&&!n.computed&&((n.key.type==='Identifier'&&n.key.name==='theory')||(n.key.type==='Literal'&&n.key.value==='theory'))&&n.value.type!=='FunctionExpression'&&n.value.type!=='ArrowFunctionExpression')cuts.push([n.value.start,n.value.end]);
 for(const k in n){const v=n[k];if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v.type==='string')walk(v)}})(ast);
let out='',p=0;cuts.sort((a,b)=>a[0]-b[0]).forEach(([a,b])=>{out+=src.slice(p,a)+"''";p=b});out+=src.slice(p);
process.stderr.write('theory boşaltıldı: '+cuts.length+'\n');process.stdout.write(out);
