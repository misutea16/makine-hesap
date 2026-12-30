/* Sınav tarzı sorular: 1.–4. sınıf yeni dersler (özgün değerlerle). Hesaplar ilgili aracın doğrulanmış fonksiyonlarını kullanır. */
const TC=(id,o)=>{const t=TOOLS.find(x=>x.id===id);const v=Object.fromEntries(t.groups.flatMap(g=>g[1]).map(f=>[f.k,f.d]));Object.assign(v,o);return t.calc(v)};
const KP=(r,s,lab)=>{const k=r.kpis.find(k=>k[0].startsWith(s));if(!k)throw new Error('kpi: '+s);return [lab||k[0],k[1],k[2],k[3]]};
const MP=(r,lab)=>[lab||r.main[0],r.main[1],r.main[2],r.main[3]];
const yt=(T,x,y,s,a='middle')=>T(x,y,s,a);

/* ===== STATİK: kafes (Ritter) ===== */
ytu('kafes',{t:'Çatı kafesinde çubuk kuvvetleri ve mesnet tepkileri',sure:40,figH:240,
base:{a:3,h:2,P:12,Q:8},
dig:{cols:[['a','Panel genişliği a [m]',[2,2.5,3,3.5,4,2.4,2.8,3.2,3.6,4.2]],['h','Kafes yüksekliği h [m]',[1.5,1.8,2,2.2,2.5,1.6,2.4,2.6,3,1.2]],['P','Düğüm yükü P [kN]',[8,10,12,14,16,9,11,13,15,18]]]},
qf:V=>`Şekildeki düzlem kafes A noktasında sabit, D noktasında kayıcı mafsalla mesnetlenmiştir. Alt başlık düğümleri arası mesafe a = ${num_(V.a)} m, kafes yüksekliği h = ${num_(V.h)} m’dir. Üst düğümlerden E’ye P = ${num_(V.P)} kN, F’ye Q = ${num_(V.Q)} kN düşey yük etki etmektedir.`,
fig:(V,T)=>{const X=[60,220,380,540],Y0=200,Y1=60,E=[140,Y1],F_=[460,Y1],Gm=[300,Y1];let o='';const L=(p,q)=>`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="var(--co)" stroke-width="3"/>`;const A=[X[0],Y0],B=[X[1],Y0],C=[X[2],Y0],D=[X[3],Y0];o+=L(A,B)+L(B,C)+L(C,D)+L(A,E)+L(E,B)+L(E,Gm)+L(Gm,B)+L(Gm,C)+L(Gm,F_)+L(F_,C)+L(F_,D);[[A,'A'],[B,'B'],[C,'C'],[D,'D'],[E,'E'],[Gm,'G'],[F_,'F']].forEach(([p,n])=>{o+=`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>`+T(p[0]+(n==='A'?-16:n==='D'?16:p[1]===Y0?0:12),p[1]+(n==='A'||n==='D'?5:p[1]===Y0?22:-8),n)});o+=yAr(140,10,140,52,'var(--hot)')+T(150,22,'P','start')+yAr(460,10,460,52,'var(--hot)')+T(470,22,'Q','start')+`<path d="M60 206l-10 16h20z" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M540 206l-10 16h20z M528 226h24" fill="none" stroke="var(--ink)" stroke-width="2"/>`+yDim(60,240,220,240,'a',0,-5)+yDim(580,60,580,200,'h',14,4);return o},
giv:V=>[['Panel genişliği','a',num_(V.a),'m'],['Yükseklik','h',num_(V.h),'m'],['Düğüm yükleri','P; Q',`${num_(V.P)}; ${num_(V.Q)}`,'kN']],
parts:(()=>{const S=V=>{const a=V.a,h=V.h;const nd=`0 0; ${a} 0; ${2*a} 0; ${3*a} 0; ${a/2} ${h}; ${1.5*a} ${h}; ${2.5*a} ${h}`;return TC('kafes',{nd,el:'1-2; 2-3; 3-4; 1-5; 5-2; 5-6; 6-2; 6-3; 6-7; 7-3; 7-4',ms:'1:xy; 4:y',yk:`5: 0 ${-V.P}; 7: 0 ${-V.Q}`})},F=(r,i)=>nP(r.table.rows[i][2]);return [
{p:30,q:'A ve D mesnet tepkilerini bulunuz.',calc:V=>{const r=S(V),RA=r.kpis.find(k=>k[0].includes('Düğüm 1 tepkisi R_y'))[1],RD=r.kpis.find(k=>k[0].includes('Düğüm 4'))[1];return {steps:[`ΣM_A = 0: R_D·3a − P·(a/2) − Q·(5a/2) = 0 → R_D = (P/2 + 5Q/2)/3 = ${fmt(RD,3)} kN`,`ΣF_y = 0: R_A = P + Q − R_D = ${fmt(RA,3)} kN ; ΣF_x = 0: A_x = 0`],kpis:[['A mesnet tepkisi, A_y',RA,'kN',3],['D mesnet tepkisi, D_y',RD,'kN',3]]}},a:['A mesnet tepkisi, A_y','D mesnet tepkisi, D_y']},
{p:35,q:'Kesim (Ritter) yöntemiyle BC, GC ve EG çubuklarındaki kuvvetleri bulunuz; çekme veya basma olduğunu belirtiniz.',calc:V=>{const r=S(V);const BC=F(r,1),GC=F(r,7),EG=F(r,5);return {steps:[`Kafes BC, GC ve EG çubuklarından kesilir; sol parçanın dengesi yazılır`,`ΣM_G = 0 → F_BC·h = A_y·(3a/2) − P·a → F_BC = ${fmt(BC,3)} kN (${BC>0?'çekme':'basma'})`,`ΣM_C = 0 → F_EG = ${fmt(EG,3)} kN (${EG>0?'çekme':'basma'})`,`ΣF_y = 0 → F_GC = ${fmt(GC,3)} kN (${GC>0?'çekme':'basma'})`],kpis:[['BC çubuk kuvveti',BC,'kN',3],['GC çubuk kuvveti',GC,'kN',3],['EG çubuk kuvveti',EG,'kN',3]]}},a:['BC çubuk kuvveti','GC çubuk kuvveti','EG çubuk kuvveti'],txt:'Pozitif değer çekme, negatif değer basma demektir. Kesim yönteminde moment noktası, bilinmeyen iki çubuğun kesişim noktası seçilerek her denklemde tek bilinmeyen bırakılır.'},
{p:35,q:'Düğüm noktaları yöntemiyle A düğümündeki AB ve AE çubuk kuvvetlerini bulunuz.',calc:V=>{const r=S(V),AB=F(r,0),AE=F(r,3);return {steps:[`A düğümü: ΣF_y = 0 → A_y + F_AE·sin θ = 0, tan θ = h/(a/2) = ${fmt(2*V.h/V.a,4)}`,`F_AE = ${fmt(AE,3)} kN (basma) ; ΣF_x = 0 → F_AB = −F_AE·cos θ = ${fmt(AB,3)} kN (çekme)`],kpis:[['AB çubuk kuvveti',AB,'kN',3],['AE çubuk kuvveti',AE,'kN',3]]}},a:['AB çubuk kuvveti','AE çubuk kuvveti']}]})()});

/* ===== STATİK: sürtünme (kama) ===== */
ytu('surtunme',{t:'Eğik düzlemde sandığın dengesi ve itme kuvveti',sure:25,figH:220,
base:{m:80,th:22,ms:0.3,mk:0.25,al:15},
dig:{cols:[['m','Sandık kütlesi m [kg]',[40,50,60,70,80,90,100,110,120,130]],['th','Eğim θ [°]',[15,18,20,22,25,28,30,16,24,26]],['ms','Statik sürtünme μ_s',[0.25,0.28,0.3,0.32,0.35,0.38,0.4,0.42,0.45,0.5]]]},
qf:V=>`Kütlesi ${V.m} kg olan bir sandık, yatayla θ = ${V.th}° açı yapan bir rampanın üzerindedir. Sandık ile rampa arasındaki statik sürtünme katsayısı μ_s = ${num_(V.ms)}, kinetik sürtünme katsayısı μ_k = ${num_(V.mk)}’tir. Sandığa, rampa doğrultusuyla α = ${V.al}° açı yapan bir P kuvveti yukarı doğru uygulanmaktadır.`,
fig:(V,T)=>`<path d="M40 200h520L40 ${200-520*Math.tan(V.th*Math.PI/180)*0.5}z" fill="none" stroke="var(--ink)" stroke-width="2"/>`+ykB(T,240,110,60,40,'m')+yAr(320,120,400,95,'var(--hot)')+T(410,95,'P','start')+T(500,190,'θ','middle'),
giv:V=>[['Kütle','m',V.m,'kg'],['Eğim','θ',V.th+'°',''],['Sürtünme','μ_s; μ_k',`${num_(V.ms)}; ${num_(V.mk)}`,''],['Kuvvet açısı','α',V.al+'°','']],
parts:(()=>{const S=(V,P)=>TC('surtunme',{m:V.m,th:V.th,ms:V.ms,mk:V.mk,P,al:V.al});return [
{p:30,q:'Kuvvet uygulanmadığında sandık kendiliğinden kayar mı? Sürtünme açısını bulunuz.',calc:V=>{const r=S(V,0);return {steps:[r.steps[1],`Sürtünme açısı φ_s = atan μ_s; θ > φ_s ise sandık kayar`],kpis:[KP(r,'Sürtünme açısı','Sürtünme açısı, φ_s')]}},a:['Sürtünme açısı, φ_s']},
{p:40,q:'Sandığı yukarı doğru harekete geçirmek için gereken en küçük P kuvvetini bulunuz.',calc:V=>{const r=S(V,0);return {steps:[`Kayma başlamak üzere: sürtünme aşağı yönde ve μ_s·N değerinde`,`ΣF_∥: P cos α − W sin θ − μ_s N = 0 ; ΣF_⊥: N + P sin α − W cos θ = 0`,r.steps[r.steps.length-1]],kpis:[KP(r,'Yukarı itmek','Gereken en küçük P')]}},a:['Gereken en küçük P']},
{p:30,q:'P bu değerin %20 fazlası alınırsa sandığın ivmesini bulunuz.',calc:V=>{const r0=S(V,0),P=1.2*KP(r0,'Yukarı itmek')[1],r=S(V,P);return {steps:[`P = 1,2·${fmt(P/1.2,2)} = ${fmt(P,2)} N ; hareket başladığı için kinetik sürtünme μ_k·N kullanılır`].concat(r.steps.slice(-2,-1)),kpis:[KP(r,'İvme','Sandığın ivmesi')]}},a:['Sandığın ivmesi']}]})()});

/* ===== DİNAMİK: yuvarlanma + enerji ===== */
ytu('yuvarlanma',{t:'Eğik düzlemde yuvarlanan silindir ve küre',sure:30,figH:210,
base:{m:12,r:0.2,th:25,L:4,mu:0.3},
dig:{cols:[['m','Kütle m [kg]',[5,6,8,10,12,14,15,18,20,25]],['th','Eğim θ [°]',[15,18,20,22,25,28,30,32,35,24]],['L','Yol L [m]',[2,2.5,3,3.5,4,4.5,5,5.5,6,3.2]]]},
qf:V=>`Kütlesi ${V.m} kg ve yarıçapı ${num_(V.r)} m olan homojen bir dolu silindir, θ = ${V.th}° eğimli düzlem üzerinde durgun hâlden serbest bırakılıyor ve L = ${num_(V.L)} m yol alıyor. Silindir ile düzlem arasındaki statik sürtünme katsayısı μ_s = ${num_(V.mu)}’tür.`,
fig:(V,T)=>`<path d="M40 200h520L40 60z" fill="none" stroke="var(--ink)" stroke-width="2"/><circle cx="130" cy="64" r="24" fill="none" stroke="var(--co)" stroke-width="3"/>`+yAr(150,90,240,113,'var(--hot)')+T(250,118,'a','start')+T(500,192,'θ','middle'),
giv:V=>[['Kütle; yarıçap','m; r',`${V.m} kg; ${num_(V.r)} m`,''],['Eğim','θ',V.th+'°',''],['Yol','L',num_(V.L),'m'],['Statik sürtünme','μ_s',num_(V.mu),'']],
parts:(()=>{const S=(V,sk)=>TC('yuvarlanma',{sk,m:V.m,r:V.r,th:V.th,L:V.L,mu:V.mu});return [
{p:35,q:'Silindirin kaymadan yuvarlandığını kontrol ediniz ve kütle merkezinin ivmesini bulunuz.',calc:V=>{const r=S(V,'Dolu silindir / disk');return {steps:r.steps.slice(0,5),kpis:[MP(r,'Silindirin ivmesi'),KP(r,'Kaymama için','Kaymama için gereken μ')]}},a:['Silindirin ivmesi','Kaymama için gereken μ']},
{p:35,q:'Silindirin L yolu sonundaki hızını ve açısal hızını enerji yöntemiyle bulunuz.',calc:V=>{const r=S(V,'Dolu silindir / disk');return {steps:[`Enerji korunumu: m·g·L·sin θ = ½mv² + ½Iω², I = mr²/2, ω = v/r`,`v = √(4gL sin θ/3) = ${fmt(KP(r,'Düzlem sonunda')[1],4)} m/s`].concat(r.steps.slice(-1)),kpis:[KP(r,'Düzlem sonunda','Silindirin hızı'),KP(r,'Açısal hız','Silindirin açısal hızı')]}},a:['Silindirin hızı','Silindirin açısal hızı']},
{p:30,q:'Aynı kütle ve yarıçapta dolu bir küre aynı yerden bırakılsaydı L yolunu ne kadar sürede alırdı? Silindirle karşılaştırınız.',calc:V=>{const c=S(V,'Dolu silindir / disk'),k=S(V,'Dolu küre');return {steps:[`Küre: I = 2mr²/5 → a = g sin θ/(1 + 2/5) = ${fmt(k.main[1],4)} m/s²`,`t = √(2L/a): küre ${fmt(KP(k,'Süre')[1],4)} s, silindir ${fmt(KP(c,'Süre')[1],4)} s → küre önce varır`],kpis:[KP(k,'Süre','Kürenin süresi'),KP(c,'Süre','Silindirin süresi')]}},a:['Kürenin süresi','Silindirin süresi']}]})()});

ytu('darbe2d',{t:'İki bilyenin eğik merkezi çarpışması',sure:30,figH:200,
base:{m1:0.17,m2:0.17,v1:4,a1:30,v2:0,a2:0,e:0.9},
dig:{cols:[['v1','Beyaz bilye hızı v₁ [m/s]',[2,2.5,3,3.5,4,4.5,5,5.5,6,3.2]],['a1','Çarpma açısı [°]',[15,20,25,30,35,40,45,10,28,38]],['e','Sekme katsayısı e',[0.8,0.82,0.85,0.88,0.9,0.92,0.94,0.95,0.86,0.9]]]},
qf:V=>`Kütleleri eşit (${num_(V.m1)} kg) iki bilardo bilyesinden duran bilyeye, diğeri v₁ = ${num_(V.v1)} m/s hızla çarpıyor. Çarpışma anında hız vektörü, bilyelerin merkezlerini birleştiren doğru (n ekseni) ile ${V.a1}° açı yapmaktadır. Sekme katsayısı e = ${num_(V.e)}’dur; yüzeyler sürtünmesiz kabul edilecektir.`,
fig:(V,T)=>`<circle cx="230" cy="110" r="34" fill="none" stroke="var(--co)" stroke-width="3"/><circle cx="298" cy="110" r="34" fill="none" stroke="var(--hot)" stroke-width="3"/><line x1="140" y1="110" x2="420" y2="110" stroke="var(--mut)" stroke-dasharray="5 4"/>`+yAr(150,110+80*Math.tan(V.a1*Math.PI/180)*0.6,226,110,'var(--co)')+T(430,114,'n','start')+T(150,180,`v₁, ${V.a1}°`,'start'),
giv:V=>[['Kütleler','m',num_(V.m1),'kg'],['Gelen hız','v₁',num_(V.v1),'m/s'],['Açı (n ekseninden)','θ',V.a1+'°',''],['Sekme katsayısı','e',num_(V.e),'']],
parts:(()=>{const S=V=>TC('darbe2d',{m1:V.m1,m2:V.m1,v1:V.v1,a1:V.a1,v2:0,a2:0,e:V.e});return [
{p:50,q:'Çarpışmadan sonra her iki bilyenin hız büyüklüklerini ve doğrultularını bulunuz.',calc:V=>{const r=S(V),u=r.steps.join(' ').match(/v₁′ = √\(v₁ₙ′² \+ v₁ₜ²\) = ([\d.,−-]+) ; v₂′ = ([\d.,−-]+)/);return {steps:r.steps,kpis:[['1. bilyenin hızı',nP(u[1]),'m/s',4],['2. bilyenin hızı',nP(u[2]),'m/s',4],KP(r,'v₁′ yönü','1. bilye yönü (n’den)'),KP(r,'v₂′ yönü','2. bilye yönü (n’den)')]}},a:['1. bilyenin hızı','2. bilyenin hızı','1. bilye yönü (n’den)','2. bilye yönü (n’den)']},
{p:50,q:'Çarpışmada kaybolan kinetik enerjiyi ve kayıp oranını bulunuz.',calc:V=>{const r=S(V);return {steps:[`T₁ = ½m₁v₁² = ${fmt(.5*V.m1*V.v1**2,4)} J`,`Kayıp = T₁ − T₂ = ${fmt(KP(r,'Enerji kaybı')[1],4)} J`],kpis:[KP(r,'Enerji kaybı','Kinetik enerji kaybı'),KP(r,'Kayıp oranı','Kayıp oranı')]}},a:['Kinetik enerji kaybı','Kayıp oranı'],txt:'e = 1 ve eşit kütlelerde bilyeler birbirine dik doğrultularda ayrılır; e < 1 iken bu açı 90°’den küçüktür.'}]})()});

/* ===== DİFERANSİYEL DENKLEMLER ===== */
ytu('ode2',{t:'Kütle-yay-sönümleyici sisteminin başlangıç değer problemi',sure:35,figH:200,
base:{m:1,c:4,k:20,F0:10,w:3,y0:0.2,v0:0},
dig:{cols:[['c','Sönüm katsayısı c',[2,3,4,5,6,2.5,3.5,4.5,5.5,1]],['k','Yay katsayısı k',[10,13,17,20,25,29,34,40,45,50]],['w','Zorlama frekansı ω',[1,1.5,2,2.5,3,3.5,4,4.5,5,6]]]},
qf:V=>`Bir kütle-yay-sönümleyici sisteminin hareketi y″ + ${V.c===1?'':num_(V.c)}y′ + ${V.k===1?'':num_(V.k)}y = ${num_(V.F0)}·cos(${V.w===1?'':num_(V.w)}t) denklemiyle verilmektedir. Başlangıç koşulları y(0) = ${num_(V.y0)} ve y′(0) = ${num_(V.v0)}’dır.`,
fig:(V,T)=>`<path d="M230 16H370" stroke="var(--ink)" stroke-width="4"/><path d="M270 18v14l-12 5 24 9-24 9 24 9-24 9 24 9-12 5v19" fill="none" stroke="var(--co)" stroke-width="2.4" stroke-linejoin="round"/><path d="M330 18v34M317 50h26M313 44v32h34V44M330 76v30" fill="none" stroke="var(--ink)" stroke-width="2.2"/>`+T(248,66,'k','end',1)+T(358,66,'c','start',1)+ykB(T,240,106,120,42,'m')+yAr(300,150,300,196,'var(--hot)')+T(310,190,'F(t)','start',1)+yAr(388,108,388,146,'var(--mut)',2)+T(398,132,'y(t)','start'),
giv:V=>[['Katsayılar','a; b; c',`1; ${num_(V.c)}; ${num_(V.k)}`,''],['Zorlama','F₀ cos ωt',`${num_(V.F0)}·cos(${V.w===1?'':num_(V.w)}t)`,''],['Başlangıç','y(0); y′(0)',`${num_(V.y0)}; ${num_(V.v0)}`,'']],
parts:(()=>{const S=V=>TC('ode2',{a:1,b:V.c,c:V.k,ft:'F₀·cos(ωt)',F0:V.F0,w:V.w,y0:V.y0,v0:V.v0,tm:6});return [
{p:30,q:'Karakteristik denklemin köklerini bulunuz ve sönüm durumunu belirleyiniz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KP(r,'Doğal frekans','Doğal frekans, ωₙ'),KP(r,'Sönüm oranı','Sönüm oranı, ζ')]}},a:['Doğal frekans, ωₙ','Sönüm oranı, ζ']},
{p:35,q:'Belirsiz katsayılar yöntemiyle özel çözümü ve kararlı durum genliğini bulunuz.',calc:V=>{const A_=V.k-V.w**2,B_=V.c*V.w,d=A_*A_+B_*B_,P=V.F0*A_/d,Q=V.F0*B_/d;return {steps:[`y_p = A cos ωt + B sin ωt denenir ve denkleme konur`,`(k − ω²)A + cω·B = F₀ ; −cω·A + (k − ω²)B = 0`,`A = ${nz(P,5)}, B = ${nz(Q,5)} → genlik √(A² + B²) = ${nz(Math.hypot(P,Q),5)}`],kpis:[['Özel çözüm katsayısı A',P,'',5],['Özel çözüm katsayısı B',Q,'',5],['Kararlı durum genliği',Math.hypot(P,Q),'',5]]}},a:['Özel çözüm katsayısı A','Özel çözüm katsayısı B','Kararlı durum genliği']},
{p:35,q:'Başlangıç koşullarını sağlayan genel çözümü yazınız; t = 1 s’deki konumu bulunuz.',calc:V=>{const r=S(V);const f=TC('ode2',{a:1,b:V.c,c:V.k,ft:'F₀·cos(ωt)',F0:V.F0,w:V.w,y0:V.y0,v0:V.v0,tm:1});return {steps:r.steps.slice(2),kpis:[['y(1)',f.kpis.find(k=>k[0].startsWith('y(t)'))[1],'',5]]}},a:['y(1)'],txt:'Homojen çözüm sönümle kaybolur (geçici cevap); uzun sürede yalnızca özel çözüm, yani kararlı durum titreşimi kalır.'}]})()});

ytu('ode1',{t:'Newton soğuma yasası: dökümden çıkan parçanın soğuması',sure:25,figH:180,
base:{m:2,cc:460,h:20,A:0.06,Ti:25,y0:600,yh:100},
dig:{cols:[['m','Kütle m [kg]',[1,1.5,2,2.5,3,3.5,4,1.2,1.8,2.2]],['h','Taşınım h [W/m²K]',[10,12,15,18,20,22,25,28,30,35]],['y0','Başlangıç sıcaklığı [°C]',[400,450,500,550,600,650,700,750,800,850]]]},
qf:V=>`Kütlesi ${num_(V.m)} kg, yüzey alanı ${num_(V.A)} m² olan çelik bir parça (c = ${V.cc} J/kg·K) ${V.y0} °C sıcaklıkta kalıptan çıkarılıp ${V.Ti} °C’deki ortamda soğumaya bırakılıyor. Taşınım katsayısı h = ${V.h} W/m²·K’dir ve parçanın her noktası aynı sıcaklıkta kabul edilecektir.`,
fig:(V,T)=>ykB(T,240,70,120,70,'T(t)')+[220,380].map(x=>`<path d="M${x} 60c-8 12 8 20 0 32s8 20 0 32" fill="none" stroke="var(--hot)" stroke-width="2"/>`).join('')+T(300,175,`ortam ${V.Ti} °C`,'middle'),
giv:V=>[['Kütle; alan','m; A',`${num_(V.m)} kg; ${num_(V.A)} m²`,''],['Özgül ısı','c',V.cc,'J/kg·K'],['Taşınım','h',V.h,'W/m²K'],['Sıcaklıklar','T₀; T_∞',`${V.y0}; ${V.Ti}`,'°C']],
parts:(()=>{const S=V=>TC('ode1',{md:'Newton soğuma (h, A, m, c, T_∞)',h:V.h,A:V.A,m:V.m,cc:V.cc,Ti:V.Ti,y0:V.y0,yh:V.yh,tm:0});return [
{p:40,q:'Sıcaklığın zamanla değişimini veren diferansiyel denklemi kurup çözünüz; zaman sabitini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[KP(r,'Zaman sabiti','Zaman sabiti, τ')]}},a:['Zaman sabiti, τ']},
{p:60,q:`Parçanın 100 °C’ye soğuması için geçen süreyi bulunuz.`,calc:V=>{const r=S(V);return {steps:r.steps.slice(3),kpis:[MP(r,'Soğuma süresi')]}},a:['Soğuma süresi']}]})()});

/* ===== SAYISAL YÖNTEMLER ===== */
ytu('kok',{t:'Newton-Raphson ile kök bulma ve ikiye bölme ile karşılaştırma',sure:35,figH:170,
base:{c:100,x0:3},
dig:{cols:[['c','Sağ taraf c',[60,70,80,90,100,110,120,130,140,150]],['x0','İlk tahmin x₀',[3,3,3,4,4,4,5,5,5,4]]]},
qf:V=>`x³ + x² − x = ${V.c} denkleminin kökü bulunacaktır. (İlk tahmin x₀ = ${V.x0}, durdurma ölçütü bağıl yaklaşık hata ε_a < %0,1.)`,
fig:(V,T)=>{const f=x=>x**3+x*x-x-V.c,P=[];for(let i=0;i<=60;i++){const x=V.x0-2+4*i/60;P.push([60+i*8,90-f(x)/Math.max(1,V.c)*40])}return `<path d="${pathOf(P)}" fill="none" stroke="var(--co)" stroke-width="3"/><line x1="40" x2="560" y1="90" y2="90" stroke="var(--ink)"/>`+T(300,170,'f(x) = x³ + x² − x − c','middle')},
giv:V=>[['Denklem','f(x)',`x³ + x² − x − ${V.c}`,''],['İlk tahmin','x₀',V.x0,''],['Ölçüt','ε_a','%0,1','']],
parts:(()=>{const fx=V=>`x^3 + x^2 - x - ${V.c}`;return [
{p:60,q:'Kökü Newton-Raphson yöntemiyle bulunuz; her iterasyonda bağıl yaklaşık hatayı veriniz.',calc:V=>{const r=TC('kok',{fx:fx(V),yon:'Newton-Raphson',a:V.x0,b:V.x0+1,tol:0.1,nmax:50});return {steps:[`f′(x) = 3x² + 2x − 1 ; xᵢ₊₁ = xᵢ − f(xᵢ)/f′(xᵢ)`].concat(r.table.rows.map(z=>`i = ${z[0]}: xᵢ = ${z[1]}, f = ${z[2]}, f′ = ${z[3]} → xᵢ₊₁ = ${z[4]}, ε_a = %${z[5]}`)),kpis:[MP(r,'Kök (Newton)'),KP(r,'İterasyon','Newton iterasyon sayısı')]}},a:['Kök (Newton)','Newton iterasyon sayısı']},
{p:40,q:'Aynı kökü [x₀ − 1, x₀ + 1] aralığında ikiye bölme yöntemiyle aynı ölçüte kadar bulunuz; iterasyon sayılarını karşılaştırınız.',calc:V=>{let a=V.x0-1,b=V.x0+1;const f=x=>x**3+x*x-x-V.c;while(f(a)*f(b)>0){a-=1;b+=1}const r=TC('kok',{fx:fx(V),yon:'İkiye bölme',a,b,tol:0.1,nmax:100});return {steps:[`f(${nz(a)}) ve f(${nz(b)}) zıt işaretli`,`Her adımda aralık yarıya iner; ${r.table.rows.length} iterasyonda x = ${nz(r.main[1],6)}`],kpis:[MP(r,'Kök (ikiye bölme)'),KP(r,'İterasyon','İkiye bölme iterasyon sayısı')]}},a:['Kök (ikiye bölme)','İkiye bölme iterasyon sayısı'],txt:'Newton-Raphson karesel yakınsadığı için birkaç adımda çok hassas sonuç verir; ikiye bölme her zaman yakınsar ama yavaştır.'}]})()});

ytu('integral',{t:'Sayısal integral: yamuk ve Simpson kurallarıyla iş hesabı',sure:30,figH:170,
base:{k:2,n:6,b:3},
dig:{cols:[['k','Katsayı k',[1,1.5,2,2.5,3,3.5,4,1.2,1.8,2.2]],['b','Üst sınır b [m]',[2,2.4,2.8,3,3.2,3.6,4,2.2,2.6,3.4]],['n','Aralık sayısı n',[4,6,6,6,8,4,6,8,6,4]]]},
qf:V=>`Bir pistonu hareket ettiren kuvvet konuma bağlı olarak F(x) = ${num_(V.k)}·x·e^(−x/2) + 5 [kN] bağıntısıyla değişmektedir. Kuvvetin x = 0’dan x = ${num_(V.b)} m’ye kadar yaptığı iş W = ∫F dx sayısal olarak hesaplanacaktır (n = ${V.n} eşit aralık).`,
fig:(V,T)=>{const P=[];for(let i=0;i<=60;i++){const x=V.b*i/60,y=V.k*x*Math.exp(-x/2)+5;P.push([60+i*8,180-y*12])}return `<path d="M60 180${pathOf(P).replace('M','L')}L540 180z" fill="var(--co)" opacity=".2"/><path d="${pathOf(P)}" fill="none" stroke="var(--co)" stroke-width="3"/><line x1="60" x2="560" y1="180" y2="180" stroke="var(--ink)"/>`+T(300,30,'W = ∫F(x)dx','middle')},
giv:V=>[['Kuvvet','F(x)',`${num_(V.k)}·x·e^(−x/2) + 5`,'kN'],['Sınırlar','a; b',`0; ${num_(V.b)}`,'m'],['Aralık sayısı','n',V.n,'']],
parts:(()=>{const S=V=>TC('integral',{fx:`${V.k}*x*exp(-x/2)+5`,a:0,b:V.b,n:V.n});return [
{p:40,q:'İşi bileşik yamuk kuralıyla hesaplayınız.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KP(r,'Yamuk','İş (yamuk kuralı)')]}},a:['İş (yamuk kuralı)']},
{p:40,q:'İşi Simpson 1/3 kuralıyla hesaplayınız.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2,3),kpis:[KP(r,'Simpson 1/3','İş (Simpson 1/3)')]}},a:['İş (Simpson 1/3)']},
{p:20,q:'Kesin değere göre iki yöntemin bağıl hatalarını bulunuz.',calc:V=>{const r=S(V),ref=KP(r,'Referans')[1],t=KP(r,'Yamuk')[1],s=KP(r,'Simpson 1/3')[1];return {steps:[`Kesin integral (analitik): ${nz(ref,7)} kN·m`,`ε_yamuk = %${nz(Math.abs(t-ref)/ref*100,4)} ; ε_Simpson = %${nz(Math.abs(s-ref)/ref*100,4)}`],kpis:[['Kesin değer',ref,'kJ',4],['Yamuk bağıl hatası',Math.abs(t-ref)/ref*100,'%',4],['Simpson bağıl hatası',Math.abs(s-ref)/ref*100,'%',5]]}},a:['Kesin değer','Yamuk bağıl hatası','Simpson bağıl hatası']}]})()});

ytu('linsis',{t:'Gauss yok etme yöntemiyle denklem sistemi',sure:25,figH:120,
base:{a:4,b:-2,c:1,d:11},
dig:{cols:[['a','a₁₁',[3,4,5,6,7,4,5,6,3,8]],['b','a₁₂',[-1,-2,-3,1,2,-1,-2,1,2,-3]],['d','b₁',[5,8,11,14,17,7,9,12,15,20]]]},
qf:V=>`Aşağıdaki denklem sistemini kısmi pivotlamalı Gauss yok etme yöntemiyle çözünüz: ${V.a}x₁ ${V.b<0?'−':'+'} ${Math.abs(V.b)===1?'':Math.abs(V.b)}x₂ + x₃ = ${V.d} ; −3x₁ + 6x₂ − 2x₃ = 4 ; x₁ + x₂ + 5x₃ = 12`,
fig:(V,T)=>T(300,60,`[ ${V.a} ${V.b} 1 | ${V.d} ; −3 6 −2 | 4 ; 1 1 5 | 12 ]`,'middle'),
giv:V=>[['Katsayı matrisi','A',`[${V.a} ${V.b} 1; −3 6 −2; 1 1 5]`,''],['Sağ taraf','b',`[${V.d}; 4; 12]`,'']],
parts:(()=>{const S=V=>TC('linsis',{A:`${V.a} ${V.b} 1; -3 6 -2; 1 1 5`,b:`${V.d}; 4; 12`});return [
{p:60,q:'Sistemi çözünüz.',calc:V=>{const r=S(V);return {steps:r.steps,kpis:r.kpis.filter(k=>/^x\d/.test(k[0])).map(k=>[k[0],k[1],'',5])}},a:['x1','x2','x3']},
{p:40,q:'Katsayı matrisinin determinantını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(1,2),kpis:[KP(r,'Determinant','det(A)')]}},a:['det(A)']}]})()});

/* ===== ELEKTRİK-ELEKTRONİK ===== */
ytu('rlc',{t:'Seri RLC devresi: akım, güçler, depolanan enerji ve rezonans',sure:30,figH:170,
base:{V:220,f:50,R:30,L:120,C:100},
dig:{cols:[['R','Direnç R [Ω]',[10,15,20,25,30,35,40,45,50,60]],['L','Endüktans L [mH]',[50,80,100,120,150,180,200,60,90,140]],['C','Kapasite C [µF]',[40,50,60,70,80,100,120,150,200,90]]]},
qf:V=>`Bir seri alternatif akım devresinde R = ${V.R} Ω direnç, L = ${V.L} mH bobin ve C = ${V.C} µF kondansatör bulunmaktadır. Devre ${V.V} V (etkin), ${V.f} Hz şebekeden beslenmektedir.`,
fig:(V,T)=>`<path d="M60 40h80l8-12 12 24 12-24 12 24 12-24 8 12h60c0-14 20-14 20 0s20 14 20 0 20-14 20 0h60M444 20v40M456 20v40M456 40h84v110H60V40" fill="none" stroke="var(--co)" stroke-width="2.5"/><circle cx="60" cy="95" r="16" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>`+T(60,100,'~','middle')+T(186,24,'R','middle')+T(320,24,'L','middle')+T(450,14,'C','middle')+T(300,140,`${V.V} V, ${V.f} Hz`,'middle'),
giv:V=>[['Direnç','R',V.R,'Ω'],['Endüktans','L',V.L,'mH'],['Kapasite','C',V.C,'µF'],['Kaynak','V; f',`${V.V} V; ${V.f} Hz`,'']],
parts:(()=>{const S=V=>TC('rlc',{bg:'Seri',V:V.V,f:V.f,R:V.R,L:V.L,C:V.C});return [
{p:35,q:'Devrenin empedansını, akımını ve faz açısını bulunuz; devre endüktif mi kapasitif mi?',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,4),kpis:[KP(r,'Empedans','Empedans, |Z|'),MP(r,'Akım, I'),KP(r,'Faz','Faz açısı, φ')]}},a:['Empedans, |Z|','Akım, I','Faz açısı, φ']},
{p:35,q:'Aktif, reaktif ve görünür gücü ve güç faktörünü bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4,5),kpis:[KP(r,'Aktif','Aktif güç, P'),KP(r,'Reaktif','Reaktif güç, Q'),KP(r,'Görünür','Görünür güç, S'),KP(r,'Güç faktörü','Güç faktörü')]}},a:['Aktif güç, P','Reaktif güç, Q','Görünür güç, S','Güç faktörü']},
{p:30,q:'Bobin ve kondansatörde depolanan en büyük enerjileri ve devrenin rezonans frekansını bulunuz.',calc:V=>{const r=S(V),I=r.main[1],Im=I*Math.SQRT2,w=2*Math.PI*V.f,Vc=Im/(w*V.C*1e-6);return {steps:[`I_max = √2·I = ${fmt(Im,4)} A ; E_L = ½L·I_maks² = ${fmt(.5*V.L/1000*Im*Im,4)} J`,`V_C,max = I_max/(ωC) = ${fmt(Vc,2)} V ; E_C = ½C·V_C,max² = ${fmt(.5*V.C*1e-6*Vc*Vc,4)} J`,r.steps[5]],kpis:[['Bobinde en büyük enerji',.5*V.L/1000*Im*Im,'J',4],['Kondansatörde en büyük enerji',.5*V.C*1e-6*Vc*Vc,'J',4],KP(r,'Rezonans','Rezonans frekansı')]}},a:['Bobinde en büyük enerji','Kondansatörde en büyük enerji','Rezonans frekansı']}]})()});

ytu('ucfaz',{t:'Fabrika yükünün kompanzasyonu',sure:30,figH:160,
base:{P:120,pf1:0.7,pf2:0.96,V:400,f:50},
dig:{cols:[['P','Aktif güç P [kW]',[40,60,80,100,120,150,180,200,250,90]],['pf1','Mevcut cos φ₁',[0.62,0.65,0.68,0.7,0.72,0.75,0.78,0.8,0.66,0.74]],['pf2','Hedef cos φ₂',[0.92,0.93,0.94,0.95,0.96,0.97,0.98,0.95,0.96,0.94]]]},
qf:V=>`Bir fabrikanın ${V.V} V, ${V.f} Hz üç fazlı şebekeden çektiği aktif güç ${V.P} kW, güç faktörü ${num_(V.pf1)} (endüktif) olarak ölçülmüştür. Güç faktörü kondansatör grubu ile ${num_(V.pf2)}’ya yükseltilecektir.`,
fig:(V,T)=>`<path d="M80 130h300M80 130V40" stroke="var(--ink)" stroke-width="2"/><path d="M80 130L380 130L380 ${130-300*Math.tan(Math.acos(V.pf1))*0.35}z" fill="none" stroke="var(--co)" stroke-width="2.5"/>`+yAr(380,130,380,130-300*Math.tan(Math.acos(V.pf2))*0.35,'var(--hot)')+T(230,150,'P','middle')+T(400,90,'Q','start')+T(200,70,'S','middle'),
giv:V=>[['Aktif güç','P',V.P,'kW'],['Güç faktörleri','cos φ₁ → cos φ₂',`${num_(V.pf1)} → ${num_(V.pf2)}`,''],['Şebeke','V; f',`${V.V} V; ${V.f} Hz`,'']],
parts:(()=>{const S=V=>TC('ucfaz',{P:V.P,pf1:V.pf1,pf2:V.pf2,V:V.V,f:V.f});return [
{p:30,q:'Kompanzasyondan önce hat akımını ve reaktif gücü bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KP(r,'Mevcut hat','Hat akımı (önce)'),KP(r,'Mevcut reaktif','Reaktif güç (önce)')]}},a:['Hat akımı (önce)','Reaktif güç (önce)']},
{p:40,q:'Gerekli kondansatör gücünü ve üçgen bağlantıda faz başına kapasiteyi bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2,4),kpis:[MP(r,'Kondansatör gücü, Q_c'),KP(r,'Faz başına C (üçgen)','Faz başına C (üçgen)')]}},a:['Kondansatör gücü, Q_c','Faz başına C (üçgen)']},
{p:30,q:'Kompanzasyondan sonra hat akımını ve hat kayıplarındaki azalmayı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4),kpis:[KP(r,'Kompanzasyon sonrası','Hat akımı (sonra)'),KP(r,'Hat kayıp','Kayıplarda azalma')]}},a:['Hat akımı (sonra)','Kayıplarda azalma']}]})()});

/* ===== MALZEME ===== */
ytu('cekme',{t:'Çekme deneyi sonuçlarının değerlendirilmesi',sure:25,figH:170,
base:{d0:10,L0:50,Fe:24,Fm:36,Lu:61,du:6.4,Fel:14,dLel:0.042},
dig:{cols:[['Fe','Akma kuvveti F_e [kN]',[18,20,22,24,26,28,30,19,21,23]],['Fm','En büyük kuvvet F_m [kN]',[30,32,34,36,38,40,42,31,33,35]],['Lu','Kopma sonrası boy L_u [mm]',[56,57,58,59,60,61,62,63,64,65]]]},
qf:V=>`Çapı d₀ = ${V.d0} mm, ölçü boyu L₀ = ${V.L0} mm olan çelik çekme numunesi deneye tabi tutulmuştur. Akma kuvveti ${V.Fe} kN, en büyük kuvvet ${V.Fm} kN okunmuştur. Kopma sonrası ölçü boyu ${V.Lu} mm, kopma yerindeki çap ${num_(V.du)} mm’dir. Elastik bölgede ${V.Fel} kN kuvvette uzama ${num_(V.dLel)} mm ölçülmüştür.`,
fig:(V,T)=>`<path d="M260 10h80v30l-20 20v60l20 20v30h-80v-30l20-20V60l-20-20z" fill="none" stroke="var(--co)" stroke-width="2.5"/>`+yAr(300,8,300,-20,'var(--hot)')+yAr(300,172,300,200,'var(--hot)')+T(312,-8,'F','start')+yDim(356,60,356,120,'L₀',10,4,'start')+yDim(280,90,320,90,'')+T(262,94,`d₀ = ${V.d0} mm`,'end'),
giv:V=>[['Numune','d₀; L₀',`${V.d0}; ${V.L0}`,'mm'],['Kuvvetler','F_e; F_m',`${V.Fe}; ${V.Fm}`,'kN'],['Kopma sonrası','L_u; d_u',`${V.Lu}; ${num_(V.du)}`,'mm']],
parts:(()=>{const S=V=>TC('cekme',{d0:V.d0,L0:V.L0,Fe:V.Fe,Fm:V.Fm,Lu:V.Lu,du:V.du,Fel:V.Fel,dLel:V.dLel});return [
{p:40,q:'Akma ve çekme dayanımlarını ve elastisite modülünü bulunuz.',calc:V=>{const r=S(V);return {steps:[r.steps[0],r.steps[1],r.steps[2],r.steps[5]],kpis:[KP(r,'Akma dayanımı','Akma dayanımı, R_e'),MP(r,'Çekme dayanımı, R_m'),KP(r,'Elastisite','Elastisite modülü, E')]}},a:['Akma dayanımı, R_e','Çekme dayanımı, R_m','Elastisite modülü, E']},
{p:40,q:'Kopma uzamasını ve kesit daralmasını bulunuz; malzemenin sünek mi gevrek mi olduğunu yorumlayınız.',calc:V=>{const r=S(V);return {steps:[r.steps[3],r.steps[4],`A > %5 olduğundan malzeme sünektir`],kpis:[KP(r,'Kopma uzaması','Kopma uzaması, A'),KP(r,'Kesit daralması','Kesit daralması, Z')]}},a:['Kopma uzaması, A','Kesit daralması, Z']},
{p:20,q:'Akma oranını bulunuz ve emniyet açısından yorumlayınız.',calc:V=>{const r=S(V);return {steps:[`R_e/R_m = ${fmt(KP(r,'Akma oranı')[1],3)} ; oran düşük olması, akmadan kopmaya kadar geniş bir plastik rezerv olduğunu gösterir`],kpis:[KP(r,'Akma oranı','Akma oranı')]}},a:['Akma oranı']}]})()});

ytu('fec',{t:'Ötektoid altı ve üstü çeliklerde mikroyapı oranları',sure:20,figH:150,
base:{C1:0.35,C2:1.1},
dig:{cols:[['C1','1. çelik %C',[0.15,0.2,0.25,0.3,0.35,0.4,0.45,0.5,0.55,0.6]],['C2','2. çelik %C',[0.9,0.95,1,1.05,1.1,1.15,1.2,1.3,1.4,1.5]]]},
qf:V=>`Karbon oranları %${num_(V.C1)} ve %${num_(V.C2)} olan iki çelik östenit bölgesinden yavaş soğutularak oda sıcaklığına getirilmiştir. Fe-Fe₃C diyagramından ötektoid %0,76 C, ferritin en büyük karbon çözünürlüğü %0,022, sementit %6,70 C alınacaktır.`,
fig:(V,T)=>`<path d="M60 140V20M60 140h480" stroke="var(--ink)" stroke-width="2"/><path d="M60 40L200 100L540 40" fill="none" stroke="var(--co)" stroke-width="2.5"/><line x1="60" x2="540" y1="100" y2="100" stroke="var(--mut)" stroke-dasharray="4 3"/>`+T(200,118,'0,76','middle')+T(560,104,'727 °C','start'),
giv:V=>[['1. çelik','C₁','%'+num_(V.C1),''],['2. çelik','C₂','%'+num_(V.C2),'']],
parts:[{p:50,q:'1. çelikte ötektoid öncesi ferrit ve perlit oranlarını bulunuz.',calc:V=>{const r=TC('fec',{C:V.C1});return {steps:r.steps,kpis:[KP(r,'Perlit','Perlit oranı (1. çelik)'),KP(r,'Ötektoid öncesi ferrit','Ötektoid öncesi ferrit (1. çelik)')]}},a:['Perlit oranı (1. çelik)','Ötektoid öncesi ferrit (1. çelik)']},
{p:50,q:'2. çelikte ötektoid öncesi sementit ve perlit oranlarını, ayrıca toplam sementit fazı oranını bulunuz.',calc:V=>{const r=TC('fec',{C:V.C2});return {steps:r.steps,kpis:[KP(r,'Perlit','Perlit oranı (2. çelik)'),KP(r,'Ötektoid öncesi sementit','Ötektoid öncesi sementit (2. çelik)'),KP(r,'Sementit','Toplam sementit (2. çelik)')]}},a:['Perlit oranı (2. çelik)','Ötektoid öncesi sementit (2. çelik)','Toplam sementit (2. çelik)']}]});

/* ===== ÖLÇME TEKNİĞİ ===== */
ytu('belirsizlik',{t:'Dolaylı ölçümde belirsizlik: elektrik direncinden güç',sure:20,figH:120,
base:{V:24,uV:0.2,R:12,uR:0.1},
dig:{cols:[['V','Gerilim V [V]',[6,9,12,15,18,24,30,36,48,60]],['uV','Gerilim belirsizliği [V]',[0.05,0.1,0.1,0.15,0.2,0.2,0.25,0.3,0.4,0.5]],['R','Direnç R [Ω]',[4.7,6.8,8.2,10,12,15,18,22,27,33]]]},
qf:V=>`Bir rezistörün harcadığı güç P = V²/R bağıntısıyla dolaylı olarak ölçülecektir. Gerilim ${num_(V.V)} ± ${num_(V.uV)} V, direnç ${num_(V.R)} ± ${num_(V.uR)} Ω olarak ölçülmüştür (standart belirsizlikler, birbirinden bağımsız).`,
fig:(V,T)=>ykB(T,240,40,120,50,'R')+T(300,120,'P = V²/R','middle'),
giv:V=>[['Gerilim','V ± u_V',`${num_(V.V)} ± ${num_(V.uV)}`,'V'],['Direnç','R ± u_R',`${num_(V.R)} ± ${num_(V.uR)}`,'Ω']],
parts:(()=>{const S=V=>TC('belirsizlik',{fx:'V^2/R',vs:`V ${V.V} ${V.uV}; R ${V.R} ${V.uR}`});return [
{p:60,q:'Gücü ve birleşik standart belirsizliğini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps,kpis:[KP(r,'Sonuç, y','Güç, P'),KP(r,'Birleşik','Birleşik belirsizlik, u_c'),KP(r,'Bağıl','Bağıl belirsizlik')]}},a:['Güç, P','Birleşik belirsizlik, u_c','Bağıl belirsizlik']},
{p:40,q:'Hangi ölçümün toplam belirsizliğe katkısı daha büyüktür? %95 güven düzeyinde sonucu yazınız.',calc:V=>{const r=S(V),rw=r.table.rows;return {steps:[`Katkılar: V için %${rw[0][5]}, R için %${rw[1][5]} → ${nP(rw[0][5])>nP(rw[1][5])?'gerilim ölçümü iyileştirilmeli (V² nedeniyle bağıl hata iki katına çıkar)':'direnç ölçümü iyileştirilmeli'}`,`U = 2·u_c → P = ${nz(KP(r,'Sonuç, y')[1],5)} ± ${nz(2*KP(r,'Birleşik')[1],3)} W`],kpis:[['V katkısı',nP(rw[0][5]),'%',2],KP(r,'Genişletilmiş','Genişletilmiş belirsizlik (k = 2)')]}},a:['V katkısı','Genişletilmiş belirsizlik (k = 2)']}]})()});

/* ===== İSTATİSTİK ===== */
ytu('normal',{t:'Seri üretimde tolerans dışı parça oranı',sure:20,figH:150,
base:{mu:25.02,s:0.015,LT:24.98,UT:25.05},
dig:{cols:[['mu','Ortalama μ [mm]',[24.99,25,25.005,25.01,25.015,25.02,25.025,25.03,24.995,25.012]],['s','Standart sapma σ [mm]',[0.008,0.01,0.012,0.014,0.015,0.016,0.018,0.02,0.011,0.013]]]},
qf:V=>`Bir CNC tezgâhında işlenen milin çapı normal dağılıma uymakta olup ortalaması ${num_(V.mu)} mm, standart sapması ${num_(V.s)} mm’dir. Çap toleransı ${num_(V.LT)}–${num_(V.UT)} mm’dir.`,
fig:(V,T)=>{const P=[];for(let i=0;i<=80;i++){const z=-4+8*i/80;P.push([60+i*6,140-Math.exp(-z*z/2)*110])}return `<path d="${pathOf(P)}" fill="none" stroke="var(--co)" stroke-width="3"/><line x1="40" x2="560" y1="140" y2="140" stroke="var(--ink)"/>`},
giv:V=>[['Ortalama','μ',num_(V.mu),'mm'],['Standart sapma','σ',num_(V.s),'mm'],['Tolerans','ATS–ÜTS',`${num_(V.LT)}–${num_(V.UT)}`,'mm']],
parts:(()=>{const S=V=>TC('normal',{mu:V.mu,s:V.s,a:V.LT,b:V.UT,p:99});return [
{p:50,q:'Tolerans içinde kalan parça oranını ve milyonda hatalı parça sayısını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[MP(r,'Tolerans içi oran'),KP(r,'Aralık dışı','Milyonda hatalı (ppm)')]}},a:['Tolerans içi oran','Milyonda hatalı (ppm)']},
{p:50,q:'Proses yeterlilik indekslerini C_p ve C_pk’yı bulunuz ve yorumlayınız.',calc:V=>{const Cp=(V.UT-V.LT)/(6*V.s),Cpk=Math.min(V.UT-V.mu,V.mu-V.LT)/(3*V.s);return {steps:[`C_p = (ÜTS − ATS)/(6σ) = ${nz(V.UT-V.LT)}/(6·${num_(V.s)}) = ${fmt(Cp,3)}`,`C_pk = min(ÜTS − μ, μ − ATS)/(3σ) = ${fmt(Cpk,3)}`,Cpk>=1.33?'C_pk ≥ 1,33: proses yeterli':Cpk>=1?'1 ≤ C_pk < 1,33: sınırda':'C_pk < 1: proses yetersiz, ortalama merkeze alınmalı veya dağılım azaltılmalı'],kpis:[['Proses yeterliliği, C_p',Cp,'',3],['Merkezlenmiş yeterlilik, C_pk',Cpk,'',3]]}},a:['Proses yeterliliği, C_p','Merkezlenmiş yeterlilik, C_pk']}]})()});

/* ===== SONLU ELEMANLAR ===== */
ytu('fem1d',{t:'Kademeli çubukta sonlu elemanlar çözümü',sure:35,figH:150,
base:{E1:200,A1:800,L1:300,E2:70,A2:500,L2:400,F2:40,F3:-25},
dig:{cols:[['A1','1. eleman alanı A₁ [mm²]',[400,500,600,700,800,900,1000,450,650,750]],['F2','Ara düğüm yükü F₂ [kN]',[20,25,30,35,40,45,50,55,60,65]],['F3','Uç yük F₃ [kN]',[-10,-15,-20,-25,-30,10,15,20,25,30]]]},
qf:V=>`Sol ucu ankastre iki kademeli bir çubuğun 1. elemanı çelik (E = ${V.E1} GPa, A = ${V.A1} mm², L = ${V.L1} mm), 2. elemanı alüminyumdur (E = ${V.E2} GPa, A = ${V.A2} mm², L = ${V.L2} mm). Ara düğüme (2) ${V.F2} kN, uç düğüme (3) ${V.F3} kN eksenel kuvvet etki etmektedir (sağa pozitif).`,
fig:(V,T)=>`<path d="M40 40v80" stroke="var(--ink)" stroke-width="5"/>`+ykB(T,40,55,220,50,'1')+ykB(T,260,65,260,30,'2')+yAr(260,40,V.F2>0?320:200,40,'var(--hot)')+T(262,30,'F₂','middle')+yAr(520,80,V.F3>0?580:460,80,'var(--hot)')+T(522,60,'F₃','middle'),
giv:V=>[['1. eleman','E; A; L',`${V.E1} GPa; ${V.A1} mm²; ${V.L1} mm`,''],['2. eleman','E; A; L',`${V.E2} GPa; ${V.A2} mm²; ${V.L2} mm`,''],['Yükler','F₂; F₃',`${V.F2}; ${V.F3}`,'kN']],
parts:(()=>{const S=V=>TC('fem1d',{el:`${V.E1} ${V.A1} ${V.L1}; ${V.E2} ${V.A2} ${V.L2}`,fx:'1',ld:`2: ${V.F2}; 3: ${V.F3}`});return [
{p:35,q:'Eleman rijitlik matrislerini ve global rijitlik matrisini oluşturunuz.',calc:V=>{const r=S(V),K=r.table.rows;return {steps:r.steps.slice(0,2).concat([`K = [${K.map(z=>z.slice(1).join('  ')).join(' ; ')}] N/mm`]),kpis:[['K₁₁',nP(K[0][1]),'N/mm',0],['K₂₂',nP(K[1][2]),'N/mm',0],['K₃₃',nP(K[2][3]),'N/mm',0]]}},a:['K₁₁','K₂₂','K₃₃']},
{p:35,q:'Düğüm yer değiştirmelerini bulunuz.',calc:V=>{const r=S(V),m=r.steps[3].match(/u2 = ([^\s;]+) ; u3 = ([^\s]+)/);return {steps:r.steps.slice(2,4),kpis:[['u₂',nP(m[1]),'mm',5],['u₃',nP(m[2]),'mm',5]]}},a:['u₂','u₃']},
{p:30,q:'Eleman gerilmelerini ve mesnet tepkisini bulunuz.',calc:V=>{const r=S(V),m=r.steps[4].match(/σ1 = ([^\s;]+) ; σ2 = ([^\s]+)/);return {steps:r.steps.slice(4),kpis:[['σ₁',nP(m[1]),'MPa',2],['σ₂',nP(m[2]),'MPa',2],KP(r,'Düğüm 1','Mesnet tepkisi, R₁')]}},a:['σ₁','σ₂','Mesnet tepkisi, R₁']}]})()});

/* ===== FİZİK / KİMYA ===== */
ytu('egikatis',{t:'Uçurumdan eğik atış',sure:20,figH:170,
base:{v0:25,th:35,h0:40},
dig:{cols:[['v0','İlk hız v₀ [m/s]',[12,15,18,20,22,25,28,30,32,35]],['th','Atış açısı θ [°]',[20,25,30,35,40,45,50,55,15,60]],['h0','Uçurum yüksekliği h [m]',[10,15,20,25,30,40,50,60,8,35]]]},
qf:V=>`${V.h0} m yüksekliğindeki bir uçurumun kenarından bir taş, yatayla ${V.th}° açı yaparak ${V.v0} m/s hızla yukarı doğru atılıyor (g = 9,81 m/s², hava direnci ihmal).`,
fig:(V,T)=>`<path d="M40 60h100v110H40" fill="var(--l1)" stroke="var(--ink)" stroke-width="2"/><path d="M140 60Q260 -10 500 170" fill="none" stroke="var(--co)" stroke-width="2.5" stroke-dasharray="6 4"/><line x1="140" x2="580" y1="170" y2="170" stroke="var(--ink)" stroke-width="2"/>`+yDim(30,60,30,170,'h',-10,4)+T(500,160,'R = ?','middle'),
giv:V=>[['İlk hız','v₀',V.v0,'m/s'],['Açı','θ',V.th+'°',''],['Yükseklik','h',V.h0,'m']],
parts:(()=>{const S=V=>TC('egikatis',{v0:V.v0,th:V.th,h0:V.h0,g:9.81});return [
{p:40,q:'Taşın yerden en büyük yüksekliğini ve bu noktaya varış süresini bulunuz.',calc:V=>{const r=S(V);return {steps:[r.steps[0],r.steps[3]],kpis:[KP(r,'Maksimum yükseklik','En büyük yükseklik'),KP(r,'Tepe','Tepe noktası süresi')]}},a:['En büyük yükseklik','Tepe noktası süresi']},
{p:60,q:'Taşın havada kalma süresini, yatay menzilini ve yere çarpma hızını bulunuz.',calc:V=>{const r=S(V);return {steps:[r.steps[1],r.steps[2],r.steps[4]],kpis:[KP(r,'Uçuş süresi','Uçuş süresi'),MP(r,'Menzil'),KP(r,'Çarpma hızı','Çarpma hızı')]}},a:['Uçuş süresi','Menzil','Çarpma hızı']}]})()});

ytu('yanma',{t:'Propan yakıtlı kazanda yanma hesabı',sure:25,figH:140,
base:{ex:30,m:12},
dig:{cols:[['ex','Hava fazlalığı [%]',[5,10,15,20,25,30,35,40,50,60]],['m','Yakıt debisi [kg/h]',[5,8,10,12,15,18,20,25,30,40]]]},
qf:V=>`Bir kazanda propan (C₃H₈) %${V.ex} hava fazlalığıyla tam olarak yakılmaktadır. Yakıt debisi ${V.m} kg/h’tir; yanma 1 atm basınçta gerçekleşmektedir.`,
fig:(V,T)=>ykB(T,220,40,160,70,'Kazan')+yAr(120,60,214,60,'var(--hot)')+T(110,56,'C₃H₈','end')+yAr(120,95,214,95,'var(--co)')+T(110,99,'hava','end')+yAr(386,75,480,75,'var(--ink)')+T(490,79,'ürünler','start'),
giv:V=>[['Yakıt','','C₃H₈',''],['Hava fazlalığı','','%'+V.ex,''],['Yakıt debisi','ṁ_y',V.m,'kg/h']],
parts:(()=>{const S=V=>TC('yanma',{yk:'Propan (C₃H₈)',ex:V.ex,P:101.325});return [
{p:40,q:'Yanma denklemini denkleştiriniz ve hava-yakıt oranını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,4),kpis:[MP(r,'Hava-yakıt oranı'),KP(r,'Stokiyometrik','Stokiyometrik hava-yakıt oranı')]}},a:['Hava-yakıt oranı','Stokiyometrik hava-yakıt oranı']},
{p:30,q:'Kazana verilmesi gereken hava debisini bulunuz.',calc:V=>{const r=S(V);return {steps:[`ṁ_hava = AF·ṁ_y = ${fmt(r.main[1],3)}·${V.m} = ${fmt(r.main[1]*V.m,2)} kg/h`],kpis:[['Hava debisi',r.main[1]*V.m,'kg/h',2]]}},a:['Hava debisi']},
{p:30,q:'Ürünlerin kuru bazda CO₂ oranını ve çiğ noktası sıcaklığını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4),kpis:[KP(r,'Egzozda CO₂','Kuru bazda CO₂'),KP(r,'Çiğ noktası','Çiğ noktası')]}},a:['Kuru bazda CO₂','Çiğ noktası']}]})()});

/* ===== TİTREŞİM / KONTROL ===== */
ytu('zorlanmis',{t:'Dengesiz kütleli makinenin titreşim izolasyonu',sure:35,figH:190,
base:{m:200,k:400,z:0.06,me:40,n:1450},
dig:{cols:[['m','Makine kütlesi m [kg]',[100,120,150,180,200,250,300,350,400,450]],['k','Takoz toplam rijitliği k [kN/m]',[150,200,250,300,400,500,600,700,800,1000]],['n','Çalışma devri n [d/dk]',[960,1000,1200,1450,1500,1800,2000,2400,2800,2900]]]},
qf:V=>`Kütlesi ${V.m} kg olan bir makine, toplam rijitliği ${V.k} kN/m olan dört kauçuk takoz üzerine oturtulmuştur; sönüm oranı ζ = ${num_(V.z)}’dir. Makinenin rotorunda ${V.me} kg·mm dengesizlik bulunmakta ve makine ${V.n} d/dk’da çalışmaktadır.`,
fig:(V,T)=>ykB(T,200,40,200,70,'m')+[230,370].map(x=>`<path d="M${x} 110l-10 8 20 8-20 8 20 8-10 8v30" fill="none" stroke="var(--ink)" stroke-width="2"/>`).join('')+`<line x1="160" x2="440" y1="180" y2="180" stroke="var(--ink)" stroke-width="3"/><circle cx="352" cy="75" r="18" fill="none" stroke="var(--hot)" stroke-width="2"/>`+T(352,80,'me','middle'),
giv:V=>[['Kütle','m',V.m,'kg'],['Rijitlik','k',V.k,'kN/m'],['Sönüm oranı','ζ',num_(V.z),''],['Dengesizlik','m·e',V.me,'kg·mm'],['Devir','n',V.n,'d/dk']],
parts:(()=>{const S=V=>TC('zorlanmis',{m:V.m,k:V.k,z:V.z,tp:'Dengesiz kütle (m·e·ω²)',me:V.me,n:V.n});return [
{p:30,q:'Sistemin doğal frekansını ve frekans oranını bulunuz.',calc:V=>{const r=S(V);return {steps:[r.steps[0]],kpis:[KP(r,'Doğal frekans','Doğal frekans'),KP(r,'Frekans oranı','Frekans oranı, r')]}},a:['Doğal frekans','Frekans oranı, r']},
{p:35,q:'Makinenin kararlı durumdaki titreşim genliğini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(1,4),kpis:[MP(r,'Titreşim genliği'),KP(r,'Kuvvet genliği','Dengesizlik kuvveti')]}},a:['Titreşim genliği','Dengesizlik kuvveti']},
{p:35,q:'Zemine iletilen kuvveti ve izolasyon verimini bulunuz; takozlar uygun mu?',calc:V=>{const r=S(V),TR=KP(r,'İletkenlik')[1];return {steps:[r.steps[4],TR<1?`TR < 1: izolasyon verimi %${fmt((1-TR)*100,1)}`:'TR > 1: takozlar kuvveti büyütüyor, daha yumuşak takoz seçilmeli (r > √2)'],kpis:[KP(r,'Zemine iletilen','Zemine iletilen kuvvet'),KP(r,'İletkenlik','İletkenlik, TR')]}},a:['Zemine iletilen kuvvet','İletkenlik, TR']}]})()});

ytu('ikinciderece',{t:'Konum kontrol sisteminde kazanç seçimi',sure:30,figH:150,
base:{K:6,tau:0.4},
dig:{cols:[['K','Kazanç K',[5,6,8,10,12,15,18,20,25,30]],['tau','Motor zaman sabiti τ [s]',[0.1,0.15,0.2,0.25,0.3,0.4,0.5,0.6,0.8,1]]]},
qf:V=>`Bir DC motorlu konum kontrol sisteminin açık çevrim transfer fonksiyonu G(s) = ${V.K}/[s(${num_(V.tau)}s + 1)] olup birim geri beslemeyle kapatılmıştır. Sisteme birim basamak giriş uygulanmaktadır.`,
fig:(V,T)=>`<circle cx="120" cy="70" r="14" fill="none" stroke="var(--ink)" stroke-width="2"/>`+ykB(T,200,45,200,50,'K/[s(τs+1)]')+yAr(40,70,104,70,'var(--ink)')+yAr(134,70,198,70,'var(--ink)')+yAr(400,70,540,70,'var(--ink)')+`<path d="M470 70v60H120v-46" fill="none" stroke="var(--ink)" stroke-width="2"/>`+T(110,62,'+','end')+T(126,100,'−','start'),
giv:V=>[['Kazanç','K',V.K,''],['Zaman sabiti','τ',num_(V.tau),'s']],
parts:(()=>{const S=V=>TC('ikinciderece',{md:'K/[s(τs+1)] birim geri besleme',K:V.K,tau:V.tau});return [
{p:30,q:'Kapalı çevrim transfer fonksiyonunu yazınız; ωₙ ve ζ değerlerini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KP(r,'ωₙ','Doğal frekans, ωₙ'),KP(r,'ζ','Sönüm oranı, ζ')]}},a:['Doğal frekans, ωₙ','Sönüm oranı, ζ']},
{p:40,q:'Maksimum aşımı, tepe zamanını ve %2 yerleşme süresini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2),kpis:[MP(r,'Maksimum aşım'),KP(r,'Tepe','Tepe zamanı'),KP(r,'Yaklaşık t_s','Yerleşme süresi (yaklaşık)')]}},a:['Maksimum aşım','Tepe zamanı','Yerleşme süresi (yaklaşık)']},
{p:30,q:'Aşımın %5 olması için K ne olmalıdır?',calc:V=>{const z=-Math.log(0.05)/Math.sqrt(Math.PI**2+Math.log(0.05)**2),K=1/(4*z*z*V.tau);return {steps:[`M_p = %5 → ζ = −ln(0,05)/√(π² + ln²0,05) = ${fmt(z,4)}`,`ζ = 1/(2√(Kτ)) → K = 1/(4ζ²τ) = ${fmt(K,4)}`],kpis:[['Gerekli ζ',z,'',4],['Gerekli kazanç K',K,'',4]]}},a:['Gerekli ζ','Gerekli kazanç K']}]})()});

/* ===== TURBO / MOTOR / MAKDİN ===== */
ytu('pompaeuler',{t:'Santrifüj pompa çarkı: hız üçgenleri ve basma yüksekliği',sure:35,figH:170,
base:{D2:250,b2:16,be2:25,n:1450,Q:100},
dig:{cols:[['D2','Çark çapı D₂ [mm]',[180,200,220,240,250,260,280,300,320,350]],['be2','Kanat açısı β₂ [°]',[18,20,22,24,25,26,28,30,32,35]],['Q','Debi Q [m³/h]',[50,60,70,80,90,100,120,140,160,180]]]},
qf:V=>`Bir santrifüj pompanın çark çıkış çapı ${V.D2} mm, çıkış genişliği ${V.b2} mm, kanat çıkış açısı β₂ = ${V.be2}°’dir. Pompa ${V.n} d/dk’da ${V.Q} m³/h su basmaktadır. Girişte ön dönme yoktur. Kayma faktörü 0,85, hidrolik verim %82, toplam verim %72 alınacaktır.`,
fig:(V,T)=>`<circle cx="160" cy="90" r="70" fill="none" stroke="var(--co)" stroke-width="2.5"/><circle cx="160" cy="90" r="20" fill="none" stroke="var(--co)" stroke-width="2"/>`+[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;return `<path d="M${160+20*Math.cos(a)} ${90+20*Math.sin(a)}Q${160+50*Math.cos(a+0.3)} ${90+50*Math.sin(a+0.3)} ${160+70*Math.cos(a+0.7)} ${90+70*Math.sin(a+0.7)}" fill="none" stroke="var(--hot)" stroke-width="2"/>`}).join('')+T(380,60,'u₂, c₂, w₂ = ?','middle'),
giv:V=>[['Çark','D₂; b₂',`${V.D2}; ${V.b2}`,'mm'],['Kanat açısı','β₂',V.be2+'°',''],['İşletme','n; Q',`${V.n} d/dk; ${V.Q} m³/h`,'']],
parts:(()=>{const S=V=>TC('pompaeuler',{D2:V.D2,b2:V.b2,be2:V.be2,n:V.n,Q:V.Q,sf:0.85,eh:82,et:72,rho:998});return [
{p:40,q:'Çıkış hız üçgenini çiziniz; u₂, c_m2 ve c_u2 hızlarını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[KP(r,'Çevresel','u₂'),KP(r,'Meridyen','c_m2'),KP(r,'Mutlak hızın','c_u2')]}},a:['u₂','c_m2','c_u2']},
{p:35,q:'Euler denklemiyle teorik basma yüksekliğini ve gerçek basma yüksekliğini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3,5),kpis:[KP(r,'Teorik','H_{th∞}'),MP(r,'Gerçek basma yüksekliği')]}},a:['H_{th∞}','Gerçek basma yüksekliği']},
{p:25,q:'Pompanın mil gücünü bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(5),kpis:[KP(r,'Mil','Mil gücü')]}},a:['Mil gücü']}]})()});

ytu('motorperf',{t:'Dört zamanlı motor test sonuçlarının değerlendirilmesi',sure:30,figH:150,
base:{D:80,s:86,z:4,n:3000,T:140,B:13,ma:190},
dig:{cols:[['n','Devir n [d/dk]',[1500,2000,2500,3000,3500,4000,4500,5000,5500,6000]],['T','Moment T [N·m]',[110,120,130,140,145,150,155,160,150,135]],['B','Yakıt tüketimi B [kg/h]',[6,8,10,13,15,17,19,22,25,27]]]},
qf:V=>`Dört silindirli, dört zamanlı bir benzinli motorun silindir çapı ${V.D} mm, stroku ${V.s} mm’dir. Test standında ${V.n} d/dk’da ${V.T} N·m moment ölçülmüş; bu şartta yakıt tüketimi ${V.B} kg/h, hava tüketimi ${Math.round(V.B*14.7*1.0)} kg/h’tir (H_u = 43 MJ/kg, ρ_hava = 1,184 kg/m³).`,
fig:(V,T)=>ykB(T,240,30,120,100,'')+ykB(T,250,70,100,30,'piston')+yDim(240,150,360,150,'D',0,10),
giv:V=>[['Geometri','D; s; z',`${V.D} mm; ${V.s} mm; ${V.z}`,''],['Devir; moment','n; T',`${V.n}; ${V.T}`,'d/dk; N·m'],['Tüketimler','B; ṁ_hava',`${V.B}; ${Math.round(V.B*14.7)}`,'kg/h']],
parts:(()=>{const S=V=>TC('motorperf',{D:V.D,s:V.s,z:V.z,eps:10,tz:'4 zamanlı',n:V.n,T:V.T,B:V.B,Hu:43,ma:Math.round(V.B*14.7),AF:14.7,rho:1.184});return [
{p:35,q:'Strok hacmini, efektif gücü ve ortalama efektif basıncı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[KP(r,'Strok hacmi','Strok hacmi'),MP(r,'Efektif güç'),KP(r,'Ortalama efektif','Ortalama efektif basınç')]}},a:['Strok hacmi','Efektif güç','Ortalama efektif basınç']},
{p:35,q:'Özgül yakıt tüketimini ve efektif verimi bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3,5),kpis:[KP(r,'Özgül','Özgül yakıt tüketimi'),KP(r,'Efektif verim','Efektif verim')]}},a:['Özgül yakıt tüketimi','Efektif verim']},
{p:30,q:'Hacimsel verimi ve ortalama piston hızını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(5,6),kpis:[KP(r,'Hacimsel','Hacimsel verim'),KP(r,'Ortalama piston','Ortalama piston hızı')]}},a:['Hacimsel verim','Ortalama piston hızı']}]})()});

ytu('krankbiyel',{t:'Krank-biyel mekanizmasında piston hızı, ivmesi ve atalet kuvveti',sure:30,figH:170,
base:{r:40,l:140,n:3600,th:45,m:0.6},
dig:{cols:[['r','Krank yarıçapı r [mm]',[30,35,40,42,45,48,50,55,38,44]],['n','Devir n [d/dk]',[1500,2000,2500,3000,3600,4000,4500,5000,5500,6000]],['th','Krank açısı θ [°]',[30,40,45,50,60,70,90,120,135,150]]]},
qf:V=>`Bir motorun krank yarıçapı ${V.r} mm, biyel boyu ${V.l} mm’dir. Krank mili ${V.n} d/dk sabit hızla dönmektedir. Öteleme yapan kütle (piston + biyel payı) ${num_(V.m)} kg’dır.`,
fig:(V,T)=>{const a=V.th*Math.PI/180,cx=300,cy=150,R=40,xb=cx+R*Math.sin(a),yb=cy-R*Math.cos(a),yp=cy-R*Math.cos(a)-Math.sqrt(140**2-(R*Math.sin(a))**2);return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--mut)" stroke-dasharray="4 3"/><line x1="${cx}" y1="${cy}" x2="${xb}" y2="${yb}" stroke="var(--co)" stroke-width="4"/><line x1="${xb}" y1="${yb}" x2="${cx}" y2="${yp}" stroke="var(--hot)" stroke-width="4"/>`+ykB(T,cx-22,yp-24,44,24,'')+T(cx+50,cy-10,'θ','start')},
giv:V=>[['Krank; biyel','r; l',`${V.r}; ${V.l}`,'mm'],['Devir','n',V.n,'d/dk'],['Krank açısı','θ',V.th+'°',''],['Kütle','m',num_(V.m),'kg']],
parts:(()=>{const S=V=>TC('krankbiyel',{r:V.r,l:V.l,n:V.n,th:V.th,m:V.m});return [
{p:50,q:'Verilen krank açısında piston yolunu, hızını ve ivmesini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,4),kpis:[KP(r,'Piston yolu','Piston yolu'),MP(r,'Piston hızı'),KP(r,'Piston ivmesi','Piston ivmesi')]}},a:['Piston yolu','Piston hızı','Piston ivmesi']},
{p:50,q:'Üst ölü noktadaki ivmeyi ve atalet kuvvetini, ayrıca ortalama piston hızını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4),kpis:[KP(r,'ÜÖN’de ivme','ÜÖN ivmesi'),KP(r,'ÜÖN atalet','ÜÖN atalet kuvveti'),KP(r,'Ortalama piston','Ortalama piston hızı')]}},a:['ÜÖN ivmesi','ÜÖN atalet kuvveti','Ortalama piston hızı']}]})()});

/* ===== YENİLENEBİLİR / TAŞIT / SOĞUTMA ===== */
ytu('ruzgar',{t:'Rüzgâr türbini gücü ve yıllık üretim',sure:25,figH:160,
base:{D:80,hh:80,v1:6,h1:10,Cp:0.42,cf:32},
dig:{cols:[['D','Rotor çapı D [m]',[40,50,60,70,80,90,100,110,120,130]],['v1','10 m’de rüzgâr hızı [m/s]',[4,4.5,5,5.5,6,6.5,7,7.5,8,8.5]],['hh','Göbek yüksekliği [m]',[50,60,70,80,90,100,110,120,85,95]]]},
qf:V=>`Bir rüzgâr ölçüm direğinde 10 m yükseklikte ortalama rüzgâr hızı ${num_(V.v1)} m/s ölçülmüştür (açık arazi, α = 0,14). Rotor çapı ${V.D} m, göbek yüksekliği ${V.hh} m olan türbinin güç katsayısı ${num_(V.Cp)}’dir. Hava sıcaklığı 15 °C, anma gücü 2500 kW, kapasite faktörü %${V.cf}’dir.`,
fig:(V,T)=>`<line x1="300" y1="70" x2="300" y2="200" stroke="var(--ink)" stroke-width="4"/><path d="M300 70L294 10h12zM300 70l52 30-6 8zM300 70l-52 30 6 8z" fill="var(--co)"/>`+yDim(340,70,340,200,'h',14,4),
giv:V=>[['Rotor çapı','D',V.D,'m'],['Göbek yüksekliği','h',V.hh,'m'],['Ölçülen hız (10 m)','v₁',num_(V.v1),'m/s'],['Güç katsayısı','C_p',num_(V.Cp),'']],
parts:(()=>{const S=V=>TC('ruzgar',{D:V.D,hh:V.hh,v1:V.v1,h1:10,al:0.14,T:15,Cp:V.Cp,Pr:2500,cf:V.cf});return [
{p:30,q:'Göbek yüksekliğindeki rüzgâr hızını bulunuz.',calc:V=>{const r=S(V);return {steps:[r.steps[0]],kpis:[KP(r,'Göbek','Göbek yüksekliğinde hız')]}},a:['Göbek yüksekliğinde hız']},
{p:40,q:'Rüzgârın taşıdığı gücü, Betz sınırını ve türbinin üreteceği gücü bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(1,5),kpis:[KP(r,'Rüzgârdaki','Rüzgârdaki güç'),KP(r,'Betz','Betz sınırı'),MP(r,'Türbin gücü')]}},a:['Rüzgârdaki güç','Betz sınırı','Türbin gücü']},
{p:30,q:'Yıllık enerji üretimini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(5),kpis:[KP(r,'Yıllık','Yıllık üretim')]}},a:['Yıllık üretim']}]})()});

ytu('sogukoda',{t:'Meyve-sebze soğuk odası yük hesabı',sure:30,figH:150,
base:{L:8,W:5,H:3.5,mu:4000,tg:28},
dig:{cols:[['L','Oda uzunluğu [m]',[4,5,6,7,8,9,10,12,6.5,7.5]],['mu','Günlük ürün [kg/gün]',[1000,1500,2000,2500,3000,3500,4000,5000,6000,8000]],['tg','Ürün giriş sıcaklığı [°C]',[18,20,22,24,25,26,28,30,32,35]]]},
qf:V=>`İç ölçüleri ${num_(V.L)} m × ${V.W} m × ${num_(V.H)} m olan bir soğuk oda +2 °C’de tutulacaktır. Dış ortam 35 °C’dir. Duvar, tavan ve taban 100 mm poliüretan (k = 0,022 W/m·K) panelden yapılacaktır. Odaya günde ${V.mu} kg ürün ${V.tg} °C’de girmektedir (c_p = 3,6 kJ/kg·K). Günlük hava değişimi 8, iç kazançlar 800 W, emniyet payı %10, kompresör günde 18 saat çalışacaktır.`,
fig:(V,T)=>ykB(T,200,30,200,100,'+2 °C')+T(450,80,'35 °C','start'),
giv:V=>[['Oda','L × W × H',`${num_(V.L)} × ${V.W} × ${num_(V.H)}`,'m'],['Ürün','ṁ; T_g',`${V.mu} kg/gün; ${V.tg} °C`,''],['Panel','',`100 mm PUR`,'']],
parts:(()=>{const S=V=>TC('sogukoda',{L:V.L,W:V.W,H:V.H,ti:2,to:35,dk:100,kk:0.022,mu:V.mu,tg:V.tg,cp1:3.6,tf:-1,hf:250,cp2:1.9,sl:20,ach:8,ic:800,cs:18,sf:10});return [
{p:30,q:'Panellerden iletimle günlük ısı kazancını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KP(r,'Panel U','Panel U değeri'),KP(r,'Duvar','İletim yükü')]}},a:['Panel U değeri','İletim yükü']},
{p:30,q:'Ürün soğutma ve hava değişimi yüklerini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2,4),kpis:[KP(r,'Ürün soğutma','Ürün yükü'),KP(r,'Hava değişimi','Hava değişimi yükü')]}},a:['Ürün yükü','Hava değişimi yükü']},
{p:40,q:'Toplam günlük yükü ve evaporatör kapasitesini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4),kpis:[KP(r,'Toplam günlük','Toplam günlük yük'),MP(r,'Evaporatör kapasitesi')]}},a:['Toplam günlük yük','Evaporatör kapasitesi']}]})()});

/* ===== AKIŞKANLAR / ISI / TERMO / MUKAVEMET / MAKEL ek soruları ===== */
ytu('venturi',{t:'Venturimetre ile su debisi ölçümü',sure:25,figH:170,
base:{D:150,d:75,h:180},
dig:{cols:[['D','Boru çapı D [mm]',[80,100,120,150,180,200,250,300,125,160]],['d','Boğaz çapı d [mm]',[40,50,60,75,90,100,125,150,62,80]],['h','Cıva farkı h [mm]',[60,80,100,120,150,180,200,250,300,350]]]},
qf:V=>`Çapı ${V.D} mm olan yatay bir su borusuna boğaz çapı ${V.d} mm olan bir venturimetre (C_d = 0,98) yerleştirilmiştir. Giriş ve boğaz arasına bağlanan cıvalı diferansiyel manometrede ${V.h} mm seviye farkı okunmaktadır (ρ_su = 998, ρ_civa = 13 600 kg/m³).`,
fig:(V,T)=>`<path d="M40 50h140l60 30 60-30h200M40 130h140l60-30 60 30h200" fill="none" stroke="var(--co)" stroke-width="3"/><path d="M120 130v40h120v-70" fill="none" stroke="var(--hot)" stroke-width="2"/>`+T(180,190,`h = ${V.h} mm`,'middle'),
giv:V=>[['Çaplar','D; d',`${V.D}; ${V.d}`,'mm'],['Manometre','h',V.h,'mm Hg'],['Boşalma katsayısı','C_d','0,98','']],
parts:(()=>{const S=V=>TC('venturi',{tp:'Venturi (C_d ≈ 0,98)',D:V.D,d:V.d,gs:'Manometre okuması',h:V.h,rm:13600,rho:998});return [
{p:30,q:'Manometre okumasından basınç farkını bulunuz.',calc:V=>{const r=S(V);return {steps:[r.steps[0]],kpis:[KP(r,'Basınç farkı','Basınç farkı')]}},a:['Basınç farkı']},
{p:70,q:'Debiyi ve borudaki ortalama hızı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(1,3),kpis:[MP(r,'Debi'),KP(r,'Boru hızı','Boru hızı'),KP(r,'Boğaz hızı','Boğaz hızı')]}},a:['Debi','Boru hızı','Boğaz hızı']}]})()});

ytu('toplu',{t:'Su verme öncesi çelik bilyenin soğuması (toplu kapasite)',sure:25,figH:150,
base:{D:20,h:40,Ti:850,Tinf:30,Th:200},
dig:{cols:[['D','Bilye çapı D [mm]',[6,8,10,12,15,18,20,22,25,30]],['h','Taşınım h [W/m²K]',[20,25,30,35,40,45,50,60,70,80]],['Ti','Başlangıç sıcaklığı [°C]',[600,650,700,750,800,850,900,950,1000,550]]]},
qf:V=>`Çapı ${V.D} mm olan çelik bilyeler (ρ = 7850 kg/m³, c = 460 J/kg·K, k = 45 W/m·K) ${V.Ti} °C’den ${V.Tinf} °C’deki havada soğutulmaktadır. Ortalama taşınım katsayısı ${V.h} W/m²·K’dir.`,
fig:(V,T)=>`<circle cx="300" cy="80" r="40" fill="var(--hot)" opacity=".75"/>`+[220,380].map(x=>`<path d="M${x} 50c-8 12 8 20 0 32s8 20 0 32" fill="none" stroke="var(--co)" stroke-width="2"/>`).join('')+T(300,150,`T_∞ = ${V.Tinf} °C`,'middle'),
giv:V=>[['Çap','D',V.D,'mm'],['Malzeme','ρ; c; k','7850; 460; 45',''],['Taşınım','h',V.h,'W/m²K'],['Sıcaklıklar','T_i; T_∞',`${V.Ti}; ${V.Tinf}`,'°C']],
parts:(()=>{const S=V=>TC('toplu',{sh:'Küre',D:V.D,rho:7850,cp:460,k:45,h:V.h,Ti:V.Ti,Tinf:V.Tinf,t:60,Th:V.Th});return [
{p:30,q:'Biot sayısını hesaplayarak toplu kapasite yönteminin uygulanabilirliğini gösteriniz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KP(r,'Biot','Biot sayısı')]}},a:['Biot sayısı']},
{p:40,q:'Bilyenin 200 °C’ye soğuması için geçen süreyi bulunuz.',calc:V=>{const r=S(V);return {steps:[r.steps[2],r.steps[4]],kpis:[KP(r,'Zaman sabiti','Zaman sabiti'),KP(r,'Hedefe','Soğuma süresi')]}},a:['Zaman sabiti','Soğuma süresi']},
{p:30,q:'İlk 1 dakikada bilyenin sıcaklığını ve kaybettiği ısıyı bulunuz.',calc:V=>{const r=S(V);return {steps:[r.steps[3],r.steps[5]],kpis:[MP(r,'60 s sonra sıcaklık'),KP(r,'60 s','Kaybedilen ısı')]}},a:['60 s sonra sıcaklık','Kaybedilen ısı']}]})()});

ytu('akisli',{t:'Gaz türbini kompresörü ve türbini (izentropik verim)',sure:30,figH:150,
base:{rp:8,T1:20,T3:1100,ec:84,et:88,m:5},
dig:{cols:[['rp','Basınç oranı',[5,6,7,8,9,10,11,12,14,16]],['T3','Türbin giriş sıcaklığı [°C]',[800,850,900,950,1000,1050,1100,1150,1200,1250]],['m','Hava debisi [kg/s]',[2,3,4,5,6,8,10,12,15,20]]]},
qf:V=>`Bir gaz türbininde hava kompresöre 100 kPa ve ${V.T1} °C’de girip ${V.rp} basınç oranıyla sıkıştırılıyor (η_K = %${V.ec}). Türbine ${V.T3} °C’de giren gazlar 100 kPa’ya genişliyor (η_T = %${V.et}). Debi ${V.m} kg/s’dir; çalışma akışkanı sabit özgül ısılı hava kabul edilecektir.`,
fig:(V,T)=>`<path d="M80 40l100 20v60l-100 20zM420 60l100-20v100l-100-20z" fill="none" stroke="var(--co)" stroke-width="2.5"/>`+ykB(T,250,60,100,60,'Yanma')+T(130,160,'K','middle')+T(470,160,'T','middle'),
giv:V=>[['Basınç oranı','r_p',V.rp,''],['Sıcaklıklar','T₁; T₃',`${V.T1}; ${V.T3}`,'°C'],['Verimler','η_K; η_T',`%${V.ec}; %${V.et}`,''],['Debi','ṁ',V.m,'kg/s']],
parts:(()=>{const K=V=>TC('akisli',{dv:'Kompresör',gz:'Hava',eta:V.ec,m:V.m,P1:100,T1:V.T1,P2:100*V.rp}),Tt=V=>TC('akisli',{dv:'Türbin',gz:'Hava',eta:V.et,m:V.m,P1:100*V.rp,T1:V.T3,P2:100});return [
{p:35,q:'Kompresör çıkış sıcaklığını ve kompresör gücünü bulunuz.',calc:V=>{const r=K(V);return {steps:r.steps,kpis:[KP(r,'Gerçek çıkış','Kompresör çıkış sıcaklığı'),KP(r,'Güç','Kompresör gücü')]}},a:['Kompresör çıkış sıcaklığı','Kompresör gücü']},
{p:35,q:'Türbin çıkış sıcaklığını ve türbin gücünü bulunuz.',calc:V=>{const r=Tt(V);return {steps:r.steps,kpis:[KP(r,'Gerçek çıkış','Türbin çıkış sıcaklığı'),KP(r,'Güç','Türbin gücü')]}},a:['Türbin çıkış sıcaklığı','Türbin gücü']},
{p:30,q:'Net gücü ve geri iş oranını bulunuz.',calc:V=>{const k=KP(K(V),'Güç')[1],t=KP(Tt(V),'Güç')[1];return {steps:[`Ẇ_net = Ẇ_T − Ẇ_K = ${fmt(t,2)} − ${fmt(k,2)} = ${fmt(t-k,2)} kW`,`Geri iş oranı = Ẇ_K/Ẇ_T = ${fmt(k/t,4)}`],kpis:[['Net güç',t-k,'kW',2],['Geri iş oranı',k/t,'',4]]}},a:['Net güç','Geri iş oranı']}]})()});

ytu('burulma',{t:'Güç ileten içi boş milin burulma hesabı',sure:25,figH:140,
base:{P:60,n:400,D:60,d:40,L:1500,ta:50},
dig:{cols:[['P','Güç P [kW]',[20,30,40,50,60,75,90,110,132,160]],['n','Devir n [d/dk]',[200,250,300,350,400,500,600,750,1000,1200]],['D','Dış çap D [mm]',[40,45,50,55,60,65,70,75,80,90]]]},
qf:V=>`Dış çapı ${V.D} mm, iç çapı ${Math.round(V.D*2/3)} mm ve boyu ${V.L} mm olan içi boş çelik bir mil (G = 80 GPa), ${V.n} d/dk’da ${V.P} kW güç iletmektedir. Emniyet kayma gerilmesi ${V.ta} MPa’dır.`,
fig:(V,T)=>`<rect x="80" y="46" width="440" height="56" fill="var(--l1)" stroke="var(--co)" stroke-width="2.5"/><rect x="80" y="58" width="440" height="32" fill="var(--bg)" stroke="var(--co)" stroke-width="1.5" stroke-dasharray="7 5"/><path d="M62 50c-16 14-16 34 0 48M538 98c16-14 16-34 0-48" fill="none" stroke="var(--hot)" stroke-width="2.5"/>`+yHd(62,98,.75,'var(--hot)')+yHd(538,50,-2.4,'var(--hot)')+T(40,79,'T','end',1)+T(560,79,'T','start',1)+T(300,79,'içi boş')+yDim(80,120,520,120,'L',0,14),
giv:V=>[['Çaplar','D; d',`${V.D}; ${Math.round(V.D*2/3)}`,'mm'],['Boy','L',V.L,'mm'],['Güç; devir','P; n',`${V.P} kW; ${V.n} d/dk`,''],['Emniyet','τ_em',V.ta,'MPa']],
parts:(()=>{const S=V=>TC('burulma',{D:V.D,d:Math.round(V.D*2/3),L:V.L,G:80,gs:'Güç ve devir',P:V.P,n:V.n,ta:V.ta});return [
{p:40,q:'Burulma momentini ve en büyük kayma gerilmesini bulunuz; mil yeterli mi?',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[KP(r,'Burulma momenti','Burulma momenti'),MP(r,'En büyük kayma gerilmesi')]}},a:['Burulma momenti','En büyük kayma gerilmesi']},
{p:30,q:'Milin toplam burulma açısını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3,4),kpis:[KP(r,'Toplam','Toplam burulma açısı'),KP(r,'Birim','Birim burulma açısı')]}},a:['Toplam burulma açısı','Birim burulma açısı']},
{p:30,q:'Aynı d/D oranıyla emniyet gerilmesini tam sağlayan dış çapı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4),kpis:[KP(r,'Gerekli','Gerekli dış çap')]}},a:['Gerekli dış çap']}]})()});

ytu('kayis',{t:'Elektrik motorundan V kayışla güç iletimi',sure:30,figH:150,
base:{P:11,n1:1460,d1:150,d2:375,C:700},
dig:{cols:[['P','Güç P [kW]',[4,5.5,7.5,11,15,18.5,22,30,37,45]],['d1','Küçük kasnak d₁ [mm]',[100,112,125,140,150,160,180,200,224,250]],['C','Eksen mesafesi C [mm]',[450,500,550,600,650,700,750,800,900,1000]]]},
qf:V=>`${V.n1} d/dk’da dönen ${V.P} kW gücünde bir elektrik motoru, V kayışlarla bir fana güç iletecektir. Küçük kasnak çapı ${V.d1} mm, büyük kasnak ${Math.round(V.d1*2.5)} mm, eksenler arası mesafe ${V.C} mm’dir. μ = 0,3, kanal açısı 38°, kayış birim kütlesi 0,19 kg/m, bir kayışın taşıyabileceği en büyük kuvvet 650 N, işletme faktörü 1,2’dir.`,
fig:(V,T)=>`<circle cx="150" cy="80" r="40" fill="none" stroke="var(--co)" stroke-width="3"/><circle cx="430" cy="80" r="70" fill="none" stroke="var(--co)" stroke-width="3"/><path d="M150 40L430 10M150 120L430 150" stroke="var(--hot)" stroke-width="2.5"/>`+yDim(150,140,430,140,'C',0,14),
giv:V=>[['Güç; devir','P; n₁',`${V.P} kW; ${V.n1} d/dk`,''],['Kasnaklar','d₁; d₂',`${V.d1}; ${Math.round(V.d1*2.5)}`,'mm'],['Eksen mesafesi','C',V.C,'mm']],
parts:(()=>{const S=V=>TC('kayis',{P:V.P,n1:V.n1,d1:V.d1,d2:Math.round(V.d1*2.5),C:V.C,cs:1.2,tp:'V kayış',mu:0.3,be:38,q:0.19,Tm:650});return [
{p:35,q:'Sarılma açısını ve kayış boyunu bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[KP(r,'Küçük kasnakta','Sarılma açısı'),KP(r,'Kayış boyu','Kayış boyu')]}},a:['Sarılma açısı','Kayış boyu']},
{p:40,q:'Kayış hızını, gergin ve gevşek kol kuvvetlerini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3,6),kpis:[KP(r,'Kayış hızı','Kayış hızı'),KP(r,'Gergin','Gergin kol kuvveti'),KP(r,'Gevşek','Gevşek kol kuvveti')]}},a:['Kayış hızı','Gergin kol kuvveti','Gevşek kol kuvveti']},
{p:25,q:'Gerekli kayış sayısını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(6),kpis:[MP(r,'Kayış sayısı')]}},a:['Kayış sayısı']}]})()});
