/* Sayfa başına kod: her araç ve örnek sayfası yalnız kendi hesabını indirir.
   Girdi (STDIN, JSON): {lib,neden,araclar,tablolar,ornekler,veri:{STEAM,IF97,R134}} kaynak metinleri. Çıktı: {ortak,tablo,tabloVeri,arac:{id:{js,veri}},ornek:{id:{js,veri}}}.
   Yöntem: üst düzey bildirimler acorn ile ayrılır; bir parçanın içinde adı geçen her bildirim (kapsam ayrımı yapmadan, yani fazladan alarak)
   onunla birlikte alınır. Sayfadaki kod MHS() işlevinin içindedir; cekirdek (core.js) açılışta çağırır. */
const fs=require('fs'),acorn=require('acorn');
const G=JSON.parse(fs.readFileSync(0,'utf8'));
const coz=s=>acorn.parse(s,{ecmaVersion:'latest'}).body;
/* n düğümünde geçen adlar (özellik adları hariç) ve metin sabitleri */
function adlar(n,o=new Set(),m=new Set()){(function g(n){if(!n||typeof n.type!=='string')return;
  if(n.type==='Identifier'){o.add(n.name);return}
  if(n.type==='Literal'){if(typeof n.value==='string')m.add(n.value);return}
  if(n.type==='MemberExpression'){g(n.object);if(n.computed)g(n.property);return}
  if(n.type==='Property'){if(n.computed)g(n.key);g(n.value);return}
  for(const k in n){const v=n[k];if(Array.isArray(v))v.forEach(g);else if(v&&typeof v.type==='string')g(v)}})(n);return {o,m}}
const hedef=(p,o=[])=>{if(!p)return o;if(p.type==='Identifier')o.push(p.name);else if(p.type==='ObjectPattern')p.properties.forEach(q=>hedef(q.value||q.argument,o));else if(p.type==='ArrayPattern')p.elements.forEach(q=>hedef(q,o));else if(p.type==='AssignmentPattern')hedef(p.left,o);return o};
/* bir kaynak metnini bildirim birimlerine ayırır */
function birimler(s,govde){const B=[],D=[];for(const n of govde||coz(s)){
  if(n.type==='FunctionDeclaration')B.push({ad:[n.id.name],kod:s.slice(n.start,n.end),...adlar(n)});
  else if(n.type==='VariableDeclaration')for(const d of n.declarations)B.push({ad:hedef(d.id),kod:n.kind+' '+s.slice(d.start,d.end)+';',...adlar(d)});
  else D.push(n)}
  return {B,D}}
const kapanis=(kok,B)=>{const M=new Map();B.forEach((b,i)=>b.ad.forEach(a=>M.set(a,i)));const S=new Set(),Y=[...kok];while(Y.length){const a=Y.pop();if(!M.has(a))continue;const i=M.get(a);if(S.has(i))continue;S.add(i);B[i].o.forEach(z=>Y.push(z))}return [...S].sort((a,b)=>a-b).map(i=>B[i])};
const metin=s=>JSON.stringify(s);

/* 0) kaynaklar bir kez çalıştırılır: örnek sırası, tablo adları ve bağlantı bilgisi buradan okunur */
const R=JSON.parse(require('vm').runInNewContext(Object.keys(G.veri).map(a=>`const ${a}=${G.veri[a]};`).join('')+'\n'+[G.lib,G.neden,G.araclar,G.tablolar,G.ornekler].join('\n')+`
;JSON.stringify({liste:exAll().map(x=>({id:x.id,tid:x.t.id,hid:x.h,yer:x.e.yer,i:x.i,ytu:!!x.e.ytu,t:x.e.t,v:x.e.v,a:x.e.a})),hafif:Object.fromEntries(TOOLS.map(t=>[t.id,{id:t.id,slug:t.slug,name:t.name,course:t.course}])),exvb:EXVB,refs:REFS,
tablo:TABLES.map(t=>({id:t.id,k:t.k,no:t.no,t:t.t})),sozel:SOZEL.map(s=>({id:s.id,slug:s.slug,name:s.name,title:s.title,course:s.course}))})`,{console,document:{},localStorage:{getItem(){return null},setItem(){}},window:{}}));
Object.assign(G,R);

/* 1) araçlar */
const A=birimler(G.araclar),TB=birimler(G.tablolar),T=[],TD=[];
for(const [s,D] of [[G.araclar,A.D],[G.tablolar,TB.D]])for(const n of D){const c=n.expression;const kod=s.slice(n.start,n.end);
  if(c&&c.type==='CallExpression'&&/^TOOLS\.push\(/.test(kod)){for(const a of c.arguments){const id=a.properties.find(p=>p.key.name==='id').value.value;T.push({id,kod:s.slice(a.start,a.end),...adlar(a)})}}
  else if(/^TABLES\.(push|forEach)\(/.test(kod))TD.push({kod,...adlar(n)});
  else if(/^TOOLS\[TOOLS\.length-1\]\.theory=/.test(kod)||/^REFS\.\w+=/.test(kod))continue;else throw new Error('tanınmayan ifade: '+kod.slice(0,80))}
const TI=new Map(T.map((t,i)=>[t.id,i]));
const TBAD=new Set(['TABLES','REFS','tblName','tblHref','tblChips','tblSection','tablesHTML']);
/* veri dosyaları ayrı indirilir (yalnız gereken sayfada) */
const VB=Object.keys(G.veri).map(a=>({ad:[a],kod:`const ${a}=${G.veri[a]};`,o:new Set(),m:new Set(),veri:a}));

/* 2) neden satırları */
const NN=coz(G.neden)[0].declarations[0].init.properties,N={};NN.forEach(p=>N[p.key.name||p.key.value]=G.neden.slice(p.value.start,p.value.end));

/* 3) örnekler */
const O=birimler(G.ornekler);const EXd=O.B.find(b=>b.ad[0]==='EX');const SK=O.B.find(b=>b.ad[0]==='SEKIL2');
const SAD=new Set(['EX','EXVB','SEKIL2','SEKILA','SOZEL','EXDIG']);
const Y=[];/* sınav sorusu çağrıları, sırayla */
for(const n of O.D){const c=n.expression;if(!c||c.type!=='CallExpression')throw new Error('tanınmayan ifade: '+G.ornekler.slice(n.start,n.start+80));
  const f=c.callee.name;if(f==='ex2Add'||/^SOZEL\.push/.test(G.ornekler.slice(n.start,n.start+10)))continue;
  if(f==='szFormAd')continue;/* özet başlıklarını düzenler; araç ve örnek sayfalarında gerekmez */if(f!=='ytu'&&f!=='Q2')throw new Error('tanınmayan çağrı: '+f);Y.push({host:c.arguments[0].value,kod:G.ornekler.slice(n.start,n.end),...adlar(n)})}
const ortakOB=O.B.filter(b=>!SAD.has(b.ad[0]));
/* ortak dosyaya giren örnek işlevleri; exFig (şema çizimleri) statik sayfada hazır olduğu için boş bırakılır */
const kokO=['exAll','exSolve','exDetailHTML','exHref','exListHref','sinavHref','ytu','byIdT','tdef','svgAc','figT','szGeri','szHref','szBy'];
const OO=kapanis(kokO,ortakOB.filter(b=>b.ad[0]!=='exFig')),OOad=new Set(OO.flatMap(b=>b.ad));

/* SEKIL2 kendi kapsamında: gövdedeki yardımcılar + döndürülen nesnenin özellikleri */
const S2={};{const src=SK.kod,fn=coz(src)[0].declarations[0].init.callee,gv=fn.body.body,r=gv.find(n=>n.type==='ReturnStatement').argument;
  const {B}=birimler(src,gv.filter(n=>n.type!=='ReturnStatement'));
  for(const p of r.properties){const id=p.key.value||p.key.name,a=adlar(p.value);S2[id]={o:new Set([...a.o]),kod:(()=>{const K=kapanis(a.o,B);return `SEKIL2[${metin(id)}]=(()=>{${K.map(b=>b.kod).join('\n')}\nreturn ${src.slice(p.value.start,p.value.end)}})();`})(),ek:kapanis(a.o,B).flatMap(b=>[...b.o])}}}

/* sayfa kodu: verilen araçlar (tam) + verilen adlar için gerekli bildirimler */
const tumB=[...VB,...A.B.filter(b=>!['TOOLS','COURSES','YEARS','PYEAR'].includes(b.ad[0])),...TB.B.filter(b=>!TBAD.has(b.ad[0])),...O.B.filter(b=>!SAD.has(b.ad[0])&&!OOad.has(b.ad[0])&&b.ad[0]!=='exFig'&&b.ad[0]!=='ex2Add')];
function sayfa(ids,kokler,sonra){const I=[...new Set(ids)].sort((a,b)=>TI.get(a)-TI.get(b)).map(i=>T[TI.get(i)]);
  const K=kapanis([...I.flatMap(t=>[...t.o]),...kokler],tumB);
  return {js:[...K.filter(b=>!b.veri).map(b=>b.kod),...sonra(I)].join('\n'),veri:K.filter(b=>b.veri).map(b=>b.veri)}}
const nd=I=>I.filter(t=>N[t.id]).map(t=>`NEDEN.${t.id}=${N[t.id]};`);

const arac={},ornek={};
for(const t of T)arac[t.id]=sayfa([t.id],[],I=>[`TOOLS.push(${t.kod});`,...nd(I)]);
/* G.liste: çalışma anındaki örnek dizisi */
G.liste.forEach((x,k)=>{const kom=[G.liste[k-1],G.liste[k+1]].filter(Boolean);
  const hafif=I=>{const var_=new Set(I.map(t=>t.id));return [...new Set([...I.map(t=>t.id),...[x,...kom].flatMap(z=>[z.tid,z.hid])])].sort((a,b)=>TI.get(a)-TI.get(b)).map(id=>var_.has(id)?`TOOLS.push(${T[TI.get(id)].kod});`:`TOOLS.push(${JSON.stringify(Object.assign({groups:[]},G.hafif[id]))});`)};
  const dizi=()=>{const o={};for(const z of [...kom,x])(o[z.hid]=o[z.hid]||[]).push(z);return Object.keys(o).map(h=>`EX.${h}=[];`+o[h].filter(z=>z!==x).map(z=>`EX.${h}[${z.i}]={t:${metin(z.t)}${z.yer?`,yer:'${z.yer}'`:''}};`).join('')).join('\n')};
  if(!x.ytu){ornek[x.id]=sayfa([x.tid],[],I=>[...I.map(t=>`TOOLS.push(${t.kod});`),...nd(I),`EX.${x.hid}=[];EX.${x.hid}[${x.i}]=${JSON.stringify({t:x.t,v:x.v})};`]);return}
  /* aynı araca yazılmış sınav soruları içindeki sırası (liste gösterilen araca göre sıralıdır) */
  const kac=G.liste.filter(z=>z.ytu&&z.hid===x.hid&&z.i<=x.i).length,y=Y.filter(z=>z.host===x.hid)[kac-1];if(!y)throw new Error('kaynak bulunamadı: '+x.id);
  const s=S2[x.id];
  /* sorunun kullandığı araçlar: araç kimliğine eşit her metin sabiti; yardımcı işlevlerin içindekiler de taranır */
  const K0=kapanis([...y.o,...(s?s.ek:[])],tumB);const ids=new Set([x.tid]);for(const b of [y,...K0])b.m.forEach(z=>{if(TI.has(z))ids.add(z)});
  ornek[x.id]=sayfa([...ids],[...y.o,...(s?[...s.o,...s.ek]:[])],I=>[...hafif(I),...nd(I),dizi(),
    /* ytu() diziye ekler; doğru sıraya koymak için önce geçici diziye yazılır */
    `{const _d=EX.${x.hid};EX.${x.hid}=[];${y.kod};const _e=EX.${x.hid}[0];EX.${x.hid}=_d;_d[${x.i}]=_e}`,
    G.exvb[x.id]?`EXVB[${metin(x.id)}]=${metin(G.exvb[x.id])};`:'',s?s.kod:''])});

/* 4) tablolar: pencere açılınca indirilir */
const tbB=[...VB,...A.B.filter(b=>b.ad[0]!=='TOOLS'),...TB.B.filter(b=>b.ad[0]!=='REFS')];const tK=kapanis(['TABLES',...TD.flatMap(b=>[...b.o])],tbB);
const tablo=`/* Tablo pencereleri: yalnız bir tabloya tıklanınca indirilir */\nwindow.MH_TBL=(()=>{\n${tK.map(b=>b.kod).join('\n')}\n${TD.map(b=>b.kod).join('\n')}\nconst o={};TABLES.forEach(t=>{o[t.id]=t});return o})();\n`;

/* 5) ortak dosya: çekirdekten önce gelen, araç ve örnek sayfalarının paylaştığı bölüm */
const ders=A.B.filter(b=>['COURSES','YEARS','PYEAR'].includes(b.ad[0])).map(b=>b.kod).join('\n');
const ortak=`${G.lib}\n${ders}\nconst TOOLS=[],NEDEN={},EX={},EXVB={},SEKIL2={},EXDIG={};\nconst REFS=${JSON.stringify(G.refs)},TABLES=${JSON.stringify(G.tablo)},SOZEL=${JSON.stringify(G.sozel)};\n${TB.B.filter(b=>['tblName','tblHref','tblChips'].includes(b.ad[0])).map(b=>b.kod).join('\n')}\nconst exFig=()=>'';\n${OO.map(b=>b.kod).join('\n')}\n`;
process.stdout.write(JSON.stringify({ortak,tablo,arac,ornek}));
