/* ---------- 3. ve 4. sınıf ile seçmeli dersler: çözümlü örnekler (cevaplar hesap motorundan üretilir) ----------
   ornek2.js'ten sonra yüklenir; mevcut örneklerin sırası ve adresleri değişmez. ex2Add ornek2.js'te tanımlıdır. */

/* Kütle Transferi */
ex2Add('kfick',[
{t:'Polimer borudan hidrojen sızıntısı',q:'İç yarıçapı 20 mm, dış yarıçapı 24 mm ve boyu 50 m olan bir boru hattında 6 bar kısmi basınçta hidrojen taşınıyor. Dış ortamdaki hidrojen kısmi basıncı sıfır kabul ediliyor. Cidar malzemesinde hidrojenin çözünürlüğü 0,009 kmol/m³·bar, yayınım katsayısı 1,2·10⁻¹² m²/s. Cidardan sızan hidrojenin kütlesel debisini ve bir yılda kaybolan miktarı hesapla.',
v:{geo:'Silindirik kabuk (boru)',r1:.02,r2:.024,Lc:50,bc:'Çözünürlük ve kısmi basınçtan',S:.009,P1:6,P2:0,D:1.2e-12,M:2},a:['İç yüzey derişimi, C₁','Yıllık kayıp']},
{t:'Plastik ambalaj filminden oksijen geçişi',q:'Alanı 0,12 m² ve kalınlığı 0,08 mm olan bir gıda ambalaj filminin dış yüzeyinde oksijen derişimi 0,0095 kmol/m³, iç yüzeyinde ise sıfır kabul ediliyor. Oksijenin film içindeki yayınım katsayısı 2,5·10⁻¹³ m²/s. Filmden geçen oksijenin kütlesel debisini ve bir yıllık raf ömrü boyunca ambalaja giren oksijen miktarını bul.',
v:{geo:'Düzlem duvar',L:.00008,Ad:.12,bc:'Doğrudan (kmol/m³)',C1:.0095,C2:0,D:2.5e-13,M:32},a:['Yıllık kayıp']}]);
ex2Add('kgecici',[
{t:'Sementasyonda hedef sertleşme derinliği için süre',q:'Karbon oranı %0,18 olan çelik bir dişli, yüzey karbon oranını %1,1 tutan bir fırında sementasyona alınıyor. Bu sıcaklıkta karbonun çelikteki yayınım katsayısı 2,6·10⁻¹¹ m²/s. 0,6 mm derinlikte karbon oranının %0,5’e ulaşması için gereken süreyi bul.',
v:{wi:.18,ws:1.1,D:2.6e-11,x:.6,mod:'Hedef derişim verilir, süre bulunur',wh:.5},a:['η = x/(2√(Dt))','Süre']}]);
ex2Add('kbuhar',[
{t:'Üç katmanlı dış duvarda nem geçişi',q:'Alanı 35 m² olan bir dış duvar içten dışa 15 mm sıva (geçirgenlik 25 ng/s·m·Pa), 190 mm gazbeton (30 ng/s·m·Pa) ve 80 mm taş yünü (140 ng/s·m·Pa) katmanlarından oluşuyor. İç ortam 21 °C ve %50 bağıl nemde, dış ortam 3 °C ve %85 bağıl nemde. Duvarın toplam buhar direncini ve günlük nem geçişini hesapla.',
v:{Ti:21,fi:50,To:3,fo:85,A:35,L1:15,P1:25,L2:190,P2:30,L3:80,P3:140,Mk:0},a:['İç buhar basıncı, P_v,i','Dış buhar basıncı, P_v,o','Toplam buhar direnci, R_v']}]);
ex2Add('kbuharlasma',[
{t:'Kapalı yüzme havuzundan buharlaşma',q:'Su yüzeyi 26 °C olan 50 m² alanlı kapalı bir yüzme havuzunun üzerindeki hava 20 °C ve %45 bağıl nemde, basınç 101,325 kPa. Yüzeydeki ısı taşınım katsayısı 8 W/m²·K. Chilton–Colburn benzeşimini kullanarak saatlik buharlaşma miktarını ve havuzun buharlaşma ile kaybettiği ısıyı hesapla.',
v:{Ts:26,Ti:20,phi:45,P:101.325,A:50,h:8},a:['Kütle taşınım katsayısı, h_kütle','Buharlaşma ısı kaybı, Q_buh','Toplam ısı kaybı']}]);

/* Soğutma Tekniği */
ex2Add('sogukoda',[
{t:'Meyve deposunun evaporatör kapasitesi',q:'İç ölçüleri 8 × 5 × 3,5 m olan bir meyve deposu 0 °C’de tutuluyor; dış ortam 32 °C. Duvar, tavan ve taban 120 mm poliüretan panel (k = 0,023 W/m·K). Depoya günde 22 °C’de 5000 kg elma giriyor (donma üstü özgül ısı 3,7 kJ/kg·K, donma noktası −1,5 °C) ve 22 saatte soğutuluyor. Günde 6 hava değişimi ve 1200 W iç kazanç var. Kompresör günde 18 saat çalışıyor, emniyet payı %10. Günlük yükleri ve gerekli evaporatör kapasitesini hesapla.',
v:{L:8,W:5,H:3.5,ti:0,to:32,dk:120,kk:.023,mu:5000,tg:22,cp1:3.7,tf:-1.5,hf:270,cp2:1.9,sl:22,ach:6,ic:1200,cs:18,sf:10},a:['Duvar/tavan/taban iletimi','Ürün soğutma','Toplam günlük yük']},
{t:'Donmuş ürün deposunda dondurma yükü',q:'İç ölçüleri 10 × 6 × 4 m olan bir donmuş gıda deposu −22 °C’de tutuluyor; dış ortam 30 °C. Paneller 150 mm, k = 0,022 W/m·K. Depoya günde 8 °C’de 2000 kg ürün giriyor ve 24 saatte −22 °C’ye dondurulup soğutuluyor (donma üstü c = 3,5 kJ/kg·K, donma noktası −2 °C, gizli ısı 230 kJ/kg, donma altı c = 1,8 kJ/kg·K). Günde 3 hava değişimi ve 1500 W iç kazanç var; kompresör günde 18 saat çalışıyor, emniyet payı %10. Ürün yükünü ve evaporatör kapasitesini bul.',
v:{L:10,W:6,H:4,ti:-22,to:30,dk:150,kk:.022,mu:2000,tg:8,cp1:3.5,tf:-2,hf:230,cp2:1.8,sl:24,ach:3,ic:1500,cs:18,sf:10},a:['Ürün soğutma','Panel U değeri']}]);
ex2Add('ikikademe',[
{t:'Flaş odalı iki kademeli R-134a çevrimi',q:'Bir soğuk depo, flaş odalı iki kademeli R-134a çevrimiyle soğutuluyor. Evaporatör doyma sıcaklığı −30 °C, kondenser doyma sıcaklığı 35 °C, soğutma yükü 35 kW. Ara basınç evaporatör ve kondenser basınçlarının geometrik ortalaması; kompresörler izentropik kabul ediliyor. Çevrimin etkinlik katsayısını, toplam kompresör gücünü ve aynı basınçlar arasında çalışan tek kademeli çevrime göre güç tasarrufunu hesapla.',
v:{gir:'Sıcaklıklarla',Te:-30,Tc:35,Pi:'',ek:1,dm:'Soğutma yükü',QL:35},a:['Ara basınç, P_ara','Toplam kompresör gücü','Güç tasarrufu']},
{t:'Verimi düşük kompresörlerle iki kademeli çevrim',q:'Flaş odalı iki kademeli bir R-134a soğutma çevrimi 100 kPa ile 1000 kPa arasında çalışıyor; ara basınç 320 kPa. Kondenserden 0,25 kg/s soğutucu akışkan geçiyor ve her iki kompresörün izentropik verimi 0,80. Flaş odasında buharlaşan oranı, soğutma yükünü ve etkinlik katsayısını bul.',
v:{gir:'Basınçlarla',Pe:100,Pc:1000,Pi:320,ek:.8,dm:'Kondenser debisi',md:.25},a:['Flaş odasında buharlaşan oran, x₄','Soğutma yükü, Q̇_L']}]);
ex2Add('gazsogutma',[
{t:'Uçak kabini için gaz soğutma çevrimi',q:'Bir gaz (ters Brayton) soğutma çevriminde hava kompresöre −15 °C’de, türbine 30 °C’de giriyor; basınç oranı 3,5. Kompresörün izentropik verimi 0,82, türbininki 0,87; c_p = 1,005 kJ/kg·K, k = 1,4. Soğutma yükü 25 kW. Türbin çıkış sıcaklığını, hava debisini, net güç girişini ve etkinlik katsayısını hesapla.',
v:{T1:-15,T3:30,rp:3.5,ec:.82,et:.87,cp:1.005,k:1.4,QL:25},a:['Türbin çıkışı, T₄','Hava debisi, ṁ','Net güç girişi']}]);

/* Mühendislik Ekonomisi */
ex2Add('ekoran',[
{t:'Aylık işleyen faizde yıllık efektif ve reel oran',q:'Bir banka yıllık %42 nominal faizi aylık bileşik olarak işletiyor. Yıllık enflasyon %38. Aylık faiz oranını, yıllık efektif faiz oranını ve yıllık reel faiz oranını hesapla.',
v:{i0:42,p0:12,m:1,T:12,f:38},a:['Bileşik vade başına oran, j','Yıllık efektif (bileşik) oran','Yıllık reel oran']}]);
ex2Add('ekfaktor',[
{t:'Aritmetik artan bakım giderlerinin bugünkü değeri',q:'Bir tezgâhın bakım gideri ilk yıl sonunda 0 TL, sonra her yıl 4000 TL artarak 8 yıl sürüyor (aritmetik gradyan G = 4000 TL). Yıllık faiz oranı %15. Bu giderlerin bugünkü değerini ve eşdeğer yıllık değerini bul.',
v:{tip:'Aritmetik artan seri (G)',X:4000,i:15,n:8},a:['Eşdeğer eşit seri, A']},
{t:'Eşit yıllık birikimin gelecek değeri',q:'Bir mühendis 10 yıl boyunca her yıl sonunda 25 000 TL’yi yıllık %12 faizle değerlendiriyor. Onuncu yılın sonunda biriken tutarı ve bu birikimin bugünkü değerini hesapla.',
v:{tip:'Eşit seri (A)',X:25000,i:12,n:10},a:['Gelecek değer, F','(F/A, i, n)']}]);
ex2Add('eknakit',[
{t:'Güneş paneli yatırımının değerlendirilmesi',q:'Bir fabrika çatısına 250 000 TL’lik güneş paneli kuruluyor. Beş yıl boyunca yıl sonlarında sırasıyla 70 000, 80 000, 90 000, 100 000 ve 110 000 TL net tasarruf bekleniyor. Sermaye maliyeti %18. Net bugünkü değeri, iç kârlılık oranını ve dinamik geri ödeme süresini hesapla; yatırımın yapılıp yapılmamasını yorumla.',
v:{nk:'-250000; 70000; 80000; 90000; 100000; 110000',i:18},a:['Geri ödeme oranı (iç kârlılık), r','Dinamik geri ödeme süresi'],n:'NBD pozitif ve iç kârlılık oranı sermaye maliyetinin üstünde olduğu için yatırım kabul edilebilir.'}]);
ex2Add('ekkredi',[
{t:'Taşıt kredisinin taksiti ve kalan borcu',q:'1 200 000 TL’lik bir taşıt kredisi aylık %3,29 faizle 36 eşit taksitte ödenecek. Aylık taksiti, toplam ödenecek faizi ve 12. taksit ödendikten sonra kalan borcu hesapla.',
v:{P:1200000,i:3.29,n:36,k:12},a:['Toplam faiz','12. taksitten sonra kalan borç']}]);

/* Makine Dinamiği */
ex2Add('krankbiyel',[
{t:'Motosiklet motorunda piston hızı ve atalet kuvveti',q:'Bir motosiklet motorunda krank yarıçapı 38 mm, biyel boyu 130 mm, devir 5200 d/dk. Öteleme yapan kütle 0,55 kg. Krank açısı 45° iken piston hızını ve ivmesini, ayrıca üst ölü noktadaki atalet kuvvetini hesapla.',
v:{r:38,l:130,n:5200,th:45,m:.55},a:['Piston ivmesi, a','ÜÖN atalet kuvveti','λ = r/l']}]);
ex2Add('volan',[
{t:'Pres volanının jant boyutu',q:'Bir eksantrik preste bir çevrimdeki enerji dalgalanması 1800 J, ortalama devir 900 d/dk. Devir düzgünsüzlük derecesi 0,015 ile sınırlanmak isteniyor. Volan, dış çapı 800 mm olan ince bir jant (çember) olarak dökme demirden (ρ = 7250 kg/m³) yapılacak. Gerekli atalet momentini ve volan kütlesini bul.',
v:{dE:1800,n:900,dl:.015,tp:'İnce çember (jant)',D:800,rho:7250},a:['Volan kütlesi','Çevresel hız']}]);
ex2Add('balans',[
{t:'Üç kütleli milin iki düzlemde dengelenmesi',q:'Bir mil üzerinde üç dengesiz kütle var: 1,2 kg (yarıçap 90 mm, açı 30°, konum 120 mm), 0,8 kg (110 mm, 160°, 280 mm) ve 1,5 kg (70 mm, 250°, 380 mm). Dengeleme düzlemleri 0 ve 450 mm’de, dengeleme kütleleri 120 mm yarıçapa konacak. Mil 1200 d/dk ile dönüyor. Statik dengesizliği, dengesiz merkezkaç kuvvetini ve iki düzlemdeki dengeleme kütlelerini bul.',
v:{ms:'1.2 90 30 120; 0.8 110 160 280; 1.5 70 250 380',aL:0,aR:450,rc:120,n:1200},a:['Statik dengesizlik, |Σm·r|','Dengesiz merkezkaç kuvveti']}]);

/* Turbo Makineler */
ex2Add('pompaeuler',[
{t:'Santrifüj pompa çarkının basma yüksekliği',q:'Bir santrifüj pompanın çark çıkış çapı 220 mm, çıkış genişliği 14 mm ve kanat çıkış açısı 22°. Pompa 2900 d/dk ile 70 m³/h su basıyor. Kayma faktörü 0,80, hidrolik verim %85, toplam verim %74. Euler denklemiyle teorik basma yüksekliğini, gerçek basma yüksekliğini ve mil gücünü hesapla.',
v:{D2:220,b2:14,be2:22,n:2900,Q:70,sf:.8,eh:85,et:74,rho:998},a:['Çevresel hız, u₂','Teorik (sonsuz kanat) H_{th∞}','Mil gücü']}]);
ex2Add('ozgulhiz',[
{t:'Sıcak su basan pompada NPSH payı',q:'70 °C su basan bir pompa 2900 d/dk ile 60 m³/h debide 48 m basma yüksekliği veriyor. Katalogdaki gerekli NPSH 2,8 m. Pompa, açık depodaki (101,3 kPa) su seviyesinin 1,8 m üstünde; emme hattı kayıpları 0,9 m. Özgül hızı ve çark tipini bul, mevcut NPSH’ı hesaplayarak kavitasyon olup olmayacağını belirle.',
v:{Q:60,H:48,n:2900,st:1,NR:2.8,pa:101.3,T:70,zs:-1.8,hl:.9},a:['Özgül hız, n_q','Çark tipi','NPSH payı (A − R)']}]);
ex2Add('calisma',[
{t:'Seri bağlı iki pompanın çalışma noktası',q:'Kapalı vana basma yüksekliği 38 m olan bir pompanın eğrisi 60 m³/h’te 30 m’dir. Tesisatın statik yüksekliği 12 m, 60 m³/h’teki kayıpları 9 m. Bu pompadan iki tanesi seri bağlanıyor. Çalışma debisini ve basma yüksekliğini bul; tek pompaya göre debi artışını hesapla.',
v:{H0:38,Qp:60,Hp:30,Hst:12,Qs:60,hs:9,N:2,bg:'Seri'},a:['Çalışma basma yüksekliği, H','Tek pompa ile debi','Debi artışı']}]);
ex2Add('pelton',[
{t:'Yüksek düşülü Pelton türbini',q:'Net düşüsü 620 m olan bir santralde Pelton türbinine 0,8 m³/s su veriliyor; türbinde 4 jet var. Nozul hız katsayısı 0,97, kova sapma açısı 165°, kova sürtünme katsayısı 0,92, hız oranı u/V₁ = 0,47, devir 600 d/dk. Jet hızını, kovaya aktarılan gücü, hidrolik verimi ve çark çapını hesapla.',
v:{H:620,Q:.8,nj:4,Cv:.97,be:165,k:.92,phi:.47,n:600},a:['Jet hızı, V₁','Hidrolik verim, η_h','Çark (kova dairesi) çapı, D']}]);

/* Otomatik Kontrol */
ex2Add('ikinciderece',[
{t:'İkinci mertebe sistemin basamak yanıtı',q:'Doğal frekansı 6 rad/s ve sönüm oranı 0,55 olan ikinci mertebe bir sisteme birim basamak giriş uygulanıyor. Maksimum aşımı, tepe zamanını ve %2 yerleşme süresini hesapla.',
v:{md:'ωₙ ve ζ',wn:6,z:.55},a:['Tepe zamanı, t_p','Yerleşme süresi (%2), t_s']},
{t:'Kazancı verilen konum kontrolünde aşım',q:'Açık çevrim transfer fonksiyonu G(s) = 12/[s(0,25s + 1)] olan bir konum kontrol sistemi birim geri beslemeyle çalışıyor. Kapalı çevrimin doğal frekansını ve sönüm oranını bul; birim basamak girişte maksimum aşımı ve tepe zamanını hesapla.',
v:{md:'K/[s(τs+1)] birim geri besleme',K:12,tau:.25},a:['ωₙ','ζ','Tepe zamanı, t_p']}]);
ex2Add('routh',[
{t:'Dördüncü dereceden karakteristik denklemde kararlılık',q:'Bir kapalı çevrim sistemin karakteristik denklemi 2s⁴ + 5s³ + 8s² + 7s + 3 = 0. Routh tablosunu kurarak sistemin kararlı olup olmadığını belirle ve sağ yarı düzlemdeki kök sayısını bul.',
v:{co:'2 5 8 7 3'},a:['İşaret değişimi']}]);
ex2Add('kalicihata',[
{t:'Tip 1 sistemde rampa girişi hatası',q:'Birim geri beslemeli bir sistemin açık çevrim transfer fonksiyonu G(s) = 15(s + 2)/[s(s² + 9s + 20)]. Sistemin tipini, hata sabitlerini ve genliği 2 olan basamak ile rampa girişlerinde kalıcı durum hatasını bul.',
v:{K:15,N:'1 2',D:'1 9 20 0',A:2},a:['K_v (hız)','Basamak girişi hatası','Rampa girişi hatası']}]);
ex2Add('pid',[
{t:'Kütle-yay-sönümleyiciye PID kontrolü',q:'Kütlesi 2 kg, sönüm katsayısı 12 N·s/m ve yay katsayısı 40 N/m olan bir sistem K_P = 500, K_I = 800, K_D = 30 kazançlı bir PID denetleyiciyle kontrol ediliyor. Birim basamak girişte kalıcı durum hatasını, yüzde aşmayı ve yerleşme süresini bul.',
v:{m:2,c:12,k:40,Kp:500,Ki:800,Kd:30},a:['Yüzde aşma, M_p','Yerleşme süresi (%2)']}]);

/* Mekanik Titreşimler */
ex2Add('serbest',[
{t:'Başlangıç hızıyla bırakılan sönümlü sistem',q:'Kütlesi 25 kg ve yay katsayısı 18 kN/m olan bir sistemin sönüm oranı 0,04. Kütle denge konumundan 6 mm uzaklaştırılıp 120 mm/s hızla bırakılıyor. Doğal frekansı, sönümlü frekansı, logaritmik azalmayı ve ilk genliği hesapla.',
v:{m:25,k:18000,gs:'Sönüm oranı ζ',z:.04,x0:6,v0:120},a:['Sönümlü frekans, ω_d','Logaritmik azalma, δ','Genlik (t = 0)']}]);
ex2Add('zorlanmis',[
{t:'Dengesiz kütleli fanın titreşimi ve zemine iletilen kuvvet',q:'Toplam kütlesi 350 kg olan bir fan, toplam katsayısı 900 kN/m olan yaylara oturuyor; sönüm oranı 0,06. Fanın çarkındaki dengesizlik 45 kg·mm, devir 980 d/dk. Kararlı durum genliğini, iletkenliği ve zemine iletilen kuvveti hesapla.',
v:{m:350,k:900,z:.06,tp:'Dengesiz kütle (m·e·ω²)',me:45,n:980},a:['Frekans oranı, r = ω/ωₙ','İletkenlik, TR','Zemine iletilen kuvvet']},
{t:'Rezonansa yakın çalışan makine',q:'Kütlesi 80 kg olan bir makine 250 kN/m katsayılı yaylar üzerinde, sönüm oranı 0,1. Makineye 600 d/dk frekansta ve 400 N genlikte harmonik bir kuvvet etki ediyor. Frekans oranını, büyütme faktörünü ve titreşim genliğini bul; rezonans durumundaki genlikle karşılaştır.',
v:{m:80,k:250,z:.1,tp:'Sabit genlikli kuvvet F₀',F0:400,n:600},a:['Frekans oranı, r = ω/ωₙ','Büyütme faktörü, X/(F₀/k)','Rezonansta genlik (r = 1)']}]);
ex2Add('ikisd',[
{t:'İki serbestlik dereceli sistemin doğal frekansları',q:'Kütleleri 40 kg ve 15 kg olan iki blok seri bağlı iki yayla duvara bağlanmış: duvar ile birinci blok arasındaki yay 60 kN/m, bloklar arasındaki yay 25 kN/m; ikinci bloğun ucu serbest. Sistemin iki doğal frekansını ve mod şekillerini bul.',
v:{m1:40,m2:15,k1:60,k2:25,k3:0},a:['ω₁','ω₂','1. mod: X₂/X₁','2. mod: X₂/X₁']}]);
ex2Add('burultit',[
{t:'Kademeli milde burulma titreşimi',q:'Kütle eylemsizlik momentleri 0,8 kg·m² ve 3,2 kg·m² olan iki disk, 350 mm boyunda 50 mm çaplı ve 500 mm boyunda 70 mm çaplı iki kademeden oluşan çelik bir milin uçlarına bağlı (G = 80 GPa). Milin burulma rijitliğini, sistemin burulma doğal frekansını ve kritik devrini bul.',
v:{gir:'Eylemsizlik momenti',J1:.8,J2:3.2,d:'50 70',l:'350 500',G:80},a:['Milin burulma rijitliği, k_t','Kritik devir']}]);

/* İş Sağlığı ve Güvenliği */
ex2Add('finekinney',[
{t:'Pres tezgâhında risk değerlendirmesi',q:'Koruyucusu olmayan bir pres tezgâhında el sıkışması tehlikesi için olasılık “oldukça mümkün”, maruziyet sıklığı “haftada bir”, şiddet “ölüm” olarak değerlendiriliyor. İki el kumandası ve ışık perdesi takıldıktan sonra olasılık “beklenmez, sınırda” düzeyine iniyor. Fine–Kinney yöntemiyle önlem öncesi ve sonrası risk skorlarını ve azalma oranını hesapla.',
v:{o:'6 – Oldukça mümkün',f:'3 – Ara sıra (haftada bir)',s:'15 – Çok ciddi, ölüm',o2:'1 – Beklenmez, sınırda',f2:'3 – Ara sıra (haftada bir)',s2:'15 – Çok ciddi, ölüm'},a:['Önlem sonrası risk skoru','Önlem sonrası sınıf','Riskte azalma']}]);
ex2Add('gurultu',[
{t:'Atölye çalışanının günlük gürültü maruziyeti',q:'Bir çalışan günde 1,5 saat 95 dB(A), 3 saat 88 dB(A) ve 3,5 saat 80 dB(A) gürültüye maruz kalıyor. Atölyede aynı anda 90, 86, 84 ve 79 dB düzeyinde dört kaynak çalışıyor. Günlük maruziyet düzeyini ve kaynakların toplam ses düzeyini hesapla.',
v:{ex:'95 1.5; 88 3; 80 3.5',ks:'90; 86; 84; 79'},a:['Kaynakların toplam düzeyi']}]);

/* Enerji Sistemlerinde Sürdürülebilirlik */
ex2Add('yakitemisyon',[
{t:'Dizel santralinin yıllık CO₂ emisyonu',q:'Net gücü 120 MW olan dizel yakıtlı bir santralin ısıl verimi %36 ve yılda 6500 saat çalışıyor. Yakıt debisini, yıllık yakıt tüketimini, yıllık CO₂ emisyonunu ve üretilen her kWh elektrik başına CO₂ miktarını hesapla.',
v:{fu:'Dizel (≈ C₁₂H₂₂)',md:'Santral (güç → yakıt)',P:120,eta:36,h:6500},a:['Yakıt debisi','Yıllık yakıt tüketimi','CO₂ emisyonu']},
{t:'Fuel-oil yakan kazanın emisyonları',q:'Bir sanayi kazanında %85,6 C, %9,7 H ve %2,3 S içeren 5000 kg kalıntı yağ (fuel-oil) yakılıyor. Açığa çıkan CO₂, SO₂ ve su buharı miktarlarını ve gereken teorik hava miktarını bul.',
v:{fu:'Kalıntı yağ / fuel-oil (%85,6 C · %9,7 H · %2,3 S)',md:'Yakıt miktarı → enerji',m:5000},a:['CO₂ emisyonu','SO₂ emisyonu','Su buharı (H₂O)','Teorik (stokiyometrik) hava']}]);
ex2Add('nukleer',[
{t:'Nükleer santralde yıllık U-235 tüketimi',q:'Net gücü 1200 MW olan bir nükleer santralin ısıl verimi %34, kapasite faktörü %90. Yakıt %3,5 zenginleştirilmiş uranyum ve U-235’in fisyon enerjisi 6,73·10¹⁰ kJ/kg. Yılda fisyona uğrayan U-235 miktarını, gereken zenginleştirilmiş uranyumu ve aynı ısıyı kömürle üretmek isteseydik önlenen CO₂ miktarını hesapla.',
v:{P:1200,eta:34,kf:90,zen:3.5,ef:6.73e10,HVk:32800,Ck:100},a:['Gereken zenginleştirilmiş uranyum (ideal)','Önlenen CO₂ (kömüre göre)']}]);
ex2Add('biyogaz',[
{t:'Tavuk çiftliğinde biyogaz ve elektrik',q:'Ortalama canlı ağırlığı 2 kg olan 20 000 tavuğun bulunduğu bir çiftlikte gübre biyogaz tesisinde değerlendiriliyor. Günlük biyogaz ve metan üretimini, bundan elde edilebilecek ortalama elektrik gücünü hesapla.',
v:{md:'Hayvan gübresi',tur:'Tavuk',N:20000,W:2},a:['Günlük metan','Ortalama elektrik gücü']},
{t:'Selülozun Buswell eşitliğiyle metan verimi',q:'Selülozun tekrar birimi C₆H₁₀O₅ olarak alınıyor. Buswell eşitliğiyle anaerobik ayrışmada oluşan metan ve CO₂ mol sayılarını, gereken suyu ve kilogram başına teorik metan verimini bul.',
v:{md:'Buswell eşitliği',c:6,hh:10,o:5,n:0,s:0},a:['CH₄ katsayısı, x','CO₂ katsayısı, c − x','Gereken su, y']}]);

/* Yenilenebilir Enerji */
ex2Add('pv',[
{t:'Çatı tipi güneş enerjisi sisteminin üretimi ve geri ödemesi',q:'Bir evin çatısına 450 Wp gücünde 14 panel kuruluyor. Güç sıcaklık katsayısı −0,36 %/°C, NOCT 45 °C. Yaz öğlesinde ışınım 950 W/m², hava 34 °C. Eğik yüzeye düşen yıllık ışınım 1950 kWh/m², performans oranı %78. Elektrik 4,2 TL/kWh, sistem maliyeti 25 000 TL/kWp. Hücre sıcaklığını, anlık DC gücü, yıllık üretimi ve basit geri ödeme süresini hesapla.',
v:{Pp:450,N:14,gam:-.36,noct:45,G:950,Ta:34,Hy:1950,PR:78,fy:4.2,cst:25000},a:['Hücre sıcaklığı','Anlık DC güç','Basit geri ödeme']}]);
ex2Add('ruzgar',[
{t:'Rüzgâr türbininde göbek yüksekliği hızı ve güç',q:'Rotor çapı 120 m ve göbek yüksekliği 100 m olan 4,2 MW’lık bir rüzgâr türbini kuruluyor. 10 m yükseklikte ölçülen ortalama rüzgâr hızı 5,8 m/s, pürüzlülük üssü 0,16, hava sıcaklığı 8 °C. Güç katsayısı 0,44, kapasite faktörü %32. Göbek yüksekliğindeki hızı, rüzgârdaki gücü, türbin gücünü ve yıllık üretimi hesapla.',
v:{D:120,hh:100,Cp:.44,Pr:4200,v1:5.8,h1:10,al:.16,T:8,cf:32},a:['Göbek yüksekliğinde hız','Rüzgârdaki güç','Yıllık üretim (kapasite faktörüyle)']}]);
ex2Add('kolektor',[
{t:'Düzlem güneş kolektörünün verimi',q:'Toplam alanı 6 m² olan düzlem kolektörlerde F_R(τα) = 0,72, F_R·U_L = 4,0 W/m²·K. Işınım 700 W/m², hava 18 °C, kolektöre giren su 50 °C ve debi 300 kg/h (c_p = 4,18 kJ/kg·K). Anlık verimi, faydalı ısıyı, çıkış sıcaklığını ve durgunluk sıcaklığını hesapla.',
v:{eo:.72,ul:4,A:6,G:700,Ti:50,Ta:18,m:300,cp:4.18},a:['Faydalı ısı, Q_u','Çıkış sıcaklığı','Durgunluk sıcaklığı']}]);

/* Sonlu Elemanlar */
ex2Add('fem1d',[
{t:'Kademeli çubukta düğüm yer değiştirmeleri',q:'Sol ucu ankastre iki elemanlı kademeli bir çubuğun birinci elemanı çelik (E = 210 GPa, A = 500 mm², L = 250 mm), ikinci elemanı alüminyum (E = 70 GPa, A = 800 mm², L = 250 mm). Orta düğüme 40 kN, serbest uca 25 kN eksenel çekme kuvveti etki ediyor. Sonlu elemanlar yöntemiyle en büyük yer değiştirmeyi, mesnet tepkisini ve en büyük gerilmeyi bul.',
v:{el:'210 500 250; 70 800 250',fx:'1',ld:'2: 40; 3: 25'},a:['Düğüm 1 tepkisi','En büyük gerilme']}]);
ex2Add('fem2d',[
{t:'Üç çubuklu düzlem kafes',q:'Düğümleri (0, 0), (1500, 0) ve (750, 1000) mm’de olan üç çubuklu bir kafeste 1. düğüm sabit mafsal, 2. düğüm düşeyde tutulan kayar mesnet. Tüm çubuklar çelik (E = 200 GPa) ve kesit alanı 400 mm². Tepe düğümüne 45 kN düşey aşağı yük etki ediyor. En büyük yer değiştirmeyi, en büyük çubuk gerilmesini ve mesnet tepkilerini bul.',
v:{nd:'0 0; 1500 0; 750 1000',el:'1-2; 2-3; 1-3',E:200,A:400,ms:'1:xy; 2:y',yk:'3: 0 -45000'},a:['En büyük gerilme','Düğüm 2 R_y']}]);

/* İçten Yanmalı Motorlar */
ex2Add('motorperf',[
{t:'Benzinli motorun dinamometre deneyi',q:'Silindir çapı 79 mm, stroku 81,5 mm olan dört silindirli, dört zamanlı bir benzinli motorun sıkıştırma oranı 10,5. Dinamometrede 5500 d/dk’da mil momenti 142 N·m, yakıt tüketimi 21 kg/h ve hava debisi 300 kg/h ölçülüyor. Yakıtın alt ısıl değeri 43 MJ/kg, stokiyometrik hava-yakıt oranı 14,7, emme havası yoğunluğu 1,18 kg/m³. Efektif gücü, ortalama efektif basıncı, özgül yakıt tüketimini, efektif verimi ve hacimsel verimi hesapla.',
v:{D:79,s:81.5,z:4,eps:10.5,tz:'4 zamanlı',n:5500,T:142,B:21,Hu:43,ma:300,AF:14.7,rho:1.18},a:['Ortalama efektif basınç, p_me','Özgül yakıt tüketimi, b_e','Efektif verim, η_e','Hacimsel verim, η_v']}]);
