// Anlatım metinlerinde ham "_x" alt indis yazımı kalmamalı; etiket yapısı bozulmamalı.
const fs=require('fs');const D=__dirname+'/';const document={};const localStorage={getItem:()=>null,setItem(){}};
const J=f=>JSON.parse(fs.readFileSync(D+f));const STEAM=J('steam.json'),IF97=J('if97.json'),R134=J('r134a.json');
const F=['lib.js',...['',2,3,4,5,6,7,8,9,10].map(n=>'tools'+n+'.js'),'theory.js'];
eval(F.map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+`
let n=0,h=0;const say=(s,t)=>s.split(t).length;for(const t of TOOLS){const s=t.theory||'';n++;const ham=s.split(/(<[^>]*>)/).filter(p=>p[0]!=='<'&&/_/.test(p));if(ham.length){h++;console.log('HATA',t.id,ham[0].slice(0,80))}
 for(const e of ['sub','tspan','text','p','svg']){n++;if((s.match(new RegExp('<'+e+'[ >]','g'))||[]).length!==(s.match(new RegExp('</'+e+'>','g'))||[]).length){h++;console.log('HATA',t.id,'kapanmayan',e)}}
 for(const m of s.matchAll(/<text[^>]*>(.*?)<\\/text>/g)){n++;if(/<sub>/.test(m[1])){h++;console.log('HATA',t.id,'svg içinde sub')}}}
console.log('altindis: '+n+' kontrol, hata '+h);process.exitCode=h?1:0;`);
