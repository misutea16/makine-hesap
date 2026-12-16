"""Flanş ölçüleri (EN 1092-1) aracı ile flanş ve boru tabloları için bağımsız referans testi.
Ölçüler bu dosyada ayrıca yazıldı (EN 1092-1 tip 11 tabloları, yayımlanmış üretici kataloglarından) ve JS verisiyle karşılaştırılır;
hesaplar Python'da yeniden yapılır. Gerilme alanları ISO 898-1 tablosundan, boru ağırlıkları ASME B36.10 tablosundan alınmıştır."""
import json, math, os, re, subprocess
D = os.path.dirname(os.path.abspath(__file__))
JS = r"""
const fs=require('fs');const D=process.argv[1].replace(/[^/]*$/,'');process.chdir(D);
const STEAM=JSON.parse(fs.readFileSync('steam.json')),IF97=JSON.parse(fs.readFileSync('if97.json')),R134=JSON.parse(fs.readFileSync('r134a.json'));
const document={querySelectorAll:()=>[]};const localStorage={getItem:()=>null,setItem(){}};
eval(['lib.js','tools.js','tools2.js','tools3.js','tools4.js','tools5.js','tools6.js','tools7.js','tools8.js','tools9.js','examples.js','tables.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+`
const cases=JSON.parse(process.argv[2]);const t=TOOLS.find(x=>x.id==='flans');const out=[];
for(const c of cases){const v={};t.groups.forEach(([n,fs])=>fs.forEach(f=>v[f.k]=f.d));Object.assign(v,c);const r=t.calc(v);
 out.push(r.err?{err:r.err}:{main:r.main[1],tag:r.tag,warn:r.warn||'',k:Object.fromEntries(r.kpis.map(z=>[z[0],z[1]])),draw:r.draw(400,300).length})}
console.log(JSON.stringify({out,FLANS,FL_OD,FL_DN,lab:FL_DN.map((_,i)=>flLab(i)),fl:TABLES.find(z=>z.id==='flans-en').h(),bo:TABLES.find(z=>z.id==='boru-olcu').h(),refs:REFS.flans,ids:TABLES.map(z=>z.id)}));`)
"""
n = h = 0
def ok(c, m):
    global n, h
    n += 1
    if not c: h += 1; print('HATA', m)
def near(a, b, tol=1e-6, m=''):
    ok(a is not None and abs(a - b) <= tol * max(1, abs(b)), f'{m}: {a} ≠ {b}')

DN = [15, 20, 25, 32, 40, 50, 65, 80, 100, 125, 150, 200, 250, 300]
OD = [21.3, 26.9, 33.7, 42.4, 48.3, 60.3, 76.1, 88.9, 114.3, 139.7, 168.3, 219.1, 273.0, 323.9]
# D, k, delik, cıvata sayısı x M (DN sırasıyla)
REF = {
 'PN 6':  "80 55 11 4M10|90 65 11 4M10|100 75 11 4M10|120 90 14 4M12|130 100 14 4M12|140 110 14 4M12|160 130 14 4M12|190 150 18 4M16|210 170 18 4M16|240 200 18 8M16|265 225 18 8M16|320 280 18 8M16|375 335 18 12M16|440 395 22 12M20",
 'PN 10': "95 65 14 4M12|105 75 14 4M12|115 85 14 4M12|140 100 18 4M16|150 110 18 4M16|165 125 18 4M16|185 145 18 8M16|200 160 18 8M16|220 180 18 8M16|250 210 18 8M16|285 240 22 8M20|340 295 22 8M20|395 350 22 12M20|445 400 22 12M20",
 'PN 16': "95 65 14 4M12|105 75 14 4M12|115 85 14 4M12|140 100 18 4M16|150 110 18 4M16|165 125 18 4M16|185 145 18 8M16|200 160 18 8M16|220 180 18 8M16|250 210 18 8M16|285 240 22 8M20|340 295 22 12M20|405 355 26 12M24|460 410 26 12M24",
 'PN 25': "95 65 14 4M12|105 75 14 4M12|115 85 14 4M12|140 100 18 4M16|150 110 18 4M16|165 125 18 4M16|185 145 18 8M16|200 160 18 8M16|235 190 22 8M20|270 220 26 8M24|300 250 26 8M24|360 310 26 12M24|425 370 30 12M27|485 430 30 16M27",
 'PN 40': "95 65 14 4M12|105 75 14 4M12|115 85 14 4M12|140 100 18 4M16|150 110 18 4M16|165 125 18 4M16|185 145 18 8M16|200 160 18 8M16|235 190 22 8M20|270 220 26 8M24|300 250 26 8M24|375 320 30 12M27|450 385 33 12M30|515 450 33 16M30"}
REF = {pn: [tuple(int(x) for x in re.split(r'[ M]', r)) for r in s.split('|')] for pn, s in REF.items()}
AS = {10: 58.0, 12: 84.3, 16: 157, 20: 245, 24: 353, 27: 459, 30: 561}          # ISO 898-1 gerilme alanı, mm²
HOLE = {10: 11, 12: 14, 16: 18, 20: 22, 24: 26, 27: 30, 30: 33}                  # orta seri delik (ISO 273)
SP = {'4.6': (225, 225), '8.8': (580, 600), '10.9': (830, 830)}                  # ISO 898-1 sınama gerilmesi
IN = ['1/2"', '3/4"', '1"', '1 1/4"', '1 1/2"', '2"', '2 1/2"', '3"', '4"', '5"', '6"', '8"', '10"', '12"']

cases, exp = [], []
for pn, rows in REF.items():
    for i, (Dd, k, hl, nb, M) in enumerate(rows):
        lab = f'DN {DN[i]} ({IN[i]})'
        for p, dc, cl in [(float(pn[3:]), 0, '8.8'), (float(pn[3:]) * 0.6, 0.9 * (k - hl), '10.9'), (float(pn[3:]) * 1.5, 0, '4.6')]:
            cases.append(dict(pn=pn, dn=lab, p=p, dc=dc, cl=cl)); exp.append((pn, i, p, dc, cl))
cases.append(dict(pn='PN 16', dn='DN 100 (4")', dc=200)); exp.append('err')
res = json.loads(subprocess.run(['node', '-e', JS, os.path.join(D, 'x'), json.dumps(cases)], capture_output=True, text=True, check=True).stdout)

ok(res['FL_DN'] == DN, 'DN listesi'); ok(all(abs(a - b) < 1e-9 for a, b in zip(res['FL_OD'], OD)), 'boru dış çapları (EN 10220)')
for pn, rows in REF.items():
    ok([tuple(r) for r in res['FLANS'][pn]] == rows, f'{pn} ölçüleri kaynak tabloyla aynı değil')
    for i, (Dd, k, hl, nb, M) in enumerate(rows):
        ok(HOLE[M] == hl, f'{pn} DN{DN[i]}: delik M{M} için {HOLE[M]} olmalı')
        ok(OD[i] < k - hl and k + hl < Dd, f'{pn} DN{DN[i]}: delikler boru ile flanş kenarı arasına sığmalı')
        ok(math.pi * k / nb - hl > 1.5 * hl - 1e-9, f'{pn} DN{DN[i]}: delikler arası açıklık dar')
        ok(nb % 4 == 0, f'{pn} DN{DN[i]}: cıvata sayısı 4’ün katı olmalı')
for a, b in [('PN 10', 'PN 16'), ('PN 25', 'PN 40')]:
    ok(REF[a][:11] == REF[b][:11], f'{a} ve {b} DN 150’ye kadar aynı olmalı')
for i in range(len(DN)):                                          # basınç sınıfı arttıkça flanş küçülmez
    Ds = [REF[p][i][0] for p in REF]; ok(Ds == sorted(Ds), f'DN{DN[i]}: D PN ile artmalı')

for o, e in zip(res['out'], exp):
    if e == 'err': ok('err' in o, 'büyük conta çapı hata vermeli'); continue
    pn, i, p, dc, cl = e; Dd, k, hl, nb, M = REF[pn][i]; tag = f'{pn} DN{DN[i]} p={p:g}'
    if 'err' in o: ok(False, tag + ' ' + o['err']); continue
    dcc = dc if dc > 0 else (OD[i] + k - hl) / 2
    Fp = p * 1e5 * math.pi * (dcc / 1000) ** 2 / 4; Fb = Fp / nb; sg = Fb / AS[M]
    kk = o['k']
    near(o['main'], Fb / 1000, 1e-9, tag); near(kk['Basınç ayırma kuvveti, F_p'], Fp / 1000, 1e-9, tag)
    near(kk['Cıvata gerilme alanı, A_s'], AS[M], 6e-3, tag + ' A_s'); near(kk['Basınçtan cıvata gerilmesi'], sg, 6e-3, tag)
    near(kk['Sınama dayanımına oranı (σ/S_p)'], 100 * sg / SP[cl][0 if M <= 16 else 1], 6e-3, tag)
    near(kk['Cıvatalar arası açıklık'], math.pi * k / nb - hl, 1e-9, tag); near(kk['Conta ortalama çapı, d_c'], dcc, 1e-9, tag)
    ok((kk['Flanş dış çapı, D'], kk['Cıvata dairesi çapı, k'], kk['Cıvata deliği'], kk['Cıvata sayısı'], kk['Cıvata boyutu']) == (Dd, k, hl, nb, f'M{M}'), tag + ' ölçüler')
    ok((p > float(pn[3:])) == ('üstünde' in o['warn']), tag + ' PN uyarısı'); ok(o['draw'] > 200, tag + ' çizim')

fl = res['fl']   # tablo: her PN için bir bölüm, her DN satırında "n × M" ve ölçüler
for pn, rows in REF.items():
    sec = fl.split(f'<summary>{pn}</summary>')[1].split('</details>')[0]
    for i, (Dd, k, hl, nb, M) in enumerate(rows):
        ok(re.search(rf'DN {DN[i]} \(.*?\)</th><td[^>]*>{str(OD[i]).replace(".", ",")}</td><td[^>]*>{Dd}</td><td[^>]*>{k}</td><td[^>]*>{hl}</td><td[^>]*>{nb} × M{M}<', sec) is not None, f'tablo satırı {pn} DN{DN[i]}')
# boru tablosu: ASME B36.10 Sch 40 metre ağırlıkları (kg/m) ve iç çaplar
W40 = {15: 1.27, 25: 2.50, 50: 5.44, 80: 11.29, 100: 16.07, 150: 28.26, 200: 42.55, 300: 79.73}
DI40 = {15: 15.80, 25: 26.64, 50: 52.50, 80: 77.92, 100: 102.26, 150: 154.08, 200: 202.74, 300: 303.20}
bo = res['bo']
for dn, w in W40.items():
    row = re.search(rf'DN {dn} \(.*?\)</th>(.*?)</tr>', bo).group(1); cells = [float(c.replace(',', '.')) for c in re.findall(r'>([\d,]+)<', row)]
    near(cells[4], DI40[dn], 2e-3, f'Sch 40 DN{dn} iç çap'); near(cells[5], w, 1e-2, f'Sch 40 DN{dn} ağırlık')
ok('TS EN 10255' in bo and bo.count('<tr>') >= 14 + 11 + 2, 'boru tablosu satırları')
ok(res['refs'] == ['flans-en', 'civata-alan', 'civata-sinif'] and {'flans-en', 'boru-olcu'} <= set(res['ids']), 'tablo bağlantıları')
print(f'FLANS REF {n} kontrol, hata {h}')
raise SystemExit(1 if h else 0)
