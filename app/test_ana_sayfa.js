// Ana sayfanın hafif paketini denetler: yalnızca ana.js + cekirdek.js yüklenmeli, toplam boyut sınırın altında kalmalı,
// ana.js'deki araç kartı verisi ve sayılar tam paketle birebir aynı olmalı.
// Önce: python3 build_site.py   Çalıştır: node test_ana_sayfa.js
const fs=require('fs'),path=require('path'),vm=require('vm');const S=path.join(__dirname,'dist','site');let n=0,h=0;
const ok=(c,m)=>{n++;if(!c){h++;console.log('HATA:',m)}};
if(!fs.existsSync(path.join(S,'index.html'))){console.log('HATA: dist/site yok, önce build_site.py çalıştır');process.exit(1)}
const idx=fs.readFileSync(path.join(S,'index.html'),'utf8');const src=[...idx.matchAll(/<script[^>]*src="\.\/([^"?]+)/g)].map(m=>m[1]);
ok(JSON.stringify(src)==='["ana.js","cekirdek.js"]','ana sayfa yalnızca ana.js ve cekirdek.js yüklemeli: '+src);
const kb=src.reduce((s,f)=>s+fs.statSync(path.join(S,f)).size,0)/1024;ok(kb<200,`ana sayfa JS toplamı ${kb.toFixed(0)} KB, sınır 200 KB`);
const sw=fs.readFileSync(path.join(S,'sw.js'),'utf8');ok(!/tablo\.js|sogutkan\.js|buhar\.js/.test(sw.match(/ONCE=\[[^\]]*\]/)[0]),'servis çalışanı büyük paketleri önceden indirmemeli');
const run=files=>{const c={console,window:{},document:{querySelectorAll:()=>[]},localStorage:{getItem:()=>null,setItem(){}},navigator:{}};vm.createContext(c);
 vm.runInContext(files.map(f=>fs.readFileSync(path.resolve(S,f),'utf8')).join('\n')+'\n;globalThis.R={t:TOOLS.map(t=>({id:t.id,slug:t.slug,name:t.name,title:t.title,desc:t.desc,course:t.course,icon:t.icon})),s:SOZEL.map(s=>[s.id,s.slug,s.name,s.course,s.quiz.length]),e:exAll().length,v:exAll().filter(x=>x.e.lv).length,c:COURSES,y:YEARS,hz:typeof szHref,hl:exListHref(true,"./"),hs:sinavHref(true,"./")}',c);return c.R};
const A=run(['ana.js']),F=run(['../tam.js']);
ok(A.t.length===F.t.length,`araç sayısı ${A.t.length} ≠ ${F.t.length}`);
F.t.forEach((t,i)=>ok(JSON.stringify(A.t[i])===JSON.stringify(t),'araç kartı farklı: '+t.id));
ok(JSON.stringify(A.s)===JSON.stringify(F.s),'sözel ders listesi farklı');
ok(A.e===F.e&&A.v===F.v,`örnek/sınav sayısı farklı: ${A.e}/${A.v} ≠ ${F.e}/${F.v}`);
ok(JSON.stringify([A.c,A.y,A.hz,A.hl,A.hs])===JSON.stringify([F.c,F.y,F.hz,F.hl,F.hs]),'ders/sınıf listesi ya da bağlantılar farklı');
console.log(`ANA SAYFA ${kb.toFixed(0)} KB JS, ${n} kontrol, hata ${h}`);process.exit(h?1:0);
