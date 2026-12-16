# Dikdörtgen kanalda taşınım (kanaltasinim) ve ampulde taşınım + ışınım (ampul) araçları için
# bağımsız referans testi. Akışkan özellikleri sitenin tablolarından değil CoolProp'tan alınır;
# korelasyonlar (Shah-London tablosu, Gnielinski, Churchill küre) burada ayrıca yazılmıştır.
# Çalıştır: python3 test_isi2_ref.py
import json, math, os, subprocess, tempfile, random
import CoolProp.CoolProp as CP
from scipy import optimize

D = os.path.dirname(os.path.abspath(__file__))
JS = r"""
const fs=require('fs');const D=process.argv[2]+'/';
const STEAM=JSON.parse(fs.readFileSync(D+'steam.json')),IF97=JSON.parse(fs.readFileSync(D+'if97.json')),R134=JSON.parse(fs.readFileSync(D+'r134a.json'));
const document={querySelectorAll:()=>[]};const localStorage={getItem:()=>null,setItem(){}};
eval(['lib.js','tools.js','tools2.js','tools3.js','tools4.js','tools5.js','tools6.js','tools7.js','tools8.js','tools9.js'].map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+'\nconst EX={};\n'+fs.readFileSync(D+'ornek2.js','utf8')+`
const cases=JSON.parse(fs.readFileSync(process.argv[3]));for(const id of ['kanaltasinim','ampul'])for(const e of EX[id])cases.push({tool:id,v:e.v,ex:e.t});
const out=[];for(const c of cases){const t=TOOLS.find(x=>x.id===c.tool);const v=Object.fromEntries(t.groups.flatMap(g=>g[1]).map(f=>[f.k,f.d]));Object.assign(v,c.v);const r=t.calc(v);
out.push({tool:c.tool,v,ex:c.ex||'',err:r.err||null,main:r.err?null:r.main,k:r.err?{}:Object.fromEntries(r.kpis.map(k=>[k[0],k[1]])),steps:r.err?[]:r.steps})}
console.log(JSON.stringify(out));`);
"""

def prop(fl, T):
    f = 'Air' if fl == 'Hava' else 'Water'; TK = T + 273.15; P = 101325
    rho = CP.PropsSI('D', 'T', TK, 'P', P, f); mu = CP.PropsSI('V', 'T', TK, 'P', P, f)
    return dict(rho=rho, cp=CP.PropsSI('C', 'T', TK, 'P', P, f), k=CP.PropsSI('L', 'T', TK, 'P', P, f), nu=mu / rho, Pr=CP.PropsSI('Prandtl', 'T', TK, 'P', P, f))

# Shah & London, tam gelişmiş laminer akış, dikdörtgen kesit (b/a, Nu_T, Nu_H, f·Re)
SL = [(1.0, 2.98, 3.61, 56.92), (1 / 2, 3.39, 4.12, 62.20), (1 / 3, 3.96, 4.79, 68.36), (1 / 4, 4.44, 5.33, 72.93),
      (1 / 6, 5.14, 6.05, 78.81), (1 / 8, 5.60, 6.49, 82.34), (0.0, 7.54, 8.23, 96.00)]
def sl(ratio):
    x = 1 / ratio; pts = sorted(SL)
    for (x0, *a), (x1, *b) in zip(pts, pts[1:]):
        if x0 <= x <= x1:
            w = (x - x0) / (x1 - x0); return [a[j] + (b[j] - a[j]) * w for j in range(3)]

def kanal(v):
    a, b = v['a'] / 1000, v['b'] / 1000; Ac = a * b; P = 2 * (a + b); Dh = 4 * Ac / P; As = P * v['L']; ts = v['bs'].startswith('Sabit yüzey')
    Te = v['Ts'] if ts else v['Ti'] + 10
    for _ in range(30):  # özellikleri ortalama sıcaklıkta yakınsayana dek yinele
        p = prop(v['fl'], (v['Ti'] + Te) / 2); V = v['m'] / (p['rho'] * Ac); Re = V * Dh / p['nu']
        if Re < 2300:
            nT, nH, fRe = sl(max(a, b) / min(a, b)); Nu = nT if ts else nH; f = fRe / Re
        else:
            f = (0.790 * math.log(Re) - 1.64) ** -2; Nu = f / 8 * (Re - 1000) * p['Pr'] / (1 + 12.7 * math.sqrt(f / 8) * (p['Pr'] ** (2 / 3) - 1))
        h = Nu * p['k'] / Dh
        Te_new = v['Ts'] - (v['Ts'] - v['Ti']) * math.exp(-h * As / (v['m'] * p['cp'])) if ts else v['Ti'] + v['qs'] * As / (v['m'] * p['cp'])
        if abs(Te_new - Te) < 1e-9: break
        Te = Te_new
    Q = v['m'] * p['cp'] * (Te - v['Ti'])
    return dict(Dh=Dh * 1000, Re=Re, Nu=Nu, h=h, Te=Te, Q=abs(Q), dP=f * v['L'] / Dh * p['rho'] * V * V / 2, Tsc=None if ts else Te + v['qs'] / h)

SIG = 5.670374e-8
def ampQ(Dm, Ts, Ti, Tsur, eps):
    A = math.pi * Dm * Dm; Tf = (Ts + Ti) / 2; p = prop('Hava', Tf); be = 1 / (Tf + 273.15)
    Ra = 9.81 * be * (Ts - Ti) * Dm ** 3 / p['nu'] ** 2 * p['Pr']
    Nu = 2 + 0.589 * Ra ** 0.25 / (1 + (0.469 / p['Pr']) ** (9 / 16)) ** (4 / 9); h = Nu * p['k'] / Dm
    Qc = h * A * (Ts - Ti); Qr = eps * SIG * A * ((Ts + 273.15) ** 4 - (Tsur + 273.15) ** 4)
    return dict(Ra=Ra, Nu=Nu, h=h, Qc=Qc, Qr=Qr, Q=Qc + Qr)
def ampul(v):
    Dm = v['D'] / 1000
    if v['md'].startswith('Güçten'):
        Qh = v['P'] * v['fh'] / 100; Ts = optimize.brentq(lambda T: ampQ(Dm, T, v['Ti'], v['Tsur'], v['eps'])['Q'] - Qh, max(v['Ti'], v['Tsur']) + 1e-3, 3000, xtol=1e-9)
    else:
        Ts = v['Ts']
    r = ampQ(Dm, Ts, v['Ti'], v['Tsur'], v['eps']); r['Ts'] = Ts; return r

random.seed(7); cases = []
for _ in range(25):
    fl = random.choice(['Hava', 'Su']); a = random.choice([20, 40, 100, 200, 300]); b = a / random.choice([1, 1.5, 2, 3, 5, 7, 10, 12])
    if fl == 'Hava': m = random.choice([0.0005, 0.002, 0.05, 0.3]) * (a * b / 20000); Ti = random.uniform(10, 80)
    else: m = random.choice([0.002, 0.02, 0.5]) * (a * b / 800); Ti = random.uniform(15, 60)
    bs = random.choice(['Sabit yüzey sıcaklığı', 'Sabit ısı akısı'])
    cases.append(dict(tool='kanaltasinim', v=dict(fl=fl, a=a, b=round(b, 3), L=random.choice([1, 3, 10]), m=m, Ti=Ti, bs=bs, Ts=Ti + random.choice([-30, 25, 40]), qs=random.choice([200, 1000, 3000]))))
for _ in range(15):
    md = random.choice(['Güçten yüzey sıcaklığı', 'Yüzey sıcaklığından ısı kaybı']); Ti = random.uniform(15, 30)
    cases.append(dict(tool='ampul', v=dict(md=md, D=random.choice([45, 60, 80, 110]), P=random.choice([25, 40, 60, 100, 150]), fh=random.choice([80, 90, 95]),
                                          Ts=Ti + random.uniform(40, 160), Ti=Ti, Tsur=Ti + random.uniform(-8, 3), eps=random.choice([.8, .9, .95]))))
cases.append(dict(tool='kanaltasinim', v={})); cases.append(dict(tool='kanaltasinim', v=dict(fl='Su', a=10, b=5, L=10, m=0.001, Ti=40, bs='Sabit ısı akısı', qs=5000))); cases.append(dict(tool='ampul', v=dict(D=30, P=200, fh=95))); cases.append(dict(tool='ampul', v={})); cases.append(dict(tool='ampul', v={'md': 'Yüzey sıcaklığından ısı kaybı'}))

with tempfile.TemporaryDirectory() as td:
    open(os.path.join(td, 'r.js'), 'w').write(JS); json.dump(cases, open(os.path.join(td, 'c.json'), 'w'))
    R = json.loads(subprocess.run(['node', os.path.join(td, 'r.js'), D, os.path.join(td, 'c.json')], capture_output=True, text=True, check=True).stdout)

n = h_ = 0; by = {}; n_out = {}
def ok(c, m, tool):
    global n, h_
    n += 1; by.setdefault(tool, [0, 0]); by[tool][0] += 1
    if not c: h_ += 1; by[tool][1] += 1; print('HATA:', m)
def near(a, b, rel, m, tool, ab=0):
    ok(abs(a - b) <= max(ab, rel * abs(b)), f'{m}: site {a} ≠ ref {b}', tool)

for r in R:
    v, t = r['v'], r['tool']; tag = f"{t} {r['ex'] or json.dumps(v, ensure_ascii=False)[:120]}"
    # Özellik tablosu aralığı (hava −10…300 °C, su 10…100 °C) dışına çıkan durumda site hata vermeli
    if t == 'kanaltasinim':
        lo, hi = (10, 100) if v['fl'] == 'Su' else (-10, 300); Te = kanal(v)['Te']
        out = not (lo <= v['Ti'] <= hi and lo <= Te <= hi); near_b = min(abs(Te - lo), abs(Te - hi)) < 5
    else:
        f0 = ampul(v); Tf = (f0['Ts'] + v['Ti']) / 2; out = Tf > 300; near_b = abs(Tf - 300) < 5
    if near_b: continue
    if out:
        ok(r['err'] is not None and 'tablo' in r['err'], tag + ': tablo dışı durumda hata beklenirdi', t); n_out[t] = n_out.get(t, 0) + 1; continue
    ok(r['err'] is None, tag + ': hata ' + str(r['err']), t)
    if r['err']: continue
    ok(all('NaN' not in s and 'undefined' not in s for s in r['steps']), tag + ': adımlarda geçersiz değer', t)
    k = r['k']
    if t == 'kanaltasinim':
        f = kanal(v)
        near(k['Hidrolik çap, D_h'], 2 * v['a'] * v['b'] / (v['a'] + v['b']), 1e-12, tag + ' D_h = 2ab/(a+b)', t)
        near(k['Reynolds sayısı, Re'], f['Re'], .03, tag + ' Re', t)
        lam = f['Re'] < 2300
        if (k['Reynolds sayısı, Re'] < 2300) != lam: continue  # sınıra çok yakın durum: iki özellik kaynağı farklı rejim seçebilir
        near(k['Nusselt sayısı, Nu'], f['Nu'], 1e-6 if lam else .03, tag + ' Nu', t)
        near(k['Isı taşınım katsayısı, h'], f['h'], .03, tag + ' h', t)
        near(r['main'][1], f['Te'], 0, tag + ' T_ç', t, ab=.5)
        qk = [x for x in k if x.endswith('ısı, Q̇')][0]; near(k[qk], f['Q'], .03, tag + ' Q̇', t, ab=.5)
        near(k['Basınç kaybı, ΔP'], f['dP'], .04, tag + ' ΔP', t)
        if f['Tsc'] is not None: near(k['Çıkışta yüzey sıcaklığı'], f['Tsc'], 0, tag + ' T_s,ç', t, ab=max(.6, .03 * (f['Tsc'] - f['Te'])))
    else:
        f = ampul(v); gu = v['md'].startswith('Güçten')
        Ts = r['main'][1] if gu else k['Cam yüzey sıcaklığı, T_s']
        near(Ts, f['Ts'], 0, tag + ' T_s', t, ab=1.5 if gu else 1e-9)
        near(k['Taşınımla atılan, Q̇_taş'], f['Qc'], .03, tag + ' Q_taş', t)
        near(k['Işınımla atılan, Q̇_ış'], f['Qr'], .03, tag + ' Q_ış', t)
        near(k['Isı taşınım katsayısı, h_taş'], f['h'], .03, tag + ' h', t)
        near(k['Rayleigh sayısı, Ra'], f['Ra'], .06, tag + ' Ra', t)
        tot = k['Taşınımla atılan, Q̇_taş'] + k['Işınımla atılan, Q̇_ış']
        if gu: near(tot, v['P'] * v['fh'] / 100, 1e-6, tag + ' enerji dengesi', t)
        else: near(r['main'][1], tot, 1e-12, tag + ' toplam', t)

ok(sum(1 for r in R if r['tool'] == 'kanaltasinim' and not r['err'] and r['k']['Reynolds sayısı, Re'] < 2300) >= 5, 'yeterince laminer durum yok', 'kanaltasinim')
ok(sum(1 for r in R if r['tool'] == 'kanaltasinim' and not r['err'] and r['k']['Reynolds sayısı, Re'] > 4000) >= 5, 'yeterince türbülanslı durum yok', 'kanaltasinim')
ok(all(n_out.get(x, 0) >= 1 for x in ('kanaltasinim', 'ampul')), 'tablo dışı hata durumu denenmedi', 'genel')
print({a: f'{c - e}/{c}' for a, (c, e) in by.items()}, 'tablo dışı:', n_out, f'ISI2 REF {n} kontrol, hata {h_}')
raise SystemExit(1 if h_ else 0)
