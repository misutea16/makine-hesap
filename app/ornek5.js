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

/* Taşıt Sistemleri */
ex2Add('ackermann',[
{t:'Kent içi otomobilin dönüş çemberi',q:'Dingil mesafesi 2,45 m, iz genişliği 1,46 m ve ön çıkıntısı 0,8 m olan bir otomobilde iç ön tekerlek en çok 38° dönebiliyor. Ackermann koşuluna göre dış tekerleğin açısını, dönüş çemberinin çapını ve dönüş için gereken yol genişliğini hesapla.',
v:{md:'İç tekerlek açısı',di:38,l:2.45,w:1.46,a2:1.35,g:.8,is:15},a:['Dönme yarıçapı (orta çizgi), R₁','Dönüş çemberi çapı, 2R_max','Gereken yol genişliği, ΔR'],n:'Kataloglardaki “dönüş çapı” kaldırımdan kaldırıma (dış tekerlek izi) ya da duvardan duvara (gövde köşesi) verilebilir. Buradaki değer gövde köşesine göredir.'},
{t:'Verilen virajda ön tekerlek açıları',q:'Dingil mesafesi 3,6 m ve iz genişliği 1,75 m olan bir panelvan, aracın orta çizgisine göre 9 m yarıçaplı bir virajı düşük hızda dönecek. Direksiyon oranı 18:1. İç ve dış ön tekerleğin açılarını ve direksiyon simidinin kaç derece çevrileceğini bul.',
v:{md:'Dönme yarıçapı',R1:9,l:3.6,w:1.75,a2:1.7,g:1,is:18},a:['Dış tekerlek açısı, δ_o','Ortalama açı, δ','Direksiyon simidi açısı']},
{t:'Dış tekerlek açısı ölçülen aracın dönme yarıçapı',q:'Bir servis istasyonunda döner tablada dış ön tekerleğin açısı 20° ölçülüyor. Dingil mesafesi 2,7 m, iz genişliği 1,55 m, kütle merkezi arka akstan 1,45 m önde. Ackermann koşulu sağlanıyorsa iç tekerleğin açısı kaç derece olmalıdır? Kütle merkezinin çizdiği çemberin yarıçapını da hesapla.',
v:{md:'Dış tekerlek açısı',dd:20,l:2.7,w:1.55,a2:1.45,g:.9,is:16},a:['Dönme yarıçapı (orta çizgi), R₁','Kütle merkezinin yarıçapı, R']}]);
ex2Add('aksyuku',[
{t:'Sert frenlemede ön aksın yükü',q:'1350 kg kütleli bir otomobilin dingil mesafesi 2,55 m; kütle merkezi ön aksın 1,1 m gerisinde ve yerden 0,54 m yüksekte. Düz yolda 8 m/s² ivmeyle fren yapılıyor. Ön ve arka aks yüklerini, yüzde dağılımı ve gereken tutunma katsayısını hesapla.',
v:{m:1350,l:2.55,a1:1.1,h:.54,a:-8,eg:0},a:['Arka aks yükü, N_ar','Ön aksın payı','Durgun düz yolda ön aksın payı','Gereken tutunma katsayısı, μ'],n:'Frende arka aks hafiflediği için arka tekerlekler daha kolay kilitlenir. Ön frenlerin büyük yapılmasının ve fren kuvveti dağıtımının nedeni budur.'},
{t:'Yokuşta duran kamyonetin aks yükleri',q:'2800 kg yüklü kütleli bir kamyonet %18 eğimli yokuşta, burnu yukarı bakacak şekilde park edilmiş. Dingil mesafesi 3,2 m, kütle merkezi ön aksa 1,9 m uzakta ve yerden 0,95 m yüksekte. Aks yüklerini ve aracın kaymaması için gereken en küçük tutunma katsayısını bul.',
v:{m:2800,l:3.2,a1:1.9,h:.95,a:0,eg:18},a:['Arka aks yükü, N_ar','Arkaya aktarılan yük, ΔN','Gereken tutunma katsayısı, μ'],n:'Bulunan μ dört tekerleğin de frenlendiği durum içindir. El freni yalnız arka tekerlekleri tutuyorsa bütün kuvveti arka aks taşır ve gereken katsayı büyür.'},
{t:'Kalkışta arkaya geçen yük',q:'Arkadan itişli, 1600 kg kütleli bir spor otomobil düz yolda 5 m/s² ile hızlanıyor. Dingil mesafesi 2,6 m, kütle merkezi ön aksa 1,3 m uzakta ve 0,48 m yüksekte. Arka aksa aktarılan yükü ve arka aksın toplam payını hesapla; arkadan itişin kalkışta neden üstün olduğunu yorumla.',
v:{m:1600,l:2.6,a1:1.3,h:.48,a:5,eg:0},a:['Arka aks yükü, N_ar','Arkaya aktarılan yük, ΔN','Arka aksın payı'],n:'Hızlanırken yük arkaya geçtiği için tahrik edilen arka tekerleklerin yere aktarabileceği kuvvet büyür. Önden çekişte ise tahrik tekerleklerinin yükü azalır.'}]);
ex2Add('surusdirenci',[
{t:'Otoyolda sabit hızla giden otomobilin gücü',q:'1450 kg kütleli bir otomobil düz yolda 120 km/h sabit hızla gidiyor. C_d = 0,29, ön görünüş alanı 2,25 m², yuvarlanma direnci katsayısı 0,011, hava yoğunluğu 1,2 kg/m³ ve aktarma verimi %92. Dirençleri ve gereken motor gücünü hesapla; hangi direnç daha büyük?',
v:{m:1450,cd:.29,A:2.25,fr:.011,la:1.05,et:92,V:120,eg:0,a:0,rho:1.2},a:['Yuvarlanma direnci, F_r','Hava direnci, F_h','Toplam direnç, F_top'],n:'Hız 120’den 90 km/h’ye inerse hava direnci (90/120)² = 0,5625 katına düşer. Yüksek hızda tüketimin hızla artmasının nedeni budur.'},
{t:'Yokuş çıkan yüklü minibüs',q:'3200 kg kütleli bir minibüs %7 eğimli yokuşu 70 km/h sabit hızla çıkıyor. C_d = 0,38, ön görünüş alanı 3,9 m², f_r = 0,013, ρ = 1,15 kg/m³ ve aktarma verimi %90. Yokuş direncini, toplam direnci ve gereken motor gücünü bul.',
v:{m:3200,cd:.38,A:3.9,fr:.013,la:1.05,et:90,V:70,eg:7,a:0,rho:1.15},a:['Yokuş direnci, F_y','Toplam direnç, F_top','Tekerlekte güç, P_t']},
{t:'Şehir içinde hızlanma için gereken güç',q:'1200 kg kütleli küçük bir otomobil düz yolda 50 km/h hızdan geçerken 1,5 m/s² ivmeyle hızlanıyor. C_d = 0,32, A = 2,1 m², f_r = 0,012, dönen kütle katsayısı 1,1, ρ = 1,2 kg/m³ ve aktarma verimi %88. O andaki dirençleri ve motor gücünü hesapla.',
v:{m:1200,cd:.32,A:2.1,fr:.012,la:1.1,et:88,V:50,eg:0,a:1.5,rho:1.2},a:['İvme direnci, F_i','Hava direnci, F_h','Tekerlekte güç, P_t'],n:'Düşük hızda gücün neredeyse tamamı ivme direncine gider. Dur-kalk trafikte hafif taşıtın az yakmasının nedeni budur.'}]);
ex2Add('lastik',[
{t:'Lastik yanağındaki yazıdan dış çap',q:'Bir otomobilin lastiğinde 195/65 R15 91H yazıyor. Yanak yüksekliğini, dış çapı ve lastiğin 1 km’de kaç tur attığını hesapla; yük endeksinin ve hız sembolünün ne anlama geldiğini yaz.',
v:{W1:195,H1:65,J1:15,li:'91',hs:'H',W2:205,H2:55,J2:16,Vg:100},a:['Yanak yüksekliği, H','Kilometrede tur sayısı','Bir lastiğin taşıyabileceği yük','İzin verilen en yüksek hız']},
{t:'Jant büyütünce hız göstergesi ne kadar şaşar?',q:'185/65 R15 88T lastikli bir otomobile 205/60 R16 lastik takılmak isteniyor. Dış çapların farkını yüzde olarak bul. Göstergede 90 km/h okunurken gerçek hız kaç km/h olur? Sonucu ±%3 ölçütüne göre yorumla.',
v:{W1:185,H1:65,J1:15,li:'88',hs:'T',W2:205,H2:60,J2:16,Vg:90},a:['Yeni lastiğin dış çapı, D₂','Çap farkı','Yeni lastikle gerçek hız'],n:'Fark %3’ten büyük olduğu için bu ölçü uygun değildir; yanak oranı daha küçük bir lastik seçilmelidir.'},
{t:'Dış çapı koruyan 18 inç lastik',q:'225/50 R17 94W lastik kullanan bir araçta 18 inç janta geçilecek ve 225/45 R18 lastik düşünülüyor. İki lastiğin dış çapını ve yanak yüksekliğini karşılaştır; göstergede 120 km/h okunurken gerçek hızı bul.',
v:{W1:225,H1:50,J1:17,li:'94',hs:'W',W2:225,H2:45,J2:18,Vg:120},a:['Yanak yüksekliği, H','Yeni lastiğin dış çapı, D₂','Çap farkı','Yeni lastikle gerçek hız']}]);
