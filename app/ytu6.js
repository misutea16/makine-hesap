/* YTÜ sınav tarzı sorular – 2. grup: soru olmayan araçların tamamlanması */
const Q2=(host,o)=>ytu(host,o);
const boxFig=(lbl)=>(V,T)=>ykB(T,200,40,200,70,lbl);

/* --- Teknik Resim --- */
Q2('puruz',{t:'Tornalanmış yüzeyin pürüzlülüğü ve ilerleme seçimi',sure:15,figH:130,base:{Ra:1.6,f:0.2,r:0.8},
dig:{cols:[['Ra','İstenen Ra [µm]',[0.4,0.8,1.6,3.2,6.3,0.8,1.6,3.2,1.6,0.8]],['r','Uç yarıçapı r [mm]',[0.4,0.8,1.2,0.4,0.8,1.2,1.6,0.8,0.4,1.6]],['f','Mevcut ilerleme f [mm/dev]',[0.1,0.12,0.15,0.18,0.2,0.22,0.25,0.3,0.08,0.1]]]},
qf:V=>`Bir milin yatak yüzeyi için teknik resimde Ra ${num_(V.Ra)} µm pürüzlülük istenmektedir. Tornalamada kesici uç yarıçapı ${num_(V.r)} mm, mevcut ilerleme ${num_(V.f)} mm/dev’dir.`,
fig:(V,T)=>`<path d="M60 80l12-20 12 26 12-22 12 24 12-20 12 26 12-22 12 24 12-20 12 26" fill="none" stroke="var(--co)" stroke-width="2.5"/>`+T(400,80,`Ra ${num_(V.Ra)} √`,'middle'),
giv:V=>[['İstenen','Ra',num_(V.Ra),'µm'],['Uç yarıçapı','r',num_(V.r),'mm'],['İlerleme','f',num_(V.f),'mm/dev']],
parts:(()=>{const S=V=>TC('puruz',{Ra:V.Ra,f:V.f,r:V.r});return [
{p:30,q:'İstenen pürüzlülüğün ISO N sınıfını belirtiniz.',calc:V=>{const r=S(V);return {steps:[r.steps[0]],kpis:[['Ra (sınıf değeri)',V.Ra,'µm',2]]}},a:['Ra (sınıf değeri)']},
{p:40,q:'Mevcut ilerlemeyle elde edilecek teorik Ra değerini bulunuz; istenen kalite sağlanıyor mu?',calc:V=>{const r=S(V);return {steps:[r.steps[1]],kpis:[KP(r,'Tornalamada teorik Ra','Teorik Ra')]}},a:['Teorik Ra']},
{p:30,q:'İstenen kaliteyi veren en büyük ilerlemeyi bulunuz.',calc:V=>{const r=S(V);return {steps:[r.steps[2]],kpis:[KP(r,'Bu Ra için','En büyük ilerleme')]}},a:['En büyük ilerleme']}]})()});

/* --- İSG --- */
Q2('gurultu',{t:'Atölyede günlük gürültü maruziyeti',sure:20,figH:120,base:{L1:94,t1:2,L2:86,t2:4,L3:75,t3:2},
dig:{cols:[['L1','Pres hattı düzeyi [dB(A)]',[88,90,92,94,95,96,97,98,100,91]],['t1','Pres hattında süre [saat]',[1,1.5,2,2.5,3,1,2,1.5,0.5,3]],['L2','Montaj düzeyi [dB(A)]',[80,82,84,85,86,87,83,81,88,79]]]},
qf:V=>`Bir operatör vardiyasında ${num_(V.t1)} saat ${V.L1} dB(A)’lık pres hattında, ${num_(8-V.t1-2)} saat ${V.L2} dB(A)’lık montaj alanında ve 2 saat ${V.L3} dB(A)’lık dinlenme alanında bulunmaktadır.`,
fig:boxFig('dB(A)'),giv:V=>[['Pres hattı','L₁; t₁',`${V.L1}; ${num_(V.t1)} h`,''],['Montaj','L₂; t₂',`${V.L2}; ${num_(8-V.t1-2)} h`,''],['Dinlenme','L₃; t₃',`${V.L3}; 2 h`,'']],
parts:(()=>{const S=V=>TC('gurultu',{ex:`${V.L1} ${V.t1}; ${V.L2} ${8-V.t1-2}; ${V.L3} 2`,ks:`${V.L1}; ${V.L2}`});return [
{p:60,q:'Günlük gürültü maruziyet düzeyini L_EX,8h hesaplayınız ve yönetmelik değerleriyle karşılaştırınız.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,-1),kpis:[MP(r,'Günlük maruziyet')]}},a:['Günlük maruziyet']},
{p:40,q:'Pres ve montaj hattı aynı anda yan yana çalışsaydı toplam ses düzeyi ne olurdu?',calc:V=>{const r=S(V);return {steps:r.steps.slice(-1),kpis:[KP(r,'Kaynakların','Toplam ses düzeyi')]}},a:['Toplam ses düzeyi']}]})()});

Q2('finekinney',{t:'Torna tezgâhında Fine-Kinney risk değerlendirmesi',sure:15,figH:120,base:{o:3,f:4,s:2,o2:1,s2:2},
dig:{cols:[['o','Olasılık seçimi',[2,3,3,4,4,5,3,2,4,5]],['f','Frekans seçimi',[3,4,5,4,5,5,3,4,3,4]],['s','Şiddet seçimi',[1,2,2,2,3,2,3,1,2,1]]]},
qf:V=>`Koruyucusu sökülmüş bir torna tezgâhında, döner aynaya iş elbisesinin kaptırılması tehlikesi değerlendirilmektedir. Mevcut durum için olasılık “${FK_O[V.o][1]}”, maruziyet “${FK_F[V.f][1]}”, şiddet “${FK_S[V.s][1]}” kabul edilmiştir. Ayna koruyucusu ve kilitleme sistemi takıldıktan sonra olasılığın “${FK_O[V.o2][1]}” düzeyine ineceği öngörülmektedir.`,
fig:boxFig('Risk'),giv:V=>[['Olasılık','O',FK_O[V.o][0],''],['Frekans','F',FK_F[V.f][0],''],['Şiddet','Ş',FK_S[V.s][0],'']],
parts:(()=>{const j=z=>z.join(' – '),S=V=>TC('finekinney',{o:j(FK_O[V.o]),f:j(FK_F[V.f]),s:j(FK_S[V.s]),o2:j(FK_O[V.o2]),f2:j(FK_F[V.f]),s2:j(FK_S[V.s])});return [
{p:60,q:'Risk skorunu hesaplayınız ve risk sınıfını, yapılması gereken eylemi belirtiniz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[MP(r,'Risk skoru')]}},a:['Risk skoru']},
{p:40,q:'Önlem sonrası risk skorunu ve riskteki azalmayı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2),kpis:[KP(r,'Önlem sonrası risk','Önlem sonrası skor'),KP(r,'Riskte','Riskte azalma')]}},a:['Önlem sonrası skor','Riskte azalma'],txt:'Koruyucu ve kilitleme bir mühendislik önlemidir; kişisel koruyucu donanımdan önce gelir.'}]})()});

/* --- Matematik / Fizik / Kimya --- */
Q2('ozdeger',{t:'Gerilme tansöründen asal gerilmeler (özdeğer problemi)',sure:25,figH:120,base:{sx:80,sy:40,sz:20,txy:30},
dig:{cols:[['sx','σx [MPa]',[40,50,60,70,80,90,100,110,120,130]],['sy','σy [MPa]',[-20,0,10,20,30,40,-10,15,25,35]],['txy','τxy [MPa]',[10,15,20,25,30,35,40,45,50,55]]]},
qf:V=>`Bir noktadaki gerilme tansörü σ = [${V.sx} ${V.txy} 0; ${V.txy} ${V.sy} 0; 0 0 ${V.sz}] MPa olarak verilmiştir. Asal gerilmeler tansörün özdeğerleri, asal doğrultular ise özvektörleridir.`,
fig:(V,T)=>ykB(T,250,30,100,100,'')+yAr(350,80,420,80,'var(--hot)')+T(430,84,'σx','start')+yAr(300,30,300,0,'var(--hot)'),
giv:V=>[['Gerilme tansörü','σ',`[${V.sx} ${V.txy} 0; ${V.txy} ${V.sy} 0; 0 0 ${V.sz}]`,'MPa']],
parts:(()=>{const S=V=>TC('ozdeger',{A:`${V.sx} ${V.txy} 0; ${V.txy} ${V.sy} 0; 0 0 ${V.sz}`});return [
{p:60,q:'Karakteristik denklemi yazınız ve asal gerilmeleri bulunuz.',calc:V=>{const r=S(V),L=r.main[1].split(' ; ').map(nP);return {steps:r.steps.slice(0,3),kpis:[['σ₁',L[0],'MPa',3],['σ₂',L[1],'MPa',3],['σ₃',L[2],'MPa',3]]}},a:['σ₁','σ₂','σ₃']},
{p:40,q:'En büyük kayma gerilmesini bulunuz.',calc:V=>{const L=S(V).main[1].split(' ; ').map(nP);return {steps:[`τ_maks = (σ₁ − σ₃)/2 = (${nz(L[0],5)} − ${nz(L[2],5)})/2`],kpis:[['En büyük kayma gerilmesi',(L[0]-L[2])/2,'MPa',3]]}},a:['En büyük kayma gerilmesi']}]})()});

Q2('rcdevre',{t:'Flaş devresinde kondansatörün şarjı',sure:15,figH:120,base:{R:22,C:470,V:9},
dig:{cols:[['R','Direnç R [kΩ]',[4.7,6.8,10,15,22,33,47,68,100,12]],['C','Kapasite C [µF]',[100,220,330,470,680,1000,150,220,470,330]]]},
qf:V=>`Bir fotoğraf makinesinin flaş devresinde ${V.C} µF’lık boş kondansatör, ${V.R} kΩ’luk direnç üzerinden ${V.V} V’luk pille şarj edilmektedir.`,
fig:(V,T)=>`<path d="M60 60h80l6-10 8 20 8-20 8 20 6-10h80M300 40v40M312 40v40M312 60h80v60H60V60" fill="none" stroke="var(--co)" stroke-width="2.5"/>`,
giv:V=>[['Direnç','R',V.R,'kΩ'],['Kapasite','C',V.C,'µF'],['Pil','V',V.V,'V']],
parts:(()=>{const S=(V,t)=>TC('rcdevre',{mod:'Şarj',R:V.R,C:V.C,V:V.V,t});return [
{p:40,q:'Devrenin zaman sabitini ve kondansatörün %99 dolma süresini bulunuz.',calc:V=>{const r=S(V,1);return {steps:[r.steps[0]],kpis:[KP(r,'Zaman sabiti','Zaman sabiti'),KP(r,'%99','%99 dolma süresi')]}},a:['Zaman sabiti','%99 dolma süresi']},
{p:60,q:'Şarj başladıktan bir zaman sabiti sonra kondansatör gerilimini, akımı ve depolanan enerjiyi bulunuz.',calc:V=>{const tau=V.R*V.C/1000,r=S(V,tau);return {steps:r.steps.slice(1),kpis:[MP(r,'Kondansatör gerilimi'),KP(r,'Akım','Akım'),KP(r,'Depolanan','Depolanan enerji')]}},a:['Kondansatör gerilimi','Akım','Depolanan enerji']}]})()});

Q2('carpisma',{t:'Vagonların çarpışması ve kenetlenmesi',sure:20,figH:120,base:{m1:12,v1:3,m2:8,v2:-1,e:0.4},
dig:{cols:[['m1','1. vagon kütlesi [t]',[8,10,12,14,16,18,20,22,25,30]],['v1','1. vagon hızı [m/s]',[1.5,2,2.5,3,3.5,4,4.5,5,2.2,2.8]],['e','Sekme katsayısı',[0.2,0.3,0.4,0.5,0.6,0.25,0.35,0.45,0.55,0.15]]]},
qf:V=>`${V.m1} ton kütleli bir vagon ${num_(V.v1)} m/s hızla, ters yönde ${Math.abs(V.v2)} m/s hızla gelen ${V.m2} ton kütleli vagona çarpmaktadır. Tamponlar arasındaki sekme katsayısı ${num_(V.e)}’tür.`,
fig:(V,T)=>ykB(T,120,50,140,50,'m₁')+ykB(T,340,50,140,50,'m₂')+yAr(150,40,230,40,'var(--hot)')+yAr(450,40,380,40,'var(--hot)'),
giv:V=>[['Kütleler','m₁; m₂',`${V.m1}; ${V.m2}`,'t'],['Hızlar','v₁; v₂',`${num_(V.v1)}; ${V.v2}`,'m/s'],['Sekme','e',num_(V.e),'']],
parts:(()=>{const S=(V,e)=>TC('carpisma',{m1:V.m1*1000,v1:V.v1,m2:V.m2*1000,v2:V.v2,e});return [
{p:50,q:'Çarpışmadan sonraki hızları ve kaybolan enerjiyi bulunuz.',calc:V=>{const r=S(V,V.e);return {steps:r.steps,kpis:[KP(r,'v₁′','v₁′'),KP(r,'v₂′','v₂′'),KP(r,'Kinetik enerji kaybı','Enerji kaybı')]}},a:['v₁′','v₂′','Enerji kaybı']},
{p:50,q:'Vagonlar kenetlenseydi (e = 0) ortak hız ve enerji kaybı ne olurdu?',calc:V=>{const r=S(V,0);return {steps:[`e = 0: v′ = (m₁v₁ + m₂v₂)/(m₁ + m₂) = ${fmt(KP(r,'v₁′')[1],4)} m/s`],kpis:[KP(r,'v₁′','Ortak hız'),KP(r,'Kinetik enerji kaybı','Enerji kaybı (kenetli)')]}},a:['Ortak hız','Enerji kaybı (kenetli)']}]})()});

Q2('idealgaz',{t:'Araç lastiğinde basınç değişimi',sure:15,figH:120,base:{P1:320,T1:15,T2:55,V:25},
dig:{cols:[['P1','Mutlak basınç [kPa]',[280,300,310,320,330,340,350,360,300,290]],['T2','Sıcak lastik sıcaklığı [°C]',[35,40,45,50,55,60,65,70,48,58]]]},
qf:V=>`Hacmi ${V.V} L olan bir lastikteki havanın mutlak basıncı ${V.T1} °C’de ${V.P1} kPa’dır. Uzun yolculuk sonunda lastik sıcaklığı ${V.T2} °C’ye çıkıyor; hacim değişimi ihmal edilecektir.`,
fig:(V,T)=>`<circle cx="300" cy="65" r="50" fill="none" stroke="var(--ink)" stroke-width="10"/>`,
giv:V=>[['Hacim','V',V.V,'L'],['İlk hal','P₁; T₁',`${V.P1} kPa; ${V.T1} °C`,''],['Son sıcaklık','T₂',V.T2,'°C']],
parts:(()=>{const n=V=>TC('idealgaz',{bil:'Madde miktarı, n',P:V.P1,V:V.V,T:V.T1,M:28.97});return [
{p:40,q:'Lastikteki havanın kütlesini bulunuz.',calc:V=>{const r=n(V);return {steps:r.steps,kpis:[KP(r,'Kütle','Hava kütlesi')]}},a:['Hava kütlesi']},
{p:60,q:'Son basıncı ve basınç artışını bulunuz.',calc:V=>{const r=TC('idealgaz',{bil:'Basınç, P',V:V.V,T:V.T2,n:n(V).main[1],M:28.97});return {steps:[`V ve m sabit: P₂ = P₁·T₂/T₁ = ${V.P1}·${fmt(V.T2+273.15,2)}/${fmt(V.T1+273.15,2)}`].concat(r.steps.slice(-1)),kpis:[MP(r,'Son basınç'),['Basınç artışı',r.main[1]-V.P1,'kPa',2]]}},a:['Son basınç','Basınç artışı']}]})()});

/* --- Statik --- */
Q2('bileske',{t:'Kuvvet sisteminin bir noktaya indirgenmesi',sure:20,figH:150,base:{F1:400,F2:250,F3:300,a:2},
dig:{cols:[['F1','F₁ [N]',[200,250,300,350,400,450,500,550,600,650]],['F2','F₂ [N]',[150,200,250,300,350,180,220,280,320,380]],['a','Aralık a [m]',[1,1.2,1.5,1.8,2,2.2,2.5,3,1.6,2.4]]]},
qf:V=>`Bir levhaya etkiyen üç kuvvet: F₁ = ${V.F1} N (O noktasında, +x ile 30°), F₂ = ${V.F2} N ((${V.a}, 0) noktasında, 120°), F₃ = ${V.F3} N ((${2*V.a}, ${V.a}) noktasında, 270°).`,
fig:(V,T)=>`<rect x="100" y="30" width="400" height="100" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(100,145,'O','middle'),
giv:V=>[['Kuvvetler','F₁; F₂; F₃',`${V.F1}; ${V.F2}; ${V.F3}`,'N'],['Aralık','a',V.a,'m']],
parts:(()=>{const S=V=>TC('bileske',{fs:`${V.F1} 30 0 0; ${V.F2} 120 ${V.a} 0; ${V.F3} 270 ${2*V.a} ${V.a}`,M0:0,xo:0,yo:0});return [
{p:50,q:'Bileşke kuvvetin büyüklüğünü ve yönünü bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(-4,-2),kpis:[MP(r,'Bileşke kuvvet'),KP(r,'Yön','Bileşke yönü')]}},a:['Bileşke kuvvet','Bileşke yönü']},
{p:50,q:'O noktasına göre momenti ve bileşkenin x eksenini kestiği noktayı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(-2),kpis:[KP(r,'Noktaya göre','O’ya göre moment'),KP(r,'Etki','Kesim noktası x')]}},a:['O’ya göre moment','Kesim noktası x']}]})()});

/* --- Sayısal --- */
Q2('regresyon',{t:'Termistör kalibrasyonunda eğri uydurma',sure:25,figH:120,base:{a:2.5,b:0.8},
dig:{cols:[['a','Ölçek a',[1.2,1.5,1.8,2,2.2,2.5,2.8,3,3.5,4]],['b','Artış b',[0.4,0.5,0.6,0.7,0.8,0.9,1,0.45,0.55,0.65]]]},
qf:V=>{const ys=[0,1,2,3,4,5].map(x=>(V.a*Math.exp(V.b*x*0.5)*(1+0.02*Math.sin(3*x))).toFixed(2));return `Bir sensörün çıkışı x = 0, 1, 2, 3, 4, 5 için y = ${ys.join('; ')} olarak ölçülmüştür. Veriye doğrusal ve üstel (y = a·e^(bx)) modeller uydurulacaktır.`},
fig:boxFig('y(x)'),giv:V=>[['x','',`0…5`,''],['Model','','doğrusal ve üstel','']],
parts:(()=>{const ys=V=>[0,1,2,3,4,5].map(x=>(V.a*Math.exp(V.b*x*0.5)*(1+0.02*Math.sin(3*x))).toFixed(2)).join(' '),S=(V,md)=>TC('regresyon',{xs:'0 1 2 3 4 5',ys:ys(V),md,xp:6});return [
{p:50,q:'Doğrusal modeli en küçük kareler yöntemiyle bulunuz ve R² değerini hesaplayınız.',calc:V=>{const r=S(V,'Doğrusal');return {steps:r.steps,kpis:[KP(r,'Belirlilik','R² (doğrusal)')]}},a:['R² (doğrusal)']},
{p:50,q:'Üstel modeli doğrusallaştırarak bulunuz; x = 6 için tahmin yapınız. Hangi model daha uygundur?',calc:V=>{const r=S(V,'Üstel (y = a·e^(bx))');return {steps:r.steps,kpis:[KP(r,'Belirlilik','R² (üstel)'),KP(r,'x = 6','x = 6 tahmini')]}},a:['R² (üstel)','x = 6 tahmini']}]})()});

Q2('odesay',{t:'Euler ve RK4 ile başlangıç değer problemi',sure:25,figH:120,base:{k:2,h:0.1},
dig:{cols:[['k','Katsayı k',[0.5,1,1.5,2,2.5,3,0.8,1.2,1.8,2.2]],['h','Adım h',[0.1,0.1,0.05,0.1,0.05,0.1,0.2,0.2,0.1,0.05]]]},
qf:V=>`y′ = ${num_(V.k)}·(x − y), y(0) = 1 başlangıç değer problemi x = 0,5’e kadar h = ${num_(V.h)} adımla sayısal olarak çözülecektir. Kesin çözüm y = x − 1/${num_(V.k)} + (1 + 1/${num_(V.k)})e^(−${num_(V.k)}x)’dir.`,
fig:boxFig('y′ = f(x,y)'),giv:V=>[['Denklem','y′',`${num_(V.k)}(x − y)`,''],['Başlangıç','y(0)','1',''],['Adım','h',num_(V.h),'']],
parts:(()=>{const S=V=>TC('odesay',{fx:`${V.k}*(x-y)`,x0:0,y0:1,h:V.h,n:Math.round(0.5/V.h),ex:`x-1/${V.k}+(1+1/${V.k})*exp(-${V.k}*x)`});return [
{p:50,q:'Euler yöntemiyle y(0,5) değerini ve bağıl hatayı bulunuz.',calc:V=>{const r=S(V);return {steps:[r.steps[0],r.steps[4]],kpis:[KP(r,'Euler','Euler y(0,5)'),KP(r,'Euler bağıl','Euler hatası')]}},a:['Euler y(0,5)','Euler hatası']},
{p:50,q:'RK4 yöntemiyle y(0,5) değerini ve bağıl hatayı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2,4),kpis:[MP(r,'RK4 y(0,5)'),KP(r,'RK4 bağıl','RK4 hatası')]}},a:['RK4 y(0,5)','RK4 hatası']}]})()});

/* --- Ölçme / İstatistik --- */
Q2('olcumseri',{t:'Mikrometre ile çap ölçümünün değerlendirilmesi',sure:20,figH:120,base:{m:20,s:0.004},
dig:{cols:[['m','Nominal çap [mm]',[10,12,15,18,20,22,25,28,30,35]],['s','Dağılım [mm]',[0.002,0.003,0.004,0.005,0.006,0.003,0.004,0.005,0.002,0.006]]]},
qf:V=>{const d=[0.3,-0.5,0.8,-0.2,0.1,-0.9,0.6,3.5,-0.4,0.2].map(z=>(V.m+z*V.s).toFixed(4));return `Bir milin çapı çözünürlüğü 0,001 mm olan mikrometreyle 10 kez ölçülmüştür: ${d.join('; ')} mm. Kalibrasyon sertifikasında standart belirsizlik 0,001 mm verilmektedir.`},
fig:boxFig('Ø'),giv:V=>[['Ölçüm sayısı','n','10',''],['Çözünürlük','d','0,001','mm']],
parts:(()=>{const S=V=>TC('olcumseri',{xs:[0.3,-0.5,0.8,-0.2,0.1,-0.9,0.6,3.5,-0.4,0.2].map(z=>(V.m+z*V.s).toFixed(4)).join(' '),gv:'%95',res:0.001,uc:0.001});return [
{p:40,q:'Chauvenet ölçütüyle şüpheli ölçümü kontrol ediniz; ortalama ve standart sapmayı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[KP(r,'Ortalama','Ortalama'),KP(r,'Standart sapma','Standart sapma')]}},a:['Ortalama','Standart sapma']},
{p:60,q:'Birleşik ve genişletilmiş belirsizliği bulunuz; sonucu yazınız.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3),kpis:[KP(r,'Birleşik','Birleşik belirsizlik'),KP(r,'Genişletilmiş','Genişletilmiş belirsizlik')]}},a:['Birleşik belirsizlik','Genişletilmiş belirsizlik']}]})()});

Q2('binom',{t:'Numune muayenesinde kusurlu parça olasılığı',sure:15,figH:120,base:{n:20,p:0.04},
dig:{cols:[['n','Numune boyutu n',[10,15,20,25,30,40,50,60,80,100]],['p','Kusurlu oranı p',[0.01,0.02,0.03,0.04,0.05,0.06,0.08,0.1,0.015,0.025]]]},
qf:V=>`Bir üretim hattında parçaların %${num_(V.p*100)}’ü kusurludur. Kalite kontrolde rastgele ${V.n} parçalık numune alınmaktadır; numunede 2’den fazla kusurlu çıkarsa parti reddedilmektedir.`,
fig:boxFig('n parça'),giv:V=>[['Numune','n',V.n,''],['Kusurlu oranı','p',num_(V.p),'']],
parts:(()=>{const S=V=>TC('binom',{tp:'Binom',n:V.n,p:V.p,k:2});return [
{p:50,q:'Numunede tam 2 kusurlu bulunma olasılığını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[MP(r,'P(X = 2)')]}},a:['P(X = 2)']},
{p:50,q:'Partinin reddedilme olasılığını ve beklenen kusurlu sayısını bulunuz.',calc:V=>{const r=S(V);return {steps:[`P(red) = P(X > 2) = 1 − P(X ≤ 2)`,r.steps[2]],kpis:[KP(r,'P(X > 2)','Reddedilme olasılığı'),KP(r,'Ortalama','Beklenen kusurlu sayısı')]}},a:['Reddedilme olasılığı','Beklenen kusurlu sayısı']}]})()});

Q2('ttest',{t:'Yeni kesici takımın ömrünün hipotez testi',sure:20,figH:120,base:{xm:47.2,s:4,n:16,mu0:45},
dig:{cols:[['xm','Ortalama ömür [dk]',[45.5,46,46.5,47,47.5,48,48.5,49,46.2,47.8]],['s','Standart sapma [dk]',[2,2.5,3,3.5,4,4.5,5,3.2,3.8,2.8]],['n','Numune sayısı',[8,10,12,15,16,20,25,30,9,18]]]},
qf:V=>`Bir firma, yeni kaplamalı kesici takımların ortalama ömrünün 45 dakikadan uzun olduğunu iddia etmektedir. ${V.n} takımla yapılan deneyde ortalama ömür ${num_(V.xm)} dk, standart sapma ${num_(V.s)} dk bulunmuştur (α = 0,05).`,
fig:boxFig('H₀: μ = 45'),giv:V=>[['Ortalama','x̄',num_(V.xm),'dk'],['Standart sapma','s',num_(V.s),'dk'],['Numune','n',V.n,'']],
parts:(()=>{const S=V=>TC('ttest',{xs:'',xm:V.xm,s:V.s,n:V.n,mu0:45,al:0.05,h1:'μ > μ₀ (sağ yönlü)'});return [
{p:60,q:'Hipotezleri kurunuz; test istatistiğini ve p değerini hesaplayınız. İddia kabul edilebilir mi?',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,5),kpis:[KP(r,'Test','t istatistiği'),KP(r,'p değeri','p değeri')]}},a:['t istatistiği','p değeri']},
{p:40,q:'Ortalama ömür için %95 güven aralığını bulunuz.',calc:V=>{const r=S(V),m=r.kpis.find(k=>k[0].startsWith('%'))[1].split(' … ').map(nP);return {steps:r.steps.slice(5),kpis:[['Alt sınır',m[0],'dk',3],['Üst sınır',m[1],'dk',3]]}},a:['Alt sınır','Üst sınır']}]})()});

Q2('kopru',{t:'Konsol kirişte yarım köprü ile gerinim ölçümü',sure:20,figH:120,base:{Vo:1.2,GF:2.1,Vx:5,E:200},
dig:{cols:[['Vo','Ölçülen gerilim [mV]',[0.6,0.8,1,1.2,1.4,1.6,1.8,2,2.2,2.5]],['Vx','Uyarma gerilimi [V]',[3,5,5,5,10,10,3,5,10,5]]]},
qf:V=>`Çelik bir konsol kirişin üst ve alt yüzeyine iki gerinim ölçer (k = ${num_(V.GF)}) yapıştırılmış ve eğilme için yarım köprü bağlanmıştır. Uyarma gerilimi ${V.Vx} V, köprü çıkışı ${num_(V.Vo)} mV okunmaktadır (E = ${V.E} GPa).`,
fig:(V,T)=>`<path d="M60 30v80" stroke="var(--ink)" stroke-width="5"/>`+ykB(T,60,60,420,20,'')+yAr(470,30,470,58,'var(--hot)'),
giv:V=>[['Ölçer faktörü','k',num_(V.GF),''],['Uyarma; çıkış','V_ex; V_o',`${V.Vx} V; ${num_(V.Vo)} mV`,''],['Elastisite','E',V.E,'GPa']],
parts:(()=>{const S=V=>TC('kopru',{tp:'Yarım köprü (eğilme, ±ε)',GF:V.GF,Vx:V.Vx,yon:'Gerilimden şekil değişimi',Vo:V.Vo,E:V.E});return [
{p:60,q:'Kirişteki şekil değişimini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[MP(r,'Şekil değişimi')]}},a:['Şekil değişimi']},
{p:40,q:'Yüzeydeki eğilme gerilmesini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3),kpis:[KP(r,'Gerilme','Eğilme gerilmesi')]}},a:['Eğilme gerilmesi']}]})()});

/* --- Sonlu Elemanlar --- */
Q2('fem2d',{t:'Üç çubuklu düzlem kafesin sonlu eleman analizi',sure:35,figH:150,base:{L:1000,H:800,P:20,Q:30,A:300},
dig:{cols:[['P','Yatay yük P [kN]',[10,12,15,18,20,22,25,28,30,35]],['Q','Düşey yük Q [kN]',[15,20,25,30,35,40,45,50,55,60]],['A','Kesit alanı A [mm²]',[200,250,300,350,400,450,500,280,320,380]]]},
qf:V=>`Şekildeki üç çubuklu çelik kafes (E = 200 GPa, A = ${V.A} mm²) 1 düğümünde sabit, 2 düğümünde kayıcı mesnetlidir. 3 düğümüne ${V.P} kN yatay ve ${V.Q} kN aşağı yönlü kuvvet etki etmektedir.`,
fig:(V,T)=>`<path d="M100 130h300L400 30z M100 130L400 30" fill="none" stroke="var(--co)" stroke-width="3"/>`+T(90,145,'1','middle')+T(410,145,'2','middle')+T(410,25,'3','middle')+yAr(400,30,460,30,'var(--hot)')+yAr(420,10,420,50,'var(--hot)'),
giv:V=>[['Geometri','L; H','1000; 800','mm'],['Malzeme','E; A',`200 GPa; ${V.A} mm²`,''],['Yükler','P; Q',`${V.P}; ${V.Q}`,'kN']],
parts:(()=>{const S=V=>TC('fem2d',{nd:'0 0; 1000 0; 1000 800',el:'1-2; 2-3; 1-3',E:200,A:V.A,ms:'1:xy; 2:y',yk:`3: ${V.P*1000} ${-V.Q*1000}`});return [
{p:50,q:'3 düğümünün yer değiştirme bileşenlerini bulunuz.',calc:V=>{const r=S(V),m=r.steps[2].match(/u3 = \((.+?), (.+?)\)/);return {steps:r.steps.slice(0,3),kpis:[['u₃ (yatay)',nP(m[1]),'mm',4],['v₃ (düşey)',nP(m[2]),'mm',4]]}},a:['u₃ (yatay)','v₃ (düşey)']},
{p:50,q:'Çubuk gerilmelerini bulunuz.',calc:V=>{const r=S(V),R=r.table.rows;return {steps:r.steps.slice(3),kpis:R.map(z=>[`${z[0]} gerilmesi`,nP(z[3]),'MPa',2])}},a:['1–2 gerilmesi','2–3 gerilmesi','1–3 gerilmesi']}]})()});

/* --- Termo / Akışkanlar / Isı / Mukavemet --- */
Q2('politropik',{t:'Piston-silindirde havanın politropik sıkıştırılması',sure:25,figH:140,base:{P1:100,T1:25,P2:900,n:1.3,m:0.05},
dig:{cols:[['P2','Son basınç P₂ [kPa]',[400,500,600,700,800,900,1000,1200,1500,2000]],['n','Politropik üs n',[1.15,1.2,1.25,1.3,1.32,1.35,1.28,1.22,1.18,1.38]]]},
qf:V=>`Bir piston-silindir düzeneğinde ${V.m} kg hava ${V.P1} kPa, ${V.T1} °C halinden P₂ = ${V.P2} kPa basınca Pvⁿ = sabit (n = ${num_(V.n)}) bağıntısına göre sıkıştırılmaktadır.`,
fig:(V,T)=>ykB(T,220,20,160,110,'')+ykB(T,224,40,152,20,'piston'),
giv:V=>[['Kütle','m',V.m,'kg'],['İlk hal','P₁; T₁',`${V.P1} kPa; ${V.T1} °C`,''],['Son basınç','P₂',V.P2,'kPa'],['Politropik üs','n',num_(V.n),'']],
parts:(()=>{const S=V=>TC('politropik',{gz:'Hava',pr:'Politropik (n)',n:V.n,m:V.m,P1:V.P1,T1:V.T1,P2:V.P2});return [
{p:40,q:'Son sıcaklığı ve sınır işini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(1,4),kpis:[KP(r,'Son sıcaklık','Son sıcaklık'),MP(r,'Sınır işi')]}},a:['Son sıcaklık','Sınır işi']},
{p:40,q:'Isı transferini bulunuz; ısı sistemden mi atılıyor?',calc:V=>{const r=S(V);return {steps:r.steps.slice(4,5),kpis:[KP(r,'Isı','Isı transferi'),KP(r,'İç enerji','İç enerji değişimi')]}},a:['Isı transferi','İç enerji değişimi']},
{p:20,q:'Havanın entropi değişimini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(5),kpis:[KP(r,'Entropi','Entropi değişimi')]}},a:['Entropi değişimi']}]})()});

Q2('sikistirilabilir',{t:'Yakınsak-ıraksak lülede ses üstü akış ve normal şok',sure:30,figH:150,base:{T0:500,P0:800,AA:2},
dig:{cols:[['AA','Çıkış alan oranı A_e/A*',[1.3,1.5,1.7,1.9,2,2.2,2.5,2.8,3,1.6]],['T0','Durma sıcaklığı T₀ [K]',[400,450,500,550,600,650,700,750,800,350]]]},
qf:V=>`Bir yakınsak-ıraksak lüleye hava ${V.P0} kPa, ${V.T0} K durma şartlarında girmektedir. Lüle çıkış alanının boğaz alanına oranı ${num_(V.AA)}’dir; akış boğazda ses hızına ulaşmakta ve ıraksak bölümde izentropik olarak ses üstüne hızlanmaktadır (k = 1,4).`,
fig:(V,T)=>`<path d="M40 30h120l80 40 80-40h200M40 130h120l80-40 80 40h200" fill="none" stroke="var(--co)" stroke-width="3"/>`+T(240,150,'boğaz (M = 1)','middle'),
giv:V=>[['Durma şartları','P₀; T₀',`${V.P0} kPa; ${V.T0} K`,''],['Alan oranı','A_e/A*',num_(V.AA),'']],
parts:(()=>{const S=V=>TC('sikistirilabilir',{md:'Alan oranı A/A* (ses üstü)',AA:V.AA,k:1.4,R:287,T0:V.T0,P0:V.P0});return [
{p:50,q:'Çıkıştaki Mach sayısını, basıncı, sıcaklığı ve hızı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,4),kpis:[MP(r,'Çıkış Mach sayısı'),KP(r,'Statik basınç','Çıkış basıncı'),KP(r,'Statik sıcaklık','Çıkış sıcaklığı'),KP(r,'Akış hızı','Çıkış hızı')]}},a:['Çıkış Mach sayısı','Çıkış basıncı','Çıkış sıcaklığı','Çıkış hızı']},
{p:50,q:'Çıkışta normal şok oluşursa şok sonrası Mach sayısını ve basıncı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4),kpis:[KP(r,'Şok sonrası','Şok sonrası Mach'),['Şok sonrası basınç',KP(r,'Statik basınç')[1]*KP(r,'P₂/P₁')[1],'kPa',2]]}},a:['Şok sonrası Mach','Şok sonrası basınç']}]})()});

Q2('manometre',{t:'Boru hattında diferansiyel manometre ile basınç farkı',sure:15,figH:150,base:{h:150,dz:0.5},
dig:{cols:[['h','Civa farkı h [mm]',[50,80,100,120,150,180,200,250,300,350]],['dz','Kot farkı z_B − z_A [m]',[0,0.2,0.3,0.4,0.5,0.6,0.8,1,-0.3,-0.5]]]},
qf:V=>`Su taşıyan bir borudaki A ve B noktaları civalı U borulu diferansiyel manometreyle birleştirilmiştir. Manometrede ${V.h} mm civa seviye farkı okunmakta, B noktası A’dan ${num_(V.dz)} m yukarıdadır (ρ_su = 1000, ρ_civa = 13 600 kg/m³).`,
fig:(V,T)=>`<path d="M60 40h480M60 70h480" stroke="var(--co)" stroke-width="2"/><path d="M200 70v60a20 20 0 0040 0V70" fill="none" stroke="var(--hot)" stroke-width="3"/>`+T(160,30,'A','middle')+T(440,30,'B','middle'),
giv:V=>[['Civa farkı','h',V.h,'mm'],['Kot farkı','z_B − z_A',num_(V.dz),'m']],
parts:(()=>{const S=V=>TC('manometre',{tp:'Diferansiyel U boru (iki boru arası)',rm:13600,rf:1000,h:V.h,dz:V.dz,pat:101.325});return [
{p:100,q:'A ve B noktaları arasındaki basınç farkını kPa ve mmSS cinsinden bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps,kpis:[MP(r,'Basınç farkı'),KP(r,'Su sütunu','Su sütunu eşdeğeri')]}},a:['Basınç farkı','Su sütunu eşdeğeri']}]})()});

Q2('isinim',{t:'Termos şişesinde ışınım kalkanının etkisi',sure:20,figH:120,base:{T1:90,T2:20,e:0.8,e3:0.05},
dig:{cols:[['T1','İç sıcaklık [°C]',[60,70,80,85,90,95,100,75,65,55]],['e','Yüzey yayıcılığı ε',[0.6,0.7,0.8,0.85,0.9,0.75,0.65,0.95,0.5,0.55]],['e3','Kalkan yayıcılığı',[0.03,0.04,0.05,0.06,0.08,0.1,0.02,0.07,0.09,0.12]]]},
qf:V=>`Bir termosun iç ve dış cidarı birbirine paralel levhalar olarak modellenmektedir. İç cidar ${V.T1} °C, dış cidar ${V.T2} °C’dir; iki yüzeyin de yayıcılığı ${num_(V.e)}’dir. Aradaki boşluk vakumludur. Araya yayıcılığı ${num_(V.e3)} olan bir alüminyum kalkan konacaktır.`,
fig:(V,T)=>`<path d="M180 20v100M420 20v100" stroke="var(--co)" stroke-width="5"/><path d="M300 20v100" stroke="var(--hot)" stroke-width="2" stroke-dasharray="5 3"/>`,
giv:V=>[['Sıcaklıklar','T₁; T₂',`${V.T1}; ${V.T2}`,'°C'],['Yayıcılık','ε₁ = ε₂',num_(V.e),''],['Kalkan','ε₃',num_(V.e3),'']],
parts:(()=>{const S=V=>TC('isinim',{g:'Sonsuz paralel levhalar',A1:1,T1:V.T1,T2:V.T2,e1:V.e,e2:V.e,N:1,e3:V.e3});return [
{p:50,q:'Kalkansız durumda birim alan başına ışınım ısı akısını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[MP(r,'Kalkansız ısı akısı')]}},a:['Kalkansız ısı akısı']},
{p:50,q:'Kalkanlı durumda ısı akısını ve yüzde azalmayı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3),kpis:[KP(r,'1 kalkanla','Kalkanlı ısı akısı'),KP(r,'Kalkanla','Azalma')]}},a:['Kalkanlı ısı akısı','Azalma']}]})()});

Q2('tasinim',{t:'Çapraz akıştaki sıcak borudan ısı kaybı',sure:25,figH:120,base:{D:0.08,V:8,Ts:120,Tf:10,L:5},
dig:{cols:[['D','Boru dış çapı D [m]',[0.03,0.04,0.05,0.06,0.08,0.1,0.12,0.15,0.2,0.25]],['V','Rüzgâr hızı [m/s]',[2,3,4,5,6,8,10,12,15,20]],['Ts','Yüzey sıcaklığı [°C]',[60,70,80,90,100,110,120,130,140,150]]]},
qf:V=>`Dış çapı ${num_(V.D)} m, boyu ${V.L} m olan yalıtımsız bir buhar borusunun yüzey sıcaklığı ${V.Ts} °C’dir. Boruya dik yönde ${V.V} m/s hızla ${V.Tf} °C’de rüzgâr esmektedir.`,
fig:(V,T)=>`<circle cx="330" cy="60" r="30" fill="var(--hot)" opacity=".8"/>`+[30,60,90].map(y=>yAr(140,y,280,y,'var(--co)')).join(''),
giv:V=>[['Çap; boy','D; L',`${num_(V.D)} m; ${V.L} m`,''],['Rüzgâr','V; T∞',`${V.V} m/s; ${V.Tf} °C`,''],['Yüzey','T_s',V.Ts,'°C']],
parts:(()=>{const S=V=>TC('tasinim',{g:'Silindir (çapraz akış)',L:V.D,W:V.L,fl:'Hava',V:V.V,Ts:V.Ts,Tf:V.Tf});return [
{p:50,q:'Film sıcaklığında hava özelliklerini kullanarak Reynolds ve Nusselt sayılarını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[KP(r,'Reynolds','Reynolds sayısı'),KP(r,'Nusselt','Nusselt sayısı')]}},a:['Reynolds sayısı','Nusselt sayısı']},
{p:50,q:'Taşınım katsayısını ve borudan ısı kaybını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3),kpis:[MP(r,'Taşınım katsayısı'),KP(r,'Isı transferi','Isı kaybı')]}},a:['Taşınım katsayısı','Isı kaybı']}]})()});

Q2('surukleme',{t:'Bilyenin yağ içinde çökelme hızı',sure:20,figH:120,base:{D:3,rs:7800,T:20},
dig:{cols:[['D','Bilye çapı [mm]',[0.5,0.8,1,1.5,2,2.5,3,4,5,6]],['rs','Bilye yoğunluğu [kg/m³]',[2500,2700,3000,4500,7800,7850,8900,11300,2200,1500]]]},
qf:V=>`Çapı ${num_(V.D)} mm, yoğunluğu ${V.rs} kg/m³ olan küresel bir parçacık 20 °C’deki durgun suya bırakılmaktadır.`,
fig:(V,T)=>`<rect x="220" y="10" width="160" height="110" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><circle cx="300" cy="40" r="10" fill="var(--hot)"/>`+yAr(300,55,300,100,'var(--hot)'),
giv:V=>[['Çap','D',num_(V.D),'mm'],['Yoğunluk','ρ_s',V.rs,'kg/m³'],['Akışkan','','Su, 20 °C','']],
parts:(()=>{const S=V=>TC('surukleme',{sh:'Küre',D:V.D,fl:'Su',T:20,V:0.1,rs:V.rs});return [
{p:100,q:'Parçacığın limit (çökelme) hızını bulunuz.',calc:V=>{const r=S(V),vt=KP(r,'Limit')[1],re=vt*V.D/1000/1.004e-6;return {steps:[r.steps[0],r.steps[r.steps.length-1],`Kontrol: Re = V_t·D/ν ≈ ${fmt(re,1)}`],kpis:[KP(r,'Limit','Limit hız'),['Reynolds sayısı',re,'',1]]}},a:['Limit hız','Reynolds sayısı']}]})()});

Q2('isilgerilme',{t:'Ray montajında dilatasyon boşluğu',sure:15,figH:120,base:{L:12000,gap:3,dT:50},
dig:{cols:[['gap','Montaj boşluğu [mm]',[0,1,2,3,4,5,6,2.5,3.5,4.5]],['dT','Sıcaklık artışı [K]',[20,25,30,35,40,45,50,55,60,65]]]},
qf:V=>`${V.L/1000} m boyundaki çelik raylar (E = 200 GPa, α = 12·10⁻⁶ 1/K) uçları arasında ${num_(V.gap)} mm boşluk bırakılarak döşenmiştir. Yazın ray sıcaklığı montaj sıcaklığından ${V.dT} K fazla olmaktadır. Rayın kesit alanı 7700 mm², akma dayanımı 500 MPa’dır.`,
fig:(V,T)=>ykB(T,60,50,220,20,'')+ykB(T,290,50,220,20,'')+T(285,40,'δ','middle'),
giv:V=>[['Boy','L',V.L/1000,'m'],['Boşluk','δ',num_(V.gap),'mm'],['Sıcaklık artışı','ΔT',V.dT,'K']],
parts:(()=>{const S=V=>TC('isilgerilme',{mt:'Çelik',L:V.L,A:7700,dT:V.dT,gap:V.gap,Sy:500});return [
{p:40,q:'Boşluğun kapandığı sıcaklık artışını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KP(r,'Boşluğun','Boşluğun kapandığı ΔT')]}},a:['Boşluğun kapandığı ΔT']},
{p:60,q:'Raylarda oluşan ısıl gerilmeyi ve eksenel kuvveti bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2),kpis:[MP(r,'Isıl gerilme'),KP(r,'Eksenel','Eksenel kuvvet')]}},a:['Isıl gerilme','Eksenel kuvvet']}]})()});

/* --- EET / Turbo / Makdin / Titreşim / Kontrol --- */
Q2('asenkron',{t:'Asenkron motorun plaka değerlerinin yorumlanması',sure:20,figH:120,base:{P:22,n:1470,eta:92,pf:0.85,p:4},
dig:{cols:[['P','Güç [kW]',[4,5.5,7.5,11,15,18.5,22,30,37,45]],['n','Devir [d/dk]',[1420,1430,1440,1450,1455,1460,1465,1470,1475,1480]],['eta','Verim [%]',[86,87,88,89,90,91,92,93,94,95]]]},
qf:V=>`4 kutuplu, 400 V, 50 Hz bir asenkron motorun plakasında ${V.P} kW, ${V.n} d/dk, verim %${V.eta}, cos φ = ${num_(V.pf)} yazmaktadır.`,
fig:(V,T)=>`<circle cx="300" cy="60" r="45" fill="none" stroke="var(--co)" stroke-width="3"/>`+T(300,65,'M 3~','middle'),
giv:V=>[['Güç; devir','P; n',`${V.P} kW; ${V.n} d/dk`,''],['Verim; cos φ','η; cos φ',`%${V.eta}; ${num_(V.pf)}`,'']],
parts:(()=>{const S=V=>TC('asenkron',{P:V.P,n:V.n,eta:V.eta,pf:V.pf,V:400,f:50,p:4});return [
{p:40,q:'Senkron devri ve kaymayı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KP(r,'Senkron','Senkron devir'),KP(r,'Kayma','Kayma')]}},a:['Senkron devir','Kayma']},
{p:60,q:'Mil momentini, şebekeden çekilen akımı ve rotor bakır kaybını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2),kpis:[MP(r,'Mil momenti'),KP(r,'Hat akımı','Hat akımı'),KP(r,'Rotor bakır','Rotor bakır kaybı')]}},a:['Mil momenti','Hat akımı','Rotor bakır kaybı']}]})()});

Q2('ozgulhiz',{t:'Sıcak su pompasında kavitasyon kontrolü',sure:20,figH:130,base:{Q:120,H:30,T:70,zs:-2,hl:1,NR:3},
dig:{cols:[['T','Su sıcaklığı [°C]',[20,30,40,50,60,70,80,85,90,45]],['zs','Emme seviyesi [m]',[-4,-3,-2.5,-2,-1.5,-1,0,1,2,3]],['NR','NPSH_R [m]',[2,2.5,3,3.5,4,4.5,5,2.8,3.2,3.8]]]},
qf:V=>`Açık bir depodan (101,3 kPa) ${V.T} °C su emen bir pompa 1450 d/dk’da ${V.Q} m³/h debide ${V.H} m basma yüksekliği vermektedir. Depo su seviyesi pompa ekseninin ${V.zs>=0?num_(V.zs)+' m üstündedir':num_(-V.zs)+' m altındadır'}; emme hattı kayıpları ${V.hl} m, pompanın gerekli NPSH değeri ${num_(V.NR)} m’dir.`,
fig:(V,T)=>ykB(T,60,80,140,50,'depo')+`<circle cx="400" cy="${V.zs>=0?110:60}" r="22" fill="none" stroke="var(--co)" stroke-width="3"/>`,
giv:V=>[['Debi; basma','Q; H',`${V.Q} m³/h; ${V.H} m`,''],['Su sıcaklığı','T',V.T,'°C'],['Emme','z_s; h_k',`${V.zs}; ${V.hl}`,'m'],['NPSH_R','',num_(V.NR),'m']],
parts:(()=>{const S=V=>TC('ozgulhiz',{Q:V.Q,H:V.H,n:1450,st:1,NR:V.NR,pa:101.3,T:V.T,zs:V.zs,hl:V.hl});return [
{p:30,q:'Pompanın özgül hızını bulunuz ve çark tipini belirtiniz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,1),kpis:[KP(r,'Özgül','Özgül hız')]}},a:['Özgül hız']},
{p:70,q:'Mevcut NPSH değerini bulunuz; kavitasyon riski var mı?',calc:V=>{const r=S(V);return {steps:r.steps.slice(1),kpis:[MP(r,'Mevcut NPSH'),KP(r,'NPSH payı','NPSH payı')]}},a:['Mevcut NPSH','NPSH payı']}]})()});

Q2('calisma',{t:'Paralel çalışan iki pompanın çalışma noktası',sure:25,figH:150,base:{H0:40,Qp:80,Hp:32,Hst:12,hs:15},
dig:{cols:[['H0','Kapalı vana H₀ [m]',[30,32,35,38,40,42,45,48,50,55]],['Hst','Statik yükseklik [m]',[5,8,10,12,15,18,20,6,9,14]],['hs','80 m³/h’de kayıp [m]',[6,8,10,12,15,18,20,22,25,9]]]},
qf:V=>`Bir pompanın karakteristiği H₀ = ${V.H0} m kapalı vana basma yüksekliği ve ${V.Qp} m³/h’de ${V.H0-8} m değerleriyle H = H₀ − aQ² biçimindedir. Tesisatın statik yüksekliği ${V.Hst} m, ${V.Qp} m³/h debideki sürtünme kaybı ${V.hs} m’dir. Aynı pompadan ikincisi paralel bağlanacaktır.`,
fig:boxFig('Q–H'),giv:V=>[['Pompa','H₀; (Q, H)',`${V.H0} m; (${V.Qp}, ${V.H0-8})`,''],['Sistem','H_st; h(80)',`${V.Hst}; ${V.hs}`,'m']],
parts:(()=>{const S=(V,bg)=>TC('calisma',{H0:V.H0,Qp:V.Qp,Hp:V.H0-8,Hst:V.Hst,Qs:V.Qp,hs:V.hs,N:2,bg});return [
{p:40,q:'Tek pompanın çalışma noktasını bulunuz.',calc:V=>{const r=S(V,'Tek pompa');return {steps:r.steps.slice(0,2).concat(r.steps.slice(3,4)),kpis:[MP(r,'Tek pompa debisi'),KP(r,'Çalışma basma','Tek pompa basma yüksekliği')]}},a:['Tek pompa debisi','Tek pompa basma yüksekliği']},
{p:60,q:'İki pompa paralel çalışırken toplam debiyi ve pompa başına debiyi bulunuz; debi kaç kat arttı?',calc:V=>{const r=S(V,'Paralel');return {steps:r.steps.slice(2),kpis:[MP(r,'Toplam debi'),KP(r,'Pompa başına debi','Pompa başına debi'),KP(r,'Debi artışı','Debi artışı')]}},a:['Toplam debi','Pompa başına debi','Debi artışı']}]})()});

Q2('volan',{t:'Pres tahrikinde volan boyutlandırma',sure:25,figH:120,base:{dE:4000,n:400,dl:0.04,D:800},
dig:{cols:[['dE','Enerji dalgalanması [J]',[1000,1500,2000,2500,3000,3500,4000,5000,6000,8000]],['n','Ortalama devir [d/dk]',[200,250,300,350,400,450,500,600,700,800]],['dl','Düzgünsüzlük δ',[0.02,0.025,0.03,0.035,0.04,0.05,0.06,0.08,0.1,0.03]]]},
qf:V=>`Bir eksantrik presin tahrik milinde bir devir boyunca en büyük kinetik enerji dalgalanması ${V.dE} J’dür. Mil ortalama ${V.n} d/dk’da dönmekte ve izin verilen düzgünsüzlük derecesi ${num_(V.dl)}’tır. Volan ${V.D} mm çaplı dökme demir (7200 kg/m³) dolu disk olarak yapılacaktır.`,
fig:(V,T)=>`<circle cx="300" cy="60" r="50" fill="none" stroke="var(--co)" stroke-width="8"/>`,
giv:V=>[['Enerji dalgalanması','ΔE',V.dE,'J'],['Devir','n',V.n,'d/dk'],['Düzgünsüzlük','δ',num_(V.dl),''],['Çap','D',V.D,'mm']],
parts:(()=>{const S=V=>TC('volan',{dE:V.dE,n:V.n,dl:V.dl,tp:'Dolu disk',D:V.D,rho:7200});return [
{p:50,q:'Gerekli atalet momentini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[MP(r,'Atalet momenti')]}},a:['Atalet momenti']},
{p:50,q:'Volan kütlesini, kalınlığını ve çevresel hızını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2),kpis:[KP(r,'Volan kütlesi','Volan kütlesi'),KP(r,'Disk kalınlığı','Disk kalınlığı'),KP(r,'Çevresel','Çevresel hız')]}},a:['Volan kütlesi','Disk kalınlığı','Çevresel hız']}]})()});

Q2('balans',{t:'Mil üzerindeki üç kütlenin iki düzlemde dengelenmesi',sure:30,figH:130,base:{m1:2,m2:3,m3:1.5},
dig:{cols:[['m1','m₁ [kg]',[1,1.5,2,2.5,3,1.2,1.8,2.2,2.8,3.5]],['m2','m₂ [kg]',[2,2.5,3,3.5,4,2.2,2.8,3.2,1.8,1.5]],['m3','m₃ [kg]',[1,1.5,2,1.2,1.8,2.5,0.8,1.6,2.2,3]]]},
qf:V=>`Bir mil üzerinde m₁ = ${V.m1} kg (r = 100 mm, 0°, z = 100 mm), m₂ = ${V.m2} kg (r = 80 mm, 90°, z = 250 mm), m₃ = ${V.m3} kg (r = 120 mm, 200°, z = 400 mm) kütleleri bulunmaktadır. Dengeleme z = 0 ve z = 500 mm’deki L ve R düzlemlerinde 150 mm yarıçapta yapılacaktır.`,
fig:(V,T)=>`<line x1="40" x2="560" y1="70" y2="70" stroke="var(--ink)" stroke-width="4"/>`+[[60,'L'],[160,'m₁'],[310,'m₂'],[460,'m₃'],[540,'R']].map(([x,t])=>`<line x1="${x}" x2="${x}" y1="30" y2="110" stroke="var(--co)" stroke-width="2"/>`+T(x,125,t,'middle')).join(''),
giv:V=>[['Kütleler','m₁; m₂; m₃',`${V.m1}; ${V.m2}; ${V.m3}`,'kg'],['Dengeleme yarıçapı','r_c','150','mm']],
parts:(()=>{const S=V=>TC('balans',{ms:`${V.m1} 100 0 100; ${V.m2} 80 90 250; ${V.m3} 120 200 400`,aL:0,aR:500,rc:150,n:1500});return [
{p:40,q:'Statik dengesizliği ve tek düzlemde dengeleme kütlesini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,5),kpis:[KP(r,'Statik','Statik dengesizlik'),KP(r,'Tek düzlem dengeleme kütlesi','Tek düzlem kütlesi')]}},a:['Statik dengesizlik','Tek düzlem kütlesi']},
{p:60,q:'L ve R düzlemlerindeki dengeleme kütlelerini ve açılarını bulunuz.',calc:V=>{const r=S(V),m=r.main[1].match(/L: ([\d,]+) kg @ ([\d,]+)° ; R: ([\d,]+) kg @ ([\d,]+)°/);return {steps:r.steps.slice(5),kpis:[['L düzlemi kütlesi',nP(m[1]),'kg',3],['L düzlemi açısı',nP(m[2]),'°',1],['R düzlemi kütlesi',nP(m[3]),'kg',3],['R düzlemi açısı',nP(m[4]),'°',1]]}},a:['L düzlemi kütlesi','L düzlemi açısı','R düzlemi kütlesi','R düzlemi açısı']}]})()});

Q2('serbest',{t:'Logaritmik azalma ile sönüm oranının deneysel bulunması',sure:20,figH:120,base:{m:15,k:6000,x1:12,x2:8},
dig:{cols:[['m','Kütle [kg]',[5,8,10,12,15,18,20,25,30,40]],['k','Yay katsayısı [N/m]',[2000,3000,4000,5000,6000,8000,10000,12000,15000,20000]],['x2','5. tepe genliği [mm]',[2,3,4,5,6,7,8,9,10,11]]]},
qf:V=>`Kütlesi ${V.m} kg, yay katsayısı ${V.k} N/m olan bir sistem serbest titreşim yaparken ilk tepe genliği 12 mm, beş periyot sonraki tepe genliği ${V.x2} mm ölçülmüştür.`,
fig:(V,T)=>{const P=[];for(let i=0;i<=120;i++){P.push([60+i*4,70-50*Math.exp(-i/80)*Math.cos(i/4)])}return `<path d="${pathOf(P)}" fill="none" stroke="var(--co)" stroke-width="2.5"/>`},
giv:V=>[['Kütle; yay','m; k',`${V.m} kg; ${V.k} N/m`,''],['Genlikler','x₀; x₅',`12; ${V.x2}`,'mm']],
parts:(()=>{const dl=V=>Math.log(12/V.x2)/5,z=V=>dl(V)/Math.sqrt(4*Math.PI**2+dl(V)**2);return [
{p:50,q:'Logaritmik azalmayı ve sönüm oranını bulunuz.',calc:V=>({steps:[`δ = (1/n)·ln(x₀/xₙ) = (1/5)·ln(12/${V.x2}) = ${fmt(dl(V),5)}`,`ζ = δ/√(4π² + δ²) = ${fmt(z(V),5)}`],kpis:[['Logaritmik azalma',dl(V),'',5],['Sönüm oranı',z(V),'',5]]}),a:['Logaritmik azalma','Sönüm oranı']},
{p:50,q:'Sönüm katsayısını ve sönümlü doğal frekansı bulunuz.',calc:V=>{const r=TC('serbest',{m:V.m,k:V.k,gs:'Sönüm oranı ζ',z:z(V),x0:12,v0:0});return {steps:r.steps.slice(0,3),kpis:[['Sönüm katsayısı',z(V)*2*Math.sqrt(V.k*V.m),'N·s/m',3],KP(r,'Sönümlü frekans','Sönümlü frekans, ω_d')]}},a:['Sönüm katsayısı','Sönümlü frekans, ω_d']}]})()});

Q2('ikisd',{t:'İki katlı yapı modelinin doğal frekansları',sure:25,figH:150,base:{m1:2000,m2:1500,k1:800,k2:600},
dig:{cols:[['m1','1. kat kütlesi [kg]',[1000,1200,1500,1800,2000,2200,2500,3000,3500,4000]],['k1','1. kat rijitliği [kN/m]',[400,500,600,700,800,900,1000,1200,1500,2000]],['k2','2. kat rijitliği [kN/m]',[300,400,500,600,700,800,350,450,550,650]]]},
qf:V=>`İki katlı bir çerçeve, kat kütleleri m₁ = ${V.m1} kg, m₂ = ${V.m2} kg ve kat kayma rijitlikleri k₁ = ${V.k1} kN/m, k₂ = ${V.k2} kN/m olan iki serbestlik dereceli bir sistemle modellenmektedir (üst kat serbest).`,
fig:(V,T)=>`<path d="M200 140V80h200v60M200 80V20h200v60" fill="none" stroke="var(--co)" stroke-width="3"/><line x1="160" x2="440" y1="140" y2="140" stroke="var(--ink)" stroke-width="4"/>`+T(300,74,'m₁','middle')+T(300,14,'m₂','middle'),
giv:V=>[['Kütleler','m₁; m₂',`${V.m1}; ${V.m2}`,'kg'],['Rijitlikler','k₁; k₂',`${V.k1}; ${V.k2}`,'kN/m']],
parts:(()=>{const S=V=>TC('ikisd',{m1:V.m1,m2:V.m2,k1:V.k1,k2:V.k2,k3:0});return [
{p:60,q:'Frekans denklemini kurup iki doğal frekansı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[KP(r,'ω₁','ω₁'),KP(r,'ω₂','ω₂')]}},a:['ω₁','ω₂']},
{p:40,q:'Mod şekillerini (X₂/X₁ oranlarını) bulunuz ve yorumlayınız.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3),kpis:[KP(r,'1. mod','1. mod oranı'),KP(r,'2. mod','2. mod oranı')]}},a:['1. mod oranı','2. mod oranı']}]})()});

Q2('routh',{t:'Routh ölçütüyle kazancın kararlılık sınırı',sure:25,figH:120,base:{a:6,b:8},
dig:{cols:[['a','a katsayısı',[3,4,5,6,7,8,9,10,12,15]],['b','b katsayısı',[2,3,4,5,6,8,10,12,14,16]]]},
qf:V=>`Birim geri beslemeli bir sistemin açık çevrim transfer fonksiyonu G(s) = K/[s(s² + ${V.a}s + ${V.b})] olup kapalı çevrim karakteristik denklemi s³ + ${V.a}s² + ${V.b}s + K = 0’dır.`,
fig:boxFig('K/[s(s²+as+b)]'),giv:V=>[['Karakteristik denklem','',`s³ + ${V.a}s² + ${V.b}s + K = 0`,'']],
parts:(()=>{const Kc=V=>V.a*V.b;return [
{p:60,q:'Routh tablosunu kurarak sistemin kararlı olduğu K aralığını bulunuz.',calc:V=>({steps:[`Routh: s³: 1, ${V.b} ; s²: ${V.a}, K ; s¹: (${V.a}·${V.b} − K)/${V.a} ; s⁰: K`,`Kararlılık: K > 0 ve ${V.a}·${V.b} − K > 0 → 0 < K < ${Kc(V)}`],kpis:[['Kritik kazanç',Kc(V),'',2]]}),a:['Kritik kazanç']},
{p:40,q:'Kritik kazançta sistemin salınım frekansını bulunuz. K = 2K_kr için kaç kök sağ yarı düzlemdedir?',calc:V=>{const r=TC('routh',{co:`1 ${V.a} ${V.b} ${2*Kc(V)}`});return {steps:[`Yardımcı polinom: ${V.a}s² + K_kr = 0 → ω = √(K_kr/${V.a}) = √${V.b} = ${fmt(Math.sqrt(V.b),4)} rad/s`].concat(r.steps.slice(-1)),kpis:[['Salınım frekansı',Math.sqrt(V.b),'rad/s',4],KP(r,'İşaret','Sağ yarı düzlem kök sayısı')]}},a:['Salınım frekansı','Sağ yarı düzlem kök sayısı']}]})()});

/* --- Yenilenebilir / Taşıt --- */
Q2('pv',{t:'Çatı tipi güneş enerjisi sistemi',sure:20,figH:120,base:{Pp:550,N:16,G:900,Ta:32,Hy:1700},
dig:{cols:[['N','Panel adedi',[6,8,10,12,14,16,18,20,24,30]],['Hy','Yıllık ışınım [kWh/m²]',[1450,1500,1550,1600,1650,1700,1750,1800,1850,1900]],['Ta','Hava sıcaklığı [°C]',[20,24,28,30,32,34,36,38,40,26]]]},
qf:V=>`Bir evin çatısına ${V.Pp} Wp gücünde ${V.N} adet panel (γ = −%0,34/°C, NOCT = 44 °C) kurulacaktır. Yaz öğlen saatinde ışınım ${V.G} W/m², hava ${V.Ta} °C’dir. Bölgenin yıllık eğik yüzey ışınımı ${V.Hy} kWh/m², performans oranı %80, elektrik fiyatı 3,5 TL/kWh, sistem maliyeti 22 000 TL/kWp’dir.`,
fig:(V,T)=>`<path d="M100 120l60-80h300l-60 80z" fill="var(--co)" opacity=".7"/><circle cx="520" cy="30" r="16" fill="var(--acc)"/>`,
giv:V=>[['Panel','P; N',`${V.Pp} Wp; ${V.N}`,''],['Anlık','G; T_a',`${V.G} W/m²; ${V.Ta} °C`,''],['Yıllık ışınım','H',V.Hy,'kWh/m²']],
parts:(()=>{const S=V=>TC('pv',{Pp:V.Pp,N:V.N,gam:-0.34,noct:44,G:V.G,Ta:V.Ta,Hy:V.Hy,PR:80,fy:3.5,cst:22000});return [
{p:40,q:'Hücre sıcaklığını ve öğlen saatindeki anlık gücü bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[KP(r,'Hücre','Hücre sıcaklığı'),KP(r,'Anlık','Anlık güç')]}},a:['Hücre sıcaklığı','Anlık güç']},
{p:60,q:'Yıllık üretimi ve basit geri ödeme süresini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3),kpis:[MP(r,'Yıllık üretim'),KP(r,'Basit geri','Geri ödeme süresi')]}},a:['Yıllık üretim','Geri ödeme süresi']}]})()});

Q2('kolektor',{t:'Düzlemsel güneş kolektörünün verimi',sure:20,figH:120,base:{G:850,Ti:45,Ta:20,m:180},
dig:{cols:[['G','Işınım [W/m²]',[500,600,650,700,750,800,850,900,950,1000]],['Ti','Giriş sıcaklığı [°C]',[25,30,35,40,45,50,55,60,65,70]]]},
qf:V=>`Optik verimi 0,75, ısı kaybı katsayısı 4,5 W/m²K olan 4 m² alanlı düzlemsel bir kolektöre ${V.G} W/m² ışınım düşmektedir. Kolektöre ${V.Ti} °C’de ${V.m} kg/h su girmekte, hava sıcaklığı ${V.Ta} °C’dir.`,
fig:boxFig('kolektör'),giv:V=>[['Kolektör','F_R(τα); F_RU_L; A','0,75; 4,5; 4 m²',''],['Işınım','G',V.G,'W/m²'],['Sıcaklıklar','T_i; T_a',`${V.Ti}; ${V.Ta}`,'°C']],
parts:(()=>{const S=V=>TC('kolektor',{eo:0.75,ul:4.5,A:4,G:V.G,Ti:V.Ti,Ta:V.Ta,m:V.m,cp:4.18});return [
{p:50,q:'Kolektör verimini ve faydalı ısıyı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[MP(r,'Verim'),KP(r,'Faydalı','Faydalı ısı')]}},a:['Verim','Faydalı ısı']},
{p:50,q:'Suyun çıkış sıcaklığını ve durgunluk sıcaklığını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2),kpis:[KP(r,'Çıkış','Çıkış sıcaklığı'),KP(r,'Durgunluk','Durgunluk sıcaklığı')]}},a:['Çıkış sıcaklığı','Durgunluk sıcaklığı']}]})()});

