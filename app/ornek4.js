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
