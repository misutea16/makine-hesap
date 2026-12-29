/* Sınav tarzı sorular – 1. sınıf: Fizik 1-2, Kimya, Matematik 1-2, Statik (özgün sorular, yeni değerler) */
const KN=(r,s,lab)=>{const k=[r.main,...r.kpis].find(k=>k[0].startsWith(s));if(!k)throw new Error('kpi: '+s);return [lab||k[0],k[1],k[2],k[3]]};

ytu('vektor',{t:'Konum vektörleri ve üçgen alanı',sure:15,figH:120,base:{},
dig:{cols:[['A','A vektörü',['2 -1 3','1 2 -2','3 0 1','-1 4 2','2 2 1','4 -2 0','1 -3 2','0 2 5','3 1 -1','2 -2 3']],['B','B vektörü',['1 3 -1','2 -1 2','-1 2 2','3 1 0','1 -2 3','1 1 4','2 2 -1','4 -1 1','1 3 2','-2 1 1']]]},
qf:V=>`Bileşenleri A = (${V.A.replace(/ /g,', ')}) m ve B = (${V.B.replace(/ /g,', ')}) m olan iki konum vektörü veriliyor.`,
fig:(V,T)=>`<path d="M220 100L360 100M220 100L300 30" stroke="var(--co)" stroke-width="3"/>`+T(365,104,'B','start')+T(300,25,'A','middle'),
giv:V=>[['A','',`(${V.A.replace(/ /g,', ')})`,'m'],['B','',`(${V.B.replace(/ /g,', ')})`,'m']],
parts:[{p:40,q:'A·B skaler çarpımını ve iki vektör arasındaki açıyı bulunuz.',calc:V=>{const r=TC('vektor',{A:V.A,B:V.B,C:''});return {steps:r.steps.slice(2,4),kpis:[KN(r,'A·B','Skaler çarpım'),MP(r,'Aradaki açı')]}},a:['Skaler çarpım','Aradaki açı']},
{p:60,q:'A×B vektörel çarpımını bulunuz; A ve B’nin oluşturduğu üçgenin alanını hesaplayınız.',calc:V=>{const r=TC('vektor',{A:V.A,B:V.B,C:''});return {steps:r.steps.slice(4,5).concat([`Üçgen alanı = |A×B|/2`]),kpis:[KN(r,'|A×B|','|A×B|'),KN(r,'Üçgen','Üçgen alanı')]}},a:['|A×B|','Üçgen alanı']}]});

ytu('bhh',{t:'Ucundan asılı çubuğun salınımı',sure:20,figH:130,base:{g:10},
dig:{cols:[['m','Çubuk kütlesi [kg]',[1,1.5,2,2.5,3,3.5,4,4.5,5,6]],['L','Çubuk boyu [m]',[0.6,0.8,1,1.2,1.5,1.8,2,2.4,0.9,1.6]]]},
qf:V=>`Kütlesi ${V.m} kg ve boyu ${V.L} m olan ince homojen bir çubuk bir ucundan geçen yatay mil etrafında serbestçe dönebilmektedir. Çubuk düşeyden 6° ayrılarak serbest bırakılıyor (g = 10 m/s², küçük açı yaklaşımı).`,
fig:(V,T)=>`<line x1="300" y1="15" x2="330" y2="115" stroke="var(--co)" stroke-width="6"/><circle cx="300" cy="15" r="5" fill="var(--ink)"/><line x1="300" y1="15" x2="300" y2="120" stroke="var(--mut)" stroke-dasharray="4 3"/>`+T(318,60,'θ','start'),
giv:V=>[['Kütle','m',V.m,'kg'],['Boy','L',V.L,'m'],['Genlik','θ₀','6','°']],
parts:(()=>{const S=V=>TC('bhh',{tip:'Fiziksel sarkaç (uçtan asılı çubuk)',m:V.m,L:V.L,A:6,g:10});return [
{p:50,q:'Dönme eksenine göre eylemsizlik momentini ve açısal frekansı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[['Eylemsizlik momenti, I_O',V.m*V.L*V.L/3,'kg·m²',4],KN(r,'Açısal','Açısal frekans')]}},a:['Eylemsizlik momenti, I_O','Açısal frekans']},
{p:50,q:'Salınım periyodunu ve eşdeğer basit sarkaç boyunu bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(1,4),kpis:[MP(r,'Periyot'),['Eşdeğer sarkaç boyu',2*V.L/3,'m',4]]}},a:['Periyot','Eşdeğer sarkaç boyu']}]})()});

ytu('makara',{t:'Kütleli makara üzerinden bağlı iki blok',sure:20,figH:140,base:{g:10,tip:'Dolu disk (I = MR²/2)',h:1},
dig:{cols:[['m1','Asılı kütle m₁ [kg]',[2,3,4,5,6,2.5,3.5,4.5,5.5,8]],['m2','Masadaki kütle m₂ [kg]',[1,2,3,4,2,1.5,2.5,5,3,6]],['M','Makara kütlesi M [kg]',[2,4,2,4,6,1,3,2,4,8]]]},
qf:V=>`Masa üzerindeki ${V.m2} kg’lık blok, kütlesi ${V.M} kg ve yarıçapı 0,1 m olan dolu disk şeklindeki bir makara üzerinden geçen iple ${V.m1} kg’lık asılı bir bloğa bağlıdır. Blok ile masa arasındaki kinetik sürtünme katsayısı 0,2’dir; ip makarada kaymaz (g = 10 m/s²).`,
fig:(V,T)=>ykB(T,150,70,60,30,'m₂')+`<circle cx="370" cy="70" r="28" fill="none" stroke="var(--co)" stroke-width="3"/><line x1="210" y1="75" x2="370" y2="42" stroke="var(--ink)"/><line x1="398" y1="70" x2="398" y2="100" stroke="var(--ink)"/>`+ykB(T,383,100,30,30,'m₁')+`<line x1="60" y1="100" x2="340" y2="100" stroke="var(--ink)" stroke-width="3"/>`,
giv:V=>[['Kütleler','m₁; m₂',`${V.m1}; ${V.m2}`,'kg'],['Makara','M; R',`${V.M} kg; 0,1 m`,''],['Sürtünme','μ_k','0,2','']],
parts:(()=>{const S=V=>TC('makara',{m1:V.m1,m2:V.m2,mu:0.2,tip:'Dolu disk (I = MR²/2)',M:V.M,R:0.1,h:1,g:10});return [
{p:60,q:'Sistemin ivmesini ve makaranın açısal ivmesini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[MP(r,'İvme'),KN(r,'Açısal ivme','Açısal ivme')]}},a:['İvme','Açısal ivme']},
{p:40,q:'İpin iki tarafındaki gerilme kuvvetlerini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3,4),kpis:[KN(r,'Asılı','T₁'),KN(r,'Masa','T₂')]}},a:['T₁','T₂']}]})()});

ytu('coulomb',{t:'İki noktasal yükün alanı ve potansiyeli',sure:15,figH:120,base:{},
dig:{cols:[['q1','q₁ [µC]',[2,3,4,5,6,-2,-3,4,1,8]],['q2','q₂ [µC]',[-3,-2,2,-4,3,4,5,-6,-1,-2]],['py','P’nin yüksekliği y [m]',[0.3,0.4,0.2,0.3,0.4,0.2,0.3,0.4,0.3,0.2]]]},
qf:V=>`q₁ = ${V.q1} µC yükü orijinde, q₂ = ${V.q2} µC yükü (0,4 m; 0) noktasındadır. P noktası (0,2 m; ${V.py} m) konumundadır (k = 9·10⁹ N·m²/C²).`,
fig:(V,T)=>`<circle cx="180" cy="100" r="9" fill="var(--hot)"/><circle cx="420" cy="100" r="9" fill="var(--co)"/><circle cx="300" cy="30" r="4" fill="var(--ink)"/>`+T(180,85,'q₁')+T(420,85,'q₂')+T(310,30,'P','start'),
giv:V=>[['Yükler','q₁; q₂',`${V.q1}; ${V.q2}`,'µC'],['Konumlar','','q₁ (0, 0), q₂ (0,4; 0)','m'],['P','',`(0,2; ${V.py})`,'m']],
parts:(()=>{const S=V=>TC('coulomb',{Q:`${V.q1} 0 0; ${V.q2} 0.4 0`,px:0.2,py:V.py,q0:1});return [
{p:60,q:'P noktasındaki bileşke elektrik alanın bileşenlerini ve büyüklüğünü bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[KN(r,'E_x'),KN(r,'E_y'),MP(r,'|E|')]}},a:['E_x','E_y','|E|']},
{p:40,q:'P noktasındaki potansiyeli ve buraya konan 1 µC’luk yükün potansiyel enerjisini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3,5),kpis:[KN(r,'P’deki','Potansiyel'),KN(r,'q₀’ın potansiyel','Potansiyel enerji')]}},a:['Potansiyel','Potansiyel enerji']}]})()});

ytu('kondansator',{t:'Seri-paralel kondansatör devresi',sure:15,figH:120,base:{},
dig:{cols:[['C1','C₁ [µF]',[2,3,4,6,8,3,4,6,2,5]],['C2','C₂ [µF]',[4,6,4,3,8,6,12,6,6,10]],['V','Gerilim [V]',[12,24,18,12,9,30,24,15,36,20]]]},
qf:V=>`${V.C1} µF ve ${V.C2} µF’lık iki kondansatör önce seri, sonra paralel bağlanarak ${V.V} V’luk bir kaynağa bağlanıyor.`,
fig:(V,T)=>`<path d="M120 60h60M180 35v50M192 35v50M192 60h80M272 35v50M284 35v50M284 60h60" stroke="var(--co)" stroke-width="3" fill="none"/>`+T(186,105,'C₁')+T(278,105,'C₂'),
giv:V=>[['Kapasiteler','C₁; C₂',`${V.C1}; ${V.C2}`,'µF'],['Kaynak','V',V.V,'V']],
parts:[{p:50,q:'Seri bağlamada eşdeğer kapasiteyi, her kondansatörün yükünü ve C₁’in gerilimini bulunuz.',calc:V=>{const r=TC('kondansator',{mod:'Seri bağlı',C:`${V.C1} ${V.C2}`,V:V.V});return {steps:r.steps,kpis:[MP(r,'Seri C_eş'),KN(r,'Toplam yük','Yük (seri)'),['C₁’in gerilimi',r.main[1]*V.V/V.C1,'V',3]]}},a:['Seri C_eş','Yük (seri)','C₁’in gerilimi']},
{p:50,q:'Paralel bağlamada eşdeğer kapasiteyi ve depolanan toplam enerjiyi bulunuz.',calc:V=>{const r=TC('kondansator',{mod:'Paralel bağlı',C:`${V.C1} ${V.C2}`,V:V.V});return {steps:r.steps,kpis:[MP(r,'Paralel C_eş'),KN(r,'Toplam enerji','Enerji (paralel)')]}},a:['Paralel C_eş','Enerji (paralel)']}]});

ytu('manyetik',{t:'Düzgün alandaki kare akım ilmeği',sure:15,figH:120,base:{},
dig:{cols:[['I','Akım [A]',[1,2,3,4,2,1.5,2.5,3,5,4]],['B','Manyetik alan B [T]',['2 -3 0','1 2 0','3 1 0','-2 4 0','2 2 1','4 -1 0','1 -2 2','3 3 0','-1 2 0','2 0 1']]]},
qf:V=>`Kenar uzunluğu 2 m olan kare şeklindeki tek sarımlı bir akım ilmeği xy düzlemindedir ve içinden ${V.I} A akım geçmektedir. Akım yönü yukarıdan bakıldığında saat yönündedir (normal −z yönünde). İlmek B = (${V.B.replace(/ /g,', ')}) T düzgün manyetik alanı içindedir.`,
fig:(V,T)=>`<rect x="240" y="20" width="90" height="90" fill="none" stroke="var(--co)" stroke-width="3"/>`+T(285,70,'I'),
giv:V=>[['Akım','I',V.I,'A'],['Alan','A','4','m²'],['B','',`(${V.B.replace(/ /g,', ')})`,'T']],
parts:(()=>{const S=V=>TC('manyetik',{mod:'Akım ilmeği (dipol)',B:V.B,N:1,I:V.I,A:4,n:'0 0 -1'});return [
{p:50,q:'İlmeğin manyetik dipol momentini ve etkiyen torkun büyüklüğünü bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KN(r,'|μ|'),MP(r,'|τ|')]}},a:['|μ|','|τ|']},
{p:50,q:'İlmeğin manyetik potansiyel enerjisini ve alabileceği en küçük potansiyel enerjiyi bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2),kpis:[KN(r,'Potansiyel','U'),KN(r,'U_min','U_min')]}},a:['U','U_min']}]})()});

ytu('molkutle',{t:'Gaz yoğunluğu ve izotop bolluğu',sure:15,figH:100,base:{},
dig:{cols:[['f','Gaz',['CO2','N2O','SO2','CH4','C3H8','NO2','Cl2','NH3','C2H6','O2']],['T','Sıcaklık [°C]',[-15,0,25,40,-10,10,30,50,20,5]],['P','Basınç [mmHg]',[728,760,700,780,740,720,750,690,770,730]]]},
qf:V=>`${V.T} °C ve ${V.P} mmHg’de bulunan ${kfs(V.f)} gazı için hesap yapılacaktır (C: 12,011; H: 1,008; N: 14,007; O: 15,999; S: 32,06; Cl: 35,45 g/mol; R = 0,08206 L·atm/mol·K).`,
fig:boxFig('PV = nRT'),giv:V=>[['Gaz','',kfs(V.f),''],['Sıcaklık','T',V.T,'°C'],['Basınç','P',V.P,'mmHg']],
parts:(()=>{const S=V=>TC('molkutle',{mod:'Mol kütlesi ve gaz',f:V.f,m:10,T:V.T,P:V.P,Pu:'mmHg (Torr)'});return [
{p:40,q:'Gazın mol kütlesini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,1),kpis:[MP(r,'Mol kütlesi')]}},a:['Mol kütlesi']},
{p:60,q:'Gazın bu koşullardaki yoğunluğunu ve 10 g gazın hacmini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2),kpis:[KN(r,'Gaz yoğ','Yoğunluk'),KN(r,'Gaz hacmi','Hacim')]}},a:['Yoğunluk','Hacim']}]})()});

ytu('cozelti',{t:'Zayıf asit çözeltisinin pH’ı',sure:15,figH:100,base:{},
dig:{cols:[['c','Derişim [M]',[0.1,0.05,0.2,0.15,0.08,0.25,0.12,0.3,0.06,0.18]],['Ka','Ka',[1.8e-5,6.8e-4,4.5e-4,1.3e-5,7.2e-4,3.5e-8,1.8e-4,6.3e-5,1e-5,2.9e-8]]]},
qf:V=>`${V.c} M derişimli bir HA zayıf asit çözeltisi hazırlanmıştır. Asidin iyonlaşma sabiti Ka = ${String(V.Ka).replace('e-','·10⁻')}’dir (25 °C).`,
fig:boxFig('HA ⇌ H⁺ + A⁻'),giv:V=>[['Derişim','C',V.c,'M'],['Asitlik sabiti','Ka',String(V.Ka).replace('e-','·10⁻'),'']],
parts:(()=>{const S=V=>TC('cozelti',{mod:'pH: zayıf asit',c:V.c,Ka:V.Ka});return [
{p:60,q:'Çözeltideki [H₃O⁺] derişimini ve pH’ı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[KN(r,'[H₃O⁺]'),MP(r,'pH')]}},a:['[H₃O⁺]','pH']},
{p:40,q:'Asidin iyonlaşma yüzdesini bulunuz; x ≪ C yaklaşımı geçerli mi?',calc:V=>{const r=S(V);return {steps:r.steps.slice(2),kpis:[KN(r,'İyonlaşma')]}},a:['İyonlaşma yüzdesi']}]})()});

ytu('fonk',{t:'Kübik fonksiyonun ekstremum noktaları',sure:20,figH:120,base:{},
dig:{cols:[['p','x² katsayısı',[-3,-6,3,-9,-3,6,-12,-6,3,-3]],['q','x katsayısı',[-9,9,-24,15,-24,-15,36,-15,-45,-45]]]},
qf:V=>`f(x) = x³ ${V.p<0?'−':'+'} ${Math.abs(V.p)}x² ${V.q<0?'−':'+'} ${Math.abs(V.q)}x + 2 fonksiyonu veriliyor.`,
fig:(V,T)=>`<path d="M180 110C240 -10 300 -10 330 60S420 140 460 10" fill="none" stroke="var(--co)" stroke-width="3"/>`,
giv:V=>[['Fonksiyon','f(x)',`x³ ${V.p<0?'−':'+'} ${Math.abs(V.p)}x² ${V.q<0?'−':'+'} ${Math.abs(V.q)}x + 2`,'']],
parts:(()=>{const fx=V=>`x^3 + ${V.p}*x^2 + ${V.q}*x + 2`,S=V=>TC('fonk',{fx:fx(V),x0:0,a:-20,b:20});const cr=V=>{const d=4*V.p*V.p-12*V.q;return d>0?[(-2*V.p-Math.sqrt(d))/6,(-2*V.p+Math.sqrt(d))/6]:null};return [
{p:50,q:'Fonksiyonun kritik noktalarını bulup yerel maksimum ve minimum değerlerini belirleyiniz.',calc:V=>{const c=cr(V),f=x=>x**3+V.p*x*x+V.q*x+2;return {steps:[`f′(x) = 3x² ${V.p<0?'−':'+'} ${Math.abs(2*V.p)}x ${V.q<0?'−':'+'} ${Math.abs(V.q)} = 0 → x₁ = ${nz(c[0],5)}, x₂ = ${nz(c[1],5)}`,`f″(x) = 6x ${V.p<0?'−':'+'} ${Math.abs(2*V.p)} → f″(x₁) < 0: yerel maksimum ; f″(x₂) > 0: yerel minimum`],kpis:[['Yerel maksimum değeri',f(c[0]),'',4],['Yerel minimum değeri',f(c[1]),'',4]]}},a:['Yerel maksimum değeri','Yerel minimum değeri']},
{p:50,q:'Büküm noktasını ve x = 0’daki teğet doğrunun eğimini bulunuz.',calc:V=>{const xi=-V.p/3,f=x=>x**3+V.p*x*x+V.q*x+2;return {steps:[`f″(x) = 6x + ${2*V.p} = 0 → x = ${nz(xi,5)} (konkavlık değişir) ; f(${nz(xi,5)}) = ${nz(f(xi),5)}`,`f′(0) = ${V.q} → teğet: y = ${V.q}x + 2`],kpis:[['Büküm noktası x',xi,'',4],['x = 0’da teğet eğimi',V.q,'',2]]}},a:['Büküm noktası x','x = 0’da teğet eğimi']}]})()});

ytu('intuyg',{t:'Eğriler arası alan ve dönel cisim hacmi',sure:20,figH:120,base:{},
dig:{cols:[['k','y = k·√x eğrisinin katsayısı k',[1,2,3,1.5,2.5,1,2,3,1.5,2]],['b','Üst sınır x = b',[4,4,1,9,4,9,1,4,4,9]]]},
qf:V=>`y = ${V.k}√x eğrisi, x ekseni ve x = ${V.b} doğrusuyla sınırlı R bölgesi veriliyor.`,
fig:(V,T)=>`<path d="M200 110C220 40 300 30 400 25L400 110Z" fill="var(--l1)" stroke="var(--co)" stroke-width="2.5"/><line x1="180" y1="110" x2="440" y2="110" stroke="var(--ink)"/>`+T(300,90,'R'),
giv:V=>[['Eğri','y',`${V.k}√x`,''],['Aralık','','0 ≤ x ≤ '+V.b,'']],
parts:(()=>{const S=(V,e)=>TC('intuyg',{fx:`${V.k}*sqrt(x)`,gx:'0',a:0,b:V.b,ek:e});return [
{p:30,q:'R bölgesinin alanını bulunuz.',calc:V=>{const r=S(V,'x ekseni');return {steps:[`A = ∫₀^${V.b} ${V.k}√x dx = ${V.k}·(2/3)·${V.b}^(3/2)`,r.steps[0]],kpis:[KN(r,'Eğriler','Alan')]}},a:['Alan']},
{p:35,q:'R bölgesinin x ekseni etrafında döndürülmesiyle oluşan cismin hacmini bulunuz.',calc:V=>{const r=S(V,'x ekseni');return {steps:[`Disk yöntemi: V = π∫₀^${V.b} (${V.k}√x)² dx = π·${V.k*V.k}·${V.b}²/2`,r.steps[1]],kpis:[MP(r,'Hacim (x ekseni)')]}},a:['Hacim (x ekseni)']},
{p:35,q:'Aynı bölgenin y ekseni etrafında döndürülmesiyle oluşan hacmi silindirik kabuk yöntemiyle bulunuz.',calc:V=>{const r=S(V,'y ekseni');return {steps:[`Kabuk: V = 2π∫₀^${V.b} x·${V.k}√x dx = 2π·${V.k}·(2/5)·${V.b}^(5/2)`,r.steps[1]],kpis:[MP(r,'Hacim (y ekseni)')]}},a:['Hacim (y ekseni)']}]})()});

ytu('cokdeg',{t:'Gradyent ve yönlü türev',sure:20,figH:100,base:{},
dig:{cols:[['a','x²y katsayısı',[1,2,3,1,2,3,1,2,1,3]],['p','P noktası',['1 2','2 1','1 -1','-1 2','2 -1','1 1','3 1','-2 1','2 3','1 -2']],['u','Yön vektörü',['3 4','4 -3','1 1','-3 4','5 12','1 -1','12 5','4 3','-1 1','3 -4']]]},
qf:V=>`f(x, y) = ${V.a===1?'':V.a}x²y + xy² − 2y fonksiyonu ve P(${V.p.replace(' ',', ')}) noktası veriliyor. u = (${V.u.replace(' ',', ')}) yönü dikkate alınacaktır.`,
fig:boxFig('∇f · û'),giv:V=>[['Fonksiyon','f',`${V.a===1?'':V.a}x²y + xy² − 2y`,''],['Nokta','P',`(${V.p.replace(' ',', ')})`,''],['Yön','u',`(${V.u.replace(' ',', ')})`,'']],
parts:(()=>{const S=V=>TC('cokdeg',{fx:`${V.a}*x^2*y + x*y^2 - 2*y`,p:V.p,u:V.u});return [
{p:50,q:'P noktasında kısmi türevleri ve gradyentin büyüklüğünü bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(1,3),kpis:[KN(r,'∂f/∂x'),KN(r,'∂f/∂y'),KN(r,'|∇f|','|∇f|')]}},a:['∂f/∂x','∂f/∂y','|∇f|']},
{p:50,q:'u yönündeki yönlü türevi bulunuz ve P’deki teğet düzlemin denklemini yazınız.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3,5),kpis:[MP(r,'Yönlü türev'),KN(r,'f(P)','f(P)')]}},a:['Yönlü türev','f(P)']}]})()});

ytu('kuvvet3b',{t:'Uzay kuvvet sisteminin O noktasına indirgenmesi',sure:25,figH:130,base:{},
dig:{cols:[['F1','F₁ [N]',[320,250,300,350,400,280,360,240,320,300]],['F2','F₂ [N]',[400,300,350,450,250,380,300,420,360,500]],['M','Kuvvet çifti M [N·m]',[250,200,150,300,180,220,260,120,240,160]]]},
qf:V=>`Bir cisme −y yönünde (0,3; 0; 0) m noktasından F₁ = ${V.F1} N, +x yönünde (0; 0,2; 0,15) m noktasından F₂ = ${V.F2} N, +z yönünde (0,3; 0,2; 0) m noktasından F₃ = 400 N kuvvetleri ve −z yönünde M = ${V.M} N·m değerinde bir kuvvet çifti etkimektedir.`,
fig:(V,T)=>`<path d="M300 110V20M300 110L420 125M300 110L190 130" stroke="var(--ink)" fill="none"/>`+T(305,20,'z','start')+T(425,128,'y','start')+T(185,135,'x','end'),
giv:V=>[['Kuvvetler','F₁; F₂; F₃',`${V.F1}; ${V.F2}; 400`,'N'],['Kuvvet çifti','M',V.M,'N·m']],
parts:(()=>{const S=V=>TC('kuvvet3b',{Fs:`0 -${V.F1} 0 0.3 0 0; ${V.F2} 0 0 0 0.2 0.15; 0 0 400 0.3 0.2 0`,Ms:`0 0 -${V.M}`,O:'0 0 0'});return [
{p:30,q:'Bileşke kuvvet vektörünü ve büyüklüğünü bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,1),kpis:[MP(r,'Bileşke kuvvet')]}},a:['Bileşke kuvvet']},
{p:40,q:'Sistemi O noktasında bir kuvvet ve bir kuvvet çiftine indirgeyiniz; momentin büyüklüğünü bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(1,3),kpis:[KN(r,'Bileşke moment','Bileşke moment')]}},a:['Bileşke moment']},
{p:30,q:'R ile M_O arasındaki açıyı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3),kpis:[KN(r,'R ile','Açı')]}},a:['Açı']}]})()});

ytu('halat',{t:'Kasnak üzerinde kaymak üzere olan kayış',sure:15,figH:120,base:{},
dig:{cols:[['T','Bir uçtaki kuvvet [N]',[800,600,1000,750,900,500,1200,650,850,700]],['mu','Sürtünme katsayısı μ',[0.3,0.25,0.35,0.4,0.2,0.3,0.25,0.35,0.4,0.3]],['be','Sarılma açısı [°]',[180,180,150,210,180,240,120,180,160,200]]]},
qf:V=>`Yataklanmış bir mildeki 100 mm yarıçaplı sabit kasnağa geçirilen düz kayışın bir ucuna ${V.T} N’luk kuvvet etki etmektedir. Kayış ile kasnak arasındaki sürtünme katsayısı ${V.mu}, sarılma açısı ${V.be}°’dir.`,
fig:(V,T)=>`<circle cx="300" cy="55" r="40" fill="none" stroke="var(--co)" stroke-width="3"/><path d="M260 55V120M340 55V120" stroke="var(--hot)" stroke-width="3"/>`,
giv:V=>[['Kuvvet','T₂',V.T,'N'],['Sürtünme','μ',V.mu,''],['Sarılma açısı','β',V.be,'°'],['Yarıçap','r','100','mm']],
parts:(()=>{const S=V=>TC('halat',{T:V.T,yer:'Büyük taraf (T₂)',mu:V.mu,be:V.be,r:100});return [
{p:60,q:'Kayışın kaymaması için diğer uçta uygulanması gereken en küçük kuvveti bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[MP(r,'En küçük kuvvet')]}},a:['En küçük kuvvet']},
{p:40,q:'Bu durumda kasnağı dengede tutmak için mile uygulanması gereken momenti bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2,3),kpis:[KN(r,'Sürtünme momenti','Moment')]}},a:['Moment']}]})()});
