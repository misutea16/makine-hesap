/* ---------- ikinci sınıf dersleri: çözümlü örnekler (cevaplar hesap motorundan üretilir) ----------
   Sınav sorularından sonra yüklenir; böylece mevcut örneklerin sırası ve adresleri değişmez. */
const ex2Add=(id,arr)=>{(EX[id]=EX[id]||[]).push(...arr)};

/* Diferansiyel Denklemler */
ex2Add('ode2',[
{t:'Sönümlü kütle-yay sisteminin serbest titreşimi',q:'Kütlesi 2 kg olan bir blok, yay sabiti 50 N/m olan bir yaya bağlı; ortamın sönüm katsayısı 4 N·s/m. Blok denge konumundan 0,05 m çekilip serbest bırakılıyor. Hareket denklemi 2y″ + 4y′ + 50y = 0. Doğal frekansı ve sönüm oranını bul, hareketin türünü belirle.',
v:{a:2,b:4,c:50,ft:'0 (homojen)',y0:.05,v0:0,tm:6},a:['Doğal frekans, ωₙ = √(c/a)','Sönüm oranı, ζ = b/(2√(ac))'],n:'ζ < 1 olduğu için blok genliği giderek küçülen bir salınım yapar.'},
{t:'Zorlanmış titreşimde kalıcı yanıt',q:'Bir makine tablası y″ + 0,6y′ + 16y = 5·cos(3t) denklemiyle titreşiyor. Başlangıçta tabla durgun ve denge konumunda: y(0) = 0, y′(0) = 0. Sistemin doğal frekansını, sönüm oranını ve çözümün türünü bul. Uyarı frekansı doğal frekansa yakın mı?',
v:{a:1,b:.6,c:16,ft:'F₀·cos(ωt)',F0:5,w:3,y0:0,v0:0,tm:12},a:['Doğal frekans, ωₙ = √(c/a)','Sönüm oranı, ζ = b/(2√(ac))'],n:'ωₙ = 4 rad/s ve ω = 3 rad/s. Oran 0,75 olduğu için kalıcı genlik, statik sehimin yaklaşık iki katına çıkar.'},
{t:'Aşırı sönümlü kapı kapatıcı',q:'Bir kapı kapatıcının hareketi y″ + 9y′ + 8y = 0 denklemiyle veriliyor. Kapı y(0) = 1 rad açıklıktan, y′(0) = 0 ile bırakılıyor. Sönüm oranını bul ve kapının salınım yapıp yapmayacağını belirle.',
v:{a:1,b:9,c:8,ft:'0 (homojen)',y0:1,v0:0,tm:6},a:['Doğal frekans, ωₙ = √(c/a)','Sönüm oranı, ζ = b/(2√(ac))'],n:'ζ > 1 olduğu için kapı salınım yapmadan, yavaşça kapanır.'}]);
ex2Add('ode1',[
{t:'Çelik bilyenin havada soğuması',q:'300 °C’ye ısıtılmış, kütlesi 0,11 kg ve yüzey alanı 0,0028 m² olan çelik bir bilye (c = 460 J/kg·K) 25 °C’lik havada soğuyor. Isı taşınım katsayısı h = 30 W/m²·K. Bilye içinde sıcaklığı her yerde aynı kabul et. Bilyenin 100 °C’ye düşmesi ne kadar sürer?',
v:{md:'Newton soğuma (h, A, m, c, T∞)',h:30,A:.0028,m:.11,cc:460,Ti:25,y0:300,yh:100,tm:0},a:['Zaman sabiti, τ = 1/p','Kararlı değer, y∞ = q/p']},
{t:'Kondansatörün dolma süresi',q:'Başlangıçta boş olan 500 µF’lık bir kondansatör, 100 kΩ’luk bir direnç üzerinden 100 V’luk bir kaynağa bağlanıyor. Kondansatör gerilimi için denklem dV/dt + V/(RC) = V_k/(RC), yani dV/dt + 0,02V = 2. Gerilimin 50 V’a ulaşması ne kadar sürer? Kondansatör sonunda hangi gerilime dolar?',
v:{md:'Doğrudan (p, q)',p:.02,q:2,y0:0,yh:50,tm:0},a:['Zaman sabiti, τ = 1/p','Kararlı değer, y∞ = q/p'],n:'Zaman sabiti τ = RC = 100 000 · 0,0005 = 50 s’dir. Gerilim, yaklaşık 5τ sonra kaynak gerilimine çok yaklaşır.'}]);
ex2Add('laplace',[
{t:'Laplace dönüşümüyle basamak yanıtı',q:'y″ + 5y′ + 6y = 3·u(t) denklemini y(0) = 0, y′(0) = 0 başlangıç koşullarıyla Laplace dönüşümü kullanarak çöz. t = 1 s’deki değeri ve sistemin son değerini bul.',
v:{a:1,b:5,c:6,y0:0,y1:0,ft:'Basamak K·u(t)',K:3,k:1,t:1},a:['Karakteristik kökler','Sistem','Son değer, y(∞)']},
{t:'Darbe girişine yanıt',q:'Bir ölçü aletinin göstergesi y″ + 4y′ + 13y = 2·δ(t) denklemine uyuyor ve başlangıçta durgun. Laplace dönüşümüyle t = 0,5 s’deki konumunu bul. Sistemin karakteristik köklerini yorumla.',
v:{a:1,b:4,c:13,y0:0,y1:0,ft:'İmpuls K·δ(t)',K:2,k:1,t:.5},a:['Karakteristik kökler','Sistem','Son değer, y(∞)']}]);

/* Sayısal Yöntemler */
ex2Add('kok',[
{t:'Küresel tankta su yüksekliği',q:'Yarıçapı 1 m olan küresel bir tankta, h derinliğindeki suyun hacmi V = πh²(3R − h)/3 ile bulunur. Tanka 2 m³ su konursa su yüksekliği ne olur? Denklemi f(h) = πh²(3 − h)/3 − 2 = 0 biçiminde yaz ve [0, 2] aralığında ikiye bölme yöntemiyle çöz.',
v:{fx:'pi*x^2*(3-x)/3 - 2',yon:'İkiye bölme',a:0,b:2,tol:.0001,nmax:60},a:['f(kök)','İterasyon sayısı']},
{t:'Newton-Raphson ile x·eˣ = 2',q:'x·eˣ = 2 denkleminin kökünü Newton-Raphson yöntemiyle bul. Başlangıç değeri olarak x₀ = 1 al ve bağıl hata %0,0001’in altına inene kadar devam et.',
v:{fx:'x*exp(x) - 2',yon:'Newton-Raphson',a:1,b:2,tol:.0001,nmax:50},a:['f(kök)','İterasyon sayısı','Son bağıl hata']}]);
ex2Add('integral',[
{t:'Parabol yayının uzunluğu',q:'y = x² eğrisinin x = 0 ile x = 1 arasındaki yay uzunluğu L = ∫₀¹ √(1 + 4x²) dx ile bulunur. İntegrali n = 6 aralıkla yamuk ve Simpson kurallarıyla hesapla, sonuçları karşılaştır.',
v:{fx:'sqrt(1+4*x^2)',a:0,b:1,n:6},a:['Yamuk kuralı','Simpson 1/3','Referans (n = 2000 Simpson)']},
{t:'Logaritma fonksiyonunun integrali',q:'∫₁³ ln(x) dx integralini n = 6 aralıkla yamuk, Simpson 1/3 ve Gauss yöntemleriyle hesapla. Kesin değer 3·ln3 − 2 ≈ 1,2958 olduğuna göre hangi yöntem daha doğru?',
v:{fx:'ln(x)',a:1,b:3,n:6},a:['Yamuk kuralı','Simpson 1/3','Gauss 2 nokta','Gauss 3 nokta']}]);
ex2Add('regresyon',[
{t:'Yay deneyinde doğrusal regresyon',q:'Bir yaya asılan yüklerle uzamalar ölçülmüş: F = 0, 1, 2, 3, 4, 5 N için uzama x = 0,1; 2,1; 3,9; 6,2; 7,9; 10,1 mm. En küçük kareler yöntemiyle doğrusal model kur, R² değerini bul ve 6 N yükteki uzamayı tahmin et.',
v:{xs:'0 1 2 3 4 5',ys:'0.1 2.1 3.9 6.2 7.9 10.1',md:'Doğrusal',xp:6},a:['Belirlilik katsayısı, R²','x = 6 için tahmin']},
{t:'Soğuma verisine üstel model',q:'Soğuyan bir parçanın ortamla sıcaklık farkı dakika dakika ölçülmüş: t = 0, 1, 2, 3, 4, 5 dk için ΔT = 80; 61; 47; 36; 28; 21 °C. y = a·e^(bx) modelini uydur ve 7. dakikadaki sıcaklık farkını tahmin et.',
v:{xs:'0 1 2 3 4 5',ys:'80 61 47 36 28 21',md:'Üstel (y = a·e^(bx))',xp:7},a:['Belirlilik katsayısı, R²','x = 7 için tahmin']}]);
ex2Add('odesay',[
{t:'Euler, Heun ve RK4 karşılaştırması',q:'dy/dx = −2xy, y(0) = 1 başlangıç değer problemini h = 0,1 adımla x = 1’e kadar Euler, Heun ve RK4 yöntemleriyle çöz. Kesin çözüm y = e^(−x²) ile karşılaştır.',
v:{fx:'-2*x*y',x0:0,y0:1,h:.1,n:10,ex:'exp(-x^2)'},a:['Euler','Heun','Kesin değer','Euler bağıl hatası']}]);
ex2Add('interp',[
{t:'Su viskozitesi tablosundan ara değer',q:'Suyun dinamik viskozitesi (mPa·s) 20, 40, 60 ve 80 °C’de sırasıyla 1,002; 0,653; 0,467 ve 0,355. Lagrange polinomuyla 50 °C’deki viskoziteyi bul.',
v:{X:'20 40 60 80',Y:'1.002 0.653 0.467 0.355',xp:50,np:0},a:['Polinom derecesi']}]);
ex2Add('sayturev',[
{t:'Sayısal türev ve Richardson iyileştirmesi',q:'f(x) = x³·e^(−x) fonksiyonunun x₀ = 1’deki türevini h = 0,1 ile merkezi farkla hesapla. Richardson yöntemiyle sonucu iyileştir ve gerçek değerle karşılaştır.',
v:{fx:'x^3*exp(-x)',x0:1,h:.1},a:['Gerçek f′(x₀) (referans)','Merkezi farkın bağıl hatası','Richardson sonucu']}]);

/* Dinamik */
ex2Add('yuvarlanma',[
{t:'Eğik düzlemde yuvarlanan dolu küre',q:'Kütlesi 2 kg, yarıçapı 0,1 m olan dolu bir küre, 20° eğimli bir düzlemde durgun hâlden bırakılıyor. Statik sürtünme katsayısı 0,3. Küre kaymadan yuvarlanır mı? 4 m sonra hızını ve bu yolu ne kadar sürede aldığını bul.',
v:{sk:'Dolu küre',m:2,r:.1,th:20,L:4,mu:.3,mk:.25},a:['Düzlem sonunda hız','Süre','Kaymama için gereken μ']},
{t:'Rampadan inen boru',q:'Kütlesi 8 kg, yarıçapı 0,2 m olan ince cidarlı bir boru, 15° eğimli 5 m uzunluğundaki bir rampadan durgun hâlden kaymadan yuvarlanıyor (μ = 0,2). Sürtünme kuvvetini, rampa sonundaki hızı ve toplam kinetik enerjinin ne kadarının dönme enerjisi olduğunu bul.',
v:{sk:'İnce cidarlı halka / boru',m:8,r:.2,th:15,L:5,mu:.2,mk:.15},a:['Düzlem sonunda hız','Sürtünme kuvveti','Dönme enerjisi payı']}]);
ex2Add('darbe2d',[
{t:'Duran topa eğik çarpma',q:'Kütlesi 0,17 kg olan bir top 3 m/s hızla, aynı kütlede duran ikinci bir topa çarpıyor. Çarpma anında birinci topun hızı, merkezleri birleştiren doğruyla (n ekseni) 40° açı yapıyor. Toklama katsayısı e = 0,95. Sürtünmesiz kabul ederek çarpışma sonrası hızları ve enerji kaybını bul.',
v:{m1:.17,v1:3,a1:40,m2:.17,v2:0,a2:0,e:.95},a:['v₁′ yönü (n’den)','v₂′ yönü (n’den)','Enerji kaybı','Kayıp oranı']},
{t:'Karşılıklı gelen iki diskin çarpışması',q:'Hava masasında 0,5 kg’lık bir disk 4 m/s ile n eksenine 25° açıyla, 0,8 kg’lık başka bir disk 2 m/s ile 200° açıyla gelip çarpışıyor. e = 0,7 ise çarpışma sonrası hızları ve kinetik enerji kaybını bul.',
v:{m1:.5,v1:4,a1:25,m2:.8,v2:2,a2:200,e:.7},a:['v₁′ yönü (n’den)','v₂′ yönü (n’den)','Enerji kaybı']}]);
ex2Add('isenerji',[
{t:'Eğik düzlemden kayan blok yaya çarpıyor',q:'Kütlesi 3 kg olan bir blok, 25° eğimli bir düzlemde durgun hâlden bırakılıyor. Blok 1,5 m kaydıktan sonra yay sabiti 1500 N/m olan bir yaya çarpıyor. Kinetik sürtünme katsayısı 0,15. İş-enerji ilkesiyle blokun yaya çarpma hızını ve yayın en büyük sıkışmasını bul.',
v:{m:3,th:25,mu:.15,d:1.5,v0:0,k:1500,g:9.81},a:['Yaya çarpma hızı, v₁','Yaydaki en büyük kuvvet','Sürtünmeyle kaybedilen enerji']}]);

/* Malzeme Bilimi */
ex2Add('cekme',[
{t:'Alüminyum alaşımında çekme deneyi',q:'İlk çapı 8 mm, ölçü boyu 40 mm olan alüminyum bir çubuk çekiliyor. Akma kuvveti 13,6 kN, en büyük kuvvet 15,6 kN. Kopma sonrası ölçü boyu 44,8 mm, kopma yerindeki çap 6,4 mm. Elastik bölgede 8 kN kuvvette uzama 0,0922 mm. Akma ve çekme dayanımını, kopma uzamasını, kesit daralmasını ve elastisite modülünü bul.',
v:{d0:8,L0:40,Fe:13.6,Fm:15.6,Lu:44.8,du:6.4,Fel:8,dLel:.0922},a:['Akma dayanımı, R_e','Kopma uzaması, A','Kesit daralması, Z','Elastisite modülü, E']},
{t:'Yapı çeliğinde çekme deneyi',q:'Çapı 12 mm, ölçü boyu 60 mm olan bir yapı çeliği numunesinde akma kuvveti 40,7 kN, en büyük kuvvet 58,8 kN ölçülüyor. Kopmadan sonra boy 73,2 mm, kopma yerindeki çap 7,6 mm. 20 kN kuvvette elastik uzama 0,0518 mm. Malzemenin mekanik özelliklerini ve akma oranını bul.',
v:{d0:12,L0:60,Fe:40.7,Fm:58.8,Lu:73.2,du:7.6,Fel:20,dLel:.0518},a:['Akma dayanımı, R_e','Akma oranı, R_e/R_m','Kopma uzaması, A','Elastisite modülü, E']}]);
ex2Add('fec',[
{t:'%0,25 karbonlu çeliğin oda sıcaklığındaki yapısı',q:'Karbon oranı %0,25 olan bir çelik ötektoid sıcaklığının hemen altına yavaşça soğutuluyor. Kaldıraç kuralıyla perlit ve ötektoid öncesi ferrit oranlarını, ayrıca ferrit ve sementit faz oranlarını bul.',
v:{C:.25},a:['Perlit oranı','Ötektoid öncesi ferrit oranı','Ferrit (α) oranı (faz)','Sementit (Fe₃C) oranı (faz)']},
{t:'Ötektoid üstü çelikte sementit ağı',q:'Karbon oranı %1,1 olan bir takım çeliği yavaşça soğutuluyor. Ötektoid sıcaklığının hemen altında yapıyı belirle ve kaldıraç kuralıyla perlit ile faz oranlarını bul.',
v:{C:1.1},a:['Perlit oranı','Ferrit (α) oranı (faz)','Sementit (Fe₃C) oranı (faz)']}]);

/* Ölçme Tekniği */
ex2Add('olcumseri',[
{t:'Mikrometreyle ölçülen mil çapı',q:'Bir mil çapı mikrometreyle 8 kez ölçülüyor (mm): 24,982; 24,985; 24,979; 24,984; 24,981; 24,986; 24,983; 24,980. Mikrometrenin çözünürlüğü 0,001 mm, kalibrasyon belirsizliği (standart) 0,002 mm. %95 güvenle sonucu yaz.',
v:{xs:'24.982 24.985 24.979 24.984 24.981 24.986 24.983 24.980',gv:'%95',res:.001,uc:.002},a:['Ortalama','Standart sapma, s','Birleşik standart belirsizlik, u_c','Genişletilmiş belirsizlik (%95)']}]);
ex2Add('belirsizlik',[
{t:'Silindirin yoğunluğu ve belirsizliği',q:'Çelik bir silindirin kütlesi m = 45,2 ± 0,1 g, çapı d = 2,005 ± 0,002 cm ve boyu h = 1,81 ± 0,002 cm ölçülüyor. Yoğunluk ρ = 4m/(πd²h). Belirsizliklerin yayılımıyla yoğunluğun birleşik belirsizliğini bul.',
v:{fx:'4*m/(pi*d^2*h)',vs:'m 45.2 0.1; d 2.005 0.002; h 1.81 0.002'},a:['Birleşik standart belirsizlik, u_c','Bağıl belirsizlik','Genişletilmiş (k = 2)']},
{t:'Otomobilin kinetik enerjisi ve belirsizliği',q:'Bir arabanın hızı v = 13,9 ± 0,2 m/s, kütlesi m = 1250 ± 10 kg ölçülüyor. Kinetik enerji E = 0,5·m·v². Enerjinin birleşik belirsizliğini ve en kötü durum belirsizliğini bul. Hangi ölçümü iyileştirmek daha etkili olur?',
v:{fx:'0.5*m*v^2',vs:'m 1250 10; v 13.9 0.2'},a:['Sonuç, y','Birleşik standart belirsizlik, u_c','En kötü durum (doğrusal toplam)'],n:'v ifadede karesiyle geçtiği için bağıl belirsizliği iki katına çıkar; hızı daha hassas ölçmek daha etkilidir.'}]);
ex2Add('kopru',[
{t:'Tam köprüden şekil değişimi',q:'Eğilmeye çalışan bir kirişe tam köprü düzeninde dört gerinim ölçer yapıştırılmış (k = 2,05). Uyarma gerilimi 10 V ve köprü çıkışında 4,5 mV okunuyor. Kirişin yüzeyindeki şekil değişimini ve E = 200 GPa için gerilmeyi bul.',
v:{tp:'Tam köprü (eğilme, 4 aktif)',GF:2.05,Vx:10,nu:.3,yon:'Gerilimden şekil değişimi',eps:500,Vo:4.5,E:200},a:['Köprü katsayısı (aktif kol eşdeğeri)','Gerilme, σ = E·ε']},
{t:'Poisson yarım köprüsünde çıkış gerilimi',q:'Çekme çubuğuna eksenel ve enine iki gerinim ölçer yarım köprü olarak bağlanmış (k = 2,1, ν = 0,3). Uyarma gerilimi 5 V. Çubukta 800 µm/m eksenel şekil değişimi oluştuğunda köprü çıkışı ne olur?',
v:{tp:'Yarım köprü (Poisson, ε ve −νε)',GF:2.1,Vx:5,nu:.3,yon:'Şekil değişiminden gerilim',eps:800,Vo:2.6,E:210},a:['Köprü katsayısı (aktif kol eşdeğeri)','Duyarlılık']}]);

/* İmalat */
ex2Add('dokum',[
{t:'Prizma biçimli dökümün katılaşma süresi',q:'Boyutları 20 cm × 10 cm × 4 cm olan dikdörtgen prizma biçimli bir parça kum kalıba dökülüyor. Kalıp sabiti C = 2,8 dk/cm², üs n = 2. Chvorinov kuralıyla katılaşma süresini bul. Besleyici parçadan %25 daha geç katılaşmalı ve H/D = 1,5 olmalı; besleyici boyutlarını hesapla.',
v:{sh:'Dikdörtgen prizma',a:20,b:10,c:4,C:2.8,n:2,kr:1.25,rLD:1.5},a:['Döküm modülü, V/A','Besleyici çapı, D_b','Besleyici yüksekliği, H_b']}]);
ex2Add('talasli',[
{t:'Dış çap tornalamada işleme süresi',q:'Çapı 60 mm olan bir mil 120 mm boyunca iki pasoda tornalanacak. Kesme hızı 150 m/dk, ilerleme 0,25 mm/dev, talaş derinliği 2 mm. Giriş ve çıkış payları 2’şer mm. Tezgâhın devirleri 250, 400, 630, 800, 1000, 1250 dev/dk. Devri seç ve esas işleme süresini bul.',
v:{op:'Tornalama (dış çap)',D:60,Vc:150,f:.25,ap:2,L:120,lg:2,lc:2,i:2,rpm:'250, 400, 630, 800, 1000, 1250'},a:['Hesaplanan devir, n','Seçilen standart devir','Gerçek kesme hızı','Talaş kaldırma hızı']},
{t:'Matkapla delik delme süresi',q:'30 mm kalınlığındaki bir parçaya 12 mm çaplı HSS matkapla delik delinecek. Kesme hızı 25 m/dk, ilerleme 0,15 mm/dev, giriş ve çıkış payları 3’er mm. Tezgâh devirleri 355, 500, 710, 1000 dev/dk. Uygun devri seç ve delme süresini bul.',
v:{op:'Delme',D:12,Vc:25,f:.15,ap:1.5,L:30,lg:3,lc:3,i:1,rpm:'355, 500, 710, 1000'},a:['Hesaplanan devir, n','Seçilen standart devir','Gerçek kesme hızı']}]);
ex2Add('arkkaynak',[
{t:'Sac kalınlığına göre kaynak akımı',q:'8 mm kalınlığındaki çelik saclar örtülü elektrotla kaynak edilecek. Kaynak katsayısını K = 40 A/mm al. Önerilen akımı ve elektrot çapı aralığını bul. Ark gerilimi 26 V, ark verimi 0,8 ve kaynak hızı 200 mm/dk ise birim boydaki ısı girdisini hesapla.',
v:{t:8,K:40,Iu:0,U:26,eta:.8,vk:200},a:['Kaynak akımı aralığı','Elektrot çapı aralığı','Isı girdisi, Q']}]);
ex2Add('yigma',[
{t:'Perçin başı yığma kuvveti',q:'Çapı 6 mm olan bir telden, çapı 10 mm ve kalınlığı 3 mm olan bir perçin başı soğuk yığmayla elde edilecek. Malzemenin dayanım katsayısı K = 550 MPa, pekleşme üssü n = 0,26, sürtünme katsayısı 0,1. Kalıptan çıkması gereken tel boyunu ve en büyük yığma kuvvetini bul.',
v:{d0:6,Dh:10,h:3,K:550,n:.26,mu:.1},a:['Kalıptan çıkması gereken boy, h₀','Gerçek birim şekil değişimi, ε','Akma gerilmesi, Y_f']}]);

/* İstatistik */
ex2Add('normal',[
{t:'Mil çapında tolerans dışı oranı',q:'Bir tezgâhta işlenen millerin çapı normal dağılıyor: ortalama 25,00 mm, standart sapma 0,02 mm. Tolerans aralığı 24,96–25,04 mm. Ürünlerin yüzde kaçı tolerans içinde kalır? Milyonda kaç parça dışarıda kalır? Millerin %99’u hangi çaptan küçüktür?',
v:{mu:25,s:.02,a:24.96,b:25.04,p:99},a:['z_a','z_b','Aralık dışı (ppm)','%99 yüzdelik değeri']}]);
ex2Add('binom',[
{t:'Kusurlu parça sayısı (binom)',q:'Bir üretim hattında parçaların %2’si kusurlu çıkıyor. Rastgele seçilen 50 parçalık bir partide tam 2 kusurlu parça bulunma olasılığını bul. En az bir kusurlu parça bulunma olasılığı nedir?',
v:{tp:'Binom',n:50,p:.02,lam:1,k:2},a:['P(X ≤ 2)','P(X ≥ 1)','Ortalama']},
{t:'Arıza çağrıları (Poisson)',q:'Bir bakım ekibine saatte ortalama 3 arıza çağrısı geliyor. Çağrıların Poisson dağılımına uyduğunu kabul ederek bir saatte tam 5 çağrı gelme olasılığını ve 5’ten fazla çağrı gelme olasılığını bul.',
v:{tp:'Poisson',n:20,p:.05,lam:3,k:5},a:['P(X ≤ 5)','P(X > 5)','Standart sapma']}]);
ex2Add('ttest',[
{t:'Cıvata dayanımında tek örneklem t testi',q:'Bir tedarikçi cıvatalarının ortalama çekme dayanımının 800 MPa olduğunu söylüyor. Rastgele seçilen 8 cıvatada ölçülen değerler (MPa): 792, 805, 786, 798, 790, 801, 784, 795. α = 0,05 ile ortalamanın 800 MPa’dan farklı olup olmadığını test et.',
v:{xs:'792 805 786 798 790 801 784 795',xm:0,s:0,n:0,mu0:800,al:.05,h1:'μ ≠ μ₀ (çift yönlü)'},a:['Test istatistiği, t','p değeri','Kritik t','%95 güven aralığı']}]);
ex2Add('ikiorneklem',[
{t:'İki tezgâhın yüzey pürüzlülüğü',q:'İki tezgâhta işlenen parçaların yüzey pürüzlülüğü (Ra, µm) karşılaştırılıyor. A tezgâhı: n = 10, ortalama 1,62, s = 0,21. B tezgâhı: n = 12, ortalama 1,41, s = 0,34. Varyansların eşit olduğunu varsaymadan (Welch) α = 0,05 ile ortalamalar arasında fark var mı, test et.',
v:{gir:'Özet istatistik',m1:1.62,s1:.21,n1:10,m2:1.41,s2:.34,n2:12,yon:'μ₁ ≠ μ₂',var:'Eşit değil (Welch)',al:.05,d0:0},a:['p-değeri','Serbestlik derecesi, ν','Kritik değer','%95 güven aralığı (μ₁ − μ₂)']}]);
ex2Add('orantesti',[
{t:'İki vardiyanın hata oranları',q:'Gündüz vardiyasında üretilen 400 parçanın 18’i, gece vardiyasında üretilen 350 parçanın 9’u kusurlu. α = 0,05 ile gündüz vardiyasının hata oranının daha yüksek olup olmadığını test et.',
v:{tur:'İki örneklem',x1:18,n1:400,p0:.1,x2:9,n2:350,yon:'>',al:.05},a:['p-değeri','Kritik z','Standart hata']}]);

/* Elektrik-Elektronik */
ex2Add('rlc',[
{t:'Seri RLC devresinde akım ve güç',q:'230 V, 50 Hz şebekeye seri bağlı 30 Ω direnç, 100 mH bobin ve 60 µF kondansatör bağlanıyor. Devre akımını, empedansı, güç faktörünü ve aktif gücü bul. Devrenin rezonans frekansı nedir?',
v:{bg:'Seri',V:230,f:50,R:30,L:100,C:60},a:['Empedans, |Z|','Güç faktörü, cos φ','Aktif güç, P','Rezonans frekansı']},
{t:'Paralel RLC devresinde şebeke akımı',q:'230 V, 50 Hz şebekeye 100 Ω direnç, 200 mH bobin ve 40 µF kondansatör paralel bağlanıyor. Şebekeden çekilen akımı, faz açısını ve reaktif gücü bul.',
v:{bg:'Paralel',V:230,f:50,R:100,L:200,C:40},a:['Empedans, |Z|','Faz açısı, φ','Reaktif güç, Q']}]);
ex2Add('ucfaz',[
{t:'Atölyede güç faktörü düzeltme',q:'400 V, 50 Hz üç fazlı şebekeden beslenen bir atölye 45 kW aktif güç çekiyor ve güç faktörü 0,78. Güç faktörünü 0,96’ya çıkarmak için gereken kondansatör gücünü, hat akımındaki azalmayı ve üçgen bağlantıda faz başına kapasiteyi bul.',
v:{P:45,pf1:.78,pf2:.96,V:400,f:50},a:['Mevcut hat akımı','Kompanzasyon sonrası akım','Faz başına C (üçgen)','Hat kayıplarındaki azalma']}]);
ex2Add('asenkron',[
{t:'İki kutuplu motorda kayma ve moment',q:'7,5 kW gücünde, 2 kutuplu bir asenkron motor 400 V, 50 Hz şebekede anma yükünde 2900 dev/dk ile dönüyor. Verimi %88, güç faktörü 0,85. Kaymayı, mil momentini ve hat akımını bul.',
v:{P:7.5,n:2900,eta:88,pf:.85,V:400,f:50,p:2},a:['Senkron devir, n_s','Kayma, s','Hat akımı']},
{t:'Pompa motorunun kayıpları',q:'30 kW, 4 kutuplu bir pompa motoru 400 V, 50 Hz şebekede 1475 dev/dk ile çalışıyor. Verimi %93, güç faktörü 0,87. Şebekeden çekilen gücü, toplam kaybı ve yaklaşık rotor bakır kaybını bul.',
v:{P:30,n:1475,eta:93,pf:.87,V:400,f:50,p:4},a:['Şebekeden çekilen güç','Toplam kayıp','Rotor bakır kaybı (yaklaşık)']}]);

/* Isı Transferi: dikdörtgen kanal ve ampul */
ex2Add('kanaltasinim',[
{t:'Çatı arasındaki sıcak hava kanalının ısı kaybı',q:'Kesiti 250 mm × 150 mm olan, 12 m uzunluğundaki yalıtımsız bir sac kanaldan 50 °C’de giren hava 0,2 kg/s debiyle akıyor. Kanal duvarlarının sıcaklığı her yerde 10 °C kabul ediliyor. Hidrolik çapı, Reynolds sayısını, havanın çıkış sıcaklığını, kaybedilen ısıyı ve basınç kaybını bul.',
v:{fl:'Hava',a:250,b:150,L:12,m:.2,Ti:50,bs:'Sabit yüzey sıcaklığı',Ts:10},a:['Hidrolik çap, D_h','Reynolds sayısı, Re','Akışkandan atılan ısı, Q̇','Basınç kaybı, ΔP']},
{t:'Yassı soğutma kanalında laminer su akışı',q:'Bir elektronik kartın soğutma plakasında kesiti 20 mm × 4 mm, boyu 0,6 m olan bir kanal var. Kanala 20 °C’de 0,004 kg/s su giriyor ve kanal duvarlarına her yerde 2000 W/m² ısı akısı geliyor. Akışın laminer olduğunu göster; kenar oranına göre Nusselt sayısını bul, suyun çıkış sıcaklığını ve çıkışta duvar sıcaklığını hesapla.',
v:{fl:'Su',a:20,b:4,L:.6,m:.004,Ti:20,bs:'Sabit ısı akısı',qs:2000},a:['Hidrolik çap, D_h','Reynolds sayısı, Re','Nusselt sayısı, Nu','Çıkışta yüzey sıcaklığı']}]);
ex2Add('ampul',[
{t:'Masa lambası ampulünün cam sıcaklığı',q:'Dış çapı 60 mm olan 60 W’lık bir akkor ampulün gücünün %92’si cam yüzeyden ısı olarak atılıyor. Oda havası ve duvarlar 22 °C, camın yayıcılığı 0,9. Kararlı durumda cam yüzey sıcaklığını bul. Isının ne kadarı doğal taşınımla, ne kadarı ışınımla atılıyor?',
v:{md:'Güçten yüzey sıcaklığı',D:60,P:60,fh:92,Ti:22,Tsur:22,eps:.9},a:['Taşınımla atılan, Q̇_taş','Işınımla atılan, Q̇_ış','Işınımın payı','Isı taşınım katsayısı, h_taş']},
{t:'Yüzey sıcaklığı ölçülen ampulün ısı kaybı',q:'Dış çapı 70 mm olan bir ampulün cam yüzey sıcaklığı termokuplla 130 °C ölçülüyor. Ortam havası 25 °C, çevre duvarlar 18 °C ve camın yayıcılığı 0,85. Ampulün taşınım ve ışınımla toplam ısı kaybını bul ve iki yolun payını karşılaştır.',
v:{md:'Yüzey sıcaklığından ısı kaybı',D:70,Ts:130,Ti:25,Tsur:18,eps:.85},a:['Taşınımla atılan, Q̇_taş','Işınımla atılan, Q̇_ış','Işınımın payı','Rayleigh sayısı, Ra']}]);
