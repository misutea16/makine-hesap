// Konu özetlerindeki çözümlü örnek bağlantıları ve örneklerden özete dönüş bağlantısı.
const fs=require('fs');const D=__dirname+'/';const document={};const localStorage={getItem:()=>null,setItem(){}};
const J=f=>JSON.parse(fs.readFileSync(D+f));const STEAM=J('steam.json'),IF97=J('if97.json'),R134=J('r134a.json');
const F=['lib.js',...['',2,3,4,5,6,7,8,9].map(n=>'tools'+n+'.js'),'tables.js','examples.js',...['',2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(n=>'ytu'+n+'.js'),'ornek2.js','ornek3.js','ornek4.js','ornek5.js','theory.js','sozel.js','szfig.js'];
eval(F.map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+`
let n=0,hata=0;const H=m=>{hata++;console.log('HATA',m)};const all=exAll(),slug=new Set(all.map(x=>x.slug)),bos=[];
for(const s of SOZEL){const h=szHTML(s.id,true,'../'),L=[...h.matchAll(/href="..\\/ornekler\\/([^"]+)\\/"/g)].map(m=>m[1]);n++;
 if(!L.length){bos.push(s.id);if(h.includes('szornek'))H(s.id+' boş bölüm');continue}
 if(new Set(L).size!==L.length)H(s.id+' tekrar eden örnek');for(const x of L){n++;if(!slug.has(x))H(s.id+' ölü bağlantı '+x)}
 for(const x of all)if(x.t.course===s.course){n++;if(!L.includes(x.slug))H(s.id+' eksik '+x.slug)}
 n++;if(!h.includes('('+L.length+' soru)</h2>'))H(s.id+' sayı tutmuyor');n++;if(/undefined|NaN/.test(h.slice(h.indexOf('id="szornek"'),h.indexOf('id="sztest"'))))H(s.id+' undefined')}
n++;if(bos.sort().join()!=='endmal,tasit')H('örneksiz özetler: '+bos);
for(const x of all){n++;const g=szGeri(x.t,true,'../../'),v=SOZEL.some(s=>s.course===x.t.course);if(v!==g.includes('href="../../'))H('dönüş '+x.slug)}
console.log('szornek: '+n+' kontrol, hata '+hata);process.exitCode=hata?1:0;`);
