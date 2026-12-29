// Örneği olmayan araçların çözümlü örnekleri (ornek5.js) için yapı ve dil denetimi.
// Çalıştır: node test_ornek5.js
const fs=require('fs');const D=__dirname+'/';
const STEAM=JSON.parse(fs.readFileSync(D+'steam.json')),IF97=JSON.parse(fs.readFileSync(D+'if97.json')),R134=JSON.parse(fs.readFileSync(D+'r134a.json'));
const document={querySelectorAll:()=>[]};const localStorage={getItem:()=>null,setItem(){}};
const YF=['ytu.js','ytu2.js','ytu3.js','ytu4.js','ytu5.js','ytu6.js','ytu7.js','ytu8.js','ytu9.js','ytu10.js','ytu11.js','ytu12.js','ytu13.js','ytu14.js','ytu15.js'];
eval(['lib.js','tools.js','tools2.js','tools3.js','tools4.js','tools5.js','tools6.js','tools7.js','tools8.js','tools9.js','tools10.js','examples.js','tables.js'].concat(YF).map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+`
`+fs.readFileSync(D+'ornek2.js','utf8')+fs.readFileSync(D+'ornek3.js','utf8')+fs.readFileSync(D+'ornek4.js','utf8')+`
const once=Object.fromEntries(Object.entries(EX).map(([k,a])=>[k,a.length]));
const onceIds=exAll().map(x=>x.id+'|'+x.slug);
`+fs.readFileSync(D+'ornek5.js','utf8')+'\n'+fs.readFileSync(D+'ornek6.js','utf8')+`
let n=0,h=0;const ok=(c,m)=>{n++;if(!c){h++;console.log('HATA:',m)}};
const yeni=[];for(const k in EX)EX[k].slice(once[k]||0).forEach(e=>yeni.push([k,e]));
ok(yeni.length>=39,'en az 39 yeni örnek olmalı: '+yeni.length);
// daha önce hiç örneği olmayan bu araçların her birinde en az bir örnek
for(const id of 'kapak dirsek akim manometre venturi surukleme sikistirilabilir acikkanal sinirtabaka isiuretim toplu isinim tasinim borutasinim dogaltasinim tekterim borudemeti sogutma politropik akisli kapalisis bilesik burulma isilgerilme eksenel pimbag kaynakek kayis kaymali helisel zincir kavrama tolerans agirlik boruolcu pompayasa sikma flans rankine'.split(' '))ok(yeni.some(([k])=>k===id),'örneği olmayan araç: '+id);
// mevcut örneklerin adresleri değişmemeli
const sonra=new Set(exAll().map(x=>x.id+'|'+x.slug));ok(onceIds.every(i=>sonra.has(i)),'mevcut örnek kimlikleri değişti');
// her dersin bütün araçlarında (saf tablo aracı çelik hariç) en az 1 normal örnek
for(const ci of [0,1,2,3,4,6])for(const t of TOOLS.filter(t=>t.course===ci&&t.id!=='celik'))ok((EX[t.id]||[]).some(e=>!e.lv&&!e.ytu),COURSES[ci]+' / '+t.id+': normal örnek yok');
for(const ci of [0,1,2,3,4,6]){const c=yeni.filter(([k])=>TOOLS.find(t=>t.id===k).course===ci).length;ok(c>=1,COURSES[ci]+' dersinde örnek yok')}
const slugs=new Set();for(const x of exAll()){ok(!slugs.has(x.slug),'tekrar eden adres: '+x.slug);slugs.add(x.slug)}
const bad=v=>typeof v==='number'?!isFinite(v):/NaN|undefined|Infinity/.test(String(v));
for(const [k,e] of yeni){const t=TOOLS.find(x=>x.id===k);const tag=k+' / '+e.t;
 ok(!!t,'araç yok: '+k);ok(!e.lv&&!e.ytu,'normal örnek sınav olarak işaretlenmiş: '+tag);
 for(const f of Object.keys(e.v))ok(t.groups.some(g=>g[1].some(x=>x.k===f)),tag+': bilinmeyen giriş '+f);
 for(const g of t.groups)for(const f of g[1])if(f.o&&e.v[f.k]!==undefined)ok(f.o.includes(e.v[f.k]),tag+': seçenek yok '+f.k+'='+e.v[f.k]);
 const r=exSolve({t,e});ok(!r.err,tag+': hata '+r.err);if(r.err)continue;
 ok(!bad(r.main[1]),tag+': ana sonuç geçersiz');
 for(const a of e.a){const kp=r.kpis.find(q=>q[0]===a);ok(!!kp,tag+': kpi yok '+a);if(kp)ok(!bad(kp[1])&&!bad(kp[2]===undefined?'':kp[2]),tag+': kpi geçersiz '+a)}
 ok(r.steps.length>0&&r.steps.every(s=>!/NaN|undefined|Infinity/.test(String(s))),tag+': adımlarda geçersiz değer');
 const txt=[e.t,e.q,e.n||''].join(' ');
 ok(!/YTÜ|YTU|Yıldız Teknik/i.test(txt),tag+': kurum adı geçiyor');
 ok(!/[^\\w.]\\d+\\.\\d+(?![\\d.])/.test(' '+txt.replace(/\\b(4\\.6|4\\.8|5\\.6|5\\.8|8\\.8|10\\.9|12\\.9)(?= sınıf)/g,'')),tag+': ondalık ayırıcı nokta');
 ok(!/\\b\\w+(ınız|iniz|unuz|ünüz)\\b/i.test(txt),tag+': "siz" dili');
 ok(/(bul|hesapla|belirle|test et|yaz|çöz|karşılaştır|yorumla|seç|tahmin et)\\b|\\?/.test(e.q),tag+': soruda istenen yok');
 ok(e.q.length>=80,tag+': soru metni kısa')}
console.log('ORNEK5:',yeni.length,'örnek,',n,'kontrol, hata',h);process.exitCode=h?1:0;`);
