// Ana sayfayı ve düz sayfaların iskeletini denetler: ders dizini eksiksiz mi, sayılar ve bağlantılar doğru mu, menüde her sayfa var mı,
// yalnız kabuk.js mi yükleniyor, boyutlar sınırın altında mı?
// Önce: python3 build_site.py   Çalıştır: node test_ana_sayfa.js
const fs=require('fs'),path=require('path'),vm=require('vm'),zlib=require('zlib');const S=path.join(__dirname,'dist','site');let n=0,h=0;
const ok=(c,m)=>{n++;if(!c){h++;if(h<25)console.log('HATA:',m)}};
if(!fs.existsSync(path.join(S,'index.html'))){console.log('HATA: dist/site yok, önce build_site.py çalıştır');process.exit(1)}
const oku=f=>fs.readFileSync(path.join(S,f),'utf8'),gz=s=>zlib.gzipSync(s,{level:9}).length/1024,idx=oku('index.html');
const c={console,window:{},document:{querySelectorAll:()=>[]},localStorage:{getItem:()=>null,setItem(){}},navigator:{}};vm.createContext(c);
vm.runInContext(fs.readFileSync(path.join(__dirname,'dist','tam.js'),'utf8')+';'+['kisa.js','demo.js'].map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('\n')+';globalThis.R={t:TOOLS.map(t=>({id:t.id,slug:t.slug,name:t.name,course:t.course})),s:SOZEL.map(s=>({slug:s.slug,course:s.course,nf:s.nf})),e:exAll().length,v:exAll().filter(x=>x.e.lv).length,q:exAll().reduce((o,x)=>{o[x.t.course]=(o[x.t.course]||0)+1;return o},{}),c:COURSES,k:KISAAC,d:demoCiz(DEMO.a)}',c);const F=c.R;
const cik=s=>s.replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&'),duz=s=>cik(s.replace(/<[^>]*>/g,''));
/* 1) ders dizini */
const kart={};for(const m of idx.matchAll(/<li><a href="\.\/([^"]+)\/" data-id="(\w+)"><svg[\s\S]*?<\/svg><b>([\s\S]*?)<\/b><span>([\s\S]*?)<\/span><\/a><\/li>/g)){ok(!kart[m[2]],'araç iki kez listelenmiş: '+m[2]);kart[m[2]]={slug:m[1],ad:duz(m[3]),k:duz(m[4])}}
ok(Object.keys(kart).length===F.t.length,`dizindeki araç sayısı ${Object.keys(kart).length} ≠ ${F.t.length}`);
for(const t of F.t){const k=kart[t.id];ok(k&&k.slug===t.slug&&k.ad===t.name,'araç kartı yanlış: '+t.id);ok(k&&k.k.length>8&&k.k.length<=60,'kısa açıklama yok ya da uzun: '+t.id)}
F.c.forEach((ad,ci)=>{const i=idx.indexOf(`<section class="ders" id="d${ci}">`),var_=F.t.some(t=>t.course===ci)||F.s.some(s=>s.course===ci);ok(var_===(i>0),'ders bölümü: '+ad);if(i<0)return;const b=idx.slice(i,idx.indexOf('</section>',i)),nt=F.t.filter(t=>t.course===ci).length,s=F.s.find(z=>z.course===ci);
 ok((b.match(/data-id="/g)||[]).length===nt,ad+': araç sayısı');if(nt)ok(b.includes(`<p>${nt} hesap aracı</p>`),ad+': yazan sayı yanlış');if(s)ok(b.includes(`./${s.slug}/"`)&&b.includes(`./${s.slug}/#sztest"`),ad+': konu özeti bağlantısı');if(F.q[ci])ok(b.includes(`./ornekler/#d${ci}">${F.q[ci]} çözümlü soru`),ad+': soru sayısı')});
/* 2) yazılan sayılar ve kiriş örneği */
ok(idx.includes(`${F.t.length} hesap aracı, Türkçe`),'başlıktaki araç sayısı');ok(idx.includes(`${F.e} soru, adım adım`),'soru sayısı');ok(idx.includes(`${F.v} vize ve final`),'sınav sorusu sayısı');ok(idx.includes(`${F.s.length} ders için`),'özet sayısı');
{const T=duz(F.d.ol),s=m=>+m.replace(',','.'),[RA,RB,M]=[...F.d.ol.matchAll(/<b>([\d,]+) kN/g)].map(m=>s(m[1])),D=vm.runInContext('DEMO',c);ok(Math.abs(RA-D.F*(D.L-D.a)/D.L)<.006&&Math.abs(RB-D.F*D.a/D.L)<.006&&Math.abs(M-D.F*(D.L-D.a)*D.a/D.L)<.006,'kiriş örneği yanlış: '+T);ok(Math.abs(RA+RB-D.F)<.011,'kiriş örneğinde denge')}
/* 3) düz sayfalar yalnız kabuk.js yükler; bağlantılar yayında var; sayfa içi hedefler duruyor */
const duzS=['index.html','ornekler/index.html','sinavlar/index.html','tablolar/index.html','konu-ozetleri/index.html','hakkinda/index.html','gizlilik/index.html',...F.s.map(s=>s.slug+'/index.html')];const onb={};
for(const f of duzS){const s=oku(f),src=[...s.matchAll(/<script[^>]*src="[./]*([^"?]+)\?v=/g)].map(m=>m[1]);ok(src.join()==='kabuk.js',f+' betikleri: '+src);
 for(const m of s.matchAll(/href="(\.[^"]*)"/g)){const [u,k]=cik(m[1]).split('#'),y=path.join(path.dirname(f),u.split('?')[0]),g=/\.\w+$/.test(y)?y:path.join(y,'index.html');if(!(g in onb))onb[g]=fs.existsSync(path.join(S,g))?(/html$/.test(g)?oku(g):''):null;ok(onb[g]!==null,f+': bağlantı kırık '+m[1]);if(k&&onb[g])ok(onb[g].includes(`id="${k}"`),f+': hedef yok '+m[1])}}
/* 4) menü: her araç ve özet her sayfada, bulunulan sayfa işaretli */
for(const f of ['index.html','kiris-moment-sehim-hesabi/index.html','ornekler/index.html','404.html']){const s=oku(f),nav=s.slice(s.indexOf('<nav class="tabs"'),s.indexOf('</nav>'));for(const t of [...F.t,...F.s])ok(nav.includes(`/${t.slug}/"`),f+': menüde yok '+t.slug)}
{const nav=f=>{const s=oku(f);return s.slice(s.indexOf('<nav class="tabs"'),s.indexOf('</nav>'))};ok((nav('kiris-moment-sehim-hesabi/index.html').match(/aria-current/g)||[]).length===2,'araç sayfasında menü işareti');ok(/ornekler\/" aria-current="page">Örnek/.test(nav('ornekler/index.html')),'örnekler sayfasında menü işareti');ok(!/aria-current/.test(nav('index.html')),'ana sayfada menü işareti olmamalı')}
/* 5) boyut (sıkıştırılmış) */
const js=gz(oku('kabuk.js')),ana=gz(idx);ok(js<14,`kabuk.js ${js.toFixed(1)} KB, sınır 14 KB`);ok(ana<45,`ana sayfa ${ana.toFixed(1)} KB, sınır 45 KB`);
const sw=oku('sw.js');ok(!/tablo\.js|sogutkan\.js|buhar\.js|arama\.js/.test(sw.match(/ONCE=\[[^\]]*\]/)[0]),'servis çalışanı büyük paketleri önceden indirmemeli');
ok(!/light-dark\(|color-mix\(|space-grotesk|fonts\.googleapis/i.test(idx),'eski ya da desteklenmeyen stil kalmış');
console.log(`ANA SAYFA ${ana.toFixed(1)} KB + kabuk.js ${js.toFixed(1)} KB (sıkıştırılmış), ${n} kontrol, hata ${h}`);process.exit(h?1:0);
