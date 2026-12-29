/* ---------- tools10.js araçlarının çözümlü örnekleri (cevaplar hesap motorundan üretilir) ----------
   ornek5.js'ten sonra yüklenir; şemaları sekil2.js içindeki SEKILA'dadır. */
ex2Add('torkguc',[
{t:'Konveyör motorunun torku ve redüktör çıkışı',q:'Bir bantlı konveyörü 4 kW gücünde ve 1430 dev/dk devirli bir motor, çevrim oranı 25 ve verimi %88 olan bir dişli redüktör üzerinden döndürüyor. Motor milindeki torku, redüktör çıkışındaki devri, torku ve gücü hesapla.',
v:{ar:'Tork',P:4,n:1430,i:25,et:88},a:['Çıkış devri, n₂','Çıkış torku, T₂','Çıkış gücü, P₂']},
{t:'Tambur milinden istenen motor gücü',q:'Küçük bir vincin tamburu 45 dev/dk devirle dönerken milinde 320 N·m tork ölçülüyor. Redüktör ve kayıp hesaba katılmadan tambur milindeki gücü kW ve beygir olarak bul.',
v:{ar:'Güç',T:320,n:45,i:1,et:100},a:['Metrik beygir (BG, PS)','Mekanik beygir (hp)']}]);
ex2Add('hidrolik',[
{t:'Kaldırma platformunun hidrolik silindiri',q:'Bir kaldırma platformunda piston çapı 63 mm, mil çapı 36 mm ve stroku 400 mm olan çift etkili bir silindir kullanılıyor. Çalışma basıncı 180 bar, pompa debisi 25 L/dk, silindir verimi %90, pompanın toplam verimi %80. İtme ve çekme kuvvetini, iki yöndeki hızı ve pompayı süren motorun gücünü hesapla.',
v:{D:63,d:36,s:400,p:180,Q:25,em:90,ep:80},a:['Çekme kuvveti, F_ç','İlerleme hızı, v_i','Geri dönüş hızı, v_ç','Pompa motor gücü, P_m']},
{t:'Pres silindirinde tank hattı debisi',q:'Bir hidrolik presin silindirinde piston çapı 160 mm, mil çapı 110 mm, strok 600 mm. Sistem 210 bar basınçla ve 60 L/dk debiyle çalışıyor; silindir verimi %94, pompa verimi %86. Baskı kuvvetini, ilerleme ve geri dönüş sürelerini, geri dönüş sırasında tank hattından geçen debiyi bul.',
v:{D:160,d:110,s:600,p:210,Q:60,em:94,ep:86},a:['Alan oranı, φ = A₁/A₂','İlerleme süresi','Geri dönüş süresi','Geri dönüşte tanka dönen debi']}]);
ex2Add('pnomatik',[
{t:'Kutu itme istasyonunda silindir seçimi',q:'Bir paketleme hattında kutuları bant üzerine itmek için 420 N kuvvet gerekiyor. Piston çapı 40 mm, mil çapı 16 mm ve stroku 250 mm olan çift etkili bir pnömatik silindir 6 bar gösterge basıncıyla dakikada 20 çevrim yapacak. Sürtünme payını %12 al. Silindirin kuvvetini, yük oranını, hava tüketimini bul ve %70 yük oranı için gereken standart çapı seç.',
v:{tp:'Çift etkili',D:40,d:16,s:250,p:6,kay:12,z:20,Fg:420},a:['Yük oranı, F_g/F_i','Hava tüketimi, Q (serbest hava)','%70 yük oranı için en küçük D','Seçilebilecek standart çap']},
{t:'Yay geri dönüşlü sıkma silindiri',q:'Bir bağlama aparatında piston çapı 50 mm ve stroku 25 mm olan tek etkili silindir, iş parçasını 600 N kuvvetle bastırmalı. Geri dönüş yayının kuvveti 80 N, çalışma basıncı 5,5 bar, sürtünme payı %10, çevrim sayısı dakikada 30. İtme kuvvetini, yük oranını ve hava tüketimini hesapla.',
v:{tp:'Tek etkili (yay geri dönüşlü)',D:50,d:20,s:25,Fy:80,p:5.5,kay:10,z:30,Fg:600},a:['Yayın geri çekme kuvveti','Yük oranı, F_g/F_i','Hava tüketimi, Q (serbest hava)']}]);
ex2Add('kilavuz',[
{t:'Dökme demir gövdeye M12 diş açma',q:'Dökme demir bir yatak gövdesine 18 mm derinliğinde M12 diş açılacak. Kılavuz 10 m/dk kesme hızıyla çekilecek. Kılavuz matkabının çapını, kör deliğin delme derinliğini ve kılavuzun devrini bul.',
v:{dis:'M12',Ld:18,V:10},a:['Adım (hatve), P','Somun diş dibi çapı, D₁','Kör delikte delme derinliği','Kılavuz devri, n']},
{t:'M20×1,5 ince dişin ölçüleri',q:'Bir ayar vidası için parçaya M20×1,5 diş açılacak. Diş derinliği 30 mm, kılavuz hızı 8 m/dk. Matkap çapını, cıvatanın diş dibi çapını, gerilme alanını ve bu matkapla elde edilen diş dolgunluğunu hesapla.',
v:{dis:'M20×1,5',Ld:30,V:8},a:['Cıvata diş dibi çapı, d₃','Gerilme alanı, A_s','Diş dolgunluğu','Kılavuz devri, n']}]);
ex2Add('sacbukum',[
{t:'Köşebent için kesilecek sac boyu',q:'1,5 mm kalınlığındaki çelik sacdan dış kenarları 35 mm ve 25 mm olan 90° bir köşebent bükülecek. İç yarıçap 1,5 mm, parça boyu 800 mm, sacın çekme dayanımı 370 MPa, kalıbın V ağzı 12 mm. Kesilecek sacın açınım boyunu ve büküm kuvvetini bul.',
v:{t:1.5,R:1.5,al:90,a:35,b:25,km:'R/t oranından',L:800,Rm:370,V:12},a:['K faktörü','Büküm payı (yay boyu), BA','Büküm kısalması, BD','Büküm kuvveti, F']},
{t:'45° bükülen paslanmaz sac',q:'3 mm kalınlığındaki paslanmaz sac 6 mm iç yarıçapla 45° bükülecek. Dış köşeye kadar ölçülen kenarlar 80 mm ve 60 mm, büküm boyu 1200 mm, çekme dayanımı 600 MPa, V kalıp ağzı 30 mm. Açınım boyunu ve gereken abkant kuvvetini hesapla.',
v:{t:3,R:6,al:45,a:80,b:60,km:'R/t oranından',L:1200,Rm:600,V:30},a:['K faktörü','Büküm payı (yay boyu), BA','Büküm kısalması, BD','Büküm kuvveti, F']}]);
ex2Add('sackesme',[
{t:'Flanş deliği delen presin seçimi',q:'4 mm kalınlığında ve çekme dayanımı 360 MPa olan sacda 52 mm çapında delik açılacak. Kesme dayanımını çekme dayanımının 0,8 katı, tek taraf boşluğu kalınlığın %6’sı, sıyırma payını %12 ve pres güvenlik payını 1,3 al. Kesme kuvvetini, pres için gereken kuvveti ve takım ölçülerini bul.',
v:{sk:'Daire',D:52,is:'Delik açma',t:4,Rm:360,ky:.8,c:6,ks:12,gk:1.3},a:['Kesme çevresi, U','Sıyırma kuvveti, F_s','Pres için kuvvet','Zımba ölçüsü','Matris ölçüsü']},
{t:'Dikdörtgen parça kesme kalıbının ölçüleri',q:'2 mm kalınlığındaki sacdan 80 mm × 50 mm dikdörtgen parçalar kesilecek. Çekme dayanımı 420 MPa, tek taraf boşluk kalınlığın %7’si. Kesme kuvvetini, zımba ve matrisin ölçülerini bul.',
v:{sk:'Dikdörtgen',a:80,b:50,is:'Parça kesme',t:2,Rm:420,ky:.8,c:7,ks:10,gk:1.3},a:['Kesme çevresi, U','Pres için kuvvet','Kesme boşluğu (tek taraf), u','Zımba ölçüsü','Matris ölçüsü']}]);
ex2Add('derincekme',[
{t:'Sığ kapta tek çekme kontrolü',q:'0,8 mm kalınlığındaki sacdan orta çapı 80 mm, yüksekliği 38 mm ve taban köşe yarıçapı 4 mm olan bir kap çekilecek; ağız için 3 mm kırpma payı bırakılacak. Çekme dayanımı 320 MPa, akma dayanımı 180 MPa, ilk çekme katsayısı 0,55, kalıp giriş yarıçapı 5 mm. Taslak çapını, kabın tek çekmede çıkıp çıkmayacağını ve pres kuvvetlerini bul.',
v:{d:80,h:38,r:4,t:.8,kp:3,Rm:320,Re:180,m1:.55,m2:.78,Rd:5},a:['Toplam çekme oranı, β = D₀/d','Kademe sayısı','Çekme kuvveti (1. kademe), F_z','Baskı plakası kuvveti, F_b']},
{t:'Derin kapta kademe çapları',q:'1,2 mm kalınlığındaki sacdan orta çapı 45 mm, yüksekliği 95 mm ve köşe yarıçapı 4 mm olan derin bir kap yapılacak. Kırpma payı 5 mm, ilk çekme katsayısı 0,53, sonraki çekmelerde 0,76. Taslak çapını ve gereken çekme sayısını belirle; ilk çekmenin kuvvetini hesapla (R_m = 340 MPa, R_e = 200 MPa, R_d = 8 mm).',
v:{d:45,h:95,r:4,t:1.2,kp:5,Rm:340,Re:200,m1:.53,m2:.76,Rd:8},a:['Toplam çekme oranı, β = D₀/d','Kademe sayısı','İlk çekme çapı, d₁','Çekme kuvveti (1. kademe), F_z']}]);
ex2Add('haddeleme',[
{t:'Soğuk haddelemede kavrama ve kuvvet',q:'500 mm genişliğindeki az karbonlu çelik sac, çapı 400 mm olan merdanelerle 6 mm’den 4,8 mm’ye soğuk haddeleniyor. Merdane devri 60 dev/dk, sürtünme katsayısı 0,08; malzeme için K = 530 MPa ve n = 0,26. Merdanenin sacı kavrayıp kavramadığını kontrol et, hadde kuvvetini, torku ve gücü bul.',
v:{t0:6,tf:4.8,w:500,D:400,N:60,mu:.08,ak:'Pekleşme eğrisi (soğuk)',K:530,n:.26},a:['En büyük ezme, d_max = μ²·R','Temas boyu, L','Bir merdanenin torku, T','İki merdane için güç, P']},
{t:'Sıcak haddelemede kalın levha',q:'800 mm genişliğindeki çelik levha 60 mm’den 46 mm’ye sıcak haddeleniyor. Merdane çapı 900 mm, devri 30 dev/dk, sürtünme katsayısı 0,35 ve bu sıcaklıkta ortalama akma gerilmesi 110 MPa. Temas boyunu, hadde kuvvetini ve iki merdane için gereken gücü hesapla.',
v:{t0:60,tf:46,w:800,D:900,N:30,mu:.35,ak:'Ortalama değer (sıcak)',Yo:110},a:['En büyük ezme, d_max = μ²·R','Temas boyu, L','Bir merdanenin torku, T','İki merdane için güç, P']}]);
ex2Add('ekstruzyon',[
{t:'Alüminyum çubuğun direkt ekstrüzyonu',q:'Çapı 100 mm ve boyu 150 mm olan alüminyum takoz, direkt ekstrüzyonla 30 mm çaplı çubuğa dönüştürülüyor. K = 180 MPa, n = 0,2; Johnson katsayıları a = 0,8 ve b = 1,5; zımba hızı 6 mm/s. Ekstrüzyon oranını, başlangıçtaki zımba basıncını, kuvveti ve gücü bul.',
v:{D0:100,L0:150,sk:'Dolu daire',Df:30,yn:'Direkt',K:180,n:.2,ja:.8,jb:1.5,v:6},a:['Ekstrüzyon oranı, r_x = A₀/A_f','Ekstrüzyon şekil değişimi, ε_x','Zımba basıncı, p','Güç, P']},
{t:'Profil kesitinde endirekt ekstrüzyon',q:'Çapı 90 mm ve boyu 220 mm olan takozdan, kesit alanı 600 mm² ve çevresi 210 mm olan bir alüminyum profil endirekt yöntemle basılıyor. K = 180 MPa, n = 0,2, a = 0,8, b = 1,4, zımba hızı 8 mm/s. Biçim faktörünü, zımba basıncını ve kuvvetini hesapla.',
v:{D0:90,L0:220,sk:'Başka kesit (alan ve çevre)',Af:600,Cx:210,yn:'Endirekt',K:180,n:.2,ja:.8,jb:1.4,v:8},a:['Ekstrüzyon oranı, r_x = A₀/A_f','Kesit biçim faktörü, K_x','Zımba basıncı, p']}]);
ex2Add('telcekme',[
{t:'Bakır telin tek pasoda çekilmesi',q:'Çapı 2,5 mm olan tavlı bakır tel, yarı açısı 8° olan kalıptan geçirilerek 2,1 mm çapa indiriliyor. Sürtünme katsayısı 0,05, K = 300 MPa, n = 0,5, çıkış hızı 5 m/s. Kesit azalmasını, çekme kuvvetini, gücü ve telin kopup kopmayacağını belirle.',
v:{D0:2.5,Df:2.1,v:5,al:8,mu:.05,K:300,n:.5},a:['Kesit azalması, r','Çekme gerilmesi, σ_d','Gerilme oranı, σ_d/Y_f','Güç, P']},
{t:'Aşırı kesit azalmasında kopma kontrolü',q:'Bir atölyede 5 mm çaplı çelik telin tek pasoda 3 mm’ye çekilmesi düşünülüyor. Kalıp yarı açısı 12°, sürtünme katsayısı 0,1, K = 500 MPa, n = 0,25 ve çıkış hızı 1 m/s. Çekme gerilmesini çıkıştaki akma gerilmesiyle karşılaştır; bu paso yapılabilir mi?',
v:{D0:5,Df:3,v:1,al:12,mu:.1,K:500,n:.25},a:['Kesit azalması, r','Çekme gerilmesi, σ_d','Çıkıştaki akma gerilmesi, Y_f','Gerilme oranı, σ_d/Y_f']}]);
ex2Add('kesmekuvveti',[
{t:'Islah çeliği milde motor gücü yeter mi?',q:'Çapı 80 mm olan 42CrMo4 mil, 4 mm talaş derinliği ve 0,25 mm/dev ilerlemeyle tornalanıyor. Yanaşma açısı 75°, kesme hızı 150 m/dk, aşınma düzeltmesi 1,1, tezgâh verimi %80. Kesme kuvvetini, motordan istenen gücü ve iş milindeki torku bul; 15 kW’lık tezgâh bu işlemi yapabilir mi?',
v:{mz:'42CrMo4',D:80,ap:4,f:.25,kr:75,Vc:150,kd:1.1,et:80},a:['Talaş kalınlığı, h','Özgül kesme direnci, k_c','Motor gücü, P_m','İş milindeki tork, M_c']},
{t:'Alüminyumda kaba tornalama',q:'Çapı 50 mm olan AlMgSi çubuk 2,5 mm talaş derinliği, 0,35 mm/dev ilerleme ve 400 m/dk kesme hızıyla, yanaşma açısı 90° olan yeni bir uçla tornalanıyor. Tezgâh verimi %85. Kesme kuvvetini, motor gücünü ve talaş kaldırma hızını hesapla.',
v:{mz:'AlMgSi (6061, 6082)',D:50,ap:2.5,f:.35,kr:90,Vc:400,kd:1,et:85},a:['Özgül kesme direnci, k_c','Kesme gücü, P_c','Motor gücü, P_m','Talaş kaldırma hızı, Q']}]);
ex2Add('tankhacim',[
{t:'Yatay yakıt tankında kalan yakıt',q:'İç çapı 1200 mm ve iç boyu 2400 mm olan düz alınlı yatay yakıt tankında ölçü çubuğu 350 mm seviye gösteriyor. Yakıtın yoğunluğu 840 kg/m³. Tanktaki yakıtın hacmini ve kütlesini, doluluk oranını ve 60 L/dk debiyle tankın kaç dakikada dolacağını bul.',
v:{tp:'Yatay silindir',D:1200,L:2400,h:350,rho:840,Q:60},a:['Tankın tam hacmi, V_t','Doluluk','Sıvı kütlesi, m','Kalanı doldurma süresi']},
{t:'Küresel su deposunun doluluğu',q:'İç çapı 2500 mm olan küre biçimli su deposunda su, en alt noktadan 1600 mm yüksekliğe kadar dolu. Sudaki hacmi, depo doluluk oranını ve 120 L/dk debiyle kalan bölümün dolma süresini hesapla.',
v:{tp:'Küre',D:2500,h:1600,rho:1000,Q:120},a:['Tankın tam hacmi, V_t','Doluluk','Kalan boş hacim','Kalanı doldurma süresi']}]);
