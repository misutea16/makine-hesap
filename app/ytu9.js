/* YTÜ sınav tarzı sorular – eksik konular: Akışkanlar, Isı (Çengel), Makel 2, DD, Kontrol, Sayısal, Turbo, Titreşim, İstatistik */
const KX=(r,s,lab)=>{const k=[r.main,...r.kpis].find(k=>k[0].startsWith(s));if(!k)throw new Error('kpi: '+s);return [lab||k[0],k[1],k[2],k[3]]};

ytu('acikkanal',{t:'Beton kanalda düzgün akış ve hidrolik sıçrama',sure:25,figH:120,base:{},
dig:{cols:[['b','Taban genişliği [m]',[1.5,2,2.5,3,1.2,1.8,2.2,2.8,3.5,4]],['y','Akış derinliği [m]',[0.25,0.3,0.35,0.4,0.2,0.3,0.35,0.45,0.5,0.4]],['S0','Taban eğimi',[0.02,0.015,0.012,0.01,0.025,0.018,0.014,0.009,0.008,0.012]]]},
qf:V=>`Taban genişliği ${V.b} m olan dikdörtgen kesitli beton bir kanalda (n = 0,014) taban eğimi ${V.S0}’dir. Akış derinliği ${V.y} m’dir ve akış düzgündür.`,
fig:(V,T)=>`<path d="M220 20V100H380V20" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M220 70H380" stroke="var(--co)" stroke-width="3"/>`+T(300,115,'b')+T(390,85,'y','start'),
giv:V=>[['Kesit','b × y',`${V.b} × ${V.y}`,'m'],['Manning','n','0,014',''],['Eğim','S₀',V.S0,'']],
parts:(()=>{const S=V=>TC('acikkanal',{ks:'Dikdörtgen',b:V.b,n:0.014,S0:V.S0,hes:'Debi',y:V.y});return [
{p:40,q:'Manning denklemiyle kanaldaki debiyi ve ortalama hızı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[MP(r,'Debi'),KX(r,'Ortalama hız','Hız')]}},a:['Debi','Hız']},
{p:30,q:'Froude sayısını ve kritik derinliği bularak akış rejimini belirleyiniz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3,5),kpis:[KX(r,'Froude'),KX(r,'Kritik derinlik')]}},a:['Froude sayısı, Fr','Kritik derinlik, y_c']},
{p:30,q:'Akış ani olarak kritik altına geçerse oluşacak hidrolik sıçramadan sonraki derinliği ve enerji kaybını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(-1),kpis:[KX(r,'Sıçrama sonrası'),KX(r,'Sıçramada')]}},a:['Sıçrama sonrası derinlik, y₂','Sıçramada enerji kaybı']}]})()});

ytu('sinirtabaka',{t:'Rüzgârdaki ilan panosunda sürtünme direnci',sure:20,figH:100,base:{},
dig:{cols:[['U','Rüzgâr hızı [m/s]',[5,6,8,10,12,4,7,9,11,15]],['L','Pano boyu (akış yönü) [m]',[2,3,4,1.5,2.5,5,3.5,2,1,3]]]},
qf:V=>`20 °C’de atmosfer basıncındaki hava, ${V.L} m boyunda ve 1 m genişliğinde ince bir panonun iki yüzeyine paralel olarak ${V.U} m/s hızla akmaktadır. Kritik Reynolds sayısı 5·10⁵’tir.`,
fig:(V,T)=>`<line x1="200" y1="60" x2="420" y2="60" stroke="var(--ink)" stroke-width="4"/><path d="M200 60Q300 50 420 35" fill="none" stroke="var(--co)" stroke-width="2"/>`,
giv:V=>[['Hız','V',V.U,'m/s'],['Pano','L × b',`${V.L} × 1`,'m'],['Hava','T','20','°C']],
parts:(()=>{const S=V=>TC('sinirtabaka',{fl:'Hava',T:20,U:V.U,L:V.L,w:1,x:V.L,ys:2});return [
{p:40,q:'Re_L’yi bulunuz; sınır tabakanın hangi kısmının laminer olduğunu ve arka kenardaki sınır tabaka kalınlığını belirleyiniz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(1,3),kpis:[KX(r,'Re_L'),KX(r,'Geçiş konumu'),KX(r,`x = `,'δ (arka kenar)')]}},a:['Re_L','Geçiş konumu, x_kr','δ (arka kenar)']},
{p:60,q:'Ortalama sürtünme katsayısını ve panoya etkiyen toplam sürtünme kuvvetini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4),kpis:[KX(r,'Ortalama sürtünme'),MP(r,'Sürtünme kuvveti')]}},a:['Ortalama sürtünme katsayısı, C_f','Sürtünme kuvveti']}]})()});

ytu('borutasinim',{t:'Buhar ısıtmalı boruda suyun ısıtılması',sure:25,figH:110,base:{},
dig:{cols:[['m','Su debisi [kg/s]',[0.05,0.08,0.1,0.12,0.15,0.2,0.07,0.09,0.25,0.3]],['L','Boru boyu [m]',[4,5,6,8,10,12,5,7,9,15]],['D','İç çap [mm]',[20,25,25,30,30,40,20,25,40,50]]]},
qf:V=>`İç çapı ${V.D} mm, boyu ${V.L} m olan bir borunun dış yüzeyinde buhar yoğuşmakta ve boru iç yüzeyini 100 °C’de sabit tutmaktadır. Boruya 15 °C’de ${V.m} kg/s debiyle su girmektedir. Akış tam gelişmiş kabul edilecek, türbülanslı akışta Gnielinski korelasyonu kullanılacaktır.`,
fig:(V,T)=>`<rect x="150" y="35" width="300" height="40" fill="var(--l1)" stroke="var(--co)" stroke-width="3"/><path d="M110 55h50" stroke="var(--hot)" stroke-width="3"/>`+T(300,25,'T_s = 100 °C'),
giv:V=>[['Boru','D; L',`${V.D} mm; ${V.L} m`,''],['Su','ṁ; T_g',`${V.m} kg/s; 15 °C`,''],['Yüzey','T_s','100','°C']],
parts:(()=>{const S=V=>TC('borutasinim',{fl:'Su',D:V.D,L:V.L,m:V.m,Ti:15,bs:'Sabit yüzey sıcaklığı',Ts:100,kor:'Gnielinski'});return [
{p:40,q:'Reynolds sayısını, akış rejimini ve ısı taşınım katsayısını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,4),kpis:[KX(r,'Reynolds'),KX(r,'Isı taşınım katsayısı')]}},a:['Reynolds sayısı, Re','Isı taşınım katsayısı, h']},
{p:60,q:'Suyun çıkış sıcaklığını ve suya geçen ısıyı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4,6),kpis:[MP(r,'Çıkış sıcaklığı'),KX(r,'Isı transferi')]}},a:['Çıkış sıcaklığı','Isı transferi, Q̇']}]})()});

ytu('dogaltasinim',{t:'Sıcak su borusundan doğal taşınımla ısı kaybı',sure:20,figH:100,base:{},
dig:{cols:[['D','Boru dış çapı [m]',[0.05,0.06,0.08,0.1,0.12,0.15,0.04,0.07,0.09,0.2]],['Ts','Yüzey sıcaklığı [°C]',[60,70,80,90,65,75,85,95,55,100]]]},
qf:V=>`Dış çapı ${V.D} m olan 6 m uzunluğunda yatay bir sıcak su borusunun dış yüzey sıcaklığı ${V.Ts} °C’dir. Boru 20 °C’deki durgun hava içindedir. Yüzeyin yayıcılığı 0,8’dir; çevre yüzeyler de 20 °C’dedir.`,
fig:(V,T)=>`<circle cx="300" cy="55" r="28" fill="var(--hot)" opacity=".7"/><path d="M280 25C270 10 290 0 285 -5M320 25C330 10 310 0 315 -5" stroke="var(--co)" fill="none" stroke-width="2"/>`,
giv:V=>[['Boru','D; L',`${V.D} m; 6 m`,''],['Sıcaklıklar','T_s; T_∞',`${V.Ts}; 20`,'°C'],['Yayıcılık','ε','0,8','']],
parts:(()=>{const S=V=>TC('dogaltasinim',{geo:'Yatay silindir',L:V.D,w:6,Ts:V.Ts,Tinf:20,eps:0.8});return [
{p:50,q:'Rayleigh sayısını ve doğal taşınım ısı taşınım katsayısını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,4),kpis:[KX(r,'Rayleigh'),KX(r,'Isı taşınım katsayısı')]}},a:['Rayleigh sayısı, Ra','Isı taşınım katsayısı, h']},
{p:50,q:'Taşınımla, ışınımla ve toplam ısı kaybını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4),kpis:[MP(r,'Taşınımla kayıp'),KX(r,'Işınımla'),KX(r,'Toplam')]}},a:['Taşınımla kayıp','Işınımla kayıp, Q̇_ış','Toplam kayıp']}]})()});

ytu('kaymali',{t:'Radyal kaymalı yatakta sürtünme kaybı',sure:20,figH:110,base:{},
dig:{cols:[['d','Mil çapı [mm]',[40,50,60,70,80,45,55,65,75,90]],['n','Devir [d/dk]',[1000,1200,1500,1800,2000,900,1400,1600,2400,3000]],['F','Radyal yük [kN]',[3,4,5,6,8,2.5,4.5,5.5,7,10]]]},
qf:V=>`Çapı ${V.d} mm olan bir mil, genişliği mil çapına eşit bir radyal kaymalı yatakta ${V.n} d/dk ile dönmektedir. Radyal boşluk 0,001·d, yağın dinamik viskozitesi 25 mPa·s, radyal yük ${V.F} kN’dur. Yatak malzemesi için izin verilen yüzey basıncı 5 MPa’dır.`,
fig:(V,T)=>`<circle cx="300" cy="55" r="45" fill="none" stroke="var(--co)" stroke-width="3"/><circle cx="304" cy="60" r="36" fill="var(--l1)" stroke="var(--ink)" stroke-width="2"/>`,
giv:V=>[['Mil','d; b',`${V.d}; ${V.d}`,'mm'],['Devir','n',V.n,'d/dk'],['Yük','F',V.F,'kN'],['Yağ','μ','25','mPa·s']],
parts:(()=>{const S=V=>TC('kaymali',{d:V.d,b:V.d,c:V.d*0.001,n:V.n,F:V.F*1000,mu:25,pem:5});return [
{p:30,q:'Yatağın ortalama yüzey basıncını kontrol ediniz; çevresel hızı ve p·v değerini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KX(r,'Ortalama yüzey'),KX(r,'p·v')]}},a:['Ortalama yüzey basıncı, p','p·v değeri']},
{p:70,q:'Petroff bağıntısıyla sürtünme momentini, sürtünme katsayısını ve güç kaybını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2,5),kpis:[KX(r,'Sürtünme momenti'),KX(r,'Sürtünme katsayısı'),MP(r,'Güç kaybı')]}},a:['Sürtünme momenti (Petroff)','Sürtünme katsayısı, f','Güç kaybı']}]})()});

ytu('helisel',{t:'Helisel dişli redüktörde diş kuvvetleri',sure:20,figH:110,base:{},
dig:{cols:[['P','Güç [kW]',[5,7.5,10,11,15,18.5,22,4,30,37]],['n','Pinyon devri [d/dk]',[1450,960,1450,720,1450,960,1450,2900,960,1450]],['be','Helis açısı [°]',[15,18,20,22,25,12,16,20,24,30]]]},
qf:V=>`${V.P} kW gücündeki bir elektrik motoru ${V.n} d/dk’da helisel dişli çiftinin pinyonunu döndürmektedir. Normal modül 3 mm, pinyon diş sayısı 20, çark diş sayısı 60, helis açısı ${V.be}°, normal kavrama açısı 20°’dir.`,
fig:(V,T)=>`<circle cx="250" cy="55" r="30" fill="none" stroke="var(--co)" stroke-width="3"/><circle cx="350" cy="55" r="60" fill="none" stroke="var(--hot)" stroke-width="3"/>`,
giv:V=>[['Güç; devir','P; n₁',`${V.P} kW; ${V.n} d/dk`,''],['Dişli','m_n; z₁; z₂',`3 mm; 20; 60`,''],['Açılar','β; α_n',`${V.be}°; 20°`,'']],
parts:(()=>{const S=V=>TC('helisel',{mn:3,z1:20,z2:60,be:V.be,an:20,P:V.P,n:V.n});return [
{p:40,q:'Alın modülünü, bölüm dairesi çaplarını ve eksenler arası mesafeyi bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KX(r,'Alın modülü'),KX(r,'Bölüm dairesi'),KX(r,'Eksenler arası')]}},a:['Alın modülü, m_t','Bölüm dairesi çapı, d₁','Eksenler arası mesafe, a']},
{p:60,q:'Pinyona etkiyen teğetsel, radyal ve eksenel diş kuvvetlerini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4,6),kpis:[MP(r,'Teğetsel kuvvet'),KX(r,'Radyal'),KX(r,'Eksenel')]}},a:['Teğetsel kuvvet','Radyal kuvvet, F_r','Eksenel kuvvet, F_a']}]})()});

ytu('zincir',{t:'Konveyör tahrikinde makaralı zincir',sure:20,figH:110,base:{},
dig:{cols:[['P','Güç [kW]',[3,4,5.5,7.5,2.2,4,5.5,3,7.5,9]],['n','Küçük dişli devri [d/dk]',[500,600,700,900,400,750,800,550,1000,1200]],['C','Yaklaşık eksen mesafesi [mm]',[500,560,640,700,450,600,650,520,750,800]]]},
qf:V=>`Bir konveyörü tahrik eden ${V.P} kW’lık redüktör çıkışında 15,875 mm (5/8″) adımlı tek sıra makaralı zincir kullanılmaktadır. Küçük dişli 19 dişli ve ${V.n} d/dk’dır, büyük dişli 57 dişlidir. Yaklaşık eksen mesafesi ${V.C} mm, işletme faktörü 1,3, zincirin kopma yükü 22,2 kN’dur.`,
fig:(V,T)=>`<circle cx="230" cy="55" r="25" fill="none" stroke="var(--co)" stroke-width="3"/><circle cx="380" cy="55" r="45" fill="none" stroke="var(--co)" stroke-width="3"/><path d="M230 30L380 10M230 80L380 100" stroke="var(--hot)" stroke-width="2" stroke-dasharray="4 3"/>`,
giv:V=>[['Güç; devir','P; n₁',`${V.P} kW; ${V.n} d/dk`,''],['Zincir','p; z₁; z₂','15,875 mm; 19; 57',''],['Eksen mesafesi','C',V.C,'mm']],
parts:(()=>{const S=V=>TC('zincir',{p:15.875,z1:19,z2:57,C:V.C,P:V.P,n:V.n,Fk:22.2,ks:1.3});return [
{p:50,q:'Zincir hızını, gerekli bakla sayısını ve gerçek eksen mesafesini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(1,4),kpis:[KX(r,'Zincir hızı'),KX(r,'Bakla sayısı'),KX(r,'Gerçek eksen')]}},a:['Zincir hızı, v','Bakla sayısı (çift), L_p','Gerçek eksen mesafesi']},
{p:50,q:'Zincir çekme kuvvetini ve kopmaya karşı emniyet katsayısını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4,5),kpis:[MP(r,'Zincir kuvveti'),KX(r,'Kopma emniyeti')]}},a:['Zincir kuvveti','Kopma emniyeti, F_B/F_t']}]})()});

ytu('kavrama',{t:'Tek diskli sürtünmeli kavrama',sure:15,figH:100,base:{},
dig:{cols:[['Do','Dış çap [mm]',[200,220,250,280,300,180,240,260,320,350]],['Di','İç çap [mm]',[120,130,150,170,180,110,140,160,200,210]],['T','İletilecek moment [N·m]',[150,180,250,300,400,120,200,280,450,550]]]},
qf:V=>`Bir taşıtın tek diskli kuru kavramasında (iki sürtünme yüzeyi) balataların dış çapı ${V.Do} mm, iç çapı ${V.Di} mm, sürtünme katsayısı 0,3’tür. Kavramanın ${V.T} N·m moment iletmesi istenmektedir; düzgün aşınma kabulü yapılacaktır.`,
fig:(V,T)=>`<rect x="270" y="10" width="20" height="90" fill="var(--co)"/><rect x="300" y="10" width="20" height="90" fill="var(--hot)"/>`,
giv:V=>[['Balata','D; d',`${V.Do}; ${V.Di}`,'mm'],['Sürtünme','μ; z','0,3; 2',''],['Moment','T',V.T,'N·m']],
parts:(()=>{const S=V=>TC('kavrama',{Do:V.Do,Di:V.Di,mu:0.3,z:2,kab:'Düzgün aşınma',hes:'Gereken baskı kuvveti',T:V.T,n:3000});return [
{p:60,q:'Gerekli eksenel baskı kuvvetini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KX(r,'Sürtünme (efektif)'),MP(r,'Baskı kuvveti')]}},a:['Sürtünme (efektif) yarıçapı, r_m','Baskı kuvveti']},
{p:40,q:'Balatadaki en büyük basıncı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2,3),kpis:[KX(r,'En büyük basınç')]}},a:['En büyük basınç, p_max']}]})()});

ytu('laplace',{t:'Laplace dönüşümüyle başlangıç değer problemi',sure:25,figH:100,base:{},
dig:{cols:[['b','y′ katsayısı',[3,5,4,6,7,3,5,8,9,6]],['c','y katsayısı',[2,6,3,8,12,2,4,15,20,5]],['K','Basamak genliği',[4,6,9,8,12,2,8,15,10,10]],['y1','y′(0)',[1,0,2,-1,1,0,2,1,-2,0]]]},
qf:V=>`y″ + ${V.b}y′ + ${V.c}y = ${V.K}·u(t), y(0) = 0, y′(0) = ${V.y1} başlangıç değer problemi Laplace dönüşümüyle çözülecektir.`,
fig:boxFig('ℒ{y″ + by′ + cy}'),giv:V=>[['Denklem','',`y″ + ${V.b}y′ + ${V.c}y = ${V.K}u(t)`,''],['Başlangıç','y(0); y′(0)',`0; ${V.y1}`,'']],
parts:(()=>{const S=V=>TC('laplace',{a:1,b:V.b,c:V.c,y0:0,y1:V.y1,ft:'Basamak K·u(t)',K:V.K,t:1});return [
{p:40,q:'Y(s) ifadesini bulunuz ve kutuplarını belirleyiniz.',calc:V=>{const r=S(V);const ch=proots([1,V.b,V.c]).map(p=>p[0]).sort((a,b)=>a-b);return {steps:r.steps.slice(0,4),kpis:[['Küçük karakteristik kök',ch[0],'',4],['Büyük karakteristik kök',ch[1],'',4]]}},a:['Küçük karakteristik kök','Büyük karakteristik kök']},
{p:60,q:'Kısmi kesirlere ayırarak y(t)’yi bulunuz; y(1) değerini ve son değeri hesaplayınız.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4),kpis:[MP(r,'y(1)'),KX(r,'Son değer')]}},a:['y(1)','Son değer, y(∞)']}]})()});

ytu('kalicihata',{t:'Birim geri beslemeli sistemde kalıcı hata',sure:20,figH:100,base:{},
dig:{cols:[['K','Kazanç K',[10,20,30,40,50,15,25,35,45,60]],['p1','1. kutup',[2,3,2,4,5,1,2,3,4,6]],['p2','2. kutup',[5,6,8,10,10,4,7,9,12,10]]]},
qf:V=>`Birim geri beslemeli bir kontrol sisteminin açık çevrim transfer fonksiyonu G(s) = ${V.K}(s + 1)/[s(s + ${V.p1})(s + ${V.p2})]’dir.`,
fig:boxFig('G(s)'),giv:V=>[['G(s)','',`${V.K}(s + 1)/[s(s + ${V.p1})(s + ${V.p2})]`,'']],
parts:(()=>{const S=V=>TC('kalicihata',{K:V.K,N:'1 1',D:`1 ${V.p1+V.p2} ${V.p1*V.p2} 0`,A:1});return [
{p:30,q:'Kapalı çevrim sistemin kararlılığını kontrol ediniz; sistem tipini belirleyiniz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2).concat(r.steps.slice(-1)),kpis:[MP(r,'Sistem tipi')]}},a:['Sistem tipi']},
{p:70,q:'Hız hata sabitini ve birim rampa girişine kalıcı durum hatasını bulunuz.',calc:V=>{const Kv=V.K/(V.p1*V.p2);return {steps:TC('kalicihata',{K:V.K,N:'1 1',D:`1 ${V.p1+V.p2} ${V.p1*V.p2} 0`,A:1}).steps.slice(2,4),kpis:[['Hız hata sabiti, K_v',Kv,'',4],['Rampa girişi hatası',1/Kv,'',4]]}},a:['Hız hata sabiti, K_v','Rampa girişi hatası']}]})()});

ytu('pid',{t:'Kütle-yay sistemine PI denetleyici',sure:25,figH:100,base:{},
dig:{cols:[['k','Yay sabiti [N/m]',[20,25,30,40,50,15,35,45,60,80]],['Kp','K_P',[100,150,200,250,300,120,180,220,350,400]]]},
qf:V=>`Kütlesi 1 kg, sönüm katsayısı 10 N·s/m ve yay sabiti ${V.k} N/m olan bir sistem birim geri beslemeli kapalı çevrimde kontrol edilmektedir. Önce yalnızca oransal denetleyici (K_P = ${V.Kp}), sonra K_I = 100 eklenerek PI denetleyici kullanılacaktır.`,
fig:boxFig('G_c · G_p'),giv:V=>[['Sistem','m; c; k',`1; 10; ${V.k}`,''],['Denetleyici','K_P; K_I',`${V.Kp}; 0 → 100`,'']],
parts:(()=>{return [
{p:50,q:'Yalnızca P denetleyicide birim basamak girişine kalıcı durum hatasını ve yüzde aşmayı bulunuz.',calc:V=>{const r=TC('pid',{m:1,c:10,k:V.k,Kp:V.Kp,Ki:0,Kd:0});return {steps:r.steps.slice(0,4),kpis:[MP(r,'Kalıcı hata (P)'),KX(r,'Yüzde aşma','Yüzde aşma (P)')]}},a:['Kalıcı hata (P)','Yüzde aşma (P)']},
{p:50,q:'PI denetleyicide kapalı çevrim karakteristik denklemini yazınız; kalıcı hatayı ve yüzde aşmayı bulunuz.',calc:V=>{const r=TC('pid',{m:1,c:10,k:V.k,Kp:V.Kp,Ki:100,Kd:0});return {steps:r.steps.slice(1,5),kpis:[MP(r,'Kalıcı hata (PI)'),KX(r,'Yüzde aşma','Yüzde aşma (PI)')]}},a:['Kalıcı hata (PI)','Yüzde aşma (PI)']}]})()});

ytu('interp',{t:'Ölçüm tablosundan Newton interpolasyonu',sure:20,figH:100,base:{},
dig:{cols:[['Y','y değerleri (x = 1, 2, 4, 5)',['0 3 15 24','1 4 22 41','2 5 11 14','-1 2 20 35','3 7 27 43','0 6 30 48','1 9 49 81','2 3 9 14','5 8 20 29','4 10 46 76']],['xp','Hesap noktası x',[3,3,3,3.5,2.5,3,4.5,1.5,3,2]]]},
qf:V=>`Bir deneyde x = 1, 2, 4, 5 için ölçülen değerler sırasıyla y = ${V.Y.replace(/ /g,', ')} bulunmuştur.`,
fig:boxFig('f[x₀, …, xₙ]'),giv:V=>[['x','','1, 2, 4, 5',''],['y','',V.Y.replace(/ /g,', '),''],['Hesap noktası','x',V.xp,'']],
parts:(()=>{const S=V=>TC('interp',{X:'1 2 4 5',Y:V.Y,xp:V.xp,np:0});return [
{p:50,q:'Newton bölünmüş farklar tablosunu oluşturunuz.',calc:V=>{const r=S(V);const X=[1,2,4,5],Y=V.Y.split(' ').map(Number),T=[Y];for(let k=1;k<4;k++)T.push(T[k-1].slice(0,4-k).map((_,i)=>(T[k-1][i+1]-T[k-1][i])/(X[i+k]-X[i])));return {steps:r.steps.slice(2,3),kpis:[['f[x₀, x₁]',T[1][0],'',4],['f[x₀, x₁, x₂]',T[2][0],'',4],['f[x₀, …, x₃]',T[3][0],'',4]]}},a:['f[x₀, x₁]','f[x₀, x₁, x₂]','f[x₀, …, x₃]']},
{p:50,q:'Üçüncü dereceden interpolasyon polinomuyla istenen noktadaki değeri bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3),kpis:[MP(r,'P(x)')]}},a:['P(x)']}]})()});

ytu('sayturev',{t:'Sonlu farklarla türev ve hata',sure:15,figH:100,base:{},
dig:{cols:[['fx','Fonksiyon',['exp(x)*sin(x)','x^3*ln(x)','sqrt(x)*cos(x)','exp(-x)*x^2','sin(2*x)/x','x*exp(x)','ln(x)/x','cos(x)^2','x^2*sin(x)','exp(x)/x']],['x0','Nokta',[1,2,1.5,1,1,0.5,2,1,1.2,2]]]},
qf:V=>`f(x) = ${V.fx.replace(/\*/g,'·')} fonksiyonunun x = ${V.x0} noktasındaki birinci türevi h = 0,1 adımla sayısal olarak hesaplanacaktır.`,
fig:boxFig('[f(x+h) − f(x−h)]/2h'),giv:V=>[['Fonksiyon','f(x)',V.fx.replace(/\*/g,'·'),''],['Nokta; adım','x₀; h',`${V.x0}; 0,1`,'']],
parts:(()=>{const S=V=>TC('sayturev',{fx:V.fx,x0:V.x0,h:0.1});return [
{p:50,q:'İleri fark (O(h)) ve merkezi fark (O(h²)) ile türevi hesaplayınız.',calc:V=>{const f0=xpr(V.fx),f=x=>f0({x}),x=V.x0,h=0.1;return {steps:S(V).steps.slice(0,3),kpis:[['İleri fark',(f(x+h)-f(x))/h,'',-1],['Merkezi fark',(f(x+h)-f(x-h))/(2*h),'',-1]]}},a:['İleri fark','Merkezi fark']},
{p:50,q:'Gerçek türevi bularak merkezi farkın bağıl hatasını hesaplayınız.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2,4),kpis:[KX(r,'Gerçek f′','Gerçek türev'),KX(r,'Merkezi farkın bağıl','Bağıl hata')]}},a:['Gerçek türev','Bağıl hata']}]})()});

ytu('pelton',{t:'Hidroelektrik santralde Pelton türbini',sure:25,figH:110,base:{},
dig:{cols:[['H','Net düşü [m]',[250,300,350,400,450,500,550,600,320,380]],['Q','Debi [m³/s]',[0.8,1,1.2,1.5,0.9,1.1,1.3,1.6,2,1.4]]]},
qf:V=>`Net düşüsü ${V.H} m olan bir santralde ${V.Q} m³/s debili su iki jetli bir Pelton türbinini çalıştırmaktadır. Nozul hız katsayısı 0,98, kova sapma açısı 165°, kova sürtünme katsayısı 0,95, hız oranı u/V₁ = 0,46’dır. Türbin 750 d/dk’da dönmektedir.`,
fig:(V,T)=>`<circle cx="330" cy="60" r="42" fill="none" stroke="var(--co)" stroke-width="3"/><path d="M150 25h170" stroke="var(--hot)" stroke-width="5"/>`,
giv:V=>[['Düşü; debi','H; Q',`${V.H} m; ${V.Q} m³/s`,''],['Nozul','n_j; C_v','2; 0,98',''],['Kova','β; k; u/V₁','165°; 0,95; 0,46',''],['Devir','n','750','d/dk']],
parts:(()=>{const S=V=>TC('pelton',{H:V.H,Q:V.Q,nj:2,Cv:0.98,be:165,k:0.95,phi:0.46,n:750});return [
{p:40,q:'Jet hızını, kova hızını ve jet çapını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[KX(r,'Jet hızı'),KX(r,'Kova ('),KX(r,'Jet çapı')]}},a:['Jet hızı, V₁','Kova (çevresel) hızı, u','Jet çapı, d_j']},
{p:60,q:'Kovaya aktarılan gücü, hidrolik verimi ve çark çapını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3),kpis:[MP(r,'Güç'),KX(r,'Hidrolik verim'),KX(r,'Çark')]}},a:['Güç','Hidrolik verim, η_h','Çark (kova dairesi) çapı, D']}]})()});

ytu('burultit',{t:'İki diskli kademeli milin burulma titreşimi',sure:25,figH:110,base:{},
dig:{cols:[['m1','1. disk kütlesi [kg]',[40,50,60,30,45,55,35,70,25,80]],['m2','2. disk kütlesi [kg]',[100,120,150,90,110,130,80,160,70,200]],['d2','2. kademe çapı [mm]',[70,80,90,75,85,80,70,100,65,95]]]},
qf:V=>`Bir mil üzerinde çapı 400 mm, kütlesi ${V.m1} kg olan dolu bir disk ile çapı 600 mm, kütlesi ${V.m2} kg olan dolu bir disk bulunmaktadır. Diskler arasındaki çelik mil (G = 80 GPa) 60 mm çaplı 400 mm’lik ve ${V.d2} mm çaplı 600 mm’lik iki kademeden oluşur.`,
fig:(V,T)=>`<line x1="160" y1="60" x2="440" y2="60" stroke="var(--ink)" stroke-width="5"/><rect x="160" y="25" width="14" height="70" fill="var(--co)"/><rect x="430" y="10" width="18" height="100" fill="var(--hot)"/>`,
giv:V=>[['Diskler','m₁; m₂',`${V.m1}; ${V.m2}`,'kg'],['Disk çapları','','400; 600','mm'],['Mil kademeleri','d × l',`60 × 400; ${V.d2} × 600`,'mm']],
parts:(()=>{const S=V=>TC('burultit',{gir:'Kütle ve çap',m1:V.m1,D1:400,m2:V.m2,D2:600,d:`60 ${V.d2}`,l:'400 600',G:80});return [
{p:40,q:'Disklerin kütle eylemsizlik momentlerini ve milin eşdeğer burulma rijitliğini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[['J₁',V.m1*0.4*0.4/8,'kg·m²',4],['J₂',V.m2*0.6*0.6/8,'kg·m²',4],KX(r,'Milin burulma')]}},a:['J₁','J₂','Milin burulma rijitliği, k_t']},
{p:60,q:'Sistemin doğal frekansını, kritik devrini ve düğüm noktasının yerini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3),kpis:[MP(r,'Doğal frekans'),KX(r,'Kritik devir'),KX(r,'Düğümün')]}},a:['Doğal frekans','Kritik devir','Düğümün 1. diske uzaklığı (eşdeğer milde)']}]})()});

ytu('ikiorneklem',{t:'İki tedarikçinin malzeme dayanımının karşılaştırılması',sure:20,figH:100,base:{},
dig:{cols:[['m1','A ortalaması [MPa]',[412,405,398,420,415,408,402,425,410,418]],['m2','B ortalaması [MPa]',[404,400,392,410,409,401,399,415,401,411]],['s1','A std. sapma',[12,10,9,14,11,13,8,15,10,12]]]},
qf:V=>`İki tedarikçiden alınan çelik çubuklarda çekme dayanımı ölçülmüştür. A firmasından 12 numunede ortalama ${V.m1} MPa, standart sapma ${V.s1} MPa; B firmasından 15 numunede ortalama ${V.m2} MPa, standart sapma 10 MPa bulunmuştur. Varyansların eşit olduğu kabul edilerek α = 0,05 düzeyinde iki firmanın ortalama dayanımları arasında fark olup olmadığı test edilecektir.`,
fig:boxFig('H₀: μ₁ = μ₂'),giv:V=>[['A','x̄; s; n',`${V.m1}; ${V.s1}; 12`,''],['B','x̄; s; n',`${V.m2}; 10; 15`,''],['α','','0,05','']],
parts:(()=>{const S=V=>TC('ikiorneklem',{gir:'Özet istatistik',m1:V.m1,s1:V.s1,n1:12,m2:V.m2,s2:10,n2:15,yon:'μ₁ ≠ μ₂',var:'Eşit (havuzlanmış)',al:0.05,d0:0});return [
{p:50,q:'Havuzlanmış standart sapmayı ve test istatistiğini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2,4),kpis:[KX(r,'Havuzlanmış'),MP(r,'Test istatistiği')]}},a:['Havuzlanmış s_p','Test istatistiği']},
{p:50,q:'p-değerini bulup kararınızı veriniz; fark için %95 güven aralığını hesaplayınız.',calc:V=>{const r=S(V),sp=Math.sqrt((11*V.s1**2+14*100)/25),se=sp*Math.sqrt(1/12+1/15),tc=tInv(0.975,25);return {steps:r.steps.slice(4),kpis:[KX(r,'p-değeri'),['Güven aralığı alt sınırı',V.m1-V.m2-tc*se,'MPa',3],['Güven aralığı üst sınırı',V.m1-V.m2+tc*se,'MPa',3]]}},a:['p-değeri','Güven aralığı alt sınırı','Güven aralığı üst sınırı']}]})()});

ytu('orantesti',{t:'İki üretim hattının kusurlu oranı',sure:15,figH:100,base:{},
dig:{cols:[['x1','1. hat kusurlu sayısı',[38,30,42,25,50,35,28,45,33,40]],['x2','2. hat kusurlu sayısı',[22,26,30,15,35,20,24,28,18,30]]]},
qf:V=>`İki üretim hattından rastgele seçilen parçalar incelenmiştir: 1. hattan 300 parçanın ${V.x1}’i, 2. hattan 250 parçanın ${V.x2}’si kusurludur. α = 0,05 düzeyinde 1. hattın kusurlu oranının daha yüksek olduğu söylenebilir mi?`,
fig:boxFig('H₁: p₁ > p₂'),giv:V=>[['1. hat','x₁; n₁',`${V.x1}; 300`,''],['2. hat','x₂; n₂',`${V.x2}; 250`,''],['α','','0,05','']],
parts:(()=>{const S=V=>TC('orantesti',{tur:'İki örneklem',x1:V.x1,n1:300,x2:V.x2,n2:250,yon:'>',al:0.05});return [
{p:50,q:'Örneklem oranlarını, havuzlanmış oranı ve test istatistiğini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(1,3),kpis:[['p̂₁',V.x1/300,'',4],['p̂₂',V.x2/250,'',4],MP(r,'Test istatistiği')]}},a:['p̂₁','p̂₂','Test istatistiği']},
{p:50,q:'p-değerini hesaplayıp karar veriniz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3),kpis:[KX(r,'p-değeri')]}},a:['p-değeri']}]})()});
