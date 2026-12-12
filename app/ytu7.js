/* YTÜ sınav tarzı sorular – 3. grup: Makine Elemanları, Isı, Termo, Mukavemet, Atölye araçları */
const H1=r=>r.steps.slice(0,Math.ceil(r.steps.length/2)),H2=r=>r.steps.slice(Math.ceil(r.steps.length/2));

ytu('isi',{t:'Ters akışlı ısı değiştiricide yağın soğutulması',sure:30,figH:150,base:{U:450,A:12,mh:1.8,Thi:110,mc:2.2,Tci:18},
dig:{cols:[['A','Isı transfer alanı A [m²]',[6,8,10,12,14,16,18,20,25,30]],['mh','Yağ debisi [kg/s]',[1,1.2,1.5,1.8,2,2.2,2.5,3,3.5,4]],['Thi','Yağ giriş sıcaklığı [°C]',[80,85,90,95,100,105,110,115,120,130]]]},
qf:V=>`Bir hidrolik sistemin yağı (c_p = 2100 J/kg·K) ters akışlı bir ısı değiştiricide su (c_p = 4180 J/kg·K) ile soğutulmaktadır. Yağ ${V.mh} kg/s debiyle ${V.Thi} °C’de, su ${V.mc} kg/s debiyle ${V.Tci} °C’de girmektedir. Toplam ısı transfer katsayısı ${V.U} W/m²·K, alan ${V.A} m²’dir.`,
fig:(V,T)=>`<path d="M60 50H540M60 110H540" stroke="var(--hot)" stroke-width="3"/><path d="M540 80H60" stroke="var(--co)" stroke-width="3"/>`+yAr(480,50,540,50,'var(--hot)')+yAr(120,80,60,80,'var(--co)')+T(60,40,'yağ','start')+T(540,100,'su','end'),
giv:V=>[['Yağ','ṁ_h; T_h,g',`${V.mh} kg/s; ${V.Thi} °C`,''],['Su','ṁ_c; T_c,g',`${V.mc} kg/s; ${V.Tci} °C`,''],['U; A','',`${V.U} W/m²K; ${V.A} m²`,'']],
parts:(()=>{const S=V=>TC('isi',{tip:'Ters akış',U:V.U,A:V.A,mh:V.mh,cph:2100,Thi:V.Thi,mc:V.mc,cpc:4180,Tci:V.Tci,ThoT:50});return [
{p:40,q:'Isıl kapasite oranını ve NTU’yu bulunuz; etkinlik-NTU yöntemiyle etkinliği hesaplayınız.',calc:V=>{const r=S(V);return {steps:H1(r),kpis:[KP(r,'NTU','NTU'),KP(r,'Cr','Kapasite oranı, Cr'),KP(r,'Etkinlik','Etkinlik, ε')]}},a:['NTU','Kapasite oranı, Cr','Etkinlik, ε']},
{p:60,q:'Isı transfer hızını ve iki akışkanın çıkış sıcaklıklarını bulunuz.',calc:V=>{const r=S(V);return {steps:H2(r),kpis:[MP(r,'Isı transferi'),KP(r,'Sıcak çıkış','Yağ çıkış sıcaklığı'),KP(r,'Soğuk çıkış','Su çıkış sıcaklığı')]}},a:['Isı transferi','Yağ çıkış sıcaklığı','Su çıkış sıcaklığı']}]})()});

ytu('rankine',{t:'Ara ısıtmalı Rankine çevrimi',sure:40,figH:160,base:{Ph:6000,T3:450,Pl:10,Prh:1000,Trh:450,Wt:80},
dig:{cols:[['Ph','Kazan basıncı [kPa]',[3000,4000,5000,6000,7000,8000,9000,10000,12000,15000]],['T3','Türbin giriş sıcaklığı [°C]',[350,400,450,500,550,600,400,450,500,550]],['Prh','Ara ısıtma basıncı [kPa]',[500,600,800,1000,1200,1500,2000,700,900,1100]]]},
qf:V=>`Ara ısıtmalı ideal bir Rankine çevriminde su buharı türbine ${V.Ph/1000} MPa ve ${V.T3} °C’de girmekte, ${V.Prh} kPa’ya genişledikten sonra ${V.T3} °C’ye yeniden ısıtılmakta ve kondenser basıncı olan ${V.Pl} kPa’ya genişlemektedir. Santralin net gücü ${V.Wt} MW’tır.`,
fig:(V,T)=>ykB(T,60,50,90,60,'Kazan')+ykB(T,240,30,90,50,'YB T')+ykB(T,360,30,90,50,'AB T')+ykB(T,460,100,90,50,'Kond.')+ykB(T,240,110,70,40,'Pompa'),
giv:V=>[['Kazan','P; T',`${V.Ph} kPa; ${V.T3} °C`,''],['Ara ısıtma','P; T',`${V.Prh} kPa; ${V.T3} °C`,''],['Kondenser','P',V.Pl,'kPa'],['Net güç','Ẇ',V.Wt,'MW']],
parts:(()=>{const S=V=>TC('rankine',{Ph:V.Ph,T3:V.T3,Pl:V.Pl,rh:'Var',Prh:V.Prh,Trh:V.T3,ett:1,etp:1,Wt:V.Wt});return [
{p:50,q:'Türbin ve pompa işlerini, net işi ve çevrimin ısıl verimini bulunuz.',calc:V=>{const r=S(V);return {steps:H1(r),kpis:[KP(r,'Türbin işi','Türbin işi'),KP(r,'Pompa işi','Pompa işi'),MP(r,'Isıl verim')]}},a:['Türbin işi','Pompa işi','Isıl verim']},
{p:50,q:'Türbin çıkışındaki kuruluk derecesini ve gerekli buhar debisini bulunuz.',calc:V=>{const r=S(V);return {steps:H2(r),kpis:[KP(r,'Türbin çıkış kuruluğu','Çıkış kuruluğu'),KP(r,'Buhar debisi','Buhar debisi')]}},a:['Çıkış kuruluğu','Buhar debisi']}]})()});

ytu('kama',{t:'Kayış kasnağı göbeğinde uygu kaması kontrolü',sure:25,figH:140,base:{T:300,d:45,L:63,pem:100,tem:60},
dig:{cols:[['T','Moment T [N·m]',[100,150,200,250,300,350,400,500,600,700]],['d','Mil çapı d [mm]',[30,35,40,45,50,55,60,65,70,75]],['L','Kama boyu L [mm]',[36,40,45,50,56,63,70,80,90,100]]]},
qf:V=>`${V.T} N·m moment ileten ${V.d} mm çaplı bir mile A tipi (yuvarlak uçlu) DIN 6885 uygu kaması ile kasnak bağlanmıştır. Kama boyu ${V.L} mm, göbek malzemesinin emniyet yüzey basıncı ${V.pem} MPa, kama malzemesinin emniyet kayma gerilmesi ${V.tem} MPa’dır.`,
fig:(V,T)=>`<circle cx="300" cy="75" r="60" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><circle cx="300" cy="75" r="30" fill="var(--l2)" stroke="var(--ink)" stroke-width="2"/><rect x="292" y="36" width="16" height="14" fill="var(--hot)"/>`,
giv:V=>[['Moment','T',V.T,'N·m'],['Mil çapı','d',V.d,'mm'],['Kama boyu','L',V.L,'mm'],['Emniyet değerleri','p_em; τ_em',`${V.pem}; ${V.tem}`,'MPa']],
parts:(()=>{const S=V=>TC('kama',{T:V.T,d:V.d,tip:'A (yuvarlak uçlu)',L:V.L,pem:V.pem,tem:V.tem});return [
{p:30,q:'Tablodan kama kesitini ve kanal derinliklerini seçiniz; taşıyan boyu bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KP(r,'Mil kanal','Mil kanal derinliği'),KP(r,'Taşıyan','Taşıyan boy')]}},a:['Mil kanal derinliği','Taşıyan boy']},
{p:50,q:'Yüzey basıncını ve kesme gerilmesini kontrol ediniz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2,5),kpis:[KP(r,'Çevresel','Çevresel kuvvet'),MP(r,'Yüzey basıncı'),KP(r,'Kesme','Kesme gerilmesi')]}},a:['Çevresel kuvvet','Yüzey basıncı','Kesme gerilmesi']},
{p:20,q:'Yüzey basıncı bakımından gerekli kama boyunu bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(5),kpis:[KP(r,'Gereken kama','Gereken kama boyu')]}},a:['Gereken kama boyu']}]})()});

ytu('civata',{t:'Basınçlı kap kapağı cıvatalarının ön gerilmesi',sure:30,figH:150,base:{P:10,C:0.25,K:0.2},
dig:{cols:[['P','Cıvata başına dış yük P [kN]',[4,6,8,10,12,14,16,18,20,25]],['C','Bağlantı rijitlik oranı C',[0.15,0.18,0.2,0.22,0.25,0.28,0.3,0.32,0.35,0.4]],['K','Moment katsayısı K',[0.15,0.16,0.18,0.2,0.21,0.22,0.15,0.18,0.2,0.2]]]},
qf:V=>`Bir basınçlı kabın kapağı M12, 8.8 sınıfı cıvatalarla bağlanmaktadır. İşletmede her cıvataya ${V.P} kN dış çekme yükü gelmektedir. Bağlantı rijitlik oranı C = ${num_(V.C)}, moment katsayısı K = ${num_(V.K)}’dir. Bağlantı sökülebilir tiptedir (F_i = 0,75·F_p).`,
fig:(V,T)=>ykB(T,200,30,200,30,'kapak')+ykB(T,200,60,200,60,'flanş')+`<rect x="280" y="10" width="40" height="120" fill="none" stroke="var(--hot)" stroke-width="3"/>`,
giv:V=>[['Cıvata','','M12, 8.8',''],['Dış yük','P',V.P,'kN'],['Rijitlik oranı','C',num_(V.C),''],['Moment katsayısı','K',num_(V.K),'']],
parts:(()=>{const S=V=>TC('civata',{m:'M12',cls:'8.8',bt:'Sökülebilir (Fi = 0,75·Fp)',K:V.K,P:V.P,C:V.C});return [
{p:40,q:'Ön gerilme kuvvetini ve gerekli sıkma momentini bulunuz.',calc:V=>{const r=S(V);return {steps:H1(r),kpis:[KP(r,'Ön gerilme','Ön gerilme kuvveti'),MP(r,'Sıkma momenti')]}},a:['Ön gerilme kuvveti','Sıkma momenti']},
{p:60,q:'Cıvata kuvvetini, yük güvenliğini ve ayrılma güvenliğini bulunuz.',calc:V=>{const r=S(V);return {steps:H2(r),kpis:[KP(r,'Cıvata kuvveti','Cıvata kuvveti'),KP(r,'Yük güvenliği','Yük güvenliği'),KP(r,'Ayrılma güvenliği','Ayrılma güvenliği')]}},a:['Cıvata kuvveti','Yük güvenliği','Ayrılma güvenliği']}]})()});

ytu('rulman',{t:'Redüktör milinde rulman ömrü',sure:25,figH:130,base:{C:52,Fr:5,Fa:1.5,n:960},
dig:{cols:[['Fr','Radyal yük F_r [kN]',[2,3,4,5,6,7,8,9,10,12]],['Fa','Eksenel yük F_a [kN]',[0,0.5,1,1.5,2,2.5,3,1.2,0.8,1.8]],['n','Devir n [d/dk]',[500,720,960,1200,1450,1800,2000,2400,2900,3000]]]},
qf:V=>`Bir redüktör milini taşıyan sabit bilyalı rulmanın dinamik yük sayısı C = ${V.C} kN’dur. Rulmana ${V.Fr} kN radyal ve ${V.Fa} kN eksenel yük gelmekte, mil ${V.n} d/dk’da dönmektedir. Eşdeğer yük için X = 0,56, Y = 1,5 (F_a/F_r > e iken; aksi halde X = 1, Y = 0), işletme faktörü 1,2 alınacaktır.`,
fig:(V,T)=>`<circle cx="300" cy="70" r="55" fill="none" stroke="var(--co)" stroke-width="3"/><circle cx="300" cy="70" r="30" fill="none" stroke="var(--co)" stroke-width="3"/>`+[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${300+42*Math.cos(i*Math.PI/4)}" cy="${70+42*Math.sin(i*Math.PI/4)}" r="8" fill="var(--hot)"/>`).join(''),
giv:V=>[['Dinamik yük sayısı','C',V.C,'kN'],['Yükler','F_r; F_a',`${V.Fr}; ${V.Fa}`,'kN'],['Devir','n',V.n,'d/dk']],
parts:(()=>{const S=V=>{const big=V.Fa/V.Fr>0.27;return TC('rulman',{tip:'Bilyalı (p = 3)',C:V.C,Fr:V.Fr,Fa:V.Fa,X:big?0.56:1,Y:big?1.5:0,fd:1.2,n:V.n,gv:'%90',Lh:20000})};return [
{p:40,q:'Eşdeğer dinamik yükü bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KP(r,'Eşdeğer','Eşdeğer dinamik yük')]}},a:['Eşdeğer dinamik yük']},
{p:60,q:'Rulmanın %90 güvenilirlikle ömrünü milyon devir ve saat olarak bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2),kpis:[KP(r,'Nominal ömür, L10h','Ömür (saat)'),KP(r,'Nominal ömür, L10','Ömür (milyon devir)')]}},a:['Ömür (saat)','Ömür (milyon devir)']}]})()});

ytu('yay',{t:'Supap yayının boyutlandırma kontrolü',sure:25,figH:140,base:{dw:4,D:30,na:7,F:250},
dig:{cols:[['dw','Tel çapı d [mm]',[2.5,3,3.5,4,4.5,5,5.5,6,3.2,3.8]],['D','Ortalama çap D [mm]',[18,20,22,25,28,30,32,35,24,26]],['F','Kuvvet F [N]',[100,150,200,250,300,350,400,450,180,220]]]},
qf:V=>`Yay çeliği telinden (G = 79,3 GPa) yapılmış bir basma yayının tel çapı ${num_(V.dw)} mm, ortalama sarım çapı ${V.D} mm, aktif sarım sayısı ${V.na}’dir. Yaya ${V.F} N eksenel kuvvet uygulanmaktadır.`,
fig:(V,T)=>`<path d="M260 20`+Array.from({length:8},(_,k)=>`L${k%2?340:260} ${20+k*15}`).join('')+`" fill="none" stroke="var(--co)" stroke-width="3"/>`+yAr(300,0,300,16,'var(--hot)'),
giv:V=>[['Tel çapı','d',num_(V.dw),'mm'],['Ortalama çap','D',V.D,'mm'],['Aktif sarım','n_a',V.na,''],['Kuvvet','F',V.F,'N']],
parts:(()=>{const S=V=>TC('yay',{dw:V.dw,D:V.D,na:V.na,mal:'Yay çeliği teli (piyano teli)',G:79.3,F:V.F});return [
{p:40,q:'Yay katsayısını ve çökmeyi bulunuz.',calc:V=>{const r=S(V);return {steps:H1(r),kpis:[KP(r,'Yay katsayısı','Yay katsayısı'),KP(r,'Çökme','Çökme')]}},a:['Yay katsayısı','Çökme']},
{p:60,q:'Wahl düzeltmesiyle kayma gerilmesini ve güvenlik katsayısını bulunuz.',calc:V=>{const r=S(V);return {steps:H2(r),kpis:[KP(r,'Wahl','Wahl faktörü'),MP(r,'Kayma gerilmesi'),KP(r,'Güvenlik','Güvenlik katsayısı')]}},a:['Wahl faktörü','Kayma gerilmesi','Güvenlik katsayısı']}]})()});

ytu('kaynak',{t:'Köşe kaynaklı bağlantının dayanım kontrolü',sure:25,figH:140,base:{aa:5,L:250,F:150,Reb:235},
dig:{cols:[['aa','Kaynak kalınlığı a [mm]',[3,4,4,5,5,6,6,7,8,4]],['L','Dikiş boyu L [mm]',[120,150,180,200,250,300,350,400,160,220]],['F','Kuvvet F [kN]',[50,60,80,100,120,150,180,200,90,110]]]},
qf:V=>`İki S235 levha (Re = ${V.Reb} MPa), iki adet ${V.L} mm boyunda a = ${V.aa} mm kalınlığında köşe dikişiyle bağlanmış ve ${V.F} kN statik çekme kuvvetiyle yüklenmiştir. Dikiş kalitesi normal, emniyet katsayısı 1,5’tir.`,
fig:(V,T)=>ykB(T,100,60,220,40,'')+ykB(T,300,40,220,40,'')+`<path d="M300 60l20 20M320 80l-20 0" stroke="var(--hot)" stroke-width="3"/>`+yAr(80,80,40,80,'var(--hot)')+yAr(520,60,560,60,'var(--hot)'),
giv:V=>[['Dikiş','a; L; n',`${V.aa}; ${V.L} mm; 2`,''],['Kuvvet','F',V.F,'kN'],['Malzeme','Re',V.Reb,'MPa']],
parts:(()=>{const S=V=>TC('kaynak',{yon:'Türk kaynakları (a, v₁·v₂·σ_em)',tur:'Köşe kaynağı (kesme)',h:8,aa:V.aa,L:V.L,nd:2,kal:'Normal (v₂ = 0,8)',F:V.F,Reb:V.Reb,S:1.5});return [
{p:40,q:'Hesap dikiş boyunu ve kaynak kesit alanını bulunuz.',calc:V=>{const r=S(V);return {steps:H1(r),kpis:[KP(r,'Hesap dikiş','Hesap dikiş boyu'),KP(r,'Kaynak kesit','Kaynak kesit alanı')]}},a:['Hesap dikiş boyu','Kaynak kesit alanı']},
{p:60,q:'Dikişteki gerilmeyi kaynak emniyet gerilmesiyle karşılaştırınız; bağlantının taşıyabileceği yükü bulunuz.',calc:V=>{const r=S(V);return {steps:H2(r),kpis:[MP(r,'Dikiş gerilmesi'),KP(r,'Kaynak emniyet','Kaynak emniyet gerilmesi'),KP(r,'Taşıyabileceği','Taşınabilir yük')]}},a:['Dikiş gerilmesi','Kaynak emniyet gerilmesi','Taşınabilir yük']}]})()});

ytu('burkulma',{t:'Boru kesitli basma çubuğunun burkulma kontrolü',sure:30,figH:150,base:{L:2.5,dd:60,tt:4,F:60},
dig:{cols:[['L','Çubuk boyu L [m]',[1,1.5,2,2.5,3,3.5,4,4.5,5,1.8]],['dd','Boru dış çapı [mm]',[40,48,50,60,70,76,80,89,100,114]],['F','Bası kuvveti F [kN]',[20,30,40,50,60,70,80,100,120,150]]]},
qf:V=>`İki ucu mafsallı, ${V.L} m boyunda bir S235 çelik çubuk (E = 210 GPa) dış çapı ${V.dd} mm, et kalınlığı ${V.tt} mm olan borudan yapılmıştır. Çubuğa ${V.F} kN eksenel bası kuvveti etkimektedir.`,
fig:(V,T)=>`<line x1="300" y1="20" x2="300" y2="140" stroke="var(--co)" stroke-width="8"/>`+yAr(300,0,300,18,'var(--hot)')+T(310,10,'F','start'),
giv:V=>[['Boy','L',V.L,'m'],['Kesit','D × t',`${V.dd} × ${V.tt}`,'mm'],['Kuvvet','F',V.F,'kN'],['Mesnet','','iki ucu mafsallı','']],
parts:(()=>{const S=V=>TC('burkulma',{yon:'Tetmajer (DIN, Türk kaynakları)',tm:'S235 (St 37)',mes:'İki ucu mafsallı (K = 1)',L:V.L,ks:'Boru',dd:V.dd,tt:V.tt,E:210,Re:235,F:V.F});return [
{p:40,q:'Narinlik derecesini bulunuz; Euler mi Tetmajer bölgesinde mi olduğunu belirtiniz.',calc:V=>{const r=S(V);return {steps:H1(r),kpis:[KP(r,'Atalet yarıçapı','Atalet yarıçapı'),KP(r,'Narinlik','Narinlik derecesi')]}},a:['Atalet yarıçapı','Narinlik derecesi']},
{p:60,q:'Kritik burkulma yükünü ve burkulma güvenliğini bulunuz.',calc:V=>{const r=S(V);return {steps:H2(r),kpis:[MP(r,'Kritik yük'),KP(r,'Burkulma güvenliği','Burkulma güvenliği')]}},a:['Kritik yük','Burkulma güvenliği']}]})()});

ytu('kap',{t:'Silindirik hava tankının et kalınlığı kontrolü',sure:25,figH:130,base:{p:1.2,Di:600,t:6,Re:275},
dig:{cols:[['p','İç basınç p [MPa]',[0.6,0.8,1,1.2,1.5,1.6,2,2.5,3,1]],['Di','İç çap D_i [mm]',[300,400,500,600,700,800,900,1000,1200,450]],['t','Et kalınlığı t [mm]',[4,5,6,7,8,10,12,5,6,8]]]},
qf:V=>`Kapalı uçlu silindirik bir basınçlı hava tankının iç çapı ${V.Di} mm, et kalınlığı ${V.t} mm’dir. Tank ${num_(V.p)} MPa iç basınçla çalışmaktadır. Malzemenin akma dayanımı ${V.Re} MPa, kaynak verimi 1, istenen güvenlik katsayısı 2’dir.`,
fig:(V,T)=>`<rect x="120" y="30" width="360" height="90" rx="45" fill="var(--l1)" stroke="var(--co)" stroke-width="3"/>`+T(300,80,'p','middle'),
giv:V=>[['İç çap','D_i',V.Di,'mm'],['Et kalınlığı','t',V.t,'mm'],['Basınç','p',num_(V.p),'MPa'],['Akma dayanımı','Re',V.Re,'MPa']],
parts:(()=>{const S=V=>TC('kap',{tip:'Silindir (kapalı uçlu)',p:V.p,Di:V.Di,t:V.t,Re:V.Re,ez:1,n:2});return [
{p:50,q:'İnce cidar teorisiyle çevresel ve eksenel gerilmeleri bulunuz.',calc:V=>{const r=S(V);return {steps:H1(r),kpis:[MP(r,'Çevresel gerilme'),KP(r,'Eksenel','Eksenel gerilme')]}},a:['Çevresel gerilme','Eksenel gerilme']},
{p:50,q:'von Mises ölçütüyle güvenliği kontrol ediniz; gerekli et kalınlığını bulunuz.',calc:V=>{const r=S(V);return {steps:H2(r),kpis:[KP(r,'von Mises gerilmesi','von Mises gerilmesi'),KP(r,'Güvenlik (ince','Güvenlik katsayısı'),KP(r,'Gereken et','Gereken et kalınlığı')]}},a:['von Mises gerilmesi','Güvenlik katsayısı','Gereken et kalınlığı']}]})()});

ytu('tolerans',{t:'Kasnak göbeği ile mil arasındaki geçme',sure:20,figH:130,base:{D:40},
dig:{cols:[['D','Anma çapı D [mm]',[12,18,25,30,35,40,50,60,80,100]]]},
qf:V=>`Anma çapı ${V.D} mm olan bir kasnak göbeği ile mil arasında önce H7/g6, sonra H7/p6 geçmesi incelenecektir.`,
fig:(V,T)=>`<rect x="200" y="30" width="200" height="90" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><rect x="260" y="50" width="80" height="50" fill="var(--l2)" stroke="var(--hot)" stroke-width="2"/>`,
giv:V=>[['Anma çapı','D',V.D,'mm'],['Geçmeler','','H7/g6 ve H7/p6','']],
parts:(()=>{const S=(V,s)=>TC('tolerans',{D:V.D,hc:'H7',sc:s});return [
{p:50,q:'H7/g6 geçmesinde sınır ölçüleri, en büyük ve en küçük boşluğu bulunuz; geçme türünü belirtiniz.',calc:V=>{const r=S(V,'g6');return {steps:r.steps,kpis:[KP(r,'En büyük boşluk','En büyük boşluk (H7/g6)'),KP(r,'En küçük boşluk','En küçük boşluk (H7/g6)')]}},a:['En büyük boşluk (H7/g6)','En küçük boşluk (H7/g6)']},
{p:50,q:'H7/p6 geçmesinde en büyük ve en küçük sıkılığı bulunuz.',calc:V=>{const r=S(V,'p6'),bx=KP(r,'En büyük boşluk')[1],bn=KP(r,'En küçük boşluk')[1];return {steps:r.steps.slice(-3).concat([`Sıkılık = −boşluk: S_min = ${nz(-bx)} µm, S_max = ${nz(-bn)} µm → sıkı geçme`]),kpis:[['En küçük sıkılık',-bx,'µm',0],['En büyük sıkılık',-bn,'µm',0]]}},a:['En küçük sıkılık','En büyük sıkılık']}]})()});

ytu('pompayasa',{t:'Frekans konvertörüyle pompa devrinin düşürülmesi',sure:15,figH:120,base:{Q1:120,H1:35,P1:15,n1:2900},
dig:{cols:[['Q1','Anma debisi [m³/h]',[40,60,80,100,120,150,180,200,250,300]],['n2','Yeni devir [d/dk]',[1800,2000,2200,2400,2500,2600,2700,1900,2100,2300]]]},
qf:V=>`Bir pompa ${V.n1} d/dk’da ${V.Q1} m³/h debi, ${V.H1} m basma yüksekliği vermekte ve ${V.P1} kW mil gücü çekmektedir. Frekans konvertörüyle devir ${V.n2} d/dk’ya düşürülecektir (çark çapı değişmiyor).`,
fig:boxFig('n₁ → n₂'),giv:V=>[['Anma noktası','Q; H; P',`${V.Q1} m³/h; ${V.H1} m; ${V.P1} kW`,''],['Devirler','n₁ → n₂',`${V.n1} → ${V.n2}`,'d/dk']],
parts:(()=>{const S=V=>TC('pompayasa',{Q1:V.Q1,H1:V.H1,P1:V.P1,n1:V.n1,D1:200,n2:V.n2,D2:200});return [
{p:60,q:'Benzerlik yasalarıyla yeni debiyi, basma yüksekliğini ve gücü bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps,kpis:[KP(r,'Yeni debi','Yeni debi'),KP(r,'Yeni basma','Yeni basma yüksekliği'),MP(r,'Yeni güç')]}},a:['Yeni debi','Yeni basma yüksekliği','Yeni güç']},
{p:40,q:'Güçteki yüzde tasarrufu bulunuz.',calc:V=>{const r=S(V);return {steps:[`Tasarruf = (1 − P₂/P₁)·100 = %${fmt((1-r.main[1]/V.P1)*100,1)} (güç devrin küpüyle değişir)`],kpis:[['Güç tasarrufu',(1-r.main[1]/V.P1)*100,'%',1]]}},a:['Güç tasarrufu']}]})()});

ytu('sikma',{t:'Montajda cıvata sıkma torkunun belirlenmesi',sure:15,figH:120,base:{},
dig:{cols:[['d','Cıvata boyutu',['M8','M10','M12','M16','M20','M8','M10','M12','M16','M20']],['cl','Mukavemet sınıfı',['8.8','8.8','8.8','8.8','8.8','10.9','10.9','10.9','10.9','12.9']]]},
qf:V=>`Bir makine gövdesi ${V.d}, ${V.cl} sınıfı galvanizsiz cıvatalarla bağlanacaktır. Dişler hafif yağlıdır (μ = 0,12) ve akma sınırının %90’ına kadar sıkılacaktır (VDI 2230).`,
fig:boxFig('M_A'),giv:V=>[['Cıvata','',`${V.d}, ${V.cl}`,''],['Sürtünme','μ','0,12','']],
parts:(()=>{const S=V=>TC('sikma',{d:V.d,cl:V.cl,mu:'0,12 (hafif yağlı, normal)',nu:0.9});return [
{p:100,q:'Montaj ön gerilmesini ve tork anahtarı ayar değerini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps,kpis:[KP(r,'Montaj','Montaj ön gerilmesi'),MP(r,'Sıkma torku')]}},a:['Montaj ön gerilmesi','Sıkma torku']}]})()});

ytu('agirlik',{t:'Konstrüksiyon malzemesinin ağırlık hesabı',sure:10,figH:120,base:{d:60,L:6000,n:12},
dig:{cols:[['d','Mil çapı [mm]',[20,25,30,40,50,60,70,80,90,100]],['n','Adet',[2,4,5,6,8,10,12,15,20,25]]]},
qf:V=>`Bir projede ${V.n} adet, ${V.L/1000} m boyunda Ø${V.d} mm çelik (S235) dolu mil ve aynı sayıda ${V.L/1000} m boyunda 60×6 mm lama kullanılacaktır.`,
fig:boxFig('kg'),giv:V=>[['Mil','Ø; L',`${V.d} mm; ${V.L/1000} m`,''],['Lama','a × t','60 × 6','mm'],['Adet','n',V.n,'']],
parts:(()=>{const M=V=>TC('agirlik',{mat:'Çelik (S235, C45…)',sh:'Yuvarlak dolu mil',d:V.d,L:V.L,n:V.n}),La=V=>TC('agirlik',{mat:'Çelik (S235, C45…)',sh:'Lama / dikdörtgen',a:60,b:6,L:V.L,n:V.n});return [
{p:50,q:'Millerin metre ağırlığını ve toplam ağırlığını bulunuz.',calc:V=>{const r=M(V);return {steps:r.steps,kpis:[KP(r,'Metre','Mil metre ağırlığı'),MP(r,'Millerin toplam ağırlığı')]}},a:['Mil metre ağırlığı','Millerin toplam ağırlığı']},
{p:50,q:'Lamaların toplam ağırlığını bulunuz.',calc:V=>{const r=La(V);return {steps:r.steps,kpis:[MP(r,'Lamaların toplam ağırlığı')]}},a:['Lamaların toplam ağırlığı']}]})()});

ytu('boruolcu',{t:'Tesisat borusunda akış hızı kontrolü',sure:10,figH:120,base:{},
dig:{cols:[['dn','Anma çapı',['DN 25 (1")','DN 32 (1 1/4")','DN 40 (1 1/2")','DN 50 (2")','DN 65 (2 1/2")','DN 80 (3")','DN 100 (4")','DN 25 (1")','DN 40 (1 1/2")','DN 50 (2")']],['Q','Debi [m³/h]',[2,4,6,10,15,20,40,3,5,8]]]},
qf:V=>`Bir ısıtma tesisatında ${V.dn} orta seri (TS EN 10255) çelik boru kullanılmaktadır. Borudan ${V.Q} m³/h su geçmektedir. Gürültü ve aşınmayı önlemek için hızın 0,5–1,5 m/s aralığında olması istenmektedir.`,
fig:boxFig('DN'),giv:V=>[['Boru','',V.dn,''],['Debi','Q',V.Q,'m³/h']],
parts:(()=>{const S=V=>TC('boruolcu',{std:'TS EN 10255 orta seri (siyah / galvaniz)',dn:V.dn,Q:V.Q});return [
{p:100,q:'Borunun iç çapını, akış kesitini ve ortalama hızı bulunuz; hız uygun aralıkta mı?',calc:V=>{const r=S(V);return {steps:r.steps,kpis:[MP(r,'İç çap'),KP(r,'Akış kesiti','Akış kesiti'),KP(r,'Ortalama hız','Ortalama hız')]}},a:['İç çap','Akış kesiti','Ortalama hız']}]})()});

ytu('olcek',{t:'Parçanın resim kâğıdına yerleştirilmesi',sure:10,figH:120,base:{B:140,Hh:110},
dig:{cols:[['L','Parça uzunluğu [mm]',[120,180,250,320,380,450,600,800,1000,1500]]]},
qf:V=>`Boyutları ${V.L} × ${V.B} × ${V.Hh} mm olan bir parçanın ön, üst ve yan görünüşleri çizilecektir. Uygun standart ölçek ve en küçük A serisi kâğıt seçilecektir.`,
fig:boxFig('A?'),giv:V=>[['Parça','L × B × H',`${V.L} × ${V.B} × ${V.Hh}`,'mm'],['Görünüş','','3 görünüş','']],
parts:(()=>{const S=V=>TC('olcek',{L:V.L,B:V.B,Hh:V.Hh,gv:'Ön + üst + yan (3 görünüş)',sc:'1:2',Lg:V.L});return [
{p:60,q:'Görünüşlerin 1:1 yerleşim alanını ve önerilen ölçek ile kâğıdı belirleyiniz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[['Yerleşim genişliği (1:1)',V.L+V.B+30,'mm',0]]}},a:['Yerleşim genişliği (1:1)']},
{p:40,q:'1:2 ölçekte parçanın uzunluğu resimde kaç mm çizilir? Ölçü olarak ne yazılır?',calc:V=>({steps:[`Resimde çizilen boy = ${V.L}·1/2 = ${V.L/2} mm ; ölçü çizgisine gerçek değer ${V.L} yazılır`],kpis:[['Resimdeki çizim boyu',V.L/2,'mm',1]]}),a:['Resimdeki çizim boyu']}]})()});

ytu('mil',{t:'Eğilme ve burulma etkisindeki milin çapı ve flanş cıvataları',sure:25,figH:130,base:{M:300,T:450,Sy:355,F:25},
dig:{cols:[['M','Eğilme momenti M [N·m]',[100,150,200,250,300,350,400,500,600,800]],['T','Burulma momenti T [N·m]',[200,250,300,350,400,450,500,600,700,900]],['F','Cıvata kuvveti F [kN]',[10,15,20,25,30,35,40,50,12,18]]]},
qf:V=>`S355 çelikten (Sy = ${V.Sy} MPa) bir mil kritik kesitte M = ${V.M} N·m eğilme ve T = ${V.T} N·m burulma momentine maruzdur (statik, n = 2). Mile bağlı flanşı iki adet 8.8 sınıfı cıvata taşımakta, cıvatalara toplam ${V.F} kN çekme kuvveti gelmektedir.`,
fig:(V,T)=>`<rect x="100" y="55" width="400" height="40" rx="8" fill="none" stroke="var(--co)" stroke-width="3"/>`+yAr(300,20,300,52,'var(--hot)')+T(310,30,'M, T','start'),
giv:V=>[['Momentler','M; T',`${V.M}; ${V.T}`,'N·m'],['Malzeme','Sy',V.Sy,'MPa'],['Cıvata kuvveti','F',V.F,'kN']],
parts:(()=>{const S=V=>TC('mil',{M:V.M,T:V.T,Sy:V.Sy,n:2,F:V.F,cls:'8.8',nb:2});return [
{p:60,q:'von Mises ve Tresca ölçütlerine göre gerekli mil çapını bulunuz; standart çap seçerek güvenliği kontrol ediniz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,4),kpis:[KP(r,'von Mises','von Mises çapı'),KP(r,'Tresca','Tresca çapı'),KP(r,'Mildeki','Mil güvenliği')]}},a:['von Mises çapı','Tresca çapı','Mil güvenliği']},
{p:40,q:'Flanş cıvatalarının boyutunu seçiniz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4),kpis:[KP(r,'Cıvatadaki','Cıvata güvenliği')]}},a:['Cıvata güvenliği']}]})()});
