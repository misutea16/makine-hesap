"""Bağımsız referans: Enerji sözel sayfasındaki 'g CO2 / MJ ısı' tablosunu
yakıt bileşiminden yeniden hesaplar ve sayfadaki değerlerle karşılaştırır.
Ayrıca Betz sınırı ve yakıt hücresi ideal verimi gibi metindeki sayıları denetler."""
import re, subprocess, json, os
D = os.path.dirname(os.path.abspath(__file__))
# Kütle oranı karbon ve HHV [kJ/kg]: (C kütle kesri, HHV)
def frac(nC, nH):
    return 12*nC/(12*nC+1*nH)
yakit = {
    'Karbon (kömüre yakın)': (1.0, 32800),
    'Kalıntı yağ': (0.856, 42500),
    'Damıtılmış yağ': (0.872, 45200),
    'Dizel': (frac(12, 22), 46100),
    'Benzin': (frac(8, 15), 47300),
    'Metan (doğal gaz)': (frac(1, 4), 55530),
}
src = open(os.path.join(D, 'sozel.js'), encoding='utf8').read()
hata = 0; n = 0
for ad, (c, hhv) in yakit.items():
    beklenen = c*44/12/hhv*1e6  # g CO2 / MJ
    m = re.search(r'<tr><td>' + re.escape(ad) + r'</td><td>[^<]*</td><td>[^<]*</td><td>([\d,]+)</td></tr>', src)
    n += 1
    if not m:
        print('HATA satır yok', ad); hata += 1; continue
    deger = float(m.group(1).replace(',', '.'))
    if abs(deger-beklenen) > 0.06:
        print('HATA', ad, deger, round(beklenen, 2)); hata += 1
# Metindeki sabitler
kontrol = [
    ('16/27 ≈ %59,3', abs(16/27*100-59.3) < 0.05),
    ('237,2/285,8 ≈ %83', abs(237.2/285.8*100-83) < 0.5),
    ('44/12 ≈ 3,67', abs(44/12-3.67) < 0.005),
]
for metin, ok in kontrol:
    n += 1
    if metin not in src or not ok:
        print('HATA', metin); hata += 1
# Kömür / doğal gaz: ısı başına CO2 oranı 'yaklaşık yarı' iddiası
n += 1
oran = (yakit['Metan (doğal gaz)'][0]/yakit['Metan (doğal gaz)'][1])/(1/32800)
if not 0.4 < oran < 0.5:
    print('HATA kömür/gaz oranı', oran); hata += 1
print(f'sozel ref: {n} kontrol, hata {hata}')
raise SystemExit(1 if hata else 0)
