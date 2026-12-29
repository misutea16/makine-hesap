# yakin.py: her araç için birlikte kullanılan araç listesi var mı, kimlikler geçerli mi, liste kendini ya da tekrar içeriyor mu
import os,sys
D=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,D)
from yakin import YAKIN
import re
S=set(re.findall(r"\bid:'([a-z0-9]+)'",''.join(open(os.path.join(D,f),encoding='utf-8').read() for f in os.listdir(D) if f.endswith('.js') and re.match(r'(tools\d*|tables)\.js$',f))))
h=0
for k,v in YAKIN.items():
    if k not in S: print('bilinmeyen araç',k); h+=1
    if k in v: print('kendine bağlantı',k); h+=1
    if len(v)!=len(set(v)): print('yinelenen',k,v); h+=1
    if not 1<=len(v)<=6: print('uzunluk',k,len(v)); h+=1
    for x in v:
        if x not in S: print('bilinmeyen bağlantı',k,x); h+=1
print('yakin: %d araç, %d bağlantı, %d hata'%(len(YAKIN),sum(map(len,YAKIN.values())),h)); sys.exit(1 if h else 0)
