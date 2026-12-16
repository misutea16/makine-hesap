/* ---------- çözümlü örnek sorular (cevaplar hesap motorundan üretilir) ---------- */
const EX={
boru:[
{t:'Pompalı su hattı',q:'20 °C su, 15 m³/h debiyle iç çapı 40 mm, uzunluğu 120 m olan galvanizli çelik bir borudan akıyor. Hatta dirsek ve vanalardan gelen toplam yerel kayıp katsayısı ΣK = 6. Çıkış, girişten 8 m yüksekte. Pompa verimi %70 ise gereken mil gücü nedir?',
v:{Q:15/3600,D:.04,L:120,mat:'Galvanizli demir',ek:'',rho:998.21,mu:.0010016,K:6,dz:8,eta:.7},a:['Reynolds sayısı','Sürtünme katsayısı, f','Pompa mil gücü']},
{t:'Laminer yağ akışı',q:'Yoğunluğu 880 kg/m³ ve dinamik viskozitesi 0,2 Pa·s olan bir yağ, iç çapı 25 mm ve uzunluğu 15 m olan pürüzsüz bir plastik borudan 0,5 L/s debiyle akıyor. Yerel kayıplar ihmal edilirse basınç kaybı nedir?',
v:{Q:5e-4,D:.025,L:15,mat:'PVC / plastik',ek:'',rho:880,mu:.2,K:0,dz:0,eta:.75},a:['Reynolds sayısı','Sürtünme katsayısı, f']},
{t:'Bina içi bakır tesisat',q:'Bir binada iç çapı 25 mm, uzunluğu 30 m olan bakır bir boruda 20 °C su 0,6 L/s debiyle akıyor. Hattaki dirsek, vana ve armatürlerin toplam yerel kayıp katsayısı ΣK = 8. Toplam basınç kaybı ve akış hızı nedir?',
v:{Q:6e-4,D:.025,L:30,mat:'Bakır / pirinç',ek:'',rho:998.21,mu:.0010016,K:8,dz:0,eta:.75},a:['Ortalama hız','Reynolds sayısı','Sürtünme katsayısı, f']},
{t:'Havalandırma kanalı',q:'İç çapı 300 mm olan dairesel çelik bir havalandırma kanalında 20 °C hava (ρ = 1,204 kg/m³, μ = 1,825×10⁻⁵ Pa·s) 1,2 m³/s debiyle akıyor. Kanal 40 m uzunluğunda ve ΣK = 3. Basınç kaybını bul.',
v:{Q:1.2,D:.3,L:40,mat:'Ticari çelik',ek:'',rho:1.204,mu:1.825e-5,K:3,dz:0,eta:.75},a:['Ortalama hız','Reynolds sayısı','Sürtünme katsayısı, f']},
{t:'Tarla sulama hattı',q:'Bir sulama sisteminde suyu 15 m yukarıdaki depoya basmak için 500 m uzunluğunda, iç çapı 100 mm PVC boru kullanılıyor. Debi 20 L/s, toplam yerel kayıp katsayısı ΣK = 10 ve pompa verimi %65. Pompanın basma yüksekliği ve mil gücü nedir?',
v:{Q:.02,D:.1,L:500,mat:'PVC / plastik',ek:'',rho:998.21,mu:.0010016,K:10,dz:15,eta:.65},a:['Kayıp yüksekliği, hL','Pompa mil gücü','Reynolds sayısı']},
{t:'Çatı deposuna su basma',lv:'Sınav',q:'Bir apartmanın 25 m yükseklikteki çatı deposuna 5 L/s su (20 °C) basılacak. Hat 60 m uzunluğunda, iç çapı 50 mm ticari çelik boru; vana ve dirseklerin toplam yerel kayıp katsayısı ΣK = 12. Pompa verimi %70 ise pompanın basma yüksekliğini ve mil gücünü bul.',
v:{Q:.005,D:.05,L:60,mat:'Ticari çelik',ek:'',rho:998.21,mu:.0010016,K:12,dz:25,eta:.7},a:['Ortalama hız','Kayıp yüksekliği, hL','Pompa mil gücü']},
{t:'Yağ hattında laminer akış ve pompa gücü',lv:'Sınav',q:'Yoğunluğu 880 kg/m³, dinamik viskozitesi 0,12 Pa·s olan bir yağ, 40 mm iç çaplı ve 30 m uzunluğundaki ticari çelik boruda 0,8 L/s debiyle 6 m yükseğe basılmaktadır. Yerel kayıp katsayılarının toplamı 4, pompa verimi %65’tir. a) Akış rejimini belirle, b) sürtünme katsayısını ve basınç kaybını bul, c) gereken pompa mil gücünü hesapla.',
v:{Q:.0008,D:.04,L:30,mat:'Ticari çelik',rho:880,mu:.12,K:4,dz:6,eta:.65},a:['Reynolds sayısı','Sürtünme katsayısı, f','Kayıp yüksekliği, hL','Pompa mil gücü'],n:'Re < 2300 olduğu için akış laminerdir ve f = 64/Re ile bulunur; pürüzlülük laminer akışta sürtünmeyi etkilemez.'},
{t:'Galvanizli boru: sürtünme ve yerel kayıpların karşılaştırılması',lv:'Sınav',q:'20 °C’deki su (ρ = 998 kg/m³, μ = 1,0·10⁻³ Pa·s), 80 mm iç çaplı ve 120 m uzunluğundaki galvanizli demir boruda 12 L/s debiyle akmaktadır. Hat üzerindeki vana ve dirseklerin toplam kayıp katsayısı 9,5’tir. Çıkış girişten 4 m yüksektedir, pompa verimi %72’dir. a) Reynolds sayısını ve bağıl pürüzlülüğü, b) Colebrook denklemiyle sürtünme katsayısını, c) toplam basınç kaybını ve pompa mil gücünü bul.',
v:{Q:.012,D:.08,L:120,mat:'Galvanizli demir',rho:998,mu:.001,K:9.5,dz:4,eta:.72},a:['Reynolds sayısı','Bağıl pürüzlülük, ε/D','Sürtünme katsayısı, f','Pompa mil gücü']}],
isi:[
{t:'Yağ soğutucu',q:'Ters akışlı çift borulu bir ısı değiştiricide 1,2 kg/s debili yağ (cp = 2100 J/kg·K) 150 °C’den soğutuluyor. Soğutma suyu 0,8 kg/s debiyle 20 °C’de giriyor. U = 350 W/m²·K ve alan 15 m² ise iki akışkanın çıkış sıcaklıkları nedir? Yağı 60 °C’ye soğutmak için ne kadar alan gerekir?',
v:{tip:'Ters akış',U:350,A:15,mh:1.2,cph:2100,Thi:150,mc:.8,cpc:4180,Tci:20,ThoT:60},a:['Sıcak çıkış','Soğuk çıkış','Etkinlik, ε','Hedef için gerekli alan']},
{t:'Paralel akışta sınır',q:'Paralel akışlı bir değiştiricide 0,5 kg/s sıcak su 85 °C’de, 0,7 kg/s soğuk su 15 °C’de giriyor. U = 800 W/m²·K ve A = 4 m². Çıkış sıcaklıklarını bul. Sıcak suyu 55 °C’ye kadar soğutmak mümkün müdür?',
v:{tip:'Paralel akış',U:800,A:4,mh:.5,cph:4180,Thi:85,mc:.7,cpc:4180,Tci:15,ThoT:55},a:['Sıcak çıkış','Soğuk çıkış','Hedef için gerekli alan'],n:'55 °C hedefi için gereken alan mevcut 4 m²’den küçük, yani mümkün. Paralel akışta sıcak çıkış hiçbir zaman soğuk çıkışın altına inemez; bu sınır ters akışta yoktur.'},
{t:'Eşit kapasiteli akışlar',q:'Ters akışlı bir ısı değiştiricide iki su akışının debisi de 1 kg/s. Sıcak su 80 °C’de, soğuk su 20 °C’de giriyor. U = 1000 W/m²·K ve A = 5 m². Isı transferini ve çıkış sıcaklıklarını bul. (Cr = 1 olduğuna dikkat et.)',
v:{tip:'Ters akış',U:1000,A:5,mh:1,cph:4180,Thi:80,mc:1,cpc:4180,Tci:20,ThoT:50},a:['Etkinlik, ε','Sıcak çıkış','Soğuk çıkış','NTU']},
{t:'Sıcak sulu hava ısıtıcı',q:'Bir klima santralinde 1,2 kg/s hava (cp = 1007 J/kg·K) 15 °C’den, 0,3 kg/s sıcak su (90 °C) ile ters akışlı bir serpantinde ısıtılıyor. U = 60 W/m²·K ve A = 20 m². Havanın çıkış sıcaklığı nedir? Suyun 60 °C’de çıkması için alan ne olmalı?',
v:{tip:'Ters akış',U:60,A:20,mh:.3,cph:4180,Thi:90,mc:1.2,cpc:1007,Tci:15,ThoT:60},a:['Soğuk çıkış','Sıcak çıkış','Etkinlik, ε','Hedef için gerekli alan']},
{t:'Ters akışlı yağ soğutucusu',lv:'Sınav',q:'Bir ters akışlı ısı değiştiricide 1,2 kg/s debili motor yağı (cp = 2100 J/kg·K) 110 °C’den girmekte, 0,9 kg/s debili soğutma suyu (cp = 4180 J/kg·K) 18 °C’den girmektedir. Toplam ısı transfer katsayısı 320 W/m²·K, ısı transfer alanı 14 m²’dir. a) Isı kapasite debilerini ve NTU’yu, b) etkenliği ve ısı transferini, c) akışkanların çıkış sıcaklıklarını, d) yağı 60 °C’ye soğutmak için gereken alanı bul.',
v:{tip:'Ters akış',U:320,A:14,mh:1.2,cph:2100,Thi:110,mc:.9,cpc:4180,Tci:18,ThoT:60},a:['NTU','Etkinlik, ε','Sıcak çıkış','Soğuk çıkış','Hedef için gerekli alan']},
{t:'Paralel akış ile ters akışın karşılaştırılması',lv:'Sınav',q:'Paralel akışlı bir ısı değiştiricide 1,5 kg/s sıcak su 85 °C’den, 2 kg/s soğuk su 15 °C’den girmektedir (cp = 4180 J/kg·K). U = 900 W/m²·K ve A = 8 m²’dir. a) ε-NTU yöntemiyle ısı transferini ve çıkış sıcaklıklarını bul, b) aynı değiştirici ters akışlı olsaydı ısı transferinin ne kadar artacağını araçta akış tipini değiştirerek karşılaştır.',
v:{tip:'Paralel akış',U:900,A:8,mh:1.5,cph:4180,Thi:85,mc:2,cpc:4180,Tci:15,ThoT:55},a:['NTU','Cr = Cmin/Cmax','Etkinlik, ε','Sıcak çıkış','Soğuk çıkış'],n:'b şıkkı: aynı NTU ve Cr değerlerinde ters akışın etkenliği her zaman daha yüksektir; araçta “Ters akış” seçerek farkı görebilirsin.'}],
duvar:[
{t:'Yalıtımlı ev duvarı',q:'Bir evin dış duvarı 20 cm tuğla (k = 0,72 W/m·K) ve dışında 5 cm EPS yalıtımdan (k = 0,035 W/m·K) oluşuyor. Duvar alanı 12 m². İç ortam 21 °C (hᵢ = 8 W/m²·K), dış ortam −3 °C (hₒ = 25 W/m²·K). Isı kaybı ve tuğla ile yalıtım arasındaki sıcaklık nedir?',
v:{geo:'Düzlem duvar',Aw:12,nl:'2',t1:200,k1:.72,t2:50,k2:.035,Ti:21,hi:8,To:-3,ho:25},a:['Toplam ısıl direnç','U değeri (toplam)','1-2. katman ara yüzeyi']},
{t:'Buhar borusu yalıtımı',q:'İç yarıçapı 25 mm, et kalınlığı 3 mm olan çelik bir boruda (k = 45 W/m·K) 150 °C buhar akıyor (hᵢ = 2000 W/m²·K). Boru 20 mm cam yünüyle (k = 0,04 W/m·K) yalıtılmış. Ortam 20 °C ve hₒ = 10 W/m²·K. 10 m boru için ısı kaybı ve yalıtımın dış yüzey sıcaklığı nedir?',
v:{geo:'Silindir (boru)',r1:25,Lc:10,nl:'2',t1:3,k1:45,t2:20,k2:.04,Ti:150,hi:2000,To:20,ho:10},a:['Birim boydaki kayıp','Dış yüzey sıcaklığı','Kritik yalıtım yarıçapı']},
{t:'Tek camlı pencere',q:'1,5 m² alanında, 4 mm kalınlığında tek camlı bir pencere (k = 0,78 W/m·K) var. İç ortam 20 °C (hᵢ = 10 W/m²·K), dış ortam −5 °C (hₒ = 30 W/m²·K). Isı kaybını ve camın iç yüzey sıcaklığını bul. Camın kendi direnci neden önemsizdir?',
v:{geo:'Düzlem duvar',Aw:1.5,nl:'1',t1:4,k1:.78,t2:50,k2:.04,t3:20,k3:.17,Ti:20,hi:10,To:-5,ho:30},a:['Toplam ısıl direnç','İç yüzey sıcaklığı','U değeri (toplam)'],n:'Camın iletim direnci L/(kA) = 0,004/(0,78·1,5) ≈ 0,0034 K/W; toplam direncin yalnızca %4’ü. Kaybı iki yüzeydeki taşınım belirler, bu yüzden çift cam (aradaki hava boşluğu) çok daha etkilidir.'},
{t:'Kablo yalıtımı ve kritik yarıçap',q:'Yarıçapı 1,5 mm olan bir elektrik iletkeni 1 mm kalınlığında plastik ile yalıtılmış (k = 0,15 W/m·K). İletken yüzeyi 60 °C’de tutuluyor (iç taşınım katsayısını çok büyük, 100000 W/m²·K al), ortam 25 °C ve hₒ = 12 W/m²·K. 1 m kablo için ısı kaybı nedir? Yalıtım kalınlaştırılırsa ne olur?',
v:{geo:'Silindir (boru)',r1:1.5,Lc:1,nl:'1',t1:1,k1:.15,t2:20,k2:.04,t3:20,k3:.17,Ti:60,hi:100000,To:25,ho:12},a:['Birim boydaki kayıp','Kritik yalıtım yarıçapı'],n:'Dış yarıçap 2,5 mm, kritik yarıçap ise 12,5 mm. Dış yarıçap kritik değerin altında olduğu için yalıtımı kalınlaştırmak ısı kaybını artırır; ince kabloların plastik kılıfı bu sayede soğumaya yardım eder.'},
{t:'Üç katmanlı dış duvar ve yalıtım',lv:'Sınav',q:'Bir binanın 12 m²’lik dış duvarı içten dışa 20 mm sıva (k = 0,8 W/m·K), 190 mm tuğla (k = 0,6 W/m·K) ve 60 mm EPS yalıtımdan (k = 0,035 W/m·K) oluşmaktadır. İç ortam 21 °C (h = 8 W/m²·K), dış ortam −3 °C’dir (h = 23 W/m²·K). a) Toplam ısıl direnci ve U değerini, b) ısı kaybını, c) iç ve dış yüzey sıcaklıklarını bul.',
v:{geo:'Düzlem duvar',Aw:12,nl:'3',t1:20,k1:.8,t2:190,k2:.6,t3:60,k3:.035,Ti:21,hi:8,To:-3,ho:23},a:['Toplam ısıl direnç','U değeri (toplam)','İç yüzey sıcaklığı','Dış yüzey sıcaklığı']},
{t:'Yalıtımlı buhar borusu ve kritik yarıçap',lv:'Sınav',q:'Dış yarıçapı 30 mm olan 2 m uzunluğundaki bir buhar borusunun et kalınlığı 4 mm (çelik, k = 45 W/m·K) olup üzerine 40 mm cam yünü (k = 0,04 W/m·K) sarılmıştır. Borunun iç yarıçapı 26 mm’dir. Buhar 180 °C (h = 120 W/m²·K), ortam 20 °C’dir (h = 10 W/m²·K). a) Isıl dirençleri ve ısı kaybını, b) yalıtımın dış yüzey sıcaklığını, c) kritik yalıtım yarıçapını bulup yalıtımın işe yarayıp yaramadığını yorumla.',
v:{geo:'Silindir (boru)',r1:26,Lc:2,nl:'2',t1:4,k1:45,t2:40,k2:.04,Ti:180,hi:120,To:20,ho:10},a:['Toplam ısıl direnç','Dış yüzey sıcaklığı','Kritik yalıtım yarıçapı']}],
buhar:[
{t:'Türbin çıkışı (Rankine)',q:'Bir Rankine çevriminde buhar türbinden 10 kPa basınçta çıkıyor. Türbin izentropik çalıştığı için çıkış entropisi giriş entropisine eşit: s = 6,75 kJ/kg·K. Çıkıştaki kuruluk derecesi ve entalpi nedir?',
v:{by:'Basınç + entropi',P:10,s:6.75},a:['Kuruluk derecesi, x','Sıcaklık']},
{t:'Kızgın buhar',q:'Kazandan 4 MPa ve 400 °C’de çıkan buharın entalpisini, entropisini ve özgül hacmini bul.',
v:{by:'Basınç + sıcaklık',P:4000,T:400},a:['Entropi, s','Özgül hacim, v']},
{t:'Kazanda faz kontrolü',q:'8 MPa basınçtaki suyun entalpisi 1200 kJ/kg ölçülmüştür. Su hangi fazdadır ve sıcaklığı kaçtır?',
v:{by:'Basınç + entalpi',P:8000,h:1200},a:['Sıcaklık','Doyma sıcaklığı']},
{t:'Doymuş sıvının özellikleri',q:'120 °C’deki doymuş sıvı suyun basıncını, entalpisini ve özgül hacmini bul.',
v:{by:'Sıcaklık (doymuş)',T:120,x:0},a:['Basınç','Özgül hacim, v','Entropi, s']},
{t:'Pompa çıkışı',q:'Bir besleme suyu pompası, suyu 5 MPa basınca çıkarıyor ve su 50 °C’de. Su hangi fazdadır? Entalpisini bul ve aynı sıcaklıktaki doymuş sıvının entalpisiyle karşılaştır.',
v:{by:'Basınç + sıcaklık',P:5000,T:50},a:['Entropi, s','Özgül hacim, v','Doyma sıcaklığı'],n:'50 °C’deki doymuş sıvının entalpisi hf ≈ 209,3 kJ/kg. Fark yaklaşık %2; bu yüzden sıkıştırılmış sıvıda h ≈ hf(T) yaklaşımı çoğu problemde yeterlidir.'},
{t:'Kısılma vanası sonrası',q:'1 MPa basınçta entalpisi 3000 kJ/kg olan buharın sıcaklığını ve fazını bul.',
v:{by:'Basınç + entalpi',P:1000,h:3000},a:['Sıcaklık','Entropi, s','Özgül hacim, v']},
{t:'Islak buhar karışımının özellikleri',lv:'Sınav',q:'200 kPa basınçta bulunan su–buhar karışımının entalpisi 2200 kJ/kg olarak ölçülmüştür. a) Karışımın sıcaklığını ve kuruluk derecesini, b) özgül hacmini, iç enerjisini ve entropisini bul.',
v:{by:'Basınç + entalpi',P:200,h:2200},a:['Sıcaklık','Kuruluk derecesi, x','Özgül hacim, v','İç enerji, u','Entropi, s']},
{t:'Kızgın buhar mı, ıslak buhar mı?',lv:'Sınav',q:'Bir türbinin çıkışında basınç 50 kPa, entropi 7,2 kJ/kg·K olarak hesaplanmıştır. a) Bu durumun ıslak buhar mı yoksa kızgın buhar mı olduğunu doyma değerleriyle karşılaştırarak belirle, b) sıcaklığı, entalpiyi ve (varsa) kuruluk derecesini bul.',
v:{by:'Basınç + entropi',P:50,s:7.2},a:['Sıcaklık','Kuruluk derecesi, x','hf / hg (bu basınçta)','Özgül hacim, v'],n:'s, aynı basınçtaki sf ve sg arasında kalıyorsa karışım ıslak buhardır ve x = (s − sf)/(sg − sf) ile bulunur; sg’den büyükse kızgın buhardır.'}],
rankine:[
{t:'Basit ideal Rankine çevrimi',lv:'Sınav',q:'Bir buharlı güç santrali ideal Rankine çevrimine göre çalışıyor. Buhar türbine 4 MPa ve 400 °C’de giriyor ve kondenserde 15 kPa basınca genişliyor. Çevrimin ısıl verimini, türbin çıkışındaki kuruluk derecesini ve 50 MW net güç için gereken buhar debisini bul.',
v:{Ph:4000,T3:400,Pl:15,rh:'Yok',ett:1,etp:1,Wt:50},a:['Net iş, w_net','Türbin çıkış kuruluğu','Buhar debisi','Pompa gücü, Ẇ_p']},
{t:'Kondenser basıncının etkisi',lv:'Sınav',q:'Bir önceki sorudaki santralde (4 MPa, 400 °C) kondenser basıncı soğutma suyu yetersizliği nedeniyle 60 kPa’ya çıkıyor. Yeni ısıl verimi ve türbin çıkış kuruluğunu bul, 15 kPa durumuyla karşılaştır.',
v:{Ph:4000,T3:400,Pl:60,rh:'Yok',ett:1,etp:1,Wt:50},a:['Net iş, w_net','Türbin çıkış kuruluğu','Buhar debisi','Pompa gücü, Ẇ_p'],n:'15 kPa’da verim %34,1, çıkış kuruluğu 0,830 idi. Kondenser basıncı 60 kPa’ya çıkınca verim %29,1’e düşer; aynı güç için yaklaşık %22 daha fazla buhar gerekir. Kuruluk ise artar, çünkü genleşme daha erken biter.'},
{t:'Gerçek Rankine çevrimi',lv:'Sınav',q:'Bir santralde buhar türbine 9 MPa ve 520 °C’de giriyor, kondenser basıncı 12 kPa. Türbinin izentropik verimi %87, pompanınki %85. Net güç 100 MW ise ısıl verimi, türbin çıkış kuruluğunu ve buhar debisini bul.',
v:{Ph:9000,T3:520,Pl:12,rh:'Yok',ett:.87,etp:.85,Wt:100},a:['Net iş, w_net','Türbin çıkış kuruluğu','Buhar debisi','Pompa işi','Pompa gücü, Ẇ_p']},
{t:'Ara ısıtmalı ideal Rankine',lv:'Sınav',q:'Ara ısıtmalı ideal bir Rankine çevriminde buhar yüksek basınç türbinine 14 MPa ve 580 °C’de giriyor, 3 MPa’ya genişledikten sonra 560 °C’ye kadar yeniden ısıtılıyor ve alçak basınç türbininde 8 kPa’ya genişliyor. Isıl verimi, türbin çıkış kuruluğunu ve 80 MW için buhar debisini bul.',
v:{Ph:14000,T3:580,Pl:8,rh:'Var',Prh:3000,Trh:560,ett:1,etp:1,Wt:80},a:['Net iş, w_net','Verilen ısı, q_giren','Türbin çıkış kuruluğu','Buhar debisi','Pompa gücü, Ẇ_p'],n:'Ara ısıtma olmasaydı aynı koşullarda türbin çıkış kuruluğu yaklaşık 0,79 ve verim %43,1 olurdu. 0,79 kuruluk kanat aşınması için fazla nemlidir; ara ısıtma hem nemi azaltır hem de verimi artırır.'},
{t:'Ara ısıtmalı gerçek çevrim',lv:'Sınav',q:'Bir santralde buhar 12,5 MPa ve 550 °C’de türbine giriyor, 2 MPa’da 450 °C’ye ara ısıtılıyor, kondenser basıncı 10 kPa. Her iki türbin kademesinin izentropik verimi %85, pompanınki %90. Isıl verim ve 60 MW net güç için buhar debisi nedir?',
v:{Ph:12500,T3:550,Pl:10,rh:'Var',Prh:2000,Trh:450,ett:.85,etp:.9,Wt:60},a:['Net iş, w_net','Türbin çıkış kuruluğu','Buhar debisi','Pompa gücü, Ẇ_p']}],
cevrim:[
{t:'Benzinli motor (Otto)',q:'Sıkıştırma oranı 9,5 olan ideal bir Otto çevriminde sıkıştırma başında hava 100 kPa ve 300 K’dedir. Çevrime 1500 kJ/kg ısı verilmektedir. Soğuk hava standardıyla ısıl verimi, en yüksek sıcaklığı ve ortalama efektif basıncı bul.',
v:{cyc:'Otto',T1:300,P1:100,r:9.5,qin:1500,k:1.4,cp:1.005},a:['Net iş, w_net','Maksimum sıcaklık, T₃','Ortalama efektif basınç']},
{t:'Dizel motor',q:'Sıkıştırma oranı 18 ve kesme oranı 2 olan ideal bir Diesel çevriminde giriş koşulları 100 kPa ve 300 K’dir. Isıl verimi ve net işi bul.',
v:{cyc:'Diesel',T1:300,P1:100,r:18,rc:2,k:1.4,cp:1.005},a:['Net iş, w_net','Verilen ısı','Maksimum sıcaklık, T₃']},
{t:'Gerçek gaz türbini',q:'Basınç oranı 12 olan bir gaz türbininde hava kompresöre 100 kPa ve 300 K’de girer, türbin giriş sıcaklığı 1300 K’dir. Kompresörün izentropik verimi %85, türbininki %88 ise ısıl verim ve geri iş oranı nedir?',
v:{cyc:'Brayton',T1:300,P1:100,rp:12,T3:1300,etc:.85,ett:.88,k:1.4,cp:1.005},a:['Net iş, w_net','Geri iş oranı']},
{t:'Yüksek sıkıştırma oranlı Otto',q:'Sıkıştırma oranı 11 olan ideal bir Otto çevriminde giriş koşulları 100 kPa ve 300 K, verilen ısı 1200 kJ/kg. Verimi r = 8 olan bir motorla karşılaştır.',
v:{cyc:'Otto',T1:300,P1:100,r:11,qin:1200,k:1.4,cp:1.005},a:['Net iş, w_net','Maksimum basınç, P₃','Ortalama efektif basınç'],n:'Karşılaştırma: r = 8 için η = 1 − 1/8^0,4 = %56,5. Sıkıştırma oranını 8’den 11’e çıkarmak verimi yaklaşık 5 puan artırır; pratikte bunu vuruntu (knock) sınırlar.'},
{t:'İdeal Brayton çevrimi',q:'Basınç oranı 8 olan ideal bir Brayton çevriminde hava kompresöre 100 kPa ve 300 K’de giriyor, türbin giriş sıcaklığı 1100 K. Isıl verim, net iş ve geri iş oranını bul.',
v:{cyc:'Brayton',T1:300,P1:100,rp:8,T3:1100,etc:1,ett:1,k:1.4,cp:1.005},a:['Net iş, w_net','Kompresör işi','Türbin işi','Geri iş oranı']},
{t:'Otto çevrimi: durum noktaları',lv:'Sınav',q:'Sıkıştırma oranı 9 olan ideal bir Otto çevriminde sıkıştırma başında hava 98 kPa ve 295 K’dedir. Sabit hacimde 820 kJ/kg ısı veriliyor. Soğuk hava standardıyla her durumun sıcaklık ve basıncını, net işi, ısıl verimi ve ortalama efektif basıncı bul.',
v:{cyc:'Otto',T1:295,P1:98,r:9,qin:820,k:1.4,cp:1.005},a:['Net iş, w_net','Maksimum sıcaklık, T₃','Maksimum basınç, P₃','Ortalama efektif basınç']},
{t:'Hızlı dizel motor (Seiliger çevrimi)',q:'Sıkıştırma oranı 16 olan bir hızlı dizel motor ideal Seiliger (karma) çevrimiyle modellenmektedir. Sıkıştırma başında hava 95 kPa ve 310 K’dedir. Yanmanın ilk kısmında basınç sabit hacimde 1,4 katına çıkmakta, ardından sabit basınçta hacim 1,8 katına çıkmaktadır. Soğuk hava standardıyla (k = 1,4) toplam verilen ısıyı, ısıl verimi ve ortalama efektif basıncı bul.',
v:{cyc:'Seiliger (karma)',T1:310,P1:95,r:16,al:1.4,rc:1.8,k:1.4,cp:1.005},a:['Verilen ısı','Net iş, w_net','Maksimum sıcaklık, T₄','Maksimum basınç, P₃','Ortalama efektif basınç'],n:'Seiliger çevriminde ısı iki parçada verilir: önce q₂₃ = cv(T₃ − T₂), sonra q₃₄ = cp(T₄ − T₃). Çözümün altındaki tabloda aynı r ve aynı ısıyla Otto ve Diesel çevrimleri de hesaplanmıştır.'},
{t:'Seiliger çevrimi: durum noktaları ve karşılaştırma',lv:'Sınav',q:'İdeal bir karma (Seiliger) çevrimde sıkıştırma oranı 14, basınç artış oranı α = 1,6 ve kesme oranı r_c = 1,5’tir. Sıkıştırma başlangıcında hava 100 kPa ve 290 K’dedir. Soğuk hava standardıyla (k = 1,4, cp = 1,005 kJ/kg·K) a) beş durumun sıcaklık ve basıncını, b) ısıl verimi, c) aynı sıkıştırma oranı ve aynı ısı girişiyle çalışan Otto ve Diesel çevrimlerinin verimlerini bulup karşılaştır.',
v:{cyc:'Seiliger (karma)',T1:290,P1:100,r:14,al:1.6,rc:1.5,k:1.4,cp:1.005},a:['Verilen ısı','Atılan ısı','Net iş, w_net','Maksimum basınç, P₃'],n:'c şıkkının cevabı çözümün altındaki karşılaştırma tablosundadır: aynı r ve aynı ısı girişinde verim sıralaması Otto > Seiliger > Diesel olur.'}],
kesit:[
{t:'T kesit',q:'Başlığı 150 × 12 mm, gövde kalınlığı 10 mm ve toplam yüksekliği 180 mm olan bir T kesitin ağırlık merkezini, Iₓ atalet momentini ve en küçük mukavemet momentini bul.',
v:{sh:'T profil',b:150,h:180,tf:12,tw:10},a:['Ağırlık merkezi, ȳ (alttan)','Mukavemet momenti, Wx','Alan, A']},
{t:'Kutu profil',q:'Genişliği 60 mm, yüksekliği 100 mm ve et kalınlığı 4 mm olan dikdörtgen kutu profilin atalet ve mukavemet momentlerini bul.',
v:{sh:'Kutu profil',b:60,h:100,t:4},a:['Mukavemet momenti, Wx','Iy (zayıf eksen)','Birim ağırlık (çelik)']},
{t:'IPE 300 benzeri I profil',q:'Başlık genişliği 150 mm, yüksekliği 300 mm, başlık kalınlığı 10,7 mm ve gövde kalınlığı 7,1 mm olan bir I profilin atalet ve mukavemet momentlerini köşe yarıçaplarını ihmal ederek bul.',
v:{sh:'I profil',b:150,h:300,tf:10.7,tw:7.1},a:['Mukavemet momenti, Wx','Iy (zayıf eksen)','Atalet yarıçapı, i_y']},
{t:'Çelik boru kesiti',q:'Dış çapı 60,3 mm ve et kalınlığı 3,6 mm olan çelik bir borunun atalet momentini, mukavemet momentini ve polar atalet momentini bul.',
v:{sh:'Boru',d:60.3,t:3.6},a:['Alan, A','Mukavemet momenti, Wx','Polar atalet momenti, J']},
{t:'U profil',q:'Yüksekliği 200 mm, başlık genişliği 75 mm, başlık kalınlığı 11,5 mm ve gövde kalınlığı 8,5 mm olan bir U profilin kesit özelliklerini bul. Zayıf eksendeki ağırlık merkezinin neden ortada olmadığını açıkla.',
v:{sh:'U profil',b:75,h:200,tf:11.5,tw:8.5},a:['Alan, A','Mukavemet momenti, Wx','Iy (zayıf eksen)']},
{t:'T kesitin ağırlık merkezi ve atalet momenti',lv:'Sınav',q:'Başlık genişliği 120 mm, toplam yüksekliği 140 mm, başlık kalınlığı 12 mm ve gövde kalınlığı 10 mm olan bir T kesit için a) ağırlık merkezinin alttan yerini, b) ağırlık merkezinden geçen yatay eksene göre atalet momentini (Steiner teoremiyle), c) mukavemet momentini bul.',
v:{sh:'T profil',b:120,h:140,tf:12,tw:10},a:['Alan, A','Ağırlık merkezi, ȳ (alttan)','Mukavemet momenti, Wx']},
{t:'Kutu profil ile I profilin karşılaştırılması',lv:'Sınav',q:'Dış ölçüleri 100 mm × 150 mm, et kalınlığı 5 mm olan dikdörtgen kutu profil için a) kesit alanını, b) her iki eksene göre atalet momentlerini ve mukavemet momentlerini, c) atalet yarıçaplarını bul. Sonucu aynı alana yakın bir I profille karşılaştırıp burkulmada hangisinin üstün olduğunu yorumla.',
v:{sh:'Kutu profil',b:100,h:150,t:5},a:['Alan, A','Iy (zayıf eksen)','Mukavemet momenti, Wx','Atalet yarıçapı, i_y'],n:'Kutu profilin zayıf eksen atalet yarıçapı aynı alandaki I profilinkinden çok büyüktür; bu yüzden burkulmaya ve burulmaya karşı kutu profiller üstündür.'}],
kiris:[
{t:'Tekil ve yayılı yük',q:'4 m açıklıklı basit mesnetli bir kirişe, sol mesnetten 1,5 m uzakta 20 kN tekil yük ve tüm boyunca 6 kN/m yayılı yük etkiyor. Kiriş IPE 200 (I = 1943 cm⁴, W = 194,3 cm³, E = 210 GPa). Mesnet tepkileri, en büyük moment, en büyük gerilme ve sehim nedir?',
v:{sup:'Basit mesnetli',L:4,P:20,a:1.5,w:6,E:210,I:1943,W:194.3},a:['Mesnet tepkisi, R_A','Mesnet tepkisi, R_B','En büyük moment','En büyük sehim']},
{t:'Konsol kiriş',q:'2 m uzunluğundaki bir konsol kirişin serbest ucuna 5 kN yük asılmıştır. Kesit 60 × 120 mm dolu çelik dikdörtgendir (I = 864 cm⁴, W = 144 cm³, E = 210 GPa). Ankastre momenti, en büyük gerilmeyi ve uçtaki sehimi bul.',
v:{sup:'Konsol (ankastre)',L:2,P:5,a:2,w:0,E:210,I:864,W:144},a:['Ankastre momenti, M_A','En büyük sehim']},
{t:'Yayılı yüklü döşeme kirişi',q:'6 m açıklıklı, basit mesnetli bir döşeme kirişine 12 kN/m yayılı yük etkiyor. Kiriş IPE 300 (I = 8356 cm⁴, W = 557 cm³, E = 210 GPa). En büyük moment, gerilme ve sehim nedir? Sehim L/250 sınırını sağlıyor mu?',
v:{sup:'Basit mesnetli',L:6,P:0,a:3,w:12,E:210,I:8356,W:557},a:['En büyük moment','En büyük sehim','Sehim oranı'],n:'L/250 = 6000/250 = 24 mm. Hesaplanan sehim bu sınırın altında olduğu için kiriş sehim kontrolünü sağlıyor.'},
{t:'Balkon konsolu',q:'1,5 m uzunluğundaki konsol bir kiriş, kendi üzerinde 2 kN/m yayılı yük ve ucunda 3 kN tekil yük taşıyor. Kesit IPE 100 (I = 171 cm⁴, W = 34,2 cm³, E = 210 GPa). Ankastre momentini, gerilmeyi ve uç sehimini bul.',
v:{sup:'Konsol (ankastre)',L:1.5,P:3,a:1.5,w:2,E:210,I:171,W:34.2},a:['Ankastre momenti, M_A','Ankastre tepki kuvveti, R','En büyük sehim']},
{t:'Merkez dışı tekil yük',q:'5 m açıklıklı basit mesnetli bir kirişe sol mesnetten 2 m uzakta 40 kN tekil yük etkiyor. Kiriş IPE 270 (I = 5790 cm⁴, W = 429 cm³, E = 210 GPa). Tepkileri, en büyük momenti ve en büyük sehimin yerini bul.',
v:{sup:'Basit mesnetli',L:5,P:40,a:2,w:0,E:210,I:5790,W:429},a:['Mesnet tepkisi, R_A','Mesnet tepkisi, R_B','En büyük moment','En büyük sehim']},
{t:'Basit kirişte tekil ve yayılı yük',lv:'Sınav',q:'6 m açıklıklı basit mesnetli bir IPE 220 kirişi (I = 2772 cm⁴, W = 252 cm³, E = 210 GPa), sol mesnetten 2 m uzaklıkta 18 kN tekil yük ve tüm boyunca 4 kN/m yayılı yük taşımaktadır. a) Mesnet tepkilerini, b) en büyük eğilme momentini ve yerini, c) en büyük eğilme gerilmesini, d) en büyük sehimi bulup L/300 sınırıyla karşılaştır.',
v:{sup:'Basit mesnetli',L:6,P:18,a:2,w:4,E:210,I:2772,W:252},a:['Mesnet tepkisi, R_A','Mesnet tepkisi, R_B','En büyük moment','En büyük sehim','Sehim oranı']},
{t:'Konsol kirişte sehim kontrolü',lv:'Sınav',q:'2,2 m uzunluğunda ankastre bir konsol kiriş, serbest ucunda 6 kN tekil yük ve tüm boyunca 1,5 kN/m yayılı yük taşımaktadır. Kiriş IPE 160’tır (I = 869 cm⁴, W = 109 cm³, E = 210 GPa). a) Ankastre uçtaki tepki kuvvetini ve momenti, b) en büyük eğilme gerilmesini, c) uç sehimini bul; konsollarda yaygın L/150 sınırını sağlayıp sağlamadığını kontrol et.',
v:{sup:'Konsol (ankastre)',L:2.2,P:6,a:2.2,w:1.5,E:210,I:869,W:109},a:['Ankastre tepki kuvveti, R','Ankastre momenti, M_A','En büyük sehim','Sehim oranı']}],
mil:[
{t:'Dişli mili',q:'Bir dişli milinin kritik kesitinde 180 N·m eğilme momenti ve 320 N·m tork vardır. Malzeme S355 (Sy = 355 MPa) ve emniyet katsayısı 2,5 alınacaktır. Statik dayanıma göre mil çapını belirle.',
v:{M:180,T:320,Sy:355,n:2.5,F:20,cls:'8.8',nb:2},a:['von Mises çapı','Tresca çapı','Mildeki gerçek emniyet']},
{t:'Kapak cıvataları',q:'Bir basınç kabının kapağı 6 cıvatayla bağlanmıştır ve kapağa toplam 90 kN eksenel kuvvet etkimektedir. 8.8 sınıfı cıvata ve emniyet katsayısı 2 ile hangi cıvata yeterlidir?',
v:{M:250,T:400,Sy:355,n:2,F:15,cls:'8.8',nb:2},a:['Önerilen cıvata','Cıvatadaki gerçek emniyet'],main:false},
{t:'Motor mili (güçten tork)',q:'1450 d/dk’da 7,5 kW güç ileten bir motor milinde kayış kasnağından dolayı 150 N·m eğilme momenti oluşuyor. Tork T = P/ω = 7500/(2π·1450/60) ≈ 49,4 N·m’dir. Sy = 355 MPa ve n = 2 için mil çapını bul.',
v:{M:150,T:49.4,Sy:355,n:2,F:20,cls:'8.8',nb:2},a:['von Mises çapı','Tresca çapı','Mildeki gerçek emniyet']},
{t:'Yüksek dayanımlı cıvata',q:'Bir makine ayağındaki her cıvataya 40 kN eksenel çekme kuvveti geliyor. 10.9 sınıfı cıvata ve emniyet katsayısı 2,5 için yeterli en küçük cıvatayı seç.',
v:{M:250,T:400,Sy:355,n:2,F:40,cls:'10.9',nb:2.5},a:['Önerilen cıvata','Cıvatadaki gerçek emniyet'],main:false},
{t:'Statik yüklü mil çapı ve flanş cıvatası',lv:'Sınav',q:'Bir karıştırıcı milinde kritik kesitte 420 N·m eğilme momenti ve 650 N·m burulma momenti etkimektedir. Mil malzemesinin akma dayanımı 490 MPa, istenen emniyet katsayısı 2,5’tir. a) von Mises ve Tresca kriterlerine göre gereken çapları, b) standart çapı ve bu çaptaki gerçek emniyeti bul. Ayrıca milin flanş bağlantısında cıvata başına 28 kN eksenel yük için 10.9 sınıfı cıvata seç (emniyet 2).',
v:{M:420,T:650,Sy:490,n:2.5,F:28,cls:'10.9',nb:2},a:['von Mises çapı','Tresca çapı','Mildeki gerçek emniyet','Önerilen cıvata']},
{t:'Tresca ve von Mises farkı',lv:'Sınav',q:'Yalnızca 900 N·m burulma momentine çalışan (eğilme yok) bir milin akma dayanımı 355 MPa, emniyet katsayısı 2’dir. a) Tresca ve von Mises kriterlerine göre gereken çapları bul, b) iki kriter arasındaki farkın neden bu durumda en büyük değerine ulaştığını açıkla.',
v:{M:0,T:900,Sy:355,n:2,F:10,cls:'8.8',nb:2},a:['von Mises çapı','Tresca çapı','Mildeki gerçek emniyet'],n:'Saf burulmada Tresca τ_ak = 0,5·Sy, von Mises τ_ak = 0,577·Sy verir; bu yüzden iki kriter arasındaki fark en büyük (%15) bu durumdadır ve Tresca daha büyük çap ister.'}],
yorulma:[
{t:'Dönen mil: tam değişken eğilme',q:'Tornalanmış, 35 mm çaplı bir mil sabit bir eğilme momenti altında dönmektedir; bu nedenle mil yüzeyindeki gerilme ±85 MPa arasında tam değişkendir. Malzemenin çekme dayanımı 620 MPa, akma dayanımı 420 MPa’dır. Milde Kt = 1,7 ve geçiş yarıçapı r = 2 mm olan bir omuz vardır. %90 güvenilirlik için milin sonsuz ömür güvenlik katsayısını bul.',
v:{Rm:620,Re:420,yuk:'Eğilme',yuz:'Tornalanmış',d:35,gv:'%90',cm:'Kt ve r ile hesapla',Kt:1.7,r:2,dr:'Tam değişken',sa:85},a:['Parçanın sürekli mukavemeti, σD','Çentik etki faktörü, βk','Yüzey faktörü, b₁','Boyut faktörü, b₂'],n:'Dönen milde sabit eğilme momenti her devirde yüzeydeki bir noktayı çekmeden basmaya geçirir; bu yüzden σm = 0 olur ve bütün kriterler n = σD/σa verir.'},
{t:'Titreşimli eksenel yüklü bağlantı çubuğu',q:'Sıcak haddelenmiş S355 çeliğinden (Rm = 520 MPa, Re = 355 MPa) yapılmış bir bağlantı çubuğu 0 ile 100 MPa arasında değişen eksenel çekme gerilmesine maruzdur. Pim deliği için çentik etki faktörü βk = 1,9 alınabilir. %95 güvenilirlik için Goodman, Soderberg ve Gerber kriterlerine göre güvenlik katsayılarını karşılaştır.',
v:{Rm:520,Re:355,yuk:'Eksenel',yuz:'Sıcak haddelenmiş (kabuklu)',gv:'%95',cm:'βk doğrudan gir',bk:1.9,dr:'Titreşimli (σmin = 0)',smax:100},a:['Soderberg, n','Gerber, n','Akma güvenliği, n_ak','Parçanın sürekli mukavemeti, σD'],n:'Titreşimli yüklemede σm = σa = σmax/2. Aynı nokta için Soderberg en düşük, Gerber en yüksek güvenlik katsayısını verir; Goodman ikisinin arasındadır.'},
{t:'Değişken burulmalı ıslah çeliği mil',q:'Taşlanmış, 40 mm çaplı, ıslah edilmiş C45E milinde (Rm = 750 MPa, Re = 490 MPa) burulma gerilmesi 40 MPa ile 160 MPa arasında değişmektedir. Kama yuvası için Kt = 1,6 ve çentik dibi yarıçapı r = 0,8 mm’dir. %99 güvenilirlik için güvenlik katsayılarını bul.',
v:{Rm:750,Re:490,yuk:'Burulma',yuz:'Taşlanmış',d:40,gv:'%99',cm:'Kt ve r ile hesapla',Kt:1.6,r:.8,dr:'Genel (σmax, σmin)',smax:160,smin:40},a:['Parçanın sürekli mukavemeti, τD','Çentik etki faktörü, βk','Soderberg, n','Akma güvenliği, n_ak'],n:'Burulmada yükleme faktörü k_c = 0,59 alınır; Goodman ve Gerber’de Rm yerine τK = 0,67·Rm, Soderberg ve akma kontrolünde Re yerine τAk = 0,577·Re kullanılır.'},
{t:'Kademeli mil: izin verilen gerilme genliği',lv:'Sınav',q:'Dönen kademeli bir mil (d = 45 mm, tornalanmış) tam değişken eğilmeye maruzdur. Malzeme: Rm = 700 MPa, Re = 490 MPa. Kademe geçişinde Kt = 2,0 ve r = 1,2 mm’dir. a) %95 güvenilirlik için yüzey, boyut ve güvenilirlik faktörlerini bul, b) çentik hassasiyetini ve çentik etki faktörünü hesapla, c) gerilme genliği 75 MPa iken güvenlik katsayısını bul, d) n = 2 için izin verilen en büyük gerilme genliğini hesapla.',
v:{Rm:700,Re:490,yuk:'Eğilme',yuz:'Tornalanmış',d:45,gv:'%95',cm:'Kt ve r ile hesapla',Kt:2,r:1.2,dr:'Tam değişken',sa:75},a:['Yüzey faktörü, b₁','Boyut faktörü, b₂','Güvenilirlik faktörü, k_e','Çentik etki faktörü, βk','Parçanın sürekli mukavemeti, σD'],n:'d şıkkı: tam değişken yüklemede n = σD/σa olduğundan σa,izin = σD/n = 120,5/2 ≈ 60,2 MPa bulunur.'},
{t:'Genel değişken eğilme: üç kriterin karşılaştırılması',lv:'Sınav',q:'Taşlanmış, 25 mm çaplı, ıslah edilmiş 42CrMo4 çeliğinden (Rm = 1100 MPa, Re = 900 MPa) yapılmış bir pimde eğilme gerilmesi −80 MPa ile 260 MPa arasında değişmektedir. Çentik etki faktörü βk = 1,4 ve güvenilirlik %99 alınacaktır. a) Ortalama gerilmeyi ve genliği, b) parçanın sürekli mukavemet sınırını, c) Goodman, Soderberg ve Gerber kriterlerine göre güvenlik katsayılarını bul ve akma kontrolü yap.',
v:{Rm:1100,Re:900,yuk:'Eğilme',yuz:'Taşlanmış',d:25,gv:'%99',cm:'βk doğrudan gir',bk:1.4,dr:'Genel (σmax, σmin)',smax:260,smin:-80},a:['Ortalama gerilme, σm','Genlik, σa','Parçanın sürekli mukavemeti, σD','Soderberg, n','Gerber, n','Akma güvenliği, n_ak']},
{t:'Dövme kol: titreşimli eğilme ve yüzey etkisi',lv:'Sınav',q:'Dövülmüş yüzeyli bir kaldıraç kolu (eşdeğer çap 30 mm) her çalışmada 0 ile 180 MPa arasında eğilme gerilmesine maruz kalmaktadır. Malzeme: Rm = 600 MPa, Re = 380 MPa. Kolda Kt = 1,5 ve r = 3 mm olan bir geçiş vardır. a) %90 güvenilirlik için Goodman’a göre güvenlik katsayısını bul, b) kolun yüzeyi tornalanırsa güvenlik katsayısının ne olacağını hesaplayıp yorumla.',
v:{Rm:600,Re:380,yuk:'Eğilme',yuz:'Dövülmüş (kabuklu)',d:30,gv:'%90',cm:'Kt ve r ile hesapla',Kt:1.5,r:3,dr:'Titreşimli (σmin = 0)',smax:180},a:['Yüzey faktörü, b₁','Parçanın sürekli mukavemeti, σD','Akma güvenliği, n_ak'],n:'b şıkkı: yüzey tornalanırsa (Rz ≈ 16 µm) b₁ ≈ 0,874’e çıkar ve Goodman güvenlik katsayısı 0,76’dan yaklaşık 1,29’a yükselir. Dövme yüzeyindeki kabuk ve pürüzler yorulma dayanımını çok düşürür; kritik bölgeyi işlemek parçayı güvenli hâle getirir. (Bu değeri “Bu değerlerle araçta aç” deyip yüzey durumunu değiştirerek kontrol edebilirsin.)'}],
milyor:[
{t:'Redüktör ara mili: sabit moment ve sabit tork',q:'Bir redüktörün dönen ara milinde kritik kesitteki eğilme momenti 180 N·m, iletilen sabit burulma momenti 260 N·m’dir. Kesitte Kt = 1,8 (eğilme), Kt = 1,5 (burulma) ve r = 1,5 mm olan bir rulman omuzu vardır. Mil tornalanmış C45E çeliğidir (Rm = 700 MPa, Re = 490 MPa). %90 güvenilirlik ve n = 2 için gerekli mil çapını bul ve standart çapta güvenliği kontrol et.',
v:{Ma:180,Mm:0,Ta:0,Tm:260,Rm:700,Re:490,yuz:'Tornalanmış',gv:'%90',Ktb:1.8,Ktt:1.5,r:1.5,n:2},a:['Seçilen standart çap','Yorulma güvenliği (standart çapta)','Akma güvenliği'],n:'Dönen milde sabit eğilme momenti tam değişken gerilme (Ma = M, Mm = 0), sabit tork ise ortalama gerilme (Ta = 0, Tm = T) oluşturur.'},
{t:'Darbeli torklu pompa mili',q:'Pistonlu bir pompayı çalıştıran mil, 120 N·m eğilme momentiyle dönmektedir. İletilen tork her devirde 100 N·m ile 300 N·m arasında değişmektedir. Mil taşlanmış 42CrMo4 (Rm = 1100 MPa, Re = 900 MPa) çeliğidir; kama yuvası için Kt = 2,1 (eğilme), Kt = 2,6 (burulma), r = 0,6 mm alınacaktır. %99 güvenilirlik ve n = 2,5 için gerekli çapı bul.',
v:{Ma:120,Mm:0,Ta:100,Tm:200,Rm:1100,Re:900,yuz:'Taşlanmış',gv:'%99',Ktb:2.1,Ktt:2.6,r:.6,n:2.5},a:['Seçilen standart çap','Çentik etki faktörü (burulma), βk,τ','Yorulma güvenliği (standart çapta)'],n:'Tork 100 ile 300 N·m arasında değiştiği için Tm = (300 + 100)/2 = 200 N·m, Ta = (300 − 100)/2 = 100 N·m alınır.'},
{t:'Kademeli mil boyutlandırma',lv:'Sınav',q:'Dönen kademeli bir milin kritik kesitinde M = 95 N·m eğilme momenti ve T = 140 N·m sabit tork vardır. Mil tornalanmış S355J2 (Rm = 470 MPa, Re = 355 MPa) malzemedendir. Kademe geçişi için Kt = 1,9 (eğilme), Kt = 1,6 (burulma) ve r = 1 mm’dir. a) Malzemenin sürekli mukavemetini ve düzeltme faktörlerini hesapla, b) %95 güvenilirlik ve n = 1,8 için gerekli çapı bulup standart çap seç, c) seçilen çapta yorulma ve akma güvenliğini kontrol et.',
v:{Ma:95,Mm:0,Ta:0,Tm:140,Rm:470,Re:355,yuz:'Tornalanmış',gv:'%95',Ktb:1.9,Ktt:1.6,r:1,n:1.8},a:['Parçanın sürekli mukavemeti, σD','Seçilen standart çap','Yorulma güvenliği (standart çapta)','Akma güvenliği']}],
kama:[
{t:'Kasnak göbeğinde kama kontrolü',q:'40 mm çaplı bir mile oturan çelik kasnak 220 N·m sabit burulma momenti iletmektedir. Göbek boyu 60 mm olduğundan 56 mm boyunda A tipi (yuvarlak uçlu) uygu kaması kullanılacaktır. Emniyetli yüzey basıncı 100 MPa, emniyetli kesme gerilmesi 60 MPa alınarak kamayı kontrol et.',
v:{T:220,d:40,tip:'A (yuvarlak uçlu)',L:56,pem:100,tem:60},a:['Kama kesiti, b × h','Çevresel kuvvet, F','Kesme gerilmesi, τ','Gereken kama boyu']},
{t:'Dökme demir göbekte gereken kama boyu',lv:'Sınav',q:'Bir redüktör çıkış milinde (d = 65 mm) 1150 N·m tork, dökme demir bir kaplin göbeğine B tipi (düz uçlu) uygu kamasıyla iletilecektir. Dökme demir göbek için emniyetli yüzey basıncı 60 MPa, kama için emniyetli kesme gerilmesi 70 MPa’dır. a) Standart kama kesitini seç, b) 90 mm boyunda bir kamanın yeterli olup olmadığını kontrol et, c) gereken en kısa kama boyunu bul.',
v:{T:1150,d:65,tip:'B (düz uçlu)',L:90,pem:60,tem:70},a:['Kama kesiti, b × h','Kesme gerilmesi, τ','Ezilme güvenliği, p_em/p','Gereken kama boyu'],n:'Gereken boy mil çapının yaklaşık 1,5 katını aşıyorsa 180° aralıklı iki kama kullanmak daha uygundur.'}],
civata:[
{t:'Silindir kapağı cıvataları',q:'Bir basınçlı kabın kapağı M12 boyutunda, 8.8 sınıfı cıvatalarla bağlanmıştır. Cıvata başına düşen dış eksenel yük 12 kN, bağlantı rijitlik oranı C = 0,25’tir. Cıvatalar sökülebilir bağlantı için Fi = 0,75·Fp ön gerilmeyle, çinko kaplı (K = 0,20) olarak sıkılacaktır. Sıkma momentini, cıvata kuvvetini ve ayrılma güvenliğini bul.',
v:{m:'M12',cls:'8.8',bt:'Sökülebilir (Fi = 0,75·Fp)',K:.2,P:12,C:.25},a:['Ön gerilme kuvveti, Fi','Cıvata kuvveti, Fb = C·P + Fi','Yük güvenliği, n_L','Ayrılma güvenliği, n₀']},
{t:'Kalıcı bağlantıda ön gerilme',lv:'Sınav',q:'Bir makine şasesinde M16 boyutunda 10.9 sınıfı cıvatalar kalıcı bağlantı olarak (Fi = 0,90·Fp) ve yağlanmış dişlerle (K = 0,18) sıkılacaktır. Her cıvataya 40 kN dış çekme yükü gelmektedir ve C = 0,30’dur. a) Ön gerilme kuvvetini ve sıkma momentini, b) cıvata ve parçalardaki kuvvetleri, c) yük ve ayrılma güvenliklerini bul.',
v:{m:'M16',cls:'10.9',bt:'Kalıcı (Fi = 0,90·Fp)',K:.18,P:40,C:.3},a:['Ön gerilme kuvveti, Fi','Cıvata kuvveti, Fb = C·P + Fi','Parçalardaki kuvvet, Fm','Yük güvenliği, n_L','Ayrılma güvenliği, n₀']}],
rulman:[
{t:'Elektrik motoru rulmanı',q:'Bir elektrik motorunun mili 1450 dev/dk ile dönmekte ve rulmana 4 kN radyal yük gelmektedir (eksenel yük yok). İşletme faktörü 1,2’dir. Seçilen sabit bilyalı rulmanın dinamik yük sayısı C = 61,8 kN’dur. %90 güvenilirlikte rulmanın ömrünü bul ve 20 000 saatlik hedefle karşılaştır.',
v:{tip:'Bilyalı (p = 3)',C:61.8,Fr:4,Fa:0,X:1,Y:0,fd:1.2,n:1450,gv:'%90',Lh:20000},a:['Eşdeğer dinamik yük, P','Nominal ömür, L10','Gereken dinamik yük sayısı']},
{t:'Konveyör tamburu: güvenilirlik ve rulman seçimi',lv:'Sınav',q:'Bir konveyör tamburunu taşıyan makaralı rulmanlara 9 kN radyal ve 2 kN eksenel yük gelmektedir. Katalogdan X = 0,4 ve Y = 1,6 okunmuştur. Tambur 300 dev/dk ile döner ve işletme faktörü 1,5’tir. Sürekli çalışma için 50 000 saat ömür ve %95 güvenilirlik istenmektedir. a) Eşdeğer yükü bul, b) C = 96 kN olan rulmanın ömrünü hesapla, c) gereken en küçük dinamik yük sayısını bul.',
v:{tip:'Makaralı (p = 10/3)',C:96,Fr:9,Fa:2,X:.4,Y:1.6,fd:1.5,n:300,gv:'%95',Lh:50000},a:['Eşdeğer dinamik yük, P','Nominal ömür, L10h','Gereken dinamik yük sayısı']}],
disli:[
{t:'Redüktör giriş dişlisi',q:'7,5 kW gücündeki ve 1450 dev/dk dönen bir elektrik motoru, modülü 3 mm olan düz dişli çiftiyle bir makineyi çalıştırmaktadır. Pinyon 20, çark 60 dişlidir; kavrama açısı 20°, diş genişliği 30 mm’dir. Dişliler frezelenmiştir. Dişli ölçülerini, kuvvetleri ve pinyonun diş dibi gerilmesini bul (σ_em = 150 MPa).',
v:{Pw:7.5,n1:1450,m:3,z1:20,z2:60,al:20,b:30,pr:'Frezelenmiş',sem:150},a:['Çevresel kuvvet, Ft','Radyal kuvvet, Fr','Eksen aralığı, a','Çevre hızı, V']},
{t:'Dişli kuvvetleri ve modül kontrolü',lv:'Sınav',q:'960 dev/dk dönen bir pinyon 15 kW güç iletmektedir. Pinyon 18, çark 72 dişli; modül 4 mm, kavrama açısı 20°, diş genişliği 40 mm’dir. Dişler azdırma ile açılmıştır. a) Bölüm çaplarını ve eksen aralığını, b) pinyon momentini ve dişli kuvvetlerini, c) Lewis bağıntısıyla diş dibi gerilmesini bul ve σ_em = 180 MPa ile karşılaştır.',
v:{Pw:15,n1:960,m:4,z1:18,z2:72,al:20,b:40,pr:'Azdırılmış / planyalanmış',sem:180},a:['Pinyon bölüm çapı, d₁','Eksen aralığı, a','Pinyon momenti, T₁','Çevresel kuvvet, Ft','Normal kuvvet, Fn']}],
yay:[
{t:'Supap yayı kontrolü',q:'Bir supap mekanizmasında tel çapı 3 mm, ortalama sarım çapı 24 mm ve 8 aktif sarımlı piyano teli yay kullanılmaktadır (G = 79,3 GPa). Yaya 150 N kuvvet uygulandığında oluşan kayma gerilmesini, çökmeyi ve akmaya karşı güvenliği bul.',
v:{dw:3,D:24,na:8,mal:'Yay çeliği teli (piyano teli)',G:79.3,F:150},a:['Yay katsayısı, k','Çökme, δ','Wahl faktörü, K_w','Güvenlik katsayısı, n']},
{t:'Krom-silisyum yayın boyutlandırılması',lv:'Sınav',q:'Krom-silisyum telden (G = 77,2 GPa) sarılmış bir basma yayının tel çapı 5 mm, ortalama çapı 35 mm, aktif sarım sayısı 10’dur. Yay 600 N kuvvetle yüklenmektedir. a) Yay indeksini ve Wahl faktörünü, b) kayma gerilmesini ve güvenlik katsayısını, c) yay katsayısını ve çökmeyi, d) yayın akmadan taşıyabileceği en büyük kuvveti bul.',
v:{dw:5,D:35,na:10,mal:'Krom-silisyum',G:77.2,F:600},a:['Yay indeksi, C = D/d','Wahl faktörü, K_w','Güvenlik katsayısı, n','Yay katsayısı, k','Kuvvet sınırı (akma)']}],
kaynak:[
{t:'Köşe kaynaklı bağlantı levhası',q:'Bir çelik konstrüksiyonda 120 kN çekme kuvveti taşıyan levha, toplam 240 mm boyunda ve 8 mm ayak ölçülü köşe kaynaklarıyla bağlanmıştır. Elektrot E35 (Rm ≈ 420 MPa), ana malzeme S235’tir. Kaynaktaki kayma gerilmesini ve güvenliği bul.',
v:{yon:'Amerikan kaynakları (0,707·h, elektrot)',tur:'Köşe kaynağı (kesme)',h:8,L:240,F:120,el:'E35 / E60 (Rm ≈ 420 MPa)',Reb:235},a:['Boğaz kalınlığı, a = 0,707·h','Emniyet gerilmesi','Gereken dikiş boyu']},
{t:'Alın kaynağı ve köşe kaynağının karşılaştırılması',lv:'Sınav',q:'10 mm kalınlığındaki S355 (Re = 355 MPa) iki levha, 150 mm boyunda tam nüfuziyetli alın kaynağıyla birleştirilmiştir ve 250 kN çekme kuvveti taşımaktadır. a) Dikişteki normal gerilmeyi ve güvenliği bul, b) dikişin taşıyabileceği en büyük yükü hesapla. (Aynı yükü 8 mm ayaklı köşe kaynağıyla taşımak için gereken boyu araçta kaynak türünü değiştirerek bulabilirsin.)',
v:{yon:'Amerikan kaynakları (0,707·h, elektrot)',tur:'Alın kaynağı (çekme)',h:10,L:150,F:250,el:'E42 / E70 (Rm ≈ 490 MPa)',Reb:355},a:['Kaynak kesit alanı, A = a·L','Emniyet gerilmesi','Güvenlik, n','Taşıyabileceği yük']},
{t:'Köşe dikişli bağlantı: Türk usulü (v₁·v₂, krater kaybı)',lv:'Sınav',q:'S235 (Re = 235 MPa) bir lama, iki yandan 200’er mm boyunda, a = 5 mm kalınlığında köşe dikişleriyle bir levhaya kaynaklanmıştır ve 90 kN statik çekme kuvveti taşımaktadır. Dikişler normal kalitededir, güvenlik katsayısı S = 1,5’tir. a) Krater kayıplarını düşerek hesap dikiş boyunu, b) dikişteki gerilmeyi, c) kaynak emniyet gerilmesini (v₁ = 0,65; v₂ = 0,8) bulup bağlantıyı kontrol et.',
v:{yon:'Türk kaynakları (a, v₁·v₂·σ_em)',tur:'Köşe kaynağı (kesme)',aa:5,L:400,nd:2,kal:'Normal (v₂ = 0,8)',F:90,Reb:235,S:1.5},a:['Hesap dikiş boyu, L_h = L − 2a·n','Kaynak emniyet gerilmesi, v₁·v₂·σ_em','Güvenlik oranı']}],
burkulma:[
{t:'Hidrolik silindir piston kolu',q:'Bir hidrolik presin 1,2 m boyundaki dolu piston kolu, bir ucu ankastre diğer ucu serbest kabul edilmektedir. Kol 50 mm çaplı, E = 210 GPa ve Re = 355 MPa olan çelikten yapılmıştır. Kola 40 kN bası kuvveti gelmektedir. Kritik burkulma yükünü ve güvenlik katsayısını bul.',
v:{yon:'Johnson (Amerikan kaynakları)',mes:'Ankastre – serbest (K = 2)',L:1.2,ks:'Dolu daire',dd:50,E:210,Re:355,F:40},a:['Narinlik derecesi, λ','Geçiş narinliği, λ₀','Kritik gerilme, σ_kr','Burkulma güvenliği, n']},
{t:'Boru kesitli kolon: Euler mi Johnson mu?',lv:'Sınav',q:'İki ucu mafsallı, 3 m boyunda bir kolon dış çapı 76 mm, et kalınlığı 4 mm olan S235 borudan (E = 210 GPa, Re = 235 MPa) yapılmıştır. a) Kesitin atalet yarıçapını ve kolonun narinlik derecesini, b) geçiş narinliğini bulup hangi bağıntının geçerli olduğunu belirle, c) kritik yükü ve 80 kN bası kuvveti için güvenlik katsayısını hesapla.',
v:{yon:'Johnson (Amerikan kaynakları)',mes:'İki ucu mafsallı (K = 1)',L:3,ks:'Boru',dd:76,tt:4,E:210,Re:235,F:80},a:['Atalet yarıçapı, i','Narinlik derecesi, λ','Geçiş narinliği, λ₀','Burkulma güvenliği, n']},
{t:'Tetmajer ile kısa kolon (Türk kaynakları usulü)',lv:'Sınav',q:'İki ucu mafsallı, 1,6 m boyunda bir kolon dış çapı 60 mm, et kalınlığı 5 mm olan S235 (St 37) borudan yapılmıştır (E = 210 GPa). a) Narinlik derecesini bulup Euler bağıntısının geçerli olup olmadığını belirle, b) Tetmajer doğrusuyla kritik gerilmeyi ve kritik yükü, c) 100 kN bası kuvveti için burkulma güvenliğini hesapla.',
v:{yon:'Tetmajer (DIN, Türk kaynakları)',tm:'S235 (St 37)',mes:'İki ucu mafsallı (K = 1)',L:1.6,ks:'Boru',dd:60,tt:5,E:210,Re:235,F:100},a:['Narinlik derecesi, λ','Geçiş narinliği, λ₀','Kritik gerilme, σ_kr','Burkulma güvenliği, n']}],
mohr:[
{t:'Mil yüzeyinde asal gerilmeler',q:'Eğilme ve burulmaya çalışan bir milin yüzeyindeki bir noktada σx = 80 MPa, σy = 0 ve τxy = 45 MPa’dır. Asal gerilmeleri, asal açıyı ve en büyük kayma gerilmesini bul; elemanın 30° döndürülmüş hâlindeki gerilmeleri hesapla.',
v:{sx:80,sy:0,txy:45,th:30,Re:350},a:['En küçük asal gerilme, σ₂','Düzlem içi en büyük kayma, τmax','Asal açı, θp','von Mises eşdeğer gerilmesi']},
{t:'Düzlem gerilme: Mohr çemberi ve akma kontrolü',lv:'Sınav',q:'Bir makine parçasındaki kritik noktada σx = −60 MPa, σy = 40 MPa ve τxy = −50 MPa’dır. a) Mohr çemberini çizip asal gerilmeleri ve asal açıyı bul, b) düzlem içi ve mutlak en büyük kayma gerilmelerini bul, c) elemanın 45° döndürülmüş hâlindeki gerilmeleri hesapla, d) Re = 250 MPa için von Mises ve Tresca’ya göre akma güvenliğini bul.',
v:{sx:-60,sy:40,txy:-50,th:45,Re:250},a:['En küçük asal gerilme, σ₂','Düzlem içi en büyük kayma, τmax','Mutlak en büyük kayma, τ_mutlak','Asal açı, θp','σx′ (θ = 45°)','Akma güvenliği (von Mises)','Tresca eşdeğer gerilmesi']}],
kap:[
{t:'Basınçlı hava tankı',q:'İç çapı 800 mm, et kalınlığı 10 mm olan kapalı uçlu silindirik bir hava tankı 2,5 MPa iç basınçla çalışmaktadır. Malzemenin akma dayanımı 275 MPa, kaynak verimi 1’dir. Çevresel ve eksenel gerilmeleri, von Mises güvenliğini ve n = 2 için gereken et kalınlığını bul.',
v:{tip:'Silindir (kapalı uçlu)',p:2.5,Di:800,t:10,Re:275,ez:1,n:2},a:['Eksenel gerilme, σL','Güvenlik (ince cidar)','Gereken et kalınlığı (n için)']},
{t:'Hidrolik silindir: ince ve kalın cidar karşılaştırması',lv:'Sınav',q:'İç çapı 100 mm, et kalınlığı 12 mm olan bir hidrolik silindir 25 MPa iç basınçla çalışmaktadır (kapalı uçlu, kaynaksız, Re = 450 MPa). a) İnce cidar kabulüyle gerilmeleri bul, b) Lamé denklemleriyle iç yüzeydeki gerilmeleri hesapla, c) iki yöntemin güvenlik katsayılarını karşılaştırıp ince cidar kabulünün neden geçersiz olduğunu açıkla.',
v:{tip:'Silindir (kapalı uçlu)',p:25,Di:100,t:12,Re:450,ez:1,n:2},a:['Eksenel gerilme, σL','Güvenlik (ince cidar)','Lamé: iç yüzeyde σθ,max','Güvenlik (Lamé)','t/Di oranı']}],
kanatcik:[
{t:'Alüminyum soğutucu kanatçığı',q:'Bir elektronik soğutucunun alüminyum (k = 200 W/m·K) dikdörtgen kanatçıkları 40 mm boyunda, 2 mm kalınlığında ve 50 mm genişliğindedir. Taban sıcaklığı 100 °C, hava 25 °C ve taşınım katsayısı 25 W/m²·K’dir. Uçtan taşınımı da dikkate alarak bir kanatçığın ilettiği ısıyı, verimini ve etkinliğini bul.',
v:{tip:'Dikdörtgen (düz)',L:40,t:2,w:50,k:200,h:25,Tb:100,Ti:25,uc:'Taşınımlı uç'},a:['Kanatçık verimi, η','Kanatçık etkinliği, ε','Uç sıcaklığı, T(L)']},
{t:'Paslanmaz çelik iğne kanatçık',lv:'Sınav',q:'Paslanmaz çelik (k = 15 W/m·K) 5 mm çaplı, 60 mm boyunda iğne kanatçıklar 120 °C’deki bir yüzeye takılmıştır. Ortam 20 °C, taşınım katsayısı 40 W/m²·K’dir. a) m parametresini ve mL’yi bul, b) düzeltilmiş boy yöntemiyle ısı transferini hesapla, c) kanatçığın verimini, etkinliğini ve uç sıcaklığını bulup bu kanatçığın mantıklı olup olmadığını yorumla.',
v:{tip:'İğne (silindirik)',L:60,t:5,k:15,h:40,Tb:120,Ti:20,uc:'Düzeltilmiş boy (Lc)'},a:['m parametresi','m·L','Kanatçık verimi, η','Kanatçık etkinliği, ε','Uç sıcaklığı, T(L)'],n:'mL > 2 olduğu için kanatçığın uç kısmı ortam sıcaklığına yakındır; düşük iletkenlikli malzemede boyu uzatmak ısı transferini neredeyse artırmaz.'}],
rejen:[
{t:'Açık ısıtıcılı buhar santrali',q:'Bir buhar santrali tek açık besleme suyu ısıtıcılı ideal rejeneratif Rankine çevrimiyle çalışmaktadır. Buhar türbine 10 MPa ve 550 °C’de girer, 800 kPa’da bir kısmı ısıtıcıya alınır, kalanı 10 kPa’da kondensere gider. Net güç 100 MW’tır. Buhar alma oranını, ısıl verimi ve kazandaki buhar debisini bul; ısıtıcısız çevrimle karşılaştır.',
v:{Ph:10000,T5:550,Pf:800,Pl:10,ett:1,etp:1,Wn:100},a:['Buhar alma oranı, y','Net iş, w_net','Buhar debisi (kazan)','Isıtıcısız çevrim verimi']},
{t:'Gerçek rejeneratif çevrim',lv:'Sınav',q:'Açık besleme suyu ısıtıcılı bir Rankine çevriminde kazan basıncı 12 MPa, türbin giriş sıcaklığı 520 °C, ısıtıcı basıncı 1 MPa, kondenser basıncı 8 kPa’dır. Türbinin izentropik verimi %87, pompaların %85’tir. a) Her durumun entalpisini bul, b) buhar alma oranını hesapla, c) net işi ve ısıl verimi bul, d) 150 MW net güç için buhar debisini hesapla.',
v:{Ph:12000,T5:520,Pf:1000,Pl:8,ett:.87,etp:.85,Wn:150},a:['Buhar alma oranı, y','Türbin işi, w_t','Toplam pompa işi, w_p','Verilen ısı, q_giren','Buhar debisi (kazan)']}],
psiko:[
{t:'Sınıftaki havanın özellikleri',q:'Bir sınıftaki hava 25 °C sıcaklıkta ve %60 bağıl nemdedir; atmosfer basıncı 101,325 kPa’dır. Havanın özgül nemini, çiy noktasını, yaş termometre sıcaklığını ve entalpisini bul.',
v:{T:25,phi:60,P:101.325},a:['Buhar kısmi basıncı, P_v','Çiy noktası sıcaklığı, T_çn','Yaş termometre sıcaklığı, T_yt','Entalpi, h']},
{t:'Yüksek rakımda nemli hava',lv:'Sınav',q:'Atmosfer basıncının 85 kPa olduğu yüksek bir şehirde hava 32 °C ve %40 bağıl nemdedir. a) Buhar kısmi basıncını ve özgül nemi, b) çiy noktasını, c) havanın entalpisini ve özgül hacmini bul, d) aynı hava deniz seviyesinde (101,325 kPa) olsaydı özgül nemin nasıl değişeceğini yorumla.',
v:{T:32,phi:40,P:85},a:['Buhar kısmi basıncı, P_v','Çiy noktası sıcaklığı, T_çn','Entalpi, h','Özgül hacim, v'],n:'d şıkkı: aynı sıcaklık ve bağıl nemde P_v değişmez, ama toplam basınç büyüdüğü için ω = 0,622·P_v/(P − P_v) küçülür. Araçta P’yi 101,325 kPa yaparak karşılaştırabilirsin.'}],
birim:[
{t:'Pompa gücü',q:'Bir pompanın etiketinde 7,5 hp yazıyor. Kaç kW’tır?',v:{cat:'Güç',val:7.5,fr:'hp (mekanik)',to:'kW'},a:[]},
{t:'Lastik basıncı',q:'Araç lastiği için 32 psi öneriliyor. Bu kaç bar’dır?',v:{cat:'Basınç',val:32,fr:'psi',to:'bar'},a:[]},
{t:'Klima kapasitesi',q:'12000 Btu/h’lik bir klimanın soğutma kapasitesi kaç kW’tır?',v:{cat:'Güç',val:12000,fr:'Btu/h',to:'kW'},a:[]},
{t:'Fırın sıcaklığı',q:'Bir tarifte fırın sıcaklığı 350 °F olarak verilmiş. Kaç °C’dir?',v:{cat:'Sıcaklık',val:350,fr:'°F',to:'°C'},a:[]},
{t:'Kazan basıncı',q:'Bir buhar kazanının çalışma basıncı 10 bar. Bu kaç MPa ve kaç psi’dir?',v:{cat:'Basınç',val:10,fr:'bar',to:'MPa'},a:['psi']}],
};
const slugTR=x=>x.toLocaleLowerCase('tr').replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ı/g,'i').replace(/ö/g,'o').replace(/ş/g,'s').replace(/ü/g,'u').replace(/â/g,'a').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function exAll(){const o=[];for(const t of TOOLS)(EX[t.id]||[]).forEach((e,i)=>o.push({id:`${t.id}-${i+1}`,t,i,e,slug:`${slugTR(e.t)}-${t.id}`}));return o}
const exHref=(x,site,base)=>site?`${base}ornekler/${x.slug}/`:`#ornek-${x.id}`;
const exListHref=(site,base)=>site?`${base}ornekler/`:'#ornekler';
const toolHref=(t,site,base)=>site?`${base}${t.slug}/`:`#${t.id}`;
function exSolve(x){if(x.e.ytu)return {steps:[],kpis:[],main:['',0,'',0]};const d=Object.fromEntries(x.t.groups.flatMap(g=>g[1]).map(f=>[f.k,f.d]));return x.t.calc(Object.assign({},d,x.e.v))}
function exAns(x,r){const kp=Object.fromEntries((r.kpis||[]).map(k=>[k[0],k]));const val=([lab,v,u,dd,sub])=>`<li>${esc(lab)}: <b>${typeof v==='string'?esc(v):(dd<0?sig(v,5):fmt(v,dd))}${u?' '+esc(u):''}</b>${sub?` <span class="mut">(${esc(sub)})</span>`:''}</li>`;
const ans=[...(x.e.main===false?[]:[[r.main[0],r.main[1],r.main[2],r.main[3]]]),...x.e.a.map(k=>kp[k]).filter(Boolean)];return `<ul class="anslist">${r.tag?`<li>Faz: <b>${esc(r.tag)}</b></li>`:''}${ans.map(val).join('')}</ul>`}
function exListHTML(site,base){const all=exAll();return `<section class="home"><h1>Çözümlü örnek sorular</h1><p class="lead">${all.length} soru, derslere göre gruplu. Önce soruyu kendin çözmeyi dene, sonra adım adım çözüme bak.</p><div class="box search"><input id="qx" type="search" placeholder="Soru ara: kiriş, türbin, pompa…" aria-label="Soru ara" style="text-align:left"></div><div class="fchips" role="group" aria-label="Ders filtresi"><button type="button" class="fc" data-fc="" aria-pressed="true">Tüm dersler</button>${COURSES.map((c,ci)=>all.some(x=>x.t.course===ci)?`<button type="button" class="fc" data-fc="${ci}" aria-pressed="false">${esc(c)}</button>`:'').join('')}<button type="button" class="fsin" id="onlyex" aria-pressed="false">★ Sadece sınav soruları (${all.filter(x=>x.e.lv).length})</button></div><p class="mut" id="excnt" aria-live="polite"></p><div></div><div id="exlist">${COURSES.map((c,ci)=>{const xs=all.filter(x=>x.t.course===ci);return xs.length?`<div class="cgrp" data-c="${ci}"><h2>${esc(c)}</h2><div class="cards">${xs.map(x=>`<a class="card excard" href="${exHref(x,site,base)}" data-lv="${x.e.lv?1:0}" data-s="${esc((x.e.t+' '+x.e.q+' '+x.t.name).toLocaleLowerCase('tr'))}"><div><em>${esc(x.t.name)}${x.e.lv?` · ${esc(x.e.lv)}`:''}</em><b>${esc(x.e.t)}</b><span>${esc(x.e.q.length>130?x.e.q.slice(0,128).replace(/\s\S*$/,'')+'…':x.e.q)}</span></div></a>`).join('')}</div></div>`:''}).join('')}</div><p class="empty" id="exnone" hidden>Bu aramaya uyan soru yok.</p></section>`}
function exQParts(q){const p=q.split(/\s(?=[a-f]\)\s)/);return {intro:p[0],items:p.slice(1).map(z=>z.replace(/^([a-f])\)\s/,'').replace(/[,;]?\s*(ve\s*)?$/,''))}}
function exGiven(x){const t=x.t,v=Object.assign(Object.fromEntries(t.groups.flatMap(g=>g[1]).map(f=>[f.k,f.d])),x.e.v),n=z=>Number(Number(z).toPrecision(5)).toLocaleString('tr-TR',{maximumFractionDigits:12});
return t.groups.flatMap(g=>g[1]).filter(f=>f.k in x.e.v&&x.e.v[f.k]!==''&&!(t.hideGiven||[]).includes(f.k)&&(!t.show||t.show(v,f.k))).map(f=>{const lab=f.l.split(', ');return {name:lab.length<2&&EXNAME[lab[0]]?EXNAME[lab[0]]:lab[0],sym:lab.length<2&&EXNAME[lab[0]]?lab[0]:lab.slice(1).join(', '),val:f.o?String(v[f.k]):(t.txt||[]).includes(f.k)||(typeof v[f.k]==='string'&&!isFinite(Number(v[f.k])))?String(v[f.k]).replace(/(\d)\.(\d)/g,'$1,$2'):n(v[f.k]),u:f.o?'':(f.u||'')}})}
const EXSYM={'Kritik burkulma yükü':'F_kr','Burkulma güvenliği':'n','En büyük asal gerilme':'σ₁','von Mises eşdeğer gerilmesi':'σ_eş','Tresca eşdeğer gerilmesi':'σ_eş,T','Akma güvenliği (von Mises)':'n','Güvenlik (ince cidar)':'n','Güvenlik (Lamé)':'n_L','Gereken et kalınlığı (n için)':'t','t/Di oranı':'t/Di','von Mises gerilmesi (ince cidar)':'σ_eş','Kanatçıktan ısı transferi':'q','m parametresi':'m','m·L':'mL','Buhar debisi (kazan)':'ṁ','Isıtıcısız çevrim verimi':'η₀','Özgül nem':'ω','Yüzey basıncı (ezilme)':'p','Gereken kama boyu':'L_min','Sıkma momenti':'T','Ömür (%90 güvenilirlik)':'L','Ömür (%95 güvenilirlik)':'L','Gereken dinamik yük sayısı':'C_gerekli','Gereken dikiş boyu':'L_min','Emniyet gerilmesi':'σ_em','Taşıyabileceği yük':'F_max','Kuvvet sınırı (akma)':'F_ak','Gerekli mil çapı':'d_gerekli','Seçilen standart çap':'d','Yorulma güvenliği (standart çapta)':'n','Akma güvenliği':'n_ak','Güvenlik katsayısı (Goodman)':'n','Toplam basınç kaybı':'ΔP','Reynolds sayısı':'Re','Pompa mil gücü':'Ẇ_mil','Ortalama hız':'V','Sıcak çıkış':'Th,ç','Soğuk çıkış':'Tc,ç','Hedef için gerekli alan':'A','NTU':'NTU','Isı akışı':'q','Toplam ısıl direnç':'R_top','U değeri (toplam)':'U','1-2. katman ara yüzeyi':'T₁₂','Isı kaybı':'q','Birim boydaki kayıp':'q/L','Dış yüzey sıcaklığı':'T_dış','Kritik yalıtım yarıçapı':'r_kr','İç yüzey sıcaklığı':'T_iç','Sıcaklık':'T','Doyma sıcaklığı':'T_doyma','Basınç':'P','Iy (zayıf eksen)':'I_y','Birim ağırlık (çelik)':'m/L','En büyük eğilme gerilmesi':'σ_max','En büyük moment':'M_max','En büyük sehim':'δ_max','Sehim oranı':'δ/L','Önerilen mil çapı':'d','von Mises çapı':'d_vM','Tresca çapı':'d_Tr','Mildeki gerçek emniyet':'n','Cıvatadaki gerçek emniyet':'n_c','Verilen ısı':'q_giren','Atılan ısı':'q_çıkan','Türbin işi':'w_t','Pompa işi':'w_p','Kompresör işi':'w_k','Ortalama efektif basınç':'OEB','Geri iş oranı':'r_gi','Buhar debisi':'ṁ','Türbin çıkış kuruluğu':'x'};
const EXNAME={cp:'Sabit basınçta özgül ısı'};
function exQHTML(x,r){const {intro,items}=exQParts(x.e.q),g=exGiven(x),want=[...(x.e.main===false?[]:[r.main[0]]),...(x.e.a||[])].filter((z,i,a)=>a.indexOf(z)===i);
return `<p class="qtext">${esc(intro)}</p>${items.length?`<ol class="qsub" type="a">${items.map(z=>`<li>${esc(z)}</li>`).join('')}</ol>`:''}<div class="qgrid"><div class="qbox"><h3>Verilenler</h3><ul>${g.map(z=>`<li><span>${esc(z.name)}</span><b>${z.sym?esc(z.sym.split(' = ')[0])+' = ':''}${esc(z.val)}${z.u?' '+esc(z.u):''}</b></li>`).join('')}</ul></div><div class="qbox"><h3>İstenenler</h3><ul class="want">${want.map(z=>{const q=z.split(', ');if(!q[1]&&EXSYM[q[0]])q[1]=EXSYM[q[0]];if(/=$/.test(q[0]))return `<li><span>${esc(q[0].slice(0,-1).trim())}</span><b>? ${esc(r.main[2]||'')}</b></li>`;return `<li><span>${esc(q[0])}</span>${q[1]?`<b>${esc(q[1])} = ?</b>`:'<b>?</b>'}</li>`}).join('')}</ul></div></div>`}
function exDetailHTML(id,site,base){const all=exAll(),k=all.findIndex(x=>x.id===id);if(k<0)return '';const x=all[k],r=exSolve(x),pv=all[k-1],nx=all[k+1];if(x.e.ytu)return ytuHTML(x,site,base,pv,nx);
return `<div class="ttl"><p class="crumb"><a href="${exListHref(site,base)}">Örnek sorular</a> › ${esc(COURSES[x.t.course])} › <a href="${toolHref(x.t,site,base)}">${esc(x.t.name)}</a></p><h1>${esc(x.e.t)}</h1>${x.e.lv?`<span class="tag">${esc(x.e.lv)} sorusu</span>`:''}</div>
<div class="exwrap"><section class="exq"><h2>Soru</h2>${exQHTML(x,r)}${exFig(x)}<p class="tip">Önce kendin çözmeyi dene. Takılırsan aşağıdan çözüme bak.</p></section>
<details class="sol"><summary><span class="c">Çözümü göster</span><span class="o">Çözümü gizle</span></summary><section><h2>Çözüm</h2>${tblChips(x.t.id)}${stepsHTML(r.steps)}<h3>Cevap</h3>${exAns(x,r)}${cmpHTML(r.cmp)}${x.e.n?`<p class="exnote">${esc(x.e.n)}</p>`:''}${r.draw?`${r.modes?`<div class="dtabs" role="tablist" aria-label="Diyagram">${r.modes.map((m,i)=>`<button type="button" role="tab" class="dt" aria-selected="${i===0}" data-exdg="${esc(m)}">${esc(m)}</button>`).join('')}</div>`:''}<div class="fig${r.tall?' tall':''}" id="exfig"><svg id="exsvg" role="img" aria-label="${esc(r.modes?r.caps[r.modes[0]]:(r.cap||''))}"></svg></div><p class="figcap" id="excap">${esc(r.modes?r.caps[r.modes[0]]:(r.cap||''))}</p>`:r.html?`<div>${r.html()}</div>`:''}<p><button class="btn pri" type="button" data-ex="${x.t.id}:${x.i}">Bu değerlerle araçta aç</button></p></section></details>
<nav class="pn">${pv?`<a class="btn" href="${exHref(pv,site,base)}">← ${esc(pv.e.t)}</a>`:'<span></span>'}${nx?`<a class="btn" href="${exHref(nx,site,base)}">${esc(nx.e.t)} →</a>`:''}</nav></div>`}
function toolExLinks(t,site,base){const xs=exAll().filter(x=>x.t===t);if(!xs.length)return '';return `<h2>Bu konuda çözümlü örnekler</h2><ul class="exlinks">${xs.map(x=>`<li><a href="${exHref(x,site,base)}">${esc(x.e.t)}</a></li>`).join('')}</ul><p><a href="${exListHref(site,base)}">Tüm örnek sorular →</a></p>`}
/* ---------- soru şemaları (sorunun verilenleriyle çizilir, cevabı göstermez) ---------- */
function exFig(x){const v=Object.assign(Object.fromEntries(x.t.groups.flatMap(g=>g[1]).map(f=>[f.k,f.d])),x.e.v),W=640;let H=250;
const T=(x,y,s,a='middle',b)=>`<text x="${x}" y="${y}" text-anchor="${a}"${b?' font-weight="600"':''}>${esc(s)}</text>`;
const ar=(x1,y1,x2,y2,c='var(--co)')=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.5"/><path d="M${x2},${y2}L${x2-h*Math.cos(a-.45)},${y2-h*Math.sin(a-.45)}L${x2-h*Math.cos(a+.45)},${y2-h*Math.sin(a+.45)}Z" fill="${c}"/>`};
const n=z=>Number(Number(z).toPrecision(4)).toLocaleString('tr-TR',{maximumFractionDigits:6});let s='';
const hd=(x,y,a,c)=>{const h=8;return `<path d="M${x},${y}L${x-h*Math.cos(a-.45)},${y-h*Math.sin(a-.45)}L${x-h*Math.cos(a+.45)},${y-h*Math.sin(a+.45)}Z" fill="${c}"/>`};
const dim=(x1,y1,x2,y2,lab,o={})=>{const a=Math.atan2(y2-y1,x2-x1),c='var(--mut)',mx=(x1+x2)/2+(o.dx||0),my=(y1+y2)/2+(o.dy||0);return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.3"/>`+hd(x2,y2,a,c)+hd(x1,y1,a+Math.PI,c)+(lab?`<text x="${mx}" y="${my}" text-anchor="${o.a||'middle'}" font-size="13" fill="var(--ink)">${esc(lab)}</text>`:'')};
const rot=(cx,cy,r,a0,a1,c='var(--co)')=>{const P=t=>[cx+r*Math.cos(t*Math.PI/180),cy+r*Math.sin(t*Math.PI/180)],[x0,y0]=P(a0),[x1,y1]=P(a1),lg=Math.abs(a1-a0)>180?1:0,sw=a1>a0?1:0,tg=(a1+(sw?90:-90))*Math.PI/180;return `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${lg} ${sw} ${x1.toFixed(1)},${y1.toFixed(1)}" fill="none" stroke="${c}" stroke-width="2.5"/>`+hd(x1,y1,tg,c)};
const fl=(d,c='var(--mut)')=>{const m=d.match(/[-\d.]+/g).map(Number);let px=m[0],py=m[1],lx,ly;const segs=d.replace(/^M[-\d.]+[ ,][-\d.]+/,'').match(/[HVL][-\d.,\s]+/g)||[];let qx=px,qy=py;for(const sg of segs){lx=qx;ly=qy;const k=sg[0],nums=sg.slice(1).trim().split(/[\s,]+/).map(Number);if(k==='H')qx=nums[0];else if(k==='V')qy=nums[0];else{qx=nums[0];qy=nums[1]}}const a=Math.atan2(qy-ly,qx-lx);return `<path d="${d}" fill="none" stroke="${c}" stroke-width="2"/>`+hd(qx,qy,a,c)+hd((lx+qx)/2+4*Math.cos(a),(ly+qy)/2+4*Math.sin(a),a,c)};
switch(x.t.id){
case 'boru':{const up=v.dz>0;s+=`<rect x="20" y="170" width="60" height="50" rx="4" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(50,200,'Giriş')+`<circle cx="130" cy="195" r="20" fill="var(--bg)" stroke="var(--co)" stroke-width="2.5"/><path d="M122 185 L140 195 L122 205Z" fill="var(--co)"/>`+T(130,163,`Pompa, η = ${n(v.eta)}`);
s+=`<path d="M80 195 H110 M150 195 H${up?440:600} ${up?'V70 H540':''}" fill="none" stroke="var(--co)" stroke-width="8" stroke-linecap="round" opacity=".35"/>`;
if(up)s+=`<rect x="540" y="40" width="80" height="50" rx="4" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(580,70,'Depo')+`<line x1="620" y1="90" x2="620" y2="195" stroke="var(--mut)" stroke-dasharray="4 3"/>`+T(612,150,`Δz = ${n(v.dz)} m`,'end');
s+=ar(190,175,250,175)+T(258,180,`Q = ${n(v.Q*1000)} L/s`,'start')+T(180,228,`D = ${n(v.D*1000)} mm · L = ${n(v.L)} m · ΣK = ${n(v.K)}`,'start')+T(180,248,`${v.ek===''?v.mat:'ε = '+n(v.ek)+' mm'} · ρ = ${n(v.rho)} kg/m³ · μ = ${n(v.mu)} Pa·s`,'start');H=258;break}
case 'isi':{const cf=v.tip==='Ters akış';s=`<rect x="200" y="70" width="240" height="110" rx="10" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><rect x="200" y="105" width="240" height="40" fill="var(--l2)" stroke="var(--hot)" stroke-width="2"/>`;
s+=ar(120,125,196,125,'var(--hot)')+T(10,130,`${n(v.Thi)} °C, ${n(v.mh)} kg/s`,'start')+ar(444,125,520,125,'var(--hot)')+T(630,130,'sıcak çıkış ?','end');
if(cf)s+=ar(520,88,444,88,'var(--co)')+T(630,80,`${n(v.Tci)} °C, ${n(v.mc)} kg/s`,'end')+ar(196,88,120,88,'var(--co)')+T(10,80,'soğuk çıkış ?','start');
else s+=ar(120,88,196,88,'var(--co)')+T(10,80,`${n(v.Tci)} °C, ${n(v.mc)} kg/s`,'start')+ar(444,88,520,88,'var(--co)')+T(630,80,'soğuk çıkış ?','end');
s+=T(320,40,v.tip,'middle',1)+T(320,208,`U = ${n(v.U)} W/m²K · A = ${n(v.A)} m²`)+T(320,232,`cp sıcak = ${n(v.cph)} · cp soğuk = ${n(v.cpc)} J/kg·K`);break}
case 'duvar':{const nl=+v.nl,ts=[v.t1,v.t2,v.t3].slice(0,nl),ks=[v.k1,v.k2,v.k3].slice(0,nl),FL=['var(--l1)','var(--l2)','var(--l3)'];
if(v.geo==='Düzlem duvar'){const tot=ts.reduce((a,b)=>a+b,0);let xx=200;ts.forEach((t,i)=>{const w=Math.max(30,200*t/tot);s+=`<rect x="${xx}" y="36" width="${w}" height="134" fill="${FL[i]}" stroke="var(--mut)"/>`+T(xx+w/2,105,String(i+1),'middle',1);xx+=w});
{let x0=200;ts.forEach((t,i)=>{const w=Math.max(30,200*t/tot);s+=dim(x0,24,x0+w,24,`${n(t)} mm`,{dy:-6});x0+=w})}s+=ar(150,160,xx+70,160,'var(--hot)')+T(xx+76,165,'q','start',1)+T(100,90,`İç ortam`,'middle',1)+T(100,112,`${n(v.Ti)} °C`)+T(100,134,`hᵢ = ${n(v.hi)} W/m²K`)+T(xx+20,90,'Dış ortam','start',1)+T(xx+20,112,`${n(v.To)} °C`,'start')+T(xx+20,134,`hₒ = ${n(v.ho)} W/m²K`,'start');
s+=ts.map((t,i)=>T(200,196+i*22,`${i+1}. katman: ${n(t)} mm, k = ${n(ks[i])} W/m·K`,'start')).join('')+T(200,196+nl*22,`Duvar alanı A = ${n(v.Aw)} m²`,'start');H=206+nl*22}
else{let r=40;const cx=150,cy=125;const rs=[r];ts.forEach(t=>{r+=Math.max(18,t*1.5);rs.push(r)});const sc=Math.min(1,100/r);for(let i=nl-1;i>=0;i--)s+=`<circle cx="${cx}" cy="${cy}" r="${rs[i+1]*sc}" fill="${FL[i]}" stroke="var(--mut)"/>`;s+=`<circle cx="${cx}" cy="${cy}" r="${rs[0]*sc}" fill="var(--bg)" stroke="var(--co)" stroke-width="2"/>`+T(cx,cy+5,`${n(v.Ti)} °C`)+ar(cx+rs[0]*sc*0.7,cy-rs[0]*sc*0.7,cx+(r*sc+30)*0.7,cy-(r*sc+30)*0.7,'var(--hot)')+T(cx+(r*sc+34)*0.7,cy-(r*sc+34)*0.7,'q','start',1);
s+=T(290,50,`r₁ = ${n(v.r1)} mm · boru boyu ${n(v.Lc)} m`,'start')+ts.map((t,i)=>T(290,78+i*26,`${i+1}. katman: ${n(t)} mm, k = ${n(ks[i])} W/m·K`,'start')).join('')+T(290,78+nl*26,`İç: hᵢ = ${n(v.hi)} W/m²K`,'start')+T(290,104+nl*26,`Ortam: ${n(v.To)} °C, hₒ = ${n(v.ho)} W/m²K`,'start')}break}
case 'rankine':{const rh=v.rh==='Var';H=270;s+=`<rect x="40" y="40" width="110" height="70" rx="8" fill="var(--l2)" stroke="var(--hot)" stroke-width="2"/>`+T(95,80,'Kazan',undefined,1);
const tb=(x0,lab)=>`<path d="M${x0} 55 L${x0+70} 35 L${x0+70} 115 L${x0} 95Z" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(x0+38,80,lab,undefined,1);
const ln=d=>fl(d);
if(!rh){s+=tb(300,'Türbin')+ln('M150 62 H300')+ln('M370 105 V140 H530 V160')+T(225,54,'3')+T(380,150,'4','start')}
else{s+=tb(240,'YB')+tb(420,'AB')+ln('M150 62 H240')+ln('M310 105 V135 H150 V100')+ln('M150 48 H190 V20 H400 V60 H420')+ln('M490 105 V140 H530 V160')+T(195,54,'3')+T(318,150,'4','start')+T(395,14,'5')+T(498,150,'6','start')}
s+=`<rect x="470" y="160" width="120" height="50" rx="8" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(530,190,'Kondenser',undefined,1)+`<circle cx="95" cy="185" r="20" fill="var(--bg)" stroke="var(--co)" stroke-width="2.5"/>`+T(95,190,'P',undefined,1)+ln('M470 185 H115')+ln('M95 165 V110')+T(300,178,'1')+T(80,140,'2','end');
s+=T(20,238,`3: ${n(v.Ph/1000)} MPa, ${n(v.T3)} °C${rh?` · 5: ${n(v.Prh/1000)} MPa, ${n(v.Trh)} °C`:''} · 1: ${n(v.Pl)} kPa, doymuş sıvı`,'start')+T(20,262,`η türbin = ${n(v.ett)} · η pompa = ${n(v.etp)} · net güç ${n(v.Wt)} MW`,'start');break}
case 'cevrim':{if(v.cyc==='Brayton'){s+=`<path d="M120 60 L200 90 V160 L120 190Z" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(160,130,'Komp.',undefined,1)+`<rect x="260" y="40" width="120" height="55" rx="8" fill="var(--l2)" stroke="var(--hot)" stroke-width="2"/>`+T(320,72,'Yanma odası',undefined,1)+`<path d="M440 90 L520 60 V190 L440 160Z" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(480,130,'Türbin',undefined,1)+fl('M200 90 V67 H260')+fl('M380 67 H460 V83')+`<line x1="200" y1="125" x2="440" y2="125" stroke="var(--mut)" stroke-width="4"/>`+T(320,118,'mil (Ẇ_K ← Ẇ_T)');
s+=ar(40,175,118,175)+T(20,215,`1: ${n(v.P1)} kPa, ${n(v.T1)} K`,'start')+T(320,24,`basınç oranı r_p = ${n(v.rp)}`)+T(630,40,`3: ${n(v.T3)} K`,'end')+ar(522,175,600,175)+T(320,240,`η kompresör = ${n(v.etc)} · η türbin = ${n(v.ett)} · k = ${n(v.k)}`)}
else{const O=[70,220],P=v.cyc==='Otto'?[[520,200],[150,125],[150,38],[520,150]]:v.cyc==='Diesel'?[[520,200],[150,58],[285,58],[520,140]]:[[520,200],[150,100],[150,48],[255,48],[520,145]];
const K=v.cyc==='Otto'?['s','v','s','v']:v.cyc==='Diesel'?['s','p','s','v']:['s','v','p','s','v'],N=P.length,pv=([X,Y])=>[X-O[0],O[1]-Y],seg=(a,b,k)=>{if(k!=='s')return `L${b[0]},${b[1]}`;const [V1,P1]=pv(a),[V2,P2]=pv(b),nn=Math.log(P2/P1)/Math.log(V1/V2);let d='';for(let q=1;q<=30;q++){const V=V1+(V2-V1)*q/30;d+=`L${(O[0]+V).toFixed(1)},${(O[1]-P1*(V1/V)**nn).toFixed(1)}`}return d};
let d=`M${P[0][0]},${P[0][1]}`;for(let q=0;q<N;q++)d+=seg(P[q],P[(q+1)%N],K[q]);
s+=`<line x1="${O[0]}" y1="${O[1]}" x2="${O[0]}" y2="18" stroke="var(--ink)" stroke-width="1.5"/><line x1="${O[0]}" y1="${O[1]}" x2="600" y2="${O[1]}" stroke="var(--ink)" stroke-width="1.5"/>`+T(O[0]-10,26,'P','end',1)+T(600,O[1]+20,'v','end',1)+`<path d="${d}Z" fill="var(--zone)" stroke="var(--co)" stroke-width="3" stroke-linejoin="round"/>`;
for(let q=0;q<N;q++){const k=K[q],a=P[q],b=P[(q+1)%N];if(k==='v'&&q>0&&q<N-1)s+=ar(a[0]-62,(a[1]+b[1])/2,a[0]-8,(a[1]+b[1])/2,'var(--hot)')+T(a[0]-68,(a[1]+b[1])/2+5,'q₂₃'.replace('₂₃',N===5?'₂₃':'_giren'),'end');if(k==='p')s+=ar((a[0]+b[0])/2,a[1]-36,(a[0]+b[0])/2,a[1]-6,'var(--hot)')+T((a[0]+b[0])/2+8,a[1]-24,N===5?'q₃₄':'q_giren','start')}
s+=ar(P[N-1][0]+8,(P[N-1][1]+P[0][1])/2,P[N-1][0]+62,(P[N-1][1]+P[0][1])/2,'var(--mut)')+T(P[N-1][0]+66,(P[N-1][1]+P[0][1])/2+5,'q_çıkan','start');
P.forEach((q,i)=>{s+=`<circle cx="${q[0]}" cy="${q[1]}" r="5" fill="var(--co)" stroke="var(--bg)" stroke-width="2"/>`+T(q[0]+(i===0||i===N-1?14:-14),q[1]+(i===0?16:i===N-1?-6:5),String(i+1),i===0||i===N-1?'start':'end',1)});
s+=T(150,O[1]+20,'v₂')+T(520,O[1]+20,'v₁')+`<line x1="150" y1="${O[1]}" x2="150" y2="${P[1][1]}" stroke="var(--line)" stroke-dasharray="4 4"/>`+T(600,30,'(ölçeksiz)','end')}break}
case 'kesit':{const S=section(v.sh,v),sc=Math.min(240/S.Wd,190/S.H),cx=180-(S.xl+S.xr)/2*sc,by=212,X=z=>cx+z*sc,Y=z=>by-z*sc;
if(S.R){s+=S.R.filter(r=>r[4]>0).map(([xx,y,w,h])=>`<rect x="${X(xx-w/2)}" y="${Y(y+h/2)}" width="${w*sc}" height="${h*sc}" fill="var(--l1)" stroke="var(--co)" stroke-width="1.5"/>`).join('')+S.R.filter(r=>r[4]<0).map(([xx,y,w,h])=>`<rect x="${X(xx-w/2)}" y="${Y(y+h/2)}" width="${w*sc}" height="${h*sc}" fill="var(--bg)" stroke="var(--co)" stroke-width="1.5"/>`).join('')}
else s+=`<circle cx="${X(0)}" cy="${Y(S.H/2)}" r="${v.d/2*sc}" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+(v.sh==='Boru'?`<circle cx="${X(0)}" cy="${Y(S.H/2)}" r="${(v.d/2-v.t)*sc}" fill="var(--bg)" stroke="var(--co)" stroke-width="2"/>`:'');
s+=dim(X(S.xl),Y(0)+14,X(S.xr),Y(0)+14,'b',{dy:16})+dim(X(S.xr)+16,Y(S.H),X(S.xr)+16,Y(0),'h',{dx:8,a:'start'});const nm={b:'b (genişlik)',h:'h (yükseklik)',t:'t (et kalınlığı)',d:'d (dış çap)',tf:'t_f (başlık)',tw:'t_w (gövde)'};s+=T(380,46,v.sh,'start',1)+SHAPES[v.sh].map((k,i)=>T(380,76+i*26,`${nm[k]} = ${n(v[k])} mm`,'start')).join('');break}
case 'kiris':{const L=v.L,X=z=>80+z/L*480,by=130,ss=v.sup==='Basit mesnetli';H=258;s+=`<rect x="80" y="${by-6}" width="480" height="12" fill="var(--co)"/>`;
s+=ss?`<path d="M80 ${by+6}l-12 20h24z" fill="var(--mut)"/><path d="M560 ${by+6}l-12 20h24z" fill="none" stroke="var(--mut)" stroke-width="2"/>`+ar(80,by+58,80,by+30,'var(--co)')+ar(560,by+58,560,by+30,'var(--co)')+T(90,by+56,'R_A = ?','start')+T(550,by+56,'R_B = ?','end')+T(66,by+40,'A','end')+T(574,by+40,'B','start'):`<rect x="66" y="${by-40}" width="14" height="80" fill="var(--mut)"/>`;
if(v.w>0){for(let i=0;i<=12;i++){const xx=X(L*i/12);s+=ar(xx,by-40,xx,by-9)}s+=`<line x1="80" x2="560" y1="${by-40}" y2="${by-40}" stroke="var(--co)" stroke-width="2"/>`+T(560,by-48,`w = ${n(v.w)} kN/m`,'end')}
if(v.P>0){s+=ar(X(v.a),by-100,X(v.a),by-9,'var(--acc)')+T(X(v.a)+(v.a>L*.8?-8:8),by-92,`P = ${n(v.P)} kN`,v.a>L*.8?'end':'start',1);if(v.a<L-1e-9){s+=`<line x1="80" x2="${X(v.a)}" y1="${by+76}" y2="${by+76}" stroke="var(--mut)"/>`+T((80+X(v.a))/2,by+92,`a = ${n(v.a)} m`)}}
s+=`<line x1="80" x2="560" y1="${by+102}" y2="${by+102}" stroke="var(--mut)"/>`+T(320,by+120,`L = ${n(L)} m · E = ${n(v.E)} GPa · I = ${n(v.I)} cm⁴ · W = ${n(v.W)} cm³`);break}
case 'burkulma':{const K=BURK[v.mes],top=K===2?'serbest':K===.5||K===.7?'ankastre':'mafsal',bot=K===1?'mafsal':K===.7?'mafsal':'ankastre';const bt=K===.7?'ankastre':bot,tp=K===.7?'mafsal':top;s+=`<line x1="160" y1="40" x2="160" y2="210" stroke="var(--co)" stroke-width="10"/>`+(bt==='ankastre'?`<rect x="110" y="210" width="100" height="14" fill="var(--mut)"/>`:`<path d="M160 210 L145 230 L175 230Z" fill="var(--mut)"/>`)+(tp==='ankastre'?`<rect x="110" y="26" width="100" height="14" fill="var(--mut)"/>`:tp==='mafsal'?`<path d="M160 40 L145 20 L175 20Z" fill="var(--mut)"/>`:'')+ar(160,4,160,34,'var(--hot)')+T(172,16,`F = ${n(v.F)} kN`,'start',1)+`<path d="M160 40 Q${K===2?190:185} 125 160 210" fill="none" stroke="var(--hot)" stroke-dasharray="5 4"/>`+T(250,60,v.mes,'start',1)+T(250,88,`L = ${n(v.L)} m`,'start')+T(250,114,v.ks==='Dikdörtgen'?`b × h = ${n(v.bb)} × ${n(v.hh)} mm`:v.ks==='Boru'?`D = ${n(v.dd)} mm, t = ${n(v.tt)} mm`:`d = ${n(v.dd)} mm`,'start')+T(250,140,`E = ${n(v.E)} GPa, Re = ${n(v.Re)} MPa`,'start');break}
case 'mohr':{const c=[200,125],a=60;s+=`<rect x="${c[0]-a}" y="${c[1]-a}" width="${2*a}" height="${2*a}" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+(v.sx?ar(c[0]+a,c[1],c[0]+a+(v.sx>0?50:-0)+(v.sx<0?0:0),c[1],'var(--hot)')+ar(c[0]-a,c[1],c[0]-a-(v.sx>0?50:0),c[1],'var(--hot)'):'')+(v.sy?ar(c[0],c[1]-a,c[0],c[1]-a-(v.sy>0?40:0)-(v.sy<0?0:0),'var(--hot)'):'')+(v.txy?ar(c[0]+a+10,c[1]+a-10,c[0]+a+10,c[1]-a+10,'var(--co)')+ar(c[0]-a+10,c[1]-a-10,c[0]+a-10,c[1]-a-10,'var(--co)'):'')+T(c[0]+a+56,c[1]+5,`σx = ${n(v.sx)}`,'start',1)+T(c[0],c[1]-a-48,`σy = ${n(v.sy)}`,'middle',1)+T(c[0]+a+16,c[1]+a,`τxy = ${n(v.txy)} MPa`,'start',1)+T(470,200,`θ = ${n(v.th)}°`,'start');break}
case 'kap':{const cyl=v.tip.startsWith('Silindir');s+=cyl?`<rect x="120" y="70" width="280" height="110" rx="55" fill="var(--l1)" stroke="var(--co)" stroke-width="${Math.min(10,2+v.t/4)}"/>`:`<circle cx="260" cy="125" r="80" fill="var(--l1)" stroke="var(--co)" stroke-width="${Math.min(10,2+v.t/4)}"/>`;s+=(cyl?[[160,125,128,125],[360,125,392,125],[260,105,260,80],[260,150,260,172]]:[[260,75,260,52],[260,175,260,198],[205,125,186,125],[315,125,334,125]]).map(([a,b,c2,d])=>ar(a,b,c2,d,'var(--hot)')).join('')+T(260,130,`p = ${n(v.p)} MPa`,'middle',1)+(cyl?dim(120,200,400,200,`Di = ${n(v.Di)} mm`,{dy:-6}):'')+T(260,230,`${v.tip} · Di = ${n(v.Di)} mm · t = ${n(v.t)} mm · Re = ${n(v.Re)} MPa · z = ${n(v.ez)}`);break}
case 'kanatcik':{s+=`<rect x="60" y="40" width="40" height="170" fill="var(--hot)" fill-opacity=".7" stroke="var(--ink)"/><rect x="100" y="${v.tip.startsWith('Dik')?115:112}" width="260" height="${v.tip.startsWith('Dik')?20:26}" ${v.tip.startsWith('Dik')?'':'rx="13"'} fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(80,30,`T_b = ${n(v.Tb)} °C`,'middle',1)+dim(100,98,360,98,`L = ${n(v.L)} mm`,{dy:-8})+ar(110,190,200,190,'var(--hot)')+T(205,194,'q (iletim)','start')+[140,320].map(xx=>ar(xx,108,xx,72,'var(--co)')).join('')+T(330,62,'taşınım','start')+T(230,160,v.tip.startsWith('Dik')?`t = ${n(v.t)} mm, w = ${n(v.w)} mm`:`D = ${n(v.t)} mm`)+T(400,70,`T∞ = ${n(v.Ti)} °C`,'start',1)+T(400,96,`h = ${n(v.h)} W/m²K`,'start')+T(400,122,`k = ${n(v.k)} W/mK`,'start')+T(400,148,v.uc,'start');break}
case 'rejen':{const B=(x,y,w,h,t)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(x+w/2,y+h/2+5,t,'middle',1);s+=B(30,30,90,50,'Kazan')+`<path d="M200 30 L270 50 L270 90 L200 110Z" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(235,75,'Türbin','middle',1)+B(380,140,100,44,'Kondenser')+B(200,170,110,44,'Açık ısıtıcı')+B(40,180,60,34,'P2')+B(360,215,60,30,'P1')+['M120 50 H200','M270 70 H430 V140','M235 108 V170','M430 184 V230 H420','M360 230 H310 V214','M200 192 H100','M70 180 V80'].map(d=>fl(d)).join('')+T(130,44,`${n(v.Ph)} kPa, ${n(v.T5)} °C`,'start')+T(243,140,`y, ${n(v.Pf)} kPa`,'start')+T(440,120,`${n(v.Pl)} kPa`,'start');break}
case 'psiko':{s+=`<rect x="160" y="40" width="160" height="170" rx="10" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><rect x="225" y="70" width="8" height="110" rx="4" fill="var(--bg)" stroke="var(--ink)"/><circle cx="229" cy="186" r="10" fill="var(--hot)"/><rect x="227" y="${180-Math.min(100,v.T*2)}" width="4" height="${Math.min(100,v.T*2)}" fill="var(--hot)"/>`+T(360,90,`T = ${n(v.T)} °C`,'start',1)+T(360,118,`φ = %${n(v.phi)}`,'start',1)+T(360,146,`P = ${n(v.P)} kPa`,'start');break}
case 'kama':{s+=`<circle cx="170" cy="130" r="95" fill="var(--zone)" stroke="var(--mut)" stroke-width="2"/><circle cx="170" cy="130" r="60" fill="var(--l1)" stroke="var(--co)" stroke-width="2.5"/><rect x="158" y="62" width="24" height="18" fill="var(--hot)" stroke="var(--ink)"/>`+rot(170,130,112,-25,25)+T(170,135,`d = ${n(v.d)} mm`)+T(170,215,'göbek')+T(306,124,`T = ${n(v.T)} N·m`,'start',1)+T(330,60,`Kama: ${v.tip}`,'start')+T(330,86,`L = ${n(v.L)} mm`,'start')+T(330,170,`p_em = ${n(v.pem)} MPa`,'start')+T(330,196,`τ_em = ${n(v.tem)} MPa`,'start');break}
case 'civata':{s+=`<rect x="140" y="80" width="200" height="40" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><rect x="140" y="120" width="200" height="40" fill="var(--zone)" stroke="var(--co)" stroke-width="2"/><rect x="226" y="60" width="28" height="120" fill="var(--l2)" stroke="var(--ink)" stroke-width="2"/><rect x="210" y="48" width="60" height="14" fill="var(--co)"/><rect x="214" y="178" width="52" height="14" fill="var(--co)"/>`+ar(240,40,240,10,'var(--hot)')+ar(240,200,240,232,'var(--hot)')+T(250,26,`P = ${n(v.P)} kN`,'start',1)+T(380,80,`${v.m}, sınıf ${v.cls}`,'start',1)+T(380,106,v.bt,'start')+T(380,132,`K = ${n(v.K)}`,'start')+T(380,158,`C = ${n(v.C)}`,'start');break}
case 'rulman':{s+=`<rect x="60" y="112" width="420" height="26" rx="3" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><rect x="230" y="70" width="60" height="110" rx="6" fill="var(--zone)" stroke="var(--co)" stroke-width="2"/>`;for(let i=0;i<5;i++)s+=`<circle cx="${242+i*9}" cy="${i%2?92:158}" r="5" fill="var(--hot)"/>`;s+=ar(260,30,260,66,'var(--hot)')+T(270,30,`Fr = ${n(v.Fr)} kN`,'start',1)+(v.Fa>0?ar(150,125,226,125,'var(--hot)')+T(150,105,`Fa = ${n(v.Fa)} kN`,'start',1):'')+T(260,210,`${v.tip} · C = ${n(v.C)} kN`)+T(260,236,`n = ${n(v.n)} dev/dk · hedef ${n(v.Lh)} saat · ${v.gv}`);break}
case 'disli':{s+=`<circle cx="190" cy="125" r="${Math.min(90,v.z1*2.4)}" fill="var(--l1)" stroke="var(--co)" stroke-width="2" stroke-dasharray="5 3"/><circle cx="${190+Math.min(90,v.z1*2.4)+Math.min(120,v.z2*1.6)}" cy="125" r="${Math.min(120,v.z2*1.6)}" fill="var(--zone)" stroke="var(--mut)" stroke-width="2" stroke-dasharray="5 3"/>`+(()=>{const r1=Math.min(90,v.z1*2.4),r2=Math.min(120,v.z2*1.6),c2=190+r1+r2;return rot(190,125,r1+12,200,290)+T(190,125+r1+32,`n₁ = ${n(v.n1)} dev/dk`)+rot(c2,125,r2+12,-70,20,'var(--mut)')+ar(190+r1,40,190+r1,112,'var(--hot)')+T(196+r1,40,'Ft','start',1)})()+T(190,130,`z₁ = ${n(v.z1)}`,'middle',1)+T(190+Math.min(90,v.z1*2.4)+Math.min(120,v.z2*1.6),130,`z₂ = ${n(v.z2)}`,'middle',1)+T(320,236,`P = ${n(v.Pw)} kW · n₁ = ${n(v.n1)} dev/dk · m = ${n(v.m)} mm · b = ${n(v.b)} mm · α = ${n(v.al)}°`);break}
case 'yay':{let p='M260 30';for(let i=0;i<10;i++)p+=` L${i%2?220:300} ${40+i*16}`;s+=`<line x1="200" y1="30" x2="320" y2="30" stroke="var(--ink)" stroke-width="4"/><line x1="200" y1="${40+9*16+8}" x2="320" y2="${40+9*16+8}" stroke="var(--ink)" stroke-width="4"/><path d="${p}" fill="none" stroke="var(--co)" stroke-width="${Math.max(2,Math.min(8,v.dw*1.5))}"/>`+dim(220,198,300,198,`D = ${n(v.D)} mm`,{dy:16})+ar(260,0,260,26,'var(--hot)')+T(272,16,`F = ${n(v.F)} N`,'start',1)+T(360,70,`d = ${n(v.dw)} mm`,'start')+T(360,96,`D = ${n(v.D)} mm`,'start')+T(360,122,`nₐ = ${n(v.na)}`,'start')+T(360,148,v.mal,'start')+T(360,174,`G = ${n(v.G)} GPa`,'start');break}
case 'kaynak':{const k=v.tur.startsWith('Köşe');s+=k?`<rect x="80" y="150" width="300" height="24" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><rect x="215" y="40" width="30" height="110" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><path d="M245 150 L270 150 L245 125Z M215 150 L190 150 L215 125Z" fill="var(--hot)"/>`+ar(230,30,230,4,'var(--hot)')+T(240,18,`F = ${n(v.F)} kN`,'start',1):`<rect x="60" y="110" width="160" height="30" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><rect x="240" y="110" width="160" height="30" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><path d="M220 110 L240 110 L234 140 L226 140Z" fill="var(--hot)"/>`+ar(60,125,20,125,'var(--hot)')+ar(400,125,440,125,'var(--hot)')+T(440,105,`F = ${n(v.F)} kN`,'end',1);s+=T(470,70,v.tur,'start',1)+T(470,96,`${k?'h':'t'} = ${n(v.h)} mm`,'start')+T(470,122,`L = ${n(v.L)} mm`,'start')+T(470,148,v.el.split(' (')[0],'start')+T(470,174,`Re (ana) = ${n(v.Reb)} MPa`,'start');break}
case 'milyor':{s+=`<rect x="40" y="105" width="440" height="40" rx="4" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><rect x="200" y="95" width="150" height="60" rx="4" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><rect x="250" y="40" width="40" height="170" rx="6" fill="var(--l2)" stroke="var(--co)" stroke-width="2"/><rect x="60" y="98" width="30" height="54" fill="var(--zone)" stroke="var(--mut)"/><rect x="420" y="98" width="30" height="54" fill="var(--zone)" stroke="var(--mut)"/><circle cx="350" cy="95" r="9" fill="none" stroke="var(--hot)" stroke-width="2"/>`+T(270,30,'dişli / kasnak')+T(75,175,'yatak')+T(435,175,'yatak')+T(350,78,`Kt = ${n(v.Ktb)} / ${n(v.Ktt)}, r = ${n(v.r)} mm`)+rot(490,125,26,-60,60)+T(532,112,`Ma = ${n(v.Ma)}`,'start')+T(532,132,`Mm = ${n(v.Mm)}`,'start')+T(532,160,`Ta = ${n(v.Ta)}`,'start')+T(532,180,`Tm = ${n(v.Tm)} N·m`,'start')+T(260,240,`${v.yuz} · Rm = ${n(v.Rm)} MPa · Re = ${n(v.Re)} MPa · n = ${n(v.n)}`);break}
case 'yorulma':{const ax_=v.yuk==='Eksenel',tor=v.yuk==='Burulma',sy=tor?'τ':'σ';
if(ax_){s+=`<rect x="30" y="95" width="250" height="56" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><circle cx="155" cy="123" r="14" fill="var(--bg)" stroke="var(--co)" stroke-width="2"/>`+ar(28,123,0,123)+ar(282,123,310,123)+T(155,85,'Eksenel yük, pim deliği')}
else{s+=`<path d="M30 95 H150 Q158 95 160 87 L162 70 H280 V176 H162 L160 159 Q158 151 150 151 H30 Z" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><line x1="20" y1="123" x2="292" y2="123" stroke="var(--mut)" stroke-dasharray="8 4"/>`+T(90,84,`d = ${n(v.d)} mm`)+T(220,60,'D')+(v.cm==='Kt ve r ile hesapla'?`<circle cx="156" cy="91" r="10" fill="none" stroke="var(--hot)" stroke-width="2"/>`+T(156,205,`Kt = ${n(v.Kt)}, r = ${n(v.r)} mm`)+`<line x1="156" y1="101" x2="156" y2="190" stroke="var(--hot)" stroke-dasharray="3 3"/>`:'')+(tor?rot(290,123,24,-70,250)+T(306,96,'T','start',1):rot(290,123,28,-60,60)+T(320,128,'M','start',1))}
s+=T(160,240,`${v.yuz} · Rm = ${n(v.Rm)} MPa · Re = ${n(v.Re)} MPa`)+(v.cm==='βk doğrudan gir'?T(160,222,`βk = ${n(v.bk)}`):'');
const smax=v.dr==='Tam değişken'?v.sa:v.smax,smin=v.dr==='Tam değişken'?-v.sa:v.dr==='Genel (σmax, σmin)'?v.smin:0,sm=(smax+smin)/2,hi=Math.max(smax,0),lo=Math.min(smin,0),Y=z=>200-(z-lo)/((hi-lo)||1)*150,X0=372,X1=620;
let w='';for(let i=0;i<=120;i++){const t=i/120;w+=(i?'L':'M')+(X0+t*(X1-X0)).toFixed(1)+','+Y(sm+(smax-sm)*Math.sin(t*4*Math.PI)).toFixed(1)}
s+=`<line x1="${X0}" y1="${Y(0)}" x2="${X1+6}" y2="${Y(0)}" stroke="var(--ink)" stroke-width="1.2"/><line x1="${X0}" y1="40" x2="${X0}" y2="210" stroke="var(--ink)" stroke-width="1.2"/><line x1="${X0}" y1="${Y(sm)}" x2="${X1}" y2="${Y(sm)}" stroke="var(--hot)" stroke-dasharray="5 4"/><path d="${w}" fill="none" stroke="var(--co)" stroke-width="2.5"/>`;
s+=T(X0-6,Y(smax)+4,`${sy}max = ${n(smax)}`,'end')+(smin!==0?T(X0-6,Y(smin)+4,`${sy}min = ${n(smin)}`,'end'):'')+T(X1+4,Y(sm)-6,`${sy}m`,'end')+T(X1+8,Y(0)+4,'t','start')+T(X0+4,34,`${sy} [MPa]`,'start');break}
case 'mil':{if(x.e.main===false){s+=`<rect x="140" y="60" width="360" height="30" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><rect x="140" y="120" width="360" height="30" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`;[200,320,440].forEach(xx=>{s+=`<rect x="${xx-6}" y="45" width="12" height="120" fill="var(--mut)"/><rect x="${xx-14}" y="36" width="28" height="12" fill="var(--mut)"/>`});s+=ar(320,30,320,4,'var(--acc)')+T(332,20,`Cıvata başına F = ${n(v.F)} kN`,'start',1)+T(320,195,`Dayanım sınıfı ${v.cls} · emniyet katsayısı n = ${n(v.nb)}`)+T(320,220,'Cıvata = ?')}
else{s+=`<rect x="80" y="105" width="440" height="40" rx="4" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+rot(522,125,34,-60,60,'var(--acc)')+T(560,185,`T = ${n(v.T)} N·m`,'middle',1)+ar(300,40,300,100,'var(--acc)')+T(300,32,`Kritik kesitte M = ${n(v.M)} N·m`,'middle',1)+T(300,195,`S_y = ${n(v.Sy)} MPa · emniyet katsayısı n = ${n(v.n)}`)+T(300,220,'d = ?')}break}
default:return ''}
return `<figure class="exfig"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Soru şeması">${s}</svg></figure>`}

/* ---------- sınav tarzı çok parçalı sınav soruları ---------- */
const EXDIG={};
const kv=(r,lab)=>{const k=(r.kpis||[]).find(z=>z[0]===lab);return k?k[1]:(r.main&&r.main[0]===lab?r.main[1]:NaN)};
const tdef=id=>{const t=byIdT(id);return Object.fromEntries(t.groups.flatMap(g=>g[1]).map(f=>[f.k,f.d]))};
const byIdT=id=>TOOLS.find(t=>t.id===id);
function ytuV(e,d){const V=Object.assign({},e.base);if(e.dig&&d!=null)for(const [k,,vals] of e.dig.cols)V[k]=vals[d];return V}
function ytuSolve(e,d){const V=ytuV(e,d),R=[];for(const p of e.parts){let r;if(p.tool){const t=byIdT(p.tool);r=t.calc(Object.assign(tdef(p.tool),p.v(V,R)));r.tool=p.tool;r.vin=p.v(V,R)}else if(p.calc)r=p.calc(V,R);else r={steps:[],kpis:[]};R.push(r)}return {V,R}}
const LET='abcdefgh';
function ytuAns(a,r){if(!a||!a.length)return '';const kp=Object.fromEntries((r.kpis||[]).map(k=>[k[0],k]));if(r.main)kp[r.main[0]]=r.main;return `<ul class="anslist">${a.map(l=>{const k=kp[l];if(!k)return '';const [lab,v,u,dd,sub]=k;return `<li>${esc(lab)}: <b>${typeof v==='string'?esc(v):(dd<0?sig(v,5):fmt(v,dd))}${u?' '+esc(u):''}</b>${sub?` <span class="mut">(${esc(sub)})</span>`:''}</li>`}).join('')}</ul>`}
function ytuHTML(x,site,base,pv,nx){const e=x.e,d=EXDIG[x.id]!=null?EXDIG[x.id]:(e.dig?0:null),{V,R}=ytuSolve(e,d),tot=e.parts.reduce((a,p)=>a+(p.p||0),0);
const head=`<table class="ytuh"><tr><th>Şık</th>${e.parts.map((p,i)=>`<th>${LET[i]}</th>`).join('')}<th>Toplam</th></tr><tr><th>Puan</th>${e.parts.map(p=>`<td>${p.p}</td>`).join('')}<td><b>${tot}</b></td></tr></table>`;
const dig=e.dig?`<div class="ytudig"><label>${esc(e.dig.lab||'Öğrenci numaranın son hanesi')}: <select data-dig="${x.id}">${[0,1,2,3,4,5,6,7,8,9].map(i=>`<option value="${i}"${i===d?' selected':''}>${i}</option>`).join('')}</select></label><div class="scroll"><table class="dtab rt ytudt"><thead><tr><th>Son hane</th>${e.dig.cols.map(c=>`<th>${c[1]}</th>`).join('')}</tr></thead><tbody>${[0,1,2,3,4,5,6,7,8,9].map(i=>`<tr${i===d?' class="sel"':''}><th scope="row">${i}</th>${e.dig.cols.map(c=>`<td>${String(c[2][i]).replace('.',',')}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="tnote">Haneyi değiştirince soru ve çözüm yeni değerlerle yeniden hesaplanır.</p></div>`:'';
const giv=e.giv?e.giv(V):[];
const q=`<section class="exq ytuq"><div class="ytutop"><span>${esc(COURSES[x.t.course])}</span><span>Süre: ${e.sure||75} dk</span></div>${head}<h2>Soru</h2><p class="qtext">${esc(e.qf(V))}</p>${dig}${e.fig?`<figure class="exfig"><svg viewBox="0 0 640 ${e.figH||250}" role="img" aria-label="Şekil 1">${e.fig(V,figT)}</svg><figcaption>Şekil 1</figcaption></figure>`:''}${giv.length?`<div class="qgrid"><div class="qbox"><h3>Verilenler</h3><ul>${giv.map(([n,s_,v,u])=>`<li><span>${esc(n)}</span><b>${s_?esc(s_)+' = ':''}${esc(String(v))}${u?' '+esc(u):''}</b></li>`).join('')}</ul></div><div class="qbox"><h3>İstenenler</h3><ol class="ytup" type="a">${e.parts.map(p=>`<li>${esc(p.q)} <b class="pt">(${p.p}P)</b></li>`).join('')}</ol></div></div>`:`<ol class="qsub ytup" type="a">${e.parts.map(p=>`<li>${esc(p.q)} <b class="pt">(${p.p}P)</b></li>`).join('')}</ol>`}<p class="tip">Önce kendin çözmeyi dene. Takılırsan aşağıdan çözüme bak.</p></section>`;
const seen={};const sol=`<details class="sol"><summary><span class="c">Çözümü göster</span><span class="o">Çözümü gizle</span></summary><section><h2>Çözüm</h2>${e.parts.map((p,i)=>{const r=R[i];const key=p.tool?p.tool+JSON.stringify(r.vin):null,rep_=key&&seen[key]!=null?seen[key]:null;if(key&&rep_==null)seen[key]=LET[i];const md=r.modes?(p.mode||r.modes[0]):null,cap=r.caps&&md?r.caps[md]:r.cap;return `<div class="ytupart"><h3><span class="pl">${LET[i]})</span> ${esc(p.q)} <span class="pt">(${p.p}P)</span></h3>${p.tool&&rep_==null?tblChips(p.tool):''}${rep_!=null?`<p class="tnote">Çözüm adımları ${rep_}) şıkkındadır; bu şıkkın sonuçları:</p>`:(r.steps&&r.steps.length?stepsHTML(r.steps):'')}${p.txt?`<p class="exnote">${esc(typeof p.txt==='function'?p.txt(V,R):p.txt)}</p>`:''}${ytuAns(typeof p.a==='function'?p.a(V,R):p.a,r)}${p.draw&&r.draw?`<div class="tfig"><svg viewBox="0 0 760 380" role="img" aria-label="${esc(cap||'')}">${(()=>{try{return r.draw(760,380,md)}catch(err){return ''}})()}</svg></div><p class="figcap">${esc(cap||'')}</p>`:''}${p.tool&&rep_==null?`<p><button class="btn" type="button" data-exj='${esc(JSON.stringify({t:p.tool,v:r.vin}))}'>Bu şıkkı araçta aç</button></p>`:''}</div>`}).join('')}${e.n?`<p class="exnote">${esc(typeof e.n==='function'?e.n(V,R):e.n)}</p>`:''}</section></details>`;
return `<div class="ttl"><p class="crumb"><a href="${exListHref(site,base)}">Örnek sorular</a> › ${esc(COURSES[x.t.course])}</p><h1>${esc(e.t)}</h1><span class="tag">Sınav tarzı</span></div><div class="exwrap">${q}${sol}<nav class="pn">${pv?`<a class="btn" href="${exHref(pv,site,base)}">← ${esc(pv.e.t)}</a>`:'<span></span>'}${nx?`<a class="btn" href="${exHref(nx,site,base)}">${esc(nx.e.t)} →</a>`:''}</nav></div>`}
const figT=(x,y,s,a='middle',b)=>`<text x="${x}" y="${y}" text-anchor="${a}"${b?' font-weight="600"':''}>${esc(s)}</text>`;
function ytu(host,e){e.ytu=true;e.lv='Sınav';e.q=e.qf(ytuV(e,e.dig?0:null));e.v={};e.a=[];(EX[host]=EX[host]||[]).push(e)}

const sinavHref=(site,base)=>site?`${base}sinavlar/`:'#sinavlar';
function sinavHTML(site,base){const all=exAll().filter(x=>x.e.lv);const ny=all.filter(x=>x.e.ytu).length;return `<section class="home"><h1>Sınav soruları</h1><p class="lead">Makine mühendisliği vize ve final sınavlarının tarzında yazılmış ${all.length} çözümlü soru. ${ny} tanesi öğrenci numarasına göre değişen, çok şıklı sınav formatında. Sorular sınavlardaki konu dağılımına ve soru kalıplarına göre özgün olarak hazırlandı.</p><div class="svinfo"><div><b>Nasıl çalışılır?</b><span>Süre tut, soruyu kağıtta çöz, sonra "Çözümü göster" ile adım adım karşılaştır.</span></div><div><b>Numaraya göre veri</b><span>"Öğrenci no son hanesi" seçilince sorudaki değerler sınavdaki gibi değişir.</span></div></div><div class="box search"><input id="qx" type="search" placeholder="Sınav sorusu ara: mil, çevrim, kapak…" aria-label="Sınav sorusu ara" style="text-align:left"></div><div class="fchips" role="group" aria-label="Ders filtresi"><button type="button" class="fc" data-fc="" aria-pressed="true">Tüm dersler</button>${COURSES.map((c,ci)=>all.some(x=>x.t.course===ci)?`<button type="button" class="fc" data-fc="${ci}" aria-pressed="false">${esc(c)} (${all.filter(x=>x.t.course===ci).length})</button>`:'').join('')}</div><p class="mut" id="excnt" aria-live="polite"></p><div id="exlist">${COURSES.map((c,ci)=>{const xs=all.filter(x=>x.t.course===ci);return xs.length?`<div class="cgrp" data-c="${ci}"><h2>${esc(c)}</h2><div class="cards">${xs.map(x=>`<a class="card excard" href="${exHref(x,site,base)}" data-lv="1" data-s="${esc((x.e.t+' '+x.e.q+' '+x.t.name).toLocaleLowerCase('tr'))}"><div><em>${x.e.ytu?`Sınav formatı · ${x.e.parts.length} şık${x.e.sure?` · ${esc(x.e.sure)} dk`:''}`:esc(x.t.name)+' · Sınav'}</em><b>${esc(x.e.t)}</b><span>${esc(x.e.q.length>130?x.e.q.slice(0,128).replace(/\s\S*$/,'')+'…':x.e.q)}</span></div></a>`).join('')}</div></div>`:''}).join('')}</div><p class="empty" id="exnone" hidden>Bu aramaya uyan soru yok.</p></section>`}

/* Sınav tarzı sorular (özgün değerlerle) */
const nf=(x,d=2)=>fmt(x,d),secI=d=>Math.PI*d**4/64,secW=d=>Math.PI*d**3/32,num_=x=>String(x).replace('.',',');

const yHd=(x,y,a,c)=>{const h=8;return `<path d="M${x},${y}L${x-h*Math.cos(a-.45)},${y-h*Math.sin(a-.45)}L${x-h*Math.cos(a+.45)},${y-h*Math.sin(a+.45)}Z" fill="${c}"/>`};
const yAr=(x1,y1,x2,y2,c='var(--hot)',w=2.5)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/>`+yHd(x2,y2,Math.atan2(y2-y1,x2-x1),c);
const yDim=(x1,y1,x2,y2,lab,dx=0,dy=-6,an='middle')=>{const a=Math.atan2(y2-y1,x2-x1),c='var(--mut)';return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.3"/>`+yHd(x2,y2,a,c)+yHd(x1,y1,a+Math.PI,c)+(lab?`<text x="${(x1+x2)/2+dx}" y="${(y1+y2)/2+dy}" text-anchor="${an}">${esc(lab)}</text>`:'')};
const yFl=(d,c='var(--mut)',w=2)=>{const segs=d.replace(/^M\s*[-\d.]+[ ,][-\d.]+/,'').match(/[HVL][-\d.,\s]+/g)||[];const m=d.match(/[-\d.]+/g).map(Number);let qx=m[0],qy=m[1],lx=qx,ly=qy;for(const sg of segs){lx=qx;ly=qy;const k=sg[0],nn=sg.slice(1).trim().split(/[\s,]+/).map(Number);if(k==='H')qx=nn[0];else if(k==='V')qy=nn[0];else{qx=nn[0];qy=nn[1]}}const a=Math.atan2(qy-ly,qx-lx);return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`+yHd(qx,qy,a,c)+yHd((lx+qx)/2+4*Math.cos(a),(ly+qy)/2+4*Math.sin(a),a,c)};
const shaftFig=(V,T,o)=>{const X=x=>60+x/o.L*480;let s=`<rect x="40" y="112" width="520" height="26" rx="4" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`;for(const [xx,lab] of [[0,'A'],[o.L,'B']])s+=`<path d="M${X(xx)} 138 l-10 18 h20z" fill="var(--mut)"/>`+T(X(xx),176,lab,'middle',1);for(const f of o.F){s+=`<rect x="${X(f.x)-14}" y="${f.big?60:84}" width="28" height="${f.big?130:82}" rx="4" fill="var(--zone)" stroke="var(--co)" stroke-width="1.5"/><line x1="${X(f.x)}" y1="18" x2="${X(f.x)}" y2="${f.big?56:80}" stroke="var(--hot)" stroke-width="3"/><path d="M${X(f.x)-6} ${f.big?46:70} l6 10 l6 -10z" fill="var(--hot)"/>`+T(X(f.x)+10,30,f.lab,'start',1)}
for(const dm of o.dims)s+=yHd(X(dm[1]),dm[2],0,'var(--ink)')+yHd(X(dm[0]),dm[2],Math.PI,'var(--ink)')+`<line x1="${X(dm[0])}" x2="${X(dm[1])}" y1="${dm[2]}" y2="${dm[2]}" stroke="var(--ink)"/><line x1="${X(dm[0])}" x2="${X(dm[0])}" y1="${dm[2]-5}" y2="${dm[2]+5}" stroke="var(--ink)"/><line x1="${X(dm[1])}" x2="${X(dm[1])}" y1="${dm[2]-5}" y2="${dm[2]+5}" stroke="var(--ink)"/>`+T((X(dm[0])+X(dm[1]))/2,dm[2]-6,dm[3]);return s+(o.extra||'')};

/* ===== MAKİNE ELEMANLARI ===== */
ytu('milyor',{t:'Dişli mili: tepkiler, moment diyagramı, yorulma kontrolü ve kama',sure:80,figH:292,
base:{L:200,a1:60,F1:3.2,a2:140,F2:1.8,Mb:320,d:35,S:2.2},
dig:{cols:[['F1','F₁ [kN]',[2.6,2.8,3.0,3.2,3.4,3.6,3.8,4.0,4.2,4.4]],['Mb','M_b [N·m]',[260,280,300,320,340,360,380,400,420,440]]]},
qf:V=>`Şekil 1’deki dişli mili A ve B noktalarından yataklanmıştır (A–B = ${V.L} mm). Dişliden gelen F₁ = ${num_(V.F1)} kN’luk kuvvet A’dan ${V.a1} mm, kasnaktan gelen F₂ = ${num_(V.F2)} kN’luk kuvvet A’dan ${V.a2} mm uzaklıkta ve aynı yönde etkimektedir. Mil, M_b = ${V.Mb} N·m’lik burulma momentini dişliden kasnağa iletmektedir. Kritik kesitte çap d = ${V.d} mm, kademe için Kt,eğ = 1,8, Kt,bur = 1,5 ve geçiş yarıçapı r = 1 mm’dir. Mil malzemesi St 60 (E335; Rm = 570 MPa, Re = 335 MPa), yüzey pürüzlülüğü Rz = 10 µm, güvenilirlik %90, emniyet katsayısı S = ${num_(V.S)}’dir. Dişli göbeği mile A tipi uygu kamasıyla bağlanacaktır (kama boyu 40 mm, p_em = 100 MPa, τ_em = 60 MPa).`,
fig:(V,T)=>shaftFig(V,T,{L:V.L,F:[{x:V.a1,lab:`F₁ = ${num_(V.F1)} kN`,big:1},{x:V.a2,lab:`F₂ = ${num_(V.F2)} kN`}],dims:[[0,V.a1,214,`${V.a1}`],[0,V.a2,236,`${V.a2}`],[0,V.L,258,`${V.L} mm`]],extra:T(560,104,`M_b = ${V.Mb} N·m`,'end',1)+T(300,284,`d = ${V.d} mm · St 60 · Rz = 10 µm · S = ${num_(V.S)}`)}),
giv:V=>[['Yatak aralığı','L',V.L,'mm'],['Dişli kuvveti','F₁',num_(V.F1),'kN'],['Kasnak kuvveti','F₂',num_(V.F2),'kN'],['Burulma momenti','M_b',V.Mb,'N·m'],['Kritik kesit çapı','d',V.d,'mm'],['Malzeme','','St 60 (Rm 570, Re 335 MPa)',''],['Emniyet katsayısı','S',num_(V.S),'']],
parts:[
{p:15,q:'Yatak tepki kuvvetlerini bulunuz.',tool:'kiris',v:V=>({sup:'Basit mesnetli',L:V.L/1000,P:V.F1,a:V.a1/1000,P2:V.F2,a2:V.a2/1000,w:0,E:210,I:secI(V.d/10),W:secW(V.d/10)}),a:['Mesnet tepkisi, R_A','Mesnet tepkisi, R_B']},
{p:15,q:'Eğilme momenti diyagramını çizip en büyük momenti ve yerini belirleyiniz; burulma momenti diyagramını yorumlayınız.',tool:'kiris',v:V=>({sup:'Basit mesnetli',L:V.L/1000,P:V.F1,a:V.a1/1000,P2:V.F2,a2:V.a2/1000,w:0,E:210,I:secI(V.d/10),W:secW(V.d/10)}),a:['En büyük moment','En büyük eğilme gerilmesi'],draw:1,txt:V=>`Burulma momenti dişli (x = ${V.a1} mm) ile kasnak (x = ${V.a2} mm) arasında sabit M_b = ${V.Mb} N·m, bu bölgenin dışında sıfırdır.`},
{p:30,q:'Mili yorulmaya göre kontrol ederek gerekli çapı bulunuz ve d çapının yeterli olup olmadığını belirtiniz.',tool:'milyor',v:(V,R)=>({Ma:kv(R[0],'En büyük moment')*1000,Mm:0,Ta:0,Tm:V.Mb,Rm:570,Re:335,yuz:'Rz değerini gir',Rz:10,gv:'%90',Ktb:1.8,Ktt:1.5,r:1,n:V.S}),a:['Gerekli mil çapı','Seçilen standart çap','Yorulma güvenliği (standart çapta)','Akma güvenliği'],txt:(V,R)=>{const dr=kv(R[2],'Gerekli mil çapı');return `Gerekli çap ${fmt(dr,2)} mm; verilen d = ${V.d} mm ${dr<=V.d?'bundan büyük olduğu için mil yorulma bakımından yeterlidir':'bundan küçük olduğu için mil yetersizdir, çap büyütülmelidir'}.`}},
{p:25,q:'Dişli göbeği için kama bağlantısını boyutlandırınız.',tool:'kama',v:V=>({T:V.Mb,d:V.d,tip:'A (yuvarlak uçlu)',L:40,pem:100,tem:60}),a:['Yüzey basıncı (ezilme), p','Kama kesiti, b × h','Kesme gerilmesi, τ','Gereken kama boyu']},
{p:15,q:'Kritik kesitteki eğilme ve burulma gerilmelerinin zamanla değişimini çizip adlandırınız.',calc:()=>({steps:['Eğilme gerilmesi: Mil dönerken yüzeydeki bir nokta her devirde çekme ve basma bölgelerinden geçer → σm = 0, σa = σ_eğ → tam değişken gerilme (R = −1)','Burulma gerilmesi: İletilen güç sabit olduğundan τ zamanla değişmez → τa = 0, τm = τ_b → statik (sabit) gerilme (R = +1)'],kpis:[]})}]});

ytu('disli',{t:'Redüktör pinyon mili: dişli kuvvetleri, yataklar ve rulman ömrü',sure:90,figH:280,
base:{P:11,n1:1450,m:3,z1:19,z2:57,b:36,L:180,a:65,C:30.7,Lh:16000},
dig:{cols:[['P','P [kW]',[5.5,6,7.5,9,11,12,13,15,16,18.5]],['a','a [mm]',[50,55,60,65,70,75,80,85,90,95]]]},
qf:V=>`Bir elektrik motoru (P = ${num_(V.P)} kW, n₁ = ${V.n1} dev/dk) düz dişli çiftiyle bir makineyi çalıştırmaktadır. Pinyon z₁ = ${V.z1}, çark z₂ = ${V.z2} dişli; modül m = ${V.m} mm, kavrama açısı 20°, diş genişliği b = ${V.b} mm’dir; dişler azdırma ile açılmıştır. Pinyon, A ve B yatakları arasındaki (A–B = ${V.L} mm) milin A’dan ${V.a} mm uzaklığına yerleştirilmiştir. Yataklarda dinamik yük sayısı C = ${num_(V.C)} kN olan sabit bilyalı rulmanlar kullanılacaktır (işletme faktörü 1,2; hedef ömür ${V.Lh} saat). Mil malzemesi C45E ıslah (Rm = 700 MPa, Re = 490 MPa), yüzey tornalanmış, kademe için Kt = 1,7 (eğilme) / 1,4 (burulma), r = 1,2 mm, n = 2.`,
fig:(V,T)=>shaftFig(V,T,{L:V.L,F:[{x:V.a,lab:'F_n (dişli)',big:1}],dims:[[0,V.a,214,`${V.a}`],[0,V.L,238,`${V.L} mm`]],extra:T(560,104,`P = ${num_(V.P)} kW, n₁ = ${V.n1} dev/dk`,'end',1)+T(330,270,`m = ${V.m} mm · z₁/z₂ = ${V.z1}/${V.z2} · b = ${V.b} mm · C = ${num_(V.C)} kN`)}),
giv:V=>[['Güç','P',num_(V.P),'kW'],['Pinyon devri','n₁',V.n1,'dev/dk'],['Modül','m',V.m,'mm'],['Diş sayıları','z₁/z₂',`${V.z1}/${V.z2}`,''],['Diş genişliği','b',V.b,'mm'],['Yatak aralığı / dişli yeri','L, a',`${V.L} / ${V.a}`,'mm'],['Rulman','C',num_(V.C),'kN']],
parts:[
{p:20,q:'Dişli ölçülerini ve dişli kuvvetlerini (Ft, Fr, Fn) bulunuz.',tool:'disli',v:V=>({Pw:V.P,n1:V.n1,m:V.m,z1:V.z1,z2:V.z2,al:20,b:V.b,pr:'Azdırılmış / planyalanmış',sem:180}),a:['Pinyon bölüm çapı, d₁','Eksen aralığı, a','Pinyon momenti, T₁','Çevresel kuvvet, Ft','Radyal kuvvet, Fr','Normal kuvvet, Fn']},
{p:15,q:'Pinyonun diş dibi gerilmesini Lewis bağıntısıyla kontrol ediniz (σ_em = 180 MPa).',tool:'disli',v:V=>({Pw:V.P,n1:V.n1,m:V.m,z1:V.z1,z2:V.z2,al:20,b:V.b,pr:'Azdırılmış / planyalanmış',sem:180}),a:['Diş dibi gerilmesi (pinyon), σ','Lewis form faktörü, Y','Dinamik faktör, K_v']},
{p:20,q:'Pinyon mili için yatak tepkilerini ve en büyük eğilme momentini bulunuz (dişli kuvveti Fn bileşkesiyle).',tool:'kiris',v:(V,R)=>({sup:'Basit mesnetli',L:V.L/1000,P:kv(R[0],'Normal kuvvet, Fn')/1000,a:V.a/1000,w:0,P2:0,E:210,I:secI(3),W:secW(3)}),a:['Mesnet tepkisi, R_A','Mesnet tepkisi, R_B','En büyük moment'],draw:1},
{p:25,q:'Daha çok yüklenen yataktaki rulmanın ömrünü bulup hedef ömürle karşılaştırınız.',tool:'rulman',v:(V,R)=>({tip:'Bilyalı (p = 3)',C:V.C,Fr:Math.max(kv(R[2],'Mesnet tepkisi, R_A'),kv(R[2],'Mesnet tepkisi, R_B')),Fa:0,X:1,Y:0,fd:1.2,n:V.n1,gv:'%90',Lh:V.Lh}),a:['Eşdeğer dinamik yük, P','Nominal ömür, L10h','Gereken dinamik yük sayısı']},
{p:20,q:'Pinyon milinin yorulmaya göre gerekli çapını bulup standart çap seçiniz.',tool:'milyor',v:(V,R)=>({Ma:kv(R[2],'En büyük moment')*1000,Mm:0,Ta:0,Tm:kv(R[0],'Pinyon momenti, T₁'),Rm:700,Re:490,yuz:'Tornalanmış',gv:'%90',Ktb:1.7,Ktt:1.4,r:1.2,n:2}),a:['Gerekli mil çapı','Seçilen standart çap','Akma güvenliği']}]});

ytu('yorulma',{t:'Değişken gerilme: adlandırma, sürekli mukavemet ve güvenlik',sure:60,
base:{smax:180,smin:-60},
dig:{cols:[['smax','σ_max [MPa]',[120,140,160,180,200,220,240,260,280,300]],['smin','σ_min [MPa]',[-120,-80,-40,0,20,40,-100,-60,0,60]]]},
qf:V=>`İnce tornalanmış, d = 30 mm çaplı bir mil kesitinde eğilme gerilmesi σ_max = ${V.smax} MPa ile σ_min = ${V.smin} MPa arasında değişmektedir. Malzeme: Rm = 620 MPa, Re = 420 MPa. Kesitte Kt = 2,0, çentik dibi yarıçapı r = 1 mm olan bir kademe vardır; güvenilirlik %95 alınacaktır.`,
fig:(V,T)=>{const hi=Math.max(V.smax,0),lo=Math.min(V.smin,0),Y=z=>200-(z-lo)/((hi-lo)||1)*150,sm=(V.smax+V.smin)/2;let w='';for(let i=0;i<=120;i++){const t=i/120;w+=(i?'L':'M')+(140+t*440).toFixed(1)+','+Y(sm+(V.smax-sm)*Math.sin(t*4*Math.PI)).toFixed(1)}return `<line x1="140" y1="${Y(0)}" x2="590" y2="${Y(0)}" stroke="var(--ink)"/><line x1="140" y1="30" x2="140" y2="215" stroke="var(--ink)"/><line x1="140" y1="${Y(sm)}" x2="580" y2="${Y(sm)}" stroke="var(--hot)" stroke-dasharray="5 4"/><path d="${w}" fill="none" stroke="var(--co)" stroke-width="2.5"/>`+T(132,Y(V.smax)+4,`σmax = ${V.smax}`,'end')+T(132,Y(V.smin)+4,`σmin = ${V.smin}`,'end')+T(586,Y(sm)-6,'σm','end')+T(596,Y(0)+4,'t','start')+T(146,26,'σ [MPa]','start')},
giv:V=>[['En büyük gerilme','σ_max',V.smax,'MPa'],['En küçük gerilme','σ_min',V.smin,'MPa'],['Çekme / akma dayanımı','Rm / Re','620 / 420','MPa'],['Çap','d',30,'mm'],['Çentik','Kt, r','2,0; 1 mm',''],['Yüzey / güvenilirlik','','ince tornalanmış; %95','']],
parts:(()=>{const v=V=>({Rm:620,Re:420,yuk:'Eğilme',yuz:'İnce tornalanmış / frezelenmiş',d:30,gv:'%95',cm:'Kt ve r ile hesapla',Kt:2,r:1,dr:V.smin===0?'Titreşimli (σmin = 0)':'Genel (σmax, σmin)',smax:V.smax,smin:V.smin});return [
{p:20,q:'Ortalama gerilmeyi, genliği ve gerilme oranını bulup gerilme değişimini adlandırınız.',tool:'yorulma',v,a:['Ortalama gerilme, σm','Genlik, σa'],txt:V=>{const R_=V.smin/V.smax;return `R = σmin/σmax = ${fmt(R_,2)} → ${V.smin===0?'titreşimli (dalgalı) gerilme':V.smin===-V.smax?'tam değişken gerilme':V.smin<0?'genel değişken gerilme (işaret değiştiren)':'genel değişken gerilme (hep çekme)'}.`}},
{p:30,q:'Parçanın sürekli mukavemet sınırını hesaplayınız.',tool:'yorulma',v,a:['Yüzey faktörü, b₁','Boyut faktörü, b₂','Çentik etki faktörü, βk','Parçanın sürekli mukavemeti, σD']},
{p:30,q:'Goodman, Soderberg ve Gerber kriterlerine göre güvenlik katsayılarını bulunuz.',tool:'yorulma',v,a:['Güvenlik katsayısı (Goodman), n','Soderberg, n','Gerber, n'],draw:1},
{p:20,q:'Akma kontrolünü yaparak parçanın güvenli olup olmadığını yorumlayınız.',tool:'yorulma',v,a:['Akma güvenliği, n_ak'],txt:(V,R)=>{const ng=kv(R[2],'Güvenlik katsayısı (Goodman), n'),ny=kv(R[3],'Akma güvenliği, n_ak');return `Goodman n = ${fmt(ng,2)}, akma n = ${fmt(ny,2)} → ${Math.min(ng,ny)>=1.5?'parça güvenlidir':Math.min(ng,ny)>=1?'parça sınırda güvenlidir; güvenlik payı düşük':'parça güvenli değildir'}.`}}]})()});

/* ===== TERMODİNAMİK ===== */
ytu('cevrim',{t:'Birleşik gaz–buhar çevrimi',sure:90,
base:{ma:14,rp:12,T3:1350,eg:.84,P5:10},
dig:{cols:[['rp','r_p',[8,9,10,11,12,13,14,15,16,17]],['T3','T₃ [K]',[1150,1200,1250,1300,1350,1400,1450,1500,1550,1600]],['eg','η_GT',[.80,.81,.82,.83,.84,.85,.86,.87,.88,.89]],['P5','P_buhar [MPa]',[6,7,8,9,10,11,12,13,14,15]]]},
qf:V=>`Bir birleşik çevrim santralinin gaz türbini kısmında hava kompresöre 100 kPa ve 293 K’de ${V.ma} kg/s debiyle girmekte, basınç oranı r_p = ${V.rp}, türbin giriş sıcaklığı T₃ = ${V.T3} K’dir. Kompresörün izentropik verimi %90, gaz türbininin η_GT = %${Math.round(V.eg*100)}’dir. Türbinden çıkan gazlar bir ısı değiştiricide buharı ısıtıp 410 K’de bacaya atılmaktadır. Buhar türbine ${V.P5} MPa ve 450 °C’de girer, 20 kPa’da yoğuşturulur; buhar türbininin izentropik verimi %88, pompa izentropiktir. Kondenserde 7 °C’de giren ve 35 °C’de çıkan nehir suyu kullanılmaktadır. Hava için soğuk hava standardı (cp = 1,005 kJ/kg·K, k = 1,4) geçerlidir.`,
fig:(V,T)=>{const B=(x,y,w,h,t)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(x+w/2,y+h/2+5,t,'middle',1);return B(20,30,80,40,'Komp.')+B(130,10,90,40,'Yanma')+B(250,30,80,40,'Gaz T.')+B(250,120,110,40,'Isı değişt.')+B(470,120,80,40,'Buhar T.')+B(470,200,80,36,'Kondenser')+B(360,200,60,36,'Pompa')+['M100 50 H130','M220 30 H250','M290 70 V120','M280 160 V240','M360 140 H470','M510 160 V200','M470 218 H420','M360 218 H335 V160'].map(d=>yFl(d)).join('')+T(60,90,'293 K')+T(175,64,`T₃ = ${V.T3} K`)+T(290,250,'410 K → baca','start')+T(560,110,`${V.P5} MPa, 450 °C`,'end')+T(580,230,'20 kPa','start')},
giv:V=>[['Hava debisi','ṁ_a',V.ma,'kg/s'],['Basınç oranı','r_p',V.rp,''],['Gaz türbini girişi','T₃',V.T3,'K'],['Verimler','η_k / η_GT',`0,90 / ${num_(V.eg)}`,''],['Baca sıcaklığı','',410,'K'],['Buhar türbini girişi','',`${V.P5} MPa, 450 °C`,''],['Kondenser','',20,'kPa'],['Soğutma suyu','','7 → 35 °C','']],
parts:[
{p:20,q:'Gaz türbini çevriminin net işini ve türbin çıkış sıcaklığını bulunuz.',tool:'cevrim',v:V=>({cyc:'Brayton',T1:293,P1:100,rp:V.rp,T3:V.T3,etc:.9,ett:V.eg,k:1.4,cp:1.005}),a:['Net iş, w_net','Kompresör işi','Türbin işi'],draw:1,mode:'T–s',txt:(V,R)=>`Gaz türbini çıkış sıcaklığı T₄ = ${fmt(R[0].raw.S[3].T,1)} K; kompresör çıkışı T₂ = ${fmt(R[0].raw.S[1].T,1)} K.`},
{p:20,q:'Buhar çevriminde durum noktalarını ve 1 kg buhar başına net işi bulunuz.',tool:'rankine',v:V=>({Ph:V.P5*1000,T3:450,Pl:20,rh:'Yok',ett:.88,etp:1,Wt:1}),a:['Net iş, w_net','Verilen ısı, q_giren','Atılan ısı, q_çıkan','Türbin çıkış kuruluğu'],draw:1},
{p:20,q:'Isı değiştiricideki enerji dengesinden buhar debisini bulunuz.',calc:(V,R)=>{const T4=R[0].raw.S[3].T,st=R[1].raw.st,h2=st[1].h,h3=st[2].h,Qg=V.ma*1.005*(T4-410),ms=Qg/(h3-h2);return {steps:[`Gazların verdiği ısı: Q̇ = ṁ_a·cp·(T₄ − T_baca) = ${V.ma}·1,005·(${fmt(T4,1)} − 410) = ${fmt(Qg,1)} kW`,`Buharın aldığı ısı: Q̇ = ṁ_b·(h₃ − h₂) = ṁ_b·(${fmt(h3,2)} − ${fmt(h2,2)})`,`Buhar debisi: ṁ_b = ${fmt(Qg,1)}/${fmt(h3-h2,2)} = ${fmt(ms,3)} kg/s`],kpis:[['Buhar debisi, ṁ_b',ms,'kg/s',3],['Isı değiştiricide aktarılan ısı',Qg,'kW',1]],ms}},a:['Buhar debisi, ṁ_b','Isı değiştiricide aktarılan ısı']},
{p:20,q:'Birleşik çevrimin net gücünü ve ısıl verimini bulunuz.',calc:(V,R)=>{const wg=kv(R[0],'Net iş, w_net'),ws=kv(R[1],'Net iş, w_net'),ms=R[2].ms,T2=R[0].raw.S[1].T,Wg=V.ma*wg,Ws=ms*ws,Qin=V.ma*1.005*(V.T3-T2),eta=(Wg+Ws)/Qin;return {steps:[`Gaz türbini net gücü: Ẇ_g = ṁ_a·w_net,g = ${V.ma}·${fmt(wg,1)} = ${fmt(Wg,1)} kW`,`Buhar türbini net gücü: Ẇ_b = ṁ_b·w_net,b = ${fmt(ms,3)}·${fmt(ws,1)} = ${fmt(Ws,1)} kW`,`Toplam net güç: Ẇ = ${fmt(Wg+Ws,1)} kW`,`Yanma odasında verilen ısı: Q̇_giren = ṁ_a·cp·(T₃ − T₂) = ${V.ma}·1,005·(${V.T3} − ${fmt(T2,1)}) = ${fmt(Qin,1)} kW`,`Isıl verim: η = Ẇ/Q̇_giren = ${fmt(eta,4)}`],kpis:[['Toplam net güç',(Wg+Ws)/1000,'MW',3],['Gaz türbini net gücü',Wg/1000,'MW',3],['Buhar türbini net gücü',Ws/1000,'MW',3],['Birleşik çevrim verimi',eta*100,'%',2]]}},a:['Toplam net güç','Gaz türbini net gücü','Buhar türbini net gücü','Birleşik çevrim verimi']},
{p:20,q:'Kondenserde gerekli soğutma suyu debisini bulunuz.',calc:(V,R)=>{const qo=kv(R[1],'Atılan ısı, q_çıkan'),ms=R[2].ms,Q=ms*qo,mw=Q/(4.18*28);return {steps:[`Kondenserde atılan ısı: Q̇_çıkan = ṁ_b·q_çıkan = ${fmt(ms,3)}·${fmt(qo,1)} = ${fmt(Q,1)} kW`,`Soğutma suyu: ṁ_su = Q̇/(cp·ΔT) = ${fmt(Q,1)}/(4,18·28) = ${fmt(mw,2)} kg/s`],kpis:[['Soğutma suyu debisi',mw,'kg/s',2],['Kondenserde atılan ısı',Q,'kW',1]]}},a:['Soğutma suyu debisi','Kondenserde atılan ısı']}]});

ytu('psiko',{t:'Nemli hava: özellikler ve yoğuşma kontrolü',sure:45,
base:{T:30,phi:65},
dig:{cols:[['T','T [°C]',[26,27,28,29,30,31,32,33,34,35]],['phi','φ [%]',[80,75,70,68,65,60,58,55,50,45]]]},
qf:V=>`Bir tesiste hava ${V.T} °C sıcaklıkta ve %${V.phi} bağıl nemdedir (P = 101,325 kPa). Ortamdan 18 °C’de soğuk su taşıyan yalıtımsız bir boru geçmektedir.`,
giv:V=>[['Kuru termometre sıcaklığı','T',V.T,'°C'],['Bağıl nem','φ',`%${V.phi}`,''],['Basınç','P','101,325','kPa'],['Boru yüzey sıcaklığı','',18,'°C']],
parts:[
{p:30,q:'Havanın özgül nemini, entalpisini ve çiy noktasını bulunuz.',tool:'psiko',v:V=>({T:V.T,phi:V.phi,P:101.325}),a:['Özgül nem, ω','Entalpi, h','Çiy noktası sıcaklığı, T_çn','Buhar kısmi basıncı, P_v']},
{p:25,q:'Yaş termometre sıcaklığını ve özgül hacmi bulunuz.',tool:'psiko',v:V=>({T:V.T,phi:V.phi,P:101.325}),a:['Yaş termometre sıcaklığı, T_yt','Özgül hacim, v'],draw:1},
{p:20,q:'Soğuk su borusunun yüzeyinde yoğuşma olup olmayacağını belirleyiniz.',calc:(V,R)=>{const td=kv(R[0],'Çiy noktası sıcaklığı, T_çn');return {steps:[`Çiy noktası T_çn = ${fmt(td,2)} °C ; boru yüzeyi 18 °C`,td>18?`Boru yüzeyi çiy noktasının altında (18 < ${fmt(td,2)}) → yoğuşma olur`:`Boru yüzeyi çiy noktasının üstünde (18 > ${fmt(td,2)}) → yoğuşma olmaz`],kpis:[['Çiy noktası ile boru yüzeyi farkı',td-18,'K',2]]}},a:['Çiy noktası ile boru yüzeyi farkı']},
{p:25,q:'Hava, özgül nemi değişmeden 22 °C’ye soğutulursa bağıl nemi ne olur?',calc:(V,R)=>{const Pv=kv(R[0],'Buhar kısmi basıncı, P_v'),Ps=psat(295.15)*1000,ph=Pv/Ps;return {steps:[`ω sabit → P_v sabit = ${fmt(Pv,4)} kPa`,`22 °C’de doyma basıncı P_d = ${fmt(Ps,4)} kPa`,`Yeni bağıl nem: φ₂ = P_v/P_d = ${fmt(ph*100,1)} %${ph>1?' → 100 %’ü aştığı için hava doymuş olur ve nem yoğuşur':''}`],kpis:[['Yeni bağıl nem, φ₂',Math.min(ph,1)*100,'%',1]]}},a:['Yeni bağıl nem, φ₂']}]});

/* ===== ISI TRANSFERİ ===== */
ytu('isiuretim',{t:'Isı üretimli düzlem duvar',sure:30,
base:{L:80,g:400,k:30,Ti:80,h:600},
dig:{cols:[['L','L [mm]',[60,65,70,75,80,85,90,95,100,105]],['g','ė [kW/m³]',[200,250,300,350,400,450,500,550,600,650]]]},
qf:V=>`Kalınlığı L = ${V.L} mm, ısıl iletkenliği k = ${V.k} W/m·K olan düzlem bir duvarda ė = ${V.g} kW/m³ düzgün hacimsel ısı üretimi vardır. Duvarın bir yüzü yalıtılmıştır; diğer yüzü T∞ = ${V.Ti} °C sıcaklığındaki bir akışkanla h = ${V.h} W/m²·K taşınım katsayısıyla temas hâlindedir.`,
fig:(V,T)=>`<rect x="220" y="30" width="140" height="190" fill="var(--l2)" stroke="var(--hot)" stroke-width="2"/><rect x="204" y="30" width="16" height="190" fill="var(--mut)"/>`+T(212,24,'yalıtım','middle')+T(290,130,`ė = ${V.g} kW/m³`,'middle',1)+T(290,150,`k = ${V.k} W/m·K`)+T(290,247,`L = ${V.L} mm`)+T(440,100,`T∞ = ${V.Ti} °C`,'start',1)+T(440,126,`h = ${V.h} W/m²K`,'start')+[110,150,190].map(y=>yAr(365,y,425,y)).join('')+T(395,215,'q (taşınım)')+T(130,130,'q = 0','middle',1)+T(130,150,'(yalıtılmış yüz)')+yDim(220,230,360,230,''),
giv:V=>[['Kalınlık','L',V.L,'mm'],['Isı üretimi','ė',V.g,'kW/m³'],['Isıl iletkenlik','k',V.k,'W/m·K'],['Akışkan','T∞, h',`${V.Ti} °C; ${V.h} W/m²K`,'']],
parts:(()=>{const v=V=>({geo:'Düzlem duvar (bir yüzü yalıtılmış)',L:V.L,x:V.L/2,g:V.g*1000,k:V.k,bc:'Ortam sıcaklığı ve h verili',Ti:V.Ti,h:V.h});return [
{p:30,q:'Duvarın akışkan tarafındaki yüzey sıcaklığını bulunuz.',tool:'isiuretim',v,a:['Yüzey sıcaklığı, T_s','Yüzey ısı akısı, q″_s']},
{p:40,q:'Duvardaki en yüksek sıcaklığı ve yerini bulunuz.',tool:'isiuretim',v,a:['En yüksek sıcaklık, T_max','Sıcaklık farkı, T_max − T_s'],txt:'En yüksek sıcaklık yalıtılmış yüzde oluşur; bu yüzde ısı akısı sıfırdır (simetri düzlemi gibi davranır).'},
{p:30,q:'Duvarın orta düzlemindeki sıcaklığı bulup sıcaklık dağılımını çiziniz.',tool:'isiuretim',v,a:V=>[`Sıcaklık (x = ${nn(V.L/2)} mm)`],draw:1}]})()});

ytu('duvar',{t:'Küresel kabın yalıtımı ve kritik yarıçap',sure:40,
base:{r1:120,t1:20,t2:15,k2:.045,Ti:220,hi:150,To:22,ho:25},
dig:{cols:[['t2','Yalıtım kalınlığı [mm]',[5,8,10,12,15,18,20,25,30,40]],['k2','k_yalıtım [W/m·K]',[.035,.038,.04,.042,.045,.048,.05,.055,.06,.065]]]},
qf:V=>`İç yarıçapı r₁ = ${V.r1} mm, et kalınlığı ${V.t1} mm olan alüminyum (k = 237 W/m·K) küresel bir kabın içinde T∞,i = ${V.Ti} °C sıcaklığında bir akışkan bulunmaktadır (h_i = ${V.hi} W/m²·K). Kabın dış yüzeyi ${V.t2} mm kalınlığında, ısıl iletkenliği ${num_(V.k2)} W/m·K olan bir yalıtımla kaplanmıştır. Kap, T∞,o = ${V.To} °C’deki havada bulunmaktadır (h_o = ${V.ho} W/m²·K).`,
fig:(V,T)=>`<circle cx="220" cy="130" r="105" fill="var(--zone)" stroke="var(--mut)" stroke-width="2"/><circle cx="220" cy="130" r="85" fill="var(--l1)" stroke="var(--co)" stroke-width="3"/><circle cx="220" cy="130" r="72" fill="var(--l2)" stroke="var(--co)"/>`+T(220,134,`T∞,i = ${V.Ti} °C`,'middle',1)+T(220,154,`h_i = ${V.hi}`)+yAr(270,80,312,38)+T(316,36,'q','start',1)+T(380,60,`r₁ = ${V.r1} mm`,'start')+T(380,84,`alüminyum ${V.t1} mm (k = 237)`,'start')+T(380,108,`yalıtım ${V.t2} mm (k = ${num_(V.k2)})`,'start')+T(380,150,`T∞,o = ${V.To} °C`,'start',1)+T(380,174,`h_o = ${V.ho} W/m²K`,'start'),
giv:V=>[['İç yarıçap','r₁',V.r1,'mm'],['Alüminyum','t, k',`${V.t1} mm; 237`,'W/m·K'],['Yalıtım','t, k',`${V.t2} mm; ${num_(V.k2)}`,'W/m·K'],['İç akışkan','T, h',`${V.Ti} °C; ${V.hi}`,'W/m²K'],['Dış hava','T, h',`${V.To} °C; ${V.ho}`,'W/m²K']],
parts:(()=>{const v=V=>({geo:'Küre',r1:V.r1,nl:'2',t1:V.t1,k1:237,t2:V.t2,k2:V.k2,Ti:V.Ti,hi:V.hi,To:V.To,ho:V.ho});return [
{p:25,q:'Isıl direnç devresini kurup toplam ısıl direnci bulunuz.',tool:'duvar',v,a:['Toplam ısıl direnç']},
{p:25,q:'Kaptan olan ısı kaybını bulunuz.',tool:'duvar',v,a:['Isı kaybı']},
{p:25,q:'Kabın iç yüzey ve yalıtımın dış yüzey sıcaklıklarını bulunuz.',tool:'duvar',v,a:['İç yüzey sıcaklığı','1-2. katman ara yüzeyi','Dış yüzey sıcaklığı']},
{p:25,q:'Kritik yalıtım yarıçapını bulup yalıtımın ısı kaybını azaltıp azaltmadığını yorumlayınız.',tool:'duvar',v,a:['Kritik yalıtım yarıçapı'],txt:V=>{const rc=2*V.k2/V.ho*1000,ro=V.r1+V.t1+V.t2;return `Küre için r_kr = 2k/h_o = ${fmt(rc,1)} mm; dış yarıçap ${ro} mm ${ro>rc?'kritik yarıçaptan büyük olduğu için yalıtım ısı kaybını azaltır':'kritik yarıçaptan küçük olduğu için yalıtım ısı kaybını artırır'}.`}}]})()});

ytu('duvar',{t:'Buzdolabı duvarında yoğuşmayı önleyen yalıtım kalınlığı',sure:40,
base:{phi:80,ti:3},
dig:{cols:[['phi','Mutfak φ [%]',[72,74,76,78,80,82,84,86,88,90]]]},
qf:V=>`Bir buzdolabının duvarı, 1 mm kalınlığında iki çelik sac (k = 15 W/m·K) arasına cam yünü (k = 0,035 W/m·K) yerleştirilerek yapılmıştır. Buzdolabının içi 3 °C’de tutulmakta, iç yüzeyde taşınım katsayısı 4 W/m²·K’dir. Mutfak havası 25 °C sıcaklıkta ve %${V.phi} bağıl nemde, dış yüzeyde taşınım katsayısı 9 W/m²·K’dir. Başlangıçta ${V.ti} mm cam yünü kullanılmıştır.`,
fig:(V,T)=>`<rect x="250" y="30" width="10" height="190" fill="var(--mut)"/><rect x="260" y="30" width="80" height="190" fill="var(--l2)"/><rect x="340" y="30" width="10" height="190" fill="var(--mut)"/>`+T(300,130,'cam yünü','middle',1)+T(300,150,'k = 0,035')+T(150,110,'Buzdolabı içi','middle',1)+T(150,134,'3 °C, h = 4')+T(470,110,'Mutfak','middle',1)+T(470,134,`25 °C, %${V.phi}`)+T(470,158,'h = 9 W/m²K')+yAr(420,196,180,196)+T(430,200,'q (ısı kazancı)','start')+T(255,240,'çelik 1 mm','end')+T(345,240,'çelik 1 mm','start'),
giv:V=>[['Çelik saclar','t, k','2 × 1 mm; 15','W/m·K'],['Cam yünü','k','0,035','W/m·K'],['İç ortam','T, h','3 °C; 4','W/m²K'],['Mutfak','T, φ, h',`25 °C; %${V.phi}; 9`,'W/m²K'],['Başlangıç yalıtım kalınlığı','',V.ti,'mm']],
parts:[
{p:25,q:'Mutfak havasının çiy noktası sıcaklığını bulunuz.',tool:'psiko',v:V=>({T:25,phi:V.phi,P:101.325}),a:['Çiy noktası sıcaklığı, T_çn']},
{p:35,q:'Başlangıçtaki yalıtımla duvarın mutfak tarafındaki yüzey sıcaklığını bulup yoğuşma olup olmadığını belirleyiniz.',tool:'duvar',v:V=>({geo:'Düzlem duvar',Aw:1,nl:'3',t1:1,k1:15,t2:V.ti,k2:.035,t3:1,k3:15,Ti:25,hi:9,To:3,ho:4}),a:['İç yüzey sıcaklığı','Isı akısı, q/A'],txt:(V,R)=>{const ts=kv(R[1],'İç yüzey sıcaklığı'),td=kv(R[0],'Çiy noktası sıcaklığı, T_çn');return `Mutfak tarafı yüzey sıcaklığı ${fmt(ts,2)} °C, çiy noktası ${fmt(td,2)} °C → ${ts<td?'yüzey çiy noktasının altında, yoğuşma olur':'yüzey çiy noktasının üstünde, yoğuşma olmaz'}. (Araçta “iç” taraf mutfak olarak alınmıştır.)`}},
{p:40,q:'Dış yüzeyde yoğuşmayı önlemek için gereken en küçük cam yünü kalınlığını bulunuz.',calc:(V,R)=>{const td=kv(R[0],'Çiy noktası sıcaklığı, T_çn'),q=9*(25-td),Rt=(25-3)/q,Rk=Rt-1/9-1/4-2*.001/15,t=Rk*.035*1000;return {steps:[`Yoğuşma sınırında mutfak tarafı yüzey sıcaklığı çiy noktasına eşittir: T_s = ${fmt(td,2)} °C`,`Bu durumda ısı akısı: q″ = h_dış·(T_mutfak − T_s) = 9·(25 − ${fmt(td,2)}) = ${fmt(q,3)} W/m²`,`Gereken toplam direnç: R″_top = (25 − 3)/q″ = ${fmt(Rt,4)} m²K/W`,`Cam yünü direnci: R″_cy = R″_top − 1/9 − 1/4 − 2·0,001/15 = ${fmt(Rk,4)} m²K/W`,`Kalınlık: t = R″_cy·k = ${fmt(Rk,4)}·0,035 = ${fmt(t/1000,5)} m = ${fmt(t,2)} mm`],kpis:[['En küçük cam yünü kalınlığı',t,'mm',2],['Sınırdaki ısı akısı',q,'W/m²',3]]}},a:['En küçük cam yünü kalınlığı','Sınırdaki ısı akısı']}]});

/* ===== AKIŞKANLAR ===== */
ytu('kapak',{t:'İki sıvıyı ayıran menteşeli kapak',sure:30,
base:{H:3.6,b:1.8,rf:720},
dig:{cols:[['rf','ρ_yakıt [kg/m³]',[680,700,720,740,760,780,800,820,840,860]],['b','b [m]',[1.2,1.4,1.6,1.8,2.0,2.2,2.4,2.6,2.8,3.0]]]},
qf:V=>`Açık bir tankın sağ tarafı ${num_(V.H)} m yüksekliğe kadar yoğunluğu ${V.rf} kg/m³ olan yakıtla, sol tarafı ise suyla (1000 kg/m³) doludur. İki sıvıyı ${num_(V.H)} m yüksekliğinde ve ${num_(V.b)} m genişliğinde dikdörtgen bir kapak ayırmaktadır. Kapak alt kenarından menteşelidir; su tarafında üst kenarda bir durdurucu vardır.`,
fig:(V,T)=>`<rect x="296" y="40" width="12" height="190" fill="var(--co)"/><circle cx="302" cy="230" r="7" fill="var(--hot)"/><rect x="100" y="80" width="196" height="150" fill="var(--l1)" fill-opacity=".7"/><rect x="308" y="40" width="200" height="190" fill="var(--l2)" fill-opacity=".7"/><rect x="284" y="36" width="12" height="10" fill="var(--ink)"/>`+T(200,160,'Su','middle',1)+T(200,180,'h = ?')+T(408,140,'Yakıt','middle',1)+T(408,160,`ρ = ${V.rf} kg/m³`)+T(520,140,`${num_(V.H)} m`,'start')+T(270,30,'durdurucu','end')+[0,1,2,3].map(i=>{const y=100+i*40,lw=8+(y-80)/150*60;return yAr(296-lw,y,294,y,'var(--co)',2)}).join('')+[0,1,2,3,4].map(i=>{const y=60+i*40,lw=8+(y-40)/190*70;return yAr(310+lw,y,312,y,'var(--hot)',2)}).join('')+T(316,247,'menteşe','start')+`<line x1="80" x2="530" y1="230" y2="230" stroke="var(--ink)" stroke-width="2"/>`,
giv:V=>[['Kapak','H × b',`${num_(V.H)} × ${num_(V.b)}`,'m'],['Yakıt','ρ, h',`${V.rf} kg/m³; ${num_(V.H)} m`,''],['Su','ρ',1000,'kg/m³']],
parts:[
{p:50,q:'Kapağın açılmaya başladığı su yüksekliğini (h) bulunuz.',tool:'kapak',v:V=>({H:V.H,b:V.b,r1:1000,h1:1,r2:V.rf,h2:V.H,mod:'Açılma derinliğini bul (sol sıvı)'}),a:['Kapağın açıldığı sol derinlik, h₁'],draw:1},
{p:30,q:'Bu durumda kapağa her iki taraftan etkiyen kuvvetleri ve etki noktalarını bulunuz.',tool:'kapak',v:V=>({H:V.H,b:V.b,r1:1000,h1:1,r2:V.rf,h2:V.H,mod:'Açılma derinliğini bul (sol sıvı)'}),a:['Sol kuvvet, F₁','F₁ etki noktası (tabandan)','Sağ kuvvet, F₂','F₂ etki noktası (tabandan)']},
{p:20,q:'Su yüksekliği 3 m iken menteşeye göre net momenti bulup kapağın durumunu belirleyiniz.',tool:'kapak',v:V=>({H:V.H,b:V.b,r1:1000,h1:3,r2:V.rf,h2:V.H,mod:'Kuvvet ve moment'}),a:['Net moment (alt menteşe, sol → sağ)'],txt:(V,R)=>{const m=kv(R[2],'Net moment (alt menteşe, sol → sağ)');return m>0?'Su momenti büyük: kapak yakıt tarafına doğru açılır.':'Yakıt momenti büyük: kapak su tarafındaki durdurucuya dayanır, kapalı kalır.'}}]});

ytu('dirsek',{t:'Düşey dirseği sabitleyen kuvvet',sure:30,
base:{md:32,D:9,dz:.35,W:45},
dig:{cols:[['md','ṁ [kg/s]',[24,26,28,30,32,34,36,38,40,42]],['D','D [cm]',[8,8.5,9,9.5,10,10.5,11,11.5,12,12.5]]]},
qf:V=>`Yatay bir borudan ${V.md} kg/s debiyle akan su, 90°’lik bir dirsekle yukarı yönlendirilip atmosfere boşaltılmaktadır. Dirseğin çapı ${num_(V.D)} cm’dir (giriş ve çıkış aynı). Dirsek çıkışı girişinden ${num_(V.dz)} m yüksektedir; dirsek ve içindeki suyun toplam ağırlığı ${V.W} N’dur. Sürtünme ihmal edilecek, β = 1 ve ρ = 1000 kg/m³ alınacaktır.`,
fig:(V,T)=>`<path d="M80 180 H300 A40 40 0 0 0 340 140 V40" fill="none" stroke="var(--l1)" stroke-width="34"/><path d="M80 180 H300 A40 40 0 0 0 340 140 V40" fill="none" stroke="var(--co)" stroke-width="2" stroke-dasharray="6 4"/>`+yAr(150,180,220,180,'var(--co)')+yAr(340,110,340,60,'var(--co)')+yAr(240,120,240,160,'var(--ink)')+T(248,130,'W','start',1)+T(110,165,'1','middle',1)+T(370,60,'2 (atmosfer)','start',1)+T(120,215,`ṁ = ${V.md} kg/s, D = ${num_(V.D)} cm`,'start')+T(440,150,`z₂ − z₁ = ${num_(V.dz)} m`,'start')+T(440,175,`W = ${V.W} N`,'start'),
giv:V=>[['Kütlesel debi','ṁ',V.md,'kg/s'],['Dirsek çapı','D',num_(V.D),'cm'],['Yükseklik farkı','Δz',num_(V.dz),'m'],['Ağırlık','W',V.W,'N'],['Çıkış','P₂',0,'kPa (gösterge)']],
parts:(()=>{const v=V=>({md:V.md,rho:1000,D1:V.D,D2:V.D,th:90,dz:V.dz,Wt:V.W,P2:0,bt:1});return [
{p:40,q:'Dirsek girişindeki gösterge basıncını bulunuz.',tool:'dirsek',v,a:['Giriş hızı, V₁','Giriş gösterge basıncı, P₁']},
{p:60,q:'Dirseği yerinde tutmak için gereken kuvveti (bileşenleri ve bileşkesi) bulunuz.',tool:'dirsek',v,a:['Yatay bileşen, F_Rx','Düşey bileşen, F_Rz','Sabitleme kuvveti, F_R'],draw:1}]})()});

ytu('boru',{t:'İki hazne arasında pompa gücü',sure:30,
base:{Q:.26,D:.2,L:160,f:.021,dz:55},
dig:{cols:[['Q','Q [m³/s]',[.18,.2,.22,.24,.26,.28,.3,.32,.34,.36]],['dz','Δz [m]',[40,45,50,55,60,65,70,75,80,85]]]},
qf:V=>`Bir pompa, suyu (ρ = 1000 kg/m³) alt hazneden üst hazneye ${num_(V.Q)} m³/s debiyle basmaktadır; haznelerin serbest yüzeyleri arasındaki yükseklik farkı ${V.dz} m’dir. Dökme demir boru hattının toplam uzunluğu ${V.L} m, çapı ${num_(V.D)} m’dir. Hatta dört adet 90° dirsek (K = 0,9), bir sürgülü vana (K = 0,2), boru girişi (K = 0,5) ve boru çıkışı (K = 1) vardır. Sürtünme katsayısı f = ${num_(V.f)}, pompa verimi %75 alınacaktır.`,
fig:(V,T)=>`<rect x="40" y="170" width="120" height="60" fill="var(--l1)" stroke="var(--co)"/><rect x="460" y="30" width="140" height="60" fill="var(--l1)" stroke="var(--co)"/>`+yFl('M160 210 H240','var(--co)',6)+yFl('M276 210 H400 V60 H460','var(--co)',6)+`<circle cx="258" cy="210" r="18" fill="var(--bg)" stroke="var(--co)" stroke-width="3"/>`+T(258,215,'P','middle',1)+T(100,200,'alt hazne')+T(530,60,'üst hazne')+yDim(445,95,445,225,'',0,0)+T(452,160,`Δz = ${V.dz} m`,'start')+T(300,250,`L = ${V.L} m, D = ${num_(V.D)} m, f = ${num_(V.f)}`),
giv:V=>[['Debi','Q',num_(V.Q),'m³/s'],['Yükseklik farkı','Δz',V.dz,'m'],['Boru','L, D',`${V.L} m; ${num_(V.D)} m`,''],['Sürtünme katsayısı','f',num_(V.f),''],['Yerel kayıplar','','4×0,9 + 0,2 + 0,5 + 1',''],['Pompa verimi','η','0,75','']],
parts:[
{p:20,q:'Toplam yerel kayıp katsayısını bulunuz.',calc:()=>({steps:['ΣK = 4·K_dirsek + K_vana + K_giriş + K_çıkış = 4·0,9 + 0,2 + 0,5 + 1 = 5,3'],kpis:[['Toplam yerel kayıp katsayısı, ΣK',5.3,'',2]]}),a:['Toplam yerel kayıp katsayısı, ΣK']},
{p:40,q:'Boru hattındaki toplam yük kaybını bulunuz.',tool:'boru',v:V=>({Q:V.Q,D:V.D,L:V.L,mat:'Dökme demir',ek:'',rho:1000,mu:.001,fm:'Doğrudan gir',fv:V.f,K:5.3,dz:V.dz,eta:.75}),a:['Ortalama hız','Kayıp yüksekliği, hL']},
{p:40,q:'Pompanın sağlaması gereken yükü ve mil gücünü bulunuz.',tool:'boru',v:V=>({Q:V.Q,D:V.D,L:V.L,mat:'Dökme demir',ek:'',rho:1000,mu:.001,fm:'Doğrudan gir',fv:V.f,K:5.3,dz:V.dz,eta:.75}),a:['Pompa mil gücü'],txt:(V,R)=>`Haznelerin serbest yüzeylerinde hız ve gösterge basıncı sıfırdır; bu yüzden pompa yükü H_p = Δz + h_L = ${V.dz} + ${fmt(kv(R[1],'Kayıp yüksekliği, hL'),2)} = ${fmt(V.dz+kv(R[1],'Kayıp yüksekliği, hL'),2)} m olur (çıkış kaybı K = 1 ile hesaba katılmıştır).`}]});

/* ===== MUKAVEMET ===== */
ytu('bilesik',{t:'Ankastre L çubukta noktasal gerilmeler',sure:40,
base:{Do:30,Di:24,F:60,a:250,c:120,Sy:120},
dig:{cols:[['F','F [N]',[40,45,50,55,60,65,70,75,80,85]],['a','a [mm]',[200,210,220,230,240,250,260,270,280,290]]]},
qf:V=>`İnce cidarlı ABC borusu A’dan ankastredir; AB kolu x ekseni boyunca a = ${V.a} mm, BC kolu z ekseni boyunca c = ${V.c} mm uzunluğundadır. Borunun dış çapı ${V.Do} mm, iç çapı ${V.Di} mm’dir. C ucuna −y yönünde F = ${V.F} N kuvvet uygulanmaktadır. İnceleme A ankastresine yakın a–a kesitinde yapılacaktır; H noktası kesitin en üstünde, K noktası yan yüzeyde (tarafsız eksen üzerinde) bulunmaktadır. Malzemenin akma gerilmesi ${V.Sy} MPa’dır.`,
fig:(V,T)=>`<line x1="120" y1="150" x2="380" y2="150" stroke="var(--co)" stroke-width="14"/><line x1="380" y1="150" x2="470" y2="90" stroke="var(--co)" stroke-width="14"/><rect x="96" y="100" width="24" height="100" fill="var(--mut)"/>`+T(108,220,'A','middle',1)+T(380,180,'B','middle',1)+T(482,84,'C','start',1)+`<line x1="470" y1="40" x2="470" y2="80" stroke="var(--hot)" stroke-width="3"/><path d="M464 72 l6 10 l6 -10z" fill="var(--hot)"/>`+T(478,40,`F = ${V.F} N`,'start',1)+yDim(120,128,380,128,`a = ${V.a} mm`)+T(440,128,`c = ${V.c} mm`,'start')+`<line x1="150" y1="125" x2="150" y2="175" stroke="var(--ink)" stroke-dasharray="4 3"/>`+T(150,120,'a–a')+T(300,240,`D/d = ${V.Do}/${V.Di} mm · σ_ak = ${V.Sy} MPa`),
giv:V=>[['Boru çapları','D / d',`${V.Do} / ${V.Di}`,'mm'],['Kol uzunlukları','a, c',`${V.a}; ${V.c}`,'mm'],['Kuvvet','F',V.F,'N'],['Akma gerilmesi','σ_ak',V.Sy,'MPa']],
parts:[
{p:25,q:'a–a kesitindeki iç kuvvetleri bulunuz.',calc:V=>{const M=V.F*V.a/1000,Tq=V.F*V.c/1000;return {steps:[`Kesitten C’ye konum vektörü r = (a, 0, c), kuvvet F = (0, −F, 0)`,`Moment: M = r × F = (c·F, 0, −a·F) → burulma T = c·F = ${V.c}·${V.F}/1000 = ${fmt(Tq,2)} N·m ; eğilme M = a·F = ${V.a}·${V.F}/1000 = ${fmt(M,2)} N·m`,`Kesme kuvveti V = F = ${V.F} N ; normal kuvvet N = 0`],kpis:[['Eğilme momenti, M',M,'N·m',2],['Burulma momenti, T',Tq,'N·m',2],['Kesme kuvveti, V',V.F,'N',1]]}},a:['Eğilme momenti, M','Burulma momenti, T','Kesme kuvveti, V']},
{p:25,q:'H noktasındaki gerilmeleri bulup asal gerilmeleri hesaplayınız.',tool:'bilesik',v:V=>({Do:V.Do,Di:V.Di,N:0,M:V.F*V.a/1000,T:V.F*V.c/1000,V:V.F,pt:'Eğilmenin en büyük olduğu nokta (çekme tarafı)',Sy:V.Sy}),a:['Normal gerilme, σ','Kayma gerilmesi, τ','Asal gerilme, σ₁','Asal gerilme, σ₂','En büyük kayma gerilmesi, τ_max'],draw:1},
{p:25,q:'K noktasındaki gerilmeleri ve en büyük kayma gerilmesini bulunuz.',tool:'bilesik',v:V=>({Do:V.Do,Di:V.Di,N:0,M:V.F*V.a/1000,T:V.F*V.c/1000,V:V.F,pt:'Tarafsız eksendeki nokta',Sy:V.Sy}),a:['Normal gerilme, σ','Kayma gerilmesi, τ','En büyük kayma gerilmesi, τ_max']},
{p:25,q:'H noktasında von Mises ve Tresca kriterlerine göre akma olup olmadığını belirleyiniz.',tool:'bilesik',v:V=>({Do:V.Do,Di:V.Di,N:0,M:V.F*V.a/1000,T:V.F*V.c/1000,V:V.F,pt:'Eğilmenin en büyük olduğu nokta (çekme tarafı)',Sy:V.Sy}),a:['von Mises eşdeğer gerilmesi','Tresca eşdeğer gerilmesi','Güvenlik (von Mises)','Güvenlik (Tresca)']}]});

ytu('mohr',{t:'Düzlem gerilme: asal gerilmeler ve akma',sure:30,
base:{sx:70,sy:-30,txy:45},
dig:{cols:[['sx','σx [MPa]',[40,50,60,70,80,-40,-50,90,100,30]],['sy','σy [MPa]',[-20,-30,10,-30,20,60,30,-10,0,-60]],['txy','τxy [MPa]',[30,35,-40,45,50,-25,40,-55,35,60]]]},
qf:V=>`Bir makine parçasındaki kritik noktada gerilmeler σx = ${V.sx} MPa, σy = ${V.sy} MPa ve τxy = ${V.txy} MPa olarak belirlenmiştir. Malzemenin akma gerilmesi 250 MPa’dır.`,
giv:V=>[['Normal gerilme','σx',V.sx,'MPa'],['Normal gerilme','σy',V.sy,'MPa'],['Kayma gerilmesi','τxy',V.txy,'MPa'],['Akma gerilmesi','σ_ak',250,'MPa']],
parts:(()=>{const v=th=>V=>({sx:V.sx,sy:V.sy,txy:V.txy,th,Re:250});return [
{p:30,q:'Mohr çemberini çizerek asal gerilmeleri ve asal açıyı bulunuz.',tool:'mohr',v:v(30),a:['En büyük asal gerilme, σ₁','En küçük asal gerilme, σ₂','Asal açı, θp'],draw:1},
{p:20,q:'Düzlem içi ve mutlak en büyük kayma gerilmelerini bulunuz.',tool:'mohr',v:v(30),a:['Düzlem içi en büyük kayma, τmax','Mutlak en büyük kayma, τ_mutlak']},
{p:25,q:'Eleman saat tersi yönde 30° döndürüldüğünde oluşan gerilmeleri bulunuz.',tool:'mohr',v:v(30),a:['σx′ (θ = 30°)','σy′ (θ = 30°)','τx′y′ (θ = 30°)']},
{p:25,q:'von Mises ve Tresca kriterlerine göre akma güvenliğini bulunuz.',tool:'mohr',v:v(30),a:['von Mises eşdeğer gerilmesi','Tresca eşdeğer gerilmesi','Akma güvenliği (von Mises)'],txt:(V,R)=>`Tresca güvenliği: n = 250/σ_eş,T = ${fmt(250/kv(R[3],'Tresca eşdeğer gerilmesi'),2)}.`}]})()});

/* ===== SOĞUTMA, AKIŞKANLAR 2, EKSANTRİK KAYNAK ===== */
const refrFig=(V,T,lab)=>{const B=(x,y,w,h,t)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(x+w/2,y+h/2+5,t,'middle',1);return B(230,20,180,40,'Kondenser')+B(230,190,180,40,'Evaporatör')+`<circle cx="470" cy="125" r="28" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(470,130,'K','middle',1)+`<path d="M170 110 l20 15 l-20 15 l20 -15z" fill="none" stroke="var(--co)" stroke-width="2"/>`+['M470 97 V40 H410','M230 40 H180 V110','M180 140 V210 H230','M410 210 H470 V153'].map(d=>yFl(d)).join('')+yAr(320,175,320,150,'var(--co)')+T(328,168,'Q̇_L','start')+yAr(320,65,320,90,'var(--hot)')+T(328,86,'Q̇_H','start')+yAr(530,125,500,125,'var(--ink)')+T(536,130,'Ẇ','start')+T(480,70,'2','start',1)+T(480,190,'1','start',1)+T(170,190,'4','end',1)+T(170,60,'3','end',1)+T(320,12,lab[0])+T(320,248,lab[1])+T(140,128,'vana','end')};
ytu('sogutma',{t:'İdeal soğutma çevrimi: COP ve ekserji analizi',sure:60,
base:{Te:-12,Tc:38,md:.08,T0:24,TL:-4},
dig:{cols:[['Te','T_e [°C]',[-20,-18,-16,-14,-12,-10,-8,-6,-4,-2]],['Tc','T_k [°C]',[30,32,34,36,38,40,42,44,46,48]]]},
qf:V=>`R-134a ile çalışan ideal bir buhar sıkıştırmalı soğutma çevriminde soğutucu akışkan evaporatörde T_e = ${V.Te} °C’de buharlaşmakta, kondenserde T_k = ${V.Tc} °C’de yoğuşmaktadır. Soğutucu akışkan debisi ${num_(V.md)} kg/s’dir. Soğutulan ortam ${V.TL} °C’de, çevre ${V.T0} °C’dedir.`,
fig:(V,T)=>refrFig(V,T,[`T_k = ${V.Tc} °C → çevre ${V.T0} °C`,`T_e = ${V.Te} °C ← soğutulan ortam ${V.TL} °C`]),
giv:V=>[['Evaporatör sıcaklığı','T_e',V.Te,'°C'],['Kondenser sıcaklığı','T_k',V.Tc,'°C'],['Debi','ṁ',num_(V.md),'kg/s'],['Soğutulan ortam','T_L',V.TL,'°C'],['Çevre','T₀',V.T0,'°C']],
parts:(()=>{const v=V=>({gir:'Sıcaklıklarla',Te:V.Te,Tc:V.Tc,sh:0,sc:0,ek:1,dm:'Kütlesel debi',md:V.md,T0:V.T0,TL:V.TL});return [
{p:25,q:'Çevrimin durum noktalarını bulup ln P–h diyagramını çiziniz.',tool:'sogutma',v,a:['Kompresör çıkış sıcaklığı, T₂','Kısılma sonrası kuruluk, x₄'],draw:1,mode:'ln P–h'},
{p:20,q:'Soğutma yükünü, kompresör gücünü ve kondenserde atılan ısıyı bulunuz.',tool:'sogutma',v,a:['Soğutma yükü, Q̇_L','Kompresör gücü, Ẇ_k','Kondenserde atılan ısı, Q̇_H']},
{p:15,q:'Soğutma makinesinin ve ısı pompası olarak kullanılırsa ısı pompasının COP’unu bulunuz.',tool:'sogutma',v,a:['Soğutma etkinlik katsayısı, COP_S','Isı pompası COP’u, COP_IP','Carnot COP’u (T_L, T₀)']},
{p:25,q:'Her elemandaki ekserji yıkımını bulunuz.',tool:'sogutma',v,a:['Ekserji yıkımı: kompresör','Ekserji yıkımı: kondenser','Ekserji yıkımı: kısılma vanası','Ekserji yıkımı: evaporatör','Toplam ekserji yıkımı']},
{p:15,q:'Çevrimin ikinci yasa verimini bulunuz.',tool:'sogutma',v,a:['İkinci yasa verimi, η_II'],txt:'İdeal çevrimde kompresördeki yıkım sıfırdır; kayıpların çoğu kısılma vanasında ve sonlu sıcaklık farkıyla ısı geçişinin olduğu ısı değiştiricilerindedir.'}]})()});

ytu('sogutma',{t:'Gerçek soğutma çevrimi: kızgınlık, aşırı soğutma ve kompresör verimi',sure:60,
base:{Pe:160,Pc:900,sh:5,sc:3,ek:.82,QL:12},
dig:{cols:[['Pe','P_e [kPa]',[120,140,160,180,200,220,240,140,160,180]],['Pc','P_k [kPa]',[800,800,900,900,1000,1000,1100,1200,1200,1400]],['QL','Q̇_L [kW]',[6,8,10,12,14,16,18,20,22,24]]]},
qf:V=>`R-134a ile çalışan bir soğutma makinesinde soğutucu akışkan kompresöre P_e = ${V.Pe} kPa basınçta ve ${V.sh} °C kızgın buhar olarak girmekte, P_k = ${V.Pc} kPa’ya sıkıştırılmaktadır. Kompresörün izentropik verimi %${Math.round(V.ek*100)}’dir. Kondenserden ${V.sc} °C aşırı soğutulmuş sıvı olarak çıkan akışkan kısılma vanasından geçerek evaporatöre girmektedir. Soğutma yükü ${V.QL} kW’tır.`,
fig:(V,T)=>refrFig(V,T,[`P_k = ${V.Pc} kPa, ${V.sc} K aşırı soğutma`,`P_e = ${V.Pe} kPa, ${V.sh} K kızgınlık · Q̇_L = ${V.QL} kW`]),
giv:V=>[['Evaporatör basıncı','P_e',V.Pe,'kPa'],['Kondenser basıncı','P_k',V.Pc,'kPa'],['Kızgınlık / aşırı soğutma','',`${V.sh} K / ${V.sc} K`,''],['Kompresör verimi','η_k',num_(V.ek),''],['Soğutma yükü','Q̇_L',V.QL,'kW']],
parts:(()=>{const v=V=>({gir:'Basınçlarla',Pe:V.Pe,Pc:V.Pc,sh:V.sh,sc:V.sc,ek:V.ek,dm:'Soğutma yükü',QL:V.QL,T0:25,TL:-5});return [
{p:30,q:'Durum noktalarının entalpi ve entropilerini bulup T–s diyagramını çiziniz.',tool:'sogutma',v,a:['Kompresör çıkış sıcaklığı, T₂','Kısılma sonrası kuruluk, x₄'],draw:1,mode:'T–s'},
{p:25,q:'Soğutucu akışkanın kütlesel debisini ve kompresör gücünü bulunuz.',tool:'sogutma',v,a:['Kütlesel debi, ṁ','Kompresör gücü, Ẇ_k']},
{p:20,q:'Çevrimin COP’unu bulunuz.',tool:'sogutma',v,a:['Soğutma etkinlik katsayısı, COP_S','Kondenserde atılan ısı, Q̇_H']},
{p:25,q:'Aynı basınçlar arasında ideal çevrimle karşılaştırıp COP’taki düşüşü bulunuz.',calc:(V,R)=>{const r=byIdT('sogutma').calc(Object.assign(tdef('sogutma'),{gir:'Basınçlarla',Pe:V.Pe,Pc:V.Pc,sh:0,sc:0,ek:1,dm:'Soğutma yükü',QL:V.QL,T0:25,TL:-5})),c0=r.main[1],c1=R[0].main[1];return {steps:[`İdeal çevrim (kızgınlık ve aşırı soğutma yok, η_k = 1): COP_ideal = ${fmt(c0,3)}`,`Gerçek çevrim: COP = ${fmt(c1,3)}`,`Düşüş: (COP_ideal − COP)/COP_ideal = ${fmt((c0-c1)/c0*100,1)} % (asıl neden kompresördeki tersinmezlik)`],kpis:[['İdeal çevrim COP’u',c0,'',3],['COP düşüşü',(c0-c1)/c0*100,'%',1]]}},a:['İdeal çevrim COP’u','COP düşüşü']}]})()});

ytu('sogutma',{t:'R-134a ile birleşik güç ve soğutma çevrimi',sure:90,
base:{Tb:75,Tk:42,Te:-12,TL:-6,T0:25},
dig:{cols:[['Tb','T_kazan [°C]',[65,68,70,72,75,78,80,82,85,88]],['Te','T_e [°C]',[-20,-18,-16,-14,-12,-10,-8,-6,-4,-2]]]},
qf:V=>`R-134a kullanan bir güç çevrimi ve bir soğutma çevrimi birlikte çalışmaktadır. ${V.Tb} °C’de doymuş buhar kazandan çıkmakta ve ideal türbinde kondenser basıncına genişletilmektedir. ${V.Te} °C’de doymuş buhar evaporatörden çıkmakta ve ideal kompresörde kondenser basıncına sıkıştırılmaktadır. Türbinin ürettiği gücün tamamı kompresörü çalıştırmaktadır. Türbin ve kompresörden çıkan akışkanlar karışarak kondensere girer; kondenserden ${V.Tk} °C’de doymuş sıvı olarak çıkan akışkan ikiye ayrılarak pompaya ve kısılma vanasına gider. Evaporatörün bağlı olduğu ortam ${V.TL} °C, çevre ${V.T0} °C’dir. Pompa işi ihmal edilmeyecektir.`,
fig:(V,T)=>{const B=(x,y,w,h,t)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(x+w/2,y+h/2+5,t,'middle',1);return B(40,110,70,40,'Kazan')+B(200,20,80,40,'Türbin')+B(360,20,80,40,'Komp.')+B(260,120,120,40,'Kondenser')+B(520,110,90,40,'Evaporatör')+B(130,200,70,34,'Pompa')+`<path d="M280 40 H360" stroke="var(--ink)" stroke-width="4"/>`+['M75 110 V40 H200','M240 60 V140 H260','M400 60 V140 H380','M320 160 V217 H200','M130 217 H75 V150','M320 217 H470 V130 H520','M565 110 V40 H440'].map(d=>yFl(d)).join('')+T(140,34,`${V.Tb} °C doymuş buhar`)+T(500,34,`${V.Te} °C doymuş buhar`)+T(330,250,`${V.Tk} °C doymuş sıvı`)},
giv:V=>[['Kazan çıkışı','',`${V.Tb} °C doymuş buhar`,''],['Evaporatör çıkışı','',`${V.Te} °C doymuş buhar`,''],['Kondenser çıkışı','',`${V.Tk} °C doymuş sıvı`,''],['Soğutulan ortam / çevre','T_L / T₀',`${V.TL} / ${V.T0}`,'°C']],
parts:[
{p:20,q:'Soğutma tarafının durum noktalarını bulunuz.',tool:'sogutma',v:V=>({gir:'Sıcaklıklarla',Te:V.Te,Tc:V.Tk,sh:0,sc:0,ek:1,dm:'Kütlesel debi',md:1,T0:V.T0,TL:V.TL}),a:['Kısılma sonrası kuruluk, x₄','Kompresör çıkış sıcaklığı, T₂'],draw:1,mode:'ln P–h'},
{p:25,q:'Güç çevriminin durum noktalarını bulup 1 kg akışkan başına türbin ve pompa işlerini hesaplayınız.',calc:V=>{const B=r134Sat(V.Tb),K=r134Sat(V.Tk),h6=B.hg,s6=B.sg,t7=r134P(K.P,'s',s6),wp=K.vf*(B.P-K.P),h5=K.hf+wp,wt=h6-t7.h;return {steps:[`Durum 6 (kazan çıkışı, ${V.Tb} °C doymuş buhar): P = ${fmt(B.P,1)} kPa ; h₆ = ${fmt(h6,2)} kJ/kg ; s₆ = ${fmt(s6,5)} kJ/kgK`,`Durum 7 (türbin çıkışı, P_k = ${fmt(K.P,1)} kPa, s₇ = s₆): ${t7.ph} → h₇ = ${fmt(t7.h,2)} kJ/kg`,`Türbin işi: w_t = h₆ − h₇ = ${fmt(wt,2)} kJ/kg`,`Durum 3 (kondenser çıkışı, ${V.Tk} °C doymuş sıvı): h₃ = ${fmt(K.hf,2)} kJ/kg ; v₃ = ${sig(K.vf,4)} m³/kg`,`Pompa işi: w_p = v₃(P_kazan − P_k) = ${sig(K.vf,4)}·(${fmt(B.P,1)} − ${fmt(K.P,1)}) = ${fmt(wp,3)} kJ/kg → h₅ = ${fmt(h5,2)} kJ/kg`],kpis:[['Türbin işi, w_t',wt,'kJ/kg',2],['Pompa işi, w_p',wp,'kJ/kg',3],['Kazanda verilen ısı, q_H',h6-h5,'kJ/kg',2]],wt,wp,qH:h6-h5}},a:['Türbin işi, w_t','Pompa işi, w_p','Kazanda verilen ısı, q_H']},
{p:20,q:'Güç çevrimindeki debinin soğutma çevrimindeki debiye oranını bulunuz.',calc:(V,R)=>{const w=R[0].raw.w,r=w/R[1].wt;return {steps:[`Türbin gücü = kompresör gücü: ṁ_g·w_t = ṁ_s·w_k`,`ṁ_g/ṁ_s = w_k/w_t = ${fmt(w,2)}/${fmt(R[1].wt,2)} = ${fmt(r,4)}`],kpis:[['Debi oranı, ṁ_güç/ṁ_soğutma',r,'',4]],r}},a:['Debi oranı, ṁ_güç/ṁ_soğutma']},
{p:15,q:'Sistemin performansını (Q̇_L/Q̇_H) bulunuz.',calc:(V,R)=>{const qL=R[0].raw.qL,pf=qL/(R[2].r*R[1].qH);return {steps:[`1 kg soğutucu akışkan başına: Q_L = q_L = ${fmt(qL,2)} kJ ; Q_H = (ṁ_g/ṁ_s)·q_H = ${fmt(R[2].r,4)}·${fmt(R[1].qH,2)} = ${fmt(R[2].r*R[1].qH,2)} kJ`,`Performans: Q̇_L/Q̇_H = ${fmt(pf,4)}`],kpis:[['Sistem performansı, Q̇_L/Q̇_H',pf,'',4]]}},a:['Sistem performansı, Q̇_L/Q̇_H']},
{p:20,q:'Evaporatördeki ekserji yıkımını 1 kg/s soğutucu akışkan debisi için bulunuz.',tool:'sogutma',v:V=>({gir:'Sıcaklıklarla',Te:V.Te,Tc:V.Tk,sh:0,sc:0,ek:1,dm:'Kütlesel debi',md:1,T0:V.T0,TL:V.TL}),a:['Ekserji yıkımı: evaporatör','Soğutma yükü, Q̇_L']}]});

ytu('akim',{t:'Hız alanı: süreklilik, dönümsüzlük ve hız potansiyeli',sure:40,
base:{x0:2,y0:1},
dig:{cols:[['x0','x [m]',[1,2,3,1,2,3,1,2,3,-1]],['y0','y [m]',[1,1,1,2,2,2,3,3,3,2]]]},
qf:V=>`Sıkıştırılamaz, iki boyutlu bir akış alanının hız bileşenleri u = x² − y² + 2x ve v = −2xy − 2y (m/s) ile verilmektedir. Akışkanın yoğunluğu 1000 kg/m³’tür ve viskoz etkiler ihmal edilecektir.`,
giv:V=>[['Hız bileşeni','u','x² − y² + 2x','m/s'],['Hız bileşeni','v','−2xy − 2y','m/s'],['İncelenen nokta','(x, y)',`(${V.x0}, ${V.y0})`,'m'],['Yoğunluk','ρ',1000,'kg/m³']],
parts:(()=>{const v=V=>({mod:'Hız bileşenleri (u, v)',ue:'x^2 - y^2 + 2*x',ve:'-2*x*y - 2*y',pe:'',x0:V.x0,y0:V.y0,rho:1000,Lp:3});return [
{p:25,q:'Akışın süreklilik denklemini sağladığını gösteriniz.',tool:'akim',v,a:['∂u/∂x','∂v/∂y','Süreklilik, ∂u/∂x + ∂v/∂y'],txt:'Analitik: ∂u/∂x = 2x + 2, ∂v/∂y = −2x − 2 → toplamları her noktada sıfırdır.'},
{p:25,q:'Akışın dönümsüz olduğunu gösterip hız potansiyelini bulunuz.',tool:'akim',v,a:['Girdap, ω_z = ∂v/∂x − ∂u/∂y','Hız potansiyeli, φ(x, y) − φ(0, 0)'],txt:V=>`Analitik: ∂v/∂x = −2y, ∂u/∂y = −2y → ω = 0. φ = ∫u dx = x³/3 − xy² + x² + f(y); ∂φ/∂y = −2xy + f′(y) = v → f′ = −2y → φ = x³/3 − xy² + x² − y² (+C). (${V.x0}, ${V.y0}) noktasında φ = ${fmt(V.x0**3/3-V.x0*V.y0**2+V.x0**2-V.y0**2,4)} m²/s.`},
{p:25,q:'Akım fonksiyonunu bulup akım çizgilerini çiziniz.',tool:'akim',v,a:['Hız bileşeni, u','Hız bileşeni, v'],draw:1,txt:'Analitik: u = ∂ψ/∂y → ψ = x²y − y³/3 + 2xy + g(x); v = −∂ψ/∂x = −2xy − 2y − g′(x) → g′ = 0 → ψ = x²y − y³/3 + 2xy (+C).'},
{p:25,q:'Verilen noktada ivmeyi ve basınç gradyanını bulunuz.',tool:'akim',v,a:['İvme, a_x','İvme, a_y','Basınç gradyanı, ∂P/∂x','Basınç gradyanı, ∂P/∂y']}]})()});

ytu('akim',{t:'Akım fonksiyonundan hız alanı ve basınç gradyanı',sure:40,
base:{c:3,x0:2,y0:2},
dig:{cols:[['c','c',[1,1.5,2,2.5,3,3.5,4,4.5,5,6]]]},
qf:V=>`İki boyutlu, viskoz olmayan ve sıkıştırılamaz bir akışın akım fonksiyonu ψ = ${num_(V.c)}·(x·y + x − y) (m²/s) ile verilmektedir (x, y metre). Akışkan sudur (ρ = 1000 kg/m³).`,
giv:V=>[['Akım fonksiyonu','ψ',`${num_(V.c)}(xy + x − y)`,'m²/s'],['İncelenen nokta','(x, y)',`(${V.x0}, ${V.y0})`,'m'],['Yoğunluk','ρ',1000,'kg/m³']],
parts:(()=>{const v=V=>({mod:'Akım fonksiyonu ψ',ue:'',ve:'',pe:`${V.c}*(x*y + x - y)`,x0:V.x0,y0:V.y0,rho:1000,Lp:3});return [
{p:25,q:'Hız bileşenlerini bulup süreklilik denkleminin sağlandığını gösteriniz.',tool:'akim',v,a:['Hız bileşeni, u','Hız bileşeni, v','Süreklilik, ∂u/∂x + ∂v/∂y'],txt:V=>`Analitik: u = ∂ψ/∂y = ${num_(V.c)}(x − 1), v = −∂ψ/∂x = −${num_(V.c)}(y + 1). Akım fonksiyonu tanımı gereği süreklilik her zaman sağlanır.`},
{p:25,q:'Akışın dönümsüz olup olmadığını belirleyip varsa hız potansiyelini bulunuz.',tool:'akim',v,a:['Girdap, ω_z = ∂v/∂x − ∂u/∂y','Hız potansiyeli, φ(x, y) − φ(0, 0)'],txt:V=>`Analitik: ∂v/∂x = 0, ∂u/∂y = 0 → ω = 0, akış dönümsüzdür. φ = ${num_(V.c)}(x²/2 − x − y²/2 − y) (+C).`},
{p:25,q:'Akım çizgilerini çiziniz.',tool:'akim',v,a:['Hız büyüklüğü, |V|'],draw:1},
{p:25,q:'Verilen noktada x ve y yönündeki basınç gradyanlarını bulunuz.',tool:'akim',v,a:['İvme, a_x','İvme, a_y','Basınç gradyanı, ∂P/∂x','Basınç gradyanı, ∂P/∂y'],txt:V=>`Analitik: a_x = u·∂u/∂x = ${num_(V.c)}²(x − 1), a_y = v·∂v/∂y = ${num_(V.c)}²(y + 1); ∂P/∂x = −ρa_x, ∂P/∂y = −ρa_y.`}]})()});

ytu('kaynakek',{t:'Manivela kolunun eksantrik yüklü köşe kaynağı',sure:40,
base:{F:45000,al:45,L:220,h:170,b:75,a:9,S:2.5},
dig:{cols:[['F','F [N]',[30000,35000,40000,45000,50000,55000,60000,65000,70000,75000]],['al','α [°]',[30,35,40,45,50,55,60,65,70,75]]]},
qf:V=>`Şekildeki manivela kolu bir duvara çevresi boyunca köşe kaynağıyla bağlanmıştır. Kolun ucuna, kol ekseniyle α = ${V.al}° açı yapan F = ${V.F} N’luk sabit bir kuvvet etkimektedir. Kolun kesiti h = ${V.h} mm yüksekliğinde, b = ${V.b} mm genişliğindedir; kuvvetin kaynak dikişi düzlemine uzaklığı L = ${V.L} mm’dir. Kaynak kalınlığı a = ${V.a} mm, kaynak kalitesi II. kalite, malzeme St 42 (Re ≈ 260 MPa) ve istenen emniyet katsayısı S = ${num_(V.S)}’tir.`,
fig:(V,T)=>{const t=V.al*Math.PI/180,ex=520,ey=125,x2=ex+70*Math.cos(t),y2=ey+70*Math.sin(t);return `<rect x="60" y="30" width="24" height="190" fill="var(--mut)"/><rect x="84" y="90" width="${ex-84}" height="70" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><path d="M84 90 l12 -12 v12z M84 160 l12 12 v-12z" fill="var(--hot)"/><line x1="${ex}" y1="${ey}" x2="${x2}" y2="${y2}" stroke="var(--hot)" stroke-width="3"/>`+yHd(x2,y2,t,'var(--hot)')+T(x2-4,y2+22,`F = ${V.F} N`,'end',1)+T(ex-20,ey-50,`α = ${V.al}°`,'end')+``+yDim(84,200,ex,200,'')+T(300,218,`L = ${V.L} mm`)+T(300,130,`h × b = ${V.h} × ${V.b} mm`,'middle',1)+T(100,70,`a = ${V.a} mm`,'start')},
giv:V=>[['Kuvvet ve açısı','F, α',`${V.F} N; ${V.al}°`,''],['Kol kesiti','h × b',`${V.h} × ${V.b}`,'mm'],['Moment kolu','L',V.L,'mm'],['Kaynak kalınlığı','a',V.a,'mm'],['Malzeme / kalite','','St 42 (Re ≈ 260 MPa), II. kalite',''],['Emniyet katsayısı','S',num_(V.S),'']],
parts:(()=>{const v=V=>({F:V.F,al:V.al,L:V.L,h:V.h,b:V.b,a:V.a,Re:260,kal:'II. kalite (v = 0,8)',S:V.S});return [
{p:30,q:'Kaynak dikişinde oluşan kayma gerilmesini (τ∥) hesaplayınız.',tool:'kaynakek',v,a:['Enine bileşen, F sin α','Kayma gerilmesi, τ∥']},
{p:40,q:'Kaynak dikişinde oluşan normal gerilmeyi (σ⊥) hesaplayınız.',tool:'kaynakek',v,a:['Normal bileşen, F cos α','Eğilme momenti, M','Kaynak mukavemet momenti, W_k','Toplam normal gerilme, σ⊥'],draw:1},
{p:30,q:'Kaynak dikişinin mukavemet kontrolünü yapınız. Emniyetli midir?',tool:'kaynakek',v,a:['Eşdeğer gerilme, σ_v','Emniyetli gerilme, σ_em','Emniyet oranı, σ_em/σ_v']}]})()});

/* Sınav tarzı sorular, 2. grup (sınav arşivindeki konu dağılımına göre, özgün değerlerle) */
const ycp=1.005,ycv=0.718,yk=1.4,yRa=0.287;
const yB=(T,x,y,w,h,t,f='var(--l1)',c='var(--co)')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${f}" stroke="${c}" stroke-width="2"/>`+T(x+w/2,y+h/2+5,t,'middle',1);
const ySat=P=>{const Ts=tsat(P),L=reg1(Ts,P),G=reg2(Ts,P);return {T:Ts-273.15,hf:L.h,hg:G.h,sf:L.s,sg:G.s,vf:L.v}};

/* ===== TERMODİNAMİK 2 ===== */
ytu('cevrim',{t:'Ara soğutmalı, ara ısıtmalı ve rejeneratörlü gaz türbini',sure:70,figH:262,
base:{r:3,T6:1300,etc:.85,ett:.88,eps:.75,W:20},
dig:{cols:[['r','Kademe basınç oranı r',[3,3.2,3.4,3.6,3.8,4,3.1,3.3,3.5,3.7]],['T6','Türbin giriş T [K]',[1200,1250,1300,1350,1400,1450,1500,1550,1600,1650]],['eps','Rejeneratör etkenliği ε',[.70,.72,.74,.76,.78,.80,.82,.84,.86,.88]]]},
qf:V=>`İki kademeli sıkıştırma ve iki kademeli genişleme yapılan bir gaz türbini çevriminde her kompresör ve türbin kademesinin basınç oranı ${num_(V.r)}’dir. Hava her iki kompresör kademesine 300 K’de, her iki türbin kademesine ${V.T6} K’de girmektedir. Kompresörlerin izentropik verimi %${V.etc*100}, türbinlerin izentropik verimi %${V.ett*100}, rejeneratörün etkenliği ${num_(V.eps)}’dir. Tesisin net gücü ${V.W} MW’tır. Oda sıcaklığında sabit özgül ısılar kullanınız (cp = 1,005 kJ/kg·K, k = 1,4).`,
fig:(V,T)=>yB(T,20,150,70,44,'K1')+yB(T,150,150,70,44,'K2')+yB(T,90,215,80,34,'Ara soğ.')+yB(T,270,30,110,40,'Rejeneratör')+yB(T,250,150,70,40,'Yanma')+yB(T,350,150,70,44,'T1')+yB(T,350,215,80,34,'Ara ısıt.')+yB(T,480,150,70,44,'T2')+yFl('M90 185 V232 H90')+yFl('M170 232 H185 V194')+yFl('M220 160 V50 H270')+yFl('M380 50 H285 V150')+yFl('M320 170 H350')+yFl('M420 185 V215')+yFl('M430 232 H515 V194')+yFl('M550 160 V20 H325 V30')+T(55,140,'1')+T(185,140,'4')+T(240,96,'5','start')+T(332,164,'6')+T(445,205,'7')+T(560,140,'9','start')+T(325,24,'10','end')+T(320,110,`r = ${num_(V.r)} (her kademe)`,'middle')+T(560,250,`T₆ = T₈ = ${V.T6} K`,'end'),
giv:V=>[['Kademe basınç oranı','r',num_(V.r),''],['Kompresör girişleri','T₁ = T₃','300','K'],['Türbin girişleri','T₆ = T₈',V.T6,'K'],['İzentropik verimler','η_K, η_T',`${num_(V.etc)}; ${num_(V.ett)}`,''],['Rejeneratör etkenliği','ε',num_(V.eps),''],['Net güç','Ẇ_net',V.W,'MW']],
parts:(()=>{const S=V=>{const e=(yk-1)/yk,T1=300,T2s=T1*V.r**e,T2=T1+(T2s-T1)/V.etc,T7s=V.T6/V.r**e,T7=V.T6-V.ett*(V.T6-T7s),wk=2*ycp*(T2-T1),wt=2*ycp*(V.T6-T7),T5=T2+V.eps*(T7-T2),qin=ycp*(V.T6-T5)+ycp*(V.T6-T7),wn=wt-wk;return {e,T1,T2s,T2,T7s,T7,wk,wt,T5,qin,wn,eta:wn/qin,md:V.W*1000/wn,bwr:wk/wt}};return [
{p:20,q:'Kompresör kademelerinin çıkış sıcaklığını ve toplam kompresör işini bulunuz.',calc:V=>{const s=S(V);return {steps:[`1→2 sıkıştırma: T₂ₛ = T₁·r^((k−1)/k) = 300·${num_(V.r)}^0,2857 = ${fmt(s.T2s,2)} K`,`Gerçek çıkış: T₂ = T₁ + (T₂ₛ − T₁)/η_K = 300 + (${fmt(s.T2s,2)} − 300)/${num_(V.etc)} = ${fmt(s.T2,2)} K`,`Ara soğutma sonrası T₃ = 300 K olduğundan 2. kademe de aynıdır: T₄ = T₂ = ${fmt(s.T2,2)} K`,`Kompresör ve türbin işi: w_K = 2·cp·(T₂ − T₁) = 2·1,005·(${fmt(s.T2,2)} − 300) = ${fmt(s.wk,2)} kJ/kg`],kpis:[['Kompresör çıkış sıcaklığı, T₂ = T₄',s.T2,'K',2],['Toplam kompresör işi, w_K',s.wk,'kJ/kg',2]]}},a:['Kompresör çıkış sıcaklığı, T₂ = T₄','Toplam kompresör işi, w_K']},
{p:20,q:'Türbin kademelerinin çıkış sıcaklığını, toplam türbin işini ve geri iş oranını bulunuz.',calc:V=>{const s=S(V);return {steps:[`3→4 izentropik genişleme: T₇ₛ = T₆ / r^((k−1)/k) = ${V.T6}/${num_(V.r)}^0,2857 = ${fmt(s.T7s,2)} K`,`Gerçek çıkış: T₇ = T₆ − η_T·(T₆ − T₇ₛ) = ${V.T6} − ${num_(V.ett)}·(${V.T6} − ${fmt(s.T7s,2)}) = ${fmt(s.T7,2)} K`,`Ara ısıtma ile T₈ = T₆ olduğundan T₉ = T₇ = ${fmt(s.T7,2)} K`,`Türbin işi: w_T = 2·cp·(T₆ − T₇) = 2·1,005·(${V.T6} − ${fmt(s.T7,2)}) = ${fmt(s.wt,2)} kJ/kg`,`Geri iş oranı: r_gi = w_K / w_T = ${fmt(s.wk,2)}/${fmt(s.wt,2)} = ${fmt(s.bwr,4)}`],kpis:[['Türbin çıkış sıcaklığı, T₇ = T₉',s.T7,'K',2],['Toplam türbin işi, w_T',s.wt,'kJ/kg',2],['Geri iş oranı',s.bwr,'',4]]}},a:['Türbin çıkış sıcaklığı, T₇ = T₉','Toplam türbin işi, w_T','Geri iş oranı']},
{p:20,q:'Yanma odasına giren havanın sıcaklığını ve birim kütle başına verilen toplam ısıyı bulunuz.',calc:V=>{const s=S(V);return {steps:[`Etkinlik: T₅ = T₄ + ε·(T₉ − T₄) = ${fmt(s.T2,2)} + ${num_(V.eps)}·(${fmt(s.T7,2)} − ${fmt(s.T2,2)}) = ${fmt(s.T5,2)} K`,`Toplam verilen ısı: q_giren = cp·(T₆ − T₅) + cp·(T₈ − T₇) = 1,005·(${V.T6} − ${fmt(s.T5,2)}) + 1,005·(${V.T6} − ${fmt(s.T7,2)}) = ${fmt(s.qin,2)} kJ/kg`],kpis:[['Yanma odası giriş sıcaklığı, T₅',s.T5,'K',2],['Verilen toplam ısı, q_giren',s.qin,'kJ/kg',2]]}},a:['Yanma odası giriş sıcaklığı, T₅','Verilen toplam ısı, q_giren']},
{p:20,q:'Çevrimin ısıl verimini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Net iş ve ortalama efektif basınç: w_net = w_T − w_K = ${fmt(s.wt,2)} − ${fmt(s.wk,2)} = ${fmt(s.wn,2)} kJ/kg`,`Isıl verim: η = w_net / q_giren = ${fmt(s.wn,2)}/${fmt(s.qin,2)} = ${fmt(s.eta,4)} (%${fmt(s.eta*100,2)})`],kpis:[['Net iş, w_net',s.wn,'kJ/kg',2],['Isıl verim, η',s.eta*100,'%',2]]}},a:['Net iş, w_net','Isıl verim, η'],txt:'Ara soğutma kompresör işini, ara ısıtma türbin işini iyileştirir; ama ikisi de egzoz sıcaklığını yükselttiği için rejeneratör olmadan verim düşebilir. Rejeneratör bu atık ısıyı geri kazanır.'},
{p:20,q:'İstenen net gücü sağlamak için gereken hava debisini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Güçler: ṁ = Ẇ_net / w_net = ${V.W}·1000 / ${fmt(s.wn,2)} = ${fmt(s.md,3)} kg/s`],kpis:[['Hava debisi, ṁ',s.md,'kg/s',3]]}},a:['Hava debisi, ṁ']}]})()});

ytu('rejen',{t:'Kojenerasyon: proses ısısı ve yararlanma faktörü',sure:60,figH:262,
base:{Pb:6,Tb:450,y:.3,md:15},
dig:{cols:[['Pb','Kazan basıncı [MPa]',[4,4.5,5,5.5,6,6.5,7,7.5,8,8.5]],['Tb','Kazan çıkış T [°C]',[400,420,440,460,480,500,400,420,440,460]],['y','Proses oranı y',[.20,.25,.30,.35,.40,.45,.50,.55,.60,.65]]]},
qf:V=>`Bir kojenerasyon tesisinde buhar kazandan ${num_(V.Pb)} MPa ve ${V.Tb} °C’de ${V.md} kg/s debiyle çıkmaktadır. Buhar türbinde 0,6 MPa’ya genişledikten sonra kütlesel olarak %${fmt(V.y*100,0)}’i proses ısıtıcısına gönderilmekte, kalanı türbinde 10 kPa’ya kadar genişleyip kondenserde yoğuşmaktadır. Proses ısıtıcısından çıkan su 0,6 MPa’da doymuş sıvıdır ve ayrı bir pompayla kazan basıncına basılmaktadır. Kondenser çıkışı 10 kPa’da doymuş sıvıdır. İki akım karışma odasında birleşip kazana girmektedir. Türbin ve pompalar izentropiktir.`,
fig:(V,T)=>yB(T,30,30,90,44,'Kazan','var(--l2)','var(--hot)')+`<path d="M200 30 L270 50 L270 100 L200 120Z" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(235,80,'Türbin','middle',1)+yB(T,420,150,110,40,'Kondenser')+yB(T,230,160,110,40,'Proses ısıt.')+yB(T,420,215,60,30,'P1')+yB(T,230,222,60,30,'P2')+yB(T,40,170,80,36,'Karışma')+yFl('M120 52 H200')+yFl('M270 90 H475 V150')+yFl('M235 118 V160')+yFl('M475 190 V215')+yFl('M420 230 H390 V258 H60 V206')+yFl('M260 200 V222')+yFl('M230 237 H100 V206')+yFl('M80 170 V74')+T(124,22,`${num_(V.Pb)} MPa, ${V.Tb} °C`,'start')+T(243,140,`0,6 MPa, y = ${num_(V.y)}`,'start')+T(490,140,'10 kPa','start'),
giv:V=>[['Kazan çıkışı','P, T',`${num_(V.Pb)} MPa; ${V.Tb} °C`,''],['Toplam debi','ṁ',V.md,'kg/s'],['Proses basıncı','P_p','0,6','MPa'],['Prosese giden oran','y',num_(V.y),''],['Kondenser basıncı','P_k','10','kPa']],
parts:(()=>{const S=V=>{const c=ySat(.01),p=ySat(.6),h1=c.hf,h2=h1+c.vf*(V.Pb-.01)*1000,h3=p.hf,h4=h3+p.vf*(V.Pb-.6)*1000,st=props(V.Tb+273.15,V.Pb),h5=st.h,s5=st.s,s6=stPS(.6,'s',s5),s7=stPS(.01,'s',s5),h6=s6.h,h7=s7.h,hm=(1-V.y)*h2+V.y*h4,Wt=V.md*((h5-h6)+(1-V.y)*(h6-h7)),Wp=V.md*((1-V.y)*(h2-h1)+V.y*(h4-h3)),Qp=V.md*V.y*(h6-h3),Qin=V.md*(h5-hm);return {c,p,h1,h2,h3,h4,h5,s5,h6,h7,x6:s6.x,x7:s7.x,hm,Wt,Wp,Qp,Qin,Wn:Wt-Wp,eu:(Wt-Wp+Qp)/Qin}};return [
{p:25,q:'Türbin giriş ve çıkış hallerinin entalpilerini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Kızgın buhar: P = ${num_(V.Pb)} MPa, T = ${V.Tb} °C → h₅ = ${fmt(s.h5,2)} kJ/kg, s₅ = ${fmt(s.s5,4)} kJ/kg·K`,`Durum 6 (buhar alma, 600 kPa): s₆ = s₅ → ${s.x6==null?'kızgın buhar':'x₆ = '+fmt(s.x6,4)}, h₆ = ${fmt(s.h6,2)} kJ/kg`,`Durum 7 (kondenser girişi, 10,0 kPa): s₇ = s₅ → x₇ = ${fmt(s.x7,4)}, h₇ = ${fmt(s.h7,2)} kJ/kg`],kpis:[['Türbin giriş entalpisi, h₅',s.h5,'kJ/kg',2],['Ara çıkış entalpisi, h₆',s.h6,'kJ/kg',2],['Kondenser girişi entalpisi, h₇',s.h7,'kJ/kg',2]]}},a:['Türbin giriş entalpisi, h₅','Ara çıkış entalpisi, h₆','Kondenser girişi entalpisi, h₇']},
{p:20,q:'Pompa güçlerini ve karışma odası çıkış entalpisini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Pompa 1: w_P1 = v₁·(P_kazan − P_k) = ${fmt(s.c.vf,6)}·(${fmt(V.Pb*1000,0)} − 10) = ${fmt(s.h2-s.h1,3)} kJ/kg → h₂ = ${fmt(s.h2,2)} kJ/kg`,`Pompa 2: w_P2 = v₃·(P_kazan − P_p) = ${fmt(s.p.vf,6)}·(${fmt(V.Pb*1000,0)} − 600) = ${fmt(s.h4-s.h3,3)} kJ/kg → h₄ = ${fmt(s.h4,2)} kJ/kg`,`Enerji dengesi: h_karışım = (1 − y)·h₂ + y·h₄ = ${fmt(1-V.y,2)}·${fmt(s.h2,2)} + ${num_(V.y)}·${fmt(s.h4,2)} = ${fmt(s.hm,2)} kJ/kg`,`Pompa gücü: Ẇ_P = ṁ·[(1 − y)·w_P1 + y·w_P2] = ${fmt(s.Wp,2)} kW`],kpis:[['Toplam pompa gücü, Ẇ_P',s.Wp,'kW',2],['Kazan giriş entalpisi',s.hm,'kJ/kg',2]]}},a:['Toplam pompa gücü, Ẇ_P','Kazan giriş entalpisi']},
{p:20,q:'Prosese verilen ısıyı ve tesisin net gücünü bulunuz.',calc:V=>{const s=S(V);return {steps:[`Proses ısısı: Q̇_p = ṁ·y·(h₆ − h₃) = ${V.md}·${num_(V.y)}·(${fmt(s.h6,2)} − ${fmt(s.h3,2)}) = ${fmt(s.Qp,1)} kW`,`Türbin işi: Ẇ_T = ṁ·[(h₅ − h₆) + (1 − y)·(h₆ − h₇)] = ${fmt(s.Wt,1)} kW`,`Güçler: Ẇ_net = Ẇ_T − Ẇ_P = ${fmt(s.Wt,1)} − ${fmt(s.Wp,1)} = ${fmt(s.Wn,1)} kW`],kpis:[['Proses ısısı, Q̇_p',s.Qp/1000,'MW',3],['Net güç, Ẇ_net',s.Wn/1000,'MW',3]]}},a:['Proses ısısı, Q̇_p','Net güç, Ẇ_net']},
{p:20,q:'Kazanda verilen ısıyı bulunuz.',calc:V=>{const s=S(V);return {steps:[`Verilen ısı: Q̇_giren = ṁ·(h₅ − h_karışım) = ${V.md}·(${fmt(s.h5,2)} − ${fmt(s.hm,2)}) = ${fmt(s.Qin,1)} kW`],kpis:[['Kazanda verilen ısı, Q̇_giren',s.Qin/1000,'MW',3]]}},a:['Kazanda verilen ısı, Q̇_giren']},
{p:15,q:'Yararlanma faktörünü bulunuz.',calc:V=>{const s=S(V);return {steps:[`Verim: ε_u = (Ẇ_net + Q̇_p)/Q̇_giren = (${fmt(s.Wn,1)} + ${fmt(s.Qp,1)})/${fmt(s.Qin,1)} = ${fmt(s.eu,4)} (%${fmt(s.eu*100,2)})`],kpis:[['Yararlanma faktörü, ε_u',s.eu*100,'%',2]]}},a:['Yararlanma faktörü, ε_u'],txt:'Yararlanma faktörü, işe ek olarak prosese verilen ısıyı da faydalı sayar; bu yüzden aynı tesisin ısıl veriminden çok daha yüksektir.'}]})()});

ytu('sogutma',{t:'Flaş odalı iki kademeli R-134a soğutma çevrimi',sure:60,figH:268,
base:{PL:140,Pm:400,PH:1000,QL:30},
dig:{cols:[['PL','P_e [kPa]',[100,110,120,130,140,150,160,170,180,200]],['Pm','P_ara [kPa]',[320,340,360,380,400,420,440,460,480,500]],['QL','Q̇_L [kW]',[20,22,24,26,28,30,32,34,36,38]]]},
qf:V=>`R-134a ile çalışan iki kademeli bir sıkıştırmalı soğutma sisteminde kondenser basıncı 1 MPa, evaporatör basıncı ${V.PL} kPa’dır. Kondenserden doymuş sıvı olarak çıkan akışkan ${V.Pm} kPa’da çalışan bir flaş odasına kısılır. Flaş odasında ayrılan doymuş buhar, alçak basınç kompresörünün çıkışıyla karıştırılır; doymuş sıvı ise evaporatör basıncına kısılır. Evaporatör çıkışı doymuş buhardır, kompresörler izentropiktir. Soğutma yükü ${V.QL} kW’tır.`,
fig:(V,T)=>yB(T,230,14,170,36,'Kondenser')+yB(T,230,120,170,36,'Flaş odası')+yB(T,230,220,170,36,'Evaporatör')+`<circle cx="480" cy="80" r="24" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><circle cx="480" cy="190" r="24" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(480,85,'YBK','middle',1)+T(480,195,'ABK','middle',1)+yFl('M480 56 V32 H400')+yFl('M230 32 H180 V118')+yFl('M180 122 V138 H230')+yFl('M230 150 H180 V238 H230')+yFl('M400 238 H480 V214')+yFl('M480 166 V134')+yFl('M400 138 H470 V104')+T(170,80,'5','end',1)+T(170,135,'6','end',1)+T(170,200,'8','end',1)+T(410,250,'1','start',1)+T(490,152,'2','start',1)+T(410,130,'3','start',1)+T(490,120,'9','start',1)+T(490,46,'4','start',1)+T(320,100,`P_ara = ${V.Pm} kPa`)+T(320,210,`P_e = ${V.PL} kPa`),
giv:V=>[['Kondenser basıncı','P_k','1000','kPa'],['Ara (flaş) basınç','P_ara',V.Pm,'kPa'],['Evaporatör basıncı','P_e',V.PL,'kPa'],['Soğutma yükü','Q̇_L',V.QL,'kW']],
parts:(()=>{const S=V=>{const H=r134SatP(1000),M=r134SatP(V.Pm),Lo=r134SatP(V.PL),h1=Lo.hg,s1=Lo.sg,h2=r134P(V.Pm,'s',s1).h,h5=H.hf,x6=(h5-M.hf)/(M.hg-M.hf),h3=M.hg,h7=M.hf,h8=h7,mL=V.QL/(h1-h8),mH=mL/(1-x6),h9=x6*h3+(1-x6)*h2,st9=r134P(V.Pm,'h',h9),s9=st9.s,h4=r134P(1000,'s',s9).h,WL=mL*(h2-h1),WH=mH*(h4-h9);return {H,M,Lo,h1,s1,h2,h5,x6,h3,h7,h8,mL,mH,h9,s9,T9:st9.T,h4,WL,WH,W:WL+WH,cop:V.QL/(WL+WH)}};return [
{p:25,q:'Flaş odasına girişteki kuruluk derecesini ve her iki kademedeki debiyi bulunuz.',calc:V=>{const s=S(V);return {steps:[`Kısılma (h sabit): h₆ = h₅ = h_f(1 MPa) = ${fmt(s.h5,2)} kJ/kg`,`Kuruluk: x₆ = (h₆ − h_f)/(h_g − h_f) @ ${V.Pm} kPa = (${fmt(s.h5,2)} − ${fmt(s.M.hf,2)})/(${fmt(s.M.hg,2)} − ${fmt(s.M.hf,2)}) = ${fmt(s.x6,4)}`,`Alçak kademe debisi: ṁ_A = Q̇_L/(h₁ − h₈) = ${V.QL}/(${fmt(s.h1,2)} − ${fmt(s.h8,2)}) = ${fmt(s.mL,4)} kg/s`,`Yüksek kademe debisi: ṁ_Y = ṁ_A/(1 − x₆) = ${fmt(s.mL,4)}/(1 − ${fmt(s.x6,4)}) = ${fmt(s.mH,4)} kg/s`],kpis:[['Flaş odası giriş kuruluğu, x₆',s.x6,'',4],['Alçak kademe debisi, ṁ_A',s.mL,'kg/s',4],['Yüksek kademe debisi, ṁ_Y',s.mH,'kg/s',4]]}},a:['Flaş odası giriş kuruluğu, x₆','Alçak kademe debisi, ṁ_A','Yüksek kademe debisi, ṁ_Y']},
{p:25,q:'Alçak basınç kompresörünün çıkış entalpisini ve karışım sonrası (9) hali bulunuz.',calc:V=>{const s=S(V);return {steps:[`Durum 1 (Doymuş buhar, ${V.PL} kPa): h₁ = ${fmt(s.h1,2)} kJ/kg, s₁ = ${fmt(s.s1,4)} kJ/kg·K`,`İzentropik sıkıştırma: s₂ = s₁, P₂ = ${V.Pm} kPa → h₂ = ${fmt(s.h2,2)} kJ/kg`,`Enerji dengesi (karışma): h₉ = x₆·h₃ + (1 − x₆)·h₂ = ${fmt(s.x6,4)}·${fmt(s.h3,2)} + ${fmt(1-s.x6,4)}·${fmt(s.h2,2)} = ${fmt(s.h9,2)} kJ/kg`,`Bu basınçta doyma: P = ${V.Pm} kPa, h₉ → T₉ = ${fmt(s.T9,2)} °C, s₉ = ${fmt(s.s9,4)} kJ/kg·K`],kpis:[['Alçak kademe çıkışı, h₂',s.h2,'kJ/kg',2],['Karışım entalpisi, h₉',s.h9,'kJ/kg',2]]}},a:['Alçak kademe çıkışı, h₂','Karışım entalpisi, h₉']},
{p:30,q:'Kompresör güçlerini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Yüksek kademe: s₄ = s₉, P₄ = 1 MPa → h₄ = ${fmt(s.h4,2)} kJ/kg`,`Alçak kademe gücü: Ẇ_A = ṁ_A·(h₂ − h₁) = ${fmt(s.mL,4)}·(${fmt(s.h2,2)} − ${fmt(s.h1,2)}) = ${fmt(s.WL,3)} kW`,`Yüksek kademe gücü: Ẇ_Y = ṁ_Y·(h₄ − h₉) = ${fmt(s.mH,4)}·(${fmt(s.h4,2)} − ${fmt(s.h9,2)}) = ${fmt(s.WH,3)} kW`,`Toplam: Ẇ = ${fmt(s.W,3)} kW`],kpis:[['Alçak kademe gücü, Ẇ_A',s.WL,'kW',3],['Yüksek kademe gücü, Ẇ_Y',s.WH,'kW',3],['Toplam kompresör gücü',s.W,'kW',3]]}},a:['Alçak kademe gücü, Ẇ_A','Yüksek kademe gücü, Ẇ_Y','Toplam kompresör gücü']},
{p:20,q:'Sistemin COP değerini bulunuz.',calc:V=>{const s=S(V);return {steps:[`COP: COP = Q̇_L/Ẇ = ${V.QL}/${fmt(s.W,3)} = ${fmt(s.cop,3)}`],kpis:[['COP',s.cop,'',3]]}},a:['COP'],txt:'Flaş odası, evaporatöre yalnızca sıvı gönderdiği için birim kütle başına soğutma etkisini artırır; buharın bir kısmı ara basınçtan sıkıştırıldığı için toplam kompresör işi de azalır.'}]})()});

ytu('cevrim',{t:'Otto çevrimi: verim, OEB ve tersinmezlik',sure:45,figH:250,
base:{r:8,q:750},
dig:{cols:[['r','Sıkıştırma oranı r',[7,7.5,8,8.5,9,9.5,10,10.5,11,11.5]],['q','q_giren [kJ/kg]',[650,700,750,800,850,900,950,1000,1050,1100]]]},
qf:V=>`İdeal bir Otto çevriminin sıkıştırma oranı ${num_(V.r)}’dir. Sıkıştırma başlangıcında hava 95 kPa ve 27 °C’dedir. Sabit hacimde ısı verme işlemi sırasında havaya ${V.q} kJ/kg ısı geçmektedir. Isı 1800 K’deki bir kaynaktan alınmakta, çevreye (T₀ = 290 K) atılmaktadır. Oda sıcaklığında sabit özgül ısılar kullanınız (cv = 0,718 kJ/kg·K, cp = 1,005 kJ/kg·K, R = 0,287 kJ/kg·K, k = 1,4).`,
fig:(V,T)=>`<line x1="70" y1="220" x2="70" y2="20" stroke="var(--ink)"/><line x1="70" y1="220" x2="420" y2="220" stroke="var(--ink)"/>`+T(62,28,'P','end',1)+T(420,238,'v','end',1)+`<path d="M380,200 C300,195 200,175 140,125 L140,35 C200,110 300,150 380,165 Z" fill="var(--zone)" stroke="var(--co)" stroke-width="2.5"/>`+[[380,200,'1'],[140,125,'2'],[140,35,'3'],[380,165,'4']].map(([x,y,l])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="var(--co)"/>`+T(x+(x>200?10:-10),y+4,l,x>200?'start':'end',1)).join('')+yAr(96,80,134,80)+T(92,72,'q_giren','end')+yAr(386,182,430,182,'var(--mut)')+T(436,186,'q_çıkan','start')+T(470,60,`r = ${num_(V.r)}`,'start')+T(470,86,`q_giren = ${V.q} kJ/kg`,'start')+T(470,112,'T_H = 1800 K, T₀ = 290 K','start'),
giv:V=>[['Sıkıştırma oranı','r',num_(V.r),''],['Başlangıç hali','P₁, T₁','95 kPa; 300 K',''],['Verilen ısı','q_giren',V.q,'kJ/kg'],['Kaynak / çevre','T_H, T₀','1800 K; 290 K','']],
parts:(()=>{const S=V=>{const T1=300,P1=95,T2=T1*V.r**(yk-1),P2=P1*V.r**yk,T3=T2+V.q/ycv,P3=P2*T3/T2,T4=T3/V.r**(yk-1),qo=ycv*(T4-T1),wn=V.q-qo,v1=yRa*T1/P1,v2=v1/V.r,mep=wn/(v1-v2),s32=ycv*Math.log(T3/T2),s14=ycv*Math.log(T1/T4),xin=290*(s32-V.q/1800),xout=290*(s14+qo/290);return {T1,P1,T2,P2,T3,P3,T4,qo,wn,eta:wn/V.q,v1,v2,mep,s32,xin,xout,xt:xin+xout}};return [
{p:20,q:'Isı verme sonundaki basınç ve sıcaklığı bulunuz.',calc:V=>{const s=S(V);return {steps:[`1→2 izentropik sıkıştırma: T₂ = T₁·r^(k−1) = 300·${num_(V.r)}^0,4 = ${fmt(s.T2,2)} K, P₂ = P₁·r^k = ${fmt(s.P2,2)} kPa`,`2→3 sabit hacimde ısı girişi: T₃ = T₂ + q_giren/cv = ${fmt(s.T2,2)} + ${V.q}/0,718 = ${fmt(s.T3,2)} K`,`P₃ = P₂·T₃/T₂ = ${fmt(s.P2,2)}·${fmt(s.T3,2)}/${fmt(s.T2,2)} = ${fmt(s.P3,1)} kPa`],kpis:[['Isı verme sonu sıcaklığı, T₃',s.T3,'K',2],['Isı verme sonu basıncı, P₃',s.P3/1000,'MPa',3]]}},a:['Isı verme sonu sıcaklığı, T₃','Isı verme sonu basıncı, P₃']},
{p:20,q:'Net işi ve ısıl verimi bulunuz.',calc:V=>{const s=S(V);return {steps:[`3→4 izentropik genişleme: T₄ = T₃ / r^(k−1) = ${fmt(s.T4,2)} K`,`4→1 sabit hacimde ısı atımı: q_çıkan = cv·(T₄ − T₁) = 0,718·(${fmt(s.T4,2)} − 300) = ${fmt(s.qo,2)} kJ/kg`,`Net iş: w_net = q_giren − q_çıkan = ${fmt(s.wn,2)} kJ/kg`,`Isıl verim: η = w_net/q_giren = ${fmt(s.eta,4)} (kontrol: 1 − 1/r^(k−1) = ${fmt(1-1/V.r**.4,4)})`],kpis:[['Net iş, w_net',s.wn,'kJ/kg',2],['Isıl verim, η',s.eta*100,'%',2]]}},a:['Net iş, w_net','Isıl verim, η']},
{p:20,q:'Ortalama efektif basıncı bulunuz.',calc:V=>{const s=S(V);return {steps:[`Özgül hacim: v₁ = R·T₁/P₁ = 0,287·300/95 = ${fmt(s.v1,4)} m³/kg, v₂ = v₁/r = ${fmt(s.v2,4)} m³/kg`,`Net iş ve ortalama efektif basınç: OEB = w_net/(v₁ − v₂) = ${fmt(s.wn,2)}/(${fmt(s.v1,4)} − ${fmt(s.v2,4)}) = ${fmt(s.mep,1)} kPa`],kpis:[['Ortalama efektif basınç, OEB',s.mep,'kPa',1]]}},a:['Ortalama efektif basınç, OEB']},
{p:40,q:'Isı verme ve ısı atma işlemlerindeki tersinmezliği ve çevrimin toplam tersinmezliğini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Entropi değişimi (2→3): s₃ − s₂ = cv·ln(T₃/T₂) = 0,718·ln(${fmt(s.T3,2)}/${fmt(s.T2,2)}) = ${fmt(s.s32,5)} kJ/kg·K`,`Isı verme tersinmezliği: i₂₃ = T₀·[(s₃ − s₂) − q_giren/T_H] = 290·[${fmt(s.s32,5)} − ${V.q}/1800] = ${fmt(s.xin,2)} kJ/kg`,`Isı atma tersinmezliği: i₄₁ = T₀·[(s₁ − s₄) + q_çıkan/T₀] = 290·[−${fmt(s.s32,5)} + ${fmt(s.qo,2)}/290] = ${fmt(s.xout,2)} kJ/kg`,`Toplam: i = i₂₃ + i₄₁ = ${fmt(s.xt,2)} kJ/kg (izentropik işlemlerde tersinmezlik yoktur)`],kpis:[['Isı vermedeki tersinmezlik, i₂₃',s.xin,'kJ/kg',2],['Isı atmadaki tersinmezlik, i₄₁',s.xout,'kJ/kg',2],['Toplam tersinmezlik',s.xt,'kJ/kg',2]]}},a:['Isı vermedeki tersinmezlik, i₂₃','Isı atmadaki tersinmezlik, i₄₁','Toplam tersinmezlik'],txt:'s₁ − s₄ = −(s₃ − s₂) olur, çünkü iki sabit hacim işlemi arasındaki işlemler izentropiktir.'}]})()});

/* ===== MUKAVEMET 1 ===== */
ytu('kesit',{t:'Termal gerilme: ısınan milin pim bağlantısı',sure:35,figH:230,
base:{dT:25,d:30,L:1,gap:0},
dig:{cols:[['dT','ΔT [°C]',[20,25,30,35,40,45,50,55,60,65]],['d','Mil çapı d [mm]',[24,26,28,30,32,34,36,38,40,42]]]},
qf:V=>`1 m uzunluğunda ve ${V.d} mm çapındaki alüminyum bir mil, bir ucundan ankastre, diğer ucundan çatal–pim bağlantısıyla (pim çift tesirli kesmeye çalışır) gerilmesiz olarak yerleştirilmiştir. Ortam sıcaklığı ${V.dT} °C artmaktadır. Pimin kopma kayma gerilmesi 100 MPa, emniyet katsayısı 4’tür. Pim ve çatalın sıcaklık değişimini ihmal ediniz. E_al = 70 GPa, α_al = 23×10⁻⁶ 1/°C.`,
fig:(V,T)=>`<rect x="40" y="60" width="24" height="120" fill="var(--mut)"/><rect x="64" y="100" width="380" height="40" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><rect x="444" y="88" width="60" height="16" fill="var(--zone)" stroke="var(--mut)"/><rect x="444" y="136" width="60" height="16" fill="var(--zone)" stroke="var(--mut)"/><rect x="504" y="60" width="24" height="120" fill="var(--mut)"/><circle cx="470" cy="120" r="9" fill="var(--hot)"/>`+T(52,200,'B (ankastre)')+T(470,200,'A: çatal–pim')+yDim(64,80,444,80,'L = 1 m')+T(254,125,`d = ${V.d} mm, alüminyum`,'middle',1)+yAr(300,160,360,160)+T(330,178,`ΔT = +${V.dT} °C`),
giv:V=>[['Mil','L, d',`1 m; ${V.d} mm`,''],['Sıcaklık artışı','ΔT',V.dT,'°C'],['Alüminyum','E, α','70 GPa; 23×10⁻⁶ 1/°C',''],['Pim kopma kayma gerilmesi','τ_k','100','MPa'],['Emniyet katsayısı','n','4','']],
parts:(()=>{const S=V=>{const A=Math.PI*V.d**2/4,sig=70000*23e-6*V.dT,F=sig*A,te=100/4,Ap=F/(2*te),dp=Math.sqrt(4*Ap/Math.PI),dl=23e-6*V.dT*1000,F2=Math.max(0,(dl-.2)/1000)*70000*A,dp2=Math.sqrt(4*F2/(2*te)/Math.PI);return {A,sig,F,te,Ap,dp,dl,F2,dp2}};return [
{p:35,q:'Mildeki termal gerilmeyi ve pime gelen kuvveti bulunuz.',calc:V=>{const s=S(V);return {steps:[`Serbest uzama: δ_T = α·ΔT·L = 23×10⁻⁶·${V.dT}·1000 = ${fmt(s.dl,4)} mm (engellendiği için gerilme oluşur)`,`Uyum şartı: δ_T + δ_F = 0 → σ = E·α·ΔT = 70 000·23×10⁻⁶·${V.dT} = ${fmt(s.sig,2)} MPa (bası)`,`Kesit alanı: A = π·d²/4 = π·${V.d}²/4 = ${fmt(s.A,2)} mm²`,`Kuvvet: F = σ·A = ${fmt(s.sig,2)}·${fmt(s.A,2)} = ${fmt(s.F,0)} N = ${fmt(s.F/1000,3)} kN`],kpis:[['Termal gerilme, σ',s.sig,'MPa',2],['Pime gelen kuvvet, F',s.F/1000,'kN',3]]}},a:['Termal gerilme, σ','Pime gelen kuvvet, F']},
{p:35,q:'En küçük pim çapını bulunuz.',calc:V=>{const s=S(V);return {steps:[`Emniyet gerilmesi: τ_em = τ_k/n = 100/4 = ${fmt(s.te,1)} MPa`,`Kesme: pim çift tesirli → τ = F/(2·A_p) ≤ τ_em → A_p = F/(2·τ_em) = ${fmt(s.F,0)}/(2·${fmt(s.te,1)}) = ${fmt(s.Ap,2)} mm²`,`Pim çapı: d_p = √(4·A_p/π) = ${fmt(s.dp,2)} mm`],kpis:[['En küçük pim çapı, d_p',s.dp,'mm',2]]}},a:['En küçük pim çapı, d_p']},
{p:30,q:'Montajda 0,2 mm boşluk bırakılsaydı pim çapı ne olurdu?',calc:V=>{const s=S(V);return {steps:[`Serbest uzama ${fmt(s.dl,4)} mm, boşluk 0,2 mm → engellenen uzama = ${fmt(Math.max(0,s.dl-.2),4)} mm`,`Kuvvet: F = (δ_T − 0,2)·E·A/L = ${fmt(Math.max(0,s.dl-.2),4)}·70 000·${fmt(s.A,2)}/1000 = ${fmt(s.F2,0)} N`,`Pim çapı: d_p = √(4·F/(2·τ_em·π)) = ${fmt(s.dp2,2)} mm`],kpis:[['Boşluklu durumda pim çapı',s.dp2,'mm',2]]}},a:['Boşluklu durumda pim çapı'],txt:'Küçük bir montaj boşluğu, termal kuvveti ve dolayısıyla gereken pim çapını belirgin şekilde azaltır.'}]})()});

ytu('kiris',{t:'Rijit çubuğu taşıyan iki mil: sıcaklık düşümü ve yük altında yer değiştirme',sure:40,figH:250,
base:{P:100,dT:-40,xF:450},
dig:{cols:[['P','P [kN]',[60,65,70,75,80,85,90,95,100,105]],['xF','A’dan F uzaklığı [mm]',[300,350,400,450,500,550,600,650,700,750]]]},
qf:V=>`Şekildeki rijit AC çubuğu (boyu 900 mm) uçlarından düşey alüminyum AB milinde ve çelik CD milinde asılıdır. Millerin boyu 400 mm, çapları sırasıyla 25 mm ve 20 mm’dir. Sistem 40 °C’de gerilmesiz ve yataydır. Ortam sıcaklığı 0 °C’ye düştükten sonra çubuğa A’dan ${V.xF} mm uzaklıktaki F noktasından ${V.P} kN düşey yük uygulanmaktadır. E_ç = 200 GPa, E_al = 70 GPa, α_ç = 12×10⁻⁶ 1/°C, α_al = 23×10⁻⁶ 1/°C. Rijit çubuğun sıcaklık değişimini ihmal ediniz.`,
fig:(V,T)=>`<rect x="60" y="20" width="500" height="12" fill="var(--mut)"/><line x1="100" y1="32" x2="100" y2="140" stroke="var(--co)" stroke-width="7"/><line x1="520" y1="32" x2="520" y2="140" stroke="var(--ink)" stroke-width="6"/><rect x="90" y="140" width="440" height="16" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(86,90,'AB (al)','end')+T(534,90,'CD (çelik)','start')+T(100,176,'A')+T(520,176,'C')+(()=>{const xf=100+V.xF/900*420;return yAr(xf,92,xf,136)+T(xf+8,100,`F: P = ${V.P} kN`,'start',1)+yDim(100,226,xf,226,`${V.xF} mm`)})()+T(534,112,'L = 400 mm','start')+T(86,112,'L = 400 mm','end'),
giv:V=>[['Rijit çubuk boyu','L_AC','900','mm'],['AB (alüminyum)','L, d','400 mm; 25 mm',''],['CD (çelik)','L, d','400 mm; 20 mm',''],['Sıcaklık değişimi','ΔT','−40','°C'],['Yük','P',V.P,'kN'],['Yük konumu','x_F',V.xF,'mm']],
parts:(()=>{const S=V=>{const P=V.P*1000,FA=P*(900-V.xF)/900,FC=P*V.xF/900,Aa=Math.PI*25**2/4,Ac=Math.PI*20**2/4,dAF=FA*400/(70000*Aa),dCF=FC*400/(200000*Ac),dAT=23e-6*(-40)*400,dCT=12e-6*(-40)*400,dA=dAF+dAT,dC=dCF+dCT,dF=dA+(dC-dA)*V.xF/900;return {FA,FC,Aa,Ac,dAF,dCF,dAT,dCT,dA,dC,dF,sa:FA/Aa,sc:FC/Ac}};return [
{p:25,q:'Millerdeki eksenel kuvvetleri ve gerilmeleri bulunuz.',calc:V=>{const s=S(V);return {steps:[`Denge: ΣM_C = 0 → F_AB·900 = P·(900 − ${V.xF}) → F_AB = ${fmt(s.FA/1000,3)} kN; ΣF = 0 → F_CD = ${fmt(s.FC/1000,3)} kN`,`Kesit alanı: A_AB = π·25²/4 = ${fmt(s.Aa,2)} mm², A_CD = π·20²/4 = ${fmt(s.Ac,2)} mm²`,`Normal gerilme: σ_AB = ${fmt(s.sa,2)} MPa, σ_CD = ${fmt(s.sc,2)} MPa (çeki)`],kpis:[['AB kuvveti, F_AB',s.FA/1000,'kN',3],['CD kuvveti, F_CD',s.FC/1000,'kN',3],['AB gerilmesi',s.sa,'MPa',2],['CD gerilmesi',s.sc,'MPa',2]]}},a:['AB kuvveti, F_AB','CD kuvveti, F_CD','AB gerilmesi','CD gerilmesi'],txt:'İki mil ve rijit çubuk izostatik bir sistemdir: kuvvetler yalnız denge denklemlerinden bulunur, sıcaklık değişimi gerilme oluşturmaz, sadece yer değiştirmeyi etkiler.'},
{p:35,q:'A ve C noktalarının düşey yer değiştirmelerini bulunuz.',calc:V=>{const s=S(V);return {steps:[`AB uzaması: δ_A = F·L/(E·A) + α·ΔT·L = ${fmt(s.dAF,4)} + (${fmt(s.dAT,4)}) = ${fmt(s.dA,4)} mm`,`CD uzaması: δ_C = ${fmt(s.dCF,4)} + (${fmt(s.dCT,4)}) = ${fmt(s.dC,4)} mm`,`İşaret: + aşağı, − yukarı`],kpis:[['A noktası yer değiştirmesi, δ_A',s.dA,'mm',4],['C noktası yer değiştirmesi, δ_C',s.dC,'mm',4]]}},a:['A noktası yer değiştirmesi, δ_A','C noktası yer değiştirmesi, δ_C']},
{p:40,q:'F noktasının düşey yer değiştirmesini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Rijit çubuk doğrusal döner: δ_F = δ_A + (δ_C − δ_A)·x_F/L = ${fmt(s.dA,4)} + (${fmt(s.dC,4)} − ${fmt(s.dA,4)})·${V.xF}/900 = ${fmt(s.dF,4)} mm`,`${s.dF>=0?'F noktası aşağı iner.':'F noktası yukarı çıkar (soğumadan kısalma, yükten gelen uzamadan büyük).'}`],kpis:[['F noktası yer değiştirmesi, δ_F',s.dF,'mm',4]]}},a:['F noktası yer değiştirmesi, δ_F']}]})()});

ytu('bilesik',{t:'İki ucu ankastre kademeli milde burulma (hiperstatik)',sure:40,figH:230,
base:{T:1.2,L1:600,L2:400,d1:50,d2:40},
dig:{cols:[['T','T [kN·m]',[0.8,0.9,1.0,1.1,1.2,1.3,1.4,1.5,1.6,1.7]],['L1','L₁ [mm]',[400,450,500,550,600,650,700,750,800,850]]]},
qf:V=>`İki ucu ankastre olan kademeli bir milin AB kısmı çelik (d₁ = 50 mm, L₁ = ${V.L1} mm, G = 80 GPa), BC kısmı alüminyumdur (d₂ = 40 mm, L₂ = 400 mm, G = 27 GPa). Kademe noktası B’ye T = ${num_(V.T)} kN·m burulma momenti uygulanmaktadır.`,
fig:(V,T)=>`<rect x="40" y="50" width="24" height="140" fill="var(--mut)"/><rect x="556" y="50" width="24" height="140" fill="var(--mut)"/><rect x="64" y="95" width="${30+V.L1/1000*330}" height="50" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+(()=>{const xb=94+V.L1/1000*330;return `<rect x="${xb}" y="102" width="${556-xb}" height="36" fill="var(--zone)" stroke="var(--co)" stroke-width="2"/>`+`<path d="M${xb-14} 82 A40 40 0 0 1 ${xb+14} 82" fill="none" stroke="var(--hot)" stroke-width="2.5"/>`+yAr(xb+8,79,xb+16,84)+T(xb,70,`T = ${num_(V.T)} kN·m`,'middle',1)+T(xb,165,'B')+T((64+xb)/2,125,'çelik, d₁ = 50','middle')+T((xb+556)/2,125,'al., d₂ = 40','middle')+yDim(64,205,xb,205,`L₁ = ${V.L1} mm`)+yDim(xb,205,556,205,'L₂ = 400 mm')})()+T(52,40,'A')+T(568,40,'C'),
giv:V=>[['AB (çelik)','d₁, L₁, G',`50 mm; ${V.L1} mm; 80 GPa`,''],['BC (alüminyum)','d₂, L₂, G','40 mm; 400 mm; 27 GPa',''],['Burulma momenti','T',num_(V.T),'kN·m']],
parts:(()=>{const S=V=>{const J1=Math.PI*50**4/32,J2=Math.PI*40**4/32,k1=80000*J1/V.L1,k2=27000*J2/400,T=V.T*1e6,TA=T*k1/(k1+k2),TC=T-TA,t1=TA*25/J1,t2=TC*20/J2,phi=TA/k1;return {J1,J2,k1,k2,TA,TC,t1,t2,phi}};return [
{p:40,q:'Ankastre uçlardaki tepki momentlerini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Kutupsal atalet: J₁ = π·50⁴/32 = ${fmt(s.J1,0)} mm⁴, J₂ = π·40⁴/32 = ${fmt(s.J2,0)} mm⁴`,`Denge: T_A + T_C = T`,`Uyum: φ_AB = φ_BC → T_A·L₁/(G₁J₁) = T_C·L₂/(G₂J₂)`,`Burulma rijitlikleri: k₁ = G₁J₁/L₁ = ${fmt(s.k1/1e6,3)}×10⁶, k₂ = G₂J₂/L₂ = ${fmt(s.k2/1e6,3)}×10⁶ N·mm/rad`,`T_A = T·k₁/(k₁ + k₂) = ${fmt(s.TA/1e6,4)} kN·m, T_C = ${fmt(s.TC/1e6,4)} kN·m`],kpis:[['A tepki momenti, T_A',s.TA/1e6,'kN·m',4],['C tepki momenti, T_C',s.TC/1e6,'kN·m',4]]}},a:['A tepki momenti, T_A','C tepki momenti, T_C']},
{p:35,q:'Her iki kısımdaki en büyük kayma gerilmesini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Kayma gerilmesi: τ₁ = T_A·r₁/J₁ = ${fmt(s.TA,0)}·25/${fmt(s.J1,0)} = ${fmt(s.t1,2)} MPa`,`τ₂ = T_C·r₂/J₂ = ${fmt(s.TC,0)}·20/${fmt(s.J2,0)} = ${fmt(s.t2,2)} MPa`],kpis:[['Çelik kısım τ_max',s.t1,'MPa',2],['Alüminyum kısım τ_max',s.t2,'MPa',2]]}},a:['Çelik kısım τ_max','Alüminyum kısım τ_max']},
{p:25,q:'B kesitinin dönme açısını bulunuz.',calc:V=>{const s=S(V);return {steps:[`φ_B = T_A·L₁/(G₁J₁) = ${fmt(s.TA,0)}/${fmt(s.k1,0)} = ${fmt(s.phi,6)} rad = ${fmt(s.phi*180/Math.PI,4)}°`],kpis:[['B dönme açısı, φ_B',s.phi*180/Math.PI,'°',4]]}},a:['B dönme açısı, φ_B']}]})()});

/* ===== STATİK ===== */
ytu('kiris',{t:'Pratt kafes kirişi: kesim yöntemiyle çubuk kuvvetleri',sure:40,figH:250,
base:{P1:20,P2:30,P3:20,a:3,h:4},
dig:{cols:[['P1','P_B [kN]',[10,12,14,16,18,20,22,24,26,28]],['P2','P_C [kN]',[20,22,24,26,28,30,32,34,36,38]],['h','h [m]',[2.5,3,3.5,4,4.5,2.5,3,3.5,4,4.5]]]},
qf:V=>`Şekildeki Pratt tipi kafes kirişin açıklığı 4 × 3 m, yüksekliği h = ${num_(V.h)} m’dir. A sabit mafsal, E kayıcı mafsaldır. Alt başlık düğümlerine B’de ${V.P1} kN, C’de ${V.P2} kN ve D’de 20 kN düşey yük etki etmektedir.`,
fig:(V,T)=>{const X=i=>60+i*115,yb=180,yt=60;let s='';const ln=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--co)" stroke-width="3"/>`;s+=ln(X(0),yb,X(4),yb)+ln(X(1),yt,X(3),yt)+ln(X(0),yb,X(1),yt)+ln(X(4),yb,X(3),yt)+ln(X(1),yb,X(1),yt)+ln(X(2),yb,X(2),yt)+ln(X(3),yb,X(3),yt)+ln(X(1),yt,X(2),yb)+ln(X(3),yt,X(2),yb);['A','B','C','D','E'].forEach((l,i)=>{s+=`<circle cx="${X(i)}" cy="${yb}" r="4" fill="var(--ink)"/>`+T(X(i)-10,yb+20,l,'end',1)});['G','H','I'].forEach((l,i)=>{s+=`<circle cx="${X(i+1)}" cy="${yt}" r="4" fill="var(--ink)"/>`+T(X(i+1),yt-10,l,'middle',1)});s+=`<path d="M${X(0)} ${yb+4}l-10 16h20z" fill="var(--mut)"/><path d="M${X(4)} ${yb+4}l-10 16h20z" fill="none" stroke="var(--mut)" stroke-width="2"/>`;[[1,V.P1],[2,V.P2],[3,20]].forEach(([i,p])=>{s+=yAr(X(i)+14,yb+8,X(i)+14,yb+44)+T(X(i)+20,yb+40,`${p} kN`,'start')});s+=`<line x1="${X(1)+60}" y1="40" x2="${X(1)+60}" y2="200" stroke="var(--hot)" stroke-dasharray="6 4" stroke-width="2"/>`+T(X(1)+66,44,'kesim','start')+yDim(X(4)+30,yt,X(4)+30,yb,`h = ${num_(V.h)} m`,6,4,'start')+T(X(2),240,'4 × 3 m');return s},
giv:V=>[['Panel boyu','a','3','m'],['Yükseklik','h',num_(V.h),'m'],['Yükler','P_B, P_C, P_D',`${V.P1}; ${V.P2}; 20`,'kN']],
parts:(()=>{const S=V=>{const a=3,h=V.h,RA=(3*V.P1+2*V.P2+20)/4,RE=V.P1+V.P2+20-RA,FBC=RA*a/h,FGH=-(RA*2*a-V.P1*a)/h,sn=h/Math.hypot(a,h),FGC=(RA-V.P1)/sn;return {RA,RE,FBC,FGH,FGC,sn,L:Math.hypot(a,h)}};const ct=x=>x>=0?'çeki':'bası';return [
{p:15,q:'Sistemin rijitliğini (izostatikliğini) kontrol ediniz.',calc:V=>({steps:[`Kontrol: çubuk sayısı m = 13, düğüm sayısı j = 8, tepki sayısı r = 3 → m + r = 16 = 2j`,`Denklem sayısı bilinmeyen sayısına eşit ve sistem üçgenlerden oluşuyor → kafes rijit ve izostatiktir.`],kpis:[['m + r − 2j',0,'',0]]}),a:['m + r − 2j']},
{p:25,q:'A ve E mesnet tepkilerini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Denge: ΣM_A = 0 → R_E·12 = ${V.P1}·3 + ${V.P2}·6 + 20·9 → R_E = ${fmt(s.RE,3)} kN`,`ΣF_y = 0 → R_A = ${V.P1} + ${V.P2} + 20 − R_E = ${fmt(s.RA,3)} kN, A_x = 0`],kpis:[['A tepkisi, R_A',s.RA,'kN',3],['E tepkisi, R_E',s.RE,'kN',3]]}},a:['A tepkisi, R_A','E tepkisi, R_E']},
{p:60,q:'GH, GC ve BC çubuklarındaki kuvvetleri kesim yöntemiyle bulup çeki/bası olduklarını belirtiniz.',calc:V=>{const s=S(V);return {steps:[`Kesim: GH, GC ve BC çubukları kesilir, sol parça (A, B, G) incelenir`,`ΣM_G = 0 → F_BC·h − R_A·3 = 0 → F_BC = ${fmt(s.RA,3)}·3/${num_(V.h)} = ${fmt(s.FBC,3)} kN (${ct(s.FBC)})`,`ΣM_C = 0 → F_GH·h + R_A·6 − P_B·3 = 0 → F_GH = ${fmt(s.FGH,3)} kN (${ct(s.FGH)})`,`ΣF_y = 0 → R_A − P_B − F_GC·sin θ = 0, sin θ = h/√(3² + h²) = ${fmt(s.sn,4)} → F_GC = ${fmt(s.FGC,3)} kN (${ct(s.FGC)})`],kpis:[['BC kuvveti, F_BC',s.FBC,'kN',3],['GH kuvveti, F_GH',s.FGH,'kN',3],['GC kuvveti, F_GC',s.FGC,'kN',3]]}},a:['BC kuvveti, F_BC','GH kuvveti, F_GH','GC kuvveti, F_GC'],txt:'Kesim yönteminde, bilinmeyen iki çubuğun kesiştiği noktaya göre moment yazmak her seferinde tek bilinmeyenli denklem verir.'}]})()});

ytu('kiris',{t:'Kasnak–kayış sürtünmesi ve iletilen moment',sure:30,figH:240,
base:{mu:.2,T1:800,r:100,beta:180},
dig:{cols:[['mu','μ',[.15,.18,.20,.22,.25,.28,.30,.32,.35,.38]],['T1','Büyük kol kuvveti [N]',[600,650,700,750,800,850,900,950,1000,1050]]]},
qf:V=>`Yarıçapı ${V.r} mm olan sabit (dönmeyen) bir kasnağın üzerinden geçen kayışın iki ucu yatay ve birbirine paraleldir (sarım açısı 180°). Kayışın bir ucuna ${V.T1} N kuvvet etki etmektedir. Kasnak ile kayış arasındaki sürtünme katsayısı μ = ${num_(V.mu)}’dir.`,
fig:(V,T)=>`<circle cx="260" cy="125" r="80" fill="var(--l1)" stroke="var(--co)" stroke-width="2.5"/><circle cx="260" cy="125" r="6" fill="var(--ink)"/><path d="M260 45 H470 M260 205 H470" stroke="var(--ink)" stroke-width="4" fill="none"/><path d="M260 45 A80 80 0 0 0 260 205" fill="none" stroke="var(--ink)" stroke-width="4"/>`+yAr(470,45,520,45)+T(526,50,`T₁ = ${V.T1} N`,'start',1)+yAr(470,205,520,205,'var(--co)')+T(526,210,'T₂ = ?','start',1)+yDim(260,125,204,69,'')+T(222,108,`r = ${V.r} mm`,'end')+T(160,125,'β = 180°','end'),
giv:V=>[['Büyük taraftaki kuvvet','T₁',V.T1,'N'],['Sürtünme katsayısı','μ',num_(V.mu),''],['Kasnak yarıçapı','r',V.r,'mm'],['Sarım açısı','β','180','°']],
parts:(()=>{const S=V=>{const b=Math.PI,e=Math.exp(V.mu*b),T2=V.T1/e,M=(V.T1-T2)*V.r/1000,b2=4*Math.PI/3,T2b=V.T1/Math.exp(V.mu*b2);return {b,e,T2,M,T2b}};return [
{p:40,q:'Kaymayı önleyen diğer uçtaki en küçük kuvveti bulunuz.',calc:V=>{const s=S(V);return {steps:[`Kayış sürtünmesi (Euler–Eytelwein): T₁/T₂ = e^(μβ) = e^(${num_(V.mu)}·π) = ${fmt(s.e,4)}`,`T₂ = T₁/e^(μβ) = ${V.T1}/${fmt(s.e,4)} = ${fmt(s.T2,2)} N`],kpis:[['En küçük kuvvet, T₂',s.T2,'N',2]]}},a:['En küçük kuvvet, T₂']},
{p:30,q:'Kasnak serbestçe dönebilseydi bu kuvvetlerle iletilebilecek en büyük momenti bulunuz.',calc:V=>{const s=S(V);return {steps:[`Moment: M = (T₁ − T₂)·r = (${V.T1} − ${fmt(s.T2,2)})·${V.r/1000} = ${fmt(s.M,3)} N·m`],kpis:[['İletilen moment, M',s.M,'N·m',3]]}},a:['İletilen moment, M']},
{p:30,q:'Sarım açısı 240° olsaydı en küçük kuvvet ne olurdu?',calc:V=>{const s=S(V);return {steps:[`β = 240° = 4π/3 rad → T₂ = T₁/e^(μβ) = ${V.T1}/${fmt(Math.exp(V.mu*4*Math.PI/3),4)} = ${fmt(s.T2b,2)} N`],kpis:[['240° için en küçük kuvvet',s.T2b,'N',2]]}},a:['240° için en küçük kuvvet'],txt:'Sarım açısı arttıkça kuvvet oranı üstel olarak büyür; bu yüzden kayışlı sistemlerde gergi makarasıyla sarım açısı artırılır.'}]})()});

/* ===== AKIŞKANLAR ===== */
ytu('kapak',{t:'Döner silindirli viskozimetre ve çok akışkanlı manometre',sure:40,figH:240,
base:{Tq:0.8,n:300,h2:20},
dig:{cols:[['Tq','Ölçülen moment [N·m]',[0.4,0.5,0.6,0.7,0.8,0.9,1.0,1.1,1.2,1.3]],['h2','Civa seviye farkı h₂ [cm]',[12,14,16,18,20,22,24,26,28,30]]]},
qf:V=>`a) Bir viskozimetrede 75 mm yarıçaplı ve 300 mm boyunda iç silindir, sabit dış silindir içinde ${V.n} dev/dk ile döndürülmektedir. Silindirler arasındaki 1,2 mm’lik boşluk bir yağ ile doludur ve ölçülen moment ${num_(V.Tq)} N·m’dir. b) A borusunda su, B borusunda yağ (SG = 0,88) bulunan bir manometrede su sütunu h₁ = 30 cm, civa (SG = 13,6) seviye farkı h₂ = ${V.h2} cm, yağ sütunu h₃ = 40 cm’dir (A tarafı yüksek basınçlı).`,
fig:(V,T)=>`<rect x="40" y="40" width="160" height="170" fill="var(--zone)" stroke="var(--mut)" stroke-width="2"/><rect x="60" y="50" width="120" height="150" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(120,130,'iç silindir','middle',1)+T(120,148,'R = 75 mm, L = 300 mm')+`<path d="M95 30 A30 12 0 1 1 145 30" fill="none" stroke="var(--hot)" stroke-width="2.5"/>`+yAr(140,24,147,32)+T(120,18,`n = ${V.n} dev/dk`)+T(210,120,'boşluk 1,2 mm','start')+`<rect x="340" y="40" width="30" height="40" fill="var(--l1)" stroke="var(--co)"/><rect x="520" y="40" width="30" height="40" fill="var(--l2)" stroke="var(--hot)"/><path d="M355 80 V200 H535 V80" fill="none" stroke="var(--ink)" stroke-width="10" opacity=".25"/><path d="M355 150 V200 H535 V${200-V.h2*2.5}" fill="none" stroke="var(--ink)" stroke-width="10"/>`+T(355,30,'A (su)')+T(535,30,'B (yağ)')+yDim(330,80,330,150,'h₁',-6,4,'end')+yDim(560,200-V.h2*2.5,560,200,'h₂',6,4,'start')+T(445,230,'civa'),
giv:V=>[['İç silindir','R, L','75 mm; 300 mm',''],['Boşluk','h','1,2','mm'],['Dönme hızı','n',V.n,'dev/dk'],['Ölçülen moment','T',num_(V.Tq),'N·m'],['Manometre','h₁, h₂, h₃',`30; ${V.h2}; 40`,'cm'],['Özgül ağırlıklar','SG_yağ, SG_Hg','0,88; 13,6','']],
parts:(()=>{const S=V=>{const R=.075,L=.3,hg=.0012,w=2*Math.PI*V.n/60,mu=V.Tq*hg/(2*Math.PI*R**3*L*w),P=V.Tq*w,g=9.81,dP=13600*g*V.h2/100+880*g*.40-1000*g*.30;return {w,mu,P,dP}};return [
{p:35,q:'Yağın dinamik viskozitesini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Açısal hız: ω = 2πn/60 = ${fmt(s.w,3)} rad/s`,`Kayma gerilmesi: τ = μ·V/h = μ·ωR/h (boşluk dar → doğrusal hız profili)`,`Moment: T = τ·(2πRL)·R = 2πμR³Lω/h → μ = T·h/(2πR³Lω) = ${num_(V.Tq)}·0,0012/(2π·0,075³·0,3·${fmt(s.w,3)}) = ${fmt(s.mu,5)} Pa·s`],kpis:[['Dinamik viskozite, μ',s.mu,'Pa·s',5]]}},a:['Dinamik viskozite, μ']},
{p:20,q:'Viskoz sürtünmeyi yenmek için gereken gücü bulunuz.',calc:V=>{const s=S(V);return {steps:[`Güçler: Ẇ = T·ω = ${num_(V.Tq)}·${fmt(s.w,3)} = ${fmt(s.P,2)} W`],kpis:[['Gerekli güç, Ẇ',s.P,'W',2]]}},a:['Gerekli güç, Ẇ']},
{p:45,q:'A ve B boruları arasındaki basınç farkını bulunuz.',calc:V=>{const s=S(V);return {steps:[`Basınçlar: A’dan başlayıp B’ye gidilir; aşağı inerken ρgh eklenir, yukarı çıkarken çıkarılır`,`P_A + ρ_su·g·h₁ − ρ_Hg·g·h₂ − ρ_yağ·g·h₃ = P_B`,`P_A − P_B = 13 600·9,81·${num_(V.h2/100)} + 880·9,81·0,40 − 1000·9,81·0,30 = ${fmt(s.dP,0)} Pa = ${fmt(s.dP/1000,3)} kPa`],kpis:[['Basınç farkı, P_A − P_B',s.dP/1000,'kPa',3]]}},a:['Basınç farkı, P_A − P_B']}]})()});

ytu('kapak',{t:'Yüzen bloğun dengesi ve kararlılığı',sure:30,figH:240,
base:{SG:.6,b:.8,H:.5},
dig:{cols:[['SG','Blok SG',[.45,.50,.55,.60,.65,.70,.75,.80,.85,.90]],['H','Yükseklik H [m]',[.4,.45,.5,.55,.6,.65,.7,.75,.8,.85]]]},
qf:V=>`Kare tabanlı (b = 0,8 m) ve ${num_(V.H)} m yüksekliğindeki homojen bir ahşap blok (SG = ${num_(V.SG)}) suda dik konumda yüzmektedir (ρ_su = 1000 kg/m³).`,
fig:(V,T)=>{const d=V.SG*V.H,sc=260,top=60,bt=top+V.H*sc*.5,wl=bt-d*sc*.5;return `<rect x="40" y="${wl}" width="540" height="${240-wl}" fill="var(--l1)" opacity=".6"/><line x1="40" y1="${wl}" x2="580" y2="${wl}" stroke="var(--co)" stroke-width="2"/><rect x="230" y="${top}" width="160" height="${bt-top}" fill="var(--l2)" stroke="var(--hot)" stroke-width="2"/>`+`<circle cx="310" cy="${(top+bt)/2}" r="5" fill="var(--ink)"/>`+T(318,(top+bt)/2+4,'G','start',1)+`<circle cx="310" cy="${(wl+bt)/2}" r="5" fill="var(--co)"/>`+T(318,(wl+bt)/2+4,'B','start',1)+yDim(400,top,400,bt,`H = ${num_(V.H)} m`,6,4,'start')+yDim(220,wl,220,bt,'d = ?',-6,4,'end')+yDim(230,top-14,390,top-14,'b = 0,8 m')+yAr(150,bt-4,150,wl+6,'var(--co)')+T(144,(wl+bt)/2,'F_B','end',1)},
giv:V=>[['Blok','b × b × H',`0,8 × 0,8 × ${num_(V.H)}`,'m'],['Blok özgül ağırlığı','SG',num_(V.SG),''],['Su yoğunluğu','ρ','1000','kg/m³']],
parts:(()=>{const S=V=>{const b=.8,d=V.SG*V.H,BM=b**2/(12*d),BG=V.H/2-d/2,GM=BM-BG,W=V.SG*1000*9.81*b*b*V.H,Fx=1000*9.81*b*b*V.H-W;return {d,BM,BG,GM,W,Fx}};return [
{p:30,q:'Bloğun batma derinliğini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Denge: Ağırlık = Kaldırma kuvveti → ρ_b·g·b²·H = ρ_su·g·b²·d`,`d = SG·H = ${num_(V.SG)}·${num_(V.H)} = ${fmt(s.d,4)} m`],kpis:[['Batma derinliği, d',s.d,'m',4]]}},a:['Batma derinliği, d']},
{p:45,q:'Metasantr yüksekliğini bulup bloğun kararlı olup olmadığını belirleyiniz.',calc:V=>{const s=S(V);return {steps:[`Metasantr: BM = I/V_bat = (b⁴/12)/(b²·d) = b²/(12d) = 0,64/(12·${fmt(s.d,4)}) = ${fmt(s.BM,4)} m`,`BG = H/2 − d/2 = ${fmt(s.BG,4)} m (G, B’nin üstünde)`,`GM = BM − BG = ${fmt(s.GM,4)} m → ${s.GM>0?'GM > 0, blok kararlıdır':'GM < 0, blok kararsızdır (devrilir)'}`],kpis:[['Metasantr yüksekliği, GM',s.GM,'m',4]]}},a:['Metasantr yüksekliği, GM']},
{p:25,q:'Bloğu tamamen batırmak için üstüne uygulanması gereken düşey kuvveti bulunuz.',calc:V=>{const s=S(V);return {steps:[`Tam batmışken kaldırma kuvveti: F_B = ρ_su·g·b²·H = ${fmt(1000*9.81*.64*V.H,1)} N`,`Denge: F = F_B − W = ${fmt(1000*9.81*.64*V.H,1)} − ${fmt(s.W,1)} = ${fmt(s.Fx,1)} N`],kpis:[['Batırma kuvveti, F',s.Fx,'N',1]]}},a:['Batırma kuvveti, F']}]})()});

ytu('boru',{t:'Düz levhada sınır tabaka ve sürtünme direnci',sure:35,figH:220,
base:{V:4,L:2,b:1},
dig:{cols:[['V','Hız V [m/s]',[1,1.5,2,2.5,3,3.5,4,4.5,5,5.5]],['L','Levha boyu L [m]',[0.5,0.8,1,1.2,1.5,1.8,2,2.5,3,3.5]]]},
qf:V=>`L = ${num_(V.L)} m boyunda ve b = 1 m genişliğindeki ince düz bir levha, ${num_(V.V)} m/s hızla akan 20 °C’deki suya (ρ = 998 kg/m³, ν = 1,004×10⁻⁶ m²/s) paralel olarak yerleştirilmiştir. Kritik Reynolds sayısını 5×10⁵ alınız. Sürtünme direncini levhanın iki yüzü için hesaplayınız.`,
fig:(V,T)=>`<rect x="140" y="118" width="380" height="6" fill="var(--ink)"/>`+[50,80,150,180].map(y=>yAr(30,y,100,y,'var(--co)',2)).join('')+T(30,40,`V = ${num_(V.V)} m/s`,'start',1)+`<path d="M140 118 Q300 104 520 80" fill="none" stroke="var(--hot)" stroke-width="2" stroke-dasharray="5 4"/><path d="M140 124 Q300 138 520 162" fill="none" stroke="var(--hot)" stroke-width="2" stroke-dasharray="5 4"/>`+T(530,80,'δ(x)','start')+yDim(140,195,520,195,`L = ${num_(V.L)} m`),
giv:V=>[['Hız','V',num_(V.V),'m/s'],['Levha','L × b',`${num_(V.L)} × 1`,'m'],['Su (20 °C)','ρ, ν','998 kg/m³; 1,004×10⁻⁶ m²/s',''],['Kritik Reynolds','Re_kr','5×10⁵','']],
parts:(()=>{const S=V=>{const nu=1.004e-6,Re=V.V*V.L/nu,lam=Re<5e5,Cf=lam?1.328/Math.sqrt(Re):0.074/Re**.2-1742/Re,del=lam?4.91*V.L/Math.sqrt(Re):0.38*V.L/Re**.2,xc=5e5*nu/V.V,F=Cf*.5*998*V.V**2*V.L*1*2;return {Re,lam,Cf,del,xc,F}};return [
{p:25,q:'Levha sonundaki Reynolds sayısını ve laminerden türbülansa geçiş konumunu bulunuz.',calc:V=>{const s=S(V);return {steps:[`Reynolds sayısı: Re_L = V·L/ν = ${num_(V.V)}·${num_(V.L)}/1,004×10⁻⁶ = ${fmt(s.Re,0)}`,`Geçiş konumu: x_kr = Re_kr·ν/V = 5×10⁵·1,004×10⁻⁶/${num_(V.V)} = ${fmt(s.xc,4)} m → ${s.lam?'levha boyunca laminer':'levhanın bir kısmı türbülanslı'}`],kpis:[['Reynolds sayısı, Re_L',s.Re,'',0],['Geçiş konumu, x_kr',s.xc,'m',4]]}},a:['Reynolds sayısı, Re_L','Geçiş konumu, x_kr']},
{p:25,q:'Levha sonundaki sınır tabaka kalınlığını bulunuz.',calc:V=>{const s=S(V);return {steps:[s.lam?`Laminer (Blasius): δ = 4,91·L/√Re_L = 4,91·${num_(V.L)}/√${fmt(s.Re,0)} = ${fmt(s.del*1000,3)} mm`:`Türbülanslı (1/7 kuvvet yasası): δ = 0,38·L/Re_L^0,2 = 0,38·${num_(V.L)}/${fmt(s.Re,0)}^0,2 = ${fmt(s.del*1000,3)} mm`],kpis:[['Sınır tabaka kalınlığı, δ',s.del*1000,'mm',3]]}},a:['Sınır tabaka kalınlığı, δ']},
{p:50,q:'Ortalama sürtünme katsayısını ve toplam sürtünme direncini bulunuz.',calc:V=>{const s=S(V);return {steps:[s.lam?`Laminer: C_f = 1,328/√Re_L = ${fmt(s.Cf,6)}`:`Karışık sınır tabaka: C_f = 0,074/Re_L^0,2 − 1742/Re_L = ${fmt(s.Cf,6)}`,`Direnç kuvveti (iki yüz): F_D = C_f·½ρV²·(2·L·b) = ${fmt(s.Cf,6)}·0,5·998·${num_(V.V)}²·${fmt(2*V.L,2)} = ${fmt(s.F,2)} N`],kpis:[['Ortalama sürtünme katsayısı, C_f',s.Cf,'',6],['Sürtünme direnci, F_D',s.F,'N',2]]}},a:['Ortalama sürtünme katsayısı, C_f','Sürtünme direnci, F_D']}]})()});

/* ===== ISI TRANSFERİ ===== */
ytu('kanatcik',{t:'Toplu kütle yöntemi: su verilen çelik bilye',sure:30,figH:220,
base:{D:20,h:300,Ti:650},
dig:{cols:[['D','Çap D [mm]',[10,12,14,16,18,20,22,24,26,28]],['h','h [W/m²K]',[200,220,240,260,280,300,320,340,360,380]]]},
qf:V=>`Çapı ${V.D} mm olan çelik bir bilye (ρ = 7830 kg/m³, c = 434 J/kg·K, k = 63,9 W/m·K) ${V.Ti} °C’den, 40 °C’deki yağ banyosuna daldırılarak soğutulmaktadır. Yüzeydeki ortalama taşınım katsayısı h = ${V.h} W/m²·K’dir. Bilye 150 °C’ye soğuduğunda banyodan çıkarılmaktadır.`,
fig:(V,T)=>`<rect x="140" y="60" width="300" height="140" rx="10" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(290,185,'yağ, T∞ = 40 °C')+`<circle cx="290" cy="120" r="${8+V.D}" fill="var(--hot)" fill-opacity=".8" stroke="var(--ink)"/>`+T(290,124,`D = ${V.D} mm`,'middle',1)+[0,1,2,3].map(i=>{const a=i*Math.PI/2+Math.PI/4,r=8+V.D;return yAr(290+(r+4)*Math.cos(a),120+(r+4)*Math.sin(a),290+(r+30)*Math.cos(a),120+(r+30)*Math.sin(a),'var(--hot)',2)}).join('')+T(470,90,`Tᵢ = ${V.Ti} °C`,'start',1)+T(470,116,`h = ${V.h} W/m²K`,'start')+T(470,142,'T_son = 150 °C','start'),
giv:V=>[['Bilye çapı','D',V.D,'mm'],['Çelik','ρ, c, k','7830; 434; 63,9',''],['İlk sıcaklık','Tᵢ',V.Ti,'°C'],['Yağ','T∞, h',`40 °C; ${V.h} W/m²K`,''],['Son sıcaklık','T','150','°C']],
parts:(()=>{const S=V=>{const D=V.D/1000,Lc=D/6,Bi=V.h*Lc/63.9,tau=7830*434*Lc/V.h,t=tau*Math.log((V.Ti-40)/(150-40)),m=7830*Math.PI*D**3/6,Q=m*434*(V.Ti-150);return {Lc,Bi,tau,t,m,Q}};return [
{p:30,q:'Toplu kütle yönteminin uygulanabilirliğini kontrol ediniz.',calc:V=>{const s=S(V);return {steps:[`Karakteristik uzunluk: L_c = V/A = D/6 = ${fmt(s.Lc*1000,4)} mm`,`Biot sayısı: Bi = h·L_c/k = ${V.h}·${fmt(s.Lc,6)}/63,9 = ${fmt(s.Bi,4)} → ${s.Bi<0.1?'Bi < 0,1, toplu kütle yöntemi uygulanabilir':'Bi > 0,1, yöntem yaklaşıktır'}`],kpis:[['Biot sayısı, Bi',s.Bi,'',4]]}},a:['Biot sayısı, Bi']},
{p:40,q:'Bilyenin 150 °C’ye soğuma süresini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Zaman sabiti: τ = ρ·c·L_c/h = 7830·434·${fmt(s.Lc,6)}/${V.h} = ${fmt(s.tau,3)} s`,`Toplu kütle: (T − T∞)/(Tᵢ − T∞) = e^(−t/τ) → t = τ·ln[(Tᵢ − T∞)/(T − T∞)] = ${fmt(s.tau,3)}·ln(${V.Ti-40}/110) = ${fmt(s.t,2)} s`],kpis:[['Zaman sabiti, τ',s.tau,'s',3],['Soğuma süresi, t',s.t,'s',2]]}},a:['Zaman sabiti, τ','Soğuma süresi, t']},
{p:30,q:'Bu sürede yağa geçen toplam ısıyı bulunuz.',calc:V=>{const s=S(V);return {steps:[`Kütle: m = ρ·πD³/6 = ${fmt(s.m*1000,3)} g`,`Isı transferi: Q = m·c·(Tᵢ − T) = ${fmt(s.m,6)}·434·(${V.Ti} − 150) = ${fmt(s.Q,1)} J`],kpis:[['Yağa geçen ısı, Q',s.Q/1000,'kJ',3]]}},a:['Yağa geçen ısı, Q']}]})()});

/* ===== TERMODİNAMİK 1 ===== */
ytu('buhar',{t:'Adyabatik buhar türbini: güç, izentropik verim ve entropi üretimi',sure:45,figH:262,
base:{P1:7,T1:600,T2:150,md:6.95},
dig:{cols:[['P1','P₁ [MPa]',[5,5.5,6,6.5,7,7.5,8,8.5,9,9.5]],['T1','T₁ [°C]',[500,520,540,560,580,600,620,640,500,550]],['T2','T₂ [°C]',[110,115,120,125,130,135,140,145,150,155]]]},
qf:V=>`Su buharı adyabatik bir türbine ${num_(V.md)} kg/s debiyle ${num_(V.P1)} MPa ve ${V.T1} °C’de girmekte, 50 kPa ve ${V.T2} °C’de çıkmaktadır. Türbinden çıkan buhar bir kondenserde sabit basınçta 50 kPa’da doymuş sıvı hale gelene kadar soğutulmakta, ısı 25 °C’deki çevreye atılmaktadır.`,
fig:(V,T)=>`<path d="M180 40 L280 70 L280 170 L180 200Z" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(230,125,'Türbin','middle',1)+yFl('M60 60 H180')+T(60,50,`1: ${num_(V.P1)} MPa, ${V.T1} °C`,'start')+yFl('M280 150 H400 V170')+T(290,140,`2: 50 kPa, ${V.T2} °C`,'start')+`<rect x="360" y="170" width="120" height="44" rx="6" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(420,197,'Kondenser','middle',1)+yFl('M480 192 H580')+T(540,182,'3: doymuş sıvı','middle')+yAr(420,214,420,240,'var(--hot)')+T(430,236,'Q̇ → 25 °C çevre','start')+yAr(300,100,360,100,'var(--ink)')+T(366,104,'Ẇ_T','start',1),
giv:V=>[['Türbin girişi','P₁, T₁',`${num_(V.P1)} MPa; ${V.T1} °C`,''],['Türbin çıkışı','P₂, T₂',`50 kPa; ${V.T2} °C`,''],['Debi','ṁ',num_(V.md),'kg/s'],['Kondenser çıkışı','','50 kPa doymuş sıvı',''],['Çevre','T₀','25','°C']],
parts:(()=>{const S=V=>{const a=props(V.T1+273.15,V.P1),b=props(V.T2+273.15,.05),c=ySat(.05),i=stPS(.05,'s',a.s),W=V.md*(a.h-b.h),eta=(a.h-b.h)/(a.h-i.h),Q=V.md*(b.h-c.hf),Sg=V.md*(c.sf-b.s)+Q/298.15,St=V.md*(b.s-a.s);return {a,b,c,i,W,eta,Q,Sg,St}};return [
{p:30,q:'Türbinin gücünü bulunuz.',calc:V=>{const s=S(V);return {steps:[`Kızgın buhar: ${num_(V.P1)} MPa, ${V.T1} °C → h₁ = ${fmt(s.a.h,2)} kJ/kg, s₁ = ${fmt(s.a.s,4)} kJ/kg·K`,`Kızgın buhar: 50 kPa, ${V.T2} °C → h₂ = ${fmt(s.b.h,2)} kJ/kg, s₂ = ${fmt(s.b.s,4)} kJ/kg·K`,`Enerji dengesi: Ẇ_T = ṁ·(h₁ − h₂) = ${num_(V.md)}·(${fmt(s.a.h,2)} − ${fmt(s.b.h,2)}) = ${fmt(s.W,1)} kW`],kpis:[['Türbin gücü, Ẇ_T',s.W,'kW',1]]}},a:['Türbin gücü, Ẇ_T']},
{p:30,q:'Türbinin izentropik verimini bulunuz.',calc:V=>{const s=S(V);return {steps:[`İzentropik çıkış: s₂ₛ = s₁ = ${fmt(s.a.s,4)} @ 50 kPa → ${s.i.x==null?'kızgın buhar':'x₂ₛ = '+fmt(s.i.x,4)}, h₂ₛ = ${fmt(s.i.h,2)} kJ/kg`,`İzentropik verim: η_T = (h₁ − h₂)/(h₁ − h₂ₛ) = ${fmt(s.a.h-s.b.h,2)}/${fmt(s.a.h-s.i.h,2)} = ${fmt(s.eta,4)}`],kpis:[['İzentropik verim, η_T',s.eta*100,'%',2]]}},a:['İzentropik verim, η_T']},
{p:40,q:'Kondenserde çevreye atılan ısıyı ve kondenser işlemindeki toplam entropi üretimini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Bu basınçta doyma: 50 kPa doymuş sıvı → h₃ = ${fmt(s.c.hf,2)} kJ/kg, s₃ = ${fmt(s.c.sf,4)} kJ/kg·K`,`Isı kaybı: Q̇ = ṁ·(h₂ − h₃) = ${num_(V.md)}·(${fmt(s.b.h,2)} − ${fmt(s.c.hf,2)}) = ${fmt(s.Q,1)} kW`,`Entropi üretimi: Ṡ_üret = ṁ·(s₃ − s₂) + Q̇/T₀ = ${num_(V.md)}·(${fmt(s.c.sf,4)} − ${fmt(s.b.s,4)}) + ${fmt(s.Q,1)}/298,15 = ${fmt(s.Sg,4)} kW/K`],kpis:[['Atılan ısı, Q̇',s.Q,'kW',1],['Entropi üretimi, Ṡ_üret',s.Sg,'kW/K',4]]}},a:['Atılan ısı, Q̇','Entropi üretimi, Ṡ_üret'],txt:'Ṡ_üret > 0 olduğu için işlem ikinci yasaya uygundur; entropi üretimi sonlu sıcaklık farkıyla ısı geçişinden kaynaklanır.'}]})()});

ytu('buhar',{t:'Su buharıyla çalışan tersinir (Carnot) ısı makinesi',sure:30,figH:240,
base:{PL:20,m:1},
dig:{cols:[['PL','Alçak basınç [kPa]',[10,15,20,25,30,40,50,75,100,125]]]},
qf:V=>`Tersinir bir ısı makinesinde iş akışkanı su buharıdır. Akışkana ısı 500 kPa basınçta sabit sıcaklıkta verilmekte ve akışkan doymuş sıvıdan doymuş buhar haline gelmektedir. Akışkan adyabatik olarak ${V.PL} kPa’ya genişlemekte, ısı bu basınçta atılmaktadır. Çevrimde 1 kg/s akışkan dolaşmaktadır.`,
fig:(V,T)=>`<line x1="70" y1="220" x2="70" y2="20" stroke="var(--ink)"/><line x1="70" y1="220" x2="560" y2="220" stroke="var(--ink)"/>`+T(62,28,'T','end',1)+T(560,238,'s','end',1)+`<path d="M120 215 C160 90 260 25 300 35 C360 45 470 130 520 215" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`+`<path d="M165 90 L445 90 L445 180 L165 180 Z" fill="var(--zone)" stroke="var(--co)" stroke-width="2.5"/>`+[[165,90,'1'],[445,90,'2'],[445,180,'3'],[165,180,'4']].map(([x,y,l])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="var(--co)"/>`+T(x+(x>300?10:-10),y+(y<100?-6:16),l,x>300?'start':'end',1)).join('')+yAr(260,70,350,70)+T(305,62,'q_giren (500 kPa)')+yAr(350,200,260,200,'var(--co)')+T(305,214,`q_çıkan (${V.PL} kPa)`),
giv:V=>[['Isı verme basıncı','P_H','500','kPa'],['Isı atma basıncı','P_L',V.PL,'kPa'],['Debi','ṁ','1','kg/s']],
parts:(()=>{const S=V=>{const H=ySat(.5),L=ySat(V.PL/1000),TH=H.T+273.15,TL=L.T+273.15,eta=1-TL/TH,x3=(H.sg-L.sf)/(L.sg-L.sf),qin=H.hg-H.hf,W=eta*qin;return {H,L,TH,TL,eta,x3,qin,W}};return [
{p:35,q:'Isı makinesinin ısıl verimini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Doyma sıcaklıkları: T_H = T_doy(500 kPa) = ${fmt(s.TH,2)} K, T_L = T_doy(${V.PL} kPa) = ${fmt(s.TL,2)} K`,`Carnot verimi: η = 1 − T_L/T_H = 1 − ${fmt(s.TL,2)}/${fmt(s.TH,2)} = ${fmt(s.eta,4)}`],kpis:[['Isıl verim, η',s.eta*100,'%',2]]}},a:['Isıl verim, η']},
{p:35,q:'Adyabatik genişleme sonundaki kuruluk derecesini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Tersinir adyabatik → izentropik: s₃ = s₂ = s_g(500 kPa) = ${fmt(s.H.sg,4)} kJ/kg·K`,`Kuruluk: x₃ = (s₃ − s_f)/(s_g − s_f) @ ${V.PL} kPa = (${fmt(s.H.sg,4)} − ${fmt(s.L.sf,4)})/(${fmt(s.L.sg,4)} − ${fmt(s.L.sf,4)}) = ${fmt(s.x3,4)}`],kpis:[['Genişleme sonu kuruluk, x₃',s.x3,'',4]]}},a:['Genişleme sonu kuruluk, x₃']},
{p:30,q:'Isı makinesinin gücünü bulunuz.',calc:V=>{const s=S(V);return {steps:[`Verilen ısı: q_giren = h_fg(500 kPa) = ${fmt(s.H.hg,2)} − ${fmt(s.H.hf,2)} = ${fmt(s.qin,2)} kJ/kg`,`Güçler: Ẇ = η·ṁ·q_giren = ${fmt(s.eta,4)}·1·${fmt(s.qin,2)} = ${fmt(s.W,2)} kW`],kpis:[['Güç, Ẇ',s.W,'kW',2]]}},a:['Güç, Ẇ']}]})()});

/* ===== MUKAVEMET 2 ===== */
ytu('kiris',{t:'Konsol kirişte uç sehimi: süperpozisyon ve Castigliano',sure:40,figH:230,
base:{P:5,w:2,L:2.4},
dig:{cols:[['P','P [kN]',[2,3,4,5,6,7,8,9,10,11]],['w','w [kN/m]',[1,1.5,2,2.5,3,3.5,4,4.5,5,5.5]],['L','L [m]',[1.6,1.8,2,2.2,2.4,2.6,2.8,3,3.2,3.4]]]},
qf:V=>`L = ${num_(V.L)} m uzunluğunda, bir ucu ankastre IPE 200 profilden (I = 1943 cm⁴, W = 194 cm³, E = 210 GPa) yapılmış konsol kirişin serbest ucunda P = ${V.P} kN tekil yük, tüm boyunca w = ${num_(V.w)} kN/m yayılı yük bulunmaktadır.`,
fig:(V,T)=>`<rect x="60" y="70" width="20" height="110" fill="var(--mut)"/><rect x="80" y="118" width="440" height="14" fill="var(--co)"/>`+[0,1,2,3,4,5,6,7,8].map(i=>yAr(100+i*52,80,100+i*52,114,'var(--co)',1.6)).join('')+`<line x1="100" y1="80" x2="516" y2="80" stroke="var(--co)" stroke-width="2"/>`+T(300,72,`w = ${num_(V.w)} kN/m`)+yAr(520,40,520,114,'var(--acc)')+T(528,50,`P = ${V.P} kN`,'start',1)+`<path d="M80 132 Q300 150 520 190" fill="none" stroke="var(--hot)" stroke-dasharray="5 4" stroke-width="2"/>`+yDim(540,132,540,190,'v_B = ?',6,4,'start')+yDim(80,210,520,210,`L = ${num_(V.L)} m`),
giv:V=>[['Uzunluk','L',num_(V.L),'m'],['Uç yükü','P',V.P,'kN'],['Yayılı yük','w',num_(V.w),'kN/m'],['IPE 200','I, W','1943 cm⁴; 194 cm³',''],['Elastisite modülü','E','210','GPa']],
parts:(()=>{const S=V=>{const EI=210e9*1943e-8,L=V.L,P=V.P*1e3,w=V.w*1e3,vP=P*L**3/(3*EI),vw=w*L**4/(8*EI),tP=P*L**2/(2*EI),tw=w*L**3/(6*EI),M=P*L+w*L**2/2,s=M/(194e-6)/1e6;return {EI,vP,vw,v:vP+vw,tP,tw,t:tP+tw,M,s}};return [
{p:25,q:'Ankastre kesitteki en büyük eğilme momentini ve gerilmeyi bulunuz.',calc:V=>{const s=S(V);return {steps:[`Eğilme momenti: M_A = P·L + w·L²/2 = ${V.P}·${num_(V.L)} + ${num_(V.w)}·${num_(V.L)}²/2 = ${fmt(s.M/1000,3)} kN·m`,`En büyük gerilme: σ = M/W = ${fmt(s.M,0)}/194×10⁻⁶ = ${fmt(s.s,2)} MPa`],kpis:[['Ankastre moment, M_A',s.M/1000,'kN·m',3],['En büyük gerilme, σ',s.s,'MPa',2]]}},a:['Ankastre moment, M_A','En büyük gerilme, σ']},
{p:45,q:'Serbest uçtaki sehim ve dönme açısını süperpozisyonla bulunuz.',calc:V=>{const s=S(V);return {steps:[`Eğilme rijitliği: EI = 210×10⁹·1943×10⁻⁸ = ${fmt(s.EI,0)} N·m²`,`Tekil yük: v_P = PL³/(3EI) = ${fmt(s.vP*1000,3)} mm, θ_P = PL²/(2EI) = ${fmt(s.tP,6)} rad`,`Yayılı yük: v_w = wL⁴/(8EI) = ${fmt(s.vw*1000,3)} mm, θ_w = wL³/(6EI) = ${fmt(s.tw,6)} rad`,`Toplam: v_B = ${fmt(s.v*1000,3)} mm (aşağı), θ_B = ${fmt(s.t,6)} rad = ${fmt(s.t*180/Math.PI,4)}°`],kpis:[['Uç sehimi, v_B',s.v*1000,'mm',3],['Uç dönme açısı, θ_B',s.t*180/Math.PI,'°',4]]}},a:['Uç sehimi, v_B','Uç dönme açısı, θ_B']},
{p:30,q:'Uç sehimini Castigliano teoremiyle kontrol ediniz.',calc:V=>{const s=S(V);return {steps:[`Moment (uçtan x mesafede): M(x) = −P·x − w·x²/2, ∂M/∂P = −x`,`Castigliano: v_B = ∂U/∂P = (1/EI)∫₀ᴸ M·(∂M/∂P) dx = (1/EI)∫₀ᴸ (P·x² + w·x³/2) dx`,`v_B = (1/EI)·(PL³/3 + wL⁴/8) = ${fmt(s.v*1000,3)} mm (süperpozisyonla aynı)`],kpis:[['Castigliano ile uç sehimi',s.v*1000,'mm',3]]}},a:['Castigliano ile uç sehimi'],txt:'Castigliano yönteminde uçta gerçek bir yük yoksa, hayali bir Q yükü konur, türev alındıktan sonra Q = 0 yapılır.'}]})()});

/* ===== AKIŞKANLAR 2 ===== */
ytu('boru',{t:'Boyut analizi ve benzerlik: rüzgâr tünelinde model deneyi',sure:30,figH:220,
base:{Vp:90,s:5,Fm:120},
dig:{cols:[['Vp','Prototip hızı [km/h]',[60,70,80,90,100,110,120,130,60,80]],['s','Ölçek 1:s',[3,4,5,6,3,4,5,6,4,5]],['Fm','Model kuvveti [N]',[80,90,100,110,120,130,140,150,160,170]]]},
qf:V=>`Bir otomobilin sürükleme kuvveti, 1:${V.s} ölçekli bir modelle rüzgâr tünelinde belirlenecektir. Prototip ${V.Vp} km/h hızla 25 °C havada (ρ = 1,184 kg/m³, μ = 1,849×10⁻⁵ kg/m·s) hareket etmektedir. Tünelde de hava aynı sıcaklıktadır. Model deneyinde ölçülen sürükleme kuvveti ${V.Fm} N’dur.`,
fig:(V,T)=>`<path d="M80 150 L110 110 L200 95 L260 70 L360 70 L420 100 L470 110 L480 150 Z" fill="var(--l1)" stroke="var(--co)" stroke-width="2.5"/><circle cx="150" cy="152" r="18" fill="var(--ink)"/><circle cx="410" cy="152" r="18" fill="var(--ink)"/>`+T(280,125,'prototip','middle',1)+[60,90,120].map(y=>yAr(10,y,60,y,'var(--co)',2)).join('')+T(10,48,`V = ${V.Vp} km/h`,'start',1)+yAr(480,130,560,130)+T(566,134,'F_D','start',1)+T(300,205,`model 1:${V.s} — Re_m = Re_p`),
giv:V=>[['Prototip hızı','V_p',V.Vp,'km/h'],['Ölçek','L_m/L_p',`1/${V.s}`,''],['Hava (25 °C)','ρ, μ','1,184; 1,849×10⁻⁵',''],['Model sürükleme kuvveti','F_m',V.Fm,'N']],
parts:(()=>{const S=V=>{const Vp=V.Vp/3.6,Vm=Vp*V.s,Fp=V.Fm*(Vp/Vm)**2*V.s**2,Ma=Vm/346;return {Vp,Vm,Fp,Ma}};return [
{p:30,q:'Boyut analiziyle sürükleme kuvveti için boyutsuz grupları belirleyiniz.',calc:V=>({steps:[`Değişkenler: F_D = f(V, L, ρ, μ) → n = 5 değişken, j = 3 ana boyut (M, L, t) → k = n − j = 2 Π grubu`,`Tekrarlanan değişkenler V, L, ρ seçilir: Π₁ = F_D/(ρV²L²), Π₂ = ρVL/μ = Re`,`Sonuç: F_D/(ρV²L²) = f(Re)`],kpis:[['Π grubu sayısı',2,'',0]]}),a:['Π grubu sayısı']},
{p:35,q:'Tam dinamik benzerlik için tünel hızını bulunuz.',calc:V=>{const s=S(V);return {steps:[`Reynolds sayısı eşitliği: ρV_mL_m/μ = ρV_pL_p/μ → V_m = V_p·(L_p/L_m) = ${fmt(s.Vp,3)}·${V.s} = ${fmt(s.Vm,2)} m/s`,`Kontrol: Ma = V_m/c ≈ ${fmt(s.Vm,1)}/346 = ${fmt(s.Ma,3)} ${s.Ma>0.3?'(> 0,3: sıkıştırılabilirlik etkisi önemli olabilir)':'(< 0,3: sıkıştırılamaz kabul uygun)'}`],kpis:[['Tünel hızı, V_m',s.Vm,'m/s',2]]}},a:['Tünel hızı, V_m']},
{p:35,q:'Prototipe etkiyen sürükleme kuvvetini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Π₁ eşitliği: F_p/(ρV_p²L_p²) = F_m/(ρV_m²L_m²)`,`F_p = F_m·(V_p/V_m)²·(L_p/L_m)² = ${V.Fm}·(1/${V.s})²·${V.s}² = ${fmt(s.Fp,2)} N`],kpis:[['Prototip sürükleme kuvveti, F_p',s.Fp,'N',2]]}},a:['Prototip sürükleme kuvveti, F_p'],txt:'Aynı akışkan kullanıldığında Reynolds benzerliği F_p = F_m sonucunu verir; model küçüldükçe gereken tünel hızı büyür.'}]})()});

/* ===== AKIŞKANLAR 2 (2. grup) ===== */
ytu('akim',{t:'Zıt yönde hareket eden levhalar arasında Couette akışı (Navier–Stokes)',sure:40,figH:220,
base:{U1:2,U2:1,b:5,mu:.3},
dig:{cols:[['U1','Üst levha U₁ [m/s]',[1,1.5,2,2.5,3,3.5,4,4.5,5,5.5]],['U2','Alt levha U₂ [m/s]',[0.5,0.8,1,1.2,1.5,0.6,0.9,1.4,2,2.5]],['b','Aralık b [mm]',[2,3,4,5,6,7,8,4,5,6]]]},
qf:V=>`Sıkıştırılamaz, viskoz bir yağ (μ = 0,3 Pa·s) yatay, sonsuz geniş iki paralel levha arasındadır. Levhalar arası mesafe b = ${V.b} mm’dir. Üst levha +x yönünde U₁ = ${num_(V.U1)} m/s, alt levha −x yönünde U₂ = ${num_(V.U2)} m/s sabit hızla hareket etmektedir. x yönünde basınç gradyanı yoktur, akış laminer, sürekli ve tam gelişmiştir.`,
fig:(V,T)=>`<rect x="80" y="40" width="440" height="10" fill="var(--ink)"/><rect x="80" y="170" width="440" height="10" fill="var(--ink)"/>`+yAr(300,30,380,30,'var(--co)')+T(386,34,`U₁ = ${num_(V.U1)} m/s`,'start',1)+yAr(300,192,240,192,'var(--hot)')+T(234,196,`U₂ = ${num_(V.U2)} m/s`,'end',1)+(()=>{const yz=170-120*V.U2/(V.U1+V.U2);let s=`<line x1="200" y1="50" x2="200" y2="170" stroke="var(--mut)" stroke-dasharray="4 3"/><path d="M${200-60*V.U2/Math.max(V.U1,V.U2)} 170 L${200+60*V.U1/Math.max(V.U1,V.U2)} 50" stroke="var(--co)" stroke-width="2.5" fill="none"/>`;[70,100,130,160].forEach(y=>{const u=-V.U2+(V.U1+V.U2)*(170-y)/120,x=200+60*u/Math.max(V.U1,V.U2);if(Math.abs(x-200)>8)s+=yAr(200,y,x,y,'var(--co)',1.5)});return s+T(210,yz-4,'u = 0','start')})()+yDim(540,50,540,170,`b = ${V.b} mm`,6,4,'start')+T(60,176,'y = 0','end')+yAr(90,150,90,110,'var(--ink)',1.5)+T(98,112,'y','start'),
giv:V=>[['Üst levha hızı','U₁',num_(V.U1),'m/s (+x)'],['Alt levha hızı','U₂',num_(V.U2),'m/s (−x)'],['Aralık','b',V.b,'mm'],['Viskozite','μ','0,3','Pa·s'],['Basınç gradyanı','∂p/∂x','0','']],
parts:(()=>{const S=V=>{const b=V.b/1000,tau=.3*(V.U1+V.U2)/b,y0=b*V.U2/(V.U1+V.U2),q=(V.U1-V.U2)*b/2;return {b,tau,y0,q}};return [
{p:40,q:'Navier–Stokes denklemlerinden hız dağılımını elde ediniz.',calc:V=>({steps:[`Kabuller: v = w = 0, tam gelişmiş → ∂u/∂x = 0, u = u(y); süreklilik kendiliğinden sağlanır`,`x momentum: 0 = −∂p/∂x + μ·d²u/dy² ve ∂p/∂x = 0 → d²u/dy² = 0 → u = C₁y + C₂`,`y momentum: 0 = −∂p/∂y − ρg → p = −ρgy + sabit (yalnız hidrostatik)`,`Sınır şartları: u(0) = −U₂ → C₂ = −U₂; u(b) = U₁ → C₁ = (U₁ + U₂)/b`,`u(y) = −U₂ + (U₁ + U₂)·y/b = −${num_(V.U2)} + ${fmt((V.U1+V.U2)/(V.b/1000),1)}·y  (m/s, y metre)`],kpis:[['Hız gradyanı, du/dy',(V.U1+V.U2)/(V.b/1000),'1/s',1]]}),a:['Hız gradyanı, du/dy'],txt:'Basınç gradyanı olmadığında hız profili doğrusaldır; buna saf Couette akışı denir.'},
{p:20,q:'Hızın sıfır olduğu konumu bulunuz.',calc:V=>{const s=S(V);return {steps:[`u = 0 → y₀ = b·U₂/(U₁ + U₂) = ${V.b}·${num_(V.U2)}/${fmt(V.U1+V.U2,2)} = ${fmt(s.y0*1000,3)} mm (alt levhadan)`],kpis:[['Sıfır hız konumu, y₀',s.y0*1000,'mm',3]]}},a:['Sıfır hız konumu, y₀']},
{p:20,q:'Levhalardaki kayma gerilmesini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Kayma gerilmesi: τ = μ·du/dy = 0,3·${fmt((V.U1+V.U2)/s.b,1)} = ${fmt(s.tau,2)} Pa (aralık boyunca sabit)`],kpis:[['Kayma gerilmesi, τ',s.tau,'Pa',2]]}},a:['Kayma gerilmesi, τ']},
{p:20,q:'Birim genişlik başına net debiyi bulunuz.',calc:V=>{const s=S(V);return {steps:[`Debi: q = ∫₀ᵇ u dy = −U₂·b + (U₁ + U₂)·b/2 = (U₁ − U₂)·b/2 = ${fmt(V.U1-V.U2,2)}·${fmt(s.b,4)}/2 = ${fmt(s.q*1000,4)} L/s·m`,`${s.q>=0?'Net akış +x yönündedir.':'Net akış −x yönündedir.'}`],kpis:[['Birim genişlik debisi, q',s.q*1000,'L/(s·m)',4]]}},a:['Birim genişlik debisi, q']}]})()});

ytu('akim',{t:'Yakınsak–ıraksak lülede helyum: boğaz koşulları',sure:30,figH:210,
base:{P1:600,T1:400,V1:600},
dig:{cols:[['P1','P₁ [kPa]',[300,350,400,450,550,600,650,700,750,800]],['T1','T₁ [°C]',[200,250,300,350,400,500,550,600,650,700]],['V1','V₁ [km/h]',[300,350,400,450,500,600,650,700,750,800]]]},
qf:V=>`Helyum (k = 1,667, cp = 5,1926 kJ/kg·K, R = 2,0769 kJ/kg·K) yakınsak–ıraksak bir lüleye ${V.P1} kPa, ${V.T1} °C ve ${V.V1} km/h hızla girmektedir. Akış izentropiktir ve boğazda ses hızına (Ma = 1) ulaşılmaktadır.`,
fig:(V,T)=>`<path d="M60 40 C200 40 240 95 300 95 C360 95 420 50 560 30 M60 180 C200 180 240 125 300 125 C360 125 420 170 560 190" fill="none" stroke="var(--co)" stroke-width="3"/>`+yAr(70,110,140,110,'var(--co)')+T(70,80,`P₁ = ${V.P1} kPa`,'start')+T(70,96,`T₁ = ${V.T1} °C, V₁ = ${V.V1} km/h`,'start')+`<line x1="300" y1="90" x2="300" y2="130" stroke="var(--hot)" stroke-dasharray="4 3" stroke-width="2"/>`+T(300,150,'boğaz: Ma = 1','middle',1)+T(300,168,'T*, P* = ?'),
giv:V=>[['Giriş basıncı','P₁',V.P1,'kPa'],['Giriş sıcaklığı','T₁',V.T1,'°C'],['Giriş hızı','V₁',V.V1,'km/h'],['Helyum','k, cp, R','1,667; 5,1926; 2,0769','']],
parts:(()=>{const k=1.667,cp=5.1926,R=2.0769;const S=V=>{const T1=V.T1+273.15,v=V.V1/3.6,T0=T1+v**2/(2*cp*1000),P0=V.P1*(T0/T1)**(k/(k-1)),Ts=T0*2/(k+1),Ps=P0*(2/(k+1))**(k/(k-1)),c=Math.sqrt(k*R*1000*Ts),M1=v/Math.sqrt(k*R*1000*T1);return {T1,v,T0,P0,Ts,Ps,c,M1}};return [
{p:40,q:'Durma (toplam) sıcaklığını ve basıncını bulunuz.',calc:V=>{const s=S(V);return {steps:[`Giriş hızı: V₁ = ${V.V1}/3,6 = ${fmt(s.v,3)} m/s, Ma₁ = V₁/√(kRT₁) = ${fmt(s.M1,4)}`,`Durma sıcaklığı: T₀ = T₁ + V₁²/(2cp) = ${fmt(s.T1,2)} + ${fmt(s.v,3)}²/(2·5192,6) = ${fmt(s.T0,3)} K`,`Durma basıncı: P₀ = P₁·(T₀/T₁)^(k/(k−1)) = ${V.P1}·(${fmt(s.T0/s.T1,6)})^2,499 = ${fmt(s.P0,3)} kPa`],kpis:[['Durma sıcaklığı, T₀',s.T0,'K',3],['Durma basıncı, P₀',s.P0,'kPa',3]]}},a:['Durma sıcaklığı, T₀','Durma basıncı, P₀']},
{p:40,q:'Boğazdaki en düşük sıcaklığı ve basıncı bulunuz.',calc:V=>{const s=S(V);return {steps:[`Kritik sıcaklık: T* = T₀·2/(k + 1) = ${fmt(s.T0,3)}·0,7499 = ${fmt(s.Ts,2)} K`,`Kritik basınç: P* = P₀·(2/(k + 1))^(k/(k−1)) = ${fmt(s.P0,3)}·0,4871 = ${fmt(s.Ps,2)} kPa`],kpis:[['Boğaz sıcaklığı, T*',s.Ts,'K',2],['Boğaz basıncı, P*',s.Ps,'kPa',2]]}},a:['Boğaz sıcaklığı, T*','Boğaz basıncı, P*'],txt:'Yakınsak bölgede akış hızlandıkça T ve P düşer; ses altı girişte boğazda ulaşılabilecek en düşük değerler kritik (Ma = 1) değerlerdir.'},
{p:20,q:'Boğazdaki akış hızını bulunuz.',calc:V=>{const s=S(V);return {steps:[`Ses hızı: V* = c* = √(k·R·T*) = √(1,667·2076,9·${fmt(s.Ts,2)}) = ${fmt(s.c,1)} m/s`],kpis:[['Boğaz hızı, V*',s.c,'m/s',1]]}},a:['Boğaz hızı, V*']}]})()});

ytu('boru',{t:'Laminer rüzgâr tünelinde sınır tabaka ve merkez hızındaki artış',sure:30,figH:210,
base:{D:60,L:40,V:.4},
dig:{cols:[['D','Kesit çapı D [cm]',[30,35,40,45,50,55,65,70,75,80]],['L','Test boyu L [cm]',[20,25,30,35,45,50,55,60,65,70]],['V','Giriş hızı V [m/s]',[0.2,0.25,0.3,0.35,0.45,0.5,0.55,0.6,0.65,0.7]]]},
qf:V=>`Laminer akışlı bir rüzgâr tünelinin dairesel test bölümü ${V.D} cm çapında ve ${V.L} cm uzunluğundadır. Hava 20 °C’dedir (ν = 1,516×10⁻⁵ m²/s). Test bölümü girişinde hava hızı düzgün ve ${num_(V.V)} m/s’dir. Sınır tabakanın laminer kaldığını ve duvarda düz levha gibi geliştiğini kabul ediniz.`,
fig:(V,T)=>`<rect x="100" y="40" width="400" height="140" fill="none" stroke="var(--ink)" stroke-width="3"/>`+`<path d="M100 40 Q300 52 500 60 M100 180 Q300 168 500 160" fill="none" stroke="var(--hot)" stroke-dasharray="5 4" stroke-width="2"/>`+[70,110,150].map(y=>yAr(30,y,90,y,'var(--co)',2)).join('')+yAr(510,110,580,110,'var(--co)',3)+T(20,30,`V = ${num_(V.V)} m/s`,'start',1)+T(560,96,'V_son = ?','middle',1)+T(510,64,'δ*','start')+yDim(100,198,500,198,`L = ${V.L} cm`)+yDim(80,40,80,180,'',0,0)+T(74,114,`D = ${V.D} cm`,'end'),
giv:V=>[['Test bölümü çapı','D',V.D,'cm'],['Test bölümü boyu','L',V.L,'cm'],['Giriş hızı','V',num_(V.V),'m/s'],['Hava (20 °C)','ν','1,516×10⁻⁵','m²/s']],
parts:(()=>{const S=V=>{const L=V.L/100,D=V.D/100,Re=V.V*L/1.516e-5,ds=1.72*L/Math.sqrt(Re),de=4.91*L/Math.sqrt(Re),Ve=V.V*D**2/(D-2*ds)**2;return {Re,ds,de,Ve,dV:Ve-V.V}};return [
{p:25,q:'Test bölümü sonundaki Reynolds sayısını bulup akışın laminer olduğunu gösteriniz.',calc:V=>{const s=S(V);return {steps:[`Reynolds sayısı: Re_L = V·L/ν = ${num_(V.V)}·${num_(V.L/100)}/1,516×10⁻⁵ = ${fmt(s.Re,0)} → ${s.Re<5e5?'5×10⁵’ten küçük, laminer':'türbülansa geçebilir'}`],kpis:[['Reynolds sayısı, Re_L',s.Re,'',0]]}},a:['Reynolds sayısı, Re_L']},
{p:35,q:'Sınır tabaka kalınlığını ve yer değiştirme kalınlığını bulunuz.',calc:V=>{const s=S(V);return {steps:[`Laminer (Blasius): δ = 4,91·L/√Re_L = ${fmt(s.de*1000,3)} mm`,`Yer değiştirme kalınlığı: δ* = 1,72·L/√Re_L = 1,72·${num_(V.L/100)}/√${fmt(s.Re,0)} = ${fmt(s.ds*1000,3)} mm`],kpis:[['Sınır tabaka kalınlığı, δ',s.de*1000,'mm',3],['Yer değiştirme kalınlığı, δ*',s.ds*1000,'mm',3]]}},a:['Sınır tabaka kalınlığı, δ','Yer değiştirme kalınlığı, δ*']},
{p:40,q:'Test bölümü sonunda merkez çizgisindeki hızı ve hız artışını bulunuz.',calc:V=>{const s=S(V);return {steps:[`Süreklilik: sınır tabaka akışı δ* kadar içeri iter → V·πD²/4 = V_son·π(D − 2δ*)²/4`,`V_son = V·D²/(D − 2δ*)² = ${num_(V.V)}·${num_(V.D/100)}²/(${num_(V.D/100)} − 2·${fmt(s.ds,6)})² = ${fmt(s.Ve,5)} m/s`,`Hız artışı: ΔV = ${fmt(s.dV*1000,3)} mm/s (%${fmt(s.dV/V.V*100,3)})`],kpis:[['Merkez hızı, V_son',s.Ve,'m/s',5],['Hız artışı, ΔV',s.dV*1000,'mm/s',3]]}},a:['Merkez hızı, V_son','Hız artışı, ΔV'],txt:'Duvar yakınında yavaşlayan akışkan, aynı debiyi geçirmek için merkezdeki akışı hızlandırır; tünellerde bu yüzden test bölümü hafifçe genişletilir.'}]})()});

/* ===== AKIŞKANLAR 1 (2. grup) ===== */
ytu('kapak',{t:'Su jetiyle havada tutulan levha (momentum denklemi)',sure:30,figH:240,
base:{d:5,W:30,h:.5},
dig:{cols:[['d','Lüle çapı d [cm]',[2,2.5,3,3.5,4,4.5,5,5.5,6,6.5]],['W','Levha ağırlığı W [N]',[20,25,30,35,40,45,50,55,60,65]]]},
qf:V=>`Düşey yukarı doğru püsküren bir su jeti (ρ = 1000 kg/m³), çapı ${num_(V.d)} cm olan bir lüleden çıkmaktadır. Jet, ağırlığı ${V.W} N olan yatay düz bir levhaya çarparak yanlara (yatay) dağılmakta ve levhayı havada dengede tutmaktadır. Levha lüle çıkışından h = 0,5 m yukarıdadır. Sürtünmeyi ihmal ediniz.`,
fig:(V,T)=>`<rect x="250" y="190" width="100" height="40" fill="var(--mut)"/><path d="M285 190 L285 170 L315 170 L315 190" fill="var(--mut)"/>`+`<path d="M288 170 L292 70 L308 70 L312 170Z" fill="var(--l1)" opacity=".9"/>`+[0,1].map(i=>yAr(300,140-i*40,300,110-i*40,'var(--co)',2)).join('')+`<rect x="200" y="56" width="200" height="12" fill="var(--hot)"/>`+yAr(200,76,140,80,'var(--co)',2)+yAr(400,76,460,80,'var(--co)',2)+yAr(300,30,300,52,'var(--ink)')+T(308,32,`W = ${V.W} N`,'start',1)+yDim(430,68,430,170,'h = 0,5 m',6,4,'start')+T(250,180,`d = ${num_(V.d)} cm`,'end'),
giv:V=>[['Lüle çapı','d',num_(V.d),'cm'],['Levha ağırlığı','W',V.W,'N'],['Levha yüksekliği','h','0,5','m'],['Su yoğunluğu','ρ','1000','kg/m³']],
parts:(()=>{const S=V=>{const A=Math.PI*(V.d/100)**2/4,g=9.81,h=.5;let V0=5;for(let i=0;i<200;i++){const Vh=Math.sqrt(Math.max(V0**2-2*g*h,1e-9)),f=1000*A*V0*Vh-V.W,df=1000*A*(Vh+V0**2/Vh);V0-=f/df}const Vh=Math.sqrt(V0**2-2*g*h),Vs=Math.sqrt(V.W/(1000*A));return {A,V0,Vh,Q:A*V0,Vs}};return [
{p:30,q:'Levha lüle çıkışının hemen üstünde olsaydı (h ≈ 0) gereken jet hızını bulunuz.',calc:V=>{const s=S(V);return {steps:[`Momentum denklemi (düşey): levhaya etkiyen kuvvet = giren momentum debisi, çıkış yatay → W = ṁ·V = ρ·A·V²`,`A = π·d²/4 = ${fmt(s.A*1e4,4)} cm²`,`V = √(W/(ρA)) = √(${V.W}/(1000·${fmt(s.A,6)})) = ${fmt(s.Vs,3)} m/s`],kpis:[['Gerekli jet hızı (h = 0)',s.Vs,'m/s',3]]}},a:['Gerekli jet hızı (h = 0)']},
{p:45,q:'Levha 0,5 m yükseklikte iken lüle çıkış hızını bulunuz.',calc:V=>{const s=S(V);return {steps:[`Bernoulli (lüle → levha altı): V_h² = V₀² − 2gh`,`Kütle debisi sabit: ṁ = ρ·A·V₀`,`Momentum: W = ṁ·V_h = ρ·A·V₀·√(V₀² − 2gh) → V₀ iterasyonla çözülür`,`V₀ = ${fmt(s.V0,3)} m/s, V_h = ${fmt(s.Vh,3)} m/s (kontrol: ρAV₀V_h = ${fmt(1000*s.A*s.V0*s.Vh,2)} N)`],kpis:[['Lüle çıkış hızı, V₀',s.V0,'m/s',3],['Levhaya çarpma hızı, V_h',s.Vh,'m/s',3]]}},a:['Lüle çıkış hızı, V₀','Levhaya çarpma hızı, V_h']},
{p:25,q:'Gerekli debiyi bulunuz.',calc:V=>{const s=S(V);return {steps:[`Debi: Q = A·V₀ = ${fmt(s.A,6)}·${fmt(s.V0,3)} = ${fmt(s.Q*1000,3)} L/s`],kpis:[['Debi, Q',s.Q*1000,'L/s',3]]}},a:['Debi, Q']}]})()});

ytu('kapak',{t:'Kendi ekseni etrafında dönen açık silindirik kap (rijit cisim dönmesi)',sure:30,figH:250,
base:{R:15,H:60,h0:40,n:120},
dig:{cols:[['n','Dönme hızı n [dev/dk]',[60,80,100,120,140,160,180,200,90,110]],['h0','İlk su yüksekliği h₀ [cm]',[30,32,35,38,40,42,45,48,50,36]]]},
qf:V=>`Yarıçapı 15 cm, yüksekliği 60 cm olan açık silindirik bir kapta başlangıçta ${V.h0} cm yüksekliğinde su vardır. Kap düşey ekseni etrafında ${V.n} dev/dk sabit hızla döndürülmektedir. Su rijit cisim gibi dönmektedir.`,
fig:(V,T)=>{const w=2*Math.PI*V.n/60,g=9.81,R=.15,dz=w*w*R*R/(2*g),sc=300,base=220,zc=base-(V.h0/100-dz/2)*sc,zr=base-(V.h0/100+dz/2)*sc;return `<path d="M210 40 V220 H390 V40" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M210 ${zr} Q300 ${2*zc-zr} 390 ${zr} V220 H210Z" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+`<line x1="300" y1="20" x2="300" y2="236" stroke="var(--mut)" stroke-dasharray="6 4"/>`+`<path d="M280 28 A20 8 0 1 0 320 28" fill="none" stroke="var(--hot)" stroke-width="2.5"/>`+yAr(316,33,322,27)+T(330,24,`n = ${V.n} dev/dk`,'start',1)+`<line x1="200" y1="${base-V.h0/100*sc}" x2="400" y2="${base-V.h0/100*sc}" stroke="var(--mut)" stroke-dasharray="3 3"/>`+T(410,base-V.h0/100*sc+4,`h₀ = ${V.h0} cm`,'start')+yDim(180,40,180,220,'H = 60 cm',-6,4,'end')+yDim(300,236,390,236,'R = 15 cm',0,14)},
giv:V=>[['Kap','R, H','15 cm; 60 cm',''],['İlk su yüksekliği','h₀',V.h0,'cm'],['Dönme hızı','n',V.n,'dev/dk']],
parts:(()=>{const S=V=>{const g=9.81,R=.15,w=2*Math.PI*V.n/60,dz=w*w*R*R/(2*g),zc=V.h0/100-dz/2,zr=V.h0/100+dz/2,wsp=Math.sqrt(4*g*(.6-V.h0/100))/R,nsp=wsp*60/(2*Math.PI),wb=Math.sqrt(4*g*V.h0/100)/R,nb=wb*60/(2*Math.PI);return {w,dz,zc,zr,nsp,nb}};return [
{p:40,q:'Serbest yüzeyde merkez ile çeper arasındaki yükseklik farkını, merkezdeki ve çeperdeki su yüksekliklerini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Açısal hız: ω = 2πn/60 = ${fmt(s.w,3)} rad/s`,`Serbest yüzey paraboloittir: z(r) = z_c + ω²r²/(2g) → Δz = ω²R²/(2g) = ${fmt(s.w,3)}²·0,15²/(2·9,81) = ${fmt(s.dz*100,3)} cm`,`Hacim korunumu: paraboloit hacmi silindirin yarısı → z_c = h₀ − Δz/2 = ${fmt(s.zc*100,3)} cm, z_R = h₀ + Δz/2 = ${fmt(s.zr*100,3)} cm`],kpis:[['Yükseklik farkı, Δz',s.dz*100,'cm',3],['Merkezde su yüksekliği, z_c',s.zc*100,'cm',3],['Çeperde su yüksekliği, z_R',s.zr*100,'cm',3]]}},a:['Yükseklik farkı, Δz','Merkezde su yüksekliği, z_c','Çeperde su yüksekliği, z_R']},
{p:30,q:'Suyun kaptan taşmaya başladığı dönme hızını bulunuz.',calc:V=>{const s=S(V);return {steps:[`Taşma: z_R = H → h₀ + ω²R²/(4g) = H → ω = √(4g(H − h₀))/R`,`n = ${fmt(s.nsp,2)} dev/dk`],kpis:[['Taşma hızı',s.nsp,'dev/dk',2]]}},a:['Taşma hızı']},
{p:30,q:'Kap tabanının merkezinin açığa çıktığı dönme hızını bulunuz (taşma yokmuş gibi).',calc:V=>{const s=S(V);return {steps:[`z_c = 0 → h₀ = ω²R²/(4g) → ω = √(4g·h₀)/R`,`n = ${fmt(s.nb,2)} dev/dk ${s.nb>s.nsp?'(bu hızdan önce su taşar)':''}`],kpis:[['Taban merkezi açılma hızı',s.nb,'dev/dk',2]]}},a:['Taban merkezi açılma hızı']}]})()});

/* Sınav tarzı Mühendislik Ekonomisi soruları (arşivdeki konu dağılımına göre, özgün değerlerle) */
const ekM=x=>fmt(x,2),ekP=x=>fmt(x*100,4),ekN=x=>Number(x).toLocaleString('tr-TR');
/* nakit akış diyagramı: it=[[t,değer,etiket]], n son dönem */
const yCF=(T,it,n,birim='yıl',x0=40,x1=600,ym=120)=>{const mx=Math.max(...it.map(z=>Math.abs(z[1])))||1,sc=80/mx,X=t=>x0+(x1-x0)*t/n;let o=`<line x1="${x0-10}" x2="${x1+10}" y1="${ym}" y2="${ym}" stroke="var(--ink)" stroke-width="2"/>`;for(let t=0;t<=n;t++)o+=`<line x1="${X(t)}" x2="${X(t)}" y1="${ym-4}" y2="${ym+4}" stroke="var(--ink)"/>`;o+=T(x1+12,ym+18,birim,'end');
for(const [t,v,l] of it){const x=X(t),h=Math.max(18,Math.abs(v)*sc),up=v>0,col=up?'var(--co)':'var(--hot)';o+=yAr(x,ym,x,up?ym-h:ym+h,col,2.5)+(l?T(x,up?ym-h-6:ym+h+16,l,'middle'):'')}
const lab=[0,1,2,n-1,n].filter((v,i,a)=>v>=0&&a.indexOf(v)===i);for(const t of lab)o+=T(X(t)+(t===n-1&&n>4?0:0),ym+(it.some(z=>z[0]===t&&z[1]<0)?-8:18),t===n-1&&n>4?'n−1':t===n&&n>4?'n':String(t),'middle');if(n>4)o+=T(X(n/2),ym+18,'…','middle');return o};

/* ===== 1. BES / düzenli birikim ve reel getiri ===== */
ytu('ekoran',{t:'Bireysel emeklilik birikimi: bileşik oran, birikim ve reel getiri',sure:35,figH:230,
base:{A:2500,a:9,yil:10,f:24},
dig:{cols:[['A','Aylık katkı A [TL]',[2000,2200,2400,2600,2800,3000,3200,3400,3600,3800]],['a','3 aylık nominal oran a [%]',[7.5,8,8.5,9,9.5,10,10.5,11,7,6.5]],['f','Yıllık enflasyon f [%]',[18,20,22,24,26,28,30,32,34,36]]]},
qf:V=>`Bir mühendis, bireysel emeklilik fonuna ${V.yil} yıl boyunca her ay sonunda ${ekN(V.A)} TL yatırmayı planlıyor. Fonun getirisi 3 aylık %${num_(V.a)}, aylık bileşik vadelidir. Bu süre boyunca yıllık enflasyonun ortalama %${num_(V.f)} olacağı tahmin edilmektedir. (Reel ifadesi geçmeyen oranlar bileşik orandır.)`,
fig:(V,T)=>yCF(T,[[1,1,'A'],[2,1,'A'],[3,1,'A'],[12*V.yil-1,1,'A'],[12*V.yil,1,'A'],[12*V.yil,-2.6,'F = ?']],12*V.yil,'ay')+T(320,30,`i_ay = %${num_(V.a)}/3 ; N = ${12*V.yil} ay`,'middle'),
giv:V=>[['Aylık katkı','A',ekN(V.A),'TL'],['3 aylık nominal oran (aylık bileşik)','a','%'+num_(V.a),''],['Süre','n',V.yil,'yıl'],['Yıllık enflasyon','f','%'+num_(V.f),'']],
parts:(()=>{const S=V=>{const im=V.a/100/3,iy=(1+im)**12-1,N=12*V.yil,F=V.A*ekFA(im,N),f=V.f/100,r=ekReal(iy,f),Fr=F/(1+f)**V.yil,top=V.A*N;return {im,iy,N,F,f,r,Fr,top}};return [
{p:25,q:'Aylık ve yıllık efektif faiz oranlarını bulunuz.',calc:V=>{const s=S(V);return {steps:[`Aylık bileşik vade: i_ay = a/3 = %${num_(V.a)}/3 = %${ekP(s.im)}`,`Yıllık efektif oran: i_y = (1 + i_ay)¹² − 1 = (1 + ${fmt(s.im,6)})¹² − 1 = %${ekP(s.iy)}`],kpis:[['Aylık efektif oran',s.im*100,'%',4],['Yıllık efektif oran',s.iy*100,'%',4]]}},a:['Aylık efektif oran','Yıllık efektif oran'],txt:'Faiz her ay işletildiği için 3 aylık nominal oran önce aya bölünür, sonra istenen döneme bileşik olarak taşınır.'},
{p:25,q:`Dönem sonundaki toplam birikimi ve yatırılan toplam parayı bulunuz.`,calc:V=>{const s=S(V);return {steps:[`Aylık eşit seri, N = 12·${V.yil} = ${s.N} ay`,`F = A·[(1 + i)ᴺ − 1]/i = ${ekN(V.A)}·[(1 + ${fmt(s.im,6)})^${s.N} − 1]/${fmt(s.im,6)} = ${ekM(s.F)} TL`,`Yatırılan toplam: A·N = ${ekN(V.A)}·${s.N} = ${ekM(s.top)} TL`],kpis:[['Toplam birikim, F',s.F,'TL',2],['Yatırılan toplam para',s.top,'TL',2]]}},a:['Toplam birikim, F','Yatırılan toplam para']},
{p:25,q:'Fonun yıllık reel getiri oranını bulunuz.',calc:V=>{const s=S(V);return {steps:[`(1 + i) = (1 + r)(1 + f) → r = (1 + i_y)/(1 + f) − 1`,`r = (1 + ${fmt(s.iy,6)})/(1 + ${fmt(s.f,4)}) − 1 = %${ekP(s.r)}`],kpis:[['Yıllık reel getiri, r',s.r*100,'%',4]]}},a:['Yıllık reel getiri, r'],txt:'Reel oran negatifse birikim, enflasyon karşısında alım gücü kaybediyor demektir.'},
{p:25,q:'Birikimin bugünkü alım gücü cinsinden (reel) değerini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Gelecekteki tutar enflasyonla bugüne indirgenir: F_reel = F/(1 + f)ⁿ`,`F_reel = ${ekM(s.F)}/(1 + ${fmt(s.f,4)})^${V.yil} = ${ekM(s.Fr)} TL`],kpis:[['Reel (bugünkü TL) birikim',s.Fr,'TL',2]]}},a:['Reel (bugünkü TL) birikim']}]})()});

/* ===== 2. Konut kredisi ve yeniden yapılandırma ===== */
ytu('ekkredi',{t:'Konut kredisi taksiti ve yeniden yapılandırma',sure:40,figH:230,
base:{P:2400000,a:6,n:40,k:16,a2:4.5,n2:32},
dig:{cols:[['P','Kredi tutarı P [TL]',[1800000,2000000,2200000,2400000,2600000,2800000,3000000,3200000,3400000,3600000]],['a','4 aylık oran a [%]',[5,5.5,6,6.5,7,7.5,8,5.2,6.2,7.2]],['k','Ödenen taksit k',[12,14,16,18,20,22,24,10,8,26]]]},
qf:V=>`Bir aile ${ekN(V.P)} TL konut kredisi çekiyor. Kredi ${V.n} eşit taksitle, 3 ayda bir geri ödenecektir. Kredinin faizi 4 aylık %${num_(V.a)}, aylık bileşik vadelidir. Aile ${V.k}. taksiti ödedikten sonra kalan borcunu yeniden yapılandırıyor: yeni faiz 4 aylık %${num_(V.a2)}, aylık bileşik vadeli ve kalan borç ${V.n2} eşit taksitle (yine 3 ayda bir) ödenecektir.`,
fig:(V,T)=>yCF(T,[[0,2.4,'P'],[1,-1,'A'],[2,-1,'A'],[3,-1,'A'],[V.n-1,-1,'A'],[V.n,-1,'A']],V.n,'3 ay')+T(320,30,`n = ${V.n} taksit, ${V.k}. taksitten sonra yeniden yapılandırma`,'middle'),
giv:V=>[['Kredi tutarı','P',ekN(V.P),'TL'],['Faiz (aylık bileşik)','a','4 aylık %'+num_(V.a),''],['Taksit sayısı / aralığı','n',V.n+' / 3 ay',''],['Yeniden yapılandırma','k',V.k+'. taksitten sonra',''],['Yeni faiz ve taksit','a₂, n₂',`4 aylık %${num_(V.a2)}; ${V.n2}`,'']],
parts:(()=>{const S=V=>{const im=V.a/100/4,i3=(1+im)**3-1,A=V.P*ekAP(i3,V.n),B=A*ekPA(i3,V.n-V.k),im2=V.a2/100/4,i32=(1+im2)**3-1,A2=B*ekAP(i32,V.n2),top=A*V.k+A2*V.n2;return {im,i3,A,B,im2,i32,A2,top,eski:A*V.n}};return [
{p:20,q:'Taksit dönemine (3 aya) ait efektif faiz oranını bulunuz.',calc:V=>{const s=S(V);return {steps:[`Aylık oran: i_ay = %${num_(V.a)}/4 = %${ekP(s.im)}`,`3 aylık efektif oran: i₃ = (1 + i_ay)³ − 1 = %${ekP(s.i3)}`],kpis:[['3 aylık efektif oran, i₃',s.i3*100,'%',4]]}},a:['3 aylık efektif oran, i₃'],txt:'Taksit 3 ayda bir ödendiği için hesaplarda kullanılacak oran mutlaka 3 aylık efektif orandır.'},
{p:25,q:'Başlangıçtaki taksit tutarını bulunuz.',calc:V=>{const s=S(V);return {steps:[`A = P·(A/P, i₃, n) = P·i(1 + i)ⁿ/[(1 + i)ⁿ − 1]`,`A = ${ekN(V.P)}·${fmt(ekAP(s.i3,V.n),6)} = ${ekM(s.A)} TL`],kpis:[['Taksit tutarı, A',s.A,'TL',2]]}},a:['Taksit tutarı, A']},
{p:25,q:'Yeniden yapılandırma anındaki kalan borcu bulunuz.',calc:V=>{const s=S(V);return {steps:[`Kalan borç, ödenmemiş ${V.n-V.k} taksitin ${V.k}. taksit anındaki değeridir`,`B = A·(P/A, i₃, ${V.n-V.k}) = ${ekM(s.A)}·${fmt(ekPA(s.i3,V.n-V.k),5)} = ${ekM(s.B)} TL`],kpis:[['Kalan borç, B',s.B,'TL',2]]}},a:['Kalan borç, B']},
{p:30,q:'Yeni taksit tutarını ve kredinin toplam geri ödemesini bulunuz; yapılandırma olmasaydı ödenecek toplamla karşılaştırınız.',calc:V=>{const s=S(V);return {steps:[`Yeni 3 aylık oran: i₃' = (1 + %${num_(V.a2)}/4)³ − 1 = %${ekP(s.i32)}`,`Yeni taksit: A₂ = B·(A/P, i₃', ${V.n2}) = ${ekM(s.B)}·${fmt(ekAP(s.i32,V.n2),6)} = ${ekM(s.A2)} TL`,`Toplam ödeme: ${V.k}·A + ${V.n2}·A₂ = ${ekM(s.top)} TL`,`Yapılandırmasız toplam: ${V.n}·A = ${ekM(s.eski)} TL`],kpis:[['Yeni taksit, A₂',s.A2,'TL',2],['Yapılandırmalı toplam ödeme',s.top,'TL',2],['Yapılandırmasız toplam ödeme',s.eski,'TL',2]]}},a:['Yeni taksit, A₂','Yapılandırmalı toplam ödeme','Yapılandırmasız toplam ödeme'],txt:'Toplam ödenen TL’yi karşılaştırmak paranın zaman değerini hesaba katmaz; doğru karşılaştırma için iki ödeme planının bugünkü değerleri aynı orandan hesaplanmalıdır.'}]})()});

/* ===== 3. Kompresör değişimi: çeyreklik zamlı enerji tasarrufu ===== */
ytu('eknakit',{t:'Kompresör yenileme: çeyreklik elektrik zammı ile geri ödeme süresi',sure:45,figH:230,
base:{I:480000,E:200000,c:3.2,g:6,iy:40,N:5},
dig:{cols:[['I','Yatırım I [TL]',[400000,420000,440000,460000,480000,500000,520000,540000,560000,580000]],['g','Çeyreklik zam g [%]',[4,4.5,5,5.5,6,6.5,7,7.5,8,5.2]],['iy','Yıllık sermaye maliyeti [%]',[35,37,39,40,42,44,46,48,50,36]]]},
qf:V=>`Bir fabrikada eski vidalı kompresör, ${ekN(V.I)} TL’ye mal olacak değişken devirli yeni bir kompresörle değiştirilecektir. Yeni kompresör yılda ${ekN(V.E)} kWh elektrik tasarrufu sağlamaktadır (tasarruf yıl içinde eşit dağılmaktadır). Elektriğin birim fiyatı ilk çeyrekte ${num_(V.c)} TL/kWh’tir ve her 3 ayda bir %${num_(V.g)} zamlanmaktadır. Tasarruflar her çeyrek sonunda gerçekleşmektedir. Firmanın sermaye maliyeti yıllık %${num_(V.iy)}, ekonomik ömür ${V.N} yıldır. Hurda değer ihmal edilecektir.`,
fig:(V,T)=>yCF(T,[[0,-2.2,'I'],[1,1,'A₁'],[2,1.06,''],[3,1.12,''],[4*V.N-1,1.4,''],[4*V.N,1.48,'A₁(1+g)ⁿ⁻¹']],4*V.N,'çeyrek')+T(320,30,`Geometrik artan seri, g = %${num_(V.g)} / çeyrek`,'middle'),
giv:V=>[['Yatırım','I',ekN(V.I),'TL'],['Yıllık tasarruf','E',ekN(V.E),'kWh'],['İlk çeyrek elektrik fiyatı','c',num_(V.c),'TL/kWh'],['Çeyreklik zam','g','%'+num_(V.g),''],['Sermaye maliyeti (yıllık)','i','%'+num_(V.iy),''],['Ekonomik ömür','N',V.N,'yıl']],
parts:(()=>{const S=V=>{const iq=(1+V.iy/100)**.25-1,g=V.g/100,A1=V.E/4*V.c,n=4*V.N,PV=ekGeoP(A1,g,iq,n),NBD=PV-V.I,nb=Math.log(1+V.I*g/A1)/Math.log(1+g),nd=Math.abs(iq-g)<1e-12?V.I*(1+iq)/A1:Math.log(1-V.I*(iq-g)/A1)/Math.log((1+g)/(1+iq));return {iq,g,A1,n,PV,NBD,nb,nd}};return [
{p:20,q:'Çeyreklik (3 aylık) iskonto oranını ve ilk çeyrekteki tasarruf tutarını bulunuz.',calc:V=>{const s=S(V);return {steps:[`Yıllık efektif oran çeyreğe indirgenir: i_ç = (1 + ${fmt(V.iy/100,4)})^(1/4) − 1 = %${ekP(s.iq)}`,`İlk çeyrek tasarrufu: A₁ = (E/4)·c = (${ekN(V.E)}/4)·${num_(V.c)} = ${ekM(s.A1)} TL`],kpis:[['Çeyreklik oran, i_ç',s.iq*100,'%',4],['İlk çeyrek tasarrufu, A₁',s.A1,'TL',2]]}},a:['Çeyreklik oran, i_ç','İlk çeyrek tasarrufu, A₁']},
{p:30,q:'Ekonomik ömür boyunca sağlanan tasarrufların bugünkü değerini ve yatırımın net bugünkü değerini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Geometrik artan seri, n = 4·${V.N} = ${s.n} çeyrek`,`P = A₁·[1 − (1 + g)ⁿ(1 + i)⁻ⁿ]/(i − g) = ${ekM(s.A1)}·[1 − ${fmt(1+s.g,4)}^${s.n}·${fmt(1+s.iq,6)}^−${s.n}]/(${fmt(s.iq,6)} − ${fmt(s.g,4)}) = ${ekM(s.PV)} TL`,`NBD = P − I = ${ekM(s.PV)} − ${ekN(V.I)} = ${ekM(s.NBD)} TL`],kpis:[['Tasarrufların bugünkü değeri',s.PV,'TL',2],['Net bugünkü değer, NBD',s.NBD,'TL',2]]}},a:['Tasarrufların bugünkü değeri','Net bugünkü değer, NBD']},
{p:25,q:'Basit geri ödeme süresini (paranın zaman değerini ihmal ederek) bulunuz.',calc:V=>{const s=S(V);return {steps:[`Zamlı tasarrufların toplamı: A₁·[(1 + g)ⁿ − 1]/g = I`,`n = ln(1 + I·g/A₁)/ln(1 + g) = ln(1 + ${ekN(V.I)}·${fmt(s.g,4)}/${ekM(s.A1)})/ln(${fmt(1+s.g,4)}) = ${fmt(s.nb,3)} çeyrek`,`≈ ${fmt(s.nb/4,3)} yıl`],kpis:[['Basit geri ödeme süresi',s.nb,'çeyrek',3]]}},a:['Basit geri ödeme süresi']},
{p:25,q:'Dinamik (düzeltilmiş) geri ödeme süresini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Tasarrufların bugünkü değeri yatırıma eşitlenir: A₁·[1 − ((1 + g)/(1 + i))ⁿ]/(i − g) = I`,`n = ln[1 − I·(i − g)/A₁]/ln[(1 + g)/(1 + i)] = ln[1 − ${ekN(V.I)}·(${fmt(s.iq-s.g,6)})/${ekM(s.A1)}]/ln(${fmt((1+s.g)/(1+s.iq),6)}) = ${fmt(s.nd,3)} çeyrek`,`≈ ${fmt(s.nd/4,3)} yıl ${s.nd<=s.n?'(ömür içinde, yatırım kendini öder)':'(ömürden uzun, yatırım kendini ödemez)'}`],kpis:[['Dinamik geri ödeme süresi',s.nd,'çeyrek',3]]}},a:['Dinamik geri ödeme süresi'],txt:'Dinamik süre her zaman basit süreden uzundur, çünkü ileriki tasarruflar indirgenerek daha az sayılır.'}]})()});

/* ===== 4. Kazan değişimi: bugünkü değer, yıllık değer ve ek yatırımın geri ödeme oranı ===== */
ytu('eknakit',{t:'Kazan seçimi: bugünkü değer, yıllık değer ve ek yatırımın geri ödeme oranı',sure:50,figH:230,
base:{IA:900000,FA:320000,MA:25000,GA:6000,SA:90000,IB:1450000,FB:220000,MB:18000,GB:3000,SB:160000,n:10,i:30,e:20},
dig:{cols:[['IB','B kazanı fiyatı [TL]',[1300000,1350000,1400000,1450000,1500000,1550000,1600000,1650000,1700000,1250000]],['e','Yakıt fiyat artışı e [%/yıl]',[15,16,17,18,19,20,21,22,23,24]],['i','Sermaye maliyeti i [%]',[25,26,27,28,29,30,31,32,33,34]]]},
qf:V=>`Bir tesisin ısıtma ihtiyacı için iki kazan alternatifi incelenmektedir. A kazanı ${ekN(V.IA)} TL’dir; ilk yıl yakıt gideri ${ekN(V.FA)} TL, ilk yıl bakım gideri ${ekN(V.MA)} TL olup bakım her yıl ${ekN(V.GA)} TL artmaktadır; ömür sonu hurda değeri ${ekN(V.SA)} TL’dir. Yoğuşmalı B kazanı ${ekN(V.IB)} TL’dir; ilk yıl yakıt gideri ${ekN(V.FB)} TL, ilk yıl bakım gideri ${ekN(V.MB)} TL olup bakım her yıl ${ekN(V.GB)} TL artmaktadır; hurda değeri ${ekN(V.SB)} TL’dir. Yakıt fiyatları her yıl %${num_(V.e)} artmaktadır. Ekonomik ömür ${V.n} yıl, sermaye maliyeti %${num_(V.i)}’dur. Giderler yıl sonunda oluşmaktadır.`,
fig:(V,T)=>yCF(T,[[0,-3,'I'],[1,-1,'F₁+M₁'],[2,-1.15,''],[3,-1.3,''],[V.n-1,-1.7,''],[V.n,-1.85,''],[V.n,1,'S']],V.n,'yıl')+T(320,30,`Yakıt: geometrik (e = %${num_(V.e)}), bakım: aritmetik (G)`,'middle'),
giv:V=>[['Satın alma','I_A; I_B',`${ekN(V.IA)}; ${ekN(V.IB)}`,'TL'],['İlk yıl yakıt','F_A; F_B',`${ekN(V.FA)}; ${ekN(V.FB)}`,'TL'],['İlk yıl bakım / artış','M; G',`A: ${ekN(V.MA)} / ${ekN(V.GA)}; B: ${ekN(V.MB)} / ${ekN(V.GB)}`,'TL'],['Hurda değer','S_A; S_B',`${ekN(V.SA)}; ${ekN(V.SB)}`,'TL'],['Yakıt artışı','e','%'+num_(V.e),''],['Ömür; sermaye maliyeti','n; i',`${V.n}; %${num_(V.i)}`,'']],
parts:(()=>{const S=V=>{const i=V.i/100,e=V.e/100,n=V.n,pw=(I,F,M,G,Sv)=>{const f=ekGeoP(F,e,i,n),m=M*ekPA(i,n)+G*ekPG(i,n),s=Sv*ekPF(i,n);return {f,m,s,P:I+f+m-s}},A=pw(V.IA,V.FA,V.MA,V.GA,V.SA),B=pw(V.IB,V.FB,V.MB,V.GB,V.SB),cf=[-(V.IB-V.IA)];for(let t=1;t<=n;t++)cf.push((V.FA-V.FB)*(1+e)**(t-1)+(V.MA-V.MB)+(V.GA-V.GB)*(t-1)+(t===n?V.SB-V.SA:0));return {i,e,A,B,AWA:A.P*ekAP(i,n),AWB:B.P*ekAP(i,n),cf,r:ekIRR(cf)}};
const pwSteps=(V,s,X,k)=>[`Yakıt (geometrik): P_F = F₁·[1 − (1 + e)ⁿ(1 + i)⁻ⁿ]/(i − e) = ${ekN(V['F'+k])}·[1 − ${fmt(1+s.e,2)}^${V.n}·${fmt(1+s.i,2)}^−${V.n}]/(${fmt(s.i-s.e,2)}) = ${ekM(X.f)} TL`,`Bakım: P_M = M·(P/A, i, n) + G·(P/G, i, n) = ${ekN(V['M'+k])}·${fmt(ekPA(s.i,V.n),5)} + ${ekN(V['G'+k])}·${fmt(ekPG(s.i,V.n),5)} = ${ekM(X.m)} TL`,`Hurda: P_S = S·(1 + i)⁻ⁿ = ${ekN(V['S'+k])}·${fmt(ekPF(s.i,V.n),6)} = ${ekM(X.s)} TL`,`Toplam: BD_${k} = I + P_F + P_M − P_S = ${ekN(V['I'+k])} + ${ekM(X.f)} + ${ekM(X.m)} − ${ekM(X.s)} = ${ekM(X.P)} TL`];return [
{p:25,q:'A kazanının giderlerinin bugünkü değerini bulunuz.',calc:V=>{const s=S(V);return {steps:pwSteps(V,s,s.A,'A'),kpis:[['A kazanı gider bugünkü değeri, BD_A',s.A.P,'TL',2]]}},a:['A kazanı gider bugünkü değeri, BD_A']},
{p:25,q:'B kazanının giderlerinin bugünkü değerini bulunuz.',calc:V=>{const s=S(V);return {steps:pwSteps(V,s,s.B,'B'),kpis:[['B kazanı gider bugünkü değeri, BD_B',s.B.P,'TL',2]]}},a:['B kazanı gider bugünkü değeri, BD_B']},
{p:20,q:'Yıllık değer yöntemiyle hangi kazanın ekonomik olduğunu belirleyiniz.',calc:V=>{const s=S(V);return {steps:[`YD = BD·(A/P, i, n), (A/P, %${num_(V.i)}, ${V.n}) = ${fmt(ekAP(s.i,V.n),6)}`,`YD_A = ${ekM(s.AWA)} TL/yıl ; YD_B = ${ekM(s.AWB)} TL/yıl`,`Gider karşılaştırmasında küçük olan seçilir → ${s.AWA<s.AWB?'A':'B'} kazanı ekonomiktir`],kpis:[['A kazanı yıllık gideri, YD_A',s.AWA,'TL/yıl',2],['B kazanı yıllık gideri, YD_B',s.AWB,'TL/yıl',2]]}},a:['A kazanı yıllık gideri, YD_A','B kazanı yıllık gideri, YD_B']},
{p:30,q:'B kazanı için yapılan ek yatırımın geri ödeme oranını (iç kârlılık oranı) bulunuz ve sonucu yorumlayınız.',calc:V=>{const s=S(V),r1=Math.floor(s.r*100)/100,r2=r1+.01,n1=ekNPV(s.cf,r1),n2=ekNPV(s.cf,r2);return {steps:[`Fark akışı (B − A): 0. yıl −${ekN(V.IB-V.IA)} TL; t. yıl tasarruf = (F_A − F_B)(1 + e)^(t−1) + (M_A − M_B) + (G_A − G_B)(t − 1); son yıl + (S_B − S_A)`,`1. yıl tasarrufu ${ekM(s.cf[1])} TL, ${V.n}. yıl ${ekM(s.cf[V.n])} TL`,`r₁ = %${fmt(r1*100,0)} → BD = ${ekM(n1)} ; r₂ = %${fmt(r2*100,0)} → BD = ${ekM(n2)}`,`Enterpolasyon: r ≈ r₁ + (r₂ − r₁)·BD₁/(BD₁ − BD₂) = %${fmt((r1+(r2-r1)*n1/(n1-n2))*100,3)} (kesin çözüm %${fmt(s.r*100,3)})`,`r ${s.r>=s.i?'≥':'<'} i = %${num_(V.i)} → ek yatırım ${s.r>=s.i?'kârlıdır, B seçilmelidir':'kârlı değildir, A seçilmelidir'}`],kpis:[['Ek yatırımın geri ödeme oranı, r',s.r*100,'%',2]]}},a:['Ek yatırımın geri ödeme oranı, r'],txt:'Ek yatırımın geri ödeme oranı sermaye maliyetinden büyükse pahalı alternatif seçilir. Bu sonuç bugünkü değer karşılaştırmasıyla her zaman aynı çıkar.'}]})()});

/* ===== 5. Frekans konvertörü: kabul edilebilir en büyük yatırım ===== */
ytu('ekfaktor',{t:'Frekans konvertörü: kabul edilebilir en yüksek yatırım tutarı',sure:35,figH:230,
base:{Pm:75,h:6000,s:22,c:3,g:25,i:35,n:8,Iv:650000},
dig:{cols:[['Pm','Motor gücü [kW]',[45,55,75,90,110,132,160,37,30,22]],['s','Enerji tasarrufu s [%]',[18,19,20,21,22,23,24,25,26,27]],['g','Elektrik zammı g [%/yıl]',[20,21,22,23,24,25,26,27,28,30]]]},
qf:V=>`Bir pompa istasyonunda ${V.Pm} kW gücündeki motor yılda ${ekN(V.h)} saat tam yükte çalışmaktadır. Motora frekans konvertörü takılırsa enerji tüketiminin %${num_(V.s)} azalacağı hesaplanmıştır. Elektrik fiyatı ilk yıl ${num_(V.c)} TL/kWh olup her yıl %${num_(V.g)} artacaktır. Konvertörün ekonomik ömrü ${V.n} yıl, işletmenin sermaye maliyeti %${num_(V.i)}’tir. Tasarruflar yıl sonlarında gerçekleşmektedir.`,
fig:(V,T)=>yCF(T,[[0,-2.4,'I_maks = ?'],[1,1,'A₁'],[2,1.25,''],[3,1.5,''],[V.n-1,2,''],[V.n,2.3,'A₁(1+g)ⁿ⁻¹']],V.n,'yıl'),
giv:V=>[['Motor gücü','P',V.Pm,'kW'],['Yıllık çalışma','t',ekN(V.h),'h'],['Enerji tasarrufu','s','%'+num_(V.s),''],['İlk yıl elektrik fiyatı','c',num_(V.c),'TL/kWh'],['Yıllık zam','g','%'+num_(V.g),''],['Ömür; sermaye maliyeti','n; i',`${V.n}; %${num_(V.i)}`,'']],
parts:(()=>{const S=V=>{const i=V.i/100,g=V.g/100,kWh=V.Pm*V.h*V.s/100,A1=kWh*V.c,P=ekGeoP(A1,g,i,V.n),Iv=Math.round(P*0.7/10000)*10000,NBD=P-Iv,nb=Math.log(1+Iv*g/A1)/Math.log(1+g);return {i,g,kWh,A1,P,Iv,NBD,nb}};return [
{p:25,q:'İlk yıl sağlanan enerji ve para tasarrufunu bulunuz.',calc:V=>{const s=S(V);return {steps:[`Enerji tasarrufu: E = P·t·s = ${V.Pm}·${ekN(V.h)}·${fmt(V.s/100,2)} = ${ekN(s.kWh)} kWh/yıl`,`Para tasarrufu: A₁ = E·c = ${ekN(s.kWh)}·${num_(V.c)} = ${ekM(s.A1)} TL`],kpis:[['Yıllık enerji tasarrufu',s.kWh,'kWh',0],['İlk yıl tasarrufu, A₁',s.A1,'TL',2]]}},a:['Yıllık enerji tasarrufu','İlk yıl tasarrufu, A₁']},
{p:40,q:'Konvertör için ödenebilecek en yüksek fiyatı bulunuz.',calc:V=>{const s=S(V);return {steps:[`Yatırım, tasarrufların bugünkü değerini aşmamalıdır (NBD ≥ 0)`,`Geometrik artan seri: P = A₁·[1 − (1 + g)ⁿ(1 + i)⁻ⁿ]/(i − g)`,`P = ${ekM(s.A1)}·[1 − ${fmt(1+s.g,2)}^${V.n}·${fmt(1+s.i,2)}^−${V.n}]/(${fmt(s.i,2)} − ${fmt(s.g,2)}) = ${ekM(s.P)} TL`],kpis:[['En yüksek yatırım tutarı, I_maks',s.P,'TL',2]]}},a:['En yüksek yatırım tutarı, I_maks'],txt:'Bu tutar, yatırımın geri ödeme oranının sermaye maliyetine tam eşit olduğu (NBD = 0) fiyattır.'},
{p:35,q:'Konvertörün piyasa fiyatı, bulduğunuz en yüksek tutarın yaklaşık %70’i kadardır (10 000 TL’ye yuvarlanmış). Bu fiyat için net bugünkü değeri ve basit geri ödeme süresini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Piyasa fiyatı: I ≈ 0,70·${ekM(s.P)} → ${ekN(s.Iv)} TL`,`NBD = P − I = ${ekM(s.P)} − ${ekN(s.Iv)} = ${ekM(s.NBD)} TL`,`Basit geri ödeme (zamlı tasarruflarla): n = ln(1 + I·g/A₁)/ln(1 + g) = ${fmt(s.nb,3)} yıl`],kpis:[['Net bugünkü değer, NBD',s.NBD,'TL',2],['Basit geri ödeme süresi',s.nb,'yıl',3]]}},a:['Net bugünkü değer, NBD','Basit geri ödeme süresi']}]})()});

/* Sınav tarzı İmalat 2 ve Kütle Transferi soruları (özgün değerlerle) */
const ykB=(T,x,y,w,h,t)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+(t?T(x+w/2,y+h/2+5,t,'middle'):'');

/* ===== İMALAT 1: delme, HSS ve karbür matkap ===== */
ytu('talasli',{t:'Paslanmaz çelikte delme: HSS ve karbür matkapla devir ve işleme süresi',sure:25,figH:220,
base:{D:12,L:18,Vh:18,Vw:75,f:.12,lg:2},
dig:{cols:[['D','Delik çapı D [mm]',[8,9,10,11,12,13,14,15,16,7]],['L','Parça kalınlığı L [mm]',[12,14,16,18,20,22,24,25,28,30]],['Vw','Karbür kesme hızı [m/dk]',[60,62,65,68,70,72,75,78,80,85]]]},
qf:V=>`Kalınlığı ${V.L} mm olan paslanmaz çelik bir plakaya ${V.D} mm çapında boydan boya delik delinecektir. İşlem HSS helisel matkapla ve karbür (WC) yekpare matkapla ayrı ayrı değerlendirilecektir. Kesme hızları HSS için ${V.Vh} m/dk, karbür için ${V.Vw} m/dk’dır. Matkap giriş ve çıkış payları ${V.lg}’şer mm, ilerleme f = ${num_(V.f)} mm/dev’dir. Tezgâhın standart devirleri 400 – 800 – 1250 – 2000 – 3150 dev/dk’dır.`,
fig:(V,T)=>ykB(T,180,90,280,60,'')+`<rect x="${320-V.D*2}" y="90" width="${V.D*4}" height="60" fill="var(--bg)" stroke="var(--hot)" stroke-dasharray="5 4"/>`+yAr(320,20,320,84,'var(--hot)')+T(330,40,`Matkap Ø${V.D} mm`,'start')+yDim(480,90,480,150,`${V.L} mm`,32,4)+T(190,180,'Paslanmaz çelik plaka','start'),
giv:V=>[['Delik çapı','D',V.D,'mm'],['Parça kalınlığı','L',V.L,'mm'],['Kesme hızı (HSS; WC)','V',`${V.Vh}; ${V.Vw}`,'m/dk'],['İlerleme','f',num_(V.f),'mm/dev'],['Giriş + çıkış payı','',`${V.lg} + ${V.lg}`,'mm']],
parts:(()=>{const RP=[400,800,1250,2000,3150],S=V=>{const nh=1000*V.Vh/(Math.PI*V.D),nw=1000*V.Vw/(Math.PI*V.D),sel=n=>RP.filter(x=>x<=n).pop()||RP[0],sh=sel(nh),sw=sel(nw),Lt=V.L+2*V.lg;return {nh,nw,sh,sw,Lt,th:Lt/(V.f*sh),tw:Lt/(V.f*sw)}};return [
{p:50,q:'Her iki matkap için gerekli devir sayısını bulunuz ve standart devirlerden seçim yapınız. Seçiminizin nedenini açıklayınız.',calc:V=>{const s=S(V);return {steps:[`HSS: n = 1000·V/(π·D) = 1000·${V.Vh}/(π·${V.D}) = ${fmt(s.nh,1)} dev/dk → seçilen ${s.sh} dev/dk`,`Karbür: n = 1000·${V.Vw}/(π·${V.D}) = ${fmt(s.nw,1)} dev/dk → seçilen ${s.sw} dev/dk`,`Neden: hesaplanan devri aşmayan en yakın standart devir seçilir; daha büyük devir kesme hızını önerilenin üstüne çıkarır ve takım ömrü hızla düşer (Taylor bağıntısı).`],kpis:[['HSS hesaplanan devir',s.nh,'dev/dk',1],['HSS seçilen devir',s.sh,'dev/dk',0],['Karbür hesaplanan devir',s.nw,'dev/dk',1],['Karbür seçilen devir',s.sw,'dev/dk',0]]}},a:['HSS hesaplanan devir','HSS seçilen devir','Karbür hesaplanan devir','Karbür seçilen devir']},
{p:50,q:'İki matkap için esas işleme süresini bulunuz ve karşılaştırınız.',calc:V=>{const s=S(V);return {steps:[`Toplam boy: L = ${V.L} + ${V.lg} + ${V.lg} = ${s.Lt} mm`,`HSS: T_h = L·i/(f·n) = ${s.Lt}/(${num_(V.f)}·${s.sh}) = ${fmt(s.th,3)} dk`,`Karbür: T_h = ${s.Lt}/(${num_(V.f)}·${s.sw}) = ${fmt(s.tw,3)} dk`,`Karbür matkap işlemi ${fmt(s.th/s.tw,2)} kat hızlı yapar.`],kpis:[['HSS işleme süresi',s.th,'dk',3],['Karbür işleme süresi',s.tw,'dk',3]]}},a:['HSS işleme süresi','Karbür işleme süresi'],txt:'Karbür takımlar sıcak sertlikleri yüksek olduğu için çok daha yüksek kesme hızlarında çalışabilir; pahalı olmalarına rağmen seri üretimde parça başı maliyeti düşürür.'}]})()});

/* ===== İMALAT 2: Chvorinov, üç geometri ===== */
ytu('dokum',{t:'Chvorinov kuralı: küre, silindir ve küpün katılaşma süreleri',sure:25,figH:200,
base:{V:1500,C:3,LD:1},
dig:{cols:[['V','Hacim V [cm³]',[800,900,1000,1200,1500,1800,2000,2500,600,700]],['C','Kalıp sabiti C [dk/cm²]',[2.5,2.8,3,3.2,3.5,3.8,4,4.2,4.5,2.2]],['LD','Silindir L/D',[1,1,1,1.5,1.5,2,2,.8,.8,1.2]]]},
qf:V=>`Aynı döküm alaşımı ve aynı kalıp kullanılarak hacimleri eşit (V = ${ekN(V.V)} cm³) üç parça dökülecektir: (1) küre, (2) L/D = ${num_(V.LD)} olan silindir, (3) küp. Chvorinov kuralında n = 2 alınacaktır.`,
fig:(V,T)=>`<circle cx="140" cy="100" r="55" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+ykB(T,280,45,90,110,'')+ykB(T,450,50,100,100,'')+T(140,185,'(1) Küre','middle')+T(325,185,`(2) Silindir L/D = ${num_(V.LD)}`,'middle')+T(500,185,'(3) Küp','middle'),
giv:V=>[['Hacim (her parça)','V',ekN(V.V),'cm³'],['Silindir boy/çap','L/D',num_(V.LD),''],['Kalıp sabiti','C',num_(V.C),'dk/cm²'],['Üs','n','2','']],
parts:(()=>{const S=V=>{const r=Math.cbrt(3*V.V/(4*Math.PI)),As=4*Math.PI*r*r,D=Math.cbrt(4*V.V/(Math.PI*V.LD)),Ac=Math.PI*D*D/2+Math.PI*D*V.LD*D,a=Math.cbrt(V.V),Ak=6*a*a,M=[V.V/As,V.V/Ac,V.V/Ak];return {r,As,D,Ac,a,Ak,M,T:M.map(m=>V.C*m*m)}};return [
{p:40,q:'Her parçanın yüzey alanını ve döküm modülünü (V/A) bulunuz; katılaşma sürelerini küreye göre oranlayınız.',calc:V=>{const s=S(V);return {steps:[`Küre: r = (3V/4π)^(1/3) = ${fmt(s.r,4)} cm, A = 4πr² = ${fmt(s.As,2)} cm², V/A = ${fmt(s.M[0],4)} cm`,`Silindir: D = (4V/(π·L/D))^(1/3) = ${fmt(s.D,4)} cm, A = πD²/2 + πDL = ${fmt(s.Ac,2)} cm², V/A = ${fmt(s.M[1],4)} cm`,`Küp: a = V^(1/3) = ${fmt(s.a,4)} cm, A = 6a² = ${fmt(s.Ak,2)} cm², V/A = ${fmt(s.M[2],4)} cm`,`Oranlar (n = 2): TST_sil/TST_küre = ${fmt((s.M[1]/s.M[0])**2,4)} ; TST_küp/TST_küre = ${fmt((s.M[2]/s.M[0])**2,4)}`],kpis:[['Küre modülü',s.M[0],'cm',4],['Silindir modülü',s.M[1],'cm',4],['Küp modülü',s.M[2],'cm',4],['Silindir / küre süre oranı',(s.M[1]/s.M[0])**2,'',4],['Küp / küre süre oranı',(s.M[2]/s.M[0])**2,'',4]]}},a:['Küre modülü','Silindir modülü','Küp modülü','Silindir / küre süre oranı','Küp / küre süre oranı']},
{p:20,q:'Sonuçlara göre en iyi besleyici (çıkıcı) hangi geometri olur? Açıklayınız.',calc:V=>{const s=S(V);return {steps:[`En büyük V/A küreye aittir (${fmt(s.M[0],4)} cm); aynı hacimde en geç katılaşan şekil küredir.`,`Besleyici parçadan sonra katılaşmalıdır, bu nedenle en iyi besleyici küredir. Kalıplama kolaylığı nedeniyle pratikte H/D ≈ 1 – 1,5 olan silindir kullanılır.`],kpis:[['En büyük döküm modülü (küre)',s.M[0],'cm',4]]}},a:['En büyük döküm modülü (küre)']},
{p:40,q:'C kalıp sabiti için her parçanın toplam katılaşma süresini bulunuz.',calc:V=>{const s=S(V);return {steps:[`TST = C·(V/A)²`,`Küre: ${num_(V.C)}·${fmt(s.M[0],4)}² = ${fmt(s.T[0],3)} dk`,`Silindir: ${num_(V.C)}·${fmt(s.M[1],4)}² = ${fmt(s.T[1],3)} dk`,`Küp: ${num_(V.C)}·${fmt(s.M[2],4)}² = ${fmt(s.T[2],3)} dk`],kpis:[['Küre TST',s.T[0],'dk',3],['Silindir TST',s.T[1],'dk',3],['Küp TST',s.T[2],'dk',3]]}},a:['Küre TST','Silindir TST','Küp TST']}]})()});

/* ===== İMALAT 3: cıvata başı yığma ===== */
ytu('yigma',{t:'Soğuk yığma: cıvata başı için çıkıntı boyu ve kuvvet',sure:25,figH:220,
base:{d0:6,Dh:10,h:3,K:650,n:.2,mu:.12},
dig:{cols:[['d0','Tel çapı d₀ [mm]',[4,4.5,5,5.5,6,6.5,7,7.5,8,3.5]],['K','Dayanım katsayısı K [MPa]',[520,550,580,600,620,650,680,700,720,750]],['mu','Sürtünme katsayısı μ',[.1,.11,.12,.13,.14,.15,.1,.12,.14,.16]]]},
qf:V=>`Küçük bir cıvatanın başı, ${num_(V.d0)} mm çaplı çelik telden açık kalıpta soğuk yığma ile şekillendirilecektir. Baş çapı ${fmt(V.d0*5/3,2)} mm, kalınlığı ${num_(V.h)} mm olacaktır. Malzemenin dayanım katsayısı ${V.K} MPa, pekleşme üssü ${num_(V.n)}, kalıp–parça ara yüzeyindeki sürtünme katsayısı ${num_(V.mu)}’dir.`,
fig:(V,T)=>ykB(T,280,20,80,26,'')+ykB(T,305,46,30,150,'')+yDim(270,20,270,46,'h',-12,4)+yDim(280,12,360,12,'D',0,-2)+yDim(305,205,335,205,'d₀',0,14)+yAr(320,-4,320,16,'var(--hot)')+T(380,40,'Baş (yığılan bölge)','start')+T(345,130,'Tel (kalıp içinde)','start'),
giv:V=>[['Tel çapı','d₀',num_(V.d0),'mm'],['Baş çapı; kalınlığı','D; h',`${fmt(V.d0*5/3,2)}; ${num_(V.h)}`,'mm'],['Dayanım katsayısı','K',V.K,'MPa'],['Pekleşme üssü','n',num_(V.n),''],['Sürtünme katsayısı','μ',num_(V.mu),'']],
parts:(()=>{const S=V=>{const Dh=V.d0*5/3,Vh=Math.PI*Dh*Dh*V.h/4,h0=Vh/(Math.PI*V.d0**2/4),e=Math.log(h0/V.h),Yf=V.K*e**V.n,Kf=1+.4*V.mu*Dh/V.h,A=Math.PI*Dh*Dh/4;return {Dh,Vh,h0,e,Yf,Kf,A,F:Kf*Yf*A}};return [
{p:40,q:'Başı oluşturmak için kalıptan dışarı çıkması gereken tel boyunu bulunuz.',calc:V=>{const s=S(V);return {steps:[`Hacim sabitliği: V = πD²h/4 = π·${fmt(s.Dh,3)}²·${num_(V.h)}/4 = ${fmt(s.Vh,2)} mm³`,`h₀ = V/(πd₀²/4) = ${fmt(s.Vh,2)}/${fmt(Math.PI*V.d0**2/4,3)} = ${fmt(s.h0,3)} mm`],kpis:[['Başın hacmi',s.Vh,'mm³',2],['Çıkıntı boyu, h₀',s.h0,'mm',3]]}},a:['Başın hacmi','Çıkıntı boyu, h₀']},
{p:60,q:'Zımbanın uygulaması gereken maksimum kuvveti bulunuz.',calc:V=>{const s=S(V);return {steps:[`ε = ln(h₀/h) = ln(${fmt(s.h0,3)}/${num_(V.h)}) = ${fmt(s.e,4)}`,`Y_f = K·εⁿ = ${V.K}·${fmt(s.e,4)}^${num_(V.n)} = ${fmt(s.Yf,2)} MPa`,`K_f = 1 + 0,4·μ·D/h = 1 + 0,4·${num_(V.mu)}·${fmt(s.Dh,3)}/${num_(V.h)} = ${fmt(s.Kf,4)}`,`F = K_f·Y_f·A = ${fmt(s.Kf,4)}·${fmt(s.Yf,2)}·${fmt(s.A,3)} = ${fmt(s.F,0)} N`],kpis:[['Akma gerilmesi, Y_f',s.Yf,'MPa',2],['Maksimum kuvvet, F',s.F/1000,'kN',3]]}},a:['Akma gerilmesi, Y_f','Maksimum kuvvet, F'],txt:'Kuvvet şekillendirmenin sonunda en büyüktür: malzeme en çok pekleşmiştir ve D/h oranı büyüdüğü için sürtünme etkisi en fazladır.'}]})()});

/* ===== KÜTLE 1: küresel tanktan helyum yayınımı ===== */
ytu('kfick',{t:'Küresel silika tanktan helyum yayınımı ve basınç düşümü',sure:30,figH:220,
base:{Di:2,t:1.2,P:6,T:293,S:.00045,D:4e-14},
dig:{cols:[['Di','Tank iç çapı [m]',[1,1.2,1.5,1.8,2,2.2,2.5,2.8,3,1.6]],['t','Cidar kalınlığı [cm]',[.8,1,1.2,1.5,2,.6,1.1,1.3,1.8,2.5]],['P','Helyum basıncı [bar]',[3,4,5,6,7,8,9,10,4.5,5.5]]]},
qf:V=>`İç çapı ${num_(V.Di)} m, cidar kalınlığı ${num_(V.t)} cm olan erimiş silikadan (SiO₂) küresel bir tankta ${V.T} K sıcaklık ve ${num_(V.P)} bar basınçta helyum depolanmaktadır. Tank havalandırılan bir ortamdadır. ${V.T} K’de helyumun silikadaki çözünürlüğü ${num_(V.S)} kmol/m³·bar, yayınım katsayısı ${num_(V.D*1e14)}·10⁻¹⁴ m²/s’dir. Helyumun mol kütlesi 4 kg/kmol’dür.`,
fig:(V,T)=>`<circle cx="230" cy="110" r="86" fill="var(--l2)" stroke="var(--co)" stroke-width="2"/><circle cx="230" cy="110" r="74" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`+T(230,105,'He','middle')+T(230,125,`${num_(V.P)} bar, ${V.T} K`,'middle')+yAr(316,110,380,110,'var(--hot)')+yAr(290,50,336,16,'var(--hot)')+T(390,114,'He yayınımı → hava','start')+yDim(156,110,304,110,`Dᵢ = ${num_(V.Di)} m`,0,-8),
giv:V=>[['İç çap; cidar kalınlığı','Dᵢ; t',`${num_(V.Di)} m; ${num_(V.t)} cm`,''],['Basınç; sıcaklık','P; T',`${num_(V.P)} bar; ${V.T} K`,''],['Çözünürlük','S',num_(V.S),'kmol/m³·bar'],['Yayınım katsayısı','D_AB',`${num_(V.D*1e14)}·10⁻¹⁴`,'m²/s']],
parts:(()=>{const S=V=>{const r1=V.Di/2,r2=r1+V.t/100,C1=V.S*V.P,N=4*Math.PI*r1*r2*V.D*C1/(r2-r1),m=4*N,Vt=4/3*Math.PI*r1**3,n0=V.P*100*Vt/(8.314*V.T),dn=N*7*24*3600,dP=dn*8.314*V.T/Vt;return {r1,r2,C1,N,m,Vt,n0,dn,dP}};return [
{p:30,q:'Cidarın iç ve dış yüzeyindeki helyum derişimlerini bulunuz.',calc:V=>{const s=S(V);return {steps:[`İç yüzey: C₁ = S·P = ${num_(V.S)}·${num_(V.P)} = ${sig(s.C1,4)} kmol/m³`,`Dış yüzey: atmosferdeki helyum ihmal edilebilir → C₂ ≈ 0`],kpis:[['İç yüzey derişimi, C₁',s.C1,'kmol/m³',-1]]}},a:['İç yüzey derişimi, C₁']},
{p:40,q:'Helyumun molar ve kütlesel kaçış hızını bulunuz.',calc:V=>{const s=S(V);return {steps:[`r₁ = ${fmt(s.r1,4)} m ; r₂ = ${fmt(s.r2,4)} m`,`Ṅ = 4π·r₁·r₂·D_AB·(C₁ − C₂)/(r₂ − r₁) = 4π·${fmt(s.r1,4)}·${fmt(s.r2,4)}·${sig(V.D)}·${sig(s.C1,4)}/${fmt(s.r2-s.r1,4)} = ${sig(s.N,4)} kmol/s`,`ṁ = Ṅ·M = ${sig(s.N,4)}·4 = ${sig(s.m,4)} kg/s`],kpis:[['Molar kaçış hızı, Ṅ',s.N,'kmol/s',-1],['Kütlesel kaçış hızı, ṁ',s.m,'kg/s',-1]]}},a:['Molar kaçış hızı, Ṅ','Kütlesel kaçış hızı, ṁ']},
{p:30,q:'Bir haftada tanktaki basınç ne kadar düşer?',calc:V=>{const s=S(V);return {steps:[`Tank hacmi: V = (4/3)πr₁³ = ${fmt(s.Vt,4)} m³ ; mol sayısı: n = PV/(R_uT) = ${fmt(s.n0,5)} kmol`,`Bir haftada kaçan: Δn = Ṅ·Δt = ${sig(s.N,4)}·604800 = ${sig(s.dn,4)} kmol`,`Basınç düşümü: ΔP = Δn·R_u·T/V = ${sig(s.dP,4)} kPa → ihmal edilebilir`],kpis:[['Bir haftada kaçan helyum',s.dn,'kmol',-1],['Basınç düşümü, ΔP',s.dP,'kPa',-1]]}},a:['Bir haftada kaçan helyum','Basınç düşümü, ΔP'],txt:'Katılarda yayınım katsayısı çok küçük olduğundan sızıntı hızları, kaçağın sızdırmazlık elemanlarından mı yoksa cidardan mı olduğunu anlamak için kıyas değeri olarak kullanılır.'}]})()});

/* ===== KÜTLE 2: sementasyon ===== */
ytu('kgecici',{t:'Dişli yüzeyinin karbürlenmesi (sementasyon)',sure:30,figH:200,
base:{wi:.18,ws:1.1,D:3.5e-11,x:.6,t:5,wh:.5,x2:1},
dig:{cols:[['wi','Başlangıç karbonu [%]',[.1,.12,.15,.18,.2,.22,.15,.18,.2,.12]],['D','D_AB [×10⁻¹¹ m²/s]',[2.5e-11,3e-11,3.5e-11,4e-11,4.5e-11,5e-11,5.5e-11,6e-11,2e-11,3.2e-11]],['t','Süre t [saat]',[3,4,5,6,7,8,4.5,5.5,6.5,3.5]]]},
qf:V=>`Karbon oranı %${num_(V.wi)} olan bir çelik dişli, yüzey karbon oranının %${num_(V.ws)}’de tutulduğu karbürleme fırınında ${V.t} saat bekletilecektir. Fırın sıcaklığında karbonun çelikteki yayınım katsayısı ${num_(+(V.D*1e11).toFixed(2))}·10⁻¹¹ m²/s’dir. Dişli yarı sonsuz ortam kabul edilecektir.`,
fig:(V,T)=>`<rect x="60" y="40" width="500" height="120" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><rect x="60" y="40" width="40" height="120" fill="var(--co)" opacity=".35"/>`+T(80,30,`w_s = %${num_(V.ws)}`,'middle')+T(330,105,`Çelik, w_i = %${num_(V.wi)}`,'middle')+yAr(20,100,56,100,'var(--hot)')+T(18,90,'C','middle')+yDim(60,175,160,175,'x',0,14),
giv:V=>[['Başlangıç karbonu','w_i','%'+num_(V.wi),''],['Yüzey karbonu','w_s','%'+num_(V.ws),''],['Yayınım katsayısı','D_AB',`${num_(+(V.D*1e11).toFixed(2))}·10⁻¹¹`,'m²/s'],['Süre','t',V.t,'saat']],
parts:(()=>{const S=V=>{const t=V.t*3600,eta=V.x/1000/(2*Math.sqrt(V.D*t)),w=V.wi+(V.ws-V.wi)*erfc_(eta),r=(V.wh-V.wi)/(V.ws-V.wi);let lo=0,hi=6;for(let k=0;k<100;k++){const m=(lo+hi)/2;if(erfc_(m)>r)lo=m;else hi=m}const e2=(lo+hi)/2,t2=(V.x2/1000/(2*e2))**2/V.D;return {t,eta,w,r,e2,t2,dp:Math.sqrt(Math.PI*V.D*t)}};return [
{p:35,q:`Süre sonunda ${'0,6'} mm derinlikteki karbon oranını bulunuz.`,calc:V=>{const s=S(V);return {steps:[`η = x/(2√(D·t)) = 0,0006/(2·√(${sig(V.D)}·${s.t})) = ${fmt(s.eta,4)}`,`erfc(${fmt(s.eta,4)}) = ${fmt(erfc_(s.eta),5)}`,`w = w_i + (w_s − w_i)·erfc(η) = ${num_(V.wi)} + (${num_(V.ws)} − ${num_(V.wi)})·${fmt(erfc_(s.eta),5)} = %${fmt(s.w,4)}`],kpis:[['0,6 mm derinlikte karbon',s.w,'%',4]]}},a:['0,6 mm derinlikte karbon']},
{p:40,q:`1 mm derinlikte karbon oranının %${'0,5'} olması için gereken süreyi bulunuz.`,calc:V=>{const s=S(V);return {steps:[`(w − w_i)/(w_s − w_i) = (0,5 − ${num_(V.wi)})/(${num_(V.ws)} − ${num_(V.wi)}) = ${fmt(s.r,5)} = erfc(η)`,`erfc tablosundan η = ${fmt(s.e2,4)}`,`t = x²/(4η²D) = 0,001²/(4·${fmt(s.e2,4)}²·${sig(V.D)}) = ${fmt(s.t2,0)} s = ${fmt(s.t2/3600,3)} saat`],kpis:[['Gerekli süre',s.t2/3600,'saat',3]]}},a:['Gerekli süre'],txt:'Belli bir derişime ulaşılan derinlik √t ile ilerler; derinliği iki katına çıkarmak dört kat süre gerektirir.'},
{p:25,q:'İlk durum için karbonun nüfuz derinliğini bulunuz.',calc:V=>{const s=S(V);return {steps:[`δ = √(π·D·t) = √(π·${sig(V.D)}·${s.t}) = ${fmt(s.dp*1000,4)} mm`],kpis:[['Nüfuz derinliği, δ',s.dp*1000,'mm',4]]}},a:['Nüfuz derinliği, δ']}]})()});

/* ===== KÜTLE 3: duvardan buhar göçü ===== */
ytu('kbuhar',{t:'Dış duvarda su buharı göçü ve buhar kesici etkisi',sure:30,figH:210,
base:{Ti:22,fi:55,To:-2,fo:80,A:30,Lb:200,Pb:20,Lw:60,Pw:150,Mk:3},
dig:{cols:[['fi','İç bağıl nem [%]',[40,45,50,55,60,65,70,50,55,60]],['A','Duvar alanı [m²]',[15,18,20,24,28,30,35,40,22,26]],['Mk','Buhar kesici permeansı [ng/s·m²·Pa]',[2,3,4,5,6,2.5,3.5,4.5,5.5,6]]]},
qf:V=>`Bir binanın ${V.A} m² alanlı dış duvarı içten dışa doğru ${V.Lb} mm tuğla (𝒫 = ${V.Pb} ng/s·m·Pa) ve ${V.Lw} mm taş yünü (𝒫 = ${V.Pw} ng/s·m·Pa) katmanlarından oluşmaktadır. İç ortam ${V.Ti} °C ve %${V.fi} bağıl nemde, dış ortam ${V.To} °C ve %${V.fo} bağıl nemdedir. Daha sonra duvarın sıcak tarafına birim geçirgenliği ${num_(V.Mk)} ng/s·m²·Pa olan bir buhar kesici film eklenecektir. Kış süresince bu şartların 120 gün sürdüğünü kabul ediniz.`,
fig:(V,T)=>ykB(T,240,30,90,150,'Tuğla')+ykB(T,330,30,60,150,'')+`<line x1="236" x2="236" y1="30" y2="180" stroke="var(--hot)" stroke-width="3" stroke-dasharray="6 4"/>`+T(360,110,'Yün','middle')+T(130,90,`İç: ${V.Ti} °C, %${V.fi}`,'middle')+T(500,90,`Dış: ${V.To} °C, %${V.fo}`,'middle')+yAr(140,140,226,140,'var(--hot)')+yAr(400,140,470,140,'var(--hot)')+T(236,200,'buhar kesici','middle'),
giv:V=>[['Duvar alanı','A',V.A,'m²'],['Tuğla','L; 𝒫',`${V.Lb} mm; ${V.Pb}`,'ng/s·m·Pa'],['Taş yünü','L; 𝒫',`${V.Lw} mm; ${V.Pw}`,'ng/s·m·Pa'],['İç ortam','T; φ',`${V.Ti} °C; %${V.fi}`,''],['Dış ortam','T; φ',`${V.To} °C; %${V.fo}`,''],['Buhar kesici','M',num_(V.Mk),'ng/s·m²·Pa']],
parts:(()=>{const S=V=>{const pi=V.fi/100*psat(V.Ti+273.15)*1e6,po=V.fo/100*psat(V.To+273.15)*1e6,Rb=V.Lb/1000/(V.Pb*1e-12),Rw=V.Lw/1000/(V.Pw*1e-12),Rk=1/(V.Mk*1e-12),m1=V.A*(pi-po)/(Rb+Rw),m2=V.A*(pi-po)/(Rb+Rw+Rk),k=120*86400;return {pi,po,Rb,Rw,Rk,m1,m2,M1:m1*k,M2:m2*k}};return [
{p:25,q:'İç ve dış havadaki su buharı kısmi basınçlarını bulunuz.',calc:V=>{const s=S(V);return {steps:[`P_v = φ·P_doyma(T)`,`İç: P_v,i = ${fmt(V.fi/100,2)}·${fmt(psat(V.Ti+273.15)*1e6,1)} = ${fmt(s.pi,1)} Pa`,`Dış: P_v,o = ${fmt(V.fo/100,2)}·${fmt(psat(V.To+273.15)*1e6,1)} = ${fmt(s.po,1)} Pa (0 °C altında buz üzerindeki doyma basıncı yerine sıvı suyunki kullanılmıştır)`],kpis:[['İç buhar basıncı',s.pi,'Pa',1],['Dış buhar basıncı',s.po,'Pa',1]]}},a:['İç buhar basıncı','Dış buhar basıncı']},
{p:40,q:'Buhar kesici yokken kış boyunca duvardan geçen su miktarını bulunuz.',calc:V=>{const s=S(V);return {steps:[`Tuğla: R_v = L/𝒫 = ${V.Lb/1000}/(${V.Pb}·10⁻¹²) = ${sig(s.Rb,4)} Pa·m²·s/kg`,`Taş yünü: R_v = ${V.Lw/1000}/(${V.Pw}·10⁻¹²) = ${sig(s.Rw,4)} Pa·m²·s/kg`,`ṁ = A·ΔP_v/ΣR_v = ${V.A}·${fmt(s.pi-s.po,1)}/${sig(s.Rb+s.Rw,4)} = ${sig(s.m1,4)} kg/s`,`120 günde: ${fmt(s.M1,2)} kg`],kpis:[['Nem geçiş hızı',s.m1,'kg/s',-1],['Kışlık nem geçişi',s.M1,'kg',2]]}},a:['Nem geçiş hızı','Kışlık nem geçişi']},
{p:35,q:'Buhar kesici eklendiğinde kış boyunca geçen su miktarını bulunuz ve yüzde azalmayı hesaplayınız.',calc:V=>{const s=S(V);return {steps:[`Buhar kesici direnci: R_v = 1/M = 1/(${num_(V.Mk)}·10⁻¹²) = ${sig(s.Rk,4)} Pa·m²·s/kg`,`ṁ = ${V.A}·${fmt(s.pi-s.po,1)}/${sig(s.Rb+s.Rw+s.Rk,4)} = ${sig(s.m2,4)} kg/s → 120 günde ${fmt(s.M2,3)} kg`,`Azalma: (1 − ${fmt(s.M2,3)}/${fmt(s.M1,2)})·100 = %${fmt((1-s.M2/s.M1)*100,2)}`],kpis:[['Kesicili kışlık nem geçişi',s.M2,'kg',3],['Azalma oranı',(1-s.M2/s.M1)*100,'%',2]]}},a:['Kesicili kışlık nem geçişi','Azalma oranı'],txt:'Buhar kesici yalıtımın sıcak tarafına konmalıdır; soğuk tarafa konursa buhar yalıtımın içinde tutulur ve orada yoğuşur.'}]})()});

/* ===== İMALAT 4: ark kaynağı akımı ===== */
ytu('arkkaynak',{t:'Ark kaynağında elektrot çapı, akım ve ısı girdisi',sure:20,figH:200,
base:{t1:8,K1:45,t2:4,K2:35,Iu:190,U:25,eta:.8,v:180},
dig:{cols:[['t1','1. sac kalınlığı [mm]',[6,7,8,9,10,11,12,6,8,10]],['K1','K (kalın sac)',[40,42,45,48,50,52,55,45,50,40]],['Iu','Kullanılan akım [A]',[160,170,180,190,200,210,220,230,175,195]]]},
qf:V=>`İki adet ${V.t1} mm kalınlığındaki çelik sac örtülü elektrotla ark kaynağı ile birleştirilecektir (kaynak katsayısı K = ${V.K1}). Aynı tezgâhta daha sonra ${V.t2} mm kalınlığındaki saclar kaynak edilecektir (K = ${V.K2}). Ark gerilimi ${V.U} V, ark verimi ${num_(V.eta)}, kaynak hızı ${V.v} mm/dk’dır. Elektrot çapları: 1–2 mm sac → 1,5–2,5 mm; 3 mm → 3,25 mm; 4–5 mm → 3,25–4 mm; 6–12 mm → 4–5 mm; 12 mm üstü → 5 mm ve üstü.`,
fig:(V,T)=>ykB(T,80,130,220,30,'')+ykB(T,310,130,220,30,'')+`<path d="M285 130 L305 100 L325 130" fill="none" stroke="var(--hot)" stroke-width="3"/><line x1="320" y1="10" x2="306" y2="96" stroke="var(--co)" stroke-width="8"/>`+T(340,50,'elektrot','start')+yDim(560,130,560,160,`${V.t1} mm`,30,4),
giv:V=>[['Kalın sac; K','t₁; K₁',`${V.t1} mm; ${V.K1}`,''],['İnce sac; K','t₂; K₂',`${V.t2} mm; ${V.K2}`,''],['Gerilim; verim','U; η',`${V.U} V; ${num_(V.eta)}`,''],['Kaynak hızı','v',V.v,'mm/dk']],
parts:(()=>{const S=V=>{const r1=ARC_TAB.find(z=>V.t1<=z[1]),r2=ARC_TAB.find(z=>V.t2<=z[1]),a=V.K1*r1[2],b=V.K1*r1[3],I2a=V.K2*r2[2],I2b=V.K2*r2[3],Im=(a+b)/2,Q=V.U*Im*V.eta*60/V.v;return {r1,r2,a,b,I2a,I2b,Im,Q}};return [
{p:35,q:`Kalın saclar için elektrot çapını ve kaynak akımı aralığını bulunuz.`,calc:V=>{const s=S(V);return {steps:[`Tablo: t = ${V.t1} mm → d = ${sig(s.r1[2])} – ${sig(s.r1[3])} mm`,`I = K·d → ${V.K1}·${sig(s.r1[2])} = ${fmt(s.a,0)} A ile ${V.K1}·${sig(s.r1[3])} = ${fmt(s.b,0)} A`],kpis:[['En küçük akım',s.a,'A',0],['En büyük akım',s.b,'A',0]]}},a:['En küçük akım','En büyük akım']},
{p:25,q:'Ortalama akımla birim boy başına ısı girdisini bulunuz.',calc:V=>{const s=S(V);return {steps:[`Ortalama akım: I = (${fmt(s.a,0)} + ${fmt(s.b,0)})/2 = ${fmt(s.Im,1)} A`,`Q = U·I·η·60/v = ${V.U}·${fmt(s.Im,1)}·${num_(V.eta)}·60/${V.v} = ${fmt(s.Q,1)} J/mm`],kpis:[['Isı girdisi, Q',s.Q,'J/mm',1]]}},a:['Isı girdisi, Q']},
{p:40,q:'İnce saclar için gereken akımı bulunuz. Bu saclar kullanılan akımla kaynak edilirse dikiş kalitesi nasıl olur?',calc:V=>{const s=S(V),hi=V.Iu>s.I2b*1.05;return {steps:[`t = ${V.t2} mm → d = ${sig(s.r2[2])} – ${sig(s.r2[3])} mm ; I = ${V.K2}·d = ${fmt(s.I2a,1)} – ${fmt(s.I2b,1)} A`,hi?`${V.Iu} A önerilen aralığın üstündedir: ince sac delinir, yanma oluğu (undercut) ve sıçrama oluşur, ısı tesiri bölgesi genişler ve çarpılma artar.`:`${V.Iu} A önerilen aralıktadır.`],kpis:[['İnce sac için en büyük akım',s.I2b,'A',1],['Kullanılan / önerilen akım oranı',V.Iu/s.I2b,'',2]]}},a:['İnce sac için en büyük akım','Kullanılan / önerilen akım oranı']}]})()});

/* ===== KÜTLE 4: havuzdan buharlaşma ===== */
ytu('kbuharlasma',{t:'Açık havuzdan buharlaşma ve ısı kaybı (Chilton–Colburn)',sure:30,figH:200,
base:{L:10,W:5,Ts:26,Ti:20,phi:50,h:12},
dig:{cols:[['Ts','Su sıcaklığı [°C]',[22,24,25,26,27,28,29,30,23,32]],['phi','Bağıl nem [%]',[30,35,40,45,50,55,60,65,70,40]],['h','Isı taşınım katsayısı [W/m²·K]',[8,9,10,11,12,13,14,15,16,10]]]},
qf:V=>`${V.L} m × ${V.W} m boyutlarında ısıtmalı bir havuzun su sıcaklığı ${V.Ts} °C’dir. Havuz üzerindeki hava 1 atm, ${V.Ti} °C ve %${V.phi} bağıl nemdedir. Su yüzeyi ile hava arasındaki ısı taşınım katsayısı ${V.h} W/m²·K’dir. Chilton–Colburn benzeşimini kullanınız (su buharı–hava için D_AB = 1,87·10⁻¹⁰·T^2,072/P, P atm cinsinden).`,
fig:(V,T)=>ykB(T,100,110,440,60,'')+T(320,146,`su, ${V.Ts} °C`,'middle')+[180,280,380,480].map(x=>`<path d="M${x} 100 q-10 -18 0 -36 q10 -18 0 -36" fill="none" stroke="var(--hot)" stroke-width="2"/>`).join('')+yAr(60,20,580,20,'var(--co)')+T(580,40,`hava ${V.Ti} °C, %${V.phi}`,'end'),
giv:V=>[['Havuz boyutları','L × W',`${V.L} × ${V.W}`,'m'],['Su sıcaklığı','T_s',V.Ts,'°C'],['Hava','T_∞; φ',`${V.Ti} °C; %${V.phi}`,''],['Isı taşınım katsayısı','h',V.h,'W/m²·K']],
parts:(()=>{const S=V=>{const r=TOOLS.find(t=>t.id==='kbuharlasma').calc({Ts:V.Ts,Ti:V.Ti,phi:V.phi,P:101.325,A:V.L*V.W,h:V.h}),K=(s)=>r.kpis.find(k=>k[0].startsWith(s))[1];return {r,hm:K('Kütle taşınım'),Le:K('Lewis'),m:r.main[1],Qe:K('Buharlaşma'),Qc:K('Duyulur'),st:r.steps}};return [
{p:35,q:'Lewis sayısını ve kütle taşınım katsayısını bulunuz.',calc:V=>{const s=S(V);return {steps:s.st.slice(0,4),kpis:[['Lewis sayısı, Le',s.Le,'',3],['Kütle taşınım katsayısı',s.hm,'m/s',-1]]}},a:['Lewis sayısı, Le','Kütle taşınım katsayısı']},
{p:35,q:'Havuzdan saatte buharlaşan su miktarını bulunuz.',calc:V=>{const s=S(V);return {steps:s.st.slice(4,6).concat([`Saatlik: ${fmt(s.m,3)} kg/saat`]),kpis:[['Buharlaşma, ṁ',s.m,'kg/saat',3]]}},a:['Buharlaşma, ṁ']},
{p:30,q:'Buharlaşma ve taşınımla olan ısı kayıplarını bulunuz; havuz suyunu sabit sıcaklıkta tutmak için gereken ısıtma gücünü hesaplayınız (ışınım ihmal).',calc:V=>{const s=S(V);return {steps:[s.st[6],`Taşınım: Q = h·A·(T_s − T_∞) = ${V.h}·${V.L*V.W}·(${V.Ts} − ${V.Ti}) = ${fmt(s.Qc,1)} W`,`Gerekli ısıtma gücü: ${fmt(s.Qe,1)} + ${fmt(s.Qc,1)} = ${fmt(s.Qe+s.Qc,1)} W`],kpis:[['Buharlaşma ısı kaybı',s.Qe,'W',1],['Taşınım ısı kaybı',s.Qc,'W',1],['Gerekli ısıtma gücü',s.Qe+s.Qc,'W',1]]}},a:['Buharlaşma ısı kaybı','Taşınım ısı kaybı','Gerekli ısıtma gücü'],txt:'Havuzlarda buharlaşma ısı kaybı genellikle taşınım kaybından büyüktür; bu yüzden havuz örtüsü enerji tasarrufunda çok etkilidir.'}]})()});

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
fig:(V,T)=>{const X=[60,220,380,540],Y0=200,Y1=60,E=[140,Y1],F_=[460,Y1],Gm=[300,Y1];let o='';const L=(p,q)=>`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="var(--co)" stroke-width="3"/>`;const A=[X[0],Y0],B=[X[1],Y0],C=[X[2],Y0],D=[X[3],Y0];o+=L(A,B)+L(B,C)+L(C,D)+L(A,E)+L(E,B)+L(E,Gm)+L(Gm,B)+L(Gm,C)+L(Gm,F_)+L(F_,C)+L(F_,D);[[A,'A'],[B,'B'],[C,'C'],[D,'D'],[E,'E'],[Gm,'G'],[F_,'F']].forEach(([p,n])=>{o+=`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>`+T(p[0]+(n==='A'?-14:12),p[1]+(p[1]===Y0?20:-8),n)});o+=yAr(140,10,140,52,'var(--hot)')+T(150,22,'P','start')+yAr(460,10,460,52,'var(--hot)')+T(470,22,'Q','start')+`<path d="M60 206l-10 16h20z" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M540 206l-10 16h20z M528 226h24" fill="none" stroke="var(--ink)" stroke-width="2"/>`+yDim(60,236,220,236,'a',0,0)+yDim(580,60,580,200,'h',14,4);return o},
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
qf:V=>`Kütlesi ${V.m} kg ve yarıçapı ${num_(V.r)} m olan homojen bir dolu silindir, θ = ${V.th}° eğimli düzlem üzerinde durgun halden serbest bırakılıyor ve L = ${num_(V.L)} m yol alıyor. Silindir ile düzlem arasındaki statik sürtünme katsayısı μ_s = ${num_(V.mu)}’tür.`,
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
qf:V=>`Bir kütle-yay-sönümleyici sisteminin hareketi y″ + ${num_(V.c)}y′ + ${num_(V.k)}y = ${num_(V.F0)}·cos(${num_(V.w)}t) denklemiyle verilmektedir. Başlangıç koşulları y(0) = ${num_(V.y0)} ve y′(0) = ${num_(V.v0)}’dır.`,
fig:(V,T)=>`<path d="M300 10v20l-14 6 28 8-28 8 28 8-28 8 14 6v14" fill="none" stroke="var(--ink)" stroke-width="2"/>`+ykB(T,260,106,80,40,'m')+yAr(300,150,300,196,'var(--hot)')+T(310,190,'F(t)','start'),
giv:V=>[['Katsayılar','a; b; c',`1; ${num_(V.c)}; ${num_(V.k)}`,''],['Zorlama','F₀ cos ωt',`${num_(V.F0)}·cos(${num_(V.w)}t)`,''],['Başlangıç','y(0); y′(0)',`${num_(V.y0)}; ${num_(V.v0)}`,'']],
parts:(()=>{const S=V=>TC('ode2',{a:1,b:V.c,c:V.k,ft:'F₀·cos(ωt)',F0:V.F0,w:V.w,y0:V.y0,v0:V.v0,tm:6});return [
{p:30,q:'Karakteristik denklemin köklerini bulunuz ve sönüm durumunu belirleyiniz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KP(r,'Doğal frekans','Doğal frekans, ωₙ'),KP(r,'Sönüm oranı','Sönüm oranı, ζ')]}},a:['Doğal frekans, ωₙ','Sönüm oranı, ζ']},
{p:35,q:'Belirsiz katsayılar yöntemiyle özel çözümü ve kararlı durum genliğini bulunuz.',calc:V=>{const A_=V.k-V.w**2,B_=V.c*V.w,d=A_*A_+B_*B_,P=V.F0*A_/d,Q=V.F0*B_/d;return {steps:[`y_p = A cos ωt + B sin ωt denenir ve denkleme konur`,`(k − ω²)A + cω·B = F₀ ; −cω·A + (k − ω²)B = 0`,`A = ${nz(P,5)}, B = ${nz(Q,5)} → genlik √(A² + B²) = ${nz(Math.hypot(P,Q),5)}`],kpis:[['Özel çözüm katsayısı A',P,'',5],['Özel çözüm katsayısı B',Q,'',5],['Kararlı durum genliği',Math.hypot(P,Q),'',5]]}},a:['Özel çözüm katsayısı A','Özel çözüm katsayısı B','Kararlı durum genliği']},
{p:35,q:'Başlangıç koşullarını sağlayan genel çözümü yazınız; t = 1 s’deki konumu bulunuz.',calc:V=>{const r=S(V);const f=TC('ode2',{a:1,b:V.c,c:V.k,ft:'F₀·cos(ωt)',F0:V.F0,w:V.w,y0:V.y0,v0:V.v0,tm:1});return {steps:r.steps.slice(2),kpis:[['y(1)',f.kpis.find(k=>k[0].startsWith('y(t)'))[1],'',5]]}},a:['y(1)'],txt:'Homojen çözüm sönümle kaybolur (geçici cevap); uzun sürede yalnızca özel çözüm, yani kararlı durum titreşimi kalır.'}]})()});

ytu('ode1',{t:'Newton soğuma yasası: dökümden çıkan parçanın soğuması',sure:25,figH:180,
base:{m:2,cc:460,h:20,A:0.06,Ti:25,y0:600,yh:100},
dig:{cols:[['m','Kütle m [kg]',[1,1.5,2,2.5,3,3.5,4,1.2,1.8,2.2]],['h','Taşınım h [W/m²K]',[10,12,15,18,20,22,25,28,30,35]],['y0','Başlangıç sıcaklığı [°C]',[400,450,500,550,600,650,700,750,800,850]]]},
qf:V=>`Kütlesi ${num_(V.m)} kg, yüzey alanı ${num_(V.A)} m² olan çelik bir parça (c = ${V.cc} J/kg·K) ${V.y0} °C sıcaklıkta kalıptan çıkarılıp ${V.Ti} °C’deki ortamda soğumaya bırakılıyor. Taşınım katsayısı h = ${V.h} W/m²·K’dir ve parçanın her noktası aynı sıcaklıkta kabul edilecektir.`,
fig:(V,T)=>ykB(T,240,70,120,70,'T(t)')+[220,380].map(x=>`<path d="M${x} 60c-8 12 8 20 0 32s8 20 0 32" fill="none" stroke="var(--hot)" stroke-width="2"/>`).join('')+T(300,175,`ortam ${V.Ti} °C`,'middle'),
giv:V=>[['Kütle; alan','m; A',`${num_(V.m)} kg; ${num_(V.A)} m²`,''],['Özgül ısı','c',V.cc,'J/kg·K'],['Taşınım','h',V.h,'W/m²K'],['Sıcaklıklar','T₀; T∞',`${V.y0}; ${V.Ti}`,'°C']],
parts:(()=>{const S=V=>TC('ode1',{md:'Newton soğuma (h, A, m, c, T∞)',h:V.h,A:V.A,m:V.m,cc:V.cc,Ti:V.Ti,y0:V.y0,yh:V.yh,tm:0});return [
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
qf:V=>`Aşağıdaki denklem sistemini kısmi pivotlamalı Gauss yok etme yöntemiyle çözünüz: ${V.a}x₁ ${V.b<0?'−':'+'} ${Math.abs(V.b)}x₂ + x₃ = ${V.d} ; −3x₁ + 6x₂ − 2x₃ = 4 ; x₁ + x₂ + 5x₃ = 12`,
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
{p:30,q:'Bobin ve kondansatörde depolanan en büyük enerjileri ve devrenin rezonans frekansını bulunuz.',calc:V=>{const r=S(V),I=r.main[1],Im=I*Math.SQRT2,w=2*Math.PI*V.f,Vc=Im/(w*V.C*1e-6);return {steps:[`I_maks = √2·I = ${fmt(Im,4)} A ; E_L = ½L·I_maks² = ${fmt(.5*V.L/1000*Im*Im,4)} J`,`V_C,maks = I_maks/(ωC) = ${fmt(Vc,2)} V ; E_C = ½C·V_C,maks² = ${fmt(.5*V.C*1e-6*Vc*Vc,4)} J`,r.steps[5]],kpis:[['Bobinde en büyük enerji',.5*V.L/1000*Im*Im,'J',4],['Kondansatörde en büyük enerji',.5*V.C*1e-6*Vc*Vc,'J',4],KP(r,'Rezonans','Rezonans frekansı')]}},a:['Bobinde en büyük enerji','Kondansatörde en büyük enerji','Rezonans frekansı']}]})()});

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
fig:(V,T)=>`<path d="M260 10h80v30l-20 20v60l20 20v30h-80v-30l20-20V60l-20-20z" fill="none" stroke="var(--co)" stroke-width="2.5"/>`+yAr(300,10,300,-20,'var(--hot)')+yDim(380,40,380,140,'L₀',14,4)+T(300,168,`d₀ = ${V.d0} mm`,'middle'),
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
fig:(V,T)=>ykB(T,200,40,200,70,'m')+[230,370].map(x=>`<path d="M${x} 110l-10 8 20 8-20 8 20 8-10 8v30" fill="none" stroke="var(--ink)" stroke-width="2"/>`).join('')+`<line x1="160" x2="440" y1="180" y2="180" stroke="var(--ink)" stroke-width="3"/><circle cx="300" cy="75" r="16" fill="none" stroke="var(--hot)" stroke-width="2"/>`+T(300,80,'me','middle'),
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
{p:35,q:'Euler denklemiyle teorik basma yüksekliğini ve gerçek basma yüksekliğini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3,5),kpis:[KP(r,'Teorik','H_th∞'),MP(r,'Gerçek basma yüksekliği')]}},a:['H_th∞','Gerçek basma yüksekliği']},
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
dig:{cols:[['D','Boru çapı D [mm]',[80,100,120,150,180,200,250,300,125,160]],['d','Boğaz çapı d [mm]',[40,50,60,75,90,100,125,150,62,80]],['h','Civa farkı h [mm]',[60,80,100,120,150,180,200,250,300,350]]]},
qf:V=>`Çapı ${V.D} mm olan yatay bir su borusuna boğaz çapı ${V.d} mm olan bir venturimetre (C_d = 0,98) yerleştirilmiştir. Giriş ve boğaz arasına bağlanan civalı diferansiyel manometrede ${V.h} mm seviye farkı okunmaktadır (ρ_su = 998, ρ_civa = 13 600 kg/m³).`,
fig:(V,T)=>`<path d="M40 50h140l60 30 60-30h200M40 130h140l60-30 60 30h200" fill="none" stroke="var(--co)" stroke-width="3"/><path d="M120 130v40h120v-70" fill="none" stroke="var(--hot)" stroke-width="2"/>`+T(180,190,`h = ${V.h} mm`,'middle'),
giv:V=>[['Çaplar','D; d',`${V.D}; ${V.d}`,'mm'],['Manometre','h',V.h,'mm Hg'],['Boşalma katsayısı','C_d','0,98','']],
parts:(()=>{const S=V=>TC('venturi',{tp:'Venturi (C_d ≈ 0,98)',D:V.D,d:V.d,gs:'Manometre okuması',h:V.h,rm:13600,rho:998});return [
{p:30,q:'Manometre okumasından basınç farkını bulunuz.',calc:V=>{const r=S(V);return {steps:[r.steps[0]],kpis:[KP(r,'Basınç farkı','Basınç farkı')]}},a:['Basınç farkı']},
{p:70,q:'Debiyi ve borudaki ortalama hızı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(1,3),kpis:[MP(r,'Debi'),KP(r,'Boru hızı','Boru hızı'),KP(r,'Boğaz hızı','Boğaz hızı')]}},a:['Debi','Boru hızı','Boğaz hızı']}]})()});

ytu('toplu',{t:'Su verme öncesi çelik bilyenin soğuması (toplu kapasite)',sure:25,figH:150,
base:{D:20,h:40,Ti:850,Tinf:30,Th:200},
dig:{cols:[['D','Bilye çapı D [mm]',[6,8,10,12,15,18,20,22,25,30]],['h','Taşınım h [W/m²K]',[20,25,30,35,40,45,50,60,70,80]],['Ti','Başlangıç sıcaklığı [°C]',[600,650,700,750,800,850,900,950,1000,550]]]},
qf:V=>`Çapı ${V.D} mm olan çelik bilyeler (ρ = 7850 kg/m³, c = 460 J/kg·K, k = 45 W/m·K) ${V.Ti} °C’den ${V.Tinf} °C’deki havada soğutulmaktadır. Ortalama taşınım katsayısı ${V.h} W/m²·K’dir.`,
fig:(V,T)=>`<circle cx="300" cy="80" r="40" fill="var(--hot)" opacity=".75"/>`+[220,380].map(x=>`<path d="M${x} 50c-8 12 8 20 0 32s8 20 0 32" fill="none" stroke="var(--co)" stroke-width="2"/>`).join('')+T(300,150,`T∞ = ${V.Tinf} °C`,'middle'),
giv:V=>[['Çap','D',V.D,'mm'],['Malzeme','ρ; c; k','7850; 460; 45',''],['Taşınım','h',V.h,'W/m²K'],['Sıcaklıklar','T_i; T∞',`${V.Ti}; ${V.Tinf}`,'°C']],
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
fig:(V,T)=>`<rect x="80" y="50" width="440" height="50" rx="10" fill="none" stroke="var(--co)" stroke-width="3"/><path d="M60 40c-14 14-14 30 0 44M540 110c14-14 14-30 0-44" fill="none" stroke="var(--hot)" stroke-width="2.5"/>`+yDim(80,120,520,120,'L',0,14),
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

/* Sınav tarzı sorular – 2. grup: soru olmayan araçların tamamlanması */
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


/* Sınav tarzı sorular – 3. grup: Makine Elemanları, Isı, Termo, Mukavemet, Atölye araçları */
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
qf:V=>`${V.T} °C ve ${V.P} mmHg’de bulunan ${V.f} gazı için hesap yapılacaktır (C: 12,011; H: 1,008; N: 14,007; O: 15,999; S: 32,06; Cl: 35,45 g/mol; R = 0,08206 L·atm/mol·K).`,
fig:boxFig('PV = nRT'),giv:V=>[['Gaz','',V.f,''],['Sıcaklık','T',V.T,'°C'],['Basınç','P',V.P,'mmHg']],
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
qf:V=>`f(x, y) = ${V.a}x²y + xy² − 2y fonksiyonu ve P(${V.p.replace(' ',', ')}) noktası veriliyor. u = (${V.u.replace(' ',', ')}) yönü dikkate alınacaktır.`,
fig:boxFig('∇f · û'),giv:V=>[['Fonksiyon','f',`${V.a}x²y + xy² − 2y`,''],['Nokta','P',`(${V.p.replace(' ',', ')})`,''],['Yön','u',`(${V.u.replace(' ',', ')})`,'']],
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

/* Sınav tarzı sorular – eksik konular: Akışkanlar, Isı (Çengel), Makel 2, DD, Kontrol, Sayısal, Turbo, Titreşim, İstatistik */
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

/* Sınav tarzı sorular – Lineer Cebir (Cramer, doğrusal bağımsızlık/altuzay) ve Matematik 2 (Taylor) */
const KY=(r,s,lab)=>{const k=[r.main,...r.kpis].find(k=>k[0].startsWith(s));if(!k)throw new Error('kpi: '+s);return [lab||k[0],k[1],k[2],k[3]]};

ytu('linsis',{t:'Cramer kuralıyla 3×3 denklem sistemi',sure:20,figH:110,base:{},
dig:{cols:[['k','a₁₁ katsayısı',[2,3,1,4,2,3,5,1,2,4]],['m','a₂₃ katsayısı',[2,1,-1,3,-2,4,1,2,5,-3]],['b1','b₁',[3,5,4,7,2,6,8,1,9,5]]]},
qf:V=>`${V.k}x + y − z = ${V.b1} ; x + 3y ${V.m<0?'−':'+'} ${Math.abs(V.m)}z = 13 ; 3x − y + 4z = 11 denklem sistemi veriliyor.`,
fig:(V,T)=>T(300,60,`[ ${V.k} 1 −1 ; 1 3 ${V.m} ; 3 −1 4 ] · x = [ ${V.b1} ; 13 ; 11 ]`,'middle'),
giv:V=>[['Katsayı matrisi','A',`[${V.k} 1 −1; 1 3 ${V.m}; 3 −1 4]`,''],['Sağ taraf','b',`[${V.b1}; 13; 11]`,'']],
parts:(()=>{const S=V=>TC('linsis',{A:`${V.k} 1 -1; 1 3 ${V.m}; 3 -1 4`,b:`${V.b1}; 13; 11`});return [
{p:30,q:'Katsayı matrisinin determinantını bulunuz; sistemin tek çözümü olup olmadığını belirtiniz.',calc:V=>{const r=S(V);return {steps:r.steps.filter(s=>/det|Determinant/i.test(s)).slice(0,2),kpis:[KY(r,'Determinant')]}},a:['Determinant']},
{p:70,q:'Cramer kuralıyla x, y ve z’yi bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.filter(s=>s.startsWith('Cramer')),kpis:['x1','x2','x3'].map(l=>KY(r,l))}},a:['x1','x2','x3']}]})()});

ytu('vkume',{t:'Doğrusal bağımsızlık, baz ve boyut',sure:20,figH:100,base:{},
dig:{cols:[['p','v₃ = v₁ + p·v₂ katsayısı p',[1,2,-1,3,-2,1,2,3,-1,2]],['q','v₄’ün 4. bileşeni',[1,2,0,3,-1,5,1,4,2,-2]]]},
qf:V=>`ℝ⁴’te v₁ = (1, 2, 0, 1), v₂ = (2, 1, 1, 0), v₃ = (${1+2*V.p}, ${2+V.p}, ${V.p}, 1) ve v₄ = (0, 3, −1, ${V.q}) vektörleri veriliyor. W = Span{v₁, v₂, v₃, v₄} altuzayı incelenecektir.`,
fig:boxFig('Span{v₁, v₂, v₃, v₄}'),giv:V=>[['v₁; v₂','','(1, 2, 0, 1); (2, 1, 1, 0)',''],['v₃','',`(${1+2*V.p}, ${2+V.p}, ${V.p}, 1)`,''],['v₄','',`(0, 3, −1, ${V.q})`,'']],
parts:(()=>{const S=V=>TC('vkume',{V:`1 2 0 1; 2 1 1 0; ${1+2*V.p} ${2+V.p} ${V.p} 1; 0 3 -1 ${V.q}`,w:''});return [
{p:50,q:'Vektörlerin doğrusal bağımsız olup olmadığını inceleyiniz; W’nin boyutunu bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[MP(r,'dim W')]}},a:['dim W']},
{p:50,q:'W için bir baz yazınız ve vektörleri sütun kabul eden matrisin sıfır uzayının boyutunu bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3,5),kpis:[KY(r,'Sıfır uzayının')]}},a:['Sıfır uzayının boyutu']}]})()});

ytu('taylor',{t:'Maclaurin polinomu ile yaklaşık hesap',sure:20,figH:100,base:{},
dig:{cols:[['f','Fonksiyon',['exp(x)*cos(x)','ln(1+x)','exp(-x)*sin(x)','1/(1-x)','sqrt(1+x)','exp(2*x)','cos(x)*cos(x)','x*exp(x)','ln(1+2*x)','sin(x)+cos(x)']],['x1','Hesap noktası x',[0.2,0.3,0.1,0.2,0.4,0.1,0.3,0.2,0.1,0.5]]]},
qf:V=>`f(x) = ${V.f.replace(/\*/g,'·')} fonksiyonu veriliyor.`,
fig:boxFig('Σ f⁽ᵏ⁾(0)xᵏ/k!'),giv:V=>[['Fonksiyon','f(x)',V.f.replace(/\*/g,'·'),''],['Nokta','x',V.x1,'']],
parts:(()=>{const S=V=>TC('taylor',{fx:V.f,a:0,n:3,x1:V.x1});return [
{p:50,q:'f’in 3. dereceden Maclaurin polinomunu yazınız; x³’ün katsayısını belirtiniz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[KY(r,'x^3','x³ katsayısı')]}},a:['x³ katsayısı']},
{p:50,q:'Bu polinomla f(x)’in yaklaşık değerini hesaplayınız; gerçek hatayı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3),kpis:[MP(r,'P₃(x)'),KY(r,'Gerçek hata','Hata')]}},a:['P₃(x)','Hata']}]})()});

/* Sınav tarzı sorular – 2. sınıf: Termodinamik 1, Mukavemet 1, Statik, Dinamik (özgün sorular, yeni değerler) */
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

/* Sınav tarzı sorular – Isı Transferi 1 uygulama konuları: geçici iletim (tek terim, çarpım, toplu),
   boru demeti, düz levha, ısı üretimli kompozit sistemler, ısı değiştirici. Özgün sorular, yeni değerler. */

/* 1) Tek terim yaklaşımı: küresel meyve donar mı */
ytu('tekterim',{t:'Soğuk gecede küresel meyvenin donma kontrolü (tek terim yaklaşımı)',sure:30,figH:150,base:{k:.571,al:1.36e-7},
dig:{cols:[['D','Çap [mm]',[70,80,90,75,85,95,72,88,78,92]],['Ti','Başlangıç [°C]',[14,15,12,16,13,18,11,17,15,14]],['Tinf','Hava [°C]',[-5,-6,-4,-7,-8,-5,-6,-9,-4,-7]],['h','h [W/m²K]',[12,15,18,10,14,16,20,11,13,17]],['sa','Süre [saat]',[4,4,5,3,6,4,5,3,4,5]]]},
qf:V=>`Bahçedeki bir ağaçta, başlangıçta ${V.Ti} °C sıcaklıkta olan ${V.D} mm çaplı küresel meyveler bulunmaktadır. Bir gece hava sıcaklığı aniden ${V.Tinf} °C’ye düşmekte ve ${V.sa} saat boyunca bu değerde kalmaktadır. Meyve yüzeyindeki ortalama ısı taşınım katsayısı ${V.h} W/m²·K’dir. Meyvenin özellikleri suyunkilerle aynı alınabilir (k = 0,571 W/m·K, α = 0,136 × 10⁻⁶ m²/s). Meyve 0 °C’nin altına inen bölgesinde donmaktadır.`,
fig:(V,T)=>`<circle cx="250" cy="80" r="55" fill="var(--l2)" stroke="var(--hot)" stroke-width="2.5"/><circle cx="250" cy="80" r="3" fill="var(--ink)"/>`+T(250,100,'T₀ (merkez)','middle')+T(250,72,`T_i = ${V.Ti} °C`,'middle',1)+yAr(330,40,310,55)+yAr(340,80,312,80)+yAr(330,120,310,105)+T(350,70,`T∞ = ${V.Tinf} °C`,'start',1)+T(350,92,`h = ${V.h} W/m²K`,'start')+yDim(195,145,305,145,`D = ${V.D} mm`,0,14),
giv:V=>[['Çap','D',V.D,'mm'],['Başlangıç sıcaklığı','T_i',V.Ti,'°C'],['Hava','T∞, h',`${V.Tinf} °C; ${V.h}`,'W/m²K'],['Süre','t',V.sa,'h'],['Özellikler','k; α','0,571; 0,136×10⁻⁶','W/m·K; m²/s']],
parts:(()=>{const S=V=>TC('tekterim',{geo:'Küre',D:V.D,k:V.k,al:V.al,Ti:V.Ti,Tinf:V.Tinf,h:V.h,md:'Süre verili → sıcaklık',t:V.sa*60});return [
{p:30,q:'Biot ve Fourier sayılarını hesaplayarak toplu kapasite yönteminin uygulanıp uygulanamayacağını ve tek terim yaklaşımının geçerliliğini değerlendiriniz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KZ(r,'Biot'),KZ(r,'λ₁'),KZ(r,'A₁'),KZ(r,'Fourier')]}},a:['Biot sayısı, Bi','λ₁','A₁','Fourier sayısı, τ'],txt:'Bi > 0,1 olduğu için toplu kapasite yöntemi kullanılamaz; τ > 0,2 olduğundan tek terim yaklaşımı yeterlidir.'},
{p:40,q:`${'Süre sonunda'} meyvenin yüzey sıcaklığını bulup meyvenin donup donmayacağını belirleyiniz.`,calc:V=>{const r=S(V);return {steps:r.steps.slice(2,4),kpis:[KZ(r,'Yüzey sıcaklığı')]}},a:['Yüzey sıcaklığı, T_s'],txt:'Yüzey sıcaklığı 0 °C’nin altındaysa meyvenin dış kısmı donar.'},
{p:30,q:'Meyvenin merkez sıcaklığını ve bu sürede aktarılan ısının en büyük olası ısıya oranını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2,5),kpis:[MP(r,'Merkez sıcaklığı, T₀'),KZ(r,'Aktarılan ısı oranı')]}},a:['Merkez sıcaklığı, T₀','Aktarılan ısı oranı, Q/Q_max']}]})()});

/* 2) Çok boyutlu: kısa silindirik beton numune fırında */
ytu('tekterim',{t:'Fırına konan kısa silindirik beton numunenin merkez sıcaklığı (çarpım çözümü)',sure:35,figH:150,base:{k:1.4,al:7.5e-7,Ti:20},
dig:{cols:[['D','Çap [mm]',[100,80,120,90,110,100,75,130,95,105]],['H','Yükseklik [mm]',[100,120,80,150,90,200,100,110,140,85]],['Tinf','Fırın gazı [°C]',[400,450,500,350,420,480,380,520,440,460]],['h','h [W/m²K]',[30,35,25,40,28,32,38,26,36,30]],['t','Süre [dk]',[60,45,90,50,75,80,40,100,70,65]]]},
qf:V=>`Çapı ${V.D} mm, yüksekliği ${V.H} mm olan silindirik bir beton numune (k = 1,4 W/m·K, α = 0,75 × 10⁻⁶ m²/s) başlangıçta her noktasında 20 °C sıcaklıktadır. Numune, bütün yüzeylerinden ${V.Tinf} °C’deki sıcak gazlarla h = ${V.h} W/m²·K taşınım katsayısıyla ısıtılan bir fırına konmaktadır.`,
fig:(V,T)=>`<ellipse cx="250" cy="30" rx="60" ry="14" fill="var(--l2)" stroke="var(--hot)" stroke-width="2"/><path d="M190 30v90M310 30v90" stroke="var(--hot)" stroke-width="2"/><ellipse cx="250" cy="120" rx="60" ry="14" fill="none" stroke="var(--hot)" stroke-width="2"/><circle cx="250" cy="75" r="3" fill="var(--ink)"/>`+T(250,92,'merkez','middle')+yDim(190,142,310,142,`D = ${V.D} mm`,0,12)+yDim(330,30,330,120,`H = ${V.H} mm`,24,0,'start')+T(420,60,`T∞ = ${V.Tinf} °C`,'start',1)+T(420,82,`h = ${V.h} W/m²K`,'start')+T(90,75,'T_i = 20 °C','middle',1),
giv:V=>[['Boyutlar','D; H',`${V.D}; ${V.H}`,'mm'],['Özellikler','k; α','1,4; 0,75×10⁻⁶','W/m·K; m²/s'],['Fırın','T∞; h',`${V.Tinf} °C; ${V.h}`,'W/m²K'],['Süre','t',V.t,'dk']],
parts:(()=>{const S=V=>TC('tekterim',{geo:'Kısa silindir (çarpım)',D:V.D,H:V.H,k:V.k,al:V.al,Ti:V.Ti,Tinf:V.Tinf,h:V.h,t:V.t});return [
{p:30,q:'Kısa silindiri sonsuz silindir ile düzlem duvarın kesişimi olarak ele alıp her bileşen için Biot sayısı, λ₁, A₁ ve Fourier sayısını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(1,3),kpis:[['Silindir: Bi',+r.table.rows[0][2].replace(',','.'),'',4],['Duvar: Bi',+r.table.rows[1][2].replace(',','.'),'',4],['Silindir: θ₀',+r.table.rows[0][6].replace(',','.'),'',4],['Duvar: θ₀',+r.table.rows[1][6].replace(',','.'),'',4]]}},a:['Silindir: Bi','Duvar: Bi','Silindir: θ₀','Duvar: θ₀']},
{p:40,q:`${'Belirtilen süre sonunda'} numunenin merkez sıcaklığını bulunuz.`,calc:V=>{const r=S(V);return {steps:r.steps.slice(3,4),kpis:[MP(r,'Merkez sıcaklığı, T₀'),KZ(r,'Merkez boyutsuz')]}},a:['Merkez sıcaklığı, T₀','Merkez boyutsuz sıcaklık, θ₀']},
{p:30,q:'Bu sürede numuneye aktarılan ısıyı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4),kpis:[KZ(r,'Aktarılan ısı oranı'),KZ(r,'Aktarılan ısı, Q')]}},a:['Aktarılan ısı oranı, Q/Q_max','Aktarılan ısı, Q']}]})()});

/* 3) Toplu kapasite: kısa pirinç silindir (uçlar dahil) */
const lumpCyl=(V)=>{const r=V.D/2000,L=V.L/1000,As=2*Math.PI*r*L+2*Math.PI*r*r,Vol=Math.PI*r*r*L,Lc=Vol/As,Bi=V.h*Lc/V.k,b=V.h*As/(V.rho*V.c*Vol),tt=-Math.log((V.Tt-V.Tinf)/(V.Ti-V.Tinf))/b,m=V.rho*Vol,Q=m*V.c*(V.Ti-V.Tt);return {As,Vol,Lc,Bi,b,tt,m,Q}};
ytu('toplu',{t:'Sıvıya daldırılan kısa pirinç silindirin soğuması (toplu kapasite)',sure:25,figH:140,base:{k:110,rho:8530,c:380},
dig:{cols:[['D','Çap [mm]',[40,50,60,45,55,35,65,50,42,48]],['L','Boy [mm]',[80,100,90,120,70,110,100,60,95,85]],['Ti','T_i [°C]',[200,220,250,180,240,210,260,190,230,205]],['h','h [W/m²K]',[60,50,45,70,55,65,40,75,50,60]],['Tt','Hedef [°C]',[60,70,80,50,75,65,90,55,70,60]]]},
qf:V=>`Çapı ${V.D} mm, boyu ${V.L} mm olan pirinç bir silindir (k = 110 W/m·K, ρ = 8530 kg/m³, c = 380 J/kg·K) ${V.Ti} °C’de bir fırından çıkarılarak 25 °C’deki bir sıvı banyosuna daldırılmaktadır. Silindirin bütün yüzeylerindeki (uçlar dahil) ısı taşınım katsayısı h = ${V.h} W/m²·K’dir.`,
fig:(V,T)=>`<rect x="40" y="20" width="420" height="110" rx="10" fill="var(--zone)" stroke="var(--mut)"/><rect x="170" y="55" width="160" height="40" rx="4" fill="var(--l2)" stroke="var(--hot)" stroke-width="2"/>`+T(250,80,`T_i = ${V.Ti} °C`,'middle',1)+yDim(170,108,330,108,`L = ${V.L} mm`,0,12)+yDim(345,55,345,95,`D = ${V.D}`,20,0,'start')+T(100,45,'sıvı: T∞ = 25 °C','middle',1)+T(100,65,`h = ${V.h} W/m²K`,'middle'),
giv:V=>[['Boyutlar','D; L',`${V.D}; ${V.L}`,'mm'],['Pirinç','k; ρ; c','110; 8530; 380','SI'],['Başlangıç','T_i',V.Ti,'°C'],['Sıvı','T∞; h',`25 °C; ${V.h}`,'W/m²K'],['Hedef','T',V.Tt,'°C']],
parts:[
{p:30,q:'Karakteristik uzunluğu ve Biot sayısını hesaplayarak toplu kapasite yönteminin uygulanabilirliğini gösteriniz.',calc:V=>{const o=lumpCyl({...V,Tinf:25});return {steps:[`A_s = 2πrL + 2πr² = ${fmt(o.As,5)} m² ; V = πr²L = ${sig(o.Vol)} m³`,`L_c = V/A_s = ${fmt(o.Lc*1000,3)} mm`,`Bi = hL_c/k = ${sig(V.h)}·${fmt(o.Lc,5)}/110 = ${fmt(o.Bi,5)} < 0,1 → toplu kapasite uygulanabilir`],kpis:[['Karakteristik uzunluk, L_c',o.Lc*1000,'mm',3],['Biot sayısı, Bi',o.Bi,'',5]]}},a:['Karakteristik uzunluk, L_c','Biot sayısı, Bi']},
{p:40,q:'Silindirin hedef sıcaklığa soğuması için geçen süreyi bulunuz.',calc:V=>{const o=lumpCyl({...V,Tinf:25});return {steps:[`b = hA_s/(ρVc) = ${fmt(o.b,6)} 1/s`,`(T − T∞)/(T_i − T∞) = e^(−bt) → t = −ln[(${V.Tt} − 25)/(${V.Ti} − 25)]/b = ${fmt(o.tt,1)} s = ${fmt(o.tt/60,2)} dk`],kpis:[['Zaman sabiti tersi, b',o.b,'1/s',6],['Soğuma süresi, t',o.tt/60,'dk',2]]}},a:['Soğuma süresi, t']},
{p:30,q:'Bu sürede silindirden sıvıya aktarılan ısıyı bulunuz.',calc:V=>{const o=lumpCyl({...V,Tinf:25});return {steps:[`m = ρV = ${fmt(o.m,4)} kg`,`Q = mc(T_i − T) = ${fmt(o.m,4)}·380·(${V.Ti} − ${V.Tt}) = ${fmt(o.Q/1000,2)} kJ`],kpis:[['Kütle, m',o.m,'kg',4],['Aktarılan ısı, Q',o.Q/1000,'kJ',2]]}},a:['Aktarılan ısı, Q']}]});

/* 4) Boru demeti: ekonomizörde baca gazı – şaşırtmalı */
ytu('borudemeti',{t:'Baca gazıyla şaşırtmalı boru demetinde su ön ısıtması',sure:40,figH:150,base:{Ti:300,Ts:80,rho:.6746,mu:2.76e-5,kf:.04104,cp:1033,Pr:.6946,Prs:.7154,rhoi:.6158,NL:16},
dig:{cols:[['D','D [mm]',[25,20,30,22,27,24,32,26,21,28]],['ST','S_T [mm]',[60,50,70,55,65,60,75,62,52,68]],['SL','S_L [mm]',[50,45,60,48,55,52,65,50,45,58]],['V','V [m/s]',[5,6,4,5.5,4.5,6.5,3.5,5,7,4]],['NT','N_T',[10,12,8,14,10,9,7,11,13,8]],['mw','Su [kg/s]',[5,6,4,7,5,5,3,6,8,4]]]},
qf:V=>`Bir kazanın ekonomizöründe 1 atm ve 300 °C’deki baca gazları, içinde ${num_(V.mw)} kg/s debiyle su akan boru demeti üzerinden geçirilerek suyun ön ısıtılmasında kullanılmaktadır. Boru dış yüzeylerinin ortalama sıcaklığı 80 °C’dir. Gaz demete ${num_(V.V)} m/s hızla dik olarak yaklaşmaktadır. Dış çapı ${V.D} mm olan borular şaşırtmalı dizilmiştir; enine adım S_T = ${V.ST} mm, boyuna adım S_L = ${V.SL} mm’dir. Akış yönünde 16 sıra ve her sırada ${V.NT} boru vardır. Gaz özellikleri havanınki gibi alınacak; ortalama sıcaklık 250 °C kabul edilerek k = 0,04104 W/m·K, ρ = 0,6746 kg/m³, c_p = 1033 J/kg·K, μ = 2,76×10⁻⁵ kg/m·s, Pr = 0,6946, Pr_s = 0,7154; girişte ρ = 0,6158 kg/m³’tür. Boru boyunun 1 m’si için çözünüz.`,
fig:(V,T)=>[0,1,2,3].map(i=>[0,1,2].map(j=>`<circle cx="${210+i*50}" cy="${30+j*45+(i%2?22:0)}" r="12" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/>`).join('')).join('')+[40,75,110].map(y=>yAr(90,y,160,y)).join('')+T(100,135,`V = ${num_(V.V)} m/s`,'start',1)+T(100,24,'T_i = 300 °C','start')+T(420,60,'T_s = 80 °C','start',1)+T(420,84,`S_T = ${V.ST}, S_L = ${V.SL} mm`,'start')+T(420,108,`D = ${V.D} mm`,'start'),
giv:V=>[['Boru','D; S_T; S_L',`${V.D}; ${V.ST}; ${V.SL}`,'mm'],['Demet','N_L × N_T',`16 × ${V.NT}`,''],['Gaz','T_i; V',`300 °C; ${num_(V.V)}`,'m/s'],['Yüzey','T_s',80,'°C'],['Su debisi','ṁ_su',V.mw,'kg/s']],
parts:(()=>{const S=V=>TC('borudemeti',{dz:'Şaşırtmalı',D:V.D,ST:V.ST,SL:V.SL,NL:V.NL,NT:V.NT,Lb:1,V:V.V,Ti:V.Ti,Ts:V.Ts,rho:V.rho,mu:V.mu,kf:V.kf,cp:V.cp,Pr:V.Pr,Prs:V.Prs,rhoi:V.rhoi,f:'',chi:''});return [
{p:40,q:'Demetteki en büyük hızı, Reynolds sayısını ve ortalama ısı taşınım katsayısını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,5),kpis:[KZ(r,'En büyük hız'),KZ(r,'Reynolds'),KZ(r,'Ortalama Nusselt'),KZ(r,'Isı taşınım')]}},a:['En büyük hız, V_max','Reynolds sayısı, Re_D','Ortalama Nusselt sayısı, Nu_D','Isı taşınım katsayısı, h']},
{p:40,q:'Gazın demetten çıkış sıcaklığını ve borulara aktarılan ısıyı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(5,8),kpis:[KZ(r,'Akışkan çıkış'),MP(r,'Isı transferi, Q̇')]}},a:['Akışkan çıkış sıcaklığı, T_e','Isı transferi, Q̇']},
{p:20,q:'Boruların içinden akan suyun sıcaklık artışını bulunuz.',calc:V=>{const r=S(V),Q=r.main[1],dT=Q/(V.mw*4.18);return {steps:[`Q̇ = ṁ_su·c_p,su·ΔT_su → ΔT_su = ${fmt(Q,3)} kW / (${V.mw} kg/s · 4,18 kJ/kg·K) = ${fmt(dT,3)} °C`],kpis:[['Suyun sıcaklık artışı, ΔT_su',dT,'°C',3]]}},a:['Suyun sıcaklık artışı, ΔT_su']}]})()});

/* 5) Düz levha: iki bölümlü çatı */
ytu('tasinim',{t:'İki bölümlü düz çatıdan rüzgârla ısı kaybı',sure:30,figH:130,base:{},
dig:{cols:[['V','Rüzgâr [km/h]',[10,12,8,15,9,14,11,7,13,16]],['L1','1. bölüm boyu [m]',[6,5,7,4,6,5,8,6,5,4]],['L2','2. bölüm boyu [m]',[3,4,2,3,4,2,3,5,3,4]],['W','Genişlik [m]',[5,4,6,5,4,6,5,4,6,5]],['Ts','Çatı [°C]',[30,28,32,26,34,30,27,33,29,31]]]},
qf:V=>`Rüzgâr, 8 °C’deki havayı ${V.V} km/h hızla düz bir çatının yüzeyine paralel olarak taşımaktadır. Çatı, akış yönünde arka arkaya gelen iki düz bölümden oluşmaktadır: birinci bölümün akış yönündeki boyu ${V.L1} m, ikinci bölümünki ${V.L2} m’dir; iki bölüm de ${V.W} m genişliğindedir. Bölümler arasında bir yükseklik farkı olduğundan sınır tabaka ikinci bölümün başında yeniden başlamaktadır. Çatı yüzeyinin sıcaklığı ${V.Ts} °C sabittir. Kritik Reynolds sayısı 5 × 10⁵’tir.`,
fig:(V,T)=>`<path d="M140 90 H300 V70 H420" fill="none" stroke="var(--hot)" stroke-width="4"/>`+[30,50].map(y=>yAr(40,y,120,y,'var(--co)')).join('')+T(60,22,`V = ${V.V} km/h, 8 °C`,'start',1)+T(220,110,`1. bölüm: ${V.L1} m`,'middle')+T(360,92,`2. bölüm: ${V.L2} m`,'middle')+T(360,40,`T_s = ${V.Ts} °C`,'middle',1)+T(220,128,`genişlik ${V.W} m`,'middle'),
giv:V=>[['Hava','T∞; V',`8 °C; ${V.V} km/h`,''],['Bölümler','L₁; L₂; W',`${V.L1}; ${V.L2}; ${V.W}`,'m'],['Çatı','T_s',V.Ts,'°C']],
parts:(()=>{const S=(V,L)=>TC('tasinim',{g:'Düz levha (paralel akış)',L:L,W:V.W,fl:'Hava',V:V.V/3.6,Ts:V.Ts,Tf:8});return [
{p:40,q:'Birinci bölümde Reynolds sayısını, akış rejimini ve taşınımla ısı kaybını bulunuz.',calc:V=>{const r=S(V,V.L1);return {steps:r.steps,kpis:[KZ(r,'Reynolds'),MP(r,'1. bölüm: h'),KZ(r,'Isı transferi','1. bölüm: Q̇')]}},a:['Reynolds sayısı','1. bölüm: h','1. bölüm: Q̇']},
{p:40,q:'İkinci bölüm için aynı hesabı yapınız.',calc:V=>{const r=S(V,V.L2);return {steps:r.steps,kpis:[KZ(r,'Reynolds','Reynolds sayısı (2. bölüm)'),MP(r,'2. bölüm: h'),KZ(r,'Isı transferi','2. bölüm: Q̇')]}},a:['Reynolds sayısı (2. bölüm)','2. bölüm: h','2. bölüm: Q̇']},
{p:20,q:'Çatıdan toplam ısı kaybını bulunuz. Sınır tabaka ikinci bölümde yeniden başlamasaydı sonuç nasıl değişirdi?',calc:V=>{const a=S(V,V.L1),b=S(V,V.L2),qa=KZ(a,'Isı transferi')[1],qb=KZ(b,'Isı transferi')[1],c=S(V,V.L1+V.L2),qc=KZ(c,'Isı transferi')[1];return {steps:[`Q̇_toplam = Q̇₁ + Q̇₂ = ${fmt(qa,1)} + ${fmt(qb,1)} = ${fmt(qa+qb,1)} W`,`Tek levha (L = ${V.L1+V.L2} m) kabulüyle: ${fmt(qc,1)} W. Yeniden başlayan ince sınır tabaka ısı transferini artırır.`],kpis:[['Toplam ısı kaybı',qa+qb,'W',1],['Tek levha kabulüyle',qc,'W',1]]}},a:['Toplam ısı kaybı','Tek levha kabulüyle']}]})()});

/* 6) Nükleer yakıt çubuğu + hava boşluğu + seramik kılıf */
const fuelRod=V=>{const D1=V.D1/1000,D2=V.D2/1000,D3=V.D3/1000,q=V.g*1e6*Math.PI*D1*D1/4,R1=1/(Math.PI*D1*V.hg),R2=1/(Math.PI*D2*V.hg),R3=Math.log(D3/D2)/(2*Math.PI*V.kc),R=R1+R2+R3,T1=V.T3+q*R;return {q,R1,R2,R3,R,T1}};
ytu('isiuretim',{t:'Hava boşluklu seramik kılıf içindeki yakıt çubuğunun yüzey sıcaklığı',sure:30,figH:170,base:{},
dig:{cols:[['D1','D₁ [mm]',[16,12,18,14,16,20,13,17,15,19]],['D2','D₂ [mm]',[36,30,40,32,38,45,28,36,34,42]],['D3','D₃ [mm]',[105,100,120,90,115,130,95,105,100,125]],['g','ė [MW/m³]',[.95,1.2,.8,1.5,.9,.7,1.4,1.1,1.3,.6]],['kc','k_seramik [W/m·K]',[.075,.08,.06,.1,.07,.09,.08,.06,.07,.1]]]},
qf:V=>`Çapı D₁ = ${V.D1} mm olan silindirik bir yakıt çubuğunda ė = ${num_(V.g)} MW/m³ düzgün hacimsel ısı üretilmektedir. Çubuk, iç çapı D₂ = ${V.D2} mm ve dış çapı D₃ = ${V.D3} mm olan eş merkezli seramik bir kılıfın (k = ${num_(V.kc)} W/m·K) içine yerleştirilmiştir. Çubuk ile kılıf arasındaki hava boşluğunda iki yüzeydeki taşınım katsayısı 10 W/m²·K alınacaktır. Kılıfın dış yüzeyi 30 °C sabit sıcaklıkta tutulmaktadır. Işınımı ihmal ediniz.`,
fig:(V,T)=>`<circle cx="160" cy="85" r="75" fill="var(--l1)" stroke="var(--co)" stroke-width="2"/><circle cx="160" cy="85" r="32" fill="var(--zone)" stroke="var(--co)" stroke-width="1.5"/><circle cx="160" cy="85" r="16" fill="var(--l2)" stroke="var(--hot)" stroke-width="2"/>`+T(160,89,'ė','middle',1)+T(300,40,`yakıt: D₁ = ${V.D1} mm, ė = ${num_(V.g)} MW/m³`,'start')+T(300,64,`hava boşluğu: D₂ = ${V.D2} mm, h = 10 W/m²K`,'start')+T(300,88,`seramik: D₃ = ${V.D3} mm, k = ${num_(V.kc)}`,'start')+T(300,112,'T₃ = 30 °C (dış yüzey)','start',1),
giv:V=>[['Çaplar','D₁; D₂; D₃',`${V.D1}; ${V.D2}; ${V.D3}`,'mm'],['Isı üretimi','ė',num_(V.g),'MW/m³'],['Hava boşluğu','h',10,'W/m²K'],['Seramik','k',num_(V.kc),'W/m·K'],['Dış yüzey','T₃',30,'°C']],
parts:[
{p:20,q:'Çubuğun birim boyunda üretilen ısıyı bulunuz.',calc:V=>{const o=fuelRod({...V,hg:10,T3:30});return {steps:[`Q̇/L = ė·πD₁²/4 = ${sig(V.g*1e6)}·π·${fmt(V.D1/1000,3)}²/4 = ${fmt(o.q,2)} W/m`],kpis:[['Birim boyda üretilen ısı, Q̇/L',o.q,'W/m',2]]}},a:['Birim boyda üretilen ısı, Q̇/L']},
{p:40,q:'Çubuk yüzeyi ile kılıfın dış yüzeyi arasındaki birim boy ısıl direnci bulunuz.',calc:V=>{const o=fuelRod({...V,hg:10,T3:30});return {steps:[`R′_taş,1 = 1/(πD₁h) = ${fmt(o.R1,4)} m·K/W ; R′_taş,2 = 1/(πD₂h) = ${fmt(o.R2,4)} m·K/W`,`R′_seramik = ln(D₃/D₂)/(2πk) = ${fmt(o.R3,4)} m·K/W`,`R′_toplam = ${fmt(o.R,4)} m·K/W (hava boşluğunun payı %${fmt((o.R1+o.R2)/o.R*100,1)})`],kpis:[['Hava boşluğu direnci',o.R1+o.R2,'m·K/W',4],['Seramik direnci',o.R3,'m·K/W',4],['Toplam direnç, R′',o.R,'m·K/W',4]]}},a:['Hava boşluğu direnci','Seramik direnci','Toplam direnç, R′']},
{p:40,q:'Yakıt çubuğunun yüzey sıcaklığını bulunuz.',calc:V=>{const o=fuelRod({...V,hg:10,T3:30});return {steps:[`T₁ = T₃ + (Q̇/L)·R′ = 30 + ${fmt(o.q,2)}·${fmt(o.R,4)} = ${fmt(o.T1,1)} °C`],kpis:[['Çubuk yüzey sıcaklığı, T₁',o.T1,'°C',1]]}},a:['Çubuk yüzey sıcaklığı, T₁']}]});

/* 7) Ortadaki katmanda ısı üretimi olan üç katmanlı duvar; soğutma kaybı */
const comp3=V=>{const LA=V.LA/1000,LB2=V.LB2/1000,LC=V.LC/1000,q1=(V.T1-25)/(LA/V.kA+1/V.h),q2=(V.T2-25)/(LC/V.kC+1/V.h),g=(q1+q2)/LB2,kB=(q1*LB2-g*LB2*LB2/2)/(V.T2-V.T1),xm=q1/g,Tm=V.T1+q1*xm/kB-g*xm*xm/(2*kB),q2n=g*LB2,T2n=25+q2n*(LC/V.kC+1/V.h),T1n=T2n+g*LB2*LB2/(2*kB);return {q1,q2,g,kB,xm,Tm,q2n,T2n,T1n}};
ytu('isiuretim',{t:'Ortası ısı üreten üç katmanlı duvar ve soğutucu kaybı',sure:40,figH:170,base:{kA:25,kC:50,h:1000},
dig:{cols:[['LA','L_A [mm]',[30,35,25,40,30,32,28,36,34,30]],['LB2','2L_B [mm]',[60,50,70,55,65,60,45,60,50,70]],['LC','L_C [mm]',[22,15,20,18,22,16,15,20,18,25]],['T1','T₁ [°C]',[263,250,270,240,280,255,245,265,258,275]],['T2','T₂ [°C]',[214,205,220,195,226,208,200,214,210,222]]]},
qf:V=>`A, B ve C malzemelerinden oluşan düzlem bir kompozit duvarda sürekli, tek boyutlu iletim vardır. Duvarın iki dış yüzeyi 25 °C’deki bir akışkanla h = 1000 W/m²·K taşınım katsayısıyla soğutulmaktadır. Ortadaki B katmanında düzgün hacimsel ısı üretimi q̇_B vardır; A ve C’de ısı üretimi yoktur. Kalınlıklar L_A = ${V.LA} mm, 2L_B = ${V.LB2} mm, L_C = ${V.LC} mm; ısıl iletkenlikler k_A = 25 W/m·K ve k_C = 50 W/m·K’dir. Arayüz sıcaklıkları T₁ = ${V.T1} °C (A–B) ve T₂ = ${V.T2} °C (B–C) olarak ölçülmüştür. Temas dirençleri ihmal edilecektir.`,
fig:(V,T)=>`<rect x="150" y="20" width="60" height="130" fill="var(--l1)" stroke="var(--co)"/><rect x="210" y="20" width="110" height="130" fill="var(--l2)" stroke="var(--hot)"/><rect x="320" y="20" width="45" height="130" fill="var(--l1)" stroke="var(--co)"/>`+T(180,90,'A','middle',1)+T(265,80,'B','middle',1)+T(265,100,'q̇_B','middle')+T(342,90,'C','middle',1)+T(210,14,`T₁ = ${V.T1}`,'middle')+T(320,14,`T₂ = ${V.T2}`,'middle')+[50,90,130].map(y=>yAr(140,y,90,y,'var(--co)')+yAr(375,y,425,y,'var(--co)')).join('')+T(70,160,'25 °C, h = 1000','middle')+T(440,160,'25 °C, h = 1000','middle'),
giv:V=>[['Kalınlıklar','L_A; 2L_B; L_C',`${V.LA}; ${V.LB2}; ${V.LC}`,'mm'],['İletkenlikler','k_A; k_C','25; 50','W/m·K'],['Arayüzler','T₁; T₂',`${V.T1}; ${V.T2}`,'°C'],['Akışkan','T∞; h','25 °C; 1000','W/m²K']],
parts:[
{p:35,q:'A ve C katmanlarından geçen ısı akılarını ve B katmanındaki hacimsel ısı üretimini bulunuz.',calc:V=>{const o=comp3({...V});return {steps:[`q″₁ = (T₁ − T∞)/(L_A/k_A + 1/h) = (${V.T1} − 25)/(${fmt(V.LA/1000/25,5)} + 0,001) = ${fmt(o.q1,0)} W/m²`,`q″₂ = (T₂ − T∞)/(L_C/k_C + 1/h) = (${V.T2} − 25)/(${fmt(V.LC/1000/50,5)} + 0,001) = ${fmt(o.q2,0)} W/m²`,`Enerji dengesi (B): q̇_B·2L_B = q″₁ + q″₂ → q̇_B = ${fmt(o.g,0)} W/m³`],kpis:[['A tarafına ısı akısı, q″₁',o.q1,'W/m²',0],['C tarafına ısı akısı, q″₂',o.q2,'W/m²',0],['Hacimsel ısı üretimi, q̇_B',o.g/1e6,'MW/m³',4]]}},a:['A tarafına ısı akısı, q″₁','C tarafına ısı akısı, q″₂','Hacimsel ısı üretimi, q̇_B']},
{p:35,q:'B malzemesinin ısıl iletkenliğini ve B içindeki en yüksek sıcaklığı ve yerini bulunuz.',calc:V=>{const o=comp3({...V});return {steps:[`B’de: T(x) = T₁ + (q″₁/k_B)x − q̇_Bx²/(2k_B) ; x = 0 A–B arayüzü`,`x = 2L_B’de T = T₂ → k_B = [q″₁·2L_B − q̇_B(2L_B)²/2]/(T₂ − T₁) = ${fmt(o.kB,3)} W/m·K`,`En yüksek sıcaklık dT/dx = 0’da: x* = q″₁/q̇_B = ${fmt(o.xm*1000,2)} mm → T_max = ${fmt(o.Tm,1)} °C`],kpis:[['B’nin ısıl iletkenliği, k_B',o.kB,'W/m·K',3],['En yüksek sıcaklığın yeri, x*',o.xm*1000,'mm',2],['B’deki en yüksek sıcaklık',o.Tm,'°C',1]]}},a:['B’nin ısıl iletkenliği, k_B','En yüksek sıcaklığın yeri, x*','B’deki en yüksek sıcaklık']},
{p:30,q:'A tarafındaki soğutma kesilirse (h = 0, A’nın dış yüzeyi yalıtılmış gibi) yeni sürekli rejimde T₁ ve T₂ ne olur? Sonucu yorumlayınız.',calc:V=>{const o=comp3({...V});return {steps:[`A’dan ısı çıkamaz; üretilen ısının tamamı C’ye gider: q″₂ = q̇_B·2L_B = ${fmt(o.q2n,0)} W/m²`,`T₂ = T∞ + q″₂(L_C/k_C + 1/h) = ${fmt(o.T2n,1)} °C`,`B’nin A tarafı adyabatik: T₁ = T₂ + q̇_B(2L_B)²/(2k_B) = ${fmt(o.T1n,1)} °C (A katmanı da bu sıcaklıkta)`],kpis:[['Yeni T₂',o.T2n,'°C',1],['Yeni T₁ (en yüksek)',o.T1n,'°C',1]]}},a:['Yeni T₂','Yeni T₁ (en yüksek)'],txt:'Soğutucu kaybı en yüksek sıcaklığı büyük ölçüde artırır; malzeme bu sıcaklığa dayanamayabilir.'}]});

/* 8) Ters akışlı su-su ısı değiştiricisi: bilinmeyen debi (ε-NTU) */
const hxUnk=V=>{const Tco=(V.Tci+V.r*(V.Thi-V.d))/(1+V.r),Tho=Tco+V.d,eps=(Tco-V.Tci)/(V.Thi-V.Tci),Cr=1/V.r,NTU=1/(Cr-1)*Math.log((eps-1)/(eps*Cr-1)),mc=V.UA/(NTU*4180),Q=mc*4180*(Tco-V.Tci);return {Tco,Tho,eps,Cr,NTU,mc,Q}};
ytu('isi',{t:'Ters akışlı ısı değiştiricide bilinmeyen soğuk su debisi (ε-NTU)',sure:30,figH:130,base:{},
dig:{cols:[['Thi','Sıcak giriş [°C]',[93,90,85,100,92,88,96,80,94,98]],['Tci','Soğuk giriş [°C]',[20,15,18,22,12,20,16,14,25,18]],['d','T_h,ç − T_s,ç [K]',[14,12,10,18,14,16,11,13,15,20]],['r','ṁ_h/ṁ_c',[1.5,1.4,1.6,1.3,1.8,1.5,2,1.7,1.4,1.6]],['UA','UA [W/K]',[1450,1600,1200,1800,1500,1300,1700,1100,1900,1450]]]},
qf:V=>`Ters akışlı bir su-su ısı değiştiricisinde sıcak su ${V.Thi} °C’de, soğuk su ${V.Tci} °C’de girmektedir. Sıcak suyun çıkış sıcaklığı soğuk suyun çıkış sıcaklığından ${V.d} °C daha yüksektir ve sıcak suyun kütlesel debisi soğuk suyunkinin ${String(V.r).replace('.',',')} katıdır. Isı transfer yüzey alanı ile toplam ısı transfer katsayısının çarpımı UA = ${V.UA} W/K’dir. İki akışkan için c_p = 4180 J/kg·K alınacaktır.`,
fig:(V,T)=>`<rect x="100" y="45" width="300" height="40" fill="var(--zone)" stroke="var(--mut)"/><rect x="100" y="58" width="300" height="14" fill="var(--l2)" stroke="var(--hot)"/>`+yAr(60,65,130,65)+yAr(370,65,440,65)+yAr(420,30,380,52,'var(--co)')+yAr(120,90,80,110,'var(--co)')+T(60,58,`sıcak ${V.Thi} °C`,'middle',1)+T(440,24,`soğuk ${V.Tci} °C`,'middle',1)+T(250,120,`UA = ${V.UA} W/K`,'middle'),
giv:V=>[['Sıcak giriş','T_h,g',V.Thi,'°C'],['Soğuk giriş','T_c,g',V.Tci,'°C'],['Çıkış farkı','T_h,ç − T_c,ç',V.d,'K'],['Debi oranı','ṁ_h/ṁ_c',String(V.r).replace('.',','),''],['UA','',V.UA,'W/K']],
parts:[
{p:30,q:'Soğuk suyun çıkış sıcaklığını bulunuz.',calc:V=>{const o=hxUnk(V);return {steps:[`C_h = ${String(V.r).replace('.',',')}·C_c ; enerji dengesi: C_c(T_c,ç − T_c,g) = C_h(T_h,g − T_c,ç − ${V.d})`,`T_c,ç = [T_c,g + r(T_h,g − ${V.d})]/(1 + r) = ${fmt(o.Tco,2)} °C ; T_h,ç = ${fmt(o.Tho,2)} °C`],kpis:[['Soğuk su çıkış sıcaklığı',o.Tco,'°C',2],['Sıcak su çıkış sıcaklığı',o.Tho,'°C',2]]}},a:['Soğuk su çıkış sıcaklığı','Sıcak su çıkış sıcaklığı']},
{p:25,q:'Isı değiştiricinin etkinliğini bulunuz.',calc:V=>{const o=hxUnk(V);return {steps:[`C_min = C_c (soğuk su), C_r = C_min/C_max = ${fmt(o.Cr,4)}`,`ε = Q̇/Q̇_max = (T_c,ç − T_c,g)/(T_h,g − T_c,g) = ${fmt(o.eps,4)}`],kpis:[['Etkinlik, ε',o.eps,'',4]]}},a:['Etkinlik, ε']},
{p:30,q:'Soğuk suyun kütlesel debisini bulunuz.',calc:V=>{const o=hxUnk(V);return {steps:[`Ters akış: NTU = 1/(C_r − 1)·ln[(ε − 1)/(εC_r − 1)] = ${fmt(o.NTU,4)}`,`NTU = UA/C_min → ṁ_c = UA/(NTU·c_p) = ${V.UA}/(${fmt(o.NTU,4)}·4180) = ${fmt(o.mc,4)} kg/s`],kpis:[['NTU',o.NTU,'',4],['Soğuk su debisi, ṁ_c',o.mc,'kg/s',4]]}},a:['NTU','Soğuk su debisi, ṁ_c']},
{p:15,q:'Isı transfer hızını bulunuz.',calc:V=>{const o=hxUnk(V);return {steps:[`Q̇ = ṁ_c·c_p·(T_c,ç − T_c,g) = ${fmt(o.mc,4)}·4180·${fmt(o.Tco-V.Tci,2)} = ${fmt(o.Q/1000,2)} kW`],kpis:[['Isı transfer hızı, Q̇',o.Q/1000,'kW',2]]}},a:['Isı transfer hızı, Q̇']}]});

/* Sınav tarzı sorular – Soğutma Tekniği (iki kademeli R-134a, hava çevrimi, dondurucu oda)
   ve Enerji Sistemlerinde Sürdürülebilirlik (santral emisyonu, yakıt değişimi, nükleer yakıt, biyogaz).
   Özgün metin ve değerler; hesaplar sitedeki araçlarla yapılır. */
const fBox=(T,x,y,w,h,t,c='var(--co)')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="var(--l1)" stroke="${c}" stroke-width="2"/>`+T(x+w/2,y+h/2+5,t,'middle',1);
const stF=(r,re)=>r.steps.filter(s=>re.test(s));
const bSub=x=>String(x).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]),bForm=V=>`C${bSub(V.c)}H${bSub(V.hh)}O${bSub(V.o)}${V.n?'N'+(V.n>1?bSub(V.n):''):''}`;

/* ===== SOĞUTMA TEKNİĞİ ===== */

/* 1) İki kademeli flaş odalı sistem, ideal kompresörler (sıcaklıklarla) */
ytu('ikikademe',{t:'Donmuş gıda deposu için iki kademeli flaş odalı R-134a sistemi',sure:35,figH:225,base:{},
dig:{cols:[['Te','Evaporatör [°C]',[-30,-28,-25,-32,-26,-24,-30,-22,-34,-27]],['Tc','Kondenser [°C]',[40,42,38,45,36,40,44,38,42,46]],['QL','Soğutma yükü [kW]',[25,30,20,35,40,28,22,32,26,30]]]},
qf:V=>`Donmuş gıda deposunun soğutulmasında, flaş odası ve karışım odası bulunan iki kademeli buhar sıkıştırmalı bir soğutma sistemi kullanılmaktadır. Soğutucu akışkan R-134a’dır. Evaporatördeki doyma sıcaklığı ${V.Te} °C, kondenserdeki doyma sıcaklığı ${V.Tc} °C’dir. Ara basınç, evaporatör ve kondenser basınçlarının geometrik ortalaması alınacaktır. Evaporatör ve kondenser çıkışlarında akışkan doymuş hâldedir, kompresörler izentropiktir. Depodan çekilmesi gereken ısı ${V.QL} kW’tır.`,
fig:(V,T)=>fBox(T,40,15,200,40,'Kondenser')+fBox(T,40,85,200,40,'Flaş odası')+fBox(T,40,155,200,40,'Evaporatör','var(--hot)')+fBox(T,400,40,180,40,'YB kompresörü')+fBox(T,400,130,180,40,'AB kompresörü')+yAr(140,55,140,85)+yAr(140,125,140,155)+yAr(240,175,400,150)+yAr(490,130,490,80)+yAr(400,60,240,35)+yAr(240,105,320,105)+T(330,110,'karışım','start')+T(620,105,`Q̇_L = ${V.QL} kW`,'end',1)+T(140,215,`T_e = ${V.Te} °C · T_k = ${V.Tc} °C`,'middle'),
giv:V=>[['Akışkan','','R-134a',''],['Evaporatör','T_e',V.Te,'°C'],['Kondenser','T_k',V.Tc,'°C'],['Soğutma yükü','Q̇_L',V.QL,'kW']],
parts:(()=>{const S=V=>TC('ikikademe',{gir:'Sıcaklıklarla',Te:V.Te,Tc:V.Tc,Pi:'',ek:1,dm:'Soğutma yükü',QL:V.QL});return [
{p:25,q:'Ara basıncı ve flaş odasında buharlaşan akışkan oranını bulunuz.',calc:V=>{const r=S(V);return {steps:stF(r,/^Basınçlar|^Durum 3/),kpis:[KP(r,'Ara basınç'),KP(r,'Flaş odasında','Flaş oranı, x₄')]}},a:['Ara basınç, P_ara','Flaş oranı, x₄']},
{p:40,q:'Kondenserden ve evaporatörden geçen akışkan debilerini, iki kompresörün güçlerini ve toplam gücü bulunuz.',calc:V=>{const r=S(V);return {steps:stF(r,/^Durum 1|^Durum 2|^Flaş|^Karışım|^Durum 10|^Kondenserden|^Debiler/),kpis:[KP(r,'Kondenser (YB)','ṁ_Y'),KP(r,'Evaporatör (AB)','ṁ_A'),KP(r,'Alçak basınç','Ẇ_AB'),KP(r,'Yüksek basınç','Ẇ_YB'),KP(r,'Toplam kompresör','Ẇ_toplam')]}},a:['ṁ_Y','ṁ_A','Ẇ_AB','Ẇ_YB','Ẇ_toplam']},
{p:35,q:'Sistemin etkinlik katsayısını bulunuz. Aynı basınçlar arasında çalışan tek kademeli sistemle karşılaştırarak iki kademenin sağladığı güç tasarrufunu hesaplayınız.',calc:V=>{const r=S(V);return {steps:stF(r,/^COP|^Karşılaştırma/),kpis:[MP(r,'COP'),KP(r,'Tek kademeli','COP (tek kademe)'),KP(r,'Güç tasarrufu')]}},a:['COP','COP (tek kademe)','Güç tasarrufu'],txt:'Flaş odası, kısılmada oluşan buharı alçak basınç kademesine sokmadan ayırdığı için hem soğutma etkisi artar hem de toplam kompresör işi azalır.'}]})()});

/* 2) Basınçlarla verilen, verimli kompresörlü iki kademeli sistem */
ytu('ikikademe',{t:'İzentropik verimi bilinen kompresörlerle iki kademeli R-134a çevrimi',sure:35,figH:150,base:{},
dig:{cols:[['Pe','P_e [kPa]',[100,120,140,110,130,90,150,120,100,140]],['Pc','P_k [kPa]',[900,1000,800,1100,900,1000,1200,850,950,1050]],['ek','η_k',[0.8,0.82,0.85,0.78,0.8,0.84,0.86,0.8,0.82,0.88]],['md','ṁ_Y [kg/s]',[0.12,0.15,0.2,0.1,0.18,0.14,0.25,0.16,0.22,0.12]]]},
qf:V=>`R-134a ile çalışan iki kademeli bir soğutma sistemi ${V.Pe} kPa ile ${V.Pc} kPa basınçları arasında çalışmaktadır. Kondenserden çıkan doymuş sıvı flaş odasına kısılmakta; flaş odasında ayrılan doymuş buhar, alçak basınç kompresöründen çıkan buharla karışım odasında karışmaktadır. Ara basınç √(P_e·P_k) alınacaktır. Her iki kompresörün izentropik verimi ${num_(V.ek)}’dir. Kondenserden geçen akışkan debisi ${num_(V.md)} kg/s’dir. Evaporatör çıkışı doymuş buhar, kondenser çıkışı doymuş sıvıdır.`,
fig:(V,T)=>fBox(T,60,30,170,40,'Kondenser')+fBox(T,60,100,170,40,'Evaporatör','var(--hot)')+fBox(T,330,30,240,40,`YB kompresörü (η = ${num_(V.ek)})`)+fBox(T,330,100,240,40,`AB kompresörü (η = ${num_(V.ek)})`)+yAr(230,120,330,120)+yAr(450,100,450,70)+yAr(330,50,230,50)+yAr(145,70,145,100)+T(150,88,'kısılma + flaş','start')+T(300,15,`P_e = ${V.Pe} kPa · P_k = ${V.Pc} kPa · ṁ_Y = ${num_(V.md)} kg/s`,'middle'),
giv:V=>[['Basınçlar','P_e; P_k',`${V.Pe}; ${V.Pc}`,'kPa'],['İzentropik verim','η_k',num_(V.ek),''],['Kondenser debisi','ṁ_Y',num_(V.md),'kg/s']],
parts:(()=>{const S=V=>TC('ikikademe',{gir:'Basınçlarla',Pe:V.Pe,Pc:V.Pc,Pi:'',ek:V.ek,dm:'Kondenser debisi',md:V.md});return [
{p:30,q:'Ara basıncı, flaş oranını ve evaporatörden geçen debiyi bulunuz.',calc:V=>{const r=S(V);return {steps:stF(r,/^Basınçlar|^Durum 3|^Flaş|^Debiler/),kpis:[KP(r,'Ara basınç'),KP(r,'Flaş odasında','Flaş oranı, x₄'),KP(r,'Evaporatör (AB)','ṁ_A')]}},a:['Ara basınç, P_ara','Flaş oranı, x₄','ṁ_A']},
{p:40,q:'Soğutma yükünü, toplam kompresör gücünü ve yüksek basınç kompresörü çıkış sıcaklığını bulunuz.',calc:V=>{const r=S(V);return {steps:stF(r,/^Durum 1|^Durum 2|^Karışım|^Durum 10|^Kondenserden/),kpis:[KP(r,'Soğutma yükü'),KP(r,'Toplam kompresör','Ẇ_toplam'),KP(r,'YB kompresör çıkış','T₁₀')]}},a:['Soğutma yükü, Q̇_L','Ẇ_toplam','T₁₀']},
{p:30,q:'Etkinlik katsayısını ve kondenserde atılan ısıyı bulunuz.',calc:V=>{const r=S(V);return {steps:stF(r,/^COP/),kpis:[MP(r,'COP'),KP(r,'Kondenserde','Q̇_H')]}},a:['COP','Q̇_H']}]})()});

/* 3) Hava çevrimi (ters Brayton) ile kabin soğutması */
ytu('gazsogutma',{t:'Hava çevrimiyle (ters Brayton) yolcu kabininin soğutulması',sure:30,figH:170,base:{},
dig:{cols:[['T1','Kompresör girişi [°C]',[-10,-5,0,-15,-8,5,-12,-3,-6,2]],['T3','Türbin girişi [°C]',[30,35,40,27,32,38,30,36,34,42]],['rp','Basınç oranı',[3,3.5,4,4.5,3,4,5,3.5,4,3]],['ec','η_k',[0.8,0.82,0.85,0.78,0.84,0.8,0.86,0.82,0.8,0.85]],['QL','Soğutma yükü [kW]',[12,18,25,15,20,30,10,22,16,28]]]},
qf:V=>`Bir yolcu kabini, gaz akışkan olarak havanın kullanıldığı ters Brayton (hava) çevrimiyle soğutulmaktadır. Hava kompresöre ${V.T1} °C sıcaklıkta girmekte ve basınç oranı ${num_(V.rp)} olacak şekilde sıkıştırılmaktadır. Sıkıştırılan hava bir ısı değiştiricide ${V.T3} °C’ye soğutulduktan sonra türbinde genişlemektedir. Kompresörün izentropik verimi ${num_(V.ec)}, türbininki 0,85’tir. Kabinden çekilmesi gereken ısı ${V.QL} kW’tır. Hava için c_p = 1,005 kJ/kg·K ve k = 1,4 alınacaktır.`,
fig:(V,T)=>fBox(T,40,60,140,50,'Kompresör')+fBox(T,250,10,140,40,'Isı değiştirici')+fBox(T,460,60,140,50,'Türbin')+fBox(T,250,125,140,40,'Kabin','var(--hot)')+yAr(180,70,250,35)+yAr(390,35,460,70)+yAr(460,100,390,145)+yAr(250,145,180,100)+T(110,135,`T₁ = ${V.T1} °C`,'middle')+T(530,135,`T₃ = ${V.T3} °C`,'middle')+T(320,105,`r_p = ${num_(V.rp)}`,'middle'),
giv:V=>[['Kompresör girişi','T₁',V.T1,'°C'],['Türbin girişi','T₃',V.T3,'°C'],['Basınç oranı','r_p',num_(V.rp),''],['Verimler','η_k; η_t',`${num_(V.ec)}; 0,85`,''],['Soğutma yükü','Q̇_L',V.QL,'kW']],
parts:(()=>{const S=V=>TC('gazsogutma',{T1:V.T1,T3:V.T3,rp:V.rp,ec:V.ec,et:0.85,cp:1.005,k:1.4,QL:V.QL});return [
{p:30,q:'Kompresör ve türbin çıkışlarındaki hava sıcaklıklarını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[KP(r,'Kompresör çıkışı','T₂'),KP(r,'Türbin çıkışı','T₄')]}},a:['T₂','T₄']},
{p:40,q:'Birim kütle başına net iş girişini, soğutma etkisini ve çevrimin etkinlik katsayısını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3,5),kpis:[KP(r,'Net iş','w_net'),KP(r,'Birim kütle','q_L'),MP(r,'COP')]}},a:['w_net','q_L','COP']},
{p:30,q:'Gerekli hava debisini ve net güç girişini bulunuz. Aynı sıcaklıklar arasında çalışan Carnot soğutucusunun etkinlik katsayısıyla karşılaştırınız.',calc:V=>{const r=S(V);return {steps:r.steps.slice(5),kpis:[KP(r,'Hava debisi','ṁ'),KP(r,'Net güç','Ẇ_net'),KP(r,'Carnot','COP_Carnot')]}},a:['ṁ','Ẇ_net','COP_Carnot'],txt:'Hava çevriminin COP’u buhar sıkıştırmalı çevrime göre düşüktür; hafif ekipman ve havanın doğrudan kullanılabilmesi nedeniyle uçaklarda tercih edilir.'}]})()});

/* 4) Dondurucu oda: donma gizli ısısı dâhil yük hesabı */
ytu('sogukoda',{t:'Et ürünleri için dondurucu odanın soğutma yükü',sure:30,figH:150,base:{},
dig:{cols:[['L','Uzunluk [m]',[6,8,5,10,7,9,6,12,8,5]],['W','Genişlik [m]',[4,5,4,6,5,5,3,6,4,4]],['ti','Oda [°C]',[-20,-22,-18,-25,-20,-24,-18,-22,-25,-20]],['mu','Ürün [kg/gün]',[1500,2000,1000,3000,2500,1800,1200,3500,2200,800]],['tg','Ürün giriş [°C]',[4,5,3,6,4,2,5,7,3,4]]]},
qf:V=>`İç ölçüleri ${V.L} m × ${V.W} m × 3 m olan bir dondurucu oda ${V.ti} °C’de tutulacaktır. Dış ortam sıcaklığı 35 °C’dir. Duvar, tavan ve taban 100 mm kalınlığında poliüretan panelden (k = 0,022 W/m·K) yapılacaktır. Odaya günde ${V.mu} kg et ürünü ${V.tg} °C sıcaklıkta girmekte ve 20 saatte oda sıcaklığına kadar dondurulmaktadır. Ürün için donma noktası −1 °C, donma gizli ısısı 250 kJ/kg, donma üstü özgül ısı 3,6 kJ/kg·K, donma altı özgül ısı 1,9 kJ/kg·K’dir. Günlük hava değişimi 8, iç kazançlar 800 W, emniyet payı %10’dur. Kompresör günde 18 saat çalışmaktadır.`,
fig:(V,T)=>ykB(T,180,30,240,100,`${V.ti} °C`)+T(470,85,'35 °C','start',1)+yAr(100,80,180,80)+T(90,70,`${V.mu} kg/gün`,'end')+T(90,92,`${V.tg} °C`,'end')+T(300,148,`${V.L} m × ${V.W} m × 3 m`,'middle'),
giv:V=>[['Oda','L × W × H',`${V.L} × ${V.W} × 3`,'m'],['Oda sıcaklığı','T_oda',V.ti,'°C'],['Ürün','ṁ; T_g',`${V.mu} kg/gün; ${V.tg} °C`,''],['Ürün özellikleri','c₁; h_f; c₂','3,6; 250; 1,9','kJ/kg·K; kJ/kg']],
parts:(()=>{const S=V=>TC('sogukoda',{L:V.L,W:V.W,H:3,ti:V.ti,to:35,dk:100,kk:0.022,mu:V.mu,tg:V.tg,cp1:3.6,tf:-1,hf:250,cp2:1.9,sl:20,ach:8,ic:800,cs:18,sf:10});return [
{p:25,q:'Panellerin toplam ısı geçiş katsayısını ve iletimle günlük ısı kazancını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KP(r,'Panel U','Panel U değeri'),KP(r,'Duvar','İletim yükü')]}},a:['Panel U değeri','İletim yükü']},
{p:40,q:'Ürünün dondurulması için günlük ısı yükünü (donma üstü soğutma, donma ve donma altı soğutma) ve hava değişimi yükünü bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2,4),kpis:[KP(r,'Ürün soğutma','Ürün yükü'),KP(r,'Hava değişimi','Hava değişimi yükü')]}},a:['Ürün yükü','Hava değişimi yükü'],txt:'Ürün yükünün büyük kısmı donma gizli ısısından gelir.'},
{p:35,q:'Toplam günlük yükü ve gerekli evaporatör kapasitesini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4),kpis:[KP(r,'Toplam günlük','Toplam günlük yük'),MP(r,'Evaporatör kapasitesi')]}},a:['Toplam günlük yük','Evaporatör kapasitesi']}]})()});

/* ===== ENERJİ SİSTEMLERİNDE SÜRDÜRÜLEBİLİRLİK ===== */

/* 5) Kömür santralinin yakıt tüketimi ve emisyonları */
ytu('yakitemisyon',{t:'Kömürlü termik santralin yakıt tüketimi, CO₂ ve SO₂ emisyonu',sure:30,figH:160,base:{H:4},
dig:{cols:[['C','Karbon [%]',[62,58,70,65,55,68,60,72,64,57]],['S','Kükürt [%]',[1.5,2.5,0.8,1.2,3,1,2,0.6,1.8,2.8]],['HV','HHV [kJ/kg]',[24000,21000,28000,25500,19500,27000,22500,29000,25000,20500]],['P','Net güç [MW]',[300,450,600,210,150,660,330,500,400,250]],['eta','Verim [%]',[36,34,40,37,33,39,35,41,38,34]]]},
qf:V=>`Net elektrik gücü ${V.P} MW olan bir kömürlü termik santral yılda 7500 saat tam güçte çalışmaktadır. Santralin ısıl verimi %${V.eta}’dir. Yakılan kömürün kütlece bileşimi %${num_(V.C)} karbon, %${V.H} hidrojen ve %${num_(V.S)} kükürttür; üst ısıl değeri ${V.HV} kJ/kg’dır. Yanmanın tam olduğu kabul edilecektir.`,
fig:(V,T)=>fBox(T,200,50,220,60,'Kazan + türbin')+yAr(80,80,200,80)+T(70,75,'kömür','end',1)+yAr(420,80,540,80)+T(550,75,`${V.P} MW`,'start',1)+yAr(310,50,310,10,'var(--mut)')+T(330,20,'baca: CO₂, SO₂, H₂O','start')+T(310,135,`η = %${V.eta} · 7500 h/yıl`,'middle'),
giv:V=>[['Net güç','Ẇ_e',V.P,'MW'],['Verim','η',`%${V.eta}`,''],['Bileşim','C; H; S',`%${num_(V.C)}; %${V.H}; %${num_(V.S)}`,''],['Üst ısıl değer','HHV',V.HV,'kJ/kg'],['Çalışma','',7500,'h/yıl']],
parts:(()=>{const S=V=>TC('yakitemisyon',{fu:'Özel bileşim',C:V.C,H:V.H,S:V.S,HV:V.HV,md:'Santral (güç → yakıt)',P:V.P,eta:V.eta,h:7500});return [
{p:25,q:'Santralin ısıl gücünü ve kömür debisini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KP(r,'Isıl güç'),KP(r,'Yakıt debisi','Kömür debisi')]}},a:['Isıl güç (yakıt girişi)','Kömür debisi']},
{p:45,q:'Yıllık kömür tüketimini, yıllık CO₂ ve SO₂ emisyonlarını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2,5),kpis:[KP(r,'Yıllık yakıt','Yıllık kömür'),KP(r,'CO₂ emisyonu'),KP(r,'SO₂ emisyonu')]}},a:['Yıllık kömür','CO₂ emisyonu','SO₂ emisyonu']},
{p:30,q:'Üretilen her kWh elektrik için salınan CO₂ miktarını bulunuz. SO₂ emisyonunu azaltmak için iki yöntem yazınız.',calc:V=>{const r=S(V);return {steps:r.steps.slice(6,7),kpis:[MP(r,'Birim elektrik başına CO₂'),KP(r,'Isı başına CO₂')]}},a:['Birim elektrik başına CO₂','Isı başına CO₂'],txt:'SO₂ için düşük kükürtlü kömür kullanmak ve baca gazını kireçtaşıyla yıkamak (baca gazı desülfürizasyonu) en yaygın yöntemlerdir.'}]})()});

/* 6) Fuel-oil santralinden doğal gaz kombine çevrime geçiş */
ytu('yakitemisyon',{t:'Fuel-oil santralinin doğal gaz kombine çevrime dönüştürülmesinin emisyona etkisi',sure:30,figH:140,base:{},
dig:{cols:[['P','Net güç [MW]',[200,300,400,250,500,350,150,450,600,280]],['eta','Fuel-oil verimi [%]',[35,36,38,34,37,33,36,39,38,35]],['eta2','Kombine verim [%]',[55,57,58,54,60,56,55,59,61,57]],['h','Çalışma [h/yıl]',[6000,7000,6500,7500,8000,6800,7200,6000,7800,7000]]]},
qf:V=>`Net elektrik gücü ${V.P} MW olan bir santralde kalıntı yağ (fuel-oil; kütlece %85,6 C, %9,7 H, %2,3 S, HHV = 42 500 kJ/kg) yakılmaktadır. Santralin verimi %${V.eta}’dir ve yılda ${V.h} saat tam güçte çalışmaktadır. Santralin aynı net güçte, %${V.eta2} verimli bir doğal gaz kombine çevrim santraline dönüştürülmesi düşünülmektedir (doğal gaz metan kabul edilecek, HHV = 55 530 kJ/kg).`,
fig:(V,T)=>fBox(T,40,40,230,60,`Fuel-oil · η = %${V.eta}`)+fBox(T,370,40,230,60,`Doğal gaz · η = %${V.eta2}`,'var(--hot)')+yAr(275,70,365,70)+T(320,125,`${V.P} MW · ${V.h} h/yıl`,'middle'),
giv:V=>[['Net güç','Ẇ_e',V.P,'MW'],['Mevcut verim','η₁',`%${V.eta}`,''],['Kombine çevrim verimi','η₂',`%${V.eta2}`,''],['Çalışma','',V.h,'h/yıl']],
parts:(()=>{const S1=V=>TC('yakitemisyon',{fu:'Kalıntı yağ / fuel-oil (%85,6 C · %9,7 H · %2,3 S)',md:'Santral (güç → yakıt)',P:V.P,eta:V.eta,h:V.h}),S2=V=>TC('yakitemisyon',{fu:'Metan (CH₄)',md:'Santral (güç → yakıt)',P:V.P,eta:V.eta2,h:V.h});return [
{p:35,q:'Mevcut santralin yıllık yakıt tüketimini, CO₂ ve SO₂ emisyonlarını bulunuz.',calc:V=>{const r=S1(V);return {steps:r.steps.slice(1,5),kpis:[KP(r,'Yıllık yakıt'),KP(r,'CO₂ emisyonu','CO₂ (fuel-oil)'),KP(r,'SO₂ emisyonu','SO₂ (fuel-oil)')]}},a:['Yıllık yakıt tüketimi','CO₂ (fuel-oil)','SO₂ (fuel-oil)']},
{p:35,q:'Dönüşümden sonra yıllık doğal gaz tüketimini ve CO₂ emisyonunu bulunuz.',calc:V=>{const r=S2(V);return {steps:r.steps.slice(1,4),kpis:[KP(r,'Yıllık yakıt','Yıllık doğal gaz'),KP(r,'CO₂ emisyonu','CO₂ (doğal gaz)')]}},a:['Yıllık doğal gaz','CO₂ (doğal gaz)']},
{p:30,q:'Dönüşümle yıllık CO₂ emisyonundaki azalmayı ton ve yüzde olarak bulunuz. Azalmanın iki nedenini açıklayınız.',calc:V=>{const a=S1(V),b=S2(V),c1=KP(a,'CO₂ emisyonu')[1],c2=KP(b,'CO₂ emisyonu')[1],d=c1-c2;return {steps:[`Birim elektrik başına: fuel-oil ${fmt(a.main[1],3)} ; doğal gaz ${fmt(b.main[1],3)} kg CO₂/kWh`,`Azalma = ${fmt(c1,0)} − ${fmt(c2,0)} = ${fmt(d,0)} ton/yıl → %${fmt(100*d/c1,1)}`],kpis:[['CO₂ azalması',d,'ton/yıl',0],['Azalma oranı',100*d/c1,'%',1]]}},a:['CO₂ azalması','Azalma oranı'],txt:'Metanın hidrojen oranı yüksek olduğundan ısı başına daha az CO₂ çıkar; ayrıca kombine çevrimin verimi yüksek olduğundan aynı elektrik için daha az yakıt yakılır. Doğal gaz kükürt içermediği için SO₂ emisyonu da ortadan kalkar.'}]})()});

/* 7) Nükleer santralin yıllık yakıt ihtiyacı */
ytu('nukleer',{t:'Basınçlı su reaktörlü nükleer santralin yıllık uranyum ihtiyacı',sure:25,figH:140,base:{},
dig:{cols:[['P','Net güç [MW]',[1200,2400,1000,3600,1400,4800,1100,2200,1600,3000]],['eta','Isıl verim [%]',[33,34,32,35,33,36,32,34,35,33]],['kf','Kapasite faktörü [%]',[85,90,82,88,92,86,80,91,87,89]],['zen','Zenginleştirme [%]',[4,3.5,4.5,3,5,4,3.8,4.2,3.2,4.8]]]},
qf:V=>`Net elektrik gücü ${V.P} MW olan basınçlı su reaktörlü bir nükleer santralin ısıl verimi %${V.eta}, yıllık kapasite faktörü %${V.kf}’dir. Reaktörde U-235 oranı %${num_(V.zen)}’e zenginleştirilmiş uranyum kullanılmaktadır. 1 kg U-235’in fisyonuyla 6,73 × 10¹⁰ kJ ısı açığa çıktığı kabul edilecektir. Karşılaştırma için kömür saf karbon (HHV = 32 800 kJ/kg) alınacaktır.`,
fig:(V,T)=>fBox(T,40,40,170,60,'Reaktör (PWR)','var(--hot)')+fBox(T,260,40,140,60,'Buhar üretici')+fBox(T,450,40,150,60,'Türbin + jen.')+yAr(210,70,260,70)+yAr(400,70,450,70)+T(320,130,`${V.P} MW · η = %${V.eta} · KF = %${V.kf}`,'middle'),
giv:V=>[['Net güç','Ẇ_e',V.P,'MW'],['Isıl verim','η',`%${V.eta}`,''],['Kapasite faktörü','KF',`%${V.kf}`,''],['Zenginleştirme','',`%${num_(V.zen)}`,'U-235']],
parts:(()=>{const S=V=>TC('nukleer',{P:V.P,eta:V.eta,kf:V.kf,zen:V.zen,ef:6.73e10,HVk:32800,Ck:100});return [
{p:30,q:'Santralin yıllık elektrik üretimini ve reaktörün ısıl gücünü bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KP(r,'Yıllık elektrik'),KP(r,'Isıl güç')]}},a:['Yıllık elektrik üretimi','Isıl güç']},
{p:35,q:'Yılda fisyona uğrayan U-235 kütlesini ve gereken zenginleştirilmiş uranyum miktarını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2,4),kpis:[MP(r,'U-235 (yıllık)'),KP(r,'Gereken zenginleştirilmiş','Zenginleştirilmiş uranyum')]}},a:['U-235 (yıllık)','Zenginleştirilmiş uranyum']},
{p:35,q:'Aynı ısıyı kömürle elde etmek için yılda ne kadar kömür yakılması gerektiğini ve bu durumda salınacak CO₂ miktarını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4),kpis:[KP(r,'Aynı ısı için kömür','Eşdeğer kömür'),KP(r,'Önlenen CO₂')]}},a:['Eşdeğer kömür','Önlenen CO₂ (kömüre göre)'],txt:'Nükleer santral işletmede CO₂ salmaz; buna karşılık radyoaktif atık ve güvenlik sorunları vardır.'}]})()});

/* 8) Hayvancılık işletmesinde biyogaz */
ytu('biyogaz',{t:'Hayvancılık işletmesinin gübresinden biyogaz ve elektrik üretimi',sure:25,figH:140,base:{},
dig:{cols:[['tur','Hayvan türü',['Büyükbaş','Büyükbaş','Koyun-keçi','Tavuk','Büyükbaş','Koyun-keçi','Tavuk','Büyükbaş','Koyun-keçi','Büyükbaş']],['N','Hayvan sayısı',[150,300,800,20000,500,1200,40000,250,600,400]],['W','Ortalama ağırlık [kg]',[550,500,60,2,600,55,2.2,450,65,520]],['okm','Organik kuru madde [%]',[8,9,20,22,7,18,25,10,21,8.5]]]},
qf:V=>`Bir hayvancılık işletmesinde ortalama canlı ağırlığı ${num_(V.W)} kg olan ${V.N} adet ${V.tur==='Büyükbaş'?'büyükbaş hayvan':V.tur==='Tavuk'?'tavuk':'koyun-keçi'} bulunmaktadır. Günlük yaş gübre miktarı canlı ağırlığın ${V.tur==='Büyükbaş'?'%5,5':V.tur==='Tavuk'?'%3,5':'%4,5'}’i, yaş gübrenin organik kuru madde oranı %${num_(V.okm)}’dir. Gübre bir biyogaz tesisinde değerlendirilecektir. Organik kuru maddenin biyogaz verimi için hayvan türüne göre tipik değer, biyogazın metan oranı için %60 ve elektrik eşdeğeri için 4,7 kWh/m³ alınacaktır.`,
fig:(V,T)=>yAr(60,70,170,70)+T(55,65,'gübre','end',1)+fBox(T,170,35,190,70,'Çürütücü (anaerobik)')+yAr(360,70,440,70)+fBox(T,440,40,170,60,'Motor-jeneratör','var(--hot)')+T(320,130,`${V.N} hayvan · ${num_(V.W)} kg`,'middle'),
giv:V=>[['Hayvan','',V.tur,''],['Sayı','N',V.N,''],['Canlı ağırlık','W',num_(V.W),'kg'],['Organik kuru madde','',`%${num_(V.okm)}`,'']],
parts:(()=>{const S=V=>TC('biyogaz',{md:'Hayvan gübresi',tur:V.tur,N:V.N,W:V.W,go:'',okm:V.okm,Yg:'',mo:60,ke:4.7});return [
{p:30,q:'Günlük yaş gübre ve organik kuru madde miktarlarını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,2),kpis:[KP(r,'Günlük yaş gübre'),KP(r,'Organik kuru madde')]}},a:['Günlük yaş gübre','Organik kuru madde']},
{p:35,q:'Günlük biyogaz ve metan üretimini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(2,4),kpis:[MP(r,'Günlük biyogaz'),KP(r,'Günlük metan')]}},a:['Günlük biyogaz','Günlük metan']},
{p:35,q:'Biyogazın günlük elektrik eşdeğerini, ortalama elektrik gücünü ve yıllık elektrik üretimini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4),kpis:[KP(r,'Günlük elektrik'),KP(r,'Ortalama elektrik','Ortalama güç'),KP(r,'Yıllık elektrik')]}},a:['Günlük elektrik eşdeğeri','Ortalama güç','Yıllık elektrik'],txt:'Gübrenin açıkta çürümesi yerine biyogaz tesisinde değerlendirilmesi, metanın atmosfere salınmasını da önler.'}]})()});

/* 9) Buswell eşitliğiyle teorik metan verimi */
ytu('biyogaz',{t:'Buswell eşitliğiyle organik maddenin teorik metan verimi',sure:20,figH:110,base:{},
dig:{cols:[['ad','Madde',['Glikoz','Selüloz','Stearik asit','Asetik asit','Etanol','Bütirik asit','Propiyonik asit','Palmitik asit','Bakteri hücre kütlesi','Valerik asit']],['c','c',[6,6,18,2,2,4,3,16,5,5]],['hh','h',[12,10,36,4,6,8,6,32,7,10]],['o','o',[6,5,2,2,1,2,2,2,2,2]],['n','n',[0,0,0,0,0,0,0,0,1,0]]]},
qf:V=>`Bir biyogaz tesisinde, elementel formülü ${bForm(V)} olan ${V.ad.toLocaleLowerCase('tr')} oksijensiz ortamda bakteriler tarafından parçalanmaktadır. Maddenin tamamının biyogaza dönüştüğü kabul edilecektir (0 °C ve 1 atm’de 1 mol gaz = 22,414 L).`,
fig:(V,T)=>T(320,45,`${bForm(V)} + y H₂O → x CH₄ + (c − x) CO₂${V.n?' + n NH₃':''}`,'middle',1)+T(320,85,`${V.ad}`,'middle'),
giv:V=>[['Madde','',V.ad,''],['Formül','',bForm(V),'']],
parts:(()=>{const S=V=>TC('biyogaz',{md:'Buswell eşitliği',c:V.c,hh:V.hh,o:V.o,n:V.n,s:0});return [
{p:40,q:'Buswell eşitliğini yazarak CH₄, CO₂ ve tepkimeye giren suyun mol sayılarını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,4),kpis:[KP(r,'CH₄ katsayısı'),KP(r,'CO₂ katsayısı'),KP(r,'Gereken su')]}},a:['CH₄ katsayısı, x','CO₂ katsayısı, c − x','Gereken su, y']},
{p:30,q:'Biyogazdaki metan oranını bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(6),kpis:[KP(r,'Biyogazda metan')]}},a:['Biyogazda metan oranı']},
{p:30,q:'Maddenin kilogramı başına teorik metan ve toplam biyogaz verimini bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(4,6),kpis:[MP(r,'Teorik metan verimi'),KP(r,'Toplam biyogaz')]}},a:['Teorik metan verimi','Toplam biyogaz verimi']}]})()});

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
v:{D2:220,b2:14,be2:22,n:2900,Q:70,sf:.8,eh:85,et:74,rho:998},a:['Çevresel hız, u₂','Teorik (sonsuz kanat) H_th∞','Mil gücü']}]);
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

/* ---------- 1. sınıf dersleri: çözümlü örnekler (cevaplar hesap motorundan üretilir) ----------
   ornek3.js'ten sonra yüklenir; mevcut örneklerin sırası ve adresleri değişmez. ex2Add ornek2.js'te tanımlıdır. */

/* Matematik ve Lineer Cebir */
ex2Add('linsis',[
{t:'Üç malzemeli karışım probleminde doğrusal sistem',q:'Bir dökümhane üç hurda türünü karıştırarak alaşım hazırlıyor. Bilinmeyen miktarlar x₁, x₂ ve x₃ (ton) için denklemler: x₁ + 2x₂ + x₃ = 9, 2x₁ − x₂ + 3x₃ = 8 ve 3x₁ + x₂ − x₃ = 3. Katsayı matrisinin determinantını ve rankını bul, sistemi çöz.',
v:{A:'1 2 1; 2 -1 3; 3 1 -1',b:'9; 8; 3'},a:['Determinant','rank(A)','x1','x2','x3']}]);
ex2Add('ozdeger',[
{t:'Simetrik rijitlik matrisinin özdeğerleri',q:'İki serbestlik dereceli bir sistemin indirgenmiş matrisi A = [6 −2; −2 3] olarak veriliyor. Özdeğerleri bul; izin ve determinantın özdeğerlerin toplamı ve çarpımına eşit olduğunu test et.',
v:{A:'6 -2; -2 3'},a:['İz (Σλ)','Determinant (Πλ)','Simetrik mi?']}]);
ex2Add('fonk',[
{t:'Kübik fonksiyonun teğet eğimi ve mutlak ekstremumları',q:'f(x) = 2x³ − 9x² + 12x − 1 fonksiyonu veriliyor. x₀ = 3 noktasında teğetin eğimini ve ikinci türevi hesapla; [0, 3] aralığındaki mutlak maksimum ve minimum değerleri ile yerlerini bul.',
v:{fx:'2*x^3 - 9*x^2 + 12*x - 1',x0:3,a:0,b:3},a:['f(x₀)','f″(x₀)','Mutlak maksimum (aralıkta)','Mutlak minimum (aralıkta)']}]);
ex2Add('intuyg',[
{t:'İki eğri arasındaki alan ve dönel cisim hacmi',q:'y = 2x ve y = x² eğrileri arasında kalan bölge x = 0 ile x = 2 arasında tanımlanıyor. Bölgenin alanını ve x ekseni etrafında döndürülmesiyle oluşan cismin hacmini hesapla.',
v:{fx:'2*x',gx:'x^2',a:0,b:2,ek:'x ekseni'},a:['Eğriler arası alan, A']}]);
ex2Add('cokdeg',[
{t:'Sıcaklık alanında yönlü türev',q:'Bir levha üzerindeki sıcaklık dağılımı T(x, y) = x²·y − 2x·y² + 3y fonksiyonuyla veriliyor. P(2, 1) noktasında u = (1, 1) doğrultusundaki yönlü türevi, gradyanın bileşenlerini ve en hızlı artış oranını hesapla.',
v:{fx:'x^2*y - 2*x*y^2 + 3*y',p:'2 1',u:'1 1'},a:['f(P)','∂f/∂x','∂f/∂y','|∇f| (en büyük yönlü türev)']}]);
ex2Add('vkume',[
{t:'Vektör kümesinin doğrusal bağımsızlığı',q:'ℝ⁴’te v₁ = (1, 0, 2, 1), v₂ = (0, 1, 1, −1), v₃ = (2, 1, 5, 1) vektörleri veriliyor. Kümenin rankını ve sıfır uzayının boyutunu bul; w = (1, 1, 3, 0) vektörünün bu kümenin germesinde olup olmadığını belirle.',
v:{V:'1 0 2 1; 0 1 1 -1; 2 1 5 1',w:'1 1 3 0'},a:['Vektör sayısı','Sıfır uzayının boyutu','w kümenin germesinde mi?']}]);
ex2Add('taylor',[
{t:'ln(1 + x) için Taylor yaklaşımı ve hata',q:'f(x) = ln(1 + x) fonksiyonunun a = 0 etrafında 3. dereceden Taylor polinomunu kullanarak ln(1,2) değerini yaklaşık hesapla. Gerçek değerle arasındaki hatayı ve bir sonraki terimin büyüklüğünü karşılaştır.',
v:{fx:'ln(1+x)',a:0,n:3,x1:.2},a:['f(0,2) (gerçek)','Gerçek hata |f − Pₙ|','Sonraki terim (kalan tahmini)']}]);

/* Fizik */
ex2Add('egikatis',[
{t:'Yüksek bir platformdan eğik atış',q:'Bir top 12 m yüksekliğindeki bir platformdan yatayla 30° açı yaparak 18 m/s hızla atılıyor. Hava direncini ihmal ederek uçuş süresini, menzili, yerden en büyük yüksekliği ve yere çarpma hızını hesapla.',
v:{v0:18,th:30,h0:12,g:9.81},a:['Uçuş süresi, T','Maksimum yükseklik','Çarpma hızı']}]);
ex2Add('carpisma',[
{t:'İki vagonun çarpışması',q:'Kütlesi 1200 kg olan bir vagon 4 m/s hızla, aynı doğrultuda 1 m/s hızla giden 1800 kg’lık başka bir vagona arkadan çarpıyor. Sekme katsayısı 0,4. Çarpışma sonrası hızları, kinetik enerji kaybını ve ilk vagona etkiyen impulsu bul.',
v:{m1:1200,v1:4,m2:1800,v2:1,e:.4},a:['v₁′','v₂′','Kinetik enerji kaybı','1. cisme etkiyen impuls']}]);
ex2Add('rcdevre',[
{t:'Kondansatörün direnç üzerinden boşalması',q:'12 V’a kadar dolmuş 470 µF’lık bir kondansatör 22 kΩ’luk bir direnç üzerinden boşalıyor. Zaman sabitini, 15 s sonraki kondansatör gerilimini, akımı ve kondansatörde kalan enerjiyi hesapla.',
v:{mod:'Deşarj',R:22,C:470,V:12,t:15},a:['Zaman sabiti, τ = RC','Akım, i','Depolanan enerji']}]);
ex2Add('vektor',[
{t:'İki kuvvet vektörü arasındaki açı ve paralelkenar alanı',q:'A = (2, 3, −1) ve B = (1, −2, 4) vektörleri veriliyor. İki vektör arasındaki açıyı, skaler çarpımı, A’nın B üzerindeki izdüşümünü ve iki vektörün oluşturduğu paralelkenarın alanını hesapla.',
v:{A:'2 3 -1',B:'1 -2 4',C:''},a:['A·B','A’nın B üzerindeki izdüşümü','|A×B| (paralelkenar alanı)']}]);
ex2Add('bhh',[
{t:'Basit sarkacın periyodu ve en büyük hızı',q:'Boyu 1,2 m olan ipe asılı 0,3 kg’lık bir kütle 8° genlikle salınıyor. Küçük açı yaklaşımıyla periyodu, frekansı, en büyük hızı ve toplam mekanik enerjiyi hesapla.',
v:{tip:'Basit sarkaç',m:.3,L:1.2,A:8,g:9.81},a:['Frekans, f','En büyük hız','Toplam mekanik enerji']},
{t:'Yay-kütle sisteminde enerji ve ivme',q:'Yay sabiti 450 N/m olan bir yaya bağlı 2 kg’lık blok 6 cm genlikle sürtünmesiz yatay düzlemde salınıyor. Açısal frekansı, periyodu, en büyük hızı, en büyük ivmeyi ve toplam enerjiyi hesapla.',
v:{tip:'Yay-kütle',m:2,k:450,A:.06},a:['Açısal frekans, ω','En büyük hız','En büyük ivme','Toplam mekanik enerji']}]);
ex2Add('makara',[
{t:'Masadaki blok ve asılı kütle',q:'Yatay masadaki 4 kg’lık bir blok, kütlesi 1,5 kg ve yarıçapı 8 cm olan dolu disk biçimli bir makara üzerinden geçen iple 2,5 kg’lık asılı bir kütleye bağlı. Masa ile blok arasındaki kinetik sürtünme katsayısı 0,15. Sistemin ivmesini, ip gerilmelerini ve asılı kütle 0,8 m düştükten sonraki hızı bul.',
v:{m1:2.5,m2:4,mu:.15,tip:'Dolu disk (I = MR²/2)',M:1.5,R:.08,h:.8,g:9.81},a:['Asılı taraftaki ip gerilmesi, T₁','Masa tarafındaki ip gerilmesi, T₂','h kadar düşüş sonrası hız']}]);
ex2Add('coulomb',[
{t:'Üç noktasal yükün elektrik alanı',q:'xy düzleminde 4 µC’luk yük (0, 0), −2 µC’luk yük (0,6 m, 0) ve 3 µC’luk yük (0, 0,5 m) noktalarında bulunuyor. P(0,3 m, 0,3 m) noktasındaki elektrik alanın büyüklüğünü ve yönünü, bu noktadaki potansiyeli ve oraya konan 2 µC’luk yüke etkiyen kuvveti hesapla.',
v:{Q:'4 0 0; -2 0,6 0; 3 0 0,5',px:.3,py:.3,q0:2},a:['E’nin yönü (+x’ten)','P’deki potansiyel, V','q₀’a etkiyen kuvvet']}]);
ex2Add('kondansator',[
{t:'Paralel bağlı kondansatörlerde yük ve enerji',q:'Kapasiteleri 2,2 µF, 4,7 µF ve 10 µF olan üç kondansatör paralel bağlanıp 24 V’luk bir kaynağa bağlanıyor. Eşdeğer kapasiteyi, kaynaktan çekilen toplam yükü ve depolanan toplam enerjiyi bul.',
v:{mod:'Paralel bağlı',C:'2.2 4.7 10',V:24},a:['Toplam yük, Q','Toplam enerji']},
{t:'Dielektrikli paralel levha kondansatör',q:'Levha alanı 200 cm² ve levha aralığı 0,5 mm olan bir paralel levha kondansatörün levhaları arasına dielektrik sabiti 4,5 olan bir malzeme yerleştiriliyor. Kondansatör 50 V’a bağlanıyor. Kapasiteyi, levhalardaki yükü ve depolanan enerjiyi hesapla.',
v:{mod:'Paralel levha',A:200,dd:.5,ka:4.5,V:50},a:['Yük, Q','Depolanan enerji','Dielektriksiz kapasite']}]);
ex2Add('manyetik',[
{t:'Manyetik alanda hareket eden yüke etkiyen kuvvet',q:'2 µC’luk bir yük v = (2·10⁵, 1·10⁵, 0) m/s hızla B = (0, 0, 0,4) T manyetik alanı içinde hareket ediyor; elektrik alan yok. Lorentz kuvvetinin büyüklüğünü ve bileşenlerini hesapla.',
v:{mod:'Hareketli yük (Lorentz)',q:2,vv:'2e5 1e5 0',B:'0 0 0,4',E:'0 0 0'},a:['Manyetik kuvvet |qv×B|']}]);

/* Genel Kimya */
ex2Add('idealgaz',[
{t:'Tüpteki azotun basıncı',q:'İç hacmi 40 L olan çelik bir tüpte 20 °C’de 1,2 kg azot (N₂, M = 28,01 g/mol) bulunuyor. Azotu ideal gaz kabul ederek tüpteki basıncı ve gazın yoğunluğunu hesapla.',
v:{bil:'Basınç, P',V:40,T:20,n:1200/28.01,M:28.01},a:['Yoğunluk','Madde miktarı']},
{t:'Balondaki helyumun hacmi',q:'Bir hava balonuna 0 °C ve 101,325 kPa şartlarında 3,5 mol helyum (M = 4,003 g/mol) dolduruluyor. Gazın hacmini, kütlesini ve yoğunluğunu bul; aynı balonun 35 °C’de hacminin ne olacağını yorumla.',
v:{bil:'Hacim, V',P:101.325,T:0,n:3.5,M:4.003},a:['Kütle','Yoğunluk'],n:'Basınç sabitken hacim mutlak sıcaklıkla doğru orantılıdır; 35 °C’de hacim 308,15/273,15 ≈ 1,13 katına çıkar.'}]);
ex2Add('yanma',[
{t:'Propanın hava fazlalığıyla yanması',q:'Propan (C₃H₈) %15 hava fazlalığıyla 101,325 kPa’da tam yakılıyor. Stokiyometrik ve gerçek hava-yakıt oranlarını, kuru egzozdaki CO₂ ve O₂ yüzdelerini ve egzozun çiğ noktası sıcaklığını hesapla.',
v:{yk:'Propan (C₃H₈)',x:3,y:8,z:0,ex:15,P:101.325},a:['Stokiyometrik hava-yakıt oranı','Egzozda CO₂ (kuru bazda)','Egzozda O₂ (kuru bazda)','Çiğ noktası sıcaklığı']}]);
ex2Add('molkutle',[
{t:'Kapalı kaptaki metan miktarı',q:'Bir kapta 25 °C ve 1,5 atm basınçta 8 g metan (CH₄) bulunuyor. Metanın mol kütlesini, mol sayısını, molekül sayısını ve bu şartlardaki gaz hacmini hesapla.',
v:{mod:'Mol kütlesi ve gaz',f:'CH4',m:8,T:25,P:1.5,Pu:'atm'},a:['Mol sayısı, n','Tanecik (molekül) sayısı','Gaz hacmi (bu T, P’de)']}]);
ex2Add('cozelti',[
{t:'Sülfürik asit çözeltisinin seyreltilmesi',q:'Laboratuvarda 6 M’lık stok sülfürik asit çözeltisinden 40 mL alınıp saf suyla 600 mL’ye tamamlanıyor. Yeni çözeltinin molaritesini ve eklenecek su miktarını hesapla.',
v:{mod:'Seyreltme',f:'H2SO4',M1:6,V1:40,V2:600},a:['Eklenecek su','Seyreltme oranı']},
{t:'Asetik asit çözeltisinin pH değeri',q:'0,05 M’lık asetik asit çözeltisinde asitlik sabiti Ka = 1,8·10⁻⁵. Çözeltideki H⁺ derişimini, pH değerini ve iyonlaşma yüzdesini hesapla.',
v:{mod:'pH: zayıf asit',c:.05,nH:1,Ka:1.8e-5},a:['[H₃O⁺]','İyonlaşma yüzdesi']}]);

/* Statik */
ex2Add('kafes',[
{t:'Çatı makasında çubuk kuvvetleri',q:'Düğümleri (0, 0), (2, 0), (4, 0), (6, 0), (2, 2) ve (4, 2) m olan bir çatı makasında çubuklar 1-2, 2-3, 3-4, 1-5, 2-5, 3-5, 3-6, 5-6 ve 4-6. Düğüm 1 sabit mafsal, düğüm 4 kayar mesnet. Düğüm 5 ve 6’ya 12’şer kN düşey yük etki ediyor. Mesnet tepkilerini ve en büyük çubuk kuvvetini bul.',
v:{nd:'0 0; 2 0; 4 0; 6 0; 2 2; 4 2',el:'1-2; 2-3; 3-4; 1-5; 2-5; 3-5; 3-6; 5-6; 4-6',ms:'1:xy; 4:y',yk:'5: 0 -12; 6: 0 -12'},a:['Düğüm 1 tepkisi R_y','Düğüm 4 tepkisi R_y']}]);
ex2Add('bileske',[
{t:'Kirişe etkiyen üç kuvvetin bileşkesi',q:'Bir kirişe 2000 N’luk kuvvet (0, 0) noktasında 60° açıyla, 3000 N’luk kuvvet (3 m, 0) noktasında 270° (düşey aşağı) yönünde ve 1500 N’luk kuvvet (5 m, 0) noktasında 150° açıyla etki ediyor; ayrıca saat yönünde 2000 N·m’lik bir kuvvet çifti var. Bileşke kuvveti, yönünü ve O noktasına göre momenti bul.',
v:{fs:'2000 60 0 0; 3000 270 3 0; 1500 150 5 0',M0:-2000,xo:0,yo:0},a:['R_x','R_y','Yön (+x’ten)','Noktaya göre moment, M_O']}]);
ex2Add('surtunme',[
{t:'Eğik düzlemde sandığı yukarı çekme',q:'40 kg’lık bir sandık 30° eğimli bir rampada duruyor; statik sürtünme katsayısı 0,4, kinetik sürtünme katsayısı 0,3. Sandık, düzlemle 15° açı yapan 380 N’luk bir kuvvetle çekiliyor. Sandığın hareket edip etmediğini belirle; ivmeyi, normal kuvveti ve sürtünme kuvvetini hesapla.',
v:{m:40,th:30,ms:.4,mk:.3,P:380,al:15},a:['İvme (yukarı +)','Normal kuvvet, N','Sürtünme kuvveti (yukarı +)','Yukarı itmek için gereken P']}]);
ex2Add('kuvvet3b',[
{t:'Kuvvet sisteminin bir noktaya indirgenmesi',q:'Bir makine parçasına (0,2; 0; 0) m noktasında F₁ = (0, 0, −500) N, (0; 0,3; 0) m noktasında F₂ = (300, 0, 0) N ve (0,2; 0,3; 0,1) m noktasında F₃ = (0, −200, 0) N kuvvetleri etki ediyor. Sistemi O noktasında bir kuvvet ve bir momente indirge; bileşke kuvvetle moment arasındaki açıyı ve burgu momentini bul.',
v:{Fs:'0 0 -500 0,2 0 0; 300 0 0 0 0,3 0; 0 -200 0 0,2 0,3 0,1',Ms:'',O:'0 0 0'},a:['Bileşke moment, |M_O|','R ile M_O arasındaki açı, θ','M’nin R doğrultusundaki bileşeni (burgu momenti)']}]);
ex2Add('halat',[
{t:'Direğe sarılan halatla yük tutma',q:'Bir liman işçisi, sabit bir babaya (direğe) 1,5 tur sarılmış halatla 6 kN’luk bir yükü tutmaya çalışıyor. Halat ile direk arasındaki sürtünme katsayısı 0,25. Yükün kaymaması için işçinin uygulaması gereken en küçük kuvveti ve kuvvet oranını hesapla.',
v:{T:6000,yer:'Büyük taraf (T₂)',mu:.25,be:540,r:150},a:['Oran T₂/T₁ = e^(μβ)','Sarılma açısı']}]);
ex2Add('kablo3b',[
{t:'Üç kabloyla asılı lamba',q:'12 kN ağırlığındaki bir yük A(0, 0, −5) m noktasında üç kabloyla tavana asılı. Kabloların tavandaki uçları B(−2, −3, 0), C(3, −2, 0) ve D(0, 4, 0) m. Her kablodaki çekme kuvvetini bul.',
v:{A:'0 0 -5',B:'-2 -3 0',C:'3 -2 0',D:'0 4 0',W:12,Fe:'0 0 0'},a:['T_AB','T_AC','T_AD']}]);

/* Teknik Resim */
ex2Add('olcek',[
{t:'Dişli kutusu gövdesi için ölçek seçimi',q:'Dış ölçüleri 620 × 280 × 240 mm olan bir dişli kutusu gövdesi ön, üst ve yan görünüşleriyle çizilecek. Uygun ölçeği ve kâğıt boyutunu seç; 1:5 ölçekte 450 mm’lik bir ölçünün resimde kaç mm olacağını hesapla.',
v:{L:620,B:280,Hh:240,gv:'Ön + üst + yan (3 görünüş)',sc:'1:5',Lg:450},a:['Görünüşlerin kapladığı alan (1:1)']}]);
ex2Add('puruz',[
{t:'Tornalanmış yatak yüzeyi için ilerleme seçimi',q:'Bir yatak oturma yüzeyinde Ra = 0,8 µm isteniyor. Takımın uç yarıçapı 1,2 mm ve şu anki ilerleme 0,12 mm/dev. Yüzeyin N sınıfını belirle; bu ilerlemede teorik Ra ve R_max değerlerini hesapla, istenen yüzey için önerilen ilerlemeyi bul.',
v:{Ra:.8,f:.12,r:1.2},a:['Tornalamada teorik Ra','Tornalamada teorik R_max','Bu Ra için önerilen f (r sabit)']}]);

/* ---------- Örneği olmayan araçlar için çözümlü örnekler (cevaplar hesap motorundan üretilir) ----------
   ornek4.js'ten sonra yüklenir; mevcut örneklerin sırası ve adresleri değişmez. ex2Add ornek2.js'te tanımlıdır. */

/* Akışkanlar Mekaniği */
ex2Add('kapak',[
{t:'İki farklı sıvıyı ayıran menteşeli kapak',q:'3 m yüksekliğinde ve 1,5 m genişliğinde dikdörtgen bir kapak, alt kenarından menteşeyle bağlı. Sol tarafta tabandan 2,6 m yüksekliğe kadar su (ρ = 1000 kg/m³), sağ tarafta 1,8 m yüksekliğe kadar yoğunluğu 1260 kg/m³ olan gliserin var. Her iki taraftaki hidrostatik kuvveti, etki noktalarını ve menteşeye göre net momenti hesapla.',
v:{H:3,b:1.5,r1:1000,h1:2.6,r2:1260,h2:1.8,mod:'Kuvvet ve moment'},a:['Sol kuvvet, F₁','F₁ etki noktası (tabandan)','Sol moment, M₁','Sağ kuvvet, F₂','F₂ etki noktası (tabandan)','Sağ moment, M₂']}]);
ex2Add('dirsek',[
{t:'Daralan 45° dirseği sabitleyen kuvvet',q:'Bir pompa hattında saniyede 45 kg su, iç çapı 12 cm olan borudan iç çapı 8 cm olan 45° yukarı dönen bir dirsekten geçiyor. Çıkıştaki gösterge basıncı 50 kPa, çıkış girişten 0,3 m yukarıda, dirsek ile içindeki suyun ağırlığı 120 N ve momentum düzeltme katsayısı 1,03. Giriş basıncını ve dirseği yerinde tutmak için gereken kuvvetin bileşenlerini bul.',
v:{md:45,rho:1000,D1:12,D2:8,th:45,dz:0.3,Wt:120,P2:50,bt:1.03},a:['Giriş hızı, V₁','Çıkış hızı, V₂','Giriş gösterge basıncı, P₁','Yatay bileşen, F_Rx','Düşey bileşen, F_Rz']}]);
ex2Add('akim',[
{t:'Köşe akışında süreklilik, girdap ve ivme',q:'İki boyutlu sıkıştırılamaz bir akışın hız alanı u = 3x² − 3y² ve v = −6xy (m/s) olarak veriliyor. Akışın sürekliliği sağladığını ve dönümsüz olduğunu test et; (1, 2) noktasında hız bileşenlerini, ivmeyi ve suda (ρ = 1000 kg/m³) basınç gradyanını hesapla.',
v:{mod:'Hız bileşenleri (u, v)',ue:'3*x^2 - 3*y^2',ve:'-6*x*y',x0:1,y0:2,rho:1000},a:['Hız bileşeni, u','Hız bileşeni, v','Süreklilik, ∂u/∂x + ∂v/∂y','İvme, a_x','İvme, a_y','Basınç gradyanı, ∂P/∂x','Basınç gradyanı, ∂P/∂y']}]);
ex2Add('manometre',[
{t:'Havalandırma kanalında eğik manometre okuması',q:'Bir havalandırma kanalındaki küçük basınç farkı, yoğunluğu 820 kg/m³ olan sıvıyla doldurulmuş ve yatayla 25° açı yapan eğik bir manometreyle ölçülüyor. Eğik koldaki okuma 180 mm, kanaldaki havanın yoğunluğu 1,2 kg/m³. Basınç farkını ve bunun su sütunu karşılığını bul.',
v:{tp:'Eğik manometre',rm:820,rf:1.2,Le:180,th:25,dz:0},a:['Basınç farkı','Su sütunu eşdeğeri']}]);
ex2Add('venturi',[
{t:'Orifis levhasıyla su debisinin ölçülmesi',q:'İç çapı 150 mm olan bir su borusuna delik çapı 90 mm olan bir orifis levhası takılmış. Levhanın iki yanı arasındaki basınç farkı 18 kPa, suyun yoğunluğu 998 kg/m³. Boşalma katsayısını 0,61 alarak hacimsel debiyi, boru ve delik hızlarını ve kalıcı basınç kaybını hesapla.',
v:{tp:'Orifis (C_d ≈ 0,61)',D:150,d:90,gs:'Doğrudan Δp',dp:18,rho:998},a:['Debi','Boru hızı, V₁','Boğaz hızı, V₂','β = d/D','Tahmini kalıcı basınç kaybı']}]);
ex2Add('surukleme',[
{t:'Rüzgâra maruz bayrak direği teli',q:'25 mm çaplı ve 2 m boyundaki silindirik bir tel, ekseni akışa dik olacak şekilde 30 °C sıcaklıktaki havada 12 m/s hızla esen rüzgâra maruz kalıyor. Reynolds sayısını, sürüklenme katsayısını, tele etkiyen sürüklenme kuvvetini ve bu kuvvete karşı harcanan gücü bul.',
v:{sh:'Silindir (eksen akışa dik)',D:25,L:2,fl:'Hava',T:30,V:12},a:['Reynolds sayısı','Sürüklenme katsayısı, C_d','İzdüşüm alanı','Gereken güç, F_D·V']}]);
ex2Add('sikistirilabilir',[
{t:'Ses üstü lülede alan oranından akış hali',q:'Durma sıcaklığı 500 K ve durma basıncı 800 kPa olan hava (k = 1,4; R = 287 J/kg·K), yakınsak ıraksak bir lülede çıkış alanı boğaz alanının 2,5 katı olacak şekilde ses üstü hıza genişliyor. Çıkıştaki Mach sayısını, statik sıcaklık ve basıncı, akış hızını bul; çıkışta normal şok oluşursa şok sonrası Mach sayısını ve durma basıncı kaybını hesapla.',
v:{md:'Alan oranı A/A* (ses üstü)',AA:2.5,k:1.4,R:287,T0:500,P0:800},a:['T/T₀','P/P₀','Statik sıcaklık, T','Statik basınç, P','Akış hızı, V','Şok sonrası Mach, M₂','P₀₂/P₀₁ (durma basıncı kaybı)']}]);
ex2Add('acikkanal',[
{t:'Toprak kanalda normal derinlik',q:'Taban genişliği 3 m ve şev eğimi 2 (yatay/düşey) olan yamuk kesitli bir toprak sulama kanalı 12 m³/s su taşıyor. Manning katsayısı 0,022 ve taban eğimi 0,0005. Normal derinliği, ortalama hızı, Froude sayısını ve kritik derinliği bul; akış rejimini yorumla.',
v:{ks:'Yamuk',b:3,z:2,n:0.022,S0:0.0005,hes:'Normal derinlik',Q:12},a:['Ortalama hız, V','Froude sayısı, Fr','Hidrolik yarıçap, R_h','Kritik derinlik, y_c','Özgül enerji, E']}]);
ex2Add('sinirtabaka',[
{t:'Suda çekilen levhada sınır tabaka ve sürtünme',q:'3 m boyunda ve 0,8 m genişliğindeki ince bir levha, 20 °C sıcaklıktaki durgun suda boyuna doğrultusunda 1,5 m/s hızla çekiliyor; her iki yüzü de suyla temas ediyor. Levha sonundaki Reynolds sayısını, laminerden türbülansa geçiş konumunu, 1 m’deki sınır tabaka kalınlığını ve toplam sürtünme kuvvetini hesapla.',
v:{fl:'Su',T:20,U:1.5,L:3,w:0.8,x:1,ys:2},a:['Re_L','Ortalama sürtünme katsayısı, C_f','Geçiş konumu, x_kr','x = 1 m’de δ','Re_x']}]);

/* Isı Transferi */
ex2Add('isiuretim',[
{t:'Elektrik akımı taşıyan telde merkez sıcaklığı',q:'4 mm çaplı bir ısıtıcı telde elektrik akımı nedeniyle 5·10⁷ W/m³ hacimsel ısı üretiliyor. Telin ısıl iletkenliği 18 W/m·K; tel, 25 °C sıcaklıktaki ortama 1200 W/m²·K taşınım katsayısıyla ısı veriyor. Yüzey ve merkez sıcaklıklarını, merkezden 1 mm uzaklıktaki sıcaklığı ve yüzey ısı akısını bul.',
v:{geo:'Silindir (tel)',L:2,x:1,g:5e7,k:18,bc:'Ortam sıcaklığı ve h verili',Ti:25,h:1200},a:['Yüzey sıcaklığı, T_s','Sıcaklık (x = 1 mm)','Yüzey ısı akısı, q″_s','Sıcaklık farkı, T_max − T_s']}]);
ex2Add('toplu',[
{t:'Alüminyum çubuğun havada soğuması',q:'12 mm çaplı uzun bir alüminyum alaşım çubuk (ρ = 2770 kg/m³, c_p = 875 J/kg·K, k = 177 W/m·K) fırından 200 °C sıcaklıkta çıkarılıp 20 °C sıcaklıktaki havada soğumaya bırakılıyor. Taşınım katsayısı 35 W/m²·K. Toplu kapasite yönteminin geçerli olduğunu test et; 10 dakika sonraki sıcaklığı ve çubuğun 50 °C sıcaklığa inme süresini hesapla.',
v:{sh:'Uzun silindir',D:12,rho:2770,cp:875,k:177,h:35,Ti:200,Tinf:20,t:600,Th:50},a:['Biot sayısı','Zaman sabiti, τ = 1/b','Hedefe ulaşma süresi','600 s’de aktarılan ısı']}]);
ex2Add('isinim',[
{t:'Paralel levhalar arasında ışınım kalkanı',q:'Büyük ve paralel iki levhadan biri 350 °C sıcaklıkta ve yayıcılığı 0,7; diğeri 40 °C sıcaklıkta ve yayıcılığı 0,85. Yüzey alanı 2 m². Levhalar arasındaki net ışınım ısı akışını bul; araya yayıcılığı her iki yüzde 0,08 olan iki ince kalkan yerleştirildiğinde ısı akışının yüzde kaç azaldığını hesapla.',
v:{g:'Sonsuz paralel levhalar',A1:2,T1:350,T2:40,e1:0.7,e2:0.85,N:2,e3:0.08},a:['Isı akısı','Eşdeğer ışınım katsayısı, h_ışınım','2 kalkanla ısı akışı (paralel levha)','Kalkanla azalma']}]);
ex2Add('tasinim',[
{t:'Güneş paneli yüzeyinden rüzgârla ısı kaybı',q:'1,2 m uzunluğunda ve 0,6 m genişliğindeki düz bir panelin yüzeyi 60 °C sıcaklıkta. Panel boyunca 20 °C sıcaklıktaki hava 9 m/s hızla paralel akıyor. Reynolds sayısını bul, sınır tabakanın laminer mi karışık mı olduğunu belirle; ortalama taşınım katsayısını ve panelin üst yüzünden kaybedilen ısıyı hesapla.',
v:{g:'Düz levha (paralel akış)',L:1.2,W:0.6,fl:'Hava',V:9,Ts:60,Tf:20},a:['Reynolds sayısı','Prandtl sayısı','Nusselt sayısı','Isı transferi, Q̇']}]);
ex2Add('borutasinim',[
{t:'Elektrikli ısıtılan boruda su çıkış sıcaklığı',q:'İç çapı 20 mm ve boyu 4 m olan bir boru, dış yüzüne sarılı elektrikli ısıtıcıyla 8000 W/m² sabit ısı akısında ısıtılıyor. Boruya 20 °C sıcaklıkta 0,05 kg/s su giriyor. Suyun çıkış sıcaklığını, Reynolds sayısını, taşınım katsayısını ve boru çıkışındaki yüzey sıcaklığını hesapla.',
v:{fl:'Su',D:20,L:4,m:0.05,Ti:20,bs:'Sabit ısı akısı',qs:8000,kor:'Gnielinski'},a:['Isı transferi, Q̇','Isı taşınım katsayısı, h','Reynolds sayısı, Re','Çıkışta yüzey sıcaklığı']}]);
ex2Add('dogaltasinim',[
{t:'Yalıtımsız sıcak su borusunun ısı kaybı',q:'Dış çapı 10 cm olan 5 m uzunluğundaki yatay bir sıcak su borusunun yüzeyi 90 °C sıcaklıkta; boru 15 °C sıcaklıktaki durgun havalı bir bodrumdan geçiyor. Yüzeyin yayıcılığı 0,85. Rayleigh sayısını, doğal taşınım katsayısını ve taşınımla ışınımla kaybolan toplam ısıyı hesapla.',
v:{geo:'Yatay silindir',L:0.1,w:5,Ts:90,Tinf:15,eps:0.85},a:['Isı taşınım katsayısı, h','Rayleigh sayısı, Ra','Nusselt sayısı, Nu','Işınımla kayıp, Q̇_ış','Toplam kayıp']}]);
ex2Add('tekterim',[
{t:'Fırında ısıtılan plastik çubuğun merkez sıcaklığı',q:'50 mm çaplı uzun bir plastik çubuk (k = 0,2 W/m·K, α = 1,1·10⁻⁷ m²/s) başlangıçta 20 °C sıcaklıkta; 120 °C sıcaklıktaki bir fırına konuyor ve taşınım katsayısı 40 W/m²·K. Biot ve Fourier sayılarını hesapla, tek terim yaklaşımıyla 45 dakika sonraki merkez ve yüzey sıcaklıklarını bul.',
v:{geo:'Uzun silindir',D:50,k:0.2,al:1.1e-7,Ti:20,Tinf:120,h:40,md:'Süre verili → sıcaklık',t:45},a:['Yüzey sıcaklığı, T_s','Biot sayısı, Bi','λ₁','A₁','Fourier sayısı, τ','Merkez boyutsuz sıcaklık, θ₀']}]);
ex2Add('borudemeti',[
{t:'Buharlı ısıtıcı bataryasında hava çıkış sıcaklığı',q:'Dış çapı 25 mm olan borular şaşırtmalı dizilmiş; enine adım 60 mm, boyuna adım 50 mm. Akış yönünde 20 sıra ve her sırada 10 boru var, boru boyu 1 m. Boruların içinde yoğuşan buhar yüzeyi 120 °C sıcaklıkta tutuyor; 20 °C sıcaklıktaki hava 6 m/s hızla yaklaşıyor. Ortalama sıcaklıktaki hava özellikleri ρ = 1,127 kg/m³, μ = 1,918·10⁻⁵ Pa·s, k = 0,02662 W/m·K, c_p = 1007 J/kg·K, Pr = 0,7255; yüzeyde Pr_s = 0,7073 ve girişte yoğunluk 1,204 kg/m³. En büyük hızı, Reynolds sayısını, taşınım katsayısını, havanın çıkış sıcaklığını ve ısı transferini hesapla.',
v:{dz:'Şaşırtmalı',D:25,ST:60,SL:50,NL:20,NT:10,Lb:1,V:6,Ti:20,Ts:120,rho:1.127,mu:1.918e-5,kf:0.02662,cp:1007,Pr:0.7255,Prs:0.7073,rhoi:1.204,f:'',chi:''},a:['Akışkan çıkış sıcaklığı, T_e','Isı taşınım katsayısı, h','En büyük hız, V_max','Reynolds sayısı, Re_D','Kütlesel debi, ṁ']}]);

/* Termodinamik */
ex2Add('sogutma',[
{t:'Kızdırma ve aşırı soğutmalı R-134a soğutucusu',q:'Bir soğuk odada R-134a ile çalışan buhar sıkıştırmalı soğutma çevrimi 140 kPa evaporatör ve 800 kPa kondenser basıncında çalışıyor. Kompresör girişinde 5 K kızdırma, kondenser çıkışında 3 K aşırı soğutma var; kompresörün izentropik verimi 0,82. Soğutma yükü 5 kW, oda −5 °C ve çevre 27 °C sıcaklıkta. Soğutucu akışkan debisini, kompresör gücünü, COP değerini ve ikinci yasa verimini hesapla.',
v:{gir:'Basınçlarla',Pe:140,Pc:800,sh:5,sc:3,ek:0.82,dm:'Soğutma yükü',QL:5,T0:27,TL:-5},a:['Kütlesel debi, ṁ','Kompresör gücü, Ẇ_k','Kondenserde atılan ısı, Q̇_H','Kompresör çıkış sıcaklığı, T₂','Kısılma sonrası kuruluk, x₄','İkinci yasa verimi, η_II']}]);
ex2Add('rankine',[
{t:'Ara ısıtmalı ve verimleri verilen buharlı güç santrali',q:'Bir buharlı güç santralinde buhar türbine 8 MPa ve 500 °C halinde giriyor, 1,5 MPa basınca genişledikten sonra kazanda yeniden 480 °C sıcaklığa ısıtılıyor ve 10 kPa kondenser basıncına genişliyor. Türbinin izentropik verimi 0,87, pompanınki 0,85 ve santralin net gücü 120 MW. Net işi, ısıl verimi, türbin çıkışındaki kuruluk derecesini ve buhar debisini hesapla.',
v:{Ph:8000,T3:500,Pl:10,rh:'Var',Prh:1500,Trh:480,ett:0.87,etp:0.85,Wt:120},a:['Net iş, w_net','Verilen ısı, q_giren','Türbin çıkış kuruluğu','Buhar debisi','Geri iş oranı']}]);
ex2Add('politropik',[
{t:'Karbondioksitin politropik sıkıştırılması',q:'Bir piston silindir düzeneğindeki 0,5 kg karbondioksit, 150 kPa ve 40 °C halinden 900 kPa basınca n = 1,25 üsteli politropik bir hal değişimiyle sıkıştırılıyor. Son sıcaklığı, sınır işini, ısı transferini ve entropi değişimini hesapla.',
v:{gz:'Karbondioksit (CO₂)',pr:'Politropik (n)',n:1.25,m:0.5,P1:150,T1:40,P2:900},a:['Son sıcaklık, T₂','Hacim oranı, V₂/V₁','Isı, Q','İç enerji değişimi, ΔU','Entropi değişimi, ΔS']}]);
ex2Add('akisli',[
{t:'Gaz türbininde gerçek çıkış sıcaklığı ve güç',q:'Bir gaz türbinine 1200 kPa ve 950 °C halinde saniyede 5 kg hava giriyor ve 150 kPa basınca genişliyor. Türbinin izentropik verimi %88. İzentropik ve gerçek çıkış sıcaklıklarını, türbinden alınan gücü ve entropi üretimini hesapla.',
v:{dv:'Türbin',gz:'Hava',eta:88,m:5,P1:1200,T1:950,P2:150},a:['İzentropik çıkış sıcaklığı, T₂s','Gerçek çıkış sıcaklığı, T₂','Güç','İzentropik iş','Entropi üretimi']}]);
ex2Add('kapalisis',[
{t:'Sabit basınçta ıslak buharın kızdırılması',q:'Bir piston silindir düzeneğinde 500 kPa basınçta kuruluk derecesi 0,3 olan 2 kg su var. Piston serbestçe hareket ederken suya 300 °C sıcaklıktaki bir kaynaktan ısı verilerek sıcaklığı 250 °C olana kadar ısıtılıyor. Sınır işini, ısı transferini, sistemin entropi değişimini ve toplam entropi üretimini hesapla.',
v:{fl:'Su',m:2,yol:'Sabit basınç',Tr:300,k1:'P ve x',P1:500,x1:0.3,k2:'P ve T',P2:500,T2:250},a:['Sınır işi, W_b','İç enerji değişimi, ΔU','Entropi değişimi, ΔS_sis','Toplam entropi üretimi, S_üret']}]);

/* Mukavemet */
ex2Add('bilesik',[
{t:'Eksenel kuvvet, eğilme ve burulma altındaki mil',q:'40 mm çaplı dolu bir çelik mil aynı kesitte 15 kN eksenel çekme kuvveti, 180 N·m eğilme momenti, 250 N·m burulma momenti ve 3 kN kesme kuvveti taşıyor. Eğilmenin en büyük olduğu çekme tarafındaki noktada normal ve kayma gerilmelerini, asal gerilmeleri ve akma gerilmesi 250 MPa olan malzeme için von Mises ve Tresca güvenlik katsayılarını hesapla.',
v:{Do:40,Di:0,N:15000,M:180,T:250,V:3000,pt:'Eğilmenin en büyük olduğu nokta (çekme tarafı)',Sy:250},a:['Normal gerilme, σ','Kayma gerilmesi, τ','Asal gerilme, σ₁','Asal gerilme, σ₂','Tresca eşdeğer gerilmesi','Güvenlik (von Mises)']}]);
ex2Add('burulma',[
{t:'İçi boş milde burulma açısı ve boyutlandırma',q:'Dış çapı 60 mm ve iç çapı 45 mm olan 1,5 m boyundaki bir çelik boru mil (G = 80 GPa) 2200 N·m burulma momenti iletiyor. En büyük ve en küçük kayma gerilmelerini, toplam burulma açısını bul; izin verilen kayma gerilmesi 70 MPa ise aynı çap oranıyla gereken en küçük dış çapı belirle.',
v:{D:60,d:45,L:1500,G:80,gs:'Burulma momenti',T:2200,ta:70},a:['Polar atalet momenti, J','Toplam burulma açısı','İç yüzeyde kayma gerilmesi','Gerekli dış çap (aynı d/D oranıyla)']}]);
ex2Add('isilgerilme',[
{t:'Montaj boşluklu bakır barada ısıl gerilme',q:'3 m boyunda ve 600 mm² kesitli bir bakır bara (E = 117 GPa, α = 17·10⁻⁶ 1/K), iki rijit duvar arasına bir ucunda 0,8 mm boşluk kalacak şekilde yerleştirilmiş. Bara 45 K ısındığında oluşan eksenel kuvveti ve gerilmeyi, boşluğun hangi sıcaklık artışında kapandığını ve akma dayanımı 70 MPa olan malzeme için emniyet katsayısını hesapla.',
v:{mt:'Bakır',L:3000,A:600,dT:45,gap:0.8,Sy:70},a:['Serbest uzama, αΔTL','Engellenen uzama','Eksenel kuvvet','Boşluğun kapandığı sıcaklık artışı','Akmaya karşı emniyet']}]);
ex2Add('eksenel',[
{t:'Üç malzemeli kademeli çubukta mesnet tepkisi',q:'Sol ucu ankastre üç parçalı bir çubuk; çelik parça 300 mm boy ve 200 mm² kesit (E = 200 GPa), bronz parça 250 mm ve 150 mm² (E = 105 GPa), alüminyum parça 200 mm ve 100 mm² (E = 70 GPa). Parça uçlarındaki düğümlere sırasıyla 30 kN sağa, 15 kN sola ve 10 kN sağa kuvvet etkiyor; sağ uçla duvar arasında 0,05 mm boşluk var. Sağ mesnet tepkisini, en büyük gerilmeyi ve alüminyum parçada 30° eğik kesitteki gerilmeleri hesapla.',
v:{seg:'300 200 200; 250 150 105; 200 100 70',P:'30 -15 10',sag:'Ankastre',gap:0.05,dT:0,ps:3,th:30},a:['Sağ mesnet tepkisi, R','En büyük |σ|','Eğik kesitte σ_θ (parça 3)','Eğik kesitte τ_θ (parça 3)']}]);
ex2Add('pimbag',[
{t:'Tek tesirli pimli lama bağlantısında gerilmeler',q:'40 mm genişliğinde ve 10 mm kalınlığındaki iki lama, 16 mm çaplı tek bir pimle bindirmeli olarak birleştirilmiş ve 24 kN çekme kuvveti taşıyor. Pimdeki kayma gerilmesini, lama deliğindeki ezilme gerilmesini, delikten geçen net kesitteki ve tam kesitteki normal gerilmeleri hesapla.',
v:{P:24,b:40,t:10,ts:'Tek tesirli',hes:'Gerilmeler (d bilinen)',d:16},a:['Net kesitte en büyük normal gerilme','Yatak (ezilme) gerilmesi','Tam kesitte normal gerilme']}]);

/* Makine Elemanları */
ex2Add('kaynakek',[
{t:'Eğik kuvvet taşıyan konsol kolun kaynağı',q:'150 mm yüksekliğinde ve 60 mm genişliğindeki dikdörtgen kesitli bir kol, çevresi boyunca 6 mm kalınlığında köşe kaynağıyla bir kolona bağlı. Kaynak düzleminden 250 mm uzaktaki uca, kol ekseniyle 30° açı yapan 30 kN kuvvet etkiyor. Akma dayanımı 235 MPa olan malzeme, I. kalite kaynak ve 2 emniyet katsayısı için kaynaktaki gerilmeleri ve eşdeğer gerilmeyi hesapla, bağlantının emniyetli olup olmadığını belirle.',
v:{F:30000,al:30,L:250,h:150,b:60,a:6,Re:235,kal:'I. kalite (v = 1,0)',S:2},a:['Eğilme momenti, M','Kaynak alanı, A_k','Kaynak mukavemet momenti, W_k','Toplam normal gerilme, σ⊥','Kayma gerilmesi, τ∥','Emniyet oranı, σ_em/σ_v']}]);
ex2Add('kayis',[
{t:'Düz kayışlı tahrikte kol kuvvetleri',q:'Bir elektrik motoru 960 d/dk devirle döndüğü 180 mm çaplı kasnaktan, 450 mm çaplı kasnağa düz kayışla 4 kW güç iletiyor; eksenler arası mesafe 900 mm. Sürtünme katsayısı 0,35, kayışın birim boy kütlesi 0,25 kg/m ve işletme faktörü 1,1. Sarılma açısını, kayış boyunu ve hızını, gergin ve gevşek kol kuvvetlerini ve mil yükünü hesapla.',
v:{P:4,n1:960,d1:180,d2:450,C:900,cs:1.1,tp:'Düz kayış',mu:0.35,q:0.25},a:['Küçük kasnakta sarılma açısı','Kayış boyu','Kayış hızı','Çevresel kuvvet, F_u','Gevşek kol, T₂ (toplam)','Mil yükü (yaklaşık)']}]);
ex2Add('kaymali',[
{t:'Pompa milinin kaymalı yatağında Petroff kaybı',q:'Bir pompa milinin 80 mm çaplı ve 60 mm genişliğindeki kaymalı yatağı 12 kN radyal yük taşıyor; mil 1200 d/dk ile dönüyor. Radyal boşluk 0,06 mm ve yağın dinamik viskozitesi 22 mPa·s. Ortalama yüzey basıncını, Petroff bağıntısıyla sürtünme momentini, sürtünme katsayısını, Sommerfeld sayısını ve güç kaybını hesapla.',
v:{d:80,b:60,c:0.06,n:1200,F:12000,mu:22,pem:4},a:['Ortalama yüzey basıncı, p','Çevresel hız, v','Sürtünme momenti (Petroff)','Sürtünme katsayısı, f','Sommerfeld sayısı, S']}]);
ex2Add('helisel',[
{t:'Redüktör helisel dişlisinde diş kuvvetleri',q:'Bir redüktörün giriş kademesinde normal modülü 4 mm, helis açısı 15° ve normal kavrama açısı 20° olan helisel dişli çifti var; pinyon 23, çark 71 dişli. Pinyon 980 d/dk devirle 22 kW güç iletiyor. Bölüm dairesi çaplarını, eksenler arası mesafeyi, eşdeğer diş sayısını ve teğetsel, radyal ve eksenel diş kuvvetlerini hesapla.',
v:{mn:4,z1:23,z2:71,be:15,an:20,P:22,n:980},a:['Radyal kuvvet, F_r','Eksenel kuvvet, F_a','Bölüm dairesi çapı, d₁','Eksenler arası mesafe, a','Eşdeğer diş sayısı, z_v']}]);
ex2Add('zincir',[
{t:'Konveyör tahrikinde zincir seçimi kontrolü',q:'Bir konveyör, adımı 19,05 mm olan makaralı zincirle tahrik ediliyor; küçük dişli 21, büyük dişli 53 dişli ve yaklaşık eksen mesafesi 760 mm. Küçük dişli 500 d/dk devirle 7,5 kW güç iletiyor, işletme faktörü 1,4 ve zincirin kopma yükü 31,8 kN. Zincir hızını, çift sayıya yuvarlanmış bakla sayısını, gerçek eksen mesafesini ve kopma emniyetini hesapla.',
v:{p:19.05,z1:21,z2:53,C:760,P:7.5,n:500,Fk:31.8,ks:1.4},a:['Zincir hızı, v','Bakla sayısı (çift), L_p','Gerçek eksen mesafesi','Kopma emniyeti, F_B/F_t','Hız dalgalanması (poligon)']}]);
ex2Add('kavrama',[
{t:'Çift yüzeyli kavramada gereken baskı kuvveti',q:'Dış çapı 300 mm ve iç çapı 180 mm olan iki sürtünme yüzeyli bir disk kavrama, 1200 d/dk devirde 400 N·m moment iletecek. Sürtünme katsayısı 0,25 ve balatalar yeni olduğu için basınç düzgün kabul ediliyor. Etkin sürtünme yarıçapını, gereken eksenel baskı kuvvetini, en büyük basıncı ve iletilen gücü hesapla.',
v:{Do:300,Di:180,mu:0.25,z:2,kab:'Düzgün basınç',hes:'Gereken baskı kuvveti',T:400,n:1200},a:['Sürtünme (efektif) yarıçapı, r_m','En büyük basınç, p_max','İletilen güç']}]);

/* Atölye ve Tablolar */
ex2Add('tolerans',[
{t:'Burç yuvasında H7/p6 sıkı geçmesi',q:'Bir bronz burç, 30 mm anma ölçülü bir göbek deliğine H7/p6 geçmesiyle çakılacak. Delik ve milin sınır ölçülerini bul, geçmenin türünü belirle ve en büyük ile en küçük sıkılığı hesapla.',
v:{D:30,hc:'H7',sc:'p6'},a:['Delik üst ölçü','Delik alt ölçü','Mil üst ölçü','Mil alt ölçü']}]);
ex2Add('agirlik',[
{t:'Kutu profil siparişinin ağırlığı',q:'Bir çelik konstrüksiyon için 40 × 40 mm ölçülü ve 2 mm et kalınlığında kare kutu profilden 6 m boyunda 25 adet sipariş edilecek. Kesit alanını, metre ağırlığını, bir boyun ağırlığını ve siparişin toplam ağırlığını hesapla.',
v:{mat:'Çelik (S235, C45…)',sh:'Kutu profil (kare)',a:40,t:2,L:6000,n:25},a:['Kesit alanı, A','Metre ağırlığı, q','Bir parçanın ağırlığı']}]);
ex2Add('boruolcu',[
{t:'Sch 40 boruda ortalama su hızı',q:'Bir soğutma suyu hattında DN 80 anma çaplı ASME B36.10 Sch 40 çelik boru kullanılacak ve hattan saatte 40 m³ su geçecek. Borunun dış çapını, et kalınlığını, iç çapını ve akış kesitini bul; ortalama su hızını hesapla ve 1–2,5 m/s önerilen aralıkta olup olmadığını yorumla.',
v:{std:'ASME B36.10 Sch 40',dn:'DN 80 (3")',Q:40},a:['Dış çap, D','Et kalınlığı, t','Akış kesiti, A','Ortalama hız (Q için)']}]);
ex2Add('pompayasa',[
{t:'Çark tornalamasıyla pompa noktasının kaydırılması',q:'1450 d/dk devirle çalışan bir santrifüj pompa 250 mm çark çapıyla 120 m³/h debide 32 m basma yüksekliği veriyor ve 15 kW mil gücü çekiyor. Çark 230 mm çapa tornalanırsa benzerlik yasalarıyla yeni debiyi, basma yüksekliğini ve gücü tahmin et.',
v:{Q1:120,H1:32,P1:15,n1:1450,D1:250,n2:1450,D2:230},a:['Yeni debi, Q₂','Yeni basma yüksekliği / basınç, H₂','Çap oranı, D₂/D₁']}]);
ex2Add('sikma',[
{t:'10.9 sınıfı kuru M16 cıvatanın sıkma torku',q:'Bir pres gövdesindeki M16 boyutlu ve 10.9 sınıfı cıvatalar yağlanmadan, kuru olarak (μ = 0,14) akma sınırının %90’ına kadar sıkılacak. Gerilme kesitini, montaj ön gerilmesini ve gereken sıkma torkunu hesapla.',
v:{d:'M16',cl:'10.9',mu:'0,14 (kuru)',nu:0.9},a:['Montaj ön gerilmesi, F_M','Gerilme kesiti, A_s','Akma sınırı, R_p0,2','Anahtar ağzı, s']}]);
ex2Add('flans',[
{t:'PN 25 DN 150 flanşta cıvata yükü',q:'20 bar işletme basıncındaki bir buhar hattında DN 150 anma çaplı PN 25 düz flanş ve 8.8 sınıfı cıvatalar kullanılacak. Standart tablodan cıvata sayısını ve boyutunu bul; iç basıncın flanşları ayırma kuvvetini, cıvata başına düşen yükü ve basınçtan doğan cıvata gerilmesini hesapla.',
v:{pn:'PN 25',dn:'DN 150 (6")',p:20,dc:0,cl:'8.8'},a:['Cıvata sayısı','Cıvata boyutu','Conta ortalama çapı, d_c','Basınç ayırma kuvveti, F_p','Basınçtan cıvata gerilmesi']}]);

/* Sözel dersler: konu özeti + çoktan seçmeli test + açık uçlu sınav soruları.
   İçerik ders sunularından kendi cümlelerimizle özetlenmiştir. */
/* Taşıt Sistemleri şekilleri (özgün SVG çizimler) */
const SZF=(cap,body,h=245)=>`<figure class="thfig"><svg viewBox="0 0 620 ${h}" role="img" aria-label="${cap.replace(/"/g,'')}">${body}</svg><figcaption>${cap}</figcaption></figure>`;
const sT=(x,y,s,a='middle',b)=>`<text x="${x}" y="${y}" text-anchor="${a}"${b?' font-weight="600"':''}>${s}</text>`;
const sP=(d,c='var(--co)',w=2.5,f='none',da)=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${da?` stroke-dasharray="${da}"`:''}/>`;
const sL=(x1,y1,x2,y2,c='var(--ink)',w=2,da)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${da?` stroke-dasharray="${da}"`:''}/>`;
const sC=(x,y,r,f='var(--l1)',c='var(--ink)',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
const sR=(x,y,w,h,f='var(--l1)',c='var(--co)',rx=0,sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${c}" stroke-width="${sw}"/>`;
const sAr=(x1,y1,x2,y2,c='var(--hot)',w=2.5)=>{const a=Math.atan2(y2-y1,x2-x1),h=8;return sL(x1,y1,x2,y2,c,w)+`<path d="M${x2},${y2}L${(x2-h*Math.cos(a-.45)).toFixed(1)},${(y2-h*Math.sin(a-.45)).toFixed(1)}L${(x2-h*Math.cos(a+.45)).toFixed(1)},${(y2-h*Math.sin(a+.45)).toFixed(1)}Z" fill="${c}"/>`};
/* gövde silüetleri: (x,y) sol alt köşe, genişlik 170 */
const car=(x,y,d,lab)=>`<g transform="translate(${x},${y})">${sP(d,'var(--co)',2.5,'var(--l1)')}${sC(38,0,13,'var(--ink)','var(--ink)')}${sC(132,0,13,'var(--ink)','var(--ink)')}${sC(38,0,5,'var(--l2)','var(--l2)',1)}${sC(132,0,5,'var(--l2)','var(--l2)',1)}${sT(85,32,lab,'middle',1)}</g>`;
const FIG_GOVDE=SZF('Gövde tipleri (yandan görünüş): kutu yapısı ve tavan çizgisi aracı tanımlar',
car(25,100,'M0 0V-22L18-28 48-30 64-52H112L136-30 165-26 170-12V0Z','Sedan (üç kutu)')+
car(225,100,'M0 0V-22L18-28 48-30 64-52H124L150-36 158-10V0Z','Hatchback')+
car(425,100,'M0 0V-22L18-28 48-30 64-52H160L166-30 170-8V0Z','Station wagon')+
car(25,215,'M0 0V-20L20-26 56-30 80-50H110L140-28 170-20V0Z','Coupé')+
car(225,215,'M0-4V-30L14-36 44-38 56-64H156L166-40 170-8V-4Z','SUV (yüksek gövde)')+
car(425,215,'M0 0V-22L18-28 40-30 54-56H92V-30H170V0Z','Pick-up (açık kasa)'),265);
const FIG_SASI=SZF('Şasi türleri: merdiven, omurga, uzay kafes ve monokok',
`<g transform="translate(20,20)">${sR(0,30,120,10,'var(--l1)','var(--co)')}${sR(0,90,120,10,'var(--l1)','var(--co)')}${[8,45,82,110].map(x=>sR(x,40,8,50,'var(--l2)','var(--co)')).join('')}${sP('M53 40L83 90M83 40L53 90','var(--hot)',1.8)}${sT(60,135,'Merdiven (ayrı şasi)','middle',1)}${sT(60,155,'U kirişler + traversler','middle')}</g>`+
`<g transform="translate(170,20)">${sR(10,55,100,20,'var(--l2)','var(--co)')}${[20,45,70,95].map(x=>sL(x,55,x-14,32,'var(--co)',3)+sL(x,75,x-14,98,'var(--co)',3)).join('')}${sT(60,135,'Omurga (orta tünel)','middle',1)}${sT(60,155,'kutu kiriş + yan kollar','middle')}</g>`+
`<g transform="translate(320,20)">${sP('M0 100L20 40H100L120 100ZM20 40L40 10H90L100 40M0 100L40 10M120 100L90 10M20 40L60 100L100 40M60 100V40','var(--co)',2)}${[[0,100],[20,40],[100,40],[120,100],[40,10],[90,10],[60,100],[60,40]].map(([x,y])=>sC(x,y,3.5,'var(--hot)','var(--hot)',1)).join('')}${sT(60,135,'Uzay kafes','middle',1)}${sT(60,155,'düğümlü boru/profil','middle')}</g>`+
`<g transform="translate(470,20)">${sP('M0 100V60L20 50 45 48 62 20H108L125 48 135 60V100Z','var(--co)',2.5,'var(--l1)')}${sL(62,20,55,100,'var(--hot)',2)}${sL(85,20,85,100,'var(--hot)',2)}${sL(108,20,118,100,'var(--hot)',2)}${sL(0,100,135,100,'var(--hot)',3)}${sT(68,135,'Monokok (tek parça)','middle',1)}${sT(68,155,'gövde yükü taşır','middle')}</g>`,180);
const FIG_YUK=SZF('Şasiye gelen yükler: eğilme, paralelkenara dönme (lozenging) ve burulma',
`<g transform="translate(30,40)">${sP('M0 30Q90 70 180 30','var(--co)',3)}${sP('M0 0Q90 40 180 0','var(--co)',3)}${sL(0,0,0,30,'var(--co)',3)}${sL(180,0,180,30,'var(--co)',3)}${sAr(90,-30,90,20)}${sT(90,110,'Eğilme (sarkma)','middle',1)}</g>`+
`<g transform="translate(240,40)">${sP('M0 0H150V40H0Z','var(--mut)',1.5,'none','5 4')}${sP('M20 0H170L150 40H0Z','var(--co)',3)}${sAr(190,0,172,0)}${sAr(-20,40,-2,40)}${sT(85,110,'Lozenging','middle',1)}</g>`+
`<g transform="translate(450,30)">${sP('M0 20L60 0 150 30 90 50Z','var(--mut)',1.5,'none','5 4')}${sP('M0 20L60 -10 150 30 90 60Z','var(--co)',3)}${sAr(60,-40,60,-12)}${sAr(90,95,90,62)}${sT(75,120,'Burulma','middle',1)}</g>`,170);
const FIG_DIREK=SZF('Monokok gövdenin taşıyıcı elemanları: A, B, C direkleri, tavan rayı ve marşpiyel',
sP('M50 180V140L90 130 160 124 220 64H400L470 120 560 130 575 150V180Z','var(--co)',2.5,'var(--l1)')+sC(150,182,28,'var(--ink)','var(--ink)')+sC(480,182,28,'var(--ink)','var(--ink)')+
sL(220,64,190,128,'var(--hot)',6)+sL(318,64,318,172,'var(--hot)',6)+sL(400,64,445,126,'var(--hot)',6)+sL(220,62,400,62,'var(--co)',5)+sL(180,172,450,172,'var(--ink)',6)+sL(160,124,190,126,'var(--mut)',3)+
sT(196,95,'A','end',1)+sT(328,95,'B','start',1)+sT(430,95,'C','start',1)+sT(310,50,'tavan yan rayı','middle')+sT(315,215,'marşpiyel (sill)','middle')+sT(120,118,'torpido duvarı','middle')+sT(580,105,'A, C: basma','end')+sT(580,85,'B: çekme (gergi)','end'),235);
const cyl=(x,lab,py,iv,ev,spark,arrow)=>`<g transform="translate(${x},20)">${sR(10,30,90,120,'var(--l1)','var(--ink)',4)}${sR(18,py,74,26,'var(--l2)','var(--co)',3)}${sL(55,py+26,55,py+70,'var(--co)',4)}${sP(`M25 30L${iv?32:25} ${iv?42:30}`,'var(--co)',3)}${sP(`M85 30L${ev?78:85} ${ev?42:30}`,'var(--hot)',3)}${sR(20,22,14,8,'var(--co)','var(--co)')}${sR(76,22,14,8,'var(--hot)','var(--hot)')}${spark?`<path d="M55 30l-5 10h8l-5 10" stroke="var(--hot)" stroke-width="2" fill="none"/>`:''}${arrow?sAr(110,arrow[0],110,arrow[1],'var(--ink)',2):''}${sT(55,195,lab,'middle',1)}</g>`;
const FIG_ZAMAN=SZF('Dört zamanlı motor: emme, sıkıştırma, iş ve egzoz (bir çevrim = iki krank turu)',cyl(10,'1. Emme',95,1,0,0,[60,110])+cyl(160,'2. Sıkıştırma',40,0,0,0,[110,60])+cyl(310,'3. İş (genişleme)',95,0,0,1,[60,110])+cyl(460,'4. Egzoz',40,0,1,0,[110,60])+sT(310,240,'Mavi: emme valfi · Turuncu: egzoz valfi · Dizelde buji yerine enjektör','middle'),250);
const FIG_SOGUTMA=SZF('Sıvı soğutma devresi: termostat açıkken sıvı radyatörden dolaşır',
sR(40,70,160,110,'var(--l1)','var(--ink)',8)+sT(120,120,'Motor bloğu','middle',1)+sT(120,140,'(su ceketleri)','middle')+
sR(450,40,120,160,'var(--l1)','var(--co)',4)+[60,80,100,120,140,160,180].map(y=>sL(455,y,565,y,'var(--co)',1.2)).join('')+sT(510,225,'Radyatör','middle',1)+
sC(605,120,0)+sP('M580 70l20 50-20 50','var(--mut)',2)+sT(600,60,'fan','middle')+
sC(270,180,18,'var(--l2)','var(--co)')+sT(270,185,'P','middle',1)+sT(270,220,'su pompası','middle')+
sR(255,52,40,26,'var(--l2)','var(--hot)',4)+sT(275,42,'termostat','middle')+
sP('M200 90H255M295 65H450','var(--hot)',4)+sAr(380,65,420,65,'var(--hot)',3)+sP('M450 180H288M252 180H200','var(--co)',4)+sAr(400,180,350,180,'var(--co)',3)+
sP('M275 78V110H200','var(--mut)',2.5,'none','5 4')+sT(300,108,'baypas (soğuk motor)','start')+
sR(320,4,90,24,'var(--l1)','var(--mut)',4)+sT(365,21,'genleşme kabı','middle')+sL(365,28,365,65,'var(--mut)',1.5,'3 3'),245);
const FIG_SUSP=SZF('Süspansiyon tipleri (önden görünüş): rijit aks, çift salıncak ve McPherson',
`<g transform="translate(10,10)">${sR(20,20,140,30,'var(--l1)','var(--mut)',4)}${sR(0,80,24,70,'var(--ink)','var(--ink)',6)}${sR(156,80,24,70,'var(--ink)','var(--ink)',6)}${sL(24,115,156,115,'var(--co)',8)}${sP('M40 60Q60 70 40 80M140 60Q120 70 140 80','var(--hot)',3)}${sL(40,50,40,108,'var(--mut)',1.5)}${sL(140,50,140,108,'var(--mut)',1.5)}${sT(90,190,'Rijit aks (bağımlı)','middle',1)}${sT(90,210,'yaprak yaylı, Hotchkiss','middle')}</g>`+
`<g transform="translate(215,10)">${sR(60,20,70,30,'var(--l1)','var(--mut)',4)}${sR(10,70,24,80,'var(--ink)','var(--ink)',6)}${sL(34,85,70,70,'var(--co)',4)}${sL(34,135,70,140,'var(--co)',4)}${sL(70,50,70,140,'var(--mut)',2)}${sC(70,70,4,'var(--hot)','var(--hot)')}${sC(70,140,4,'var(--hot)','var(--hot)')}${sP('M55 100l10 6-10 6 10 6-10 6','var(--hot)',2.5)}${sT(70,190,'Çift salıncak','middle',1)}${sT(70,210,'(double wishbone)','middle')}</g>`+
`<g transform="translate(410,10)">${sR(80,10,80,30,'var(--l1)','var(--mut)',4)}${sR(10,80,24,80,'var(--ink)','var(--ink)',6)}${sL(34,110,90,30,'var(--co)',6)}${sP('M52 84l12 -4-6 10 12-4-6 10','var(--hot)',2.5)}${sL(34,145,100,150,'var(--co)',4)}${sC(100,150,4,'var(--hot)','var(--hot)')}${sT(80,190,'McPherson','middle',1)}${sT(80,210,'amortisör-yay dikmesi + alt kol','middle')}</g>`,230);
const FIG_ACI=SZF('Tekerlek açıları: toe (üstten), kamber (önden), kaster (yandan)',
`<g transform="translate(20,20)">${sL(90,0,90,190,'var(--mut)',1.2,'5 4')}${sR(25,50,22,70,'var(--l1)','var(--co)',4,2.5)}${sR(133,50,22,70,'var(--l1)','var(--co)',4,2.5)}<g transform="rotate(9 36 85)">${sR(25,50,22,70,'none','var(--hot)',4,2.5)}</g><g transform="rotate(-9 144 85)">${sR(133,50,22,70,'none','var(--hot)',4,2.5)}</g>${sAr(90,165,90,135,'var(--ink)',2)}${sT(98,160,'ön','start')}${sT(90,215,'Toe-in: ön uçlar içe','middle',1)}</g>`+
`<g transform="translate(225,20)">${sL(0,170,170,170,'var(--ink)',2)}${sL(55,40,55,170,'var(--mut)',1.2,'5 4')}<g transform="rotate(-8 55 170)">${sR(43,60,24,110,'var(--l1)','var(--co)',4,2.5)}</g>${sL(120,40,120,170,'var(--mut)',1.2,'5 4')}<g transform="rotate(8 120 170)">${sR(108,60,24,110,'var(--l1)','var(--hot)',4,2.5)}</g>${sT(40,30,'pozitif','middle')}${sT(135,30,'negatif','middle')}${sT(85,215,'Kamber (sol tekerlek, önden)','middle',1)}</g>`+
`<g transform="translate(420,20)">${sL(0,170,180,170,'var(--ink)',2)}${sC(90,120,50,'var(--l1)','var(--co)',2.5)}${sL(90,10,90,170,'var(--mut)',1.2,'5 4')}${sL(62,15,105,175,'var(--hot)',3)}${sC(104,170,4,'var(--hot)','var(--hot)')}${sC(90,170,4,'var(--ink)','var(--ink)')}${sP('M90 45A30 30 0 0 0 79 47','var(--ink)',1.5)}${sT(72,40,'θ','end',1)}${sT(112,195,'eksen yere önde değer','middle')}${sAr(20,140,50,140,'var(--ink)',2)}${sT(14,132,'gidiş','start')}${sT(90,215,'Kaster (yandan)','middle',1)}</g>`,240);

const SOZEL=[{
id:'tasit',course:31,slug:'tasit-sistemleri-konu-ozeti-sozel-test',name:'Konu özeti ve sözel test',
title:'Taşıt Sistemleri Konu Özeti ve Sözel Test',
desc:'Taşıt Sistemleri dersi için konu özeti: otomobil tarihçesi, araç sınıfları ve gövde tipleri, şasi türleri, gövde elemanları, malzemeler, motorlar (yapı, temel terimler, yakıt, ateşleme, yağlama, aşırı doldurma, egzoz son işlem) ve soğutma, süspansiyon ve tekerlek açıları. Çoktan seçmeli test ve açık uçlu sınav soruları.',
intro:'Taşıt Sistemleri sözel bir derstir: sınavda tanım, karşılaştırma ve çizerek anlatma soruları gelir. Bu sayfada ders sunularındaki konuları kısa ve düzenli bir özet hâlinde topladık; sonunda kendini deneyebileceğin çoktan seçmeli bir test ve açık uçlu sınav tarzı sorular var.',
sec:[
['Tarihçe: buhardan seri üretime',`
<p><b>Buharlı araçlar.</b> İlk karayolu taşıtları buharla çalışıyordu. Yaygınlaşmalarının önünde iki engel vardı: motorlar çok ağırdı ve yollar kötüydü. 19. yüzyıl sonunda kömür yerine sıvı yakıt kullanılması ve daha küçük kazanlar bu araçları biraz pratikleştirdi; ancak <b>ilk çalıştırmanın uzun sürmesi</b> ve <b>çok su tüketmeleri</b> buharın otomobilde kalıcı olmasını engelledi. Ticari buharlı araçlar yine de 1950'lere kadar üretildi.</p>
<p><b>İçten yanmalı motor.</b> 1870'lerde Almanya'da N. A. Otto'nun gazla çalışan pistonlu motorları büyük bir dönüm noktası oldu. Bu motorlar önce sabit makineleri döndürmek için şehir gazıyla çalışıyordu; mühendisler buharlaştırılmış benzinle denemeler yaparak motoru taşınabilir hâle getirdi. 1885'te Gottlieb Daimler dört zamanlı Otto motorunu benzinle çalışacak şekilde uyarladı ve bir yıl sonra bir at arabasına takarak modern otomobilin öncüsünü yaptı. Karl Benz'in 1885 tarihli aracı da bugünkü anlamda içten yanmalı motorlu ilk otomobil kabul edilir.</p>
<p><b>Erken gövdeler.</b> İlk üreticiler üst gövdeyi at arabası yöntemleriyle yaptı, tekerleklerde ise bisiklet teknolojisinden (tel jant) yararlandı. Ahşap yapı yüksek hızlardaki darbe yüklerine ve motorun titreşimine dayanamadığı için zamanla <b>çelik şasi + ahşap iskelet + sac kaplama</b> düzenine geçildi; bu düzen 1930'ların sonuna kadar yaygın kaldı.</p>
<p><b>Seri üretim ve Ford Model T (1909).</b> Henry Ford seri üretim fikrini icat etmedi ama otomobile uyguladı. Model T, tasarımı büyük ölçüde <b>üretim gereksinimlerine göre</b> belirlenen ilk otomobillerdendir ("üretim için tasarım"). Seri üretimde her işçi tek ve basit bir işi yapar; bunun için parçaların birbirinin yerine takılabilir olması, yani <b>yüksek ölçü hassasiyeti</b> gerekir. 1913'te Highland Park fabrikasında <b>hareketli montaj hattı</b> kuruldu: işçi işe değil, iş işçiye geldi. Model T'nin tasarım felsefesi: üretim kolaylığı, bakım kolaylığı (sahibi kendisi tamir edebilsin), basit kullanım, tek tip şasi, sınırlı renk (hızlı kuruduğu için sonunda yalnızca siyah), hafiflik için vanadyum çeliği ve düşük fiyat.</p>
<p><b>Seri üretimin sakıncaları.</b> Tekdüze ve yorucu iş, memnuniyetsizlik ve grevler, büyük ve bürokratik fabrikalar, düşük işçilik kalitesi. 1970'lere gelindiğinde birçok araç kötü bitirilmiş, güvenilmez ve çabuk paslanan ürünlerdi; üreticilerin bir kısmı aracın çabuk eskiyip yenisinin alınmasını isteyen <b>planlı eskitme</b> anlayışını benimsemişti.</p>
<p><b>VW Beetle.</b> 1930'ların sonunda Ferdinand Porsche tarafından tasarlandı. Hava soğutmalı, arkadan motorlu ve gürültülü olmasına rağmen çok sattı; çünkü <b>mekanik olarak güvenilirdi ve kolay paslanmıyordu</b>. Bu durum sistematik kalite kontrolünün önemini gösterdi.</p>
<p><b>Japon üretimi / yalın üretim.</b> 1960'lardan itibaren Japon üreticilerin başarısının ana nedeni yeni bir üretim sistemiydi: işçiler tek işe bağlı değil, <b>ekip hâlinde</b> çalışır; makineler bir işten diğerine hızla geçebilir; amaç işi <b>ilk seferde doğru yapmaktır</b>. Toyota'nın geliştirdiği bu "yalın üretim" tedarikçilerle ilişkileri de kapsar ve kısa üretim serileriyle çok sayıda model üretmeye imkân verir.</p>
<p><b>Sac preslemeden tek parça gövdeye.</b> 1930'larda kalıpta preslenmiş, çift eğrilikli sac paneller yaygınlaştı; eğrilik paneli rijitleştirdiği için gövde kabuğu yük taşımaya başladı. Ayrı şasi yerini punta kaynaklı bir <b>taban sacına</b> bıraktı ve 1950'lere gelindiğinde <b>tek parça (unitary/monokok)</b> yapı seri üretilen otomobillerde neredeyse evrensel hâle geldi. Erken monokokların en büyük sorunu kaynak çevresinde hızla ilerleyen <b>korozyondu</b>. Savaş sonrası geliştirilen <b>cam elyaf kompozit</b> gövdeler paslanmaz, karmaşık şekiller ucuza yapılır ve kalıp maliyeti düşüktür (küçük seriler için uygun; ör. Lotus); dezavantajı metal parçaların bağlanmasının zor olması ve malzemenin pahalı olmasıdır.</p>
<p><b>Önemli tarihler (seçme).</b> 1765 Watt'ın buhar makinesi; Cugnot'nun buharlı arabası; 1865 İngiltere'de "Kırmızı Bayrak Yasası" (aracın önünde bayrakla yürüyen biri, 2–4 mil/h hız sınırı; İngiltere'yi yıllarca geride bıraktı); 1885 Benz; 1886 Daimler; 1895 Paris'te ilk otomobil yarışı.</p>`],
['Araç sınıfları ve gövde tipleri',`
<p><b>Sınıflandırma.</b> Bir aracın sınıfını amacı ve dış boyutları belirler. Her model için ayrı şasi geliştirmek pahalı olduğundan üreticiler <b>platform (modül) stratejisi</b> kullanır: sınırlı sayıda şasi ve güç aktarma düzeni iz genişliği, dingil mesafesi ve tekerlek yüklerine göre uyarlanarak farklı modellerde kullanılır. Sınıfları birbirinden asıl ayıran "konfor boyutları"dır: ön koltuk omuz genişliği, arka diz mesafesi, toplam iç uzunluk ve bagaj hacmi.</p>${FIG_GOVDE}
<ul>
<li><b>Sedan (salon):</b> dört kişi ve üzeri için kapalı, 2 veya 4 kapılı araç. "Üç kutu" yapısı: önde motor bölmesi, ortada yolcu kabini, arkada bagaj. Yolcu kabini çarpışmada şeklini koruyacak kadar güçlü yapılır; ön ve arka bölümler akordeon gibi katlanarak darbeyi sönümleyen <b>ezilme bölgeleri</b> olarak tasarlanır.</li>
<li><b>Coupé:</b> genellikle iki kapılı, sabit ya da katlanır metal tavanlı; iki koltuk (bazen arkada iki küçük koltuk).</li>
<li><b>Station wagon (estate):</b> tavan arkaya uzatılarak iç hacim büyütülür; ek yük için arkada daha sert yaylar, bazen kendinden seviye ayarlı süspansiyon kullanılır.</li>
<li><b>Cabrio (convertible):</b> sabit tavanı sökülerek ya da kumaş/katlanır çelik tavanı indirilerek açık araca dönüşür.</li>
<li><b>Hatchback:</b> sedan ile station arası; bagaj kapağı kapı sayılarak 3 veya 5 kapılı. Arka koltuk yatırılarak düz yükleme alanı elde edilir.</li>
<li><b>MPV / people carrier:</b> küçük binek platformları üzerine gövde değiştirilerek yaklaşık 7 kişilik araçlar; çok amaçlı oldukları için popülerdir. <b>Minibüs</b> ise daha büyük, hafif ticari vanlardan türetilen, şasili de olabilen yolcu araçlarıdır.</li>
<li><b>SUV / arazi aracı:</b> yüksek yerden yükseklik, dört çeker ve büyük yaklaşma açısıyla tanımlanır.</li>
<li><b>Hafif ticari (van):</b> kısa mesafede hafif yük taşır; aynı sınıftaki binek aracın parçalarını kullanır, ancak debriyaj, fren ve süspansiyon gibi parçalar güçlendirilir. Tipik yük kapasitesi yaklaşık 0,5 ton; düşük işletme maliyeti için genellikle dizel. <b>Pick-up:</b> arkası kısmen açık kasalı hafif araç.</li>
<li><b>Orta boy van:</b> ayrı şasili ya da monokok olabilir; üretici temel şasiyi verir, uzunluk/yükseklik ve kasa seçenekleri çoktur.</li>
<li><b>Ağır taşıtlar:</b> izin verilen azami kütlesi 3,5–7,5 ton arası orta, 7,5 tonun üzeri büyük yük taşıtıdır. Kamyonlarda genellikle dizel motor öndedir; ağır yük için arkada ikiz lastik veya geniş tek lastik kullanılır, ağırlık arttıkça aks sayısı artar. Yükü taşımayan bir <b>çekici</b> ile döner tabla (beşinci teker) üzerinden bağlanan <b>yarı römork</b> birleşimine <b>çekici-dorse (mafsallı araç)</b> denir; dorse ayaklarına bırakılıp çekici başka dorseyle kullanılabilir.</li>
<li><b>Otobüs:</b> çok sayıda yolcu (tek katta yaklaşık 40); ön kapıya yer açmak için motor çoğu zaman yatırılıp taban altına yerleştirilir. <b>Coach (şehirlerarası otobüs):</b> 30–40 yolcuyu uzun mesafede daha konforlu taşır; iniş-biniş hızı önemsiz, bagaj hacmi önemlidir.</li>
</ul>`],
['Şasi türleri ve şasiye gelen yükler',`
<ul>
<li><b>Ayrı şasi (body-on-frame):</b> gövde, esnek takozlarla ayrı bir alt şasiye bağlanır. Orta ve ağır pick-up ile kamyonlarda yaygındır.</li>
<li><b>Uzay kafes (space frame):</b> düğüm noktalarında birleşen kirişlerden oluşan bir kafes yapısal dayanımı sağlar; rulo şekillendirme ve hidroform ile üretildiği için düşük adetli araçlara uygundur.</li>
<li><b>Orta tünel (central tunnel / backbone):</b> aracın ortasından geçen büyük bir kutu kiriş yapıyı taşır; koltuk sayısını sınırlar. Omurga şaside ortada birleşen kutu kirişlere, tabanı taşıyan yan kollar kaynatılır.</li>
<li><b>Tek parça gövde (integral, unibody, monokok):</b> bugün binek otomobillerde baskın yapıdır. Şasi ile gövde birleşiktir; çok sayıda üretildiğinde <b>daha hafif, daha rijit ve daha ucuzdur</b>. Ağır taşıtlarda ve az sayıda üretilen araçlarda ise ayrı şasi motor, şanzıman ve gövdenin bağlandığı "iskelet" görevini sürdürür.</li>
</ul>${FIG_SASI}
<p><b>Şasiye gelen yükler.</b> İki boyuna kiriş ve traverslerden oluşan basit bir çerçeve dört tür şekil değiştirmeye zorlanır: (1) parça ve yolcu ağırlığıyla <b>eğilme</b> (sarkma), (2) yol darbelerinin oluşturduğu şekil değiştirmeler, (3) dikdörtgen çerçevenin paralelkenara dönmesi (<b>lozenging</b>), (4) bir köşenin kalkmasıyla <b>burulma</b>. Gövde mümkün olduğunca hafif olmalı ama bunların hepsine karşı dirençli olmalıdır.</p>${FIG_YUK}
<p><b>Şasi kesitleri.</b> Eğilme ve burulmaya karşı iyi kesitler <b>U (kanal), boru ve kutu</b> profillerdir. Eğilen kirişte üst lifler basılır, alt lifler çekilir; ortadaki <b>tarafsız eksen</b> gerilmesizdir. Bu yüzden şasiye delik açılacaksa düşük gerilmeli bölgeye, tarafsız eksene açılır. Biraz daha derin bir U veya kutu kesit, çok daha ağır dolu bir kesitle aynı eğilme direncini verir; kesit derinliğini gerilmenin büyük olduğu orta bölgede artırmak daha hafif bir tasarım sağlar.</p>
<p><b>Merdiven şasi.</b> U kesitli iki boyuna kiriş, yüksek gerilme noktalarına yerleştirilmiş traverslerle (soğuk perçinle) birleştirilir. Paralelkenara dönmeyi önlemek için birleşim köşelerine <b>köşebent (takviye levhası)</b> konur veya traversler arasına <b>X (çapraz) takviye</b> yapılır.</p>
<p><b>Rijitlik ve güvenlik.</b> Çok rijit bir gövde güvenli değildir: çarpışmada yolcular çok yüksek ivmeye maruz kalır. Modern yapılarda ön ve arka uçlar darbeyi emecek şekilde ezilir, yolcu kabini ise sağlam kalır. Ezilme bölgesindeki paneller ağır hasar görür ama bu yolcu güvenliği için ödenen küçük bir bedeldir.</p>`],
['Monokok gövde elemanları',`
<p>Monokok gövde üç kutu gibi düşünülebilir: ortada dingiller arası yolcu bölmesi, önde motor ve şanzımanı saran bölme, arkada bagaj. Kutular, preslenmiş saclardan yapılmış kapalı ince cidarlı kesitlerin oluşturduğu bir <b>çubuk (basma) ve gergi (çekme)</b> çatkısıdır.</p>${FIG_DIREK}
<ul>
<li><b>Direkler (A, B, C, D):</b> tavanı taşır. A direği ön camla kapı arasında, B direği ortada, C/D arka bölümde. A ve arka direk <b>basma çubuğu</b> gibi çalışarak tabanın sarkmasından gelen eğilmeyi tavan rayının uçlarına aktarır; tabandan tavana uzanan B direği ise <b>gergi (çekme elemanı)</b> gibi çalışır ve arka kapı menteşelerini taşır.</li>
<li><b>Ön/arka cam rayları:</b> direkler arasında uzanan kutu kesitli kirişler.</li>
<li><b>Tavan yan rayı (cantrail):</b> tavanın iki yanındaki boyuna kirişler.</li>
<li><b>Marşpiyel (sill):</b> kapı altındaki kutu kesitli boyuna eleman; taban rijitliği ve yan çarpışma için çok önemlidir.</li>
<li><b>Torpido (ön bölme) duvarı (bulkhead/dash panel):</b> motor bölmesini kabinden ayırır.</li>
<li><b>Ön boyuna kirişler (longitudinals):</b> motor bölmesi altında; ön çarpışmada enerjiyi yutar, motor ve süspansiyonu taşır.</li>
<li><b>Taban sacı, koltuk ve bagaj tabanları, orta tünel:</b> tünel tabanı rijitleştirir ve egzoz/şaft geçişine yer açar.</li>
<li>Diğerleri: süspansiyon kuleleri, iç çamurluk panelleri, ön/arka travers, tamponlar, kapılar, kaput, arka tekerlek havuzları, ön alt çerçeve (beşik/cradle).</li>
</ul>`],
['Gövde malzemeleri ve üretim yöntemleri',`
<p>Ortalama bir araçtaki metalin yaklaşık %60'ı çeliktir; modern gövdede birden çok çelik sınıfı birlikte kullanılır. Yakıt tüketimi ve performans hedefleri alüminyum ve ileri yüksek dayanımlı çeliklerin payını artırmıştır.</p>
<ul>
<li><b>Yumuşak çelik:</b> kolay şekillenir, çekme dayanımı en fazla ~270 MPa.</li>
<li><b>Yüksek dayanımlı çelik (HSS):</b> şekillendirildikten sonra boya fırınında sertleşen türleri vardır; ~250–550 MPa.</li>
<li><b>HSLA (yüksek dayanımlı düşük alaşımlı):</b> titanyum, vanadyum veya niyobyum ile mikroalaşımlandırılır; ~800 MPa'ya kadar, preste şekillenebilir.</li>
<li><b>AHSS (ileri yüksek dayanımlı):</b> akma dayanımı 550 MPa'nın üzerinde; çok fazlı yapı ısıl işlemle elde edilir. Gövde (beyaz gövde, BIW) kütlesini %25'e kadar azaltabilir.</li>
<li><b>UHSS (ultra yüksek dayanımlı):</b> en az ~780 MPa. <b>Bor/martenzit çelikleri</b> en sert ve en dayanıklı (≈1200–1800 MPa) ama en az şekillenebilen türdür; genellikle daha yumuşak çeliklerle birlikte kullanılır.</li>
<li><b>Alüminyum:</b> hafif, sünek, tamamen geri dönüştürülebilir; döküm, ekstrüzyon ve sac olarak seri üretime uygun. 5000 serisi Mg ile, 6000 serisi Si+Mg ile alaşımlanır (6000 ısıl işlemle sertleştirilebilir). Otomotiv alüminyum alaşımları yumuşak çeliğin yarısı ağırlığında olup çarpışmada çok enerji yutar. Önce motor ve jantlarda, sonra kaput, kapı, bagaj ve tüm gövdede kullanılmaya başladı.</li>
<li><b>Magnezyum:</b> çok hafif; alaşımlandığında yapısal metaller içinde en yüksek dayanım/ağırlık oranına sahiptir.</li>
<li><b>CFRP (karbon fiber takviyeli plastik):</b> çok hafif ve dayanıklı ama pahalı; maliyet düştükçe kullanımı artacak.</li>
</ul>
<p>Hiçbir malzeme tek başına kazanmaz: en iyi araç her bölgeye en uygun malzemenin konduğu <b>karma malzemeli</b> gövdedir.</p>
<p><b>Şekillendirme.</b> En yaygın yöntem <b>soğuk preslemedir</b>, fakat çok yüksek dayanımlı çelikler soğukta zor şekillenir. <b>Sıcak şekillendirmede</b> bor çeliği sac yaklaşık 950 °C'ye ısıtılır, su soğutmalı kalıpta aynı anda şekillendirilip su verilir. B direği, marşpiyel, tavan çerçevesi, tampon kirişi ve traversler bu yöntemle üretilir; çarpışma dayanımını düşük ağırlıkla sağlar.</p>
<p><b>Birleştirme.</b> Yapıştırıcılar; farklı kalınlık ve kalitedeki sacların lazerle birleştirildiği <b>terzi işi sac (tailor welded blank)</b>; kendinden delen perçin (SPR, çelik-alüminyum birleştirmede); cıvata; lazer punta kaynağı; akış delmeli vida (FDS). Eklemeli imalat (3B baskı) kalıp işini değiştirebilir ama seri üretim için henüz çok yavaş ve pahalıdır.</p>`],
['Motorlar ve soğutma sistemi',`
<p><b>Motorların sınıflandırılması.</b> Ateşleme şekline göre <b>benzinli (Otto, buji ile ateşlemeli)</b> ve <b>dizel (sıkıştırma ile ateşlemeli)</b>; çevrime göre <b>dört zamanlı</b> ve <b>iki zamanlı</b>; silindir dizilişine göre <b>sıra, V ve boksör</b> (karşılıklı, ör. VW Beetle); soğutmaya göre <b>sıvı</b> ve <b>hava soğutmalı</b>; hava beslemesine göre <b>atmosferik</b> ve <b>aşırı doldurmalı (turbo)</b>.</p>
<p><b>Dört zaman.</b> Emme (piston aşağı, silindire karışım/hava dolar), sıkıştırma (piston yukarı, valfler kapalı), iş/genişleme (yanma pistonu iter, tek iş zamanı), egzoz (piston yukarı, yanmış gazlar dışarı). Bir çevrim krank milinin iki turunda tamamlanır.</p>${FIG_ZAMAN}
<table class="tbl"><thead><tr><th></th><th>Benzinli (Otto)</th><th>Dizel</th></tr></thead><tbody>
<tr><td>Ateşleme</td><td>Buji kıvılcımı</td><td>Sıkıştırılmış sıcak havaya yakıt püskürtülünce kendiliğinden</td></tr>
<tr><td>Sıkıştırma oranı</td><td>Düşük (~8–12); vuruntu sınırlar</td><td>Yüksek (~14–22); tutuşma için gerekli</td></tr>
<tr><td>Karışım</td><td>Yakıt ile hava silindirden önce ya da silindirde homojen karışır</td><td>Silindire sadece hava alınır, yakıt sonunda yüksek basınçla püskürtülür</td></tr>
<tr><td>Güç ayarı</td><td>Gaz kelebeğiyle giren karışım miktarı (nicelik ayarı)</td><td>Püskürtülen yakıt miktarı (nitelik ayarı), kelebek yok</td></tr>
<tr><td>Verim ve tork</td><td>Daha düşük verim; yüksek devir, hafif motor</td><td>Daha yüksek verim ve düşük devirde yüksek tork; daha ağır ve sağlam</td></tr>
<tr><td>Anormal yanma</td><td>Vuruntu: karışımın bir kısmının alev cephesi gelmeden kendiliğinden tutuşması</td><td>Tutuşma gecikmesi uzarsa birikmiş yakıtın ani yanmasıyla sert çalışma</td></tr>
<tr><td>Emisyon</td><td>CO ve HC ön planda</td><td>NOx ve partikül (is) ön planda</td></tr>
<tr><td>Kullanım</td><td>Binek otomobiller</td><td>Ticari ve ağır taşıtlar, düşük işletme maliyeti istenen araçlar</td></tr>
</tbody></table>
<p><b>Soğutma sisteminin görevi.</b> Yanmada açığa çıkan ısının bir kısmı silindir cidarlarına geçer. Bu ısı atılmazsa yağ filmi bozulur, piston sıkışır, benzinli motorda vuruntu artar. Fazla soğutma da istenmez: motor çabuk ısınmalı ve sabit bir çalışma sıcaklığında (≈90 °C civarı) tutulmalıdır.</p>
<ul>
<li><b>Hava soğutma:</b> silindir ve kapak üzerindeki <b>kanatçıklar</b> yüzeyi büyütür; bir fan havayı kanatlar arasından geçirir. Basit, hafif, donma/kaçak riski yok; ama sıcaklık kontrolü zayıf ve motor daha gürültülü (ör. VW Beetle, motosikletler).</li>
<li><b>Sıvı soğutma:</b> silindir bloğu ve kapaktaki su ceketlerinde dolaşan soğutma sıvısı ısıyı <b>radyatöre</b> taşır. Elemanları: <b>su pompası</b> (sıvıyı dolaştırır), <b>termostat</b> (motor soğukken kapalı kalıp sıvıyı radyatöre göndermez, motorun çabuk ısınmasını sağlar; çalışma sıcaklığında açılır), <b>radyatör</b> (sıvıdan havaya ısı geçişi), <b>fan</b> (araç yavaşken veya dururken hava akışı sağlar), <b>genleşme kabı ve basınçlı kapak</b> (basınç kaynama noktasını yükseltir), <b>antifriz</b> (donmayı ve korozyonu önler), kalorifer peteği (kabin ısıtması).</li>
</ul>${FIG_SOGUTMA}`],
['Motor yapısı, temel terimler ve yardımcı sistemler',`
<p class="note">Bu bölüm ders sunularında ayrıntılı yer almadığı için motorlar konusunu tamamlamak amacıyla genel içten yanmalı motor bilgisiyle eklendi.</p>
<p><b>Ana parçalar.</b> <b>Silindir bloğu</b> silindirleri ve su ceketlerini taşır; üstünü <b>silindir kapağı</b> kapatır (supaplar, buji veya enjektör, eksantrik mili burada). <b>Piston</b> yanma basıncını alır; üzerindeki <b>segmanlar</b> sızdırmazlığı sağlar ve yağı sıyırır. Piston, <b>piston pimi</b> ve <b>biyel kolu</b> ile <b>krank miline</b> bağlanır; doğrusal hareket burada dönme hareketine çevrilir. <b>Volan</b> krank milindeki hız dalgalanmasını azaltır. <b>Eksantrik (kam) mili</b> supapları açıp kapatır ve krank milinden yarı devirle (2:1) triger kayışı/zinciriyle döndürülür. Altta yağ deposu olan <b>karter</b> bulunur.</p>
${SZF('Silindirde temel terimler: ÜÖN, AÖN, kurs ve hacimler',
sR(250,20,120,170,'none','var(--ink)',0,2.5)+sR(254,24,112,34,'var(--l2)','none',0,0)+sT(310,46,'V_c (yanma odası)','middle')+sR(256,130,108,40,'var(--l1)','var(--co)',3)+sL(310,170,310,215,'var(--co)',3)+sC(310,225,10,'var(--l1)','var(--co)')+
sL(380,58,470,58,'var(--mut)',1.5,'5 4')+sT(476,62,'ÜÖN','start',1)+sL(380,130,470,130,'var(--mut)',1.5,'5 4')+sT(476,134,'AÖN','start',1)+sAr(440,64,440,124,'var(--hot)')+sAr(440,124,440,64,'var(--hot)')+sT(452,98,'kurs s','start')+sAr(256,108,364,108,'var(--co)',2)+sAr(364,108,256,108,'var(--co)',2)+sT(310,100,'çap D','middle')+sT(130,90,'V_h = (π D² / 4) · s','middle',1)+sT(130,120,'ε = (V_h + V_c) / V_c','middle',1),250)}
<p><b>Temel terimler.</b> Pistonun en üst konumu <b>üst ölü nokta (ÜÖN)</b>, en alt konumu <b>alt ölü nokta (AÖN)</b>’dır. İkisi arasındaki yol <b>kurs (strok, s)</b>’tur ve krank yarıçapının iki katına eşittir. Pistonun taradığı hacim <b>strok hacmi</b> V_h = (πD²/4)·s; tüm silindirlerinkinin toplamı motorun <b>silindir hacmidir</b> (ör. 4 × 400 cm³ = 1,6 L). Piston ÜÖN’dayken kalan hacim <b>yanma odası hacmi V_c</b>; <b>sıkıştırma oranı</b> ε = (V_h + V_c)/V_c. Çap kurstan büyükse motor “kısa kurslu” (yüksek devre uygun), küçükse “uzun kurslu” (düşük devirde tork) olarak anılır.</p>
<p><b>Supap zamanlaması.</b> Gazların ataletinden yararlanmak için emme supabı ÜÖN’den biraz önce açılır, AÖN’den sonra kapanır; egzoz supabı AÖN’den önce açılır, ÜÖN’den sonra kapanır. ÜÖN civarında iki supabın birlikte açık kaldığı süreye <b>supap bindirmesi</b> denir; silindirin süpürülmesine yardım eder. Değişken supap zamanlaması bu açıları devre göre ayarlar.</p>
<p><b>İki zamanlı motor.</b> Çevrim krank milinin tek turunda tamamlanır: piston yukarı çıkarken üstte sıkıştırma, altta karterde emme; aşağı inerken üstte genişleme, sonra silindir yanındaki <b>egzoz ve süpürme kanalları</b> açılarak taze karışım yanmış gazları dışarı iter. Supap yoktur, hafif ve basittir, aynı hacimde daha fazla güç verir; ancak süpürmede taze karışımın bir kısmı egzoza kaçtığından yakıt tüketimi ve emisyon yüksektir (küçük motosikletler, bahçe makineleri, büyük gemi dizelleri).</p>
<p><b>Yakıt sistemleri.</b> Benzinli motorlarda eski <b>karbüratörün</b> yerini <b>elektronik enjeksiyon</b> almıştır: emme kanalına (port) püskürtme ya da doğrudan silindire (direkt) püskürtme. Dizelde yakıt çok yüksek basınçla silindire püskürtülür; günümüzde ortak hatlı <b>common rail</b> sistemiyle bir çevrimde birden fazla püskürtme yapılarak gürültü ve emisyon azaltılır.</p>
<p><b>Ateşleme sistemi (benzinli).</b> Akü gerilimi <b>bobinde</b> on binlerce volta yükseltilir ve <b>bujide</b> kıvılcım oluşturulur. Kıvılcım ÜÖN’den biraz önce verilir (<b>ateşleme avansı</b>); devir arttıkça avans büyür, vuruntu algılanırsa azaltılır.</p>
<p><b>Yağlama sistemi.</b> Yağ pompası karterden aldığı yağı filtreden geçirip ana yataklara, biyel yataklarına, eksantrik miline ve piston-silindir yüzeyine basar. Yağ sürtünmeyi ve aşınmayı azaltır, ısının bir kısmını taşır, sızdırmazlığa yardım eder ve kirleri filtreye taşır.</p>
<p><b>Aşırı doldurma.</b> <b>Turboşarj</b> egzoz gazıyla dönen bir türbinle aynı mil üzerindeki kompresörü çevirerek emme havasını sıkıştırır; <b>ara soğutucu (intercooler)</b> sıkıştırılan havayı soğutarak yoğunluğunu artırır. Mekanik <b>kompresör</b> doğrudan krank milinden tahrik edilir, gecikmesi yoktur ama motordan güç çeker. Aşırı doldurma küçük hacimli motordan yüksek güç alınmasını (downsizing) sağlar.</p>
<p><b>Egzoz son işlem.</b> Benzinli motorlarda <b>üç yollu katalitik konvertör</b> CO ve HC’yi oksitler, NOx’u indirger; bunun için karışımın stokiyometrik tutulması gerekir (lambda sondası). Dizellerde <b>dizel partikül filtresi (DPF)</b> isi tutar ve periyodik olarak yakar; <b>SCR</b> sistemi üre (AdBlue) püskürterek NOx’u azota ve suya dönüştürür; <b>EGR</b> egzozun bir kısmını emmeye geri vererek yanma sıcaklığını ve NOx oluşumunu düşürür.</p>`],

['Süspansiyon sistemleri',`
<p>Süspansiyon kinematiği tekerleğin yaylanma (sıkışma/açılma) ve direksiyon sırasında uzayda nasıl hareket ettiğini belirler. Hesap için ağırlık merkezinin konumu, aks yükleri, fren kuvveti dağılımı (dört çekerde tahrik gücü dağılımı) gibi parametreler gerekir.</p>
<ul>
<li><b>Dingil mesafesi (L):</b> ön ve arka tekerleklerin yer temas merkezleri arası boyuna mesafe. Uzun dingil mesafesi: daha geniş iç hacim, daha iyi sürüş konforu ve güvenlik. Kısa: daha iyi manevra (viraj, park), daha düşük ağırlık ve maliyet.</li>
<li><b>İz genişliği (T):</b> aynı akstaki iki tekerleğin temas merkezleri arası yanal mesafe. Geniş iz: daha iyi yol tutuş, daha az yalpa. Dar iz: daha az kararlılık.</li>
<li><b>Ağırlık merkezi:</b> aracın tüm kütlesinin toplandığı varsayılan nokta. Alçak AM: iyi yol tutuş ve sürüş güvenliği, daha az yunuslama (pitch) ve yalpa (roll). Yüksek AM: eğimde arka aksa daha fazla yük biner.</li>
<li><b>Aks yükü dağılımı:</b> AM'nin ön ve arka aksa uzaklıklarının oranı; boş araçta tipik olarak 44:56 ile 56:44 arası.</li>
</ul>
<p><b>Bağımlı (rijit aks) süspansiyon:</b> sağ ve sol tekerlek rijit bir aksla birbirine bağlıdır; biri yaylandığında diğeri de etkilenir. Yaprak yaylı rijit aks; aks gövdeye yalnızca iki yaprak yayla bağlanırsa <b>Hotchkiss tahriki</b> denir (tork ve frenlemede aksın sarılması/zıplaması sorunu; <b>anti-tramp çubuğu</b> ile azaltılır). Helezon yaylı rijit akslarda aksın yanal hareketini <b>Panhard çubuğu</b> veya <b>Watt bağlantısı</b> önler.</p>
<p><b>Bağımsız süspansiyon:</b> her tekerlek ayrı hareket eder. Çift salıncak (double wishbone, çift A kol), çok kollu (multi-link), McPherson, salınan aks (swing arm), çekili kol (trailing arm) ve yarı çekili kol (semi-trailing arm) tipleri vardır.</p>${FIG_SUSP}
<p><b>Viraj denge çubuğu (stabilizatör):</b> helezon yaylar yaprak yaylardan yumuşak olduğu için konforludur ama aracın <b>yalpa rijitliği</b> düşer. Sağ ve sol tekerleği burulma çubuğuyla bağlayan stabilizatör, virajda gövdenin yatmasını azaltır.</p>
<p><b>Yalpa merkezi ve yalpa ekseni.</b> Tekerleğin gövdeye göre ani dönme merkezine süspansiyonun <b>yalpa merkezi</b> denir; çift salıncak ve McPherson'da kolların uzantıları ve <b>Kennedy (üç merkez) teoremi</b> ile bulunur. Ön ve arka yalpa merkezlerini birleştiren çizgi <b>yalpa eksenidir</b>; gövde virajda bu eksen etrafında yatar.</p>`],
['Tekerlek açıları (toe, kamber, kaster)',`${FIG_ACI}
<ul>
<li><b>Toe (toe-in / toe-out):</b> üstten bakıldığında tekerleklerin aracın boyuna eksenine göre içe (toe-in, önden toplanma) ya da dışa (toe-out) dönük olması. Lastik aşınmasını, düz yolda doğrultu kararlılığını ve virajlara giriş davranışını etkiler. Toe-in düz gidişte kararlılığı artırır; toe-out direksiyon tepkisini hızlandırır. <i>Sınav notu: "toe açısını çizerek anlat" sorusunda üstten görünüşte iki ön tekerleği, ön ve arka uçları arasındaki mesafe farkını ve araç eksenini göster.</i></li>
<li><b>Kamber:</b> önden veya arkadan bakıldığında tekerleğin düşeyle yaptığı açı. Tekerleğin üstü dışa yatıksa pozitif, içe yatıksa negatif kamberdir; nötr konumda tipik olarak −2° ile +2° arası. Negatif kamber virajda dış tekerleğin daha iyi yere basmasını sağlar; aşırı kamber lastiğin bir kenarını aşındırır.</li>
<li><b>Kaster:</b> yandan bakıldığında direksiyon (pivot) ekseninin düşeyle yaptığı açı. Pozitif kasterde eksen yere tekerlek temas noktasının önünde değer; bu, tekerleklerin düz konuma kendiliğinden dönmesini (geri toplama) ve düz gidiş kararlılığını sağlar, alışveriş arabası tekerleğine benzer.</li>
<li><b>İtki (thrust) açısı:</b> arka tekerleklerin oluşturduğu itki doğrultusu ile aracın geometrik merkez ekseni arasındaki açı; sıfırdan farklıysa araç düz giderken yana çeker.</li>
</ul>`]
],
quiz:[
['Buharlı otomobillerin yaygınlaşamamasının iki temel nedeni aşağıdakilerden hangisidir?',['Uzun ilk çalıştırma süresi ve yüksek su tüketimi','Düşük tork ve yüksek yakıt fiyatı','Vuruntu ve yüksek emisyon','Ağır şanzıman ve fren yetersizliği'],0,'Buharlı araçlar hazır hâle gelmek için uzun süre ısınmak zorundaydı ve çok su tüketiyordu.'],
['Ford Model T\'nin tasarımında belirleyici olan temel ilke hangisidir?',['Üretim için tasarım (design for production)','Yarış performansı','Lüks ve kişiselleştirme','Hava soğutmalı motor'],0,'Model T, tasarımı büyük ölçüde üretim gereksinimlerine göre belirlenen ilk araçlardandır.'],
['Seri üretimi mümkün kılan asıl teknik başarı nedir?',['Parçaların ölçü hassasiyeti ve birbirinin yerine takılabilmesi','Ahşap gövde kullanımı','Usta işçiliğin artması','Elektrikli motor kullanımı'],0,'Her işçi tek iş yaptığından tüm benzer parçaların birbirinin yerine takılabilmesi, yani yüksek ölçü hassasiyeti gerekir.'],
['Ford\'un 1913\'te Highland Park fabrikasında getirdiği yenilik hangisidir?',['Hareketli montaj hattı','Robotlu kaynak','Yalın üretim','Sıcak şekillendirme'],0,'Araçlar bir hat üzerinde sürekli hareket ederek işçiye geldi; montaj hızını hat belirledi.'],
['Aşağıdakilerden hangisi seri üretimin sakıncalarından biri değildir?',['Parçaların birbirinin yerine takılabilmesi','Tekdüze iş nedeniyle memnuniyetsizlik ve grevler','Büyük ve bürokratik fabrikalar','Düşük işçilik kalitesi'],0,'Değiştirilebilirlik seri üretimin ön koşulu ve avantajıdır, sakıncası değildir.'],
['VW Beetle\'ın çok satmasının sunulardaki iki nedeni hangisidir?',['Mekanik güvenilirlik ve geç paslanma','Yüksek hız ve konfor','Su soğutmalı sessiz motor','Monokok alüminyum gövde'],0,'Beetle eski stilli ve gürültülüydü ama güvenilirdi ve çabuk paslanmıyordu.'],
['Toyota\'nın geliştirdiği "yalın üretim"in özelliği hangisidir?',['Ekip çalışması, esnek makineler ve işi ilk seferde doğru yapma','Her işçinin tek bir işi tekrar etmesi','Planlı eskitme','Yalnızca tek model üretmek'],0,'Yalın üretimde işçiler ekip hâlinde çalışır, makineler hızla değiştirilebilir ve kalite önceliklidir.'],
['Erken tek parça (monokok) gövdelerin en büyük sorunu neydi?',['Kaynak bölgelerinde hızlı korozyon','Çok ağır olmaları','Üretimlerinin elle yapılması','Kalıp maliyetinin düşük olması'],0,'Punta kaynaklarının çevresinde ve ulaşılamayan bölgelerde ciddi paslanma görülüyordu.'],
['Cam elyaf kompozit gövdenin avantajı hangisidir?',['Paslanmaz ve kalıp maliyeti düşüktür, küçük seriler için uygundur','Metal parçalar kolay bağlanır','Malzeme çok ucuzdur','Seri üretimde preslenmiş çelikten hızlıdır'],0,'Kompozitler korozyona uğramaz, karmaşık şekiller ucuza yapılır; dezavantajı malzeme maliyeti ve metal bağlantı zorluğudur.'],
['Üreticilerin "platform stratejisi" kullanmasının amacı nedir?',['Her model için yeni şasi geliştirme maliyetinden kaçınmak','Aracı ağırlaştırmak','Sadece tek bir gövde tipi üretmek','Motor çeşitliliğini artırmak'],0,'Sınırlı sayıda şasi/güç aktarma düzeni iz genişliği, dingil mesafesi ve yüklere göre uyarlanarak birçok modelde kullanılır.'],
['"Üç kutu" gövde yapısı hangi araç tipini tanımlar?',['Sedan','Hatchback','Coupé','Pick-up'],0,'Önde motor, ortada yolcu, arkada ayrı bagaj bölmesi sedanın tipik yapısıdır.'],
['Sedan gövdede ön ve arka bölümlerin akordeon gibi katlanacak şekilde tasarlanmasının amacı nedir?',['Darbe enerjisini yutup yolcu kabinini korumak','Aracı hafifletmek','Aerodinamik direnci azaltmak','Bagaj hacmini artırmak'],0,'Ezilme bölgeleri darbeyi sönümler, yolcu kabini sağlam kalır.'],
['Station wagon (estate) araçlarda arka süspansiyonla ilgili tipik önlem nedir?',['Daha sert arka yaylar, bazen kendinden seviye ayarı','Arka süspansiyonun kaldırılması','Yaprak yay yerine stabilizatör','Daha yumuşak yaylar'],0,'Uzatılmış tavan ve büyük yük alanı ek yük taşıdığı için arkada daha sert yay kullanılır.'],
['Hafif ticari araçlarda binek araçtan farklı olarak hangi parçalar güçlendirilir?',['Debriyaj, fren ve süspansiyon','Koltuklar ve döşeme','Farlar ve aynalar','Radyo ve klima'],0,'Ticari kullanımın ek zorlanmasına dayanmaları için bu parçalar güçlendirilir.'],
['Bir çekici ile döner tabla üzerinden bağlanan yarı römork birleşimine ne denir?',['Mafsallı araç (çekici-dorse)','Kamyon-römork','Minibüs','Pick-up'],0,'Dorsenin yükünün bir kısmı çekici tarafından taşınır; dorse ayaklarına bırakılıp çekici başka dorseyle kullanılabilir.'],
['Şehir otobüslerinde motorun yatırılıp taban altına konmasının nedeni nedir?',['Ön kapıya yer açmak','Motoru soğutmak','Aracı ağırlaştırmak','Bagaj hacmini artırmak'],0,'Ön girişe yer kazanmak için motor yatık olarak taban altına yerleştirilir.'],
['Esnek takozlarla gövdeye bağlanan ayrı bir alt şasiye sahip yapı hangisidir?',['Body-on-frame','Space frame','Monokok','Central tunnel'],0,'Ayrı şasi (body-on-frame) özellikle pick-up ve kamyonlarda kullanılır.'],
['Düğüm noktalarında birleşen kirişlerden oluşan, düşük adetli üretime uygun şasi tipi hangisidir?',['Uzay kafes (space frame)','Merdiven şasi','Monokok','Body-on-frame'],0,'Rulo şekillendirme ve hidroform ile üretilen kafes yapı düşük hacimli ürünlere uygundur.'],
['Orta tünel (central tunnel) yapısının bir sakıncası nedir?',['Koltuk sayısını sınırlar','Çok ağırdır','Burulma rijitliği yoktur','Yalnızca kamyonlarda kullanılır'],0,'Aracın ortasından geçen büyük kiriş iç hacmi böler ve koltuk sayısını sınırlar.'],
['Bugün binek otomobillerde baskın olan gövde yapısı hangisidir?',['Tek parça (integral/monokok) gövde','Ahşap iskeletli gövde','Merdiven şasi','Omurga şasi'],0,'Büyük adetlerde daha hafif, rijit ve ucuz olduğu için monokok yapı baskındır.'],
['Dikdörtgen şasi çerçevesinin paralelkenara dönmesine ne ad verilir?',['Lozenging','Burulma','Sarkma','Burkulma'],0,'Lozenging, yol darbeleriyle çerçevenin paralelkenar şekline zorlanmasıdır.'],
['Lozenging\'i önlemek için merdiven şaside ne yapılır?',['Köşelere takviye levhası veya traversler arasına X takviye','Boyuna kirişleri inceltmek','Traversleri kaldırmak','Şasiyi dolu kesitli yapmak'],0,'Köşebent (gusset) levhaları veya çapraz (X) takviye çerçevenin açısını korur.'],
['Şasi kirişine delik açılması gerekiyorsa en uygun yer neresidir?',['Tarafsız eksen üzerinde (düşük gerilmeli bölge)','Alt flanşın ortası','Üst flanşın ortası','Kirişin orta açıklığında en dış lif'],0,'Tarafsız eksende eğilme gerilmesi sıfıra yakındır, delik dayanımı en az etkiler.'],
['Monokok gövdede B direği yük taşıma açısından nasıl çalışır?',['Gergi (çekme elemanı)','Basma çubuğu','Burulma yayı','Sönümleyici'],0,'Tabandan tavana uzanan B direği tavan raylarının ortasından tabana destek aktaran bir gergi gibi çalışır; A ve arka direkler ise basma çubuğu gibidir.'],
['Ortalama bir araçtaki metalin yaklaşık ne kadarı çeliktir?',['%60','%20','%90','%5'],0,'Sunulara göre çelik, araçtaki metalin yaklaşık %60\'ıdır.'],
['En yüksek dayanıma sahip ancak en az şekillenebilen çelik türü hangisidir?',['Bor/martenzit çeliği','Yumuşak çelik','HSLA','HSS'],0,'Martenzit en sert ve dayanıklı faz; bor çelikleri ~1200–1800 MPa dayanıma ulaşır ama zor şekillenir.'],
['HSLA çeliklerinde dayanım hangi elementlerle mikroalaşımlama yapılarak artırılır?',['Titanyum, vanadyum, niyobyum','Krom, nikel, molibden','Bakır, çinko, kalay','Kurşun, kükürt, fosfor'],0,'HSLA, karbon-mangan çeliğine Ti, V veya Nb eklenerek elde edilir.'],
['6000 serisi alüminyum alaşımının özelliği nedir?',['Si ve Mg içerir, ısıl işlemle sertleştirilebilir','Sadece Mg içerir, ısıl işlem uygulanamaz','Saf alüminyumdur','Bakır alaşımlıdır, uçak gövdelerinde kullanılır'],0,'6000 serisinde Si ve Mg magnezyum silisür oluşturur ve alaşım ısıl işleme uygundur.'],
['Sıcak şekillendirmede bor çeliği sac yaklaşık hangi sıcaklığa ısıtılır?',['950 °C','250 °C','500 °C','1500 °C'],0,'Sac ~950 °C\'ye ısıtılıp su soğutmalı kalıpta aynı anda şekillendirilir ve su verilir.'],
['Sıcak şekillendirme ile üretilen tipik gövde parçası hangisidir?',['B direği','Kaput iç sacı','Döşeme paneli','Ayna kapağı'],0,'B direği, marşpiyel, tavan çerçevesi ve tampon kirişi gibi çarpışma kritik parçalar sıcak şekillendirilir.'],
['Farklı kalınlık ve kalitedeki sacları lazer kaynakla birleştirip "en iyi malzemeyi en iyi yere" koyma yöntemi hangisidir?',['Tailor welded blank (terzi işi sac)','Kendinden delen perçin','Akış delmeli vida','Sıcak şekillendirme'],0,'TWB/TRB ile bir parçanın farklı bölgelerinde farklı kalınlık ve kalite kullanılır.'],
['Dizel motorda yanma nasıl başlar?',['Sıkıştırılmış sıcak havaya püskürtülen yakıt kendiliğinden tutuşur','Buji kıvılcımıyla','Kızdırma bujisi sürekli ateşler','Karbüratörde başlar'],0,'Dizel sıkıştırma ile ateşlemelidir; yüksek sıkıştırma havayı yakıtın tutuşma sıcaklığının üzerine ısıtır.'],
['Benzinli motorun sıkıştırma oranını sınırlayan olay hangisidir?',['Vuruntu','Tutuşma gecikmesi','Kavitasyon','Kaster'],0,'Sıkıştırma oranı yükseldikçe karışımın kendiliğinden tutuşması (vuruntu) riski artar.'],
['Benzinli motorda güç (yük) nasıl ayarlanır?',['Gaz kelebeği ile giren karışım miktarı ayarlanır','Sadece püskürtülen yakıt miktarı değiştirilir','Sıkıştırma oranı değiştirilir','Soğutma sıcaklığı değiştirilir'],0,'Otto motorunda nicelik ayarı yapılır; dizelde kelebek yoktur, yakıt miktarı ayarlanır.'],
['Sıvı soğutmalı motorda termostatın görevi nedir?',['Motor soğukken sıvının radyatöre gitmesini engelleyip motorun çabuk ısınmasını sağlamak','Sıvıyı pompalamak','Kabin havasını soğutmak','Yağ basıncını ayarlamak'],0,'Termostat çalışma sıcaklığına gelinceye kadar kapalı kalır, sonra açılarak sıvıyı radyatöre yönlendirir.'],
['Radyatör kapağının basınçlı olmasının amacı nedir?',['Soğutma sıvısının kaynama noktasını yükseltmek','Sıvıyı dondurmak','Yağ kaçağını önlemek','Fanı çalıştırmak'],0,'Sistem basıncı arttıkça kaynama sıcaklığı yükselir, buharlaşma kayıpları önlenir.'],
['Hava soğutmalı motorlarda yüzey alanını artırmak için ne kullanılır?',['Silindir ve kapaktaki kanatçıklar','Su ceketleri','Termostat','Antifriz'],0,'Kanatçıklar ısı transfer yüzeyini büyütür; fan havayı aralarından geçirir.'],
['Uzun dingil mesafesinin avantajı hangisidir?',['Daha fazla iç hacim ve sürüş konforu','Daha iyi park manevrası','Daha düşük maliyet','Daha düşük ağırlık'],0,'Uzun dingil mesafesi iç hacmi, konforu ve güvenliği artırır; kısa olan manevra kabiliyetini artırır.'],
['Alçak ağırlık merkezinin etkisi hangisidir?',['Yalpa ve yunuslama azalır, yol tutuş iyileşir','Eğimde arka aks yükü artar','Viraj kararlılığı azalır','Lastik aşınması artar'],0,'Alçak AM yol tutuşu ve güvenliği artırır, yalpa ve yunuslamayı azaltır.'],
['Rijit aksın yalnızca iki yaprak yayla gövdeye bağlandığı düzenin adı nedir?',['Hotchkiss tahriki','McPherson','Multi-link','Watt bağlantısı'],0,'Hotchkiss düzeninde tork ve fren kuvvetini de yaprak yaylar taşır; aks sarılma eğilimi gösterir.'],
['Rijit arka aksın yana kaymasını önleyen eleman hangisidir?',['Panhard çubuğu','Stabilizatör','Amortisör','Anti-tramp çubuğu'],0,'Panhard çubuğu (veya Watt bağlantısı) aksın gövdeye göre yanal hareketini sınırlar.'],
['Helezon yaylı araçlarda viraj denge çubuğu (stabilizatör) neden gerekir?',['Helezon yaylar yumuşak olduğundan yalpa rijitliği düşüktür','Fren mesafesini kısaltmak için','Motor titreşimini almak için','Lastik basıncını ayarlamak için'],0,'Konfor için yumuşak olan helezon yaylar virajda gövdenin fazla yatmasına izin verir; stabilizatör yalpa rijitliğini artırır.'],
['Ön ve arka yalpa merkezlerini birleştiren çizgiye ne denir?',['Yalpa ekseni','Tarafsız eksen','Direksiyon ekseni','Dingil mesafesi'],0,'Gövde virajda yalpa ekseni etrafında yatar.'],
['Çift salıncaklı süspansiyonda yalpa merkezi hangi teoremle bulunur?',['Kennedy (üç merkez) teoremi','Bernoulli teoremi','Castigliano teoremi','Paralel eksen teoremi'],0,'Kolların uzantılarından ani dönme merkezi, sonra Kennedy teoremi ile yalpa merkezi bulunur.'],
['Önden bakıldığında tekerleğin düşeyle yaptığı açı hangisidir?',['Kamber','Kaster','Toe','İtki açısı'],0,'Kamber önden/arkadan görünüşte tekerleğin düşeye göre eğimidir; nötrde tipik −2°…+2°.'],
['Toe ayarı doğrudan hangi performansları etkiler?',['Lastik aşınması, doğrultu kararlılığı ve virajlara giriş','Motor gücü ve yakıt tüketimi','Fren soğutması','Koltuk konforu'],0,'Sunuda toe ayarının bu üç performansı etkilediği vurgulanır.'],
['Pozitif kasterin sağladığı başlıca fayda nedir?',['Direksiyonun düz konuma kendiliğinden dönmesi ve doğrultu kararlılığı','Lastik iç kenarının aşınması','Daha kısa fren mesafesi','Daha alçak ağırlık merkezi'],0,'Pivot ekseni yere temas noktasının önünde değdiğinden tekerlek düz konuma geri toplanır.'],
['Pistonun ÜÖN ile AÖN arasında aldığı yola ne ad verilir?',['Kurs (strok)','Silindir çapı','Yanma odası','Supap bindirmesi'],0,'Kurs, pistonun iki ölü nokta arasındaki yoludur ve krank yarıçapının iki katıdır.'],
['Sıkıştırma oranının tanımı aşağıdakilerden hangisidir?',['(Strok hacmi + yanma odası hacmi) / yanma odası hacmi','Strok hacmi / yanma odası hacmi','Silindir çapı / kurs','Emme basıncı / egzoz basıncı'],0,'ε = (V_h + V_c)/V_c; piston AÖN’deyken toplam hacmin ÜÖN’deki hacme oranıdır.'],
['Dört zamanlı bir motorda eksantrik mili krank miline göre hangi oranda döner?',['Yarı devirle (1:2)','Aynı devirle','İki katı devirle','Dört katı devirle'],0,'Her supap bir çevrimde (krankın iki turu) bir kez açıldığından eksantrik mili krankın yarı devriyle döner.'],
['Supap bindirmesi neyi ifade eder?',['ÜÖN civarında emme ve egzoz supaplarının birlikte açık kaldığı süre','Supabın yuvasından taşması','İki supabın aynı anda kapalı olması','Supap ile piston arasındaki boşluk'],0,'Bindirme sırasında yanmış gazlar dışarı çıkarken taze dolgu girmeye başlar; silindir daha iyi süpürülür.'],
['İki zamanlı motorların yakıt tüketiminin ve emisyonunun yüksek olmasının başlıca nedeni nedir?',['Süpürme sırasında taze karışımın bir kısmının egzoza kaçması','Supap sayısının fazla olması','Sıkıştırma oranının çok yüksek olması','Volanın ağır olması'],0,'Egzoz ve süpürme kanalları aynı anda açıkken taze dolgunun bir kısmı yanmadan dışarı çıkar.'],
['Turboşarjın kompresörünü döndüren enerji nereden gelir?',['Egzoz gazının türbinde genişlemesinden','Doğrudan krank milinden kayışla','Aküden elektrik motoruyla','Soğutma suyundan'],0,'Turboşarjda egzoz türbini ile kompresör aynı mil üzerindedir; mekanik kompresör ise krank milinden tahrik edilir.'],
['Ara soğutucunun (intercooler) görevi nedir?',['Sıkıştırılan emme havasını soğutup yoğunluğunu artırmak','Motor yağını soğutmak','Egzoz gazını soğutup sesi azaltmak','Klimanın kondenserini soğutmak'],0,'Sıkıştırmada ısınan havanın yoğunluğu düşer; soğutulunca silindire daha fazla hava kütlesi girer.'],
['Benzinli motorda üç yollu katalitik konvertörün verimli çalışması için ne gerekir?',['Karışımın stokiyometriğe yakın tutulması (lambda ≈ 1)','Karışımın çok fakir tutulması','Egzozun suyla soğutulması','Partikül filtresinin önüne konması'],0,'CO/HC oksidasyonu ve NOx indirgemesi aynı anda ancak stokiyometrik civarda verimlidir; lambda sondası bunu sağlar.'],
['Dizel motorlarda NOx’u üre (AdBlue) püskürterek azaltan sistem hangisidir?',['SCR (seçici katalitik indirgeme)','DPF','Üç yollu katalizör','Turboşarj'],0,'SCR’de üreden açığa çıkan amonyak NOx’u azot ve suya indirger.'],
['Ateşleme avansı ne demektir?',['Kıvılcımın piston ÜÖN’ye ulaşmadan biraz önce verilmesi','Kıvılcımın AÖN’de verilmesi','Yakıtın emme zamanında püskürtülmesi','Supapların erken kapanması'],0,'Yanmanın tamamlanması zaman aldığından kıvılcım ÜÖN’den önce verilir; devir arttıkça avans büyür.'],
['Volanın motordaki görevi nedir?',['Krank milindeki hız dalgalanmalarını azaltmak','Supapları açmak','Yağı dolaştırmak','Yakıtı püskürtmek'],0,'Volan dönme ataletiyle iş zamanında aldığı enerjiyi diğer zamanlarda geri vererek dönüşü düzgünleştirir.'],
['Dört silindirli bir motorda her silindirin strok hacmi 400 cm³ ise motor hacmi kaçtır?',['1,6 L','0,4 L','0,8 L','3,2 L'],0,'Silindir hacmi = silindir sayısı × strok hacmi = 4 × 400 = 1600 cm³ = 1,6 L.']
],
open:[
['Toe açısını çizerek anlatınız. Toe-in ve toe-out aracın davranışını nasıl etkiler?','Üstten görünüşte iki ön tekerlek çizilir; tekerleklerin ön uçları arasındaki mesafe arka uçlarından küçükse toe-in (içe toplanma), büyükse toe-out. Toe; lastik aşınmasını, düz gidiş kararlılığını ve virajlara giriş davranışını etkiler. Toe-in düz yolda kararlılık, toe-out daha çevik direksiyon tepkisi sağlar; aşırısı lastik aşındırır.'],
['Kamber ve kaster açılarını tanımlayıp şekil üzerinde gösteriniz.','Kamber: önden bakışta tekerleğin düşeyle açısı (üst dışa yatık pozitif, içe yatık negatif; nötrde ~−2°…+2°). Kaster: yandan bakışta direksiyon pivot ekseninin düşeyle açısı; pozitif kasterde eksen yere temas noktasının önünde değer ve tekerleği düz konuma geri toplar.'],
['Body-on-frame ve monokok (unibody) gövdeyi karşılaştırınız.','Body-on-frame: ayrı şasi + esnek takozlarla bağlı gövde; ağır yük, kamyon/pick-up, az adetli üretim, onarımı kolay, ağır. Monokok: şasi ile gövde tek parça; büyük adetlerde daha hafif, rijit ve ucuz; binek araçlarda baskın; ezilme bölgeleriyle çarpışma enerjisini yönetir.'],
['Şasiye etki eden yük türlerini sayınız ve kısaca açıklayınız.','Eğilme (ağırlıkla sarkma), yol darbelerinin oluşturduğu şekil değiştirmeler, lozenging (çerçevenin paralelkenara dönmesi), burulma (bir köşenin kalkması). Gövde hafif ama bunlara karşı dirençli olmalıdır.'],
['Seri üretimin avantaj ve dezavantajlarını Ford Model T örneği üzerinden tartışınız.','Avantaj: düşük maliyet, hızlı üretim, değiştirilebilir parçalar, üretim için tasarım, hareketli montaj hattı (1913). Dezavantaj: tekdüze iş, memnuniyetsizlik ve grevler, bürokratik büyük fabrikalar, düşük kalite, planlı eskitme anlayışı.'],
['Benzinli ve dizel motorları ateşleme, sıkıştırma oranı, karışım oluşumu ve güç ayarı bakımından karşılaştırınız.','Benzinli: buji ile ateşleme, düşük sıkıştırma (vuruntu sınırı), homojen karışım, kelebekle nicelik ayarı. Dizel: sıkıştırma ile ateşleme, yüksek sıkıştırma, silindire hava alınıp yakıt püskürtülür, yakıt miktarıyla nitelik ayarı; daha verimli ve düşük devirde yüksek torklu.'],
['Sıvı soğutma sisteminin elemanlarını ve görevlerini açıklayınız.','Su pompası (dolaşım), termostat (soğuk motorda radyatörü devre dışı bırakır, çabuk ısınma), radyatör (sıvıdan havaya ısı), fan (düşük hızda hava akışı), basınçlı kapak ve genleşme kabı (kaynama noktasını yükseltir), antifriz (donma ve korozyon), kalorifer peteği.'],
['Bağımlı ve bağımsız süspansiyonu karşılaştırınız; birer örnek veriniz.','Bağımlı: sağ-sol tekerlek rijit aksla bağlı, biri yaylanınca diğeri etkilenir; basit, dayanıklı, ağır taşıtlar (yaprak yaylı rijit aks, Hotchkiss). Bağımsız: her tekerlek ayrı hareket eder; daha iyi konfor ve yol tutuş (çift salıncak, McPherson, multi-link, trailing arm).'],
['Yalpa merkezi ve yalpa eksenini tanımlayınız. Stabilizatörün görevi nedir?','Yalpa merkezi: tekerleğin gövdeye göre ani dönme merkezi (Kennedy teoremi ile). Yalpa ekseni: ön ve arka yalpa merkezlerini birleştiren çizgi. Stabilizatör: sağ-sol tekerleği burulma çubuğuyla bağlayıp yalpa rijitliğini artırır, virajda gövde yatmasını azaltır.'],
['Gövdede kullanılan çelik sınıflarını dayanımlarına göre sıralayınız; sıcak şekillendirmenin neden kullanıldığını açıklayınız.','Yumuşak çelik (≤270 MPa) < HSS (250–550) < HSLA (~800) / AHSS (akma >550) < UHSS (≥780) < bor/martenzit (1200–1800). Çok yüksek dayanımlı çelikler soğukta çatlar; ~950 °C\'de şekillendirilip kalıpta su verilerek hafif ve çarpışmaya dayanıklı parçalar (B direği, marşpiyel) elde edilir.'],
['Bir silindir çizerek ÜÖN, AÖN, kurs, strok hacmi ve yanma odası hacmini gösteriniz; sıkıştırma oranını tanımlayınız.','Piston en üstte ÜÖN, en altta AÖN; aradaki yol kurs s. Strok hacmi V_h = (πD²/4)·s, ÜÖN’de kalan hacim yanma odası V_c. Sıkıştırma oranı ε = (V_h + V_c)/V_c. Benzinlide ~8–12, dizelde ~14–22.'],
['İki zamanlı ve dört zamanlı motorları çalışma, yapı ve kullanım yönünden karşılaştırınız.','Dört zamanlı: çevrim iki krank turunda, supaplı, daha verimli ve temiz; ağır ve karmaşık. İki zamanlı: çevrim tek turda, supap yerine kanallar, aynı hacimde daha çok güç, basit ve hafif; süpürme kayıpları nedeniyle tüketim ve emisyon yüksek. Kullanım: küçük motosikletler, bahçe makineleri; büyük gemi dizelleri.'],
['Turboşarjlı bir motorda havanın emmeden silindire kadar izlediği yolu ve elemanların görevlerini anlatınız.','Hava filtresi → turboşarj kompresörü (egzoz türbiniyle döner, havayı sıkıştırır) → ara soğutucu (havayı soğutup yoğunluğu artırır) → gaz kelebeği/emme manifoldu → emme supabı → silindir. Egzoz gazı türbini döndürür; aşırı basınç wastegate ile sınırlanır.'],
['Dizel motorlarda kullanılan egzoz son işlem sistemlerini (EGR, DPF, SCR) açıklayınız.','EGR: egzozun bir kısmını emmeye geri verip yanma sıcaklığını ve NOx’u düşürür. DPF: isi (partikül) tutar, birikince yüksek sıcaklıkta yakarak rejenere olur. SCR: üre (AdBlue) püskürterek amonyakla NOx’u azot ve suya indirger.']
]
}];
/* Enerji Sistemlerinde Sürdürülebilirlik: konu özeti + sözel test. */
const FIG_RUZGAR=SZF('Rüzgâr türbininin güç eğrisi: devreye girme, anma ve devreden çıkma hızları',
sL(60,200,590,200,'var(--ink)',2)+sL(60,200,60,30,'var(--ink)',2)+sT(590,185,'Rüzgâr hızı, V','end')+sT(66,24,'Elektrik gücü','start')+
sL(60,60,590,60,'var(--mut)',1,'4 4')+sT(54,64,'Anma','end')+
sP('M60 200H'+(60+3.5*17)+Array.from({length:18},(_,i)=>{const v=3.5+i*0.5,r=Math.min(1,(v**3-3.5**3)/(12**3-3.5**3));return 'L'+(60+v*17).toFixed(1)+' '+(200-140*r).toFixed(1)}).join('')+'H'+(60+25*17)+'V200H590','var(--co)',3)+
sL(60+3.5*17,200,60+3.5*17,210,'var(--ink)',2)+sT(60+3.5*17,224,'devreye girme (~3–4 m/s)','middle')+
sL(60+12*17,60,60+12*17,210,'var(--mut)',1.2,'4 4')+sT(60+12*17,248,'anma hızı (~11–14 m/s)','middle')+
sL(60+25*17,60,60+25*17,210,'var(--hot)',1.5,'4 4')+sT(60+25*17,224,'devreden çıkma (~25 m/s)','middle')+
sT(60+7.5*17,110,'P ∝ V³ bölgesi','middle')+sT(60+18.5*17,50,'güç sabit (kanat açısı ayarı)','middle'),262);
SOZEL.push({
id:'enerji',course:32,slug:'enerji-sistemlerinde-surdurulebilirlik-konu-ozeti-sozel-test',name:'Konu özeti ve sözel test',
title:'Enerji Sistemlerinde Sürdürülebilirlik Konu Özeti ve Sözel Test',
desc:'Enerji Sistemlerinde Sürdürülebilirlik dersi için konu özeti: sürdürülebilir kalkınma, enerji kaynakları, fosil yakıtlar ve emisyonlar, sera etkisi, nükleer, güneş, rüzgâr, hidroelektrik, jeotermal, biyokütle ve biyogaz, hidrojen ve yakıt hücreleri, verim ve ekserji, enerji ekonomisi. Çoktan seçmeli test ve açık uçlu sınav soruları.',
intro:'Bu ders büyük ölçüde sözel: sınavda tanım, karşılaştırma, avantaj-dezavantaj ve kısa hesap soruları gelir. Bu sayfada konuları kısa ve düzenli bir özet hâlinde topladık; sonunda kendini deneyebileceğin çoktan seçmeli bir test ve açık uçlu sınav tarzı sorular var. Sayısal kısımlar için ilgili hesap araçlarına bağlantı verdik.',
sec:[
['Sürdürülebilirlik ve enerji kaynakları',`
<p><b>Sürdürülebilir kalkınma.</b> En çok kullanılan tanım 1987 tarihli Brundtland Raporu'ndan gelir: bugünün ihtiyaçlarını, gelecek nesillerin kendi ihtiyaçlarını karşılama imkânından ödün vermeden karşılamak. Sürdürülebilirliğin üç ayağı vardır: <b>çevre</b> (kaynakları tüketmemek, kirletmemek), <b>ekonomi</b> (uygun maliyet, enerji arz güvenliği) ve <b>toplum</b> (enerjiye erişim, sağlık, istihdam). Enerji sistemi için bu; kaynağın tükenmemesi, çevresel etkinin düşük olması ve enerjinin verimli kullanılması demektir.</p>
<p><b>Birincil ve ikincil enerji.</b> Birincil kaynaklar doğada hazır bulunur: kömür, petrol, doğal gaz, uranyum, güneş, rüzgâr, akan su, jeotermal ısı, biyokütle. İkincil enerji bunların dönüştürülmesiyle elde edilen taşıyıcılardır: elektrik, benzin ve dizel gibi rafineri ürünleri, hidrojen. İkincil enerji üretilirken mutlaka bir dönüşüm kaybı oluşur.</p>
<p><b>Yenilenebilir ve yenilenemez.</b> Kullanıldığından daha hızlı ya da aynı hızda yerine konan kaynaklar <b>yenilenebilir</b>dir (güneş, rüzgâr, hidro, jeotermal, biyokütle, dalga ve gelgit). Oluşması milyonlarca yıl süren fosil yakıtlar ve sınırlı rezervi olan uranyum <b>yenilenemez</b>dir. Dünyanın birincil enerji tüketiminin yaklaşık %80'i hâlâ fosil yakıtlardan karşılanır.</p>
<p><b>Kaynağın kökeni.</b> Rüzgâr (güneşin atmosferi farklı ısıtması), hidro (buharlaşma ve yağış döngüsü), biyokütle (fotosentez) ve dalga enerjisi aslında dolaylı güneş enerjisidir; fosil yakıtlar da milyonlarca yıl önce depolanmış güneş enerjisidir. Güneşten bağımsız olanlar <b>jeotermal</b> (yerkürenin iç ısısı ve radyoaktif bozunma), <b>gelgit</b> (Ay ve Güneş'in çekimi) ve <b>nükleer</b> enerjidir.</p>
<p><b>Yenilenebilir kaynakların genel sorunları.</b> Enerji yoğunluğu düşüktür (büyük alan gerekir), güneş ve rüzgâr <b>kesintili</b>dir (depolama ya da yedek kapasite ister), ilk yatırım yüksek, işletme maliyeti düşüktür ve uygun yer coğrafyaya bağlıdır.</p>`],
['Fosil yakıtlar, yanma ve emisyonlar',`
<p><b>Yanma.</b> Yakıttaki karbon, hidrojen ve kükürt oksijenle tepkimeye girer. Tam yanmada karbon CO₂'ye, hidrojen H₂O'ya, kükürt SO₂'ye dönüşür: 12 kg C'den 44 kg CO₂, 32 kg S'den 64 kg SO₂ çıkar. Santralde gereken yakıt debisi ṁ = Ẇ_e / (η · ısıl değer) olduğundan <b>aynı elektrik için yakılan yakıt, dolayısıyla CO₂ verimle ters orantılıdır</b>. Hesabı {{arac:yakitemisyon|yakıt tüketimi ve CO₂ emisyonu aracı}} ile adım adım yapabilirsin.</p>
<p><b>Üst ve alt ısıl değer.</b> Üst ısıl değerde (HHV) ürünlerdeki su buharının yoğuşma ısısı da hesaba katılır; alt ısıl değerde (LHV) su buhar olarak kalır. Hidrojeni çok olan yakıtlarda fark büyüktür (metanda HHV ≈ 55.530 kJ/kg, LHV ≈ 50.050 kJ/kg).</p>
<p><b>Birim ısı başına CO₂.</b> Karbon oranı yüksek, hidrojen oranı düşük yakıtlar aynı ısı için daha çok CO₂ verir. Aşağıdaki değerler tam yanma ve üst ısıl değerle hesaplandı:</p>
<table class="tbl"><thead><tr><th>Yakıt</th><th>Bileşim</th><th>HHV [kJ/kg]</th><th>g CO₂ / MJ ısı</th></tr></thead><tbody>
<tr><td>Karbon (kömüre yakın)</td><td>C</td><td>32.800</td><td>111,8</td></tr>
<tr><td>Kalıntı yağ</td><td>%85,6 C</td><td>42.500</td><td>73,9</td></tr>
<tr><td>Damıtılmış yağ</td><td>%87,2 C</td><td>45.200</td><td>70,7</td></tr>
<tr><td>Dizel</td><td>≈ C₁₂H₂₂</td><td>46.100</td><td>69,0</td></tr>
<tr><td>Benzin</td><td>≈ C₈H₁₅</td><td>47.300</td><td>67,0</td></tr>
<tr><td>Metan (doğal gaz)</td><td>CH₄</td><td>55.530</td><td>49,5</td></tr>
</tbody></table>
<p>Kömürden doğal gaza geçmek, ısı başına CO₂'yi yaklaşık yarıya indirir. Doğal gaz kombine çevrim santralleri kömür santrallerinden daha verimli de olduğu için elektrik başına fark daha da büyür.</p>
<p><b>Başlıca kirleticiler.</b></p>
<ul>
<li><b>CO₂:</b> zehirli değildir ama en önemli sera gazıdır.</li>
<li><b>CO:</b> eksik yanmada (yetersiz hava, düşük sıcaklık, kötü karışım) oluşur; kandaki hemoglobine bağlanarak oksijen taşınmasını engeller, zehirlidir.</li>
<li><b>SO₂:</b> yakıttaki kükürtten gelir; atmosferde sülfürik aside dönüşerek <b>asit yağmuruna</b> yol açar. Kömür ve kalıntı yağ başlıca kaynaklardır.</li>
<li><b>NOₓ:</b> çoğunlukla havadaki azotun yüksek alev sıcaklığında oksitlenmesiyle oluşur. Asit yağmuruna, yer seviyesi ozona ve fotokimyasal sise katkı yapar.</li>
<li><b>Yanmamış hidrokarbonlar (HC, uçucu organik bileşikler):</b> güneş ışığında NOₓ ile tepkimeye girerek <b>fotokimyasal sis</b> (smog) ve ozon oluşturur.</li>
<li><b>Partikül madde (PM):</b> kül ve is; solunum yollarına zarar verir. Kömür ve dizel başlıca kaynaklardır.</li>
</ul>
<p><b>Azaltma yöntemleri.</b> SO₂ için düşük kükürtlü yakıt ve <b>baca gazı desülfürizasyonu</b> (kireçtaşı ile yıkama); NOₓ için alev sıcaklığını düşüren <b>düşük NOₓ brülörleri</b>, kademeli yanma, baca gazı geri besleme ve amonyak/üre ile <b>seçici katalitik indirgeme (SCR)</b>; partikül için <b>elektrostatik filtre</b> ve torba filtre; CO ve HC için iyi karışım, yeterli hava ve katalitik oksidasyon.</p>`],
['Sera etkisi, küresel ısınma ve iklim',`
<p><b>Sera etkisi.</b> Güneşten gelen kısa dalga ışınım atmosferden büyük ölçüde geçer ve yeryüzünü ısıtır. Isınan yüzey uzun dalga (kızılötesi) ışınım yayar; CO₂, su buharı ve metan gibi gazlar bu ışınımın bir kısmını soğurup geri yayar. Doğal sera etkisi olmasaydı yeryüzünün ortalama sıcaklığı donma noktasının epey altında olurdu. Sorun, insan kaynaklı emisyonlarla bu etkinin <b>güçlenmesidir</b>.</p>
<p><b>Başlıca sera gazları.</b> CO₂ (fosil yakıt yanması, ormansızlaşma, çimento üretimi), metan CH₄ (doğal gaz kaçakları, hayvancılık, çeltik, çöp sahaları), diazot monoksit N₂O (gübreler), florlu gazlar (soğutucu akışkanlar). Gazların etkisi <b>küresel ısınma potansiyeli (GWP)</b> ile CO₂'ye göre karşılaştırılır; 100 yıllık ölçekte metan CO₂'den yaklaşık 25–30 kat daha etkilidir. Bu yüzden biyogaz ve çöp gazındaki metanı yakmak, havaya salmaktan iklim açısından çok daha iyidir.</p>
<p><b>Sonuçları.</b> Ortalama sıcaklık artışı, buzulların erimesi ve deniz seviyesinin yükselmesi, aşırı hava olaylarının sıklaşması, kuraklık ve su kaynaklarının azalması, ekosistemlerin bozulması.</p>
<p><b>Uluslararası çerçeve.</b> BM İklim Değişikliği Çerçeve Sözleşmesi (1992), gelişmiş ülkelere sayısal azaltım hedefi koyan Kyoto Protokolü (1997) ve ısınmayı sanayi öncesine göre 2 °C'nin, mümkünse 1,5 °C'nin altında tutmayı hedefleyen Paris Anlaşması (2015). Türkiye Paris Anlaşması'nı 2021'de onayladı ve 2053 net sıfır emisyon hedefini açıkladı.</p>
<p><b>CO₂'yi azaltmanın yolları.</b> Enerji verimliliği (aynı hizmet için daha az yakıt), kömürden doğal gaza geçiş, yenilenebilir ve nükleer enerji payını artırmak, ulaşımda elektrifikasyon, <b>karbon yakalama ve depolama</b> (CO₂'yi baca gazından ayırıp yer altındaki uygun katmanlara basmak) ve ormanlar gibi karbon yutaklarını korumak.</p>`],
['Nükleer enerji',`
<p><b>Fisyon.</b> U-235 çekirdeği bir nötron yakalayınca iki küçük çekirdeğe bölünür ve 2–3 yeni nötron açığa çıkar. Ürünlerin toplam kütlesi biraz azalır; bu <b>kütle kusuru</b> E = mc² ile enerjiye dönüşür. 1 kg U-235'in tamamen bölünmesi yaklaşık 6,73 × 10¹⁰ kJ ısı verir; bu, yaklaşık 3000 ton kömürün yanma ısısından fazladır. Açığa çıkan nötronlar başka çekirdekleri böldüğünde <b>zincirleme tepkime</b> oluşur. Yakıt ihtiyacını {{arac:nukleer|nükleer yakıt ihtiyacı aracı}} ile hesaplayabilirsin.</p>
<p><b>Zenginleştirme.</b> Doğal uranyumun yalnızca yaklaşık %0,7'si fisyon yapabilen U-235'tir, gerisi U-238'dir. Hafif su reaktörleri için U-235 oranı genellikle %3–5'e çıkarılır. Ağır sulu reaktörler (CANDU) doğal uranyumla çalışabilir.</p>
<p><b>Reaktörün elemanları.</b></p>
<ul>
<li><b>Yakıt çubukları:</b> uranyum dioksit peletleri, zirkonyum alaşımı zarf içinde.</li>
<li><b>Moderatör (yavaşlatıcı):</b> hızlı nötronları fisyona daha yatkın yavaş (termal) nötronlara dönüştürür; hafif su, ağır su ya da grafit.</li>
<li><b>Kontrol çubukları:</b> kadmiyum, hafniyum veya bor gibi nötron soğurucular; içeri sürülünce tepkime yavaşlar, acil durumda reaktörü durdurur.</li>
<li><b>Soğutucu:</b> çekirdekteki ısıyı taşır; çoğunlukla su.</li>
<li><b>Basınç kabı ve koruma kabı (containment):</b> radyoaktif maddenin dışarı çıkmasını önleyen kalın çelik ve betonarme bariyerler.</li>
</ul>
<p><b>Reaktör tipleri.</b> <b>Basınçlı su reaktöründe (PWR)</b> birincil devredeki su yüksek basınç nedeniyle kaynamaz; ısı buhar üreticisinde ikincil devreye aktarılır, türbine radyoaktif olmayan buhar gider. Akkuyu santralinin VVER-1200 reaktörleri bu tiptir (4 × 1200 MW). <b>Kaynar su reaktöründe (BWR)</b> su reaktörün içinde kaynar ve buhar doğrudan türbine gider. Reaktör dışında santral, Rankine çevrimiyle çalışan bir buhar santraline benzer.</p>
<p><b>Füzyon.</b> Hafif çekirdeklerin (döteryum, trityum) birleşmesidir; yakıtı bol, uzun ömürlü atığı azdır ama milyonlarca derecelik plazmayı tutmak gerektiğinden henüz ticari elektrik üretimi yoktur.</p>
<p><b>Değerlendirme.</b> Avantajları: işletmede neredeyse sıfır CO₂, çok az yakıtla çok büyük enerji, hava koşullarından bağımsız ve yüksek kapasite faktörüyle sürekli (baz yük) üretim. Dezavantajları: uzun ömürlü <b>radyoaktif atık</b>, düşük olasılıklı ama ağır sonuçlu kaza riski (Three Mile Island 1979, Çernobil 1986, Fukuşima 2011), çok yüksek ilk yatırım ve uzun yapım süresi, yakıt teknolojisinde dışa bağımlılık ve silahlanma kaygısı.</p>`],
['Güneş enerjisi',`
<p><b>Güneş ışınımı.</b> Atmosferin dışında güneşe dik yüzeye gelen ışınım (güneş sabiti) yaklaşık 1367 W/m²'dir. Atmosferde soğurma ve saçılma nedeniyle açık bir öğle vaktinde yeryüzünde dik yüzeye yaklaşık 1000 W/m² ulaşır. Yüzeye gelen toplam ışınım <b>doğrudan (direkt)</b> ve <b>yayılı (difüz)</b> bileşenlerden oluşur. Panel ve kolektörler, güneşi en uzun süre görecek açıyla yerleştirilir; kuzey yarım kürede güneye bakan ve eğimi enleme yakın bir yüzey yıllık toplamda iyi sonuç verir.</p>
<p><b>Güneş ısıl sistemleri.</b> <b>Düz plakalı kolektörlerde</b> koyu renkli soğurucu levha ışınımı soğurur, altındaki borulardaki sıvı ısınır; üstteki cam ısı kaybını azaltır. <b>Vakum tüplü kolektörlerde</b> vakum taşınım kaybını neredeyse ortadan kaldırır, soğukta ve yüksek sıcaklıkta verim daha iyidir. Kolektör verimi, faydalı ısının yüzeye gelen ışınıma oranıdır: η = Q̇_faydalı / (G · A). Ayrıntı için {{arac:kolektor|güneş kolektörü verimi aracı}}.</p>
<p><b>Yoğunlaştırıcı güneş santralleri (CSP).</b> Aynalar yalnızca doğrudan ışınımı bir alıcıya odaklar ve yüksek sıcaklıkta buhar üretip türbin çevirir: parabolik oluk, güç kulesi (merkezi alıcı), parabolik çanak ve Fresnel sistemleri. Erimiş tuz depolamasıyla gece de üretim yapabilir; ancak bol doğrudan ışınım alan bölgeler gerekir.</p>
<p><b>Fotovoltaik (PV).</b> Yarı iletken (çoğunlukla silisyum) hücrede foton, elektronları serbest bırakır ve p-n eklemi doğru akım üretir (<b>fotovoltaik etki</b>). Hücreler seri-paralel bağlanarak panel, paneller de dizi oluşturur; evirici (inverter) doğru akımı alternatif akıma çevirir. Ticari panel verimi yaklaşık %15–22'dir; monokristal silisyum en verimli, polikristal daha ucuz, ince film en ucuz ama en düşük verimlidir. <b>Sıcaklık arttıkça PV verimi düşer</b>; bu yüzden panel arkasının havalanması önemlidir. Üretimi {{arac:pv|güneş paneli üretimi aracı}} ile tahmin edebilirsin.</p>
<p><b>Pasif güneş.</b> Bina yönlendirmesi, güneye bakan geniş camlar, ısıl kütle (Trombe duvarı) ve saçaklarla mekanik ekipman olmadan ısıtma ve gölgeleme sağlanır.</p>`],
['Rüzgâr enerjisi',`
<p><b>Rüzgârdaki güç.</b> Kanatların süpürdüğü A alanından V hızıyla geçen havanın kinetik enerji akışı P = ½ · ρ · A · V³'tür. Güç <b>hızın küpüyle</b> arttığı için hız iki katına çıkınca güç sekiz katına çıkar; yer seçimi bu yüzden çok önemlidir. Alan kanat çapının karesiyle büyüdüğünden türbinler giderek büyür. Rüzgâr hızı yerden yükseldikçe arttığı için kuleler de yüksektir.</p>
<p><b>Betz sınırı.</b> Türbin havayı tamamen durduramaz (dursaydı arkadan gelen hava geçemezdi); bu yüzden rüzgârdaki gücün en fazla 16/27 ≈ %59,3'ü alınabilir. Gerçek türbinlerin güç katsayısı C_p genellikle %35–45 dolayındadır. Hesap için {{arac:ruzgar|rüzgâr türbini gücü aracı}}.</p>${FIG_RUZGAR}
<p><b>Güç eğrisi.</b> Türbin, devreye girme hızının altında üretim yapmaz. Bu hızdan sonra güç yaklaşık V³ ile artar ve anma hızında anma gücüne ulaşır. Daha yüksek hızlarda kanat açısı (pitch) ayarlanarak güç sabit tutulur; fırtınada devreden çıkma hızında türbin güvenlik için durdurulur.</p>
<p><b>Türbin tipleri.</b> Yatay eksenli üç kanatlı türbinler ticari üretimin neredeyse tamamını oluşturur. Düşey eksenli türbinler (Darrieus, Savonius) rüzgâr yönüne bakmaz ama verimleri daha düşüktür. Deniz üstü (offshore) santrallerde rüzgâr daha güçlü ve düzenlidir, kurulum ve bakım daha pahalıdır.</p>
<p><b>Kapasite faktörü.</b> Yıllık gerçek üretimin, türbin yıl boyu anma gücünde çalışsaydı üreteceği enerjiye oranıdır; kara rüzgârında tipik olarak %25–40 arasındadır.</p>
<p><b>Değerlendirme.</b> Yakıt ve emisyon yok, kurulumu hızlı, işletme maliyeti düşük. Sorunları kesintili ve tahmini zor üretim, gürültü, görsel etki, kuşlar ve yarasalar üzerindeki etkiler ve iletim hattı ihtiyacıdır.</p>`],
['Hidroelektrik, dalga ve gelgit',`
<p><b>Hidroelektrik güç.</b> H düşüsünden Q debisiyle akan suyun gücü Ẇ = η · ρ · g · Q · H'dir (η: türbin ve jeneratörün toplam verimi, büyük santrallerde %85–90 dolayında). Hidroelektrik en verimli ve en esnek elektrik üretim yöntemlerinden biridir; birkaç dakikada devreye girip talep dalgalanmalarını karşılayabilir.</p>
<p><b>Santral tipleri.</b> <b>Barajlı (rezervuarlı)</b> santraller suyu depolar ve üretimi talebe göre ayarlar. <b>Nehir tipi</b> santrallerde depolama azdır, üretim akarsu debisini izler. <b>Pompalı depolamalı</b> santraller elektriğin ucuz ve fazla olduğu saatlerde suyu üst hazneye pompalayıp talep yüksekken geri üretir; bugün şebeke ölçeğinde en çok kullanılan depolama yöntemidir (çevrim verimi yaklaşık %70–80).</p>
<p><b>Türbin seçimi.</b> <b>Pelton</b> (impuls türbini): yüksek düşü, düşük debi. <b>Francis</b> (reaksiyon türbini): orta düşü ve debi, en yaygın tip. <b>Kaplan</b> (ayarlanabilir kanatlı pervane): düşük düşü, yüksek debi.</p>
<p><b>Çevresel ve sosyal etkiler.</b> Baraj gölü yerleşim ve tarım alanlarını, tarihi yerleri sular altında bırakabilir; balık göçü ve akarsu ekosistemi bozulur, sediment taşınımı kesilir, rezervuardaki organik maddenin çürümesiyle metan çıkabilir. Kuraklık yıllarında üretim düşer.</p>
<p><b>Dalga ve gelgit.</b> Dalga enerjisi rüzgârın deniz yüzeyine aktardığı enerjidir. Gelgit santralleri, Ay ve Güneş'in çekimiyle oluşan su seviyesi farkını kullanır; üretim önceden kesin olarak bilinir ama büyük gelgit farkı olan az sayıda kıyı vardır. Her ikisi de henüz küçük ölçekli ve pahalıdır.</p>`],
['Jeotermal enerji',`
<p><b>Kaynak.</b> Yerkürenin iç ısısı (büyük ölçüde radyoaktif bozunmadan) yer kabuğundaki gözenekli kayaçlarda sıcak su ve buhar olarak birikir. Sıcaklığa göre kullanım değişir: yüksek sıcaklıklı kaynaklar elektrik üretiminde, düşük ve orta sıcaklıklı olanlar doğrudan ısıtmada kullanılır. Türkiye jeotermal açısından zengin bir ülkedir; santrallerin çoğu Aydın, Denizli ve Manisa'dadır.</p>
<p><b>Elektrik üretim yöntemleri.</b></p>
<ul>
<li><b>Kuru buhar:</b> kuyudan gelen buhar doğrudan türbine gönderilir; en basit ama nadir bulunan kaynak tipidir.</li>
<li><b>Flaş (ani buharlaştırma):</b> basınçlı sıcak su düşük basınçlı bir ayırıcıda kısmen buharlaşır, buhar türbine gider; tek ve çift flaşlı tasarımlar vardır.</li>
<li><b>İkili çevrim (binary, ORC):</b> görece düşük sıcaklıktaki jeotermal akışkan ısısını bir ısı değiştiricide düşük kaynama noktalı organik bir akışkana (ör. izobütan, n-pentan) verir; bu akışkan kapalı Rankine çevriminde türbini çevirir.</li>
</ul>
<p><b>Doğrudan kullanım.</b> Konut ve şehir ısıtması, sera ısıtması, kurutma, termal turizm. <b>Toprak kaynaklı ısı pompaları</b> sığ toprağın yıl boyu görece sabit sıcaklığından yararlanarak ısıtma ve soğutma yapar.</p>
<p><b>Sorunlar.</b> Akışkanda çözünmüş CO₂ ve H₂S gibi gazlar atmosfere salınabilir; mineraller boru ve ekipmanda <b>kabuklaşma</b> ve korozyon yapar. Rezervuarın tükenmemesi için kullanılan su <b>reenjeksiyonla</b> geri basılmalıdır. Kaynak yerinde kullanılmalıdır, uzağa taşınamaz.</p>`],
['Biyokütle ve biyogaz',`
<p><b>Biyokütle.</b> Odun ve orman artıkları, tarımsal atıklar (sap, kabuk), enerji bitkileri, hayvan gübresi, gıda ve kentsel organik atıklar. Bitki büyürken fotosentezle CO₂ aldığı için, kesilen kadar yeniden yetiştirildiğinde biyokütle yaklaşık <b>karbon nötr</b> kabul edilir. Bu kabul sürdürülebilir hasat şartına bağlıdır; ormansızlaşma ve gıda tarımıyla arazi rekabeti önemli sorunlardır.</p>
<p><b>Dönüşüm yolları.</b></p>
<ul>
<li><b>Doğrudan yakma:</b> ısı veya buhar santralinde elektrik.</li>
<li><b>Gazlaştırma:</b> sınırlı oksijenle yüksek sıcaklıkta CO ve H₂ ağırlıklı yanıcı gaz (sentez gazı) elde edilir.</li>
<li><b>Piroliz:</b> oksijensiz ısıtmayla biyo-yağ, gaz ve kömürsü katı (biyokömür) elde edilir.</li>
<li><b>Fermantasyon:</b> şeker ve nişastalı ürünlerden <b>biyoetanol</b>; benzine karıştırılır.</li>
<li><b>Transesterifikasyon:</b> bitkisel yağ ve atık yağların alkolle tepkimesinden <b>biyodizel</b>.</li>
<li><b>Anaerobik sindirim:</b> oksijensiz ortamda bakterilerin organik maddeyi parçalamasıyla <b>biyogaz</b>.</li>
</ul>
<p><b>Biyogaz.</b> Çoğunlukla metan (yaklaşık %50–70) ve CO₂'den oluşur; az miktarda H₂S ve su buharı içerir. Isıl değeri metan oranıyla artar; %60–70 metanlı biyogaz yaklaşık 18–21 MJ/m³ verir. Üretimi etkileyen başlıca koşullar sıcaklık (mezofilik ≈ 35 °C, termofilik ≈ 55 °C), pH, organik yükleme hızı, bekleme süresi, karbon/azot oranı ve karıştırmadır. Biyogaz motorlu jeneratörlerde (kojenerasyonla) elektrik ve ısıya dönüştürülür ya da arıtılıp biyometan olarak doğal gaz şebekesine verilebilir. Atığın açıkta çürüyüp metanı havaya salması önlendiği için iklim yararı iki yönlüdür; geriye kalan çürütülmüş atık gübre olarak kullanılır.</p>
<p><b>Buswell eşitliği.</b> Elementel bileşimi bilinen bir maddeden en fazla ne kadar metan çıkabileceğini verir. Örneğin glikozdan (C₆H₁₂O₆) 3 mol CH₄ ve 3 mol CO₂ çıkar; biyogaz %50 metandır. Yağlar gibi hidrojeni çok, oksijeni az maddeler daha yüksek metan oranı verir. Gübre miktarı, biyogaz ve elektrik hesabı için {{arac:biyogaz|biyogaz üretimi aracı}}.</p>`],
['Hidrojen ve yakıt hücreleri',`
<p><b>Hidrojen bir enerji taşıyıcısıdır.</b> Doğada serbest hâlde bulunmaz; başka bir enerji kullanılarak üretilir, yani ikincil enerjidir. Ne kadar "temiz" olduğu üretim yöntemine bağlıdır: doğal gazdan <b>buhar reformlamasıyla</b> üretilen hidrojen CO₂ salar (gri); bu CO₂ yakalanırsa mavi, yenilenebilir elektrikle suyun <b>elektrolizinden</b> üretilirse yeşil hidrojen denir.</p>
<p><b>Özellikleri.</b> Kütle başına ısıl değeri çok yüksektir (HHV ≈ 141,8 MJ/kg) ama gaz hâlinde hacim başına enerjisi düşüktür; bu yüzden yüksek basınçta sıkıştırılır ya da −253 °C'de sıvılaştırılır. Molekülü küçük olduğu için kaçağa yatkındır, bazı metallerde gevrekliğe yol açar ve geniş bir oranda havayla yanıcı karışım oluşturur.</p>
<p><b>Yakıt hücresi.</b> Hidrojen ve oksijenin kimyasal enerjisini yanma olmadan, elektrokimyasal tepkimeyle doğrudan elektriğe çevirir: anotta hidrojen proton ve elektrona ayrılır, elektronlar dış devreden geçerek iş yapar, katotta oksijenle birleşip su oluşur. Bir ısı makinesi olmadığı için <b>Carnot verimiyle sınırlı değildir</b>; teorik en yüksek verim Gibbs serbest enerjisinin entalpiye oranıdır (25 °C'de sıvı su ürünü için 237,2/285,8 ≈ %83). Gerçek verimler yaklaşık %40–60'tır. Tek ürünü su ve ısıdır, sessiz ve hareketli parçasızdır; sorunları maliyet, platin gibi pahalı katalizörler ve hidrojen altyapısıdır.</p>
<p><b>Tipleri.</b> PEM (proton geçirgen zar, düşük sıcaklık, taşıtlar), alkali, fosforik asitli, erimiş karbonatlı ve katı oksitli (yüksek sıcaklık, sabit güç ve kojenerasyon) yakıt hücreleri.</p>`],
['Enerji verimliliği ve ekserji',`
<p><b>Birinci yasa verimi.</b> İstenen çıktının harcanan girdiye oranıdır: η = istenen çıktı / gerekli girdi. Santral için η = Ẇ_net / Q̇_yakıt. Bu tanım enerjinin miktarına bakar, <b>kalitesine</b> bakmaz.</p>
<p><b>Ekserji ve ikinci yasa verimi.</b> Ekserji, bir enerjinin çevre koşullarına gelinceye kadar yapabileceği en fazla iştir; işin ve elektriğin tamamı ekserjidir, ısının ise yalnızca bir kısmı ekserjidir. İkinci yasa verimi gerçek performansı tersinir (ideal) performansla karşılaştırır: η_II = η / η_tersinir = alınan ekserji / harcanan ekserji. Isı makinesinin üst sınırı Carnot verimidir: η_Carnot = 1 − T_L / T_H (sıcaklıklar kelvin). Örneğin elektrikli dirençli ısıtıcının birinci yasa verimi %100'e yakındır, ama yüksek kaliteli elektriği düşük sıcaklıklı ısıya çevirdiği için ikinci yasa verimi çok düşüktür; aynı ısıyı COP'u 3–4 olan bir ısı pompasıyla çok daha az elektrikle elde edebilirsin.</p>
<p><b>Verim artırma yolları.</b></p>
<ul>
<li><b>Kombine çevrim:</b> gaz türbininin sıcak egzozu buhar çevrimini besler; verim %55–60'ı aşabilir (tek başına buhar santrali yaklaşık %35–45).</li>
<li><b>Kojenerasyon (birleşik ısı ve güç):</b> elektrik üretilirken atılan ısı ısıtmada veya proseste kullanılır; yakıtın toplam kullanım oranı %70–90'a çıkar.</li>
<li><b>Atık ısı geri kazanımı,</b> ekonomizer ve hava ön ısıtıcı, değişken hızlı sürücüler, yüksek verimli motorlar, iyi yalıtım ve kaçakların önlenmesi.</li>
<li><b>Binalarda:</b> yalıtım, çift/üçlü cam, ısı pompası, verimli aydınlatma (LED), akıllı kontrol.</li>
</ul>
<p>Verim artışı, aynı hizmet için harcanan yakıtı ve emisyonu doğrudan azalttığı için genellikle en ucuz "temiz enerji kaynağı" olarak görülür.</p>`],
['Enerji ekonomisi ve depolama',`
<p><b>Maliyetin bileşenleri.</b> İlk yatırım, yakıt, işletme-bakım ve sökme maliyetleri. Yenilenebilir santrallerde ilk yatırım baskın, yakıt maliyeti sıfırdır; fosil yakıtlı santrallerde yakıt maliyeti ve fiyat dalgalanması önemlidir.</p>
<p><b>Basit geri ödeme süresi.</b> İlk yatırımın yıllık net tasarrufa (ya da gelire) bölünmesiyle bulunur: SPP = ilk yatırım / yıllık net tasarruf. Paranın zaman değerini hesaba katmaz; bunun için bugünkü değer ve iç verim oranı yöntemleri kullanılır.</p>
<p><b>Seviyelendirilmiş enerji maliyeti (LCOE).</b> Santralin ömrü boyunca tüm maliyetlerinin bugünkü değerinin, üretilen toplam enerjinin bugünkü değerine oranıdır (ör. TL/kWh). Farklı teknolojileri karşılaştırmak için kullanılır.</p>
<p><b>Kapasite faktörü.</b> CF = yıllık üretim / (kurulu güç × 8760 h). Nükleer ve jeotermal santrallerde yüksek (%80–90 üzeri), güneş ve rüzgârda düşüktür. Aynı kurulu güçteki santrallerin yıllık üretimini karşılaştırırken bu oran mutlaka hesaba katılmalıdır.</p>
<p><b>Dışsal maliyetler.</b> Kirliliğin sağlık ve iklim üzerindeki zararları fiyata yansımaz. Karbon vergisi ve emisyon ticaret sistemleri bu maliyeti üreticiye yükleyerek temiz teknolojileri teşvik eder.</p>
<p><b>Enerji depolama.</b> Güneş ve rüzgâr kesintili olduğundan şebekede depolama önem kazanır: pompalı hidroelektrik, bataryalar (lityum iyon), basınçlı hava depolama, ısıl depolama (erimiş tuz, sıcak su), hidrojen ve volan. Ayrıca talep tarafı yönetimi ve güçlü iletim bağlantıları üretim ile tüketimi dengelemeye yardım eder.</p>`]
],
quiz:[
['Brundtland Raporu\'na (1987) göre sürdürülebilir kalkınmanın tanımı hangisidir?',['Bugünün ihtiyaçlarını gelecek nesillerin ihtiyaçlarını karşılama imkânından ödün vermeden karşılamak','Ekonomik büyümeyi her koşulda en üst düzeye çıkarmak','Yalnızca yenilenebilir enerji kullanmak','Enerji tüketimini sıfıra indirmek'],0,'Brundtland tanımı nesiller arası dengeye dayanır; çevre, ekonomi ve toplum birlikte gözetilir.'],
['Aşağıdakilerden hangisi ikincil enerjidir?',['Elektrik','Kömür','Rüzgâr','Uranyum'],0,'Elektrik birincil bir kaynağın dönüştürülmesiyle elde edilen bir enerji taşıyıcısıdır.'],
['Aşağıdaki kaynaklardan hangisi güneşten bağımsızdır?',['Jeotermal','Rüzgâr','Biyokütle','Hidroelektrik'],0,'Jeotermal enerji yerkürenin iç ısısından gelir; rüzgâr, biyokütle ve hidro dolaylı güneş enerjisidir.'],
['Güneş ve rüzgârın şebekede kullanımındaki en temel sorun hangisidir?',['Üretimin kesintili olması','Yakıt maliyetinin yüksek olması','Yüksek CO₂ salması','Radyoaktif atık üretmesi'],0,'Üretim havaya bağlıdır; depolama, esnek santraller ve iyi tahmin gerekir.'],
['Tam yanmada 1 kg karbondan kaç kg CO₂ oluşur?',['44/12 ≈ 3,67 kg','12/44 ≈ 0,27 kg','1 kg','2 kg'],0,'C + O₂ → CO₂ tepkimesinde 12 kg karbon 44 kg CO₂ verir.'],
['Aynı ısı için en az CO₂ salan fosil yakıt hangisidir?',['Doğal gaz (metan)','Kömür','Fuel oil','Dizel'],0,'Metanın hidrojen oranı yüksek, karbon oranı düşüktür; ısı başına CO₂ kömürün yaklaşık yarısıdır.'],
['Bir santralin verimi artırılırsa aynı elektrik için CO₂ emisyonu nasıl değişir?',['Verimle ters orantılı olarak azalır','Değişmez','Verimle doğru orantılı olarak artar','Yalnızca SO₂ azalır'],0,'ṁ_yakıt = Ẇ / (η · ısıl değer); yakıt ve CO₂ verimle ters orantılıdır.'],
['Asit yağmurunun başlıca nedenleri hangileridir?',['SO₂ ve NOₓ','CO₂ ve H₂O','CO ve CH₄','N₂ ve O₂'],0,'SO₂ ve NOₓ atmosferde sülfürik ve nitrik aside dönüşür.'],
['Termik santrallerde NOₓ oluşumunun başlıca nedeni nedir?',['Havadaki azotun yüksek alev sıcaklığında oksitlenmesi','Yakıttaki kükürt','Eksik yanma','Düşük alev sıcaklığı'],0,'Isıl NOₓ yüksek sıcaklıkta oluşur; düşük NOₓ brülörleri alev sıcaklığını düşürür.'],
['Karbon monoksit (CO) hangi durumda oluşur?',['Eksik yanmada','Fazla hava ile tam yanmada','Yalnızca kükürtlü yakıtlarda','Yalnızca nükleer santrallerde'],0,'Yetersiz hava, kötü karışım ve düşük sıcaklık karbonun CO₂ yerine CO\'ya dönüşmesine yol açar.'],
['Baca gazı desülfürizasyonu hangi kirleticiyi azaltır?',['SO₂','CO₂','NOₓ','CO'],0,'Kireçtaşı ile yıkama baca gazındaki SO₂\'yi tutar.'],
['Seçici katalitik indirgeme (SCR) hangi kirleticiyi azaltmak için kullanılır?',['NOₓ','SO₂','Partikül madde','CO₂'],0,'Amonyak veya üre ile NOₓ, azot ve suya indirgenir.'],
['Sera etkisinde sera gazları hangi ışınımı soğurur?',['Yeryüzünün yaydığı uzun dalga (kızılötesi) ışınımı','Güneşten gelen morötesi ışınımın tamamını','Görünür ışığı','Radyo dalgalarını'],0,'Kısa dalga güneş ışınımı büyük ölçüde geçer; yeryüzünün yaydığı kızılötesi ışınım tutulur.'],
['100 yıllık ölçekte metanın küresel ısınma potansiyeli CO₂\'ye göre yaklaşık ne kadardır?',['25–30 kat','Aynı','Yarısı','1000 kat'],0,'Metan çok daha güçlü bir sera gazıdır; bu yüzden biyogaz ve çöp gazını yakmak salmaktan iyidir.'],
['Isınmayı 2 °C\'nin, mümkünse 1,5 °C\'nin altında tutmayı hedefleyen uluslararası anlaşma hangisidir?',['Paris Anlaşması','Kyoto Protokolü','Montreal Protokolü','Brundtland Raporu'],0,'Paris Anlaşması 2015\'te kabul edildi; Montreal Protokolü ozon tabakasıyla ilgilidir.'],
['Doğal uranyumda fisyon yapabilen U-235 oranı yaklaşık ne kadardır?',['%0,7','%3–5','%20','%99'],0,'Doğal uranyumun büyük kısmı U-238\'dir; hafif su reaktörleri için yakıt %3–5\'e zenginleştirilir.'],
['Nükleer reaktörde moderatörün görevi nedir?',['Hızlı nötronları yavaşlatarak fisyon olasılığını artırmak','Nötronları tamamen soğurmak','Türbini döndürmek','Radyoaktif atığı depolamak'],0,'Hafif su, ağır su veya grafit nötronları termal hıza yavaşlatır.'],
['Kontrol çubuklarında hangi malzemeler kullanılır?',['Kadmiyum, hafniyum, bor','Zirkonyum ve alüminyum','Grafit ve ağır su','Kurşun ve demir'],0,'Bu elementler nötronları güçlü biçimde soğurur ve tepkime hızını denetler.'],
['Basınçlı su reaktörünü (PWR) kaynar su reaktöründen (BWR) ayıran özellik hangisidir?',['Birincil devredeki su kaynamaz; buhar ayrı bir ikincil devrede üretilir','Reaktörde hiç su yoktur','Doğal uranyumla çalışır','Türbine doğrudan reaktör buharı gider'],0,'PWR\'de türbine radyoaktif olmayan ikincil devre buharı gider; BWR\'de buhar doğrudan reaktörde oluşur.'],
['Fisyon enerjisinin kaynağı nedir?',['Kütle kusurunun E = mc² ile enerjiye dönüşmesi','Uranyumun oksijenle yanması','Nötronların kinetik enerjisinin artması','Radyoaktif atığın soğuması'],0,'Bölünme ürünlerinin kütlesi başlangıçtakinden azdır; fark enerji olarak açığa çıkar.'],
['Güneş sabiti (atmosfer dışında dik yüzeye gelen ışınım) yaklaşık ne kadardır?',['1367 W/m²','100 W/m²','5000 W/m²','340 W/m²'],0,'Yeryüzüne açık bir öğle vaktinde yaklaşık 1000 W/m² ulaşır.'],
['Fotovoltaik panelin sıcaklığı arttıkça verimi nasıl değişir?',['Azalır','Artar','Değişmez','Önce sıfıra iner sonra artar'],0,'Hücre sıcaklığı arttıkça gerilim düşer, bu yüzden verim azalır.'],
['Yoğunlaştırıcı güneş santralleri hangi ışınımı kullanabilir?',['Yalnızca doğrudan ışınımı','Yalnızca yayılı ışınımı','Her iki bileşeni eşit','Yalnızca yansıyan ışınımı'],0,'Aynalar yalnızca belirli bir yönden gelen doğrudan ışınımı odaklayabilir.'],
['Vakum tüplü kolektörlerin düz plakalı kolektörlere üstünlüğü nedir?',['Taşınım ısı kaybının çok az olması','Daha ucuz olması','Yayılı ışınımı yansıtması','Elektrik üretmesi'],0,'Vakum, soğurucudan çevreye taşınım kaybını neredeyse ortadan kaldırır.'],
['PV sistemlerinde eviricinin (inverter) görevi nedir?',['Doğru akımı alternatif akıma çevirmek','Paneli soğutmak','Işınımı yoğunlaştırmak','Panel eğimini ayarlamak'],0,'Paneller doğru akım üretir; şebekeye ve ev cihazlarına alternatif akım gerekir.'],
['Rüzgâr hızı iki katına çıkarsa rüzgârdaki güç kaç katına çıkar?',['8','2','4','16'],0,'P = ½ρAV³; güç hızın küpüyle orantılıdır.'],
['Betz sınırına göre rüzgârdaki gücün en fazla ne kadarı türbinle alınabilir?',['%59,3','%100','%33','%85'],0,'Hava türbinden sonra akmaya devam etmek zorunda olduğundan sınır 16/27 ≈ %59,3\'tür.'],
['Rüzgâr türbini anma hızının üzerinde gücü nasıl sabit tutar?',['Kanat açısını (pitch) ayarlayarak','Kuleyi alçaltarak','Jeneratörü kapatarak','Kanat sayısını artırarak'],0,'Kanat açısı değiştirilerek kanatların aldığı güç sınırlanır; fırtınada türbin durdurulur.'],
['Kapasite faktörü nasıl tanımlanır?',['Yıllık gerçek üretim / (kurulu güç × 8760 h)','Kurulu güç / talep','Yakıt enerjisi / elektrik','Verim × kurulu güç'],0,'Santralin yıl boyu anma gücünde çalışsaydı üreteceğinin ne kadarını ürettiğini gösterir.'],
['Hidroelektrik santralin gücü hangi bağıntıyla bulunur?',['Ẇ = η · ρ · g · Q · H','Ẇ = ½ · ρ · A · V³','Ẇ = ṁ · HHV','Ẇ = σ · A · T⁴'],0,'Güç debi ve düşü ile doğru orantılıdır.'],
['Yüksek düşü ve düşük debi için uygun türbin hangisidir?',['Pelton','Kaplan','Francis','Darrieus'],0,'Pelton bir impuls türbinidir; Kaplan düşük düşü ve yüksek debi için uygundur.'],
['Şebeke ölçeğinde en yaygın elektrik depolama yöntemi hangisidir?',['Pompalı hidroelektrik','Lityum iyon batarya','Hidrojen','Volan'],0,'Fazla elektrikle su üst hazneye pompalanır, talep yüksekken geri üretilir.'],
['Düşük sıcaklıklı jeotermal kaynaktan elektrik üretmek için hangi santral tipi uygundur?',['İkili çevrim (binary, ORC)','Kuru buhar','Tek flaşlı','Gaz türbini'],0,'Jeotermal ısı, düşük kaynama noktalı organik bir akışkana aktarılır ve kapalı Rankine çevrimi çalıştırılır.'],
['Jeotermal santrallerde kullanılan suyun reenjeksiyonla yeraltına geri basılmasının amacı nedir?',['Rezervuarın tükenmesini önlemek ve atık suyu güvenle uzaklaştırmak','Türbini soğutmak','Suyu kaynatmak','Elektrik üretimini durdurmak'],0,'Reenjeksiyon rezervuar basıncını korur ve mineralli suyun yüzeye boşaltılmasını önler.'],
['Biyokütlenin "karbon nötr" kabul edilmesinin nedeni nedir?',['Bitki büyürken yanmada salacağı kadar CO₂\'yi fotosentezle almıştır','Yandığında hiç CO₂ salmaz','Kükürt içermez','Isıl değeri çok yüksektir'],0,'Bu kabul ancak kesilen kadar yeniden yetiştirilirse geçerlidir.'],
['Biyogaz hangi süreçle elde edilir?',['Anaerobik (oksijensiz) sindirim','Fermantasyon ile alkol üretimi','Transesterifikasyon','Doğrudan yakma'],0,'Bakteriler organik maddeyi oksijensiz ortamda parçalayarak metan ve CO₂ üretir.'],
['Biyodizel hangi işlemle üretilir?',['Yağların alkolle transesterifikasyonu','Gübrenin anaerobik sindirimi','Odunun pirolizi','Şekerin fermantasyonu'],0,'Bitkisel ve atık yağlar metanol gibi bir alkolle tepkimeye girerek biyodizele dönüşür.'],
['Buswell eşitliğine göre glikozdan (C₆H₁₂O₆) elde edilen biyogazın metan oranı nedir?',['%50','%100','%25','%75'],0,'1 mol glikozdan 3 mol CH₄ ve 3 mol CO₂ çıkar.'],
['Yakıt hücrelerinin verimi neden Carnot verimiyle sınırlı değildir?',['Kimyasal enerjiyi ısıya çevirmeden doğrudan elektriğe çevirdikleri için','Çok yüksek sıcaklıkta çalıştıkları için','Yanma ile çalıştıkları için','Hidrojen yerine karbon kullandıkları için'],0,'Yakıt hücresi bir ısı makinesi değildir, elektrokimyasal bir dönüştürücüdür.'],
['Yenilenebilir elektrikle suyun elektrolizinden üretilen hidrojene ne ad verilir?',['Yeşil hidrojen','Gri hidrojen','Mavi hidrojen','Kahverengi hidrojen'],0,'Gri hidrojen doğal gazdan CO₂ salarak, mavi hidrojen ise CO₂ yakalanarak üretilir.'],
['Elektrikli dirençli ısıtıcı için hangisi doğrudur?',['Birinci yasa verimi yüksek, ikinci yasa verimi düşüktür','Her iki verimi de düşüktür','İkinci yasa verimi %100\'dür','Isı pompasından daha az elektrik harcar'],0,'Elektrik saf ekserjidir; düşük sıcaklıklı ısıya çevrilince ekserjinin çoğu yok edilir.'],
['Kojenerasyonun (birleşik ısı ve güç) temel faydası nedir?',['Elektrik üretiminde atılan ısıyı kullanarak yakıtın toplam kullanım oranını artırmak','Yalnızca elektrik verimini %100 yapmak','Hiç yakıt kullanmamak','Santrali daha ucuz kurmak'],0,'Toplam yakıt kullanım oranı %70–90\'a çıkabilir.'],
['Kombine çevrim santralinde gaz türbininin egzozu ne için kullanılır?',['Buhar çevrimi için buhar üretmek','Bacadan doğrudan atılmak','Yakıtı soğutmak','Kompresörü yağlamak'],0,'Atık ısı kazanında üretilen buhar bir buhar türbinini çevirir; toplam verim %55–60\'ı aşabilir.'],
['Basit geri ödeme süresi nasıl hesaplanır?',['İlk yatırım / yıllık net tasarruf','Yıllık tasarruf / ilk yatırım','İlk yatırım × faiz oranı','Toplam maliyet / kurulu güç'],0,'Bu yöntem paranın zaman değerini hesaba katmaz.'],
['Aşağıdakilerden hangisi nükleer enerjinin bir dezavantajıdır?',['Uzun ömürlü radyoaktif atık','İşletmede yüksek CO₂ salımı','Düşük kapasite faktörü','Yakıtın hacimce çok büyük olması'],0,'Nükleer santraller işletmede neredeyse hiç CO₂ salmaz ve yüksek kapasite faktörüyle çalışır.']
],
open:[
['Sürdürülebilir kalkınmayı tanımlayınız. Sürdürülebilirliğin üç boyutunu enerji sistemleri üzerinden açıklayınız.','Brundtland tanımı: bugünün ihtiyaçlarını gelecek nesillerin ihtiyaçlarını karşılama imkânından ödün vermeden karşılamak. Çevre: tükenmeyen kaynak, düşük emisyon ve atık. Ekonomi: uygun ve öngörülebilir maliyet, arz güvenliği. Toplum: enerjiye erişim, halk sağlığı, istihdam. Enerji verimliliği üç boyuta birden katkı yapar.'],
['Yenilenebilir enerji kaynaklarını sayınız; avantaj ve dezavantajlarını genel olarak tartışınız.','Güneş, rüzgâr, hidro, jeotermal, biyokütle, dalga ve gelgit. Avantaj: tükenmez, yerli, işletmede düşük emisyon ve yakıt maliyeti yok, dışa bağımlılığı azaltır. Dezavantaj: düşük enerji yoğunluğu (geniş alan), güneş ve rüzgârda kesintililik ve depolama ihtiyacı, yüksek ilk yatırım, coğrafyaya bağlılık, bazılarında çevresel etki (baraj, jeotermal gazlar).'],
['Fosil yakıtların yanmasıyla oluşan başlıca kirleticileri, etkilerini ve azaltma yöntemlerini açıklayınız.','CO₂: sera gazı; verim, yakıt değişimi, yenilenebilir, karbon yakalama. CO: zehirli; iyi karışım, yeterli hava. SO₂: asit yağmuru; düşük kükürtlü yakıt, baca gazı desülfürizasyonu. NOₓ: asit yağmuru, ozon, sis; düşük NOₓ brülörü, kademeli yanma, SCR. HC: fotokimyasal sis; tam yanma, katalizör. Partikül: solunum hastalıkları; elektrostatik ve torba filtre.'],
['Sera etkisini açıklayınız. Başlıca sera gazlarını ve kaynaklarını yazınız.','Kısa dalga güneş ışınımı atmosferden geçip yüzeyi ısıtır; yüzeyin yaydığı uzun dalga ışınımı sera gazları soğurup geri yayar. İnsan kaynaklı emisyonlar etkiyi güçlendirir. CO₂ (fosil yakıt, ormansızlaşma, çimento), CH₄ (doğal gaz kaçağı, hayvancılık, çöp), N₂O (gübre), florlu gazlar (soğutucular), su buharı.'],
['Bir nükleer reaktörün temel elemanlarını ve görevlerini açıklayınız. PWR ile BWR\'yi karşılaştırınız.','Yakıt çubukları (UO₂), moderatör (nötron yavaşlatma), kontrol çubukları (Cd, Hf, B; tepkime kontrolü ve durdurma), soğutucu (ısıyı taşır), basınç ve koruma kabı. PWR: birincil su yüksek basınçta kaynamaz, buhar üreticisinde ikincil devrede buhar oluşur, türbine radyoaktif olmayan buhar gider (Akkuyu VVER-1200). BWR: su reaktörde kaynar, buhar doğrudan türbine gider; daha basit ama türbin tarafı radyoaktif olur.'],
['Nükleer enerjinin avantaj ve dezavantajlarını tartışınız.','Avantaj: işletmede neredeyse sıfır CO₂, az yakıtla çok enerji, yüksek kapasite faktörü ve kesintisiz baz yük, havaya bağlı değil. Dezavantaj: radyoaktif atık ve uzun süreli depolama, kaza riski (Çernobil, Fukuşima), yüksek ilk yatırım ve uzun yapım süresi, yakıt ve teknolojide dışa bağımlılık, silahlanma kaygısı, sökme maliyeti.'],
['Rüzgâr türbininin güç eğrisini çizerek açıklayınız. Betz sınırı nedir?','Devreye girme hızının (~3–4 m/s) altında üretim yok; sonra güç yaklaşık V³ ile artar, anma hızında anma gücüne ulaşır; daha yüksek hızlarda kanat açısı ayarıyla güç sabit tutulur; devreden çıkma hızında (~25 m/s) türbin durdurulur. Betz sınırı: hava türbinden sonra akmak zorunda olduğundan rüzgâr gücünün en fazla 16/27 ≈ %59,3\'ü alınabilir; gerçek C_p ≈ %35–45.'],
['Fotovoltaik ve güneş ısıl sistemleri çalışma prensibi, verim ve kullanım alanı bakımından karşılaştırınız.','PV: yarı iletkende fotovoltaik etkiyle doğrudan elektrik; panel verimi ~%15–22; sıcaklık arttıkça verim düşer; çatı ve arazi santralleri. Güneş ısıl: soğurucu yüzey ışınımı ısıya çevirir; düz plakalı ve vakum tüplü kolektörler sıcak su ve ısıtmada; CSP yüksek sıcaklıkta buharla elektrik üretir, ısıl depolama yapabilir ama yalnızca doğrudan ışınımı kullanır.'],
['Jeotermal enerjiden elektrik üretim yöntemlerini açıklayınız ve jeotermalin çevresel sorunlarını yazınız.','Kuru buhar: buhar doğrudan türbine. Flaş: basınçlı sıcak su ayırıcıda kısmen buharlaşır, buhar türbine gider. İkili çevrim (ORC): jeotermal ısı düşük kaynama noktalı organik akışkana aktarılır, kapalı çevrimde türbin döner; düşük sıcaklıklı kaynaklara uygun. Sorunlar: CO₂ ve H₂S salımı, kabuklaşma ve korozyon, reenjeksiyon gerekliliği, rezervuar tükenmesi riski.'],
['Biyokütleden enerji elde etme yöntemlerini sayınız. Biyogaz üretimini etkileyen işletme koşullarını açıklayınız.','Doğrudan yakma, gazlaştırma (sentez gazı), piroliz (biyo-yağ, biyokömür), fermantasyon (biyoetanol), transesterifikasyon (biyodizel), anaerobik sindirim (biyogaz). Biyogaz için: sıcaklık (mezofilik ~35 °C, termofilik ~55 °C), pH (nötre yakın), organik yükleme hızı, bekleme süresi, C/N oranı, karıştırma, zehirleyici maddelerin bulunmaması.'],
['Yakıt hücresinin çalışma prensibini açıklayınız. Neden Carnot verimiyle sınırlı değildir?','Anotta H₂ proton ve elektrona ayrılır, elektronlar dış devreden geçip iş yapar, protonlar elektrolitten geçer, katotta oksijenle birleşip su oluşur. Kimyasal enerji ısıya çevrilmeden doğrudan elektriğe çevrildiği için bir ısı makinesi değildir; teorik sınır Δg/Δh ≈ %83, gerçek verim ~%40–60.'],
['Birinci ve ikinci yasa verimini tanımlayınız. Enerji verimliliğini artırma yollarına örnekler veriniz.','η_I = istenen çıktı / gerekli girdi; η_II = η_I / η_tersinir = alınan ekserji / harcanan ekserji. Elektrikli ısıtıcı η_I ≈ %100 ama η_II düşük; ısı pompası daha iyidir. Yollar: kombine çevrim, kojenerasyon, atık ısı geri kazanımı, değişken hızlı sürücüler, yüksek verimli motorlar, yalıtım, LED, ısı pompası.'],
['Kapasite faktörünü tanımlayınız. Aynı kurulu güçteki rüzgâr ve nükleer santralin yıllık üretimlerini neden doğrudan karşılaştıramayız?','CF = yıllık üretim / (kurulu güç × 8760 h). Nükleer santraller yılın büyük kısmında tam güçte çalışır (CF %80–90 üzeri); rüzgâr türbinleri rüzgâra bağlıdır (CF ~%25–40). Aynı MW kurulu güç çok farklı yıllık MWh üretimine karşılık gelir; bu yüzden karşılaştırmada üretim ve seviyelendirilmiş maliyet kullanılmalıdır.']
]
});

const szBy=id=>SOZEL.find(s=>s.id===id);
function szHref(s,site,base){return site?`${base}${s.slug}/`:'#sz-'+s.id}
function szHTML(id,site,base){const s=szBy(id);if(!s)return '';const e=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const lk=h=>h.replace(/\{\{arac:([a-z0-9]+)\|([^}]+)\}\}/g,(m,id,t)=>{const T=typeof TOOLS!=='undefined'?TOOLS.find(x=>x.id===id):null;return T?`<a href="${site?base+T.slug+'/':'#'+T.id}">${t}</a>`:t});
const toc=s.sec.map((x,i)=>`<a href="#sz${i}">${e(x[0])}</a>`).join('')+'<a href="#sztest">Sözel test</a><a href="#szopen">Açık uçlu sorular</a>';
return `<article class="page sz"><p class="crumb">${e(COURSES[s.course])}</p><h1>${e(s.title)}</h1><p class="lead">${e(s.intro)}</p><nav class="sztoc" aria-label="İçindekiler">${toc}</nav>${s.sec.map((x,i)=>`<section id="sz${i}"><h2>${e(x[0])}</h2>${lk(x[1])}</section>`).join('')}
<section id="sztest"><h2>Sözel test (${s.quiz.length} soru)</h2><p>Her soruda bir şık seç; cevabın hemen kontrol edilir ve kısa açıklama gösterilir.</p><ol class="szq">${s.quiz.map((q,i)=>{const n=q[1].length,r=(i*7+3)%n,ord=q[1].map((_,j)=>(j+r)%n),a=ord.indexOf(q[2]);return `<li data-a="${a}"><p>${e(q[0])}</p><div class="szo">${ord.map((k,j)=>`<button type="button" data-o="${j}">${'ABCD'[j]}) ${e(q[1][k])}</button>`).join('')}</div><p class="szx" hidden>${e(q[3])}</p></li>`}).join('')}</ol><p class="szscore" id="szscore" aria-live="polite"></p></section>
<section id="szopen"><h2>Açık uçlu sınav soruları</h2><p>Önce kendin cevapla, sonra örnek cevabı aç.</p>${s.open.map(q=>`<details class="szd"><summary>${e(q[0])}</summary><p>${e(q[1])}</p></details>`).join('')}</section></article>`}
function szBind(){const qs=[...document.querySelectorAll('.szq>li')];if(!qs.length)return;let ok=0,done=0;const sc=document.getElementById('szscore');
qs.forEach(li=>li.querySelectorAll('button[data-o]').forEach(b=>b.addEventListener('click',()=>{if(li.dataset.done)return;li.dataset.done=1;done++;const a=+li.dataset.a,o=+b.dataset.o;if(a===o)ok++;li.querySelectorAll('button[data-o]').forEach(x=>{x.disabled=true;if(+x.dataset.o===a)x.classList.add('ok');else if(x===b)x.classList.add('no')});li.querySelector('.szx').hidden=false;if(sc)sc.textContent=`Doğru: ${ok} / ${done} (toplam ${qs.length} soru)`})))}

