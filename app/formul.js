/* Konu özetlerindeki "Formüller" bölümü. Biçim: ders kimliği: [[başlık, [[ne, formül, açıklama/koşul, araç kimliği?], …]], …]
   Alt indis "_x" ya da "_{xy}" ile yazılır; bicim() çevirir. Simgeler sayfadaki anlatımla aynıdır. */
const SZFORM={
statik:[
['Kuvvet ve moment',[
['Bileşke kuvvet (düzlem)','R = √((ΣF_x)² + (ΣF_y)²), tanθ = ΣF_y/ΣF_x','Kuvvetler önce bileşenlerine ayrılır.','bileske'],
['Noktaya göre moment','M_O = F·d = x·F_y − y·F_x','d, noktanın etki çizgisine dik uzaklığıdır.','bileske'],
['Uzayda moment','M_O = r × F','r, O’dan etki çizgisi üzerindeki herhangi bir noktaya çizilir.','kuvvet3b'],
['Kuvvet çifti','M = F·d','Moment her noktaya göre aynıdır.']]],
['Denge',[
['Düzlemde rijit cisim','ΣF_x = 0, ΣF_y = 0, ΣM = 0','En çok 3 bilinmeyen bulunur.','bileske'],
['Uzayda parçacık','ΣF_x = 0, ΣF_y = 0, ΣF_z = 0','Kuvvet = şiddet × birim vektör yazılır.','kablo3b'],
['Basit kafes (izostatik)','m = 2j − 3','m çubuk, j düğüm sayısı.','kafes']]],
['Ağırlık merkezi ve atalet momenti',[
['Ağırlık merkezi','x̄ = ΣA_i·x̄_i/ΣA_i, ȳ = ΣA_i·ȳ_i/ΣA_i','Deliğin alanı eksi yazılır.','kesit'],
['Paralel eksen','I = I_G + A·d²','I_G ağırlık merkezinden geçen eksene göredir.','kesit'],
['Dikdörtgen','I_x = b·h³/12, I_y = h·b³/12','h, x eksenine dik kenardır.','kesit'],
['Daire','I = π·d⁴/64, J = π·d⁴/32','Ağırlık merkezine göre.','kesit'],
['Pappus–Guldinus','V = θ·ȳ·A, S = θ·ȳ·L','Tam turda θ = 2π; eksen kesiti kesmemeli.']]],
['Sürtünme',[
['Kayma sınırı','F_max = μ_s·N, F_k = μ_k·N','Cisim durgunken F ≤ μ_s·N.','surtunme'],
['Sürtünme açısı','tanφ_s = μ_s','Eğik düzlemde kaymanın başladığı açı.','surtunme'],
['Kare dişli vida (kaldırma)','M = W·r·tan(φ_s + θ)','θ helis açısı. İndirmede tan(φ_s − θ); φ_s ≥ θ ise kilitlenir.'],
['Halat ve kayış','T_2/T_1 = e<sup>μ·β</sup>','β radyan, T_2 gergin kol.','halat']]]],
dinamik:[
['Kinematik',[
['Sabit ivme','v = v_0 + a·t, x = x_0 + v_0·t + a·t²/2, v² = v_0² + 2·a·(x − x_0)','İvme sabit değilse kullanılmaz.'],
['İvme konuma bağlıysa','v·dv = a·dx','İki yan integre edilir.'],
['Teğetsel ve normal ivme','a_t = dv/dt, a_n = v²/ρ','ρ eğrilik yarıçapı.'],
['Kutupsal koordinat','a_r = r̈ − r·θ̇², a_θ = r·θ̈ + 2·ṙ·θ̇','Son terim Coriolis ivmesidir.'],
['Eğik atış menzili','R = v_0²·sin(2θ)/g','Atış ve düşüş aynı yükseklikte, hava direnci yok.','egikatis']]],
['Kuvvet, iş ve enerji',[
['Newton’un ikinci yasası','ΣF = m·a, ΣF_n = m·v²/ρ','Bileşen bileşen yazılır.','makara'],
['Sürtünmesiz viraj','tanθ = v²/(g·ρ)','θ yolun eğimi.'],
['Kinetik ve potansiyel enerji','T = m·v²/2, V_g = m·g·h, V_y = k·x²/2','','isenerji'],
['İş–enerji','T_1 + V_1 + U_{1→2} = T_2 + V_2','U, korunumlu olmayan kuvvetlerin işi (sürtünme eksi).','isenerji'],
['Güç','P = F·v, P = M·ω','M dönme ekseni etrafındaki moment.','torkguc']]],
['İmpuls ve çarpışma',[
['İmpuls–momentum','m·v_1 + Σ∫F·dt = m·v_2','Dış impuls yoksa momentum korunur.','carpisma'],
['Sekme katsayısı','e = (v_{B2} − v_{A2})/(v_{A1} − v_{B1})','e = 1 tam esnek, e = 0 tam plastik.','carpisma'],
['Açısal momentum','H_O = r × m·v, ΣM_O = dH_O/dt','Merkezî kuvvette H_O sabittir.']]],
['Rijit cisim',[
['Hız ve ivme','v_B = v_A + ω × r_{B/A}, a_B = a_A + α × r_{B/A} − ω²·r_{B/A}','Düzlemsel hareket.'],
['Hareket denklemleri','ΣF = m·a_G, ΣM_G = I_G·α','Sabit eksende ΣM_O = I_O·α.','yuvarlanma'],
['Kaymadan yuvarlanma','v_G = ω·r, a_G = α·r','Gereken sürtünme μ_s·N’yi aşmamalı.','yuvarlanma'],
['Kinetik enerji','T = m·v_G²/2 + I_G·ω²/2','Öteleme + dönme.','yuvarlanma'],
['Kütle atalet momenti','disk m·r²/2, küre 2·m·r²/5, çubuk m·L²/12 (uçta m·L²/3)','Başka eksen için I = I_G + m·d².']]]],
mukavemet:[
['Gerilme ve şekil değiştirme',[
['Normal ve kayma gerilmesi','σ = F/A, τ = V/A','τ burada ortalama değerdir.'],
['Hooke yasası','σ = E·ε, τ = G·γ, G = E/(2·(1 + ν))','Orantı sınırına kadar.','cekme'],
['Eksenel uzama','δ = F·L/(E·A)','Kademeli çubukta parçaların uzaması toplanır.','eksenel'],
['Isıl uzama ve gerilme','δ_T = α·ΔT·L, σ = −E·α·ΔT','İkincisi iki ucu tutulu çubuk içindir.','isilgerilme'],
['Pim ve levha','τ = F/(n·A_pim), σ_b = F/(d·t)','n kesme yüzeyi sayısı (tek 1, çift 2).','pimbag']]],
['Burulma',[
['Kayma gerilmesi ve dönme açısı','τ = T·r/J, φ = T·L/(G·J)','Dairesel kesit, φ radyan.','burulma'],
['Kutupsal atalet momenti','J = π·d⁴/32, J = π·(D⁴ − d⁴)/32','Dolu ve içi boş mil.','burulma'],
['Dolu milde en büyük gerilme','τ_max = 16·T/(π·d³)','','burulma'],
['Güçten tork','T = P/ω = 60·P/(2π·n)','n d/dk; T [N·m] = 9550·P [kW]/n.','torkguc']]],
['Eğilme',[
['Yük, kesme ve moment','dV/dx = −q, dM/dx = V','V = 0 olan yerde moment uç değerdedir.','kiris'],
['Eğilme gerilmesi','σ = M·y/I, σ_max = M/W, W = I/c','c en dış life uzaklık.','kiris'],
['Kesme gerilmesi','τ = V·Q/(I·b)','Dikdörtgende en büyük değer 1,5·V/A.','kiris'],
['Basit kiriş, ortada tekil yük','M_max = F·L/4, δ = F·L³/(48·E·I)','','kiris'],
['Basit kiriş, düzgün yayılı yük','M_max = q·L²/8, δ = 5·q·L⁴/(384·E·I)','','kiris'],
['Ankastre, uçta tekil yük','M_max = F·L, δ = F·L³/(3·E·I)','','kiris'],
['Ankastre, düzgün yayılı yük','M_max = q·L²/2, δ = q·L⁴/(8·E·I)','','kiris']]],
['Bileşik gerilme ve akma',[
['Asal gerilmeler','σ_{1,2} = (σ_x + σ_y)/2 ± √(((σ_x − σ_y)/2)² + τ_{xy}²)','Asal düzlem: tan2θ = 2·τ_{xy}/(σ_x − σ_y).','mohr'],
['von Mises','σ_eş = √(σ_1² − σ_1·σ_2 + σ_2²) = √(σ² + 3·τ²)','İkinci biçim eğilme + burulma içindir.','bilesik'],
['Tresca','σ_eş = √(σ² + 4·τ²)','Daha tutucudur.','bilesik']]],
['Basınçlı kap ve burkulma',[
['İnce cidarlı silindir','σ_θ = p·r/t, σ_x = p·r/(2·t)','t/r ≤ 0,1.','kap'],
['İnce cidarlı küre','σ = p·r/(2·t)','','kap'],
['Euler burkulma yükü','P_kr = π²·E·I/(K·L)²','K: mafsal–mafsal 1, ankastre–serbest 2, ankastre–ankastre 0,5, ankastre–mafsal 0,7.','burkulma'],
['Narinlik','λ = K·L/r, r = √(I/A)','λ küçükse Johnson ya da Tetmajer kullanılır.','burkulma']]]],
termo:[
['Özellikler',[
['Kuruluk derecesi','x = m_buhar/m_toplam, y = y_f + x·y_fg','y yerine v, u, h ya da s yazılır.','buhar'],
['İdeal gaz','P·v = R·T, P·V = m·R·T, R = R_u/M','T kelvin, R_u = 8,314 kJ/(kmol·K).','idealgaz'],
['Özgül ısılar','c_p − c_v = R, k = c_p/c_v','İdeal gazda Δu = c_v·ΔT, Δh = c_p·ΔT.','politropik']]],
['Birinci yasa',[
['Kapalı sistem','Q − W = ΔU + ΔKE + ΔPE','Q sisteme giren, W sistemin yaptığı.','kapalisis'],
['Sınır işi','W_b = ∫P·dV; sabit basınçta P·(V_2 − V_1)','','kapalisis'],
['Politropik iş (P·Vⁿ sabit)','W_b = (P_2·V_2 − P_1·V_1)/(1 − n)','n ≠ 1.','politropik'],
['İzotermal ideal gaz','W_b = P_1·V_1·ln(V_2/V_1)','','politropik'],
['Sürekli akışlı açık sistem','Q̇ − Ẇ = ṁ·[(h_2 − h_1) + (V_2² − V_1²)/2 + g·(z_2 − z_1)]','V²/2 J/kg’dır; kJ/kg için 1000’e böl.','akisli'],
['Türbin ve lüle (adyabatik)','w = h_1 − h_2, V_2 = √(V_1² + 2·(h_1 − h_2))','h J/kg olarak yazılır. Kısılma vanasında h_1 = h_2.','akisli']]],
['İkinci yasa ve entropi',[
['Isı makinesi','η = W_net/Q_H = 1 − Q_L/Q_H, η_Carnot = 1 − T_L/T_H','Sıcaklıklar kelvin.'],
['Soğutma ve ısı pompası','COP_R = Q_L/W, COP_HP = COP_R + 1','Carnot: COP_R = T_L/(T_H − T_L).','sogutma'],
['Entropi değişimi (ideal gaz)','Δs = c_p·ln(T_2/T_1) − R·ln(P_2/P_1)','Sıvı ve katıda Δs = c·ln(T_2/T_1).','politropik'],
['İzentropik ideal gaz','T_2/T_1 = (P_2/P_1)<sup>(k − 1)/k</sup> = (v_1/v_2)<sup>k − 1</sup>','Özgül ısılar sabit.','politropik'],
['İzentropik verim','η_T = (h_1 − h_2)/(h_1 − h_{2s}), η_K = (h_{2s} − h_1)/(h_2 − h_1)','','akisli'],
['Ekserji yıkımı','X_yok = T_0·S_üretim','S_üretim ≥ 0.']]],
['Çevrimler ve nemli hava',[
['Otto','η = 1 − 1/r<sup>k − 1</sup>','r sıkıştırma oranı.','cevrim'],
['Diesel','η = 1 − (r_c<sup>k</sup> − 1)/[r<sup>k − 1</sup>·k·(r_c − 1)]','r_c kesme (ön genişleme) oranı.','cevrim'],
['Brayton (ideal)','η = 1 − 1/r_p<sup>(k − 1)/k</sup>','r_p basınç oranı.','cevrim'],
['Rankine','η = (w_T − w_P)/q_g, w_P ≈ v·(P_2 − P_1)','','rankine'],
['Nemli hava','ω = 0,622·P_v/(P − P_v), φ = P_v/P_g','P_g, o sıcaklıktaki doyma basıncı.','psiko']]]],
isitr:[
['Temel yasalar ve ısıl direnç',[
['İletim (düz duvar)','Q̇ = k·A·(T_1 − T_2)/L','','duvar'],
['Taşınım','Q̇ = h·A·(T_s − T_∞)','','tasinim'],
['Işınım (küçük cisim, geniş çevre)','Q̇ = ε·σ·A·(T_s⁴ − T_ç⁴)','T kelvin, σ = 5,67·10⁻⁸ W/(m²·K⁴).','isinim'],
['Dirençler','R_duvar = L/(k·A), R_taşınım = 1/(h·A), R_silindir = ln(r_2/r_1)/(2π·k·L), R_küre = (r_2 − r_1)/(4π·k·r_1·r_2)','Q̇ = ΔT/R_toplam.','duvar'],
['Kritik yalıtım yarıçapı','r_kr = k/h (silindir), r_kr = 2·k/h (küre)','','duvar']]],
['Isı üretimi, kanatçık ve geçici iletim',[
['Isı üretimli cisim','ΔT_max = ė·L²/(2k) duvar, ė·r_o²/(4k) silindir, ė·r_o²/(6k) küre','Merkez ile yüzey farkı; L yarı kalınlık.','isiuretim'],
['Kanatçık (ucu yalıtılmış)','Q̇ = √(h·p·k·A_c)·(T_b − T_∞)·tanh(m·L), m = √(h·p/(k·A_c))','Taşınımlı uçta L_c = L + A_c/p.','kanatcik'],
['Kanatçık verimi','η_f = tanh(m·L_c)/(m·L_c)','Sabit kesitli kanatçık için.','kanatcik'],
['Toplu kapasite','(T − T_∞)/(T_i − T_∞) = e<sup>−b·t</sup>, b = h·A_s/(ρ·V·c_p)','Bi = h·L_c/k ≤ 0,1, L_c = V/A_s.','toplu'],
['Tek terim yaklaşımı','θ_0 = A_1·e<sup>−λ_1²·Fo</sup>, Fo = α·t/L²','Fo > 0,2.','tekterim']]],
['Taşınım bağıntıları',[
['Boyutsuz sayılar','Re = V·L/ν, Nu = h·L/k, Pr = ν/α, Ra = g·β·ΔT·L³·Pr/ν²','','tasinim'],
['Düz levha, ortalama','Nu = 0,664·Re<sup>0,5</sup>·Pr<sup>1/3</sup> laminer, Nu = 0,037·Re<sup>0,8</sup>·Pr<sup>1/3</sup> türbülanslı','Geçiş Re ≈ 5·10⁵.','tasinim'],
['Boru, laminer tam gelişmiş','Nu = 3,66 (sabit T_s), Nu = 4,36 (sabit ısı akısı)','Re < 2300.','borutasinim'],
['Boru, türbülanslı (Dittus–Boelter)','Nu = 0,023·Re<sup>0,8</sup>·Pr<sup>n</sup>','Re > 10.000; ısıtmada n = 0,4, soğutmada 0,3.','borutasinim'],
['Sabit yüzey sıcaklığında çıkış','T_ç = T_s − (T_s − T_g)·e<sup>−h·A_s/(ṁ·c_p)</sup>','T_g giriş, T_ç çıkış sıcaklığı.','borutasinim']]],
['Işınım ve ısı değiştirici',[
['Wien yasası','λ_max·T = 2898 μm·K',''],
['Görme faktörü','A_i·F_{ij} = A_j·F_{ji}, ΣF_{ij} = 1','','isinim'],
['Paralel levhalar','Q̇ = σ·A·(T_1⁴ − T_2⁴)/(1/ε_1 + 1/ε_2 − 1)','Aynı ε’lu N kalkan ısıyı N + 1’e böler.','isinim'],
['LMTD','Q̇ = U·A·F·ΔT_lm, ΔT_lm = (ΔT_1 − ΔT_2)/ln(ΔT_1/ΔT_2)','ΔT_1 ve ΔT_2 iki uçtaki farklardır. F düzeltme çarpanı, paralel ve ters akışta 1.','isi'],
['ε–NTU','Q̇ = ε·C_min·(T_{sıcak,g} − T_{soğuk,g}), NTU = U·A/C_min','Faz değişiminde ε = 1 − e<sup>−NTU</sup>.','isi']]]],
akiskan:[
['Özellikler ve hidrostatik',[
['Newton viskozite yasası','τ = μ·du/dy, ν = μ/ρ',''],
['Derinlikle basınç','P = P_0 + ρ·g·h','','manometre'],
['Düz yüzeye gelen kuvvet','F_R = ρ·g·h_C·A','h_C ağırlık merkezinin derinliği.','kapak'],
['Basınç merkezi','y_P = y_C + I_{xx}/(y_C·A)','Uzaklıklar yüzey boyunca serbest yüzeyden ölçülür; I_{xx} ağırlık merkezine göredir.','kapak'],
['Kaldırma kuvveti','F_B = ρ·g·V_batan','']]],
['Süreklilik, enerji ve momentum',[
['Süreklilik','ṁ = ρ·V·A, A_1·V_1 = A_2·V_2','İkincisi sıkıştırılamaz akış için.'],
['Bernoulli','P/(ρ·g) + V²/(2·g) + z = sabit','Sürekli, sıkıştırılamaz, sürtünmesiz, akım çizgisi boyunca.','venturi'],
['Pompa ve kayıplı enerji denklemi','P_1/(ρ·g) + α_1·V_1²/(2·g) + z_1 + h_pompa = P_2/(ρ·g) + α_2·V_2²/(2·g) + z_2 + h_türbin + h_L','','boru'],
['Delikten çıkış hızı','V = √(2·g·h)','Torricelli.'],
['Venturi ve orifis','Q = C_d·A_2·√(2·ΔP/(ρ·(1 − β⁴)))','β = d/D.','venturi'],
['Momentum denklemi','ΣF = Σ(ṁ·V)_çıkış − Σ(ṁ·V)_giriş','Vektörel; basınç kuvvetlerini unutma.','dirsek']]],
['Boru akışı',[
['Reynolds sayısı','Re = ρ·V·D/μ = V·D/ν','Boruda laminer sınırı ≈ 2300.','boru'],
['Sürtünme katsayısı','f = 64/Re laminer; 1/√f = −1,8·log[(ε/(3,7·D))<sup>1,11</sup> + 6,9/Re]','İkincisi Haaland, türbülanslı.','boru'],
['Sürekli ve yerel kayıp','h_L = f·(L/D)·V²/(2·g), h_L = K_L·V²/(2·g)','ΔP = ρ·g·h_L.','boru'],
['Laminer boru debisi','Q = π·D⁴·ΔP/(128·μ·L)','Yatay boru (Hagen–Poiseuille).'],
['Pompa gücü','Ẇ = ρ·g·Q·h_pompa/η','','boru']]],
['Dış akış, sıkıştırılabilir akış ve kanal',[
['Laminer sınır tabaka','δ = 4,91·x/√Re_x, C_f = 1,33/√Re_L','C_f levha boyunca ortalama.','sinirtabaka'],
['Sürüklenme ve kaldırma','F_D = C_D·½·ρ·V²·A, F_L = C_L·½·ρ·V²·A','','surukleme'],
['Stokes çökelme hızı','V = (ρ_k − ρ)·g·D²/(18·μ)','Re < 1.','surukleme'],
['Ses hızı ve durma büyüklükleri','c = √(k·R·T), T_0/T = 1 + (k − 1)·Ma²/2, P_0/P = (T_0/T)<sup>k/(k − 1)</sup>','İdeal gaz, izentropik.','sikistirilabilir'],
['Açık kanal (Manning)','V = (1/n)·R_h<sup>2/3</sup>·S_0<sup>1/2</sup>, Fr = V/√(g·y)','SI birimleri; Fr dikdörtgen kanal için.','acikkanal'],
['Hidrolik sıçrama','y_2/y_1 = ½·(√(1 + 8·Fr_1²) − 1)','Yatay dikdörtgen kanal.','acikkanal']]]],
kutle:[
['Derişim ve sınır koşulları',[
['Kütle ve mol kesri','w_i = ρ_i/ρ, y_i = C_i/C = P_i/P','Son eşitlik ideal gaz karışımı için.'],
['Molar derişim','C = P/(R_u·T)','İdeal gaz.'],
['Henry yasası','y_{i,sıvı} = P_{i,gaz}/H','Az çözünen gaz, denge.']]],
['Yayınım',[
['Fick yasası','j_A = −ρ·D_{AB}·dw_A/dx, J_A = −C·D_{AB}·dy_A/dx','Durgun ortam.','kfick'],
['Düz duvar','ṁ = ρ·D_{AB}·A·(w_{A,1} − w_{A,2})/L','','kfick'],
['Silindirik kabuk','ṁ = 2π·L·ρ·D_{AB}·(w_{A,1} − w_{A,2})/ln(r_2/r_1)','','kfick'],
['Küresel kabuk','ṁ = 4π·r_1·r_2·ρ·D_{AB}·(w_{A,1} − w_{A,2})/(r_2 − r_1)','','kfick'],
['Duvarda su buharı','ṁ_v = (P_{v,1} − P_{v,2})/R_{v,toplam}, φ = P_v/P_doyma','P_v o noktadaki P_doyma’yı aşarsa yoğuşma olur.','kbuhar'],
['Yarı sonsuz cisim','(C − C_i)/(C_s − C_i) = erfc(x/(2·√(D·t)))','Sementasyonda kullanılır.','kgecici'],
['Durgun gazdan buharlaşma','N_A = (C·D_{AB}/L)·ln[(1 − y_{A,L})/(1 − y_{A,0})]','Stefan akışı.']]],
['Kütle taşınımı',[
['Taşınım','ṁ = h_kütle·ρ·A·(w_{A,s} − w_{A,∞})','','kbuharlasma'],
['Boyutsuz sayılar','Sc = ν/D_{AB}, Sh = h_kütle·L/D_{AB}, Le = α/D_{AB} = Sc/Pr','','kbuharlasma'],
['Chilton–Colburn benzeşimi','h_ısı/h_kütle = ρ·c_p·Le<sup>2/3</sup>','0,6 < Pr < 60, 0,6 < Sc < 3000.','kbuharlasma'],
['Buharlaşmalı soğutma','T_s = T_∞ − [h_fg/(c_p·Le<sup>2/3</sup>)]·(M_v/M)·(P_{v,s} − P_{v,∞})/P','Işınım yok; deneme yanılmayla çözülür.','kbuharlasma']]]],
makel:[
['Yorulma ve mil',[
['Sürekli mukavemet (çelik)','S_e′ ≈ 0,5·S_ut','S_ut ≤ 1400 MPa; yüzey, boyut ve güvenilirlik faktörleriyle çarpılır.','yorulma'],
['Çentik','K_f = 1 + q·(K_t − 1)','','yorulma'],
['Goodman','σ_a/S_e + σ_m/S_ut = 1/n','Çentik varsa σ_a, K_f ile çarpılır. Akma ayrıca denetlenir: σ_a + σ_m ≤ S_y/n.','yorulma'],
['Milde gerilme','σ = 32·M/(π·d³), τ = 16·T/(π·d³), σ_eş = √(σ² + 3·τ²)','Dolu mil.','mil'],
['Mil çapı (von Mises–Goodman)','d³ = (16·n/π)·[√(4·(K_f·M_a)² + 3·(K_fs·T_a)²)/S_e + √(4·(K_f·M_m)² + 3·(K_fs·T_m)²)/S_ut]','','milyor']]],
['Bağlantılar',[
['Kama','F = 2·T/d, p = F/[(h − t_1)·L_t], τ = F/(b·L_t)','Yuvarlak uçta L_t = L − b.','kama'],
['Cıvata gerilme alanı ve tork','A_t = (π/4)·(d − 0,9382·P)², M ≈ 0,2·F_ön·d','P hatve; 0,2 kuru çelik için.','sikma'],
['Ön gerilmeli cıvata','F_cıvata = F_ön + F_iş·k_c/(k_c + k_p)','Parçalar F_ön = F_iş·k_p/(k_c + k_p) olunca ayrılır.','civata'],
['Köşe kaynağı','a = 0,707·h, τ = F/(a·L)','Uç kraterleri için L yerine L − 2·a alınır.','kaynak'],
['Otoblokaj','β ≤ ρ′, tanβ = P/(π·d_2), tanρ′ = μ/cos(α/2)','']]],
['Yay, rulman ve yatak',[
['Helisel yay','C = D/d, k = G·d⁴/(8·D³·N), τ = K·8·F·D/(π·d³)','K = (4C − 1)/(4C − 4) + 0,615/C (Wahl).','yay'],
['Rulman ömrü','L_{10} = (C/P)<sup>a</sup> milyon devir, L_h = 10⁶·L_{10}/(60·n)','Bilyeli a = 3, makaralı 10/3; P = X·F_r + Y·F_a.','rulman'],
['Kaymalı yatak','p = F/(d·b), f = 2π²·(μ·N/p)·(r/c)','Petroff; N devir/s.','kaymali']]],
['Hareket iletimi',[
['Dişli','m = d/z, i = z_2/z_1 = n_1/n_2, F_t = 2·T/d, F_r = F_t·tanα','α kavrama açısı (20°).','disli'],
['Helisel dişli','F_a = F_t·tanβ, F_r = F_t·tanα_n/cosβ','β helis açısı.','helisel'],
['Kayış','F_1/F_2 = e<sup>μ·θ</sup>, P = (F_1 − F_2)·V','θ küçük kasnağın sarılma açısı (radyan). V kayışta μ yerine μ/sin(β/2), β kanal açısı.','kayis'],
['Zincir','V = z·p·n/60','p adım [m], n d/dk.','zincir'],
['Disk kavrama (düzgün aşınma)','T = z·μ·F·(R + r)/2','z sürtünme yüzeyi sayısı.','kavrama']]]],
mdinamik:[
['Mekanizma ve kinematik',[
['Serbestlik derecesi','F = 3·(n − 1) − 2·j_1 − j_2','n gövde dahil uzuv sayısı.'],
['Grashof','s + l ≤ p + q','Sağlanırsa en kısa uzuv tam tur döner.'],
['Ani merkez sayısı','N = n·(n − 1)/2',''],
['Coriolis ivmesi','a_c = 2·ω·V_bağıl','Dönen uzuv üzerinde kayan nokta.'],
['Piston yolu','x ≈ r·[(1 − cosθ) + (λ/2)·sin²θ], λ = r/l','','krankbiyel'],
['Piston hızı ve ivmesi','V ≈ r·ω·[sinθ + (λ/2)·sin2θ], a ≈ r·ω²·[cosθ + λ·cos2θ]','θ üst ölü noktadan.','krankbiyel']]],
['Kuvvet, volan ve balans',[
['Atalet kuvveti ve momenti','F = −m·a_G, M = −I_G·α','D’Alembert.'],
['Volan','C_s = (ω_max − ω_min)/ω_ort, I = ΔE/(C_s·ω_ort²)','','volan'],
['Merkezkaç kuvveti','F = m·r·ω²','','balans'],
['Balans','Σm·r = 0 statik; ek olarak Σm·r·l = 0 dinamik','Vektörel toplam.','balans'],
['Jiroskop momenti','M = I·ω·Ω','Ω dönme ekseninin dönme hızı.']]],
['Dişli dizileri',[
['Sabit eksenli dizi','ω_1/ω_2 = z_2/z_1','Dıştan kavramada yön değişir.'],
['Planet dizi','(ω_g − ω_k)/(ω_ç − ω_k) = −z_ç/z_g','g güneş, ç çember, k kol.']]]],
titresim:[
['Rijitlik',[
['Yay bağlama','paralel k = k_1 + k_2, seri 1/k = 1/k_1 + 1/k_2',''],
['Eşdeğer yaylar','çubuk E·A/L, ankastre uç 3·E·I/L³, basit kiriş ortası 48·E·I/L³, mil G·J/L','']]],
['Serbest titreşim',[
['Doğal frekans','ω_n = √(k/m) = √(g/δ_st), f_n = ω_n/(2π)','','serbest'],
['Sönüm oranı','ζ = c/c_c, c_c = 2·√(k·m) = 2·m·ω_n','','serbest'],
['Sönümlü frekans','ω_d = ω_n·√(1 − ζ²)','ζ < 1.','serbest'],
['Logaritmik azalma','δ = (1/n)·ln(x_0/x_n) = 2π·ζ/√(1 − ζ²)','Küçük sönümde δ ≈ 2π·ζ.','serbest']]],
['Zorlanmış titreşim',[
['Büyütme faktörü','M = 1/√((1 − r²)² + (2·ζ·r)²), r = ω/ω_n','X = M·F_0/k.','zorlanmis'],
['Faz açısı','tanφ = 2·ζ·r/(1 − r²)','r = 1’de φ = 90°.','zorlanmis'],
['Dönen dengesizlik','X = (m_0·e/m)·r²·M','','zorlanmis'],
['İletkenlik oranı','T_r = √(1 + (2·ζ·r)²)·M','r > √2 ise T_r < 1.','zorlanmis']]],
['Çok serbestlik ve sürekli sistemler',[
['Frekans denklemi','det([K] − ω²·[M]) = 0','','ikisd'],
['İki diskli mil','ω_n = √(k_t·(I_1 + I_2)/(I_1·I_2))','Düğüm noktası: I_1·a = I_2·b.','burultit'],
['Titreşim yutucu','√(k_2/m_2) = ω','Ana kütle durur.'],
['Gergin tel','f_n = (n/(2·L))·√(T/ρ_L)','ρ_L birim boyun kütlesi.'],
['Dunkerley','1/ω_1² ≈ Σ1/ω_i²','Alt sınır verir.']]]],
kontrol:[
['Transfer fonksiyonu ve zaman cevabı',[
['Kapalı çevrim','T(s) = G(s)/(1 + G(s)·H(s))','Negatif geri besleme.'],
['Birinci mertebe','c(t) = K·(1 − e<sup>−t/τ</sup>), t_s ≈ 4·τ','t = τ’da %63,2.','rcdevre'],
['İkinci mertebe','G(s) = ω_n²/(s² + 2·ζ·ω_n·s + ω_n²)','','ikinciderece'],
['Aşım','%OS = 100·e<sup>−ζ·π/√(1 − ζ²)</sup>','Yalnız ζ’ya bağlı.','ikinciderece'],
['Tepe ve yerleşme zamanı','t_p = π/(ω_n·√(1 − ζ²)), t_s ≈ 4/(ζ·ω_n)','%2 bandı.','ikinciderece'],
['Yükselme zamanı','t_r = (π − β)/ω_d, cosβ = ζ','%0–100, ζ < 1.','ikinciderece']]],
['Kararlılık ve kalıcı hata',[
['Routh, üçüncü mertebe','a_2·a_1 > a_3·a_0 ve bütün katsayılar pozitif','a_3·s³ + a_2·s² + a_1·s + a_0 = 0.','routh'],
['Hata sabitleri','K_p = lim G(s), K_v = lim s·G(s), K_a = lim s²·G(s)','s → 0, birim geri besleme.','kalicihata'],
['Kalıcı hata','basamak 1/(1 + K_p), rampa 1/K_v, parabol 1/K_a','','kalicihata']]],
['Kök yer eğrisi, Bode ve PID',[
['Asimptotlar','açı (2k + 1)·180°/(n − m), merkez (Σkutup − Σsıfır)/(n − m)','n kutup, m sıfır sayısı.'],
['Faz ve kazanç payı','PM = 180° + φ(ω_gc), GM = −20·log|G(jω_pc)| dB','ω_gc’de |G| = 1, ω_pc’de φ = −180°.'],
['PID','u(t) = K_p·e + K_i·∫e·dt + K_d·de/dt','','pid']]]],
elektrik:[
['Doğru akım',[
['Ohm yasası ve güç','V = I·R, P = V·I = I²·R = V²/R',''],
['İletken direnci','R = ρ·L/A',''],
['Eşdeğer direnç','seri ΣR_i, paralel 1/R_eş = Σ1/R_i','Kondansatörde tersi geçerlidir.','kondansator'],
['En büyük güç aktarımı','R_yük = R_Th, P = V_Th²/(4·R_Th)','Verim %50.'],
['RC ve RL','v_C = V·(1 − e<sup>−t/(R·C)</sup>), i_L = (V/R)·(1 − e<sup>−t·R/L</sup>)','Enerji C·V²/2 ve L·I²/2.','rcdevre']]],
['Alternatif akım',[
['Etkin değer','V = V_m/√2','Sinüs.'],
['Reaktans ve empedans','X_L = 2π·f·L, X_C = 1/(2π·f·C), Z = √(R² + (X_L − X_C)²)','Seri RLC.','rlc'],
['Rezonans','ω_0 = 1/√(L·C)','X_L = X_C.','rlc'],
['Güçler','P = V·I·cosφ, Q = V·I·sinφ, S = √(P² + Q²)','W, VAr, VA.','rlc'],
['Üç fazlı güç','P = √3·V_hat·I_hat·cosφ','Yıldızda V_hat = √3·V_faz, üçgende I_hat = √3·I_faz.','ucfaz'],
['Kompanzasyon','Q_C = P·(tanφ_1 − tanφ_2)','','ucfaz']]],
['Transformatör ve motor',[
['İdeal transformatör','V_1/V_2 = N_1/N_2 = I_2/I_1',''],
['Senkron hız ve kayma','n_s = 120·f/p, s = (n_s − n)/n_s','p kutup sayısı.','asenkron'],
['Mil torku','T = 60·P/(2π·n)','n d/dk.','asenkron']]]],
sonluelem:[
['Elemanlar',[
['Sistem denklemi','[K]·{u} = {F}','Sınır koşulu uygulanmadan [K] tekildir.','fem1d'],
['Çubuk elemanı','[k] = (E·A/L)·[[1, −1], [−1, 1]]','','fem1d'],
['Çubukta gerilme','σ = E·(u_2 − u_1)/L','','fem1d'],
['Düzlem kafes elemanı','σ = (E/L)·[(u_2 − u_1)·c + (v_2 − v_1)·s]','c = cosθ, s = sinθ.','fem2d'],
['Kiriş elemanı (ilk satır)','(E·I/L³)·[12, 6L, −12, 6L]','Düğüm bilinmeyenleri v ve θ.'],
['Yayılı yükün eşdeğeri','F = w·L/2, M = w·L²/12','Kiriş elemanının her ucunda.']]],
['Şekil fonksiyonu, integrasyon ve titreşim',[
['Doğrusal çubuk','N_1 = 1 − x/L, N_2 = x/L','ΣN_i = 1.'],
['Gauss integrasyonu','∫f(ξ)·dξ ≈ Σw_i·f(ξ_i)','n nokta, 2n − 1 dereceli polinomu tam integre eder.','integral'],
['Global eksene dönüşüm','[k]_global = [T]<sup>T</sup>·[k′]·[T]','','fem2d'],
['Modal analiz','([K] − ω²·[M])·{φ} = 0','','ikisd']]]],
muhekonomi:[
['Faiz',[
['Basit ve bileşik faiz','F = P·(1 + i·n), F = P·(1 + i)<sup>n</sup>','','ekfaktor'],
['Efektif faiz','i_e = (1 + r/m)<sup>m</sup> − 1; sürekli bileşikte e<sup>r</sup> − 1','r yıllık nominal, m yılda dönem sayısı.','ekoran'],
['Reel faiz','i′ = (1 + i)/(1 + f) − 1','f enflasyon.','ekoran']]],
['Zaman faktörleri',[
['(F/A, i, n)','[(1 + i)<sup>n</sup> − 1]/i','Tersi (A/F).','ekfaktor'],
['(P/A, i, n)','[(1 + i)<sup>n</sup> − 1]/[i·(1 + i)<sup>n</sup>]','Tersi (A/P): kredi taksiti.','ekkredi'],
['(P/G, i, n)','[(1 + i)<sup>n</sup> − i·n − 1]/[i²·(1 + i)<sup>n</sup>]','İlk artış 2. dönemde.','ekfaktor'],
['Sonsuz ömür','P = A/i','']]],
['Değerlendirme',[
['Net bugünkü değer','NBD = Σ NA_t/(1 + i)<sup>t</sup>','NBD ≥ 0 ise kabul.','eknakit'],
['İç getiri oranı','NBD(İGO) = 0','İGO ≥ MARR ise kabul.','eknakit'],
['Sermaye geri kazanımı','CR = P·(A/P, i, n) − S·(A/F, i, n)','S hurda değeri.','ekfaktor'],
['Doğrusal amortisman','D = (B − S)/n','Çift azalan bakiyelerde D_t = (2/n)·BV_{t−1}.'],
['Vergi sonrası nakit akışı','VSNA = VÖNA − (VÖNA − D)·t','t vergi oranı.'],
['Başabaş miktarı','Q_BE = sabit maliyet/(birim fiyat − birim değişken maliyet)','']]]],
turbo:[
['Hız üçgeni ve Euler',[
['Çevresel hız','u = π·D·n/60','','pompaeuler'],
['Euler (pompa)','H_th = (u_2·c_{u2} − u_1·c_{u1})/g','Dik girişte c_{u1} = 0.','pompaeuler'],
['Çıkış üçgeni','c_{u2} = u_2 − c_{m2}/tanβ_2, Q = π·D_2·b_2·c_{m2}','Kanat kalınlığı ihmal.','pompaeuler'],
['Pompa mil gücü','P = ρ·g·Q·H/η, η = η_h·η_v·η_m','','calisma']]],
['Benzerlik, özgül hız ve kavitasyon',[
['Benzerlik yasaları','Q ∝ n·D³, H ∝ n²·D², P ∝ ρ·n³·D⁵','Verim aynı kabul edilir.','pompayasa'],
['Özgül hız','n_q = n·√Q/H<sup>3/4</sup>','n d/dk, Q m³/s, H m.','ozgulhiz'],
['Mevcut NPSH','NPSH_A = (p_atm − p_v)/(ρ·g) ± z_emme − h_kayıp','Pompa sıvının altındaysa +. NPSH_A > NPSH_R olmalı.','ozgulhiz'],
['Sistem eğrisi','H_sis = H_st + k·Q²','Pompa eğrisiyle kesişimi çalışma noktasıdır.','calisma']]],
['Türbinler',[
['Hidrolik türbin gücü','P = ρ·g·Q·H·η','H net düşü.','pelton'],
['Pelton','c_1 = C_v·√(2·g·H), P = ρ·Q·u·(c_1 − u)·(1 − k·cosβ)','β sapma açısı (≈165°); en iyi u ≈ c_1/2.','pelton'],
['Gaz ve buhar türbini','P = ṁ·(h_1 − h_2), h_1 − h_2 = η_T·(h_1 − h_{2s})','','akisli']]]],
sogutma:[
['Buhar sıkıştırmalı çevrim',[
['Soğutma tesir katsayısı','COP_S = Q̇_L/Ẇ = (h_1 − h_4)/(h_2 − h_1)','Kısılmada h_3 = h_4.','sogutma'],
['Isı pompası','COP_IP = Q̇_H/Ẇ = COP_S + 1','','sogutma'],
['Carnot sınırı','COP_S = T_L/(T_H − T_L)','Kelvin.','sogutma'],
['Debi ve güçler','ṁ = Q̇_L/(h_1 − h_4), Ẇ = ṁ·(h_2 − h_1), Q̇_H = ṁ·(h_2 − h_3)','','sogutma'],
['Kompresör izentropik verimi','η_K = (h_{2s} − h_1)/(h_2 − h_1)','','sogutma'],
['Hacimsel verim','η_v = 1 − C·[(P_2/P_1)<sup>1/n</sup> − 1]','C ölü hacim oranı.']]],
['Çok kademeli ve gazlı çevrim',[
['En uygun ara basınç','P_ara = √(P_e·P_k)','','ikikademe'],
['Flaş odasında buhar oranı','x = (h − h_f)/h_fg','h kısılan akışkanın entalpisi; h_f ve h_fg ara basınçta okunur.','ikikademe'],
['Ters Brayton (ideal)','COP_S = 1/(r_p<sup>(k − 1)/k</sup> − 1)','','gazsogutma']]],
['Soğutma yükü',[
['Duvardan geçen ısı','Q̇ = U·A·ΔT, 1/U = 1/h_i + ΣL/k + 1/h_d','','sogukoda'],
['Ürün yükü','Q = m·[c_1·(T_1 − T_d) + h_don + c_2·(T_d − T_2)]','T_d donma noktası; donmuyorsa yalnız ilk terim.','sogukoda'],
['Soğutma tonu','1 TR = 3,517 kW','']]]],
iym:[
['Geometri ve çevrim',[
['Kurs hacmi','V_h = π·D²·s/4, V_H = z·V_h','','motorperf'],
['Sıkıştırma oranı','ε = (V_h + V_c)/V_c',''],
['Ortalama piston hızı','c_m = 2·s·n','n devir/s.','krankbiyel'],
['Otto','η = 1 − 1/ε<sup>k − 1</sup>','','cevrim'],
['Diesel','η = 1 − (r_c<sup>k</sup> − 1)/[ε<sup>k − 1</sup>·k·(r_c − 1)]','r_c = V_3/V_2.','cevrim']]],
['Performans',[
['Efektif güç','P_e = 2π·n·M_d','n devir/s.','motorperf'],
['Ortalama efektif basınç','p_{me} = 2·P_e/(V_H·n) dört zamanlı, P_e/(V_H·n) iki zamanlı','','motorperf'],
['Özgül yakıt tüketimi','b_e = ṁ_y/P_e','Benzinlide ≈ 250, dizelde ≈ 200 g/kWh.','motorperf'],
['Efektif verim','η_e = P_e/(ṁ_y·H_u) = 1/(b_e·H_u)','','motorperf'],
['Mekanik ve volümetrik verim','η_m = P_e/P_i, η_v = m_hava/(ρ_hava·V_h)','','motorperf'],
['Hava fazlalık katsayısı','λ = gerçek hava/teorik hava','λ < 1 zengin, λ > 1 fakir karışım.','yanma']]]],
yenile:[
['Rüzgâr ve su',[
['Rüzgâr türbini gücü','P = ½·ρ·A·V³·C_p','C_p ≤ 16/27 ≈ 0,593 (Betz).','ruzgar'],
['Yükseklikle hız','V_2/V_1 = (h_2/h_1)<sup>α</sup>','Açık arazide α ≈ 1/7.','ruzgar'],
['Uç hız oranı','λ = ω·R/V',''],
['Hidroelektrik güç','P = ρ·g·Q·H·η','H net düşü.','pelton']]],
['Güneş',[
['Panel gücü','P = P_STC·(G/1000)·[1 + γ·(T_h − 25)]','γ ≈ −%0,3…−0,4/°C.','pv'],
['Hücre sıcaklığı','T_h = T_hava + (NOCT − 20)·G/800','G W/m².','pv'],
['Dolum faktörü','FF = P_max/(V_oc·I_sc)',''],
['Yıllık üretim','E = P_kurulu·H·PR','H yıllık tepe güneş saati, PR ≈ 0,8.','pv'],
['Kolektör verimi','η = F_R·[(τα) − U_L·(T_i − T_a)/G]','','kolektor']]],
['Karşılaştırma',[
['Kapasite faktörü','CF = E_yıl/(P_kurulu·8760)','','ruzgar'],
['Seviyelendirilmiş maliyet','LCOE = (P·(A/P, i, n) + yıllık gider)/E_yıl','P ilk yatırım.','ekfaktor']]]],
enerji:[
['Yakıt ve emisyon',[
['Santral verimi ve yakıt debisi','η = Ẇ_net/Q̇_yakıt, ṁ_yakıt = Ẇ_e/(η·HHV)','','yakitemisyon'],
['CO₂ kütlesi','m_{CO₂} = m_yakıt·C·44/12','C kütlece karbon kesri.','yakitemisyon'],
['SO₂ kütlesi','m_{SO₂} = m_yakıt·S·64/32','S kütlece kükürt kesri.','yakitemisyon'],
['U-235 tüketimi','m = E_ısıl/(6,73·10¹⁰ kJ/kg)','E_ısıl = E_elektrik/η.','nukleer']]],
['Yenilenebilir kaynaklar',[
['Rüzgâr','P = ½·ρ·A·V³·C_p','C_p ≤ 0,593.','ruzgar'],
['Hidroelektrik','Ẇ = η·ρ·g·Q·H','','pelton'],
['Güneş kolektörü','η = Q̇_faydalı/(G·A)','','kolektor'],
['Biyogaz (Buswell)','x = (4c + h − 2o − 3n − 2s)/8','C_cH_hO_oN_nS_s için mol metan.','biyogaz']]],
['Verim ve ekonomi',[
['İkinci yasa verimi','η_II = η/η_Carnot, η_Carnot = 1 − T_L/T_H','Kelvin.'],
['Kapasite faktörü','CF = E_yıl/(P_kurulu·8760)',''],
['Basit geri ödeme','SPP = ilk yatırım/yıllık tasarruf','','eknakit']]]],
imalat:[
['Döküm ve kaynak',[
['Katılaşma süresi (Chvorinov)','T = C·(V/A)²','Besleyici parçadan geç katılaşmalı.','dokum'],
['Kaynakta ısı girdisi','Q = U·I·η·60/V','V kaynak hızı [mm/dk], Q [J/mm].','arkkaynak']]],
['Talaşlı imalat',[
['Kesme hızı ve devir','V = π·D·n/1000, n = 1000·V/(π·D)','D mm, V m/dk.','talasli'],
['Tornalama süresi','t = L·i/(f·n)','i paso sayısı, f mm/dev.','talasli'],
['Talaş kaldırma hızı','Q = V·f·a','cm³/dk.','talasli'],
['Taylor takım ömrü','V·T<sup>n</sup> = C',''],
['Yüzey pürüzlülüğü','R_a ≈ f²/(32·r)','r uç yarıçapı.','puruz'],
['Kesme gücü','P = F_c·V/60000','F_c N, V m/dk, P kW.','kesmekuvveti']]],
['Plastik şekil verme',[
['Haddelemede en büyük ezme','d_max = μ²·R, L = √(R·d)','d = t_0 − t_f.','haddeleme'],
['Sac büküm payı','BA = (π·α/180)·(R + K·t)','','sacbukum'],
['Delme kuvveti','F = U·t·τ_B','U kesme çevresi, τ_B ≈ 0,8·R_m.','sackesme'],
['Derin çekme oranı','DR = D_b/D_p','Tek çekmede ≈ 2’ye kadar.','derincekme'],
['Ekstrüzyon','r_x = A_0/A_f, ε = ln r_x','','ekstruzyon'],
['Tel çekmede kesit azalması','r = 1 − (D_f/D_0)²','Tek pasoda genellikle %20–45.','telcekme']]]],
olcme:[
['Ölçüm serisi ve belirsizlik',[
['Ortalama ve standart sapma','x̄ = Σx_i/n, s = √(Σ(x_i − x̄)²/(n − 1))','','olcumseri'],
['Ortalamanın standart sapması','s_{x̄} = s/√n','','olcumseri'],
['Güven aralığı','x̄ ± t·s/√n','t, n − 1 serbestlik derecesiyle.','olcumseri'],
['Belirsizlik yayılımı','u_y = √(Σ(∂y/∂x_i·u_i)²)','Bağımsız büyüklükler.','belirsizlik'],
['Çarpım ve bölümde bağıl belirsizlik','(u_y/y)² = Σ(a_i·u_i/x_i)²','a_i, x_i’nin üssü.','belirsizlik']]],
['Olasılık ve kalibrasyon',[
['Standart normal değişken','z = (x − μ)/σ','','normal'],
['Doğrusal regresyon','b = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)², a = ȳ − b·x̄','y = a + b·x.','regresyon']]],
['Algılayıcılar',[
['Gerinim ölçer','ΔR/R = k·ε, V_o/V_ex ≈ (k/4)·(ε_1 − ε_2 + ε_3 − ε_4)','k ≈ 2.','kopru'],
['Manometre','ΔP = (ρ_m − ρ)·g·h','','manometre']]]],
malzeme:[
['Kristal yapı',[
['Kafes sabiti','basit kübik a = 2·r, HMK a = 4·r/√3, YMK a = 4·r/√2','Atomik dolgu oranı sırayla 0,52, 0,68 ve 0,74.'],
['Teorik yoğunluk','ρ = n·A/(V_h·N_A)','n hücredeki atom sayısı (HMK 2, YMK 4).'],
['Düzlemler arası uzaklık','d = a/√(h² + k² + l²)','Kübik.'],
['Bragg yasası','n·λ = 2·d·sinθ','']]],
['Difüzyon ve dayanım artırma',[
['Fick’in birinci yasası','J = −D·dc/dx','Kararlı hâl.','kfick'],
['Geçici difüzyon','(C_x − C_0)/(C_s − C_0) = 1 − erf(x/(2·√(D·t)))','Yüzey derişimi sabit.','kgecici'],
['Sıcaklığın etkisi','D = D_0·e<sup>−Q/(R·T)</sup>','T kelvin.'],
['Hall–Petch','σ_y = σ_0 + K·d<sup>−1/2</sup>','d tane boyutu.']]],
['Mekanik özellikler ve faz diyagramı',[
['Mühendislik değerleri','σ = F/A_0, ε = Δl/l_0','','cekme'],
['Gerçek değerler','σ_g = σ·(1 + ε), ε_g = ln(1 + ε)','Boyun vermeye kadar.','cekme'],
['Kopma uzaması ve kesit daralması','%A = 100·(l_f − l_0)/l_0, %Z = 100·(A_0 − A_f)/A_0','','cekme'],
['Kaldıraç kuralı','W_α = (C_β − C_0)/(C_β − C_α)','İki fazlı bölgede.','fec']]]],
isg:[
['Risk ve gürültü',[
['Matris yöntemi','Risk = Olasılık × Şiddet',''],
['Fine–Kinney','R = O·F·Ş','Olasılık, frekans, şiddet.','finekinney'],
['Gürültülerin toplamı','L = 10·log(Σ10<sup>L_i/10</sup>)','Eşit iki kaynak +3 dB.','gurultu'],
['Günlük maruziyet','L_{EX,8h} = L_{Aeq,T} + 10·log(T/8)','T saat.','gurultu']]]]};
/* formül listesi olan sayfaların başlığı ve tanımı bunu da söyler */
function szFormAd(L){for(const s of L)if(SZFORM[s.id]){s.nf=SZFORM[s.id].reduce((a,g)=>a+g[1].length,0);s.name='Konu özeti, formüller ve test';s.title=s.title.replace('Konu Özeti ve Sözel Test','Konu Özeti, Formüller ve Test');s.desc=s.desc.replace('dersi için konu özeti:','dersi için konu özeti ve formüller:')}return L}
szFormAd(typeof SOZEL==='undefined'?[]:SOZEL);
/* bölümün HTML'i; formülü olmayan derste boş döner */
function szFormHTML(id,site,base){const G=SZFORM[id];if(!G)return '';const e=x=>String(x).replace(/<(?!\/?sup>)/g,'&lt;'),ad=(n,k)=>{const T=k&&typeof TOOLS!=='undefined'?TOOLS.find(x=>x.id===k):null;return T?`<a href="${site?base+T.slug+'/':'#'+T.id}" title="${T.name} aracını aç">${n}</a>`:n};
/* yan yana yazılan formüller satır sonunda bölünmesin diye her biri ayrı kutuda */
const parca=f=>{const P=[];let k=0,t='';for(let j=0;j<f.length;j++){const c=f[j];if('([{'.includes(c))k++;if(')]}'.includes(c))k--;t+=c;if(k===0&&(c===','||c===';')&&f[j+1]===' '){P.push(t);t='';j++}}P.push(t);return P.map(x=>`<span>${e(x)}</span>`).join(' ')};
return `<section id="szformul"><h2>Formüller</h2><p>Sınavdan önce tekrar etmek için temel bağıntılar. Altı çizili adlar ilgili hesap aracını açar.</p><p><button type="button" class="btn" id="fyaz">Formülleri yazdır</button></p>${G.map(([b,R])=>`<h3>${b}</h3><table class="fmt"><thead><tr><th scope="col">Ne için?</th><th scope="col">Formül</th><th scope="col">Koşul ve açıklama</th></tr></thead><tbody>${R.map(([n,f,a,k])=>`<tr><th scope="row">${ad(n,k)}</th><td class="fm">${parca(f)}</td><td>${e(a||'')}</td></tr>`).join('')}</tbody></table>`).join('')}</section>`}
