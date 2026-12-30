"""Sayfanın kullanmadığı stil kurallarını atar. Bir seçici, içindeki her sınıf, kimlik ve data- niteliği sayfada ya da sayfanın betiklerinde geçiyorsa kalır."""
import re
def _bol(css):
    """[(baş, gövde | alt kurallar)] — @media içindekiler de ayrılır"""
    out=[];i=0
    while i<len(css):
        j=css.find('{',i)
        if j<0: break
        bas=css[i:j].strip(); d=1;k=j+1
        while d: d+={'{':1,'}':-1}.get(css[k],0);k+=1
        g=css[j+1:k-1]; out.append((bas,_bol(g) if bas.startswith('@media') else g)); i=k
    return out
_AD=re.compile(r'[.#]([A-Za-z_][\w-]*)|\[([\w-]+)')
def _sec(s):
    """virgülle ayrılmış seçiciler (parantez içindeki virgüle dokunmaz)"""
    o=[];d=0;c=''
    for x in s:
        if x in '([': d+=1
        elif x in ')]': d-=1
        if x==',' and not d: o.append(c);c=''
        else: c+=x
    return o+[c]
def hazirla(css): return [(b,g) for b,g in _bol(css)]
def ayikla(K,var):
    o=[]
    for b,g in K:
        if b.startswith('@media'):
            ic=ayikla(g,var)
            if ic: o.append(b+'{'+ic+'}')
        elif b.startswith('@'): o.append(b+'{'+g+'}')
        else:
            s=[x.strip() for x in _sec(b) if all((a or n) in var for a,n in _AD.findall(re.sub(r':not\([^)]*\)|"[^"]*"','',x)))]
            if s: o.append(','.join(s)+'{'+g+'}')
    return ''.join(o)
KEL=re.compile(r'[A-Za-z_][\w-]*')
def kelimeler(*m): return set().union(*(KEL.findall(x) for x in m))
def uretilen(js):
    """kabuk.js'in her sayfada oluşturabildiği sınıf ve kimlikler (yalnız aradıkları değil)"""
    v=set()
    for m in re.findall(r'(?:class|id)="([^"$]+)"|className\s*=\s*[\'"]([^\'"]+)|\.id\s*=\s*[\'"]([^\'"]+)|classList\.\w+\(\s*[\'"]([\w-]+)',js): v|=set(KEL.findall(' '.join(m)))
    return v
