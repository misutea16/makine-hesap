// Konu özetlerindeki "Formüller" bölümü: bağlantılar, yazım ve formüllerin araçların sonucuyla tutması.
// Sayfada görünen formül metni burada okunup hesaplanır; aracın varsayılan girdileriyle eşitliğin iki yanı aynı çıkmalı.
const fs=require('fs');const D=__dirname+'/';const STEAM=JSON.parse(fs.readFileSync(D+'steam.json')),IF97=JSON.parse(fs.readFileSync(D+'if97.json')),R134=JSON.parse(fs.readFileSync(D+'r134a.json'));
const document={};const localStorage={getItem:()=>null,setItem(){}};
const L=['lib.js','neden.js','tools.js','tools2.js','tools3.js','tools4.js','tools5.js','tools6.js','tools7.js','tools8.js','tools9.js','tools10.js','tables.js','theory.js','examples.js','sozel.js','formul.js','szfig.js'];
const G=(()=>eval(L.map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+'\n;({TOOLS,SOZEL,SZFORM,szFormHTML,bicim})'))();
const {TOOLS,SOZEL,SZFORM,szFormHTML,bicim}=G;
let n=0,h=0;const chk=(c,...m)=>{n++;if(!c){h++;console.log('HATA',...m)}};

/* 1) yazım ve bağlantılar */
let say=0;
for(const d in SZFORM){
 const s=SOZEL.find(x=>x.id===d);chk(s,'olmayan ders: '+d);if(!s)continue;
 chk(s.nf===SZFORM[d].reduce((a,g)=>a+g[1].length,0),'formül sayısı tutmuyor: '+d);chk(/Formüller/.test(s.title)&&/formüller/.test(s.desc),'başlık ya da tanımda formül geçmiyor: '+d);
 const ad=new Set();
 for(const [b,R] of SZFORM[d]){chk(b&&R.length>1,'boş ya da tek satırlı bölüm: '+d+'/'+b);
  for(const r of R){say++;const y=d+'/'+r[0],[ne,f,a='',k]=r;
   chk(r.length<=4&&ne&&f,'eksik satır: '+y);chk(!ad.has(ne),'aynı ad iki kez: '+y);ad.add(ne);
   if(k)chk(TOOLS.some(t=>t.id===k),'olmayan araç: '+y+' → '+k);
   for(const x of [ne,f,a]){chk(!/\d\.\d(?!\d\d\b)/.test(x),'ondalık nokta: '+y+' '+x);chk(!/['"]/.test(x),'düz tırnak: '+y);chk(!/YTÜ|Yıldız Tek|hoca|sunu/i.test(x),'kişiye özel söz: '+y);chk(!/ - |\*|\^/.test(x),'klavye işareti: '+y+' '+x)}
   for(const [p,q] of ['()','[]','{}'])chk(f.split(p).length===f.split(q).length,'parantez açık kalmış: '+y);
   chk((f.match(/<sup>/g)||[]).length===(f.match(/<\/sup>/g)||[]).length,'sup kapanmamış: '+y);
   chk(!a||/[.%]$/.test(a.replace(/<\/?su[bp]>/g,'')),'açıklama noktayla bitmiyor: '+y+' '+a)}}
 const H=bicim(szFormHTML(d,true,'../'));chk(H.includes('id="szformul"'),'bölüm yok: '+d);
 const T=H.replace(/<[^>]*>/g,'');chk(!/_|undefined|\[object/.test(T),'çevrilmemiş alt indis: '+d+' '+(T.match(/.{0,20}_.{0,20}/)||[''])[0]);
 chk((H.match(/<sub>/g)||[]).length===(H.match(/<\/sub>/g)||[]).length,'sub kapanmamış: '+d)}
for(const s of SOZEL)if(!SZFORM[s.id])chk(szFormHTML(s.id,true,'../')===''&&!/Formüller/.test(s.title),'formülü olmayan derste bölüm var: '+s.id);

/* 2) formül metnini hesaplayan küçük okuyucu */
const UST='⁰¹²³⁴⁵⁶⁷⁸⁹',FN={tanh:Math.tanh,tan:Math.tan,sin:Math.sin,cos:Math.cos,ln:Math.log,log:Math.log10,erfc:x=>{const t=1/(1+.3275911*x);return t*Math.exp(-x*x)*(.254829592+t*(-.284496736+t*(1.421413741+t*(-1.453152027+t*1.061405429))))}};
function oku(f,V){let j=0;const bos=()=>{while(f[j]===' ')j++};
 const ifade=()=>{let a=terim();for(;;){bos();if(f[j]==='+'){j++;a+=terim()}else if(f[j]==='−'){j++;a-=terim()}else if(f[j]==='±'){j++;a+=terim()}else return a}};
 const terim=()=>{bos();let i=1;if(f[j]==='−'){j++;i=-1}let a=us();for(;;){bos();if(f[j]==='·'){j++;a*=us()}else if(f[j]==='/'){j++;a/=us()}else if(j<f.length&&/[\p{L}([√]/u.test(f[j]))a*=us();else return i*a}};
 const kuvvet=a=>{for(;;){if(j<f.length&&UST.includes(f[j])){let u='';while(j<f.length&&UST.includes(f[j]))u+=UST.indexOf(f[j++]);a=Math.pow(a,+u)}else if(f.startsWith('<sup>',j)){j+=5;const b=ifade();if(!f.startsWith('</sup>',j))throw Error('sup '+f.slice(j));j+=6;a=Math.pow(a,b)}else return a}};
 const us=()=>kuvvet(taban());
 const taban=()=>{bos();const c=f[j];
  if(c==='('||c==='['){j++;const a=ifade();bos();if(f[j]!==(c==='('?')':']'))throw Error('parantez '+f.slice(j));j++;return a}
  if(c==='√'){j++;return Math.sqrt(taban())} if(c==='½'){j++;return .5}
  const s=/^\d+(?:,\d+)?/.exec(f.slice(j));if(s){j+=s[0].length;return +s[0].replace(',','.')}
  const fn=/^(tanh|tan|sin|cos|ln|log|erfc)(?=[(\[²\dα-ω√])/.exec(f.slice(j));
  if(fn){j+=fn[0].length;let u=1;if(j<f.length&&UST.includes(f[j]))u=UST.indexOf(f[j++]);let a=1;const k=/^\d+(?=\p{L})/u.exec(f.slice(j));if(k){a=+k[0];j+=k[0].length}a*=taban();return Math.pow(FN[fn[1]](a),u)}
  if(f.startsWith('e<sup>',j)){j++;return Math.E}
  const ad=/^[\p{L}\p{M}]+(?:_(?:\{[^}]*\}|[\p{L}\p{M}\d∞]+))?[′∞]?/u.exec(f.slice(j));if(!ad)throw Error('okunamadı: '+f.slice(j));j+=ad[0].length;
  if(ad[0]==='π')return Math.PI;const k=ad[0].replace(/[{}]/g,'');if(!(k in V))throw Error('değer yok: '+k);return V[k]};
 const r=ifade();bos();if(j<f.length)throw Error('artan: '+f.slice(j));return r}
const bol=f=>{const P=[];let k=0,t='';for(let j=0;j<f.length;j++){const c=f[j];if('([{'.includes(c))k++;if(')]}'.includes(c))k--;if(k===0&&(c===','||c===';')&&f[j+1]===' '){P.push(t);t='';j++}else t+=c}P.push(t);return P};
const AR={};function R(id,o={}){const t=TOOLS.find(x=>x.id===id),v={};for(const [,fs] of t.groups)for(const f of fs)v[f.k]=f.d;Object.assign(v,o);const r=t.calc(v);if(r.err)throw Error(id+': '+r.err);const S=[r.main,...(r.kpis||[])];
 return re=>{const x=S.find(q=>re.test(String(q[0]).replace(/<[^>]*>/g,'')));if(!x){chk(false,id+': sonuç yok '+re+' | '+S.map(q=>q[0]).join(' ; ').slice(0,300));return NaN}return typeof x[1]==='number'?x[1]:+String(x[1]).replace(/\./g,'').replace(',','.')}}
let es=0;
/* ders/satır, parça no, değerler, bağıl tolerans; vermediğimiz yazılı ek (laminer, duvar…) atılır */
function E(yol,p,V,tol=2e-3,at){es++;try{const [d,...q]=yol.split('/'),ad=q.join('/');let r;for(const [,Rs] of SZFORM[d])for(const x of Rs)if(x[0]===ad)r=x;if(!r)throw Error('satır yok');
  let f=bol(r[1])[p];if(at)f=f.replace(...(Array.isArray(at)?at:[at,'']));const Y=f.split(/ [=≈] /);if(Y.length<2)throw Error('eşitlik yok: '+f);const D=Y.map(x=>oku(x.trim(),V));
  for(const x of D)chk(isFinite(x)&&Math.abs(x-D[0])<=tol*Math.max(Math.abs(x),Math.abs(D[0]),1e-12),'eşitlik tutmuyor: '+yol+' | '+f+' | '+D.map(x=>+x.toPrecision(6)).join(' ≠ '))}catch(e){chk(false,yol+' ['+p+']: '+e.message)}}
/* eşitliği olmayan satır: formülün değeri beklenene eşit mi */
function X(yol,p,V,b,tol=2e-3){es++;try{const [d,...q]=yol.split('/'),ad=q.join('/');let r;for(const [,Rs] of SZFORM[d])for(const x of Rs)if(x[0]===ad)r=x;if(!r)throw Error('satır yok');const a=oku(bol(r[1])[p].trim(),V);chk(Math.abs(a-b)<=tol*Math.abs(b),'değer tutmuyor: '+yol+' '+a+' ≠ '+b)}catch(e){chk(false,yol+' ['+p+']: '+e.message)}}
const rad=x=>x*Math.PI/180,g=9.81;
module.exports={oku};

/* 3) araçlarla karşılaştırma */
{const r=R('halat');E('statik/Halat ve kayış',0,{T_2:800,T_1:r(/^Küçük taraf/),μ:.3,β:Math.PI})}
{const r=R('egikatis',{h0:0});E('dinamik/Eğik atış menzili',0,{R:r(/Menzil/),v_0:25,θ:rad(40),g})}
{const r=R('carpisma');E('dinamik/Sekme katsayısı',0,{e:.6,v_B2:r(/^v₂′/),v_A2:r(/^v₁′/),v_A1:6,v_B1:-2})}
{const r=R('eksenel',{seg:'400 120 200',P:'12'});E('mukavemet/Eksenel uzama',0,{δ:r(/uzama/),F:12e3,L:400,E:200e3,A:120})}
{const r=R('isilgerilme',{gap:0});E('mukavemet/Isıl uzama ve gerilme',1,{σ:r(/^Isıl gerilme/),E:200e3,α:12e-6,ΔT:60});E('mukavemet/Isıl uzama ve gerilme',0,{δ_T:r(/^Serbest/),α:12e-6,ΔT:60,L:2000})}
{const r=R('pimbag'),d=r(/pim çapı/i);E('mukavemet/Pim ve levha',0,{τ:r(/^Pim kayma/),F:36e3,n:2,A_pim:Math.PI*d*d/4});E('mukavemet/Pim ve levha',1,{σ_b:r(/^Yatak/),F:36e3,d,t:8})}
{const r=R('burulma'),J=r(/^Polar/),T=r(/^Burulma momenti/)*1e3,V={τ:r(/^En büyük kayma/),τ_maks:r(/^En büyük kayma/),T,r:25,J,φ:rad(r(/^Toplam/)),L:1200,G:80e3,d:50};E('mukavemet/Kayma gerilmesi ve dönme açısı',0,V);E('mukavemet/Kayma gerilmesi ve dönme açısı',1,V);E('mukavemet/Kutupsal atalet momenti',0,V);E('mukavemet/Dolu milde en büyük gerilme',0,V);E('mukavemet/Güçten tork',0,{T:T/1e3,P:40e3,ω:300*Math.PI/30,n:300})}
{const r=R('burulma',{d:30});E('mukavemet/Kutupsal atalet momenti',1,{J:r(/^Polar/),D:50,d:30})}
{const r=R('mohr');E('mukavemet/Asal gerilmeler',0,{σ_12:0,σ_x:80,σ_y:-20,τ_xy:40,...{['σ_1,2']:r(/σ₁/)}});E('mukavemet/von Mises',0,{σ_eş:r(/von Mises eş/),σ_1:r(/σ₁/),σ_2:r(/σ₂/),σ:0,τ:r(/von Mises eş/)/Math.sqrt(3)})}
{const r=R('bilesik');E('mukavemet/Tresca',0,{σ_eş:r(/^Tresca eş/),σ:r(/^Normal gerilme/),τ:r(/^Kayma gerilmesi/)})}
{const EI=210e6*1943e-8,k=o=>R('kiris',{P:0,w:0,...o}),v=(r,x)=>({M_maks:r(/^En büyük moment/),δ:r(/^En büyük sehim/)/1e3,L:4,'E':1,I:EI,...x});
 let r=k({P:10,a:2}),V=v(r,{F:10});for(const p of [0,1])E('mukavemet/Basit kiriş, ortada tekil yük',p,V);
 r=k({w:5});V=v(r,{q:5});for(const p of [0,1])E('mukavemet/Basit kiriş, düzgün yayılı yük',p,V);
 r=k({sup:'Konsol (ankastre)',P:10,a:4});V=v(r,{F:10});V.M_maks=Math.abs(V.M_maks);for(const p of [0,1])E('mukavemet/Ankastre, uçta tekil yük',p,V);
 r=k({sup:'Konsol (ankastre)',w:5});V=v(r,{q:5});V.M_maks=Math.abs(V.M_maks);for(const p of [0,1])E('mukavemet/Ankastre, düzgün yayılı yük',p,V);
 r=R('kiris');E('mukavemet/Eğilme gerilmesi',1,{σ_maks:r(/gerilmesi$/),M:20e6,W:194.3e3})}
{const r=R('kap');E('mukavemet/İnce cidarlı silindir',0,{σ_θ:r(/^Çevresel/),p:2.5,r:400,t:10});E('mukavemet/İnce cidarlı silindir',1,{σ_x:r(/^Eksenel/),p:2.5,r:400,t:10})}
{const r=R('burkulma',{L:3});E('mukavemet/Euler burkulma yükü',0,{P_kr:r(/^Kritik burkulma/)*1e3,E:210e3,I:r(/^Atalet momenti/)*1e4,K:1,L:3000});E('mukavemet/Narinlik',0,{λ:r(/^Narinlik/),K:1,L:3000,r:r(/^Atalet yarıçapı/)});E('mukavemet/Narinlik',1,{r:r(/^Atalet yarıçapı/),I:r(/^Atalet momenti/)*1e4,A:r(/^Kesit alanı/)})}
{const r=R('politropik'),k=r(/k = c/),V1=.287*300.15/100,V2=V1*r(/^Hacim/);E('termo/Politropik iş (P·Vⁿ sabit)',0,{W_b:r(/^Sınır/),P_2:800,V_2:V2,P_1:100,V_1:V1,n:1.3},4e-3);const cp=r(/^Entalpi d/)/(r(/^Son sıcaklık/)-27);E('termo/Entropi değişimi (ideal gaz)',0,{Δs:r(/^Entropi/),c_p:cp,T_2:r(/^Son sıcaklık/)+273.15,T_1:300.15,R:.287,P_2:800,P_1:100},5e-3)}
{const r=R('akisli');E('termo/İzentropik verim',1,{η_K:.85,h_2s:r(/^İzentropik iş/),h_1:0,h_2:r(/^Kompresör işi/)})}
{const r=R('cevrim');E('termo/Otto',0,{η:r(/^Isıl/)/100,r:8,k:1.4});E('iym/Otto',0,{η:r(/^Isıl/)/100,ε:8,k:1.4})}
{const r=R('cevrim',{cyc:'Diesel',r:18});const V={η:r(/^Isıl/)/100,r:18,ε:18,k:1.4,r_c:2};E('termo/Diesel',0,V);E('iym/Diesel',0,V)}
{const r=R('cevrim',{cyc:'Brayton'});E('termo/Brayton (ideal)',0,{η:r(/^Isıl/)/100,r_p:10,k:1.4})}
{const r=R('rankine');E('termo/Rankine',0,{η:r(/^Isıl/)/100,w_T:r(/^Türbin işi/),w_P:r(/^Pompa işi/),q_g:r(/^Verilen/)});E('termo/Rankine',1,{w_P:r(/^Pompa işi/),v:.00101,P_2:3000,P_1:10},1e-2)}
{const r=R('psiko');E('termo/Nemli hava',0,{ω:r(/ω/)/1e3,P_v:r(/^Buhar/),P:101.325});E('termo/Nemli hava',1,{φ:.6,P_v:r(/^Buhar/),P_g:r(/^Doyma/)})}
{const r=R('isiuretim');E('isitr/Isı üretimli cisim',0,{ΔT_maks:r(/farkı/),ė:3e5,L:.1,k:25},2e-3,/ duvar$/)}
{const r=R('kanatcik'),Lc=.04+1e-4/.104,m=r(/^m parametresi/);E('isitr/Kanatçık verimi',0,{η_f:r(/verimi/),m,L_c:Lc});E('isitr/Kanatçık (ucu yalıtılmış)',1,{m,h:25,p:.104,k:200,A_c:1e-4});E('isitr/Kanatçık (ucu yalıtılmış)',0,{Q̇:r(/ısı transferi/),h:25,p:.104,k:200,A_c:1e-4,T_b:100,'T∞':25,m,L:Lc},4e-3)}
{const r=R('tasinim',{g:'Düz levha (paralel akış)',L:.5,W:1});E('isitr/Düz levha, ortalama',0,{Nu:r(/^Nusselt/),Re:r(/^Reynolds/),Pr:r(/^Prandtl/)},2e-3,/ laminer$/)}
{const r=R('toplu');E('isitr/Toplu kapasite',0,{T:r(/sonra/),'T∞':25,T_i:300,b:1/r(/^Zaman/),t:300});E('isitr/Toplu kapasite',1,{b:1/r(/^Zaman/),h:60,A_s:1,ρ:7850,V:.01/3,c_p:460})}
{const r=R('tekterim');E('isitr/Tek terim yaklaşımı',0,{θ_0:r(/θ₀/),A_1:r(/^A₁/),λ_1:r(/^λ₁/),Fo:r(/Fourier/)})}
{const r=R('borutasinim');E('isitr/Sabit yüzey sıcaklığında çıkış',0,{T_ç:r(/^Çıkış/),T_s:80,T_g:15,h:r(/^Isı taşınım/),A_s:Math.PI*.025*6,ṁ:.1,c_p:4180})}
{const r=R('isinim');E('isitr/Paralel levhalar',0,{Q̇:r(/^Net/),σ:5.67e-8,A:1,T_1:773.15,T_2:323.15,ε_1:.8,ε_2:.6})}
{const r=R('isi'),q=r(/^Isı transferi/)*1e3,a=90-r(/^Soğuk çıkış/),b=r(/^Sıcak çıkış/)-20,lm=(a-b)/Math.log(a/b);E('isitr/LMTD',0,{Q̇:q,U:1200,A:10,F:1,ΔT_lm:lm});E('isitr/LMTD',1,{ΔT_lm:lm,ΔT_1:a,ΔT_2:b});E('isitr/ε–NTU',0,{Q̇:q,ε:r(/^Etkinlik/),C_min:6270,'T_sıcak,g':90,'T_soğuk,g':20});E('isitr/ε–NTU',1,{NTU:r(/^NTU/),U:1200,A:10,C_min:6270})}
{const r=R('kapak');E('akiskan/Düz yüzeye gelen kuvvet',0,{F_R:r(/^Sol kuvvet/)*1e3,ρ:1000,g,h_C:1.75,A:7});E('akiskan/Basınç merkezi',0,{y_P:3.5-r(/^F₁ etki/),y_C:1.75,I_xx:2*3.5**3/12,A:7})}
{const r=R('venturi');E('akiskan/Venturi ve orifis',0,{Q:r(/^Debi, Q/)/3600,C_d:.98,A_2:Math.PI*.05**2/4,ΔP:r(/^Basınç farkı/)*1e3,ρ:998,β:.5})}
{const r=R('boru'),V=r(/^Ortalama hız/),f=r(/^Sürtünme/);E('akiskan/Reynolds sayısı',0,{Re:r(/^Reynolds/),ρ:998.21,V,D:.05,μ:.0010016,ν:.0010016/998.21});E('akiskan/Sürtünme katsayısı',1,{f,ε:.0009*.05,D:.05,Re:r(/^Reynolds/)},1.5e-2);E('akiskan/Pompa gücü',0,{Ẇ:r(/^Pompa/)*1e3,ρ:998.21,g,Q:.01,h_pompa:r(/^Kayıp/),η:.75})}
{const r=R('sinirtabaka');E('akiskan/Laminer sınır tabaka',0,{δ:r(/δ/)/1e3,x:.5,Re_x:r(/^Re_x/)});const q=R('sinirtabaka',{L:.5,x:.2});E('akiskan/Laminer sınır tabaka',1,{C_f:q(/^Ortalama sürtünme/),Re_L:q(/^Re_L/)},3e-3)}
{const r=R('surukleme');E('akiskan/Sürüklenme ve kaldırma',0,{F_D:r(/^Sürüklenme kuvveti/),C_D:r(/^Sürüklenme kat/),ρ:1.204,V:15,A:Math.PI*.025**2},5e-3)}
{const r=R('sikistirilabilir');E('akiskan/Ses hızı ve durma büyüklükleri',0,{c:r(/^Ses/),k:1.4,R:287,T:r(/^Statik sıc/)});E('akiskan/Ses hızı ve durma büyüklükleri',1,{T_0:1,T:r(/^T\/T₀/),k:1.4,Ma:2});E('akiskan/Ses hızı ve durma büyüklükleri',2,{P_0:1,P:r(/^P\/P₀/),T_0:1,T:r(/^T\/T₀/),k:1.4})}
{const r=R('acikkanal');E('akiskan/Açık kanal (Manning)',0,{V:r(/^Ortalama/),n:.015,R_h:r(/^Hidrolik/),S_0:.001});E('akiskan/Açık kanal (Manning)',1,{Fr:r(/^Froude/),V:r(/^Ortalama/),g,y:1})}
{const r=R('kfick');E('kutle/Küresel kabuk',0,{ṁ:r(/^Molar/),r_1:1.5,r_2:1.505,ρ:1,D_AB:4.5e-15,'w_A,1':.00225,'w_A,2':0})}
{const r=R('kfick',{geo:'Silindirik kabuk (boru)'});E('kutle/Silindirik kabuk',0,{ṁ:r(/^Molar/),L:100,ρ:1,D_AB:4.5e-15,'w_A,1':.00225,'w_A,2':0,r_1:1.5,r_2:1.505})}
{const r=R('kgecici');E('kutle/Yarı sonsuz cisim',0,{C:r(/^Derinlik/),C_i:.15,C_s:1.2,x:.5e-3,D:4.8e-10,t:3600})}
{const r=R('kbuharlasma');E('kutle/Boyutsuz sayılar',2,{Le:r(/^Lewis/),α:r(/^Lewis/),D_AB:1,Sc:r(/^Lewis/),Pr:1})}
{const r=R('yorulma');E('makel/Çentik',0,{K_f:r(/^Çentik/),q:(r(/^Çentik/)-1)/.8,K_t:1.8});E('makel/Goodman',0,{σ_a:70,S_e:r(/^Parçanın/),σ_m:0,S_ut:600,n:r(/^Güvenlik/)});E('makel/Sürekli mukavemet (çelik)',0,{'S_e′':r(/^Parçanın/)*r(/^Çentik/)/r(/^Yüzey/)/r(/^Boyut/)/r(/^Güvenilirlik/),S_ut:600})}
{const r=R('mil');E('makel/Milde gerilme',0,{σ:32*250e3/(Math.PI*27e3),M:250e3,d:30});const d=r(/^von Mises/),s=32*250e3/(Math.PI*d**3),t=16*400e3/(Math.PI*d**3);E('makel/Milde gerilme',2,{σ_eş:355/2,σ:s,τ:t})}
{const r=R('milyor'),d=r(/^Seçilen/);E('makel/Mil çapı (von Mises–Goodman)',0,{d,n:r(/^Yorulma/),K_f:r(/\(eğilme\)/),M_a:150e3,K_fs:r(/\(burulma\)/),T_a:0,S_e:r(/^Parçanın/),M_m:0,T_m:200e3,S_ut:700},1e-2)}
{const r=R('kama');E('makel/Kama',0,{F:r(/^Çevresel/)*1e3,T:250e3,d:40});E('makel/Kama',1,{p:r(/^Yüzey/),F:12500,h:8,t_1:5,L_t:r(/^Taşıyan/)});E('makel/Kama',2,{τ:r(/^Kesme/),F:12500,b:12,L_t:44})}
{const r=R('civata');E('makel/Cıvata gerilme alanı ve tork',0,{A_t:r(/^Gerilme alanı/),d:12,P:1.75});E('makel/Cıvata gerilme alanı ve tork',1,{M:r(/^Sıkma/)*1e3,F_ön:r(/^Ön/)*1e3,d:12});E('makel/Ön gerilmeli cıvata',0,{F_cıvata:r(/^Cıvata kuvveti/),F_ön:r(/^Ön/),F_iş:12,k_c:1,k_p:3})}
{const r=R('kaynak');E('makel/Köşe kaynağı',1,{τ:r(/^Dikişte/),F:120e3,a:6,L:r(/^Hesap/)})}
{const r=R('yay');E('makel/Helisel yay',1,{k:r(/^Yay katsayısı/),G:79300,d:3,D:24,N:8});E('makel/Helisel yay',2,{τ:r(/^Kayma gerilmesi/),K:r(/^Wahl/),F:150,D:24,d:3});E('makel/Helisel yay',0,{C:r(/^Yay indeksi/),D:24,d:3})}
{const r=R('rulman');E('makel/Rulman ömrü',0,{L_10:r(/L10$/),C:61.8,P:4.8,a:3},2e-3,/ milyon devir$/);E('makel/Rulman ömrü',1,{L_h:r(/^Ömür/),L_10:r(/L10$/),n:1450,'10':10})}
{const r=R('kaymali');E('makel/Kaymalı yatak',1,{f:r(/^Sürtünme katsayısı/),μ:.03,N:25,p:1.6e6,r:25,c:.04})}
{const r=R('disli');E('makel/Dişli',2,{F_t:r(/^Çevresel/),T:r(/^Pinyon momenti/)*1e3,d:60});E('makel/Dişli',3,{F_r:r(/^Radyal/),F_t:r(/^Çevresel/),α:rad(20)})}
{const r=R('helisel');E('makel/Helisel dişli',0,{F_a:r(/^Eksenel/),F_t:r(/^Teğetsel/),β:rad(20)});E('makel/Helisel dişli',1,{F_r:r(/^Radyal/),F_t:r(/^Teğetsel/),α_n:rad(20),β:rad(20)})}
{const r=R('kayis');E('makel/Kayış',1,{P:7500,F_1:r(/^Gergin/),F_2:r(/^Gevşek/),V:r(/^Kayış hızı/)},.2);E('makel/Kayış',1,{P:r(/^Çevresel kuvvet/)*r(/^Kayış hızı/),F_1:r(/^Gergin/),F_2:r(/^Gevşek/),V:r(/^Kayış hızı/)})}
{const r=R('zincir');E('makel/Zincir',0,{V:r(/^Zincir hızı/),z:19,p:.015875,n:700})}
{const r=R('kavrama');E('makel/Disk kavrama (düzgün aşınma)',0,{T:r(/moment/),z:2,μ:.3,F:4000,R:.125,r:.075})}
{const r=R('krankbiyel'),V={r:.045,ω:100*Math.PI,λ:.045/.145,θ:rad(60),l:.145};E('mdinamik/Piston yolu',0,{x:r(/^Piston yolu/)/1e3,...V},5e-3);E('mdinamik/Piston hızı ve ivmesi',0,{V:r(/^Piston hızı/),...V},8e-3);E('mdinamik/Piston hızı ve ivmesi',1,{a:r(/^Piston ivmesi/),...V},5e-3);E('iym/Ortalama piston hızı',0,{c_m:r(/^Ortalama/),s:.09,n:50})}
{const r=R('volan');E('mdinamik/Volan',1,{I:r(/^Gerekli/),ΔE:2500,C_s:.02,ω_ort:20*Math.PI})}
{const r=R('serbest'),V={ω_n:r(/^ωₙ/),k:4000,m:10,ζ:.1,c:40,c_c:r(/^Kritik/),ω_d:r(/^Sönümlü/)};E('titresim/Sönüm oranı',0,V);E('titresim/Sönüm oranı',1,V);E('titresim/Sönümlü frekans',0,V)}
{const r=R('zorlanmis'),q=r(/^Frekans/),M=r(/^Büyütme/);E('titresim/Büyütme faktörü',0,{M,r:q,ζ:.08});E('titresim/Faz açısı',0,{φ:rad(r(/^Faz/)),ζ:.08,r:q});E('titresim/Dönen dengesizlik',0,{X:r(/^Kararlı/),m_0:30,e:1,m:120,r:q,M});E('titresim/İletkenlik oranı',0,{T_r:r(/^İletkenlik/),ζ:.08,r:q,M})}
{const r=R('burultit');E('titresim/İki diskli mil',0,{ω_n:r(/^Açısal/),k_t:r(/rijitliği/),I_1:1,I_2:5.4})}
{const r=R('ikinciderece');E('kontrol/Tepe ve yerleşme zamanı',0,{t_p:r(/^Tepe/),ω_n:4,ζ:.25});E('kontrol/Tepe ve yerleşme zamanı',1,{t_s:r(/^Yaklaşık/),ω_n:4,ζ:.25});E('kontrol/Aşım',0,{OS:r(/aşım/),ζ:.25},2e-3,/^%/)}
{const r=R('rcdevre');E('elektrik/RC ve RL',0,{v_C:r(/^Kondansatör/),V:12,t:1.5,R:1e4,C:1e-4});E('kontrol/Birinci mertebe',0,{c:r(/^Kondansatör/),K:12,t:1.5,τ:r(/^Zaman/)},2e-3,[/^c\(t\)/,'c'])}
{const r=R('rlc'),XL=2*Math.PI*50*.15,XC=1/(2*Math.PI*50*80e-6);E('elektrik/Reaktans ve empedans',2,{Z:r(/^Empedans/),R:40,X_L:XL,X_C:XC});E('elektrik/Güçler',0,{P:r(/^Aktif/),V:230,I:r(/^Akım/),φ:rad(r(/^Faz/))});E('elektrik/Güçler',1,{Q:r(/^Reaktif/),V:230,I:r(/^Akım/),φ:rad(r(/^Faz/))});E('elektrik/Güçler',2,{S:r(/^Görünür/),P:r(/^Aktif/),Q:r(/^Reaktif/)});E('elektrik/Rezonans',0,{ω_0:2*Math.PI*r(/^Rezonans/),L:.15,C:80e-6})}
{const r=R('ucfaz');E('elektrik/Üç fazlı güç',0,{P:75e3,V_hat:400,I_hat:r(/^Mevcut hat/),φ:Math.acos(.72)});E('elektrik/Kompanzasyon',0,{Q_C:r(/^Gerekli/),P:75,φ_1:Math.acos(.72),φ_2:Math.acos(.95)})}
{const r=R('asenkron');E('elektrik/Senkron hız ve kayma',0,{n_s:r(/^Senkron/),f:50,p:4});E('elektrik/Senkron hız ve kayma',1,{s:r(/^Kayma/)/100,n_s:1500,n:1460});E('elektrik/Mil torku',0,{T:r(/^Mil/),P:15e3,n:1460})}
{const r=R('pompaeuler');E('turbo/Çevresel hız',0,{u:r(/^Çevresel/),D:.26,n:1450});E('turbo/Çıkış üçgeni',1,{Q:120/3600,D_2:.26,b_2:.018,c_m2:r(/^Meridyen/)})}
{const r=R('ozgulhiz');E('turbo/Özgül hız',0,{n_q:r(/^Özgül/),n:1450,Q:150/3600,H:32})}
{const r=R('pelton');E('turbo/Pelton',0,{c_1:r(/^Jet hızı/),C_v:.98,g,H:400});E('turbo/Pelton',1,{P:r(/^Kovaya/)*1e6,ρ:1000,Q:1.2,u:r(/^Kova \(/),c_1:r(/^Jet hızı/),k:.95,β:rad(165)});E('turbo/Hidrolik türbin gücü',0,{P:r(/^Kovaya/)*1e6,ρ:1000,g,Q:1.2,H:400,η:r(/^Hidrolik verim/)/100})}
{const r=R('gazsogutma',{ec:1,et:1,T1:0,T3:0});E('sogutma/Ters Brayton (ideal)',0,{COP_S:r(/^Soğutma etk/),r_p:4,k:1.4})}
{const r=R('ikikademe');E('sogutma/En uygun ara basınç',0,{P_ara:r(/^Ara/),P_e:132.82,P_k:1017.1},5e-3)}
{const r=R('sogutma');E('sogutma/Isı pompası',0,{COP_IP:r(/^Isı pompası/),Q̇_H:r(/^Kondenserde/),Ẇ:r(/^Kompresör gücü/),COP_S:r(/^Soğutma etk/)})}
{const r=R('motorperf');const VH=r(/^Strok hacmi/)/1e6;E('iym/Efektif güç',0,{P_e:r(/^Efektif güç/)*1e3,n:4000/60,M_d:165});E('iym/Ortalama efektif basınç',0,{p_me:r(/^Ortalama efektif/)*1e5,P_e:r(/^Efektif güç/)*1e3,V_H:VH,n:4000/60},2e-3,/ dört zamanlı$/);E('iym/Özgül yakıt tüketimi',0,{b_e:r(/^Özgül/),ṁ_y:18500,P_e:r(/^Efektif güç/)});E('iym/Efektif verim',0,{η_e:r(/^Efektif verim/)/100,P_e:r(/^Efektif güç/)*1e3,ṁ_y:18.5/3600,H_u:43e6,b_e:18.5/3600/(r(/^Efektif güç/)*1e3)});E('iym/Kurs hacmi',1,{V_H:VH,z:4,V_h:Math.PI*.082**2*.09/4})}
{const r=R('ruzgar');for(const d of ['yenile/Rüzgâr türbini gücü','enerji/Rüzgâr'])E(d,0,{P:r(/^Türbin/)*1e3,ρ:r(/yoğunluğu/),A:r(/^Süpürme/),V:r(/^Göbek/),C_p:.42});E('yenile/Yükseklikle hız',0,{V_2:r(/^Göbek/),V_1:6.5,h_2:80,h_1:10,α:.14})}
{const r=R('pv');E('yenile/Panel gücü',0,{P:r(/^Anlık/),P_STC:11,G:850,γ:-.0034,T_h:55.5});E('yenile/Hücre sıcaklığı',0,{T_h:r(/^Hücre/),T_hava:30,NOCT:44,G:850});E('yenile/Yıllık üretim',0,{E:r(/^Yıllık enerji/),P_kurulu:11,H:1750,PR:.8});E('yenile/Kapasite faktörü',0,{CF:r(/^Kapasite/)/100,E_yıl:r(/^Yıllık enerji/),P_kurulu:11})}
{const r=R('kolektor');E('yenile/Kolektör verimi',0,{η:r(/^Anlık/)/100,F_R:1,τα:.75,U_L:4.5,T_i:40,T_a:22,G:800});E('enerji/Güneş kolektörü',0,{η:r(/^Anlık/)/100,Q̇_faydalı:r(/^Faydalı/),G:800,A:4})}
{const r=R('nukleer');E('enerji/U-235 tüketimi',0,{m:r(/^Yılda/),E_ısıl:r(/ısıl enerji/),kJ:1,kg:1})}
{const r=R('yakitemisyon');E('enerji/CO₂ kütlesi',0,{'m_CO₂':r(/^Yakıt başına/),m_yakıt:1,C:8*12/(8*12+15)},5e-3)}
{const r=R('arkkaynak');E('imalat/Kaynakta ısı girdisi',0,{Q:r(/^Isı girdisi/),U:24,I:202.5,η:.8,V:150})}
{const r=R('dokum');E('imalat/Katılaşma süresi (Chvorinov)',0,{T:r(/^Toplam/),C:3.5,V:1000,A:r(/^Yüzey/)})}
{const r=R('talasli');E('imalat/Kesme hızı ve devir',0,{V:r(/^Gerçek/),D:10,n:500});E('imalat/Kesme hızı ve devir',1,{n:r(/^Hesaplanan/),V:20,D:10});E('imalat/Tornalama süresi',0,{t:r(/^Esas/),L:21,i:1,f:.1,n:500})}
{const r=R('kesmekuvveti');E('imalat/Talaş kaldırma hızı',0,{Q:r(/^Talaş kaldırma/),V:180,f:.3,a:3});E('imalat/Kesme gücü',0,{P:r(/^Kesme gücü/),F_c:r(/^Kesme kuvveti/),V:180})}
{const r=R('puruz');E('imalat/Yüzey pürüzlülüğü',0,{R_a:r(/teorik Ra/)/1e3,f:.15,r:.8})}
{const r=R('haddeleme');E('imalat/Haddelemede en büyük ezme',0,{d_maks:r(/^En büyük/),μ:.12,R:300});E('imalat/Haddelemede en büyük ezme',1,{L:r(/^Temas/),R:300,d:3})}
{const r=R('sacbukum');E('imalat/Sac büküm payı',0,{BA:r(/^Büküm payı/),α:90,R:2,K:r(/^K faktörü/),t:2})}
{const r=R('sackesme');E('imalat/Delme kuvveti',0,{F:r(/^Kesme kuvveti/)*1e3,U:r(/^Kesme çevresi/),t:3,τ_B:320})}
{const r=R('ekstruzyon');E('imalat/Ekstrüzyon',0,{r_x:r(/^Ekstrüzyon oranı/),A_0:80*80,A_f:28*28})}
{const r=R('telcekme');E('imalat/Tel çekmede kesit azalması',0,{r:r(/^Kesit/)/100,D_f:3.4,D_0:4})}
{const r=R('olcumseri');E('olcme/Ortalamanın standart sapması',0,{'s_x̄':r(/A tipi/),s:r(/^Standart/),n:9})}
{const r=R('kopru');E('olcme/Gerinim ölçer',1,{V_o:2.6e-3,V_ex:5,k:2.1,ε_1:r(/^Şekil/)*1e-6,ε_2:0,ε_3:0,ε_4:0})}
{const r=R('ekfaktor'),q=(1.2**6-1);E('muhekonomi/Basit ve bileşik faiz',1,{F:1/r(/P\/F/),P:1,i:.2,n:6})}
{const r=R('ekfaktor'),V={i:.2,n:6};X('muhekonomi/(F/A, i, n)',0,V,r(/^\(F\/A/));X('muhekonomi/(P/A, i, n)',0,V,r(/^\(P\/A/));let pg=0;for(let t=2;t<=6;t++)pg+=(t-1)/1.2**t;X('muhekonomi/(P/G, i, n)',0,V,pg)}
{const r=R('ekkredi');X('muhekonomi/(P/A, i, n)',0,{i:.0495,n:40},1/r(/^\(A\/P/))}
{const r=R('ekoran');E('muhekonomi/Reel faiz',0,{'i′':r(/reel/)/100,i:r(/^Yıllık efektif/)/100,f:.146})}
console.log('FORMÜL testi: '+n+' kontrol, '+say+' formül, araçla karşılaştırılan eşitlik '+es+', hata '+h);process.exit(h?1:0);
