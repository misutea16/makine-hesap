// Başka aracın altında gösterilen sorular (e.yer): araç gerçek mi, kimlik ve adres yazıldığı araca göre mi kalmış, listeler doğru mu?
const fs=require('fs');const D=__dirname+'/';const STEAM=JSON.parse(fs.readFileSync(D+'steam.json')),IF97=JSON.parse(fs.readFileSync(D+'if97.json')),R134=JSON.parse(fs.readFileSync(D+'r134a.json'));
const document={};const localStorage={getItem:()=>null,setItem(){}};
const L=['lib.js','neden.js','tools.js','tools2.js','tools3.js','tools4.js','tools5.js','tools6.js','tools7.js','tools8.js','tools9.js','tools10.js','tables.js','theory.js','examples.js','ytu.js',...[2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(n=>`ytu${n}.js`),'sekil2.js','ornek2.js','ornek3.js','ornek4.js','ornek5.js','ornek6.js','sozel.js','szfig.js'];
eval(L.map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+`
let n=0,h=0;const chk=(c,m)=>{n++;if(!c){h++;console.log('HATA',m)}};
const A=exAll();let say=0,son=-1;const sira=new Map(TOOLS.map((t,k)=>[t.id,k]));
for(const x of A){
 chk(x.id.startsWith(x.h+'-')&&x.slug.endsWith('-'+x.h),'kimlik/adres yazıldığı araca göre değil: '+x.id);
 chk(EX[x.h][x.i]===x.e,'sıra yanlış: '+x.id);
 if(x.e.yer){say++;chk(TOOLS.some(t=>t.id===x.e.yer),'olmayan araç: '+x.e.yer);chk(x.t.id===x.e.yer&&x.h!==x.e.yer,'yer uygulanmadı: '+x.id);chk(toolExLinks(x.t,true,'../').includes(x.slug),'araç sayfasında yok: '+x.slug);chk(!toolExLinks(TOOLS.find(t=>t.id===x.h),true,'../').includes(x.slug),'eski araçta da görünüyor: '+x.slug)}
 else chk(x.t.id===x.h,'araç değişmiş: '+x.id);
 const k=sira.get(x.t.id);chk(k>=son,'araç sırası bozuk: '+x.id);son=k}
chk(new Set(A.map(x=>x.id)).size===A.length&&new Set(A.map(x=>x.slug)).size===A.length,'tekrar eden kimlik ya da adres');
/* aynı aracın listesinde önce kendi soruları gelir */
for(const t of TOOLS){const l=A.filter(x=>x.t===t).map(x=>x.h!==t.id);chk(l.indexOf(true)<0||!l.slice(l.indexOf(true)).includes(false),'taşınan soru öne geçmiş: '+t.id)}
for(const x of A)if(x.e.ytu){const s=exDetailHTML(x.id,true,'../../');chk(s.includes('href="../../'+x.t.slug+'/"'),'araç bağlantısı yok: '+x.id)}
console.log('YER testi: '+n+' kontrol, taşınan '+say+' soru, hata '+h);process.exit(h?1:0);`);
