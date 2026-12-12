/* YTÜ sınav tarzı sorular – 2. sınıf: Termodinamik 1, Mukavemet 1, Statik, Dinamik (özgün sorular, yeni değerler) */
const KZ=(r,s,lab)=>{const k=[r.main,...r.kpis].find(k=>k[0].startsWith(s));if(!k)throw new Error('kpi: '+s);return [lab||k[0],k[1],k[2],k[3]]};

ytu('kapalisis',{t:'R-134a’nın politropik genişlemesi ve ikinci yasa',sure:30,figH:120,base:{},
dig:{cols:[['T1','Başlangıç sıcaklığı [°C]',[55,50,65,45,62,58,52,40,66,48]],['x1','Başlangıç kuruluğu',[0.4,0.6,0.45,0.55,0.35,0.42,0.65,0.6,0.3,0.45]],['T2','Son sıcaklık [°C]',[15,10,25,12,18,24,14,8,22,16]],['m','Kütle [kg]',[0.4,0.6,0.8,0.3,1,0.7,0.45,0.9,0.65,0.35]]]},
qf:V=>`Bir piston-silindir düzeneğinde ${V.T1} °C’de ve kuruluk derecesi ${V.x1} olan ${V.m} kg R-134a bulunmaktadır. R-134a içten tersinir politropik bir hal değişimiyle ${V.T2} °C’ye kadar genişlemekte ve son halde doymuş buhar olmaktadır. Isı alışverişi ${V.T1} °C’deki sabit sıcaklıklı bir kaynakla yapılmaktadır.`,
fig:(V,T)=>`<rect x="250" y="15" width="100" height="95" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="252" y="40" width="96" height="10" fill="var(--co)"/><line x1="300" y1="40" x2="300" y2="5" stroke="var(--co)" stroke-width="4"/>`+T(300,85,'R-134a'),
giv:V=>[['Kütle','m',V.m,'kg'],['1. hal','T₁; x₁',`${V.T1} °C; ${V.x1}`,''],['2. hal','T₂; x₂',`${V.T2} °C; 1`,''],['Kaynak','T_k',V.T1,'°C']],
parts:(()=>{const S=V=>TC('kapalisis',{fl:'R-134a',m:V.m,yol:'Politropik (n hallerden)',Tr:V.T1,k1:'T ve x',T1:V.T1,x1:V.x1,k2:'T ve x',T2:V.T2,x2:1});return [
{p:35,q:'İki haldeki basınç ve özgül hacimleri tablodan bularak politropik üssü hesaplayınız.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,4),kpis:[KZ(r,'Politropik üs')]}},a:['Politropik üs, n']},
{p:35,q:'Yapılan işi ve ısı transferini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3,5),kpis:[KZ(r,'Sınır işi'),MP(r,'Isı transferi')]}},a:['Sınır işi, W_b','Isı transferi']},
{p:30,q:'Toplam entropi üretimini hesaplayarak hal değişiminin ikinci yasaya uygunluğunu gösteriniz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(5),kpis:[KZ(r,'Toplam entropi')]}},a:['Toplam entropi üretimi, S_üret']}]})()});

ytu('kapalisis',{t:'Pistonlu silindirde sabit basınçta buharlaşma',sure:25,figH:120,base:{},
dig:{cols:[['P','Basınç [kPa]',[240,280,320,180,160,360,140,220,260,300]],['xs','Başlangıçta sıvı oranı',[0.8,0.7,0.6,0.85,0.65,0.9,0.72,0.82,0.6,0.68]],['m','Kütle [kg]',[0.3,0.25,0.4,0.5,0.15,0.35,0.45,0.28,0.32,0.22]]]},
qf:V=>`Bir pistonlu silindirde ${V.P} kPa basınçta ${V.m} kg R-134a bulunmaktadır. Başlangıçta akışkan kütlesinin %${Math.round(V.xs*100)}’i sıvı fazdadır. Silindirdeki akışkan tamamen doymuş buhar olana kadar sabit basınçta ısıtılmaktadır. Isı 30 °C’deki bir kaynaktan sağlanmaktadır.`,
fig:(V,T)=>`<rect x="250" y="15" width="100" height="95" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="252" y="30" width="96" height="10" fill="var(--co)"/><rect x="252" y="80" width="96" height="28" fill="var(--l2)"/>`+T(300,70,'buhar')+T(300,100,'sıvı'),
giv:V=>[['Basınç','P',V.P,'kPa'],['Kütle','m',V.m,'kg'],['Başlangıç kuruluğu','x₁',nz(1-V.xs),''],['Kaynak','T_k','30','°C']],
parts:(()=>{const S=V=>TC('kapalisis',{fl:'R-134a',m:V.m,yol:'Sabit basınç',Tr:30,k1:'P ve x',P1:V.P,x1:1-V.xs,k2:'P ve x',P2:V.P,x2:1});return [
{p:30,q:'Başlangıçtaki ve sondaki hacmi bulunuz.',calc:V=>{const r=S(V),a=sprop('R-134a','P ve x',V.P,0,1-V.xs),b=sprop('R-134a','P ve x',V.P,0,1);return {steps:r.steps.slice(0,3),kpis:[['Başlangıç hacmi',V.m*a.v*1000,'L',3],['Son hacim',V.m*b.v*1000,'L',3]]}},a:['Başlangıç hacmi','Son hacim']},
{p:40,q:'Yapılan sınır işini ve toplam ısı transferini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3,5),kpis:[KZ(r,'Sınır işi'),MP(r,'Isı transferi')]}},a:['Sınır işi, W_b','Isı transferi']},
{p:30,q:'Toplam entropi üretimini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(5),kpis:[KZ(r,'Toplam entropi')]}},a:['Toplam entropi üretimi, S_üret']}]})()});

ytu('eksenel',{t:'İki malzemeli çubukta eksenel yük ve eğik kaynak yüzeyi',sure:25,figH:110,base:{},
dig:{cols:[['P','Kuvvet P [kN]',[12,15,8,20,14,16,9,18,11,13]],['A1','A₁ [mm²]',[120,80,150,200,110,90,160,140,130,100]],['A2','A₂ [mm²]',[180,120,200,250,160,130,220,210,190,170]]]},
qf:V=>`Çelik (E₁ = 200 GPa) 1 çubuğu ile alüminyum alaşımı (E₂ = 70 GPa) 2 çubuğu birbirine kaynaklanmıştır. Her biri 0,4 m boyundaki çubuklardan oluşan sistem soldan ankastre, sağ ucuna yapıştırılmış rijit levhaya P = ${V.P} kN çekme kuvveti uygulanmaktadır. A₁ = ${V.A1} mm², A₂ = ${V.A2} mm²’dir. 2 çubuğundaki kaynak yüzeyi düşeyle 35° açı yapmaktadır.`,
fig:(V,T)=>`<line x1="130" y1="20" x2="130" y2="100" stroke="var(--ink)" stroke-width="5"/><rect x="132" y="45" width="150" height="30" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><rect x="282" y="40" width="150" height="40" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><line x1="350" y1="40" x2="366" y2="80" stroke="var(--hot)" stroke-width="2"/>`+T(207,65,'1')+T(330,65,'2')+`<line x1="432" y1="60" x2="480" y2="60" stroke="var(--hot)" stroke-width="3"/>`+T(485,64,'P','start'),
giv:V=>[['Kuvvet','P',V.P,'kN'],['Çubuk 1','E; A; L',`200 GPa; ${V.A1} mm²; 0,4 m`,''],['Çubuk 2','E; A; L',`70 GPa; ${V.A2} mm²; 0,4 m`,'']],
parts:(()=>{const S=V=>TC('eksenel',{seg:`400 ${V.A1} 200; 400 ${V.A2} 70`,P:`0 ${V.P}`,sag:'Serbest',gap:0,dT:0,al:12,ps:2,th:35});return [
{p:40,q:'Her çubuktaki eksenel kuvveti ve normal gerilmeyi bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[['σ₁',V.P*1000/V.A1,'MPa',3],['σ₂',V.P*1000/V.A2,'MPa',3]]}},a:['σ₁','σ₂']},
{p:30,q:'Toplam eksenel uzamayı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2,3),kpis:[MP(r,'Toplam uzama')]}},a:['Toplam uzama']},
{p:30,q:'2 çubuğundaki 35°’lik kaynak yüzeyinde normal ve kayma gerilmesini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3),kpis:[KZ(r,'Eğik kesitte σ','σ_θ'),KZ(r,'Eğik kesitte τ','τ_θ')]}},a:['σ_θ','τ_θ']}]})()});

ytu('eksenel',{t:'Boşluklu iki ucu tutulu kademeli çubuk',sure:25,figH:110,base:{},
dig:{cols:[['P','Kuvvet P [kN]',[50,60,45,55,35,65,70,30,80,48]],['gap','Boşluk [mm]',[0.05,0.15,0.08,0.12,0.02,0.2,0.1,0.04,0.25,0.06]]]},
qf:V=>`Çelik (E = 200 GPa) ABC çubuğu A ucundan ankastredir. AB parçası 300 mm boyunda ve 800 mm², BC parçası 200 mm boyunda ve 320 mm² kesitlidir. C ucuna P = ${V.P} kN eksenel çekme kuvveti uygulanmaktadır. C ucu ile sağdaki rijit duvar arasında yüksüz durumda ${V.gap} mm boşluk vardır.`,
fig:(V,T)=>`<line x1="140" y1="20" x2="140" y2="100" stroke="var(--ink)" stroke-width="5"/><rect x="142" y="35" width="150" height="50" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><rect x="292" y="48" width="135" height="24" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><line x1="440" y1="20" x2="440" y2="100" stroke="var(--ink)" stroke-width="5"/>`+T(217,62,'AB')+T(360,64,'BC'),
giv:V=>[['Kuvvet','P',V.P,'kN'],['AB','L; A','300 mm; 800 mm²',''],['BC','L; A','200 mm; 320 mm²',''],['Boşluk','Δ',V.gap,'mm']],
parts:(()=>{const S=V=>TC('eksenel',{seg:'300 800 200; 200 320 200',P:`0 ${V.P}`,sag:'Ankastre',gap:V.gap,dT:0,al:12,ps:2,th:0});return [
{p:40,q:'Boşluğun kapanıp kapanmadığını kontrol ediniz; kapanıyorsa duvardaki tepki kuvvetini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[KZ(r,'Sağ mesnet','Duvar tepkisi')]}},a:['Duvar tepkisi']},
{p:60,q:'Her parçadaki gerilmeyi ve C noktasının yer değiştirmesini bulunuz.',calc:V=>{const r=S(V),R=KZ(r,'Sağ mesnet')[1],N=(V.P-R)*1000;return {steps:r.steps.slice(-3,-1),kpis:[['σ_AB',N/800,'MPa',3],['σ_BC',N/320,'MPa',3],MP(r,'C noktası yer değiştirmesi')]}},a:['σ_AB','σ_BC','C noktası yer değiştirmesi']}]})()});

ytu('pimbag',{t:'Pimli bağlantı elemanında gerilmeler',sure:15,figH:100,base:{},
dig:{cols:[['P','Kuvvet P [kN]',[36,48,30,54,40,45,33,50,60,38]],['b','Genişlik b [mm]',[45,55,40,60,52,48,44,58,64,46]],['tem','Pimde τ [MPa]',[70,90,75,85,95,72,90,100,82,88]]]},
qf:V=>`Bir AB bağlantı elemanının genişliği b = ${V.b} mm, kalınlığı t = 8 mm’dir. Eleman uçlarındaki pimlerle P = ${V.P} kN çekme kuvveti iletmektedir. Pimler tek tesirli kesmeye çalışmaktadır ve her pimdeki kayma gerilmesi ${V.tem} MPa’dır.`,
fig:(V,T)=>`<rect x="180" y="45" width="240" height="30" rx="15" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><circle cx="200" cy="60" r="8" fill="var(--hot)"/><circle cx="400" cy="60" r="8" fill="var(--hot)"/>`+T(200,95,'A')+T(400,95,'B'),
giv:V=>[['Kuvvet','P',V.P,'kN'],['Eleman','b; t',`${V.b}; 8`,'mm'],['Pim kayma gerilmesi','τ',V.tem,'MPa']],
parts:(()=>{const S=V=>TC('pimbag',{P:V.P,b:V.b,t:8,ts:'Tek tesirli',hes:'Pim çapı (τ_em’den)',tem:V.tem});return [
{p:35,q:'Pimlerin çapını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[MP(r,'Pim çapı')]}},a:['Pim çapı']},
{p:65,q:'Bağlantı elemanındaki en büyük normal gerilmeyi ve yatak gerilmesini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2,4),kpis:[KZ(r,'Net kesitte'),KZ(r,'Yatak')]}},a:['Net kesitte en büyük normal gerilme','Yatak (ezilme) gerilmesi']}]})()});

ytu('kablo3b',{t:'Üç kabloyla asılı kasa',sure:20,figH:110,base:{},
dig:{cols:[['W','Kasa ağırlığı [kN]',[12,10,15,8,18,14,20,9,16,11]],['h','Asılma derinliği [m]',[6,5,7,4,8,6,5,7,6,4.5]]]},
qf:V=>`Ağırlığı ${V.W} kN olan bir kasa, tavana B(−3, −2, 0) m, C(4, −2, 0) m ve D(0, 3, 0) m noktalarından bağlanmış üç kabloyla A(0, 0, −${V.h}) m noktasında asılı olarak dengededir.`,
fig:(V,T)=>`<path d="M180 20L300 95M420 20L300 95M320 10L300 95" stroke="var(--co)" stroke-width="2.5" fill="none"/><rect x="285" y="95" width="30" height="22" fill="var(--hot)"/>`+T(175,18,'B','end')+T(425,18,'C','start')+T(326,10,'D','start'),
giv:V=>[['Ağırlık','W',V.W,'kN'],['A','',`(0, 0, −${V.h})`,'m'],['B; C; D','','(−3, −2, 0); (4, −2, 0); (0, 3, 0)','m']],
parts:(()=>{const S=V=>TC('kablo3b',{A:`0 0 -${V.h}`,B:'-3 -2 0',C:'4 -2 0',D:'0 3 0',W:V.W,Fe:'0 0 0'});return [
{p:40,q:'Kablo doğrultularındaki birim vektörleri yazınız ve denge denklemlerini kurunuz.',calc:V=>{const r=S(V);const u=[[-3,-2,V.h],[4,-2,V.h],[0,3,V.h]].map(a=>a[2]/Math.hypot(...a));return {steps:r.steps.slice(0,4),kpis:[['u_AB’nin z bileşeni',u[0],'',4],['u_AD’nin z bileşeni',u[2],'',4]]}},a:['u_AB’nin z bileşeni','u_AD’nin z bileşeni']},
{p:60,q:'Kablo kuvvetlerini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(-1),kpis:[KZ(r,'T_AB'),KZ(r,'T_AC'),KZ(r,'T_AD')]}},a:['T_AB','T_AC','T_AD']}]})()});

ytu('isenerji',{t:'Eğik düzlemde kayan blokun yaya çarpması',sure:20,figH:110,base:{},
dig:{cols:[['m','Kütle [kg]',[5,4,6,8,3,10,7,5,9,6]],['d','Yaya mesafe [m]',[2,1.5,3,2.5,1,2,3.5,1.8,2.2,4]],['k','Yay sabiti [N/m]',[2000,1500,2500,3000,1200,4000,3500,1800,2800,3200]]]},
qf:V=>`${V.m} kg kütleli bir blok, 30° eğimli düzlemde yayın ucundan ${V.d} m uzaktan 1 m/s hızla aşağı doğru harekete başlamaktadır. Blok ile düzlem arasındaki kinetik sürtünme katsayısı 0,2, düzleme paralel yayın sabiti ${V.k} N/m’dir (g = 9,81 m/s²).`,
fig:(V,T)=>`<path d="M150 110L450 20" stroke="var(--ink)" stroke-width="3"/><rect x="250" y="62" width="26" height="18" fill="var(--hot)" transform="rotate(-17 263 71)"/><path d="M380 46l8-12 8 8 8-12" stroke="var(--co)" stroke-width="2" fill="none"/>`,
giv:V=>[['Kütle','m',V.m,'kg'],['Mesafe; v₀','d; v₀',`${V.d} m; 1 m/s`,''],['Eğim; μ_k','θ; μ',`30°; 0,2`,''],['Yay','k',V.k,'N/m']],
parts:(()=>{const S=V=>TC('isenerji',{m:V.m,th:30,mu:0.2,d:V.d,v0:1,k:V.k,g:9.81});return [
{p:40,q:'Bloğun yaya çarptığı andaki hızını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KZ(r,'Yaya çarpma')]}},a:['Yaya çarpma hızı, v₁']},
{p:60,q:'Yayın en büyük sıkışmasını ve bu andaki yay kuvvetini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2,4),kpis:[MP(r,'Yayın en büyük sıkışması'),KZ(r,'Yaydaki en büyük')]}},a:['Yayın en büyük sıkışması','Yaydaki en büyük kuvvet']}]})()});
