// Sözel sayfaların yapı testi: şıklar, cevap indisleri, araç bağlantıları, dil kuralları.
const fs=require('fs');const D=__dirname+'/';const STEAM=JSON.parse(fs.readFileSync(D+'steam.json')),IF97=JSON.parse(fs.readFileSync(D+'if97.json')),R134=JSON.parse(fs.readFileSync(D+'r134a.json'));
const document={};const localStorage={getItem:()=>null,setItem(){}};
eval(['lib.js','tools.js','tools2.js','tools3.js','tools4.js','tools5.js','tools6.js','tools7.js','tools8.js','tools9.js','tools10.js','theory.js','sozel.js','szfig.js'].filter(f=>fs.existsSync(D+f)).map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+`
let n=0,hata=0;const H=m=>{hata++;console.log('HATA',m)};
const ids=new Set(),slugs=new Set();
for(const s of SOZEL){
 n++;if(ids.has(s.id))H('tekrar id '+s.id);ids.add(s.id);if(slugs.has(s.slug))H('tekrar slug');slugs.add(s.slug);
 if(!(s.course>=0&&s.course<COURSES.length))H(s.id+' ders yok');
 for(const k of ['title','desc','intro','name'])if(!s[k])H(s.id+' boş '+k);
 s.quiz.forEach((q,i)=>{n++;if(q[1].length!==4)H(s.id+' soru '+i+' şık sayısı');if(new Set(q[1]).size!==q[1].length)H(s.id+' soru '+i+' tekrar şık');if(!(q[2]>=0&&q[2]<q[1].length))H(s.id+' soru '+i+' cevap');if(!q[3]||q[3].length<20)H(s.id+' soru '+i+' açıklama yok ya da çok kısa');
  /* doğru şık uzunluğundan belli olmamalı: en uzun yanlıştan hem %25 hem 5 karakter uzun olamaz */
  const L=q[1].map(x=>x.length),dg=L[q[2]],yn=Math.max(...L.filter((_,k)=>k!==q[2]));if(dg>=1.25*yn&&dg-yn>=5)H(s.id+' soru '+i+' doğru şık belirgin uzun ('+dg+' / '+yn+')');
  if([q[0],...q[1],q[3]].some(x=>/[\\p{L}\\d]'[a-zçğıöşü]/u.test(x)))H(s.id+' soru '+i+' düz kesme işareti');
  if([q[0],...q[1],q[3]].some(x=>/\\d\\.\\d/.test(x.replace(/\\d{1,3}(\\.\\d{3})+(?!\\d)|(?<![\\d.])(4\\.6|5\\.6|8\\.8|10\\.9|12\\.9)(?![\\d.])/g,''))))H(s.id+' soru '+i+' ondalık nokta')});
 s.open.forEach((q,i)=>{n++;if(!q[0]||!q[1])H(s.id+' açık '+i)});
 for(const [site,base] of [[true,'../'],[false,'']]){const h=szHTML(s.id,site,base);n++;
  if(/\\{\\{arac:/.test(h))H(s.id+' çözülmemiş araç bağlantısı');
  if(/<(?![a-zA-Z\\/!])/.test(h))H(s.id+' kaçışsız <: '+h.match(/.{0,30}<(?![a-zA-Z\\/!]).{0,20}/)[0]);
  const txt=h.replace(/<[^>]+>/g,' ');
  if(/YTÜ|Yıldız Teknik/i.test(txt))H(s.id+' okul adı geçiyor');
  /* sayfa herkese hitap etmeli: tek bir dersin sunularına gönderme yapılmaz */
  if(/ders sunu|[Ss]unuda |[Ss]unudaki|[Ss]unularda|elindeki sunu|[Hh]ocanın/.test(txt))H(s.id+' ders sunusuna gönderme: '+txt.match(/.{0,40}(?:ders sunu|[Ss]unuda |[Ss]unudaki|[Ss]unularda|elindeki sunu|[Hh]ocanın).{0,30}/)[0]);
  const nd=txt.replace(/(^|[^\\d.])(8\\.8|10\\.9)(?![\\d.])/g,'$1sınıf').match(/[^\\w.]\\d+\\.\\d{1,2}(?![\\d.])/g);if(nd)H(s.id+' noktalı ondalık: '+nd.slice(0,3).join(' '));
  if(h.split('<li data-a').length-1!==s.quiz.length)H(s.id+' soru sayısı html');
 }
 // Araç bağlantıları gerçek araçlara gitmeli
 const all=s.sec.map(x=>x[1]).join('');for(const m of all.matchAll(/\\{\\{arac:([a-z0-9]+)\\|/g)){n++;if(!TOOLS.find(t=>t.id===m[1]))H(s.id+' araç yok: '+m[1])}
}
// Enerji sayfası mutlaka olmalı ve doğru derse bağlı olmalı
const en=szBy('enerji');n++;if(!en||COURSES[en.course]!=='Enerji Sistemlerinde Sürdürülebilirlik')H('enerji sayfası/ders');
if(en){n++;if(en.quiz.length<30)H('enerji test kısa');const h=szHTML('enerji',true,'../');for(const id of ['yakitemisyon','nukleer','biyogaz','ruzgar','pv','kolektor']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('bağlantı yok '+id)}}
// İmalat sayfası: doğru ders, yeterli soru, hesap araçlarına bağlantı
const im=szBy('imalat');n++;if(!im||COURSES[im.course]!=='İmalat Yöntemleri')H('imalat sayfası/ders');
if(im){n++;if(im.quiz.length<40)H('imalat test kısa');n++;if(im.open.length<10)H('imalat açık uçlu kısa');const h=szHTML('imalat',true,'../');for(const id of ['dokum','talasli','arkkaynak','yigma']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('imalat bağlantı yok '+id)}}
// Malzeme Bilimi sayfası
const mz=szBy('malzeme');n++;if(!mz||COURSES[mz.course]!=='Malzeme Bilimi')H('malzeme sayfası/ders');
if(mz){n++;if(mz.quiz.length<40)H('malzeme test kısa');const h=szHTML('malzeme',true,'../');for(const id of ['cekme','fec','kgecici']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('malzeme bağlantı yok '+id)}}
// Ölçme Tekniği sayfası
const ol=szBy('olcme');n++;if(!ol||COURSES[ol.course]!=='Ölçme Tekniği')H('ölçme sayfası/ders');
if(ol){n++;if(ol.quiz.length<40)H('ölçme test kısa');const h=szHTML('olcme',true,'../');for(const id of ['olcumseri','belirsizlik','normal','tolerans','puruz','manometre']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('ölçme bağlantı yok '+id)}}
// İSG sayfası
const ig=szBy('isg');n++;if(!ig||COURSES[ig.course]!=='İş Sağlığı ve Güvenliği')H('isg sayfası/ders');
if(ig){n++;if(ig.quiz.length<40)H('isg test kısa');const h=szHTML('isg',true,'../');for(const id of ['finekinney','gurultu']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('isg bağlantı yok '+id)}}
// Endüstriyel Malzemeler sayfası
const em=szBy('endmal');n++;if(!em||COURSES[em.course]!=='Endüstriyel Malzemeler'||PYEAR(em.course)!==1)H('endmal sayfası/ders');
if(em){n++;if(em.quiz.length<40)H('endmal test kısa')}
// Soğutma Tekniği sayfası
const sg=szBy('sogutma');n++;if(!sg||COURSES[sg.course]!=='Soğutma Tekniği')H('soğutma sayfası/ders');
if(sg){n++;if(sg.quiz.length<40)H('soğutma test kısa');const h=szHTML('sogutma',true,'../');for(const id of ['ikikademe','sogukoda','gazsogutma']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('soğutma bağlantı yok '+id)}}
// İçten Yanmalı Motorlar sayfası
const iy=szBy('iym');n++;if(!iy||COURSES[iy.course]!=='İçten Yanmalı Motorlar')H('iym sayfası/ders');
if(iy){n++;if(iy.quiz.length<40)H('iym test kısa');const h=szHTML('iym',true,'../');for(const id of ['cevrim','motorperf']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('iym bağlantı yok '+id)}}
// Yenilenebilir Enerji sayfası
const ye=szBy('yenile');n++;if(!ye||COURSES[ye.course]!=='Yenilenebilir Enerji')H('yenile sayfası/ders');
if(ye){n++;if(ye.quiz.length<40)H('yenile test kısa');const h=szHTML('yenile',true,'../');for(const id of ['pv','ruzgar','kolektor','pelton']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('yenile bağlantı yok '+id)}}
// Turbo Makineler sayfası
const tb=szBy('turbo');n++;if(!tb||COURSES[tb.course]!=='Turbo Makineler')H('turbo sayfası/ders');
if(tb){n++;if(tb.quiz.length<40)H('turbo test kısa');const h=szHTML('turbo',true,'../');for(const id of ['pompaeuler','pompayasa','ozgulhiz','calisma','pelton','akisli']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('turbo bağlantı yok '+id)}}
// Otomatik Kontrol sayfası
const ok_=szBy('kontrol');n++;if(!ok_||COURSES[ok_.course]!=='Otomatik Kontrol')H('kontrol sayfası/ders');
if(ok_){n++;if(ok_.quiz.length<40)H('kontrol test kısa');const h=szHTML('kontrol',true,'../');for(const id of ['ikinciderece','routh','kalicihata','pid']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('kontrol bağlantı yok '+id)}}
// Termodinamik sayfası
const tm=szBy('termo');n++;if(!tm||COURSES[tm.course]!=='Termodinamik')H('termo sayfası/ders');
if(tm){n++;if(tm.quiz.length<40)H('termo test kısa');const h=szHTML('termo',true,'../');for(const id of ['buhar','kapalisis','politropik','akisli','cevrim','rankine','rejen','sogutma','psiko']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('termo bağlantı yok '+id)}}
// Isı Transferi sayfası
const it=szBy('isitr');n++;if(!it||COURSES[it.course]!=='Isı Transferi')H('isitr sayfası/ders');
if(it){n++;if(it.quiz.length<40)H('isitr test kısa');const h=szHTML('isitr',true,'../');for(const id of ['duvar','isiuretim','kanatcik','toplu','tekterim','sinirtabaka','tasinim','borudemeti','borutasinim','kanaltasinim','dogaltasinim','isinim','isi']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('isitr bağlantı yok '+id)}}
// Akışkanlar Mekaniği sayfası
const ak=szBy('akiskan');n++;if(!ak||COURSES[ak.course]!=='Akışkanlar Mekaniği')H('akiskan sayfası/ders');
if(ak){n++;if(ak.quiz.length<40)H('akiskan test kısa');const h=szHTML('akiskan',true,'../');for(const id of ['manometre','kapak','akim','venturi','boru','dirsek','sinirtabaka','surukleme','sikistirilabilir','acikkanal']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('akiskan bağlantı yok '+id)}}
// Mekanik Titreşimler sayfası
const tt=szBy('titresim');n++;if(!tt||COURSES[tt.course]!=='Mekanik Titreşimler')H('titresim sayfası/ders');
if(tt){n++;if(tt.quiz.length<40)H('titresim test kısa');const h=szHTML('titresim',true,'../');for(const id of ['serbest','zorlanmis','ikisd','burultit']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('titresim bağlantı yok '+id)}}
// Makine Dinamiği sayfası
const md=szBy('mdinamik');n++;if(!md||COURSES[md.course]!=='Makine Dinamiği')H('mdinamik sayfası/ders');
if(md){n++;if(md.quiz.length<40)H('mdinamik test kısa');const h=szHTML('mdinamik',true,'../');for(const id of ['krankbiyel','volan','balans']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('mdinamik bağlantı yok '+id)}}
// Mukavemet sayfası
const mk=szBy('mukavemet');n++;if(!mk||COURSES[mk.course]!=='Mukavemet')H('mukavemet sayfası/ders');
if(mk){n++;if(mk.quiz.length<40)H('mukavemet test kısa');const h=szHTML('mukavemet',true,'../');for(const id of ['eksenel','isilgerilme','pimbag','burulma','kesit','kiris','mohr','bilesik','kap','burkulma']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('mukavemet bağlantı yok '+id)}}
// Makine Elemanları sayfası
const me=szBy('makel');n++;if(!me||COURSES[me.course]!=='Makine Elemanları')H('makel sayfası/ders');
if(me){n++;if(me.quiz.length<40)H('makel test kısa');const h=szHTML('makel',true,'../');for(const id of ['mil','milyor','kama','civata','kaynak','kaynakek','yay','rulman','kaymali','disli','helisel','kayis','zincir','kavrama']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('makel bağlantı yok '+id)}}
// Kütle Transferi sayfası
const kt=szBy('kutle');n++;if(!kt||COURSES[kt.course]!=='Kütle Transferi')H('kutle sayfası/ders');
if(kt){n++;if(kt.quiz.length<40)H('kutle test kısa');const h=szHTML('kutle',true,'../');for(const id of ['kfick','kbuhar','kgecici','kbuharlasma']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('kutle bağlantı yok '+id)}}
// Statik sayfası
const st=szBy('statik');n++;if(!st||COURSES[st.course]!=='Statik')H('statik sayfası/ders');
if(st){n++;if(st.quiz.length<40)H('statik test kısa');const h=szHTML('statik',true,'../');for(const id of ['bileske','kuvvet3b','kablo3b','kafes','surtunme','halat']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('statik bağlantı yok '+id)}}
// Dinamik sayfası
const dn=szBy('dinamik');n++;if(!dn||COURSES[dn.course]!=='Dinamik')H('dinamik sayfası/ders');
if(dn){n++;if(dn.quiz.length<40)H('dinamik test kısa');const h=szHTML('dinamik',true,'../');for(const id of ['isenerji','darbe2d','yuvarlanma']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('dinamik bağlantı yok '+id)}}
// Elektrik-Elektronik sayfası
const el=szBy('elektrik');n++;if(!el||COURSES[el.course]!=='Elektrik-Elektronik')H('elektrik sayfası/ders');
if(el){n++;if(el.quiz.length<40)H('elektrik test kısa');const h=szHTML('elektrik',true,'../');for(const id of ['rlc','ucfaz','asenkron']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('elektrik bağlantı yok '+id)}}
// Sonlu Elemanlar sayfası
const se=szBy('sonluelem');n++;if(!se||COURSES[se.course]!=='Sonlu Elemanlar')H('sonluelem sayfası/ders');
if(se){n++;if(se.quiz.length<40)H('sonluelem test kısa');const h=szHTML('sonluelem',true,'../');for(const id of ['fem1d','fem2d']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('sonluelem bağlantı yok '+id)}}
// Mühendislik Ekonomisi sayfası
const ek=szBy('muhekonomi');n++;if(!ek||COURSES[ek.course]!=='Mühendislik Ekonomisi')H('muhekonomi sayfası/ders');
if(ek){n++;if(ek.quiz.length<40)H('muhekonomi test kısa');const h=szHTML('muhekonomi',true,'../');for(const id of ['ekoran','ekfaktor','ekkredi','eknakit']){n++;const t=TOOLS.find(x=>x.id===id);if(!h.includes('href="../'+t.slug+'/"'))H('muhekonomi bağlantı yok '+id)}}
// Şekiller: her sayfada en az 4 şekil var, yerleri bulunuyor, bozuk koordinat ve çözülmemiş alt indis yok
n++;if(szHTML('akiskan',true,'../').includes('szornek'))H('örnekler yüklü değilken bölüm var');
for(const s of SOZEL){n++;const h=szHTML(s.id,true,'../'),f=h.match(/<figure class="thfig">[^]*?<.figure>/g)||[];if(f.length<4)H(s.id+' şekil az: '+f.length);for(const x of f){n++;if(/NaN|undefined|Infinity/.test(x))H(s.id+' bozuk şekil '+x.slice(0,120));if(!/aria-label="[^"]+"/.test(x))H(s.id+' şekil açıklaması yok')}if(new Set(f).size!==f.length)H(s.id+' aynı şekil iki kez')}
console.log('sozel: '+n+' kontrol, hata '+hata);if(hata)process.exitCode=1;
`);
