import json,math
D=json.load(open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'y3.json')))
PA=lambda i,n:((1+i)**n-1)/(i*(1+i)**n); FA=lambda i,n:((1+i)**n-1)/i; PG=lambda i,n:((1+i)**n-i*n-1)/(i*i*(1+i)**n)
geo=lambda A,g,i,n: sum(A*(1+g)**(t-1)/(1+i)**t for t in range(1,n+1))
def npv(cf,i): return sum(c/(1+i)**t for t,c in enumerate(cf))
def irr(cf):
    lo,hi=0.0,5.0
    for _ in range(200):
        m=(lo+hi)/2
        if npv(cf,lo)*npv(cf,m)<=0: hi=m
        else: lo=m
    return (lo+hi)/2
n=e=0
def ok(l,a,b,t=1e-6):
    global n,e; n+=1
    if abs(a-b)>t*max(1,abs(b)): e+=1; print('FAIL',l,a,b)
for o in D:
    V,k=o['V'],o['k']
    if o.get('bad') or o.get('badfig'): e+=1;print('BAD',o['t'],o['d'])
    if o['t'].startswith('Bireysel'):
        im=V['a']/300; iy=(1+im)**12-1; N=12*V['yil']; F=sum(V['A']*(1+im)**(N-t) for t in range(1,N+1))
        ok('iy',k['Yıllık efektif oran']/100,iy); ok('F',k['Toplam birikim, F'],F); r=(1+iy)/(1+V['f']/100)-1; ok('r',k['Yıllık reel getiri, r']/100,r); ok('Fr',k['Reel (bugünkü TL) birikim'],F/(1+V['f']/100)**V['yil'])
    elif o['t'].startswith('Konut'):
        i3=(1+V['a']/400)**3-1; A=V['P']*i3/(1-(1+i3)**-V['n']); B=V['P']
        for t in range(V['k']): B=B*(1+i3)-A
        ok('A',k['Taksit tutarı, A'],A); ok('B',k['Kalan borç, B'],B)
        i32=(1+V['a2']/400)**3-1; A2=B*i32/(1-(1+i32)**-V['n2']); ok('A2',k['Yeni taksit, A₂'],A2)
    elif o['t'].startswith('Kompresör'):
        iq=(1+V['iy']/100)**.25-1; g=V['g']/100; A1=V['E']/4*V['c']; nq=4*V['N']; P=geo(A1,g,iq,nq)
        ok('PV',k['Tasarrufların bugünkü değeri'],P)
        # payback by brute search
        f=lambda x: sum(A1*(1+g)**(t-1)/(1+iq)**t for t in range(1,int(x)+1))
        nb=k['Basit geri ödeme süresi']; ok('nb',A1*((1+g)**nb-1)/g,V['I'])
        nd=k['Dinamik geri ödeme süresi']; ok('nd',A1*(1-((1+g)/(1+iq))**nd)/(iq-g),V['I'])
        assert nd>nb
    elif o['t'].startswith('Kazan'):
        i=V['i']/100; ee=V['e']/100; N=V['n']
        def pw(I,F,M,G,S): return I+sum((F*(1+ee)**(t-1)+M+G*(t-1))/(1+i)**t for t in range(1,N+1))-S/(1+i)**N
        PA_=pw(V['IA'],V['FA'],V['MA'],V['GA'],V['SA']); PB=pw(V['IB'],V['FB'],V['MB'],V['GB'],V['SB'])
        ok('PA',k['A kazanı gider bugünkü değeri, BD_A'],PA_); ok('PB',k['B kazanı gider bugünkü değeri, BD_B'],PB)
        cf=[-(V['IB']-V['IA'])]+[(V['FA']-V['FB'])*(1+ee)**(t-1)+(V['MA']-V['MB'])+(V['GA']-V['GB'])*(t-1)+((V['SB']-V['SA']) if t==N else 0) for t in range(1,N+1)]
        r=irr(cf); ok('irr',k['Ek yatırımın geri ödeme oranı, r']/100,r,1e-5)
        n+=1
        if (PB<PA_)!=(r>i): e+=1; print('consistency',o['d'])
    elif o['t'].startswith('Frekans'):
        A1=V['Pm']*V['h']*V['s']/100*V['c']; P=geo(A1,V['g']/100,V['i']/100,V['n']); ok('Imax',k['En yüksek yatırım tutarı, I_maks'],P)
print('YTÜ-3 REF',len(D),'varyant,',n,'kontrol, hata',e)
