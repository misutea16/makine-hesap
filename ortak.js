const IF97={"Region1_n":[0.14632971213167,-0.84548187169114,-3.756360367204,3.3855169168385,-0.95791963387872,0.15772038513228,-0.016616417199501,0.00081214629983568,0.00028319080123804,-0.00060706301565874,-0.018990068218419,-0.032529748770505,-0.021841717175414,-5.283835796993e-05,-0.00047184321073267,-0.00030001780793026,4.7661393906987e-05,-4.4141845330846e-06,-7.2694996297594e-16,-3.1679644845054e-05,-2.8270797985312e-06,-8.5205128120103e-10,-2.2425281908e-06,-6.5171222895601e-07,-1.4341729937924e-13,-4.0516996860117e-07,-1.2734301741641e-09,-1.7424871230634e-10,-6.8762131295531e-19,1.4478307828521e-20,2.6335781662795e-23,-1.1947622640071e-23,1.8228094581404e-24,-9.3537087292458e-26],"Region1_Li":[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,1.0,1.0,1.0,1.0,1.0,1.0,2.0,2.0,2.0,2.0,2.0,3.0,3.0,3.0,4.0,4.0,4.0,5.0,8.0,8.0,21.0,23.0,29.0,30.0,31.0,32.0],"Region1_Lj":[-2.0,-1.0,0.0,1.0,2.0,3.0,4.0,5.0,-9.0,-7.0,-1.0,0.0,1.0,3.0,-3.0,0.0,1.0,3.0,17.0,-4.0,0.0,6.0,-5.0,-2.0,10.0,-8.0,-11.0,-6.0,-29.0,-31.0,-38.0,-39.0,-40.0,-41.0],"Region2_n":[-0.0017731742473213,-0.017834862292358,-0.045996013696365,-0.057581259083432,-0.05032527872793,-3.3032641670203e-05,-0.00018948987516315,-0.0039392777243355,-0.043797295650573,-2.6674547914087e-05,2.0481737692309e-08,4.3870667284435e-07,-3.227767723857e-05,-0.0015033924542148,-0.040668253562649,-7.8847309559367e-10,1.2790717852285e-08,4.8225372718507e-07,2.2922076337661e-06,-1.6714766451061e-11,-0.0021171472321355,-23.895741934104,-5.905956432427e-18,-1.2621808899101e-06,-0.038946842435739,1.1256211360459e-11,-8.2311340897998,1.9809712802088e-08,1.0406965210174e-19,-1.0234747095929e-13,-1.0018179379511e-09,-8.0882908646985e-11,0.10693031879409,-0.33662250574171,8.9185845355421e-25,3.0629316876232e-13,-4.2002467698208e-06,-5.9056029685639e-26,3.7826947613457e-06,-1.2768608934681e-15,7.3087610595061e-29,5.5414715350778e-17,-9.436970724121e-07],"Region2_Li":[1.0,1.0,1.0,1.0,1.0,2.0,2.0,2.0,2.0,2.0,3.0,3.0,3.0,3.0,3.0,4.0,4.0,4.0,5.0,6.0,6.0,6.0,7.0,7.0,7.0,8.0,8.0,9.0,10.0,10.0,10.0,16.0,16.0,18.0,20.0,20.0,20.0,21.0,22.0,23.0,24.0,24.0,24.0],"Region2_Lj":[0.0,1.0,2.0,3.0,6.0,1.0,2.0,4.0,7.0,36.0,0.0,1.0,3.0,6.0,35.0,1.0,2.0,3.0,7.0,3.0,16.0,35.0,0.0,11.0,25.0,8.0,36.0,13.0,4.0,10.0,14.0,29.0,50.0,57.0,20.0,35.0,48.0,21.0,53.0,39.0,26.0,40.0,58.0],"Region2_cp0_no":[-9.6927686500217,10.086655968018,-0.005608791128302,0.071452738081455,-0.40710498223928,1.4240819171444,-4.383951131945,-0.28408632460772,0.021268463753307],"Region2_cp0_Jo":[0.0,1.0,-5.0,-4.0,-3.0,-2.0,-1.0,2.0,3.0]},TBLJS='tablo.js?v=3b83079a03',ARAJS='arama.js?v=8da169ec89';
window.MH_FB="makinehesapinfo@gmail.com";
/* ---------- ortak yardımcılar ---------- */
const $=s=>document.querySelector(s);
const sup=e=>String(e).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹⁻'['0123456789-'.indexOf(c)]||c).join('');
const fmt=(x,d=3)=>!isFinite(x)?'—':x.toLocaleString('tr-TR',{minimumFractionDigits:d,maximumFractionDigits:d});
const sig=(x,n=4)=>{if(!isFinite(x))return '—';if(x===0)return '0';const a=Math.abs(x);if(a>=1e6||a<1e-3){const e=Math.floor(Math.log10(a));return fmt(x/10**e,Math.max(0,n-2))+'×10'+sup(e)}const d=Math.max(0,n-1-Math.floor(Math.log10(a)));return fmt(x,Math.min(d,6))};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Alt indis: "w_net", "T_∞", "R_p0,2", "G_cG_p" gibi gösterimleri <sub> ile yazar (metin önce kaçışlanır). */
/* Metne ham JS sayısı olarak giren ondalık noktayı virgüle çevirir. Binlik ayraç (12.000), cıvata sınıfı (8.8) ve çelik malzeme numarası (1.0503, 0.6025) olduğu gibi kalır. */
const TRKAL=/^(?:3\.6|4\.[68]|5\.[68]|6\.8|8\.8|9\.8|10\.9|12\.9|1\.\d{4}|0\.[6-9]\d{3})$/;
const trn=s=>String(s).replace(/(^|[^\p{L}\d.,])(\d+)\.(\d+)(?![.,]?\d)/gu,(m,p,a,b)=>(b.length===3&&a!=='0')||TRKAL.test(a+'.'+b)?m:p+a+','+b);
/* Yazım: "2,67 %" → "%2,67", "+ -3" → "− 3", sayı önündeki kısa çizgi → eksi işareti. */
const dzl=s=>/[%-]/.test(s)?s.replace(/(\d[\d.,]*)\s%(?![\d\p{L}])/gu,'%$1').replace(/%[-−](?=\d)/g,'−%').replace(/\+ [-−](?=\d)/g,'− ').replace(/(^|[\s(\[=;:·×\/|,≈→<>])-(?=%?\d)/g,'$1−'):s;
/* Sonuç kutusunda yüzde işareti Türkçe yazımdaki gibi sayının önünde durur. */
const yzd=(t,u,c='')=>u==='%'&&/\d/.test(t)?t.replace(/^([-−]?)/,(m,e)=>(e?'−':'')+'<small class="on">%</small>'):t+(u?`<small>${esc(u)}</small>`:'');
const trHTML=h=>h.replace(/>([^<>]+)</g,(m,t)=>/\d\.\d/.test(t)?'>'+dzl(trn(t))+'<':'>'+dzl(t)+'<');
/* Beş ve daha çok basamaklı ayraçsız tam sayılara binlik nokta koyar (30000 N → 30.000 N); standart numaraları (ISO 14040) korunur. */
const binlik=s=>s.replace(/(^|[^\p{L}\d.,\/#])(\d{5,})(?![.,]?\d)/gu,(m,p,a,i)=>/(?:ISO|DIN|EN|TS|IEC|AISI|SAE|ASTM)\s?$/.test(s.slice(0,i)+p)?m:p+a.replace(/\B(?=(\d{3})+$)/g,'.'));
const exMetin=h=>bicim(h.replace(/>([^<>]+)</g,(m,t)=>/\d\.\d|\d{5}/.test(t)?'>'+dzl(binlik(trn(t)))+'<':'>'+dzl(t)+'<'));
/* Düz yazılmış simgeleri (Ft, σa, Rm…) ekranda gerçek alt indisle gösterir; liste araca özeldir, çünkü "Re" bir araçta akma dayanımı, ötekinde Reynolds sayısıdır. */
const SIMGE={boru:'Hp hL',isi:'Th,g Th,ç Tc,g Tc,ç cp,h cp,c Cmin Cmax Cr Ch Cc Th Tc cp ṁh ṁc',cevrim:'cp cv wnet Ẇnet',rankine:'wnet Ẇnet hf hfg',buhar:'hf hg hfg sf sg sfg uf ug ufg vf vg vfg',kesit:'Wx Wy Ix Iy Wp',mil:'As Sp Sy',civata:'As Sp Fp Fi Fb Fm Fa σb',yorulma:'σa σm σD σmax σmin σort τa τm τD τmax τmin Rm Re Rz Kt Kf βk',milyor:'σa σm σD σmax τa τm Rm Re Rz Kt,eğ Kt,bur Kt,τ Kt Kf βk,τ βk Ma Mm Ta Tm Ft',rulman:'Fr Fa L10h L10',linsis:'x1 x2 x3 x4 x5 x6 A1 A2 A3 A4 A5 A6',kama:'Ft Kt Re',disli:'Ft Fr Fn Fa Rm Re Kt,τ Kt Kf βk,τ βk σa σm σmax σD τa τm Ma Mm Ta Tm Wp',yay:'Rm',kaynak:'Re Rm',kaynakek:'Re Ft',burkulma:'Re Lk',kap:'Di Re σr σθ σL ri ro',mohr:'σx σy σort τmax τx τxy θp',ozdeger:'σx σy τxy',celik:'Re Rm',kafes:'Fx Fy',fem2d:'Fx Fy',kuvvet3b:'Fx Fy Fz Mx My Mz',kablo3b:'Fx Fy Fz',isenerji:'Fx',bileske:'Fx Fy Fz',dirsek:'Fx Fy Fz',vektor:'Ax Ay Az Bx By Bz',duvar:'Pv',psiko:'Pv',cozelti:'Ka',kanatcik:'Lc Lk'};
const simRe={};const simBul=id=>SIMGE[id]?(simRe[id]=simRe[id]||new RegExp('(^|[^\\p{L}\\d_])(\\d*[ΣΔ]?)('+SIMGE[id].split(' ').sort((a,b)=>b.length-a.length).join('|')+')(?![\\p{L}\\d_])','gu')):null;
const simge=(id,h)=>{const re=simBul(id);if(!re)return h;let sv=0,et=0;return h.split(/(<[^>]*>)/).map(p=>{if(p[0]==='<'){if(/^<svg\b/.test(p))sv++;else if(p==='</svg>')sv--;else if(/^<(option|title)\b/.test(p))et++;else if(/^<\/(option|title)>/.test(p))et--;return p}return et||!p?p:p.replace(re,(m,a,n,b)=>a+n+(sv?altS(b[0]+'_'+b.slice(1)):b[0]+'<sub>'+b.slice(1)+'</sub>'))}).join('')};
const SBRE=/([\p{L}\u0307\u0304Δ∆∞′″)\]])_(?:\{([^{}]*)\}|((?:p0,2|[A-Z0-9]+(?![a-zçğıöşü])|[A-Z][a-zçğıöşü0-9]+|[a-zçğıöşü0-9]+|[α-ωΑ-Ω∞∥⊥])(?:,[\p{L}∞\d]+)?))/gu;
const sbx=h=>h.includes('_')?h.replace(SBRE,(m,a,b,c)=>a+'<sub>'+(b===undefined?c:b)+'</sub>'):h;
/* Üs: e^(−t/τ), r^0,4, d^2 gibi yazımlar <sup> olur. */
const USRE=/\^(?:\(((?:[^()]|\((?:[^()]|\([^()]*\))*\))*)\)|([−-]?\d+(?:[.,]\d+)?|[½⅓¼⅔¾⅕⅖⅗⅘⅜⅝⅞]|[A-Za-zα-ω]+))/g;
const usx=h=>h.includes('^')?h.replace(USRE,(m,a,b)=>'<sup>'+(a===undefined?b:usx(a))+'</sup>'):h;
const sb=s=>sbx(usx(esc(s)));
/* Denklem satırı: yalnız "·" ve "/" sonrasında satır kırılabilir; sayıların ortası bölünmez. */
/* Hazır HTML'deki görünen yazıda kalan "w_net", "e^(−bt)" gibi gösterimleri çevirir; etiketlere, SVG'ye, <code> ve <option> içine dokunmaz. */
const US2=/\^(?:\(((?:[^()\uE002]|\((?:[^()\uE002]|\([^()\uE002]*\))*\))*)\)|([−-]?\d+(?:[.,]\d+)?|[½⅓¼⅔¾⅕⅖⅗⅘⅜⅝⅞]|[A-Za-zα-ω]+))/g;
const us2=x=>x.replace(US2,(m,a,b)=>'<sup>'+(a===undefined?b:us2(a))+'</sup>');
const svgUs=t=>t.replace(US2,(m,a,b)=>'<tspan dy="-5" font-size=".78em">'+(a===undefined?b:a)+'</tspan><tspan dy="5">\u200b</tspan>');
const svgAlt=h=>h.replace(/(<text\b[^>]*>)([^<]*[_^][^<]*)(<\/text>)/g,(m,a,t,c)=>a+svgUs(altS(t))+c);
const bicim=h=>{const T=[],s=h.replace(/<svg[\s\S]*?<\/svg>|<(option|title|textarea|script|style|code|pre)\b[\s\S]*?<\/\1>|<[^>]*>/g,m=>{T.push(m[1]==='s'&&m[2]==='v'?svgAlt(m):m);return (/^<\/?(?:sub|sup|i|b|em|strong|wbr|var)\b/.test(m)?'\uE000':'\uE002')+(T.length-1)+'\uE001'});return /[\^_]/.test(h)?sbx(us2(s)).replace(/[\uE000\uE002](\d+)\uE001/g,(m,i)=>T[i]):h};
const eqb=s=>sbx(usx(esc(s)).replace(/<sup>.*?<\/sup>|([·\/])(?=[^\s>])/g,(m,a)=>a?a+'<wbr>':m));
/* Canlı grafikteki (svg içi) yazılarda araca özel simge ve alt çizgi gösterimi */
const cizim=(id,h)=>svgAlt(simge(id,'<svg>'+h+'</svg>')).slice(5,-6);
/* CO2 → CO₂ */
const kfs=f=>String(f).replace(/([A-Za-z)])(\d+)/g,(m,a,d)=>a+d.split('').map(c=>'₀₁₂₃₄₅₆₇₈₉'[c]).join(''));
const num=v=>parseFloat(String(v).replace(/\s/g,'').replace(',','.'));
const ax=(v,lo,hi,a,b,log)=>log?a+(Math.log10(v)-Math.log10(lo))/(Math.log10(hi)-Math.log10(lo))*(b-a):a+(v-lo)/(hi-lo)*(b-a);
const decades=(lo,hi)=>{const o=[];for(let e=Math.floor(Math.log10(lo));e<=Math.ceil(Math.log10(hi));e++)if(10**e>=lo*.999&&10**e<=hi*1.001)o.push(e);return o};
const nice=(lo,hi,n=5)=>{const r=hi-lo||1,s0=r/n,p=10**Math.floor(Math.log10(s0)),m=s0/p,st=(m<1.5?1:m<3?2:m<7?5:10)*p,o=[];for(let t=Math.ceil(lo/st)*st;t<=hi+st*1e-9;t+=st)o.push(+t.toFixed(10));return o};
const altS=s=>s.replace(/_([\p{L}\d∞]+(?:,[\p{L}\d∞]+)?)/gu,'<tspan dy="4" font-size=".78em">$1</tspan><tspan dy="-4">\u200b</tspan>');
const lbl=(x,y,t,anchor='start',ink)=>`<text x="${x}" y="${y}" text-anchor="${anchor}"${ink?` style="fill:${ink};font-weight:600"`:''}>${altS(esc(t))}</text>`;
const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="7" fill="var(--acc)" stroke="var(--bg)" stroke-width="3"/>`;
const pathOf=pts=>pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)).join('');

/* ---------- IAPWS-IF97 (bölge 1, 2, 4) ---------- */
const IFR=.461526;
const PSAT_N=[0,.11670521452767E+04,-.72421316703206E+06,-.17073846940092E+02,.12020824702470E+05,-.32325550322333E+07,.14915108613530E+02,-.48232657361591E+04,.40511340542057E+06,-.23855557567849E+00,.65017534844798E+03];
function psat(T){const n=PSAT_N,t=T+n[9]/(T-n[10]),A=t*t+n[1]*t+n[2],B=n[3]*t*t+n[4]*t+n[5],C=n[6]*t*t+n[7]*t+n[8];return (2*C/(-B+Math.sqrt(B*B-4*A*C)))**4}
function tsat(P){const n=PSAT_N,b=P**.25,E=b*b+n[3]*b+n[6],F=n[1]*b*b+n[4]*b+n[7],G=n[2]*b*b+n[5]*b+n[8],D=2*G/(-F-Math.sqrt(F*F-4*E*G));return (n[10]+D-Math.sqrt((n[10]+D)**2-4*(n[9]+n[10]*D)))/2}
const p23=T=>.34805185628969e3-.11671859879975e1*T+.10192970039326e-2*T*T;
function reg1(T,P){const Pr=P/16.53,Tr=1386/T,I=IF97.Region1_Li,J=IF97.Region1_Lj,n=IF97.Region1_n;let g=0,gp=0,gt=0,gtt=0;for(let i=0;i<34;i++){const a=7.1-Pr,b=Tr-1.222;g+=n[i]*a**I[i]*b**J[i];gp-=n[i]*I[i]*a**(I[i]-1)*b**J[i];gt+=n[i]*J[i]*a**I[i]*b**(J[i]-1);gtt+=n[i]*J[i]*(J[i]-1)*a**I[i]*b**(J[i]-2)}
const v=Pr*gp*IFR*T/P/1000,h=Tr*gt*IFR*T;return {v,h,s:IFR*(Tr*gt-g),u:h-P*1000*v,cp:-IFR*Tr*Tr*gtt}}
function reg2(T,P){const Pr=P,Tr=540/T,no=IF97.Region2_cp0_no,Jo=IF97.Region2_cp0_Jo,I=IF97.Region2_Li,J=IF97.Region2_Lj,n=IF97.Region2_n;let go=Math.log(Pr),got=0,gott=0;for(let i=0;i<no.length;i++){go+=no[i]*Tr**Jo[i];got+=no[i]*Jo[i]*Tr**(Jo[i]-1);gott+=no[i]*Jo[i]*(Jo[i]-1)*Tr**(Jo[i]-2)}
let gr=0,grp=0,grt=0,grtt=0;for(let i=0;i<43;i++){const b=Tr-.5;gr+=n[i]*Pr**I[i]*b**J[i];grp+=n[i]*I[i]*Pr**(I[i]-1)*b**J[i];grt+=n[i]*J[i]*Pr**I[i]*b**(J[i]-1);grtt+=n[i]*J[i]*(J[i]-1)*Pr**I[i]*b**(J[i]-2)}
const v=Pr*(1/Pr+grp)*IFR*T/P/1000,h=Tr*(got+grt)*IFR*T;return {v,h,s:IFR*(Tr*(got+grt)-(go+gr)),u:h-P*1000*v,cp:-IFR*Tr*Tr*(gott+grtt)}}
/* P [MPa], T [K] → bölge */
function region(T,P){if(T<273.15||T>1073.15||P<=0||P>100)return 0;if(T<=623.15)return P>=psat(T)?1:2;if(T<=863.15)return P<=p23(T)?2:3;return 2}
function props(T,P){const r=region(T,P);if(r===1)return {...reg1(T,P),reg:1};if(r===2)return {...reg2(T,P),reg:2};return null}
function bisect(f,a,b){let fa=f(a);for(let i=0;i<80;i++){const m=(a+b)/2,fm=f(m);if((fm<0)===(fa<0)){a=m;fa=fm}else b=m}return (a+b)/2}

/* ---------- tablo verileri ---------- */
const MATS=[['Ticari çelik',.045],['Paslanmaz çelik',.002],['Dövme demir',.046],['Galvanizli demir',.15],['Dökme demir',.26],['Beton (ortalama)',1],['Bakır / pirinç',.0015],['PVC / plastik',.0015],['Cam (pürüzsüz)',0]];
const SHAFTS=[10,12,14,15,16,17,18,20,22,24,25,28,30,32,35,38,40,42,45,48,50,55,60,65,70,75,80,85,90,95,100,110,120,130,140,150];
const BOLTS=[[3,.5],[4,.7],[5,.8],[6,1],[8,1.25],[10,1.5],[12,1.75],[14,2],[16,2],[18,2.5],[20,2.5],[22,2.5],[24,3],[27,3],[30,3.5],[33,3.5],[36,4],[42,4.5],[48,5]].map(([d,P])=>['M'+d,d,Math.PI/4*((2*d-1.8764*P)/2)**2]);
const CLS={'4.6':[225,225],'4.8':[310,310],'5.6':[280,280],'5.8':[380,380],'8.8':[580,600],'10.9':[830,830],'12.9':[970,970]};
const UNITS={'Uzunluk':{m:1,mm:1e-3,cm:1e-2,km:1e3,in:.0254,ft:.3048,yd:.9144,mi:1609.344},'Alan':{'m²':1,'mm²':1e-6,'cm²':1e-4,'in²':6.4516e-4,'ft²':.09290304},'Hacim':{'m³':1,L:1e-3,mL:1e-6,'in³':1.6387064e-5,'ft³':.028316846592,'gal (ABD)':.003785411784},'Kütle':{kg:1,g:1e-3,ton:1e3,lbm:.45359237,oz:.028349523125},'Kuvvet':{N:1,kN:1e3,kgf:9.80665,lbf:4.4482216152605},'Basınç':{Pa:1,kPa:1e3,MPa:1e6,bar:1e5,atm:101325,psi:6894.757293168,mmHg:133.322387415,mSS:9806.65},'Enerji':{J:1,kJ:1e3,kWh:3.6e6,cal:4.184,kcal:4184,Btu:1055.05585262},'Güç':{W:1,kW:1e3,'hp (mekanik)':745.69987158227,'PS (metrik)':735.49875,'Btu/h':.29307107017},'Tork':{'N·m':1,'kN·m':1e3,'lbf·ft':1.3558179483314,'lbf·in':.1129848290276},'Hız':{'m/s':1,'km/h':1/3.6,'ft/s':.3048,mph:.44704,knot:1852/3600},'Debi':{'m³/s':1,'L/s':1e-3,'m³/h':1/3600,'L/min':1/60000,'gpm (ABD)':.003785411784/60},'Yoğunluk':{'kg/m³':1,'g/cm³':1e3,'lbm/ft³':16.01846337396},'Dinamik viskozite':{'Pa·s':1,cP:1e-3,P:.1},'Isı iletim katsayısı':{'W/m·K':1,'Btu/h·ft·°F':1.730734666},'Isı taşınım katsayısı':{'W/m²·K':1,'Btu/h·ft²·°F':5.678263341},'Özgül ısı':{'J/kg·K':1,'kJ/kg·K':1e3,'Btu/lbm·°F':4186.8},'Sıcaklık':{'°C':0,K:0,'°F':0,'°R':0}};

/* ---------- birim aileleri: taban birim → {birim: çarpan | [a,b]} (taban = a·x + b) ---------- */
const FAM={
'm³/s':{'m³/s':1,'L/s':1e-3,'m³/h':1/3600,'L/min':1/60000,'gpm':.003785411784/60},
'm':{m:1,cm:.01,mm:.001,in:.0254,ft:.3048},
'd/dk':{'d/dk':1,'rad/s':30/Math.PI,'d/s':60},
'mm':{mm:1,cm:10,m:1000,in:25.4},
'm²':{'m²':1,'cm²':1e-4,'ft²':.09290304},
'kg/m³':{'kg/m³':1,'g/cm³':1000,'lbm/ft³':16.01846337396},
'Pa·s':{'Pa·s':1,cP:.001,P:.1},
'kg/s':{'kg/s':1,'kg/h':1/3600,'kg/min':1/60,'lbm/s':.45359237},
'J/kgK':{'J/kgK':1,'kJ/kgK':1000,'Btu/lbm°F':4186.8},
'kJ/kgK':{'kJ/kgK':1,'J/kgK':.001,'Btu/lbm°F':4.1868},
'W/m²K':{'W/m²K':1,'Btu/hft²°F':5.678263341},
'W/mK':{'W/mK':1,'Btu/hft°F':1.730734666},
'kPa':{kPa:1,Pa:.001,bar:100,MPa:1000,atm:101.325,psi:6.894757293168},
'MPa':{MPa:1,'N/mm²':1,ksi:6.894757293168},
'GPa':{GPa:1,MPa:.001,'N/mm²':.001},
'kJ/kg':{'kJ/kg':1,'J/kg':.001,'Btu/lbm':2.326},
'N·m':{'N·m':1,'kN·m':1000,'kgf·m':9.80665,'lbf·ft':1.3558179483314},
'kN':{kN:1,N:.001,kgf:.00980665,tf:9.80665,lbf:.0044482216152605},
'kN/m':{'kN/m':1,'N/m':.001,'kgf/m':.00980665},
'cm⁴':{'cm⁴':1,'mm⁴':1e-4,'m⁴':1e8,'in⁴':41.62314256},
'cm³':{'cm³':1,'mm³':.001,'m³':1e6,'in³':16.387064},
'°C':{'°C':1,K:[1,-273.15],'°F':[5/9,-160/9]},
'K':{K:1,'°C':[1,273.15],'°F':[5/9,459.67*5/9]},
};
const toBase=(fam,u,x)=>{const c=FAM[fam][u];return Array.isArray(c)?c[0]*x+c[1]:x*c};
const fromBase=(fam,u,y)=>{const c=FAM[fam][u];return Array.isArray(c)?(y-c[1])/c[0]:y/c};
const tidy=x=>isFinite(x)?Number(x.toPrecision(6)):x;

/* P [MPa] ve h veya s'den durum (P ≤ 16,529 MPa) */
function stPS(P,key,val){if(!(P>0&&P<=16.529))return {err:'Basınç 16,5 MPa’ı aşmamalı.'};const Ts=tsat(P),L=reg1(Ts,P),G=reg2(Ts,P);
if(val<L[key]){if(val<reg1(273.16,P)[key])return {err:'Değer, 0 °C sıvının değerinden küçük.'};const T=bisect(t=>reg1(t,P)[key]-val,273.16,Ts);return {...reg1(T,P),T,P,x:null,ph:'Sıkıştırılmış sıvı'}}
if(val<=G[key]){const q=(val-L[key])/(G[key]-L[key]);return {T:Ts,P,x:q,v:L.v+q*(G.v-L.v),h:L.h+q*(G.h-L.h),s:L.s+q*(G.s-L.s),u:L.u+q*(G.u-L.u),ph:'Islak buhar'}}
const tmax=P<=p23(863.15)?1073.15:bisect(t=>p23(t)-P,623.15,863.15);if(val>reg2(tmax,P)[key])return {err:'Değer 800 °C’deki kızgın buhar değerini aşıyor.'};const T=bisect(t=>reg2(t,P)[key]-val,Ts+1e-7,tmax);return {...reg2(T,P),T,P,x:null,ph:'Kızgın buhar'}}

/* ---- Adım adım çözüm biçimlendirici: "Başlık: a = formül = sayılar = sonuç ; ... → ..." ---- */
function topSplit(s,sep){const out=[];let d=0,cur='';for(let i=0;i<s.length;i++){const c=s[i];if('([{'.includes(c))d++;else if(')]}'.includes(c))d=Math.max(0,d-1);if(d===0&&s.startsWith(sep,i)){out.push(cur);cur='';i+=sep.length-1;continue}cur+=c}out.push(cur);return out.map(x=>x.trim()).filter(x=>x!=='')}
function stepParts(s){let title='',rest=s;const m=s.match(/^([^=:;]{1,48}?):\s(.+)$/);if(m&&!/[=<>≥≤]/.test(m[1])){title=m[1].trim();rest=m[2];if(/^\d+$/.test(title))title='Durum '+title}
rest=rest.replace(/ \(kontrol: (.+?)\)(?=$| ; )/g,' ; Kontrol: $1');const rows=[];for(const part of topSplit(rest,' ; ')){topSplit(part,' → ').forEach((seg,j)=>{for(const sub of topSplit(seg,', ').reduce((a,x)=>{(a.length&&!/\s=\s/.test(x))?a[a.length-1]+=', '+x:a.push(x);return a},[])){const ch=topSplit(sub,' = ');rows.push({arrow:j>0&&!rows._f,ch});rows._f=j>0}rows._f=false})}return {title,rows}}
/* Sondaki sıfırlar: "3,000·20,00" binlik sanılmasın diye "3·20" yazılır; sonuçta yalnız tamamı sıfır olan kesir atılır (20,00 → 20, 60,0 kalır). */
const srf=s=>s.replace(/(\d),(\d*?)0+(?!\d)/g,(m,a,b)=>b?a+','+b:a),srf0=s=>s.replace(/(\d),00+(?!\d)/g,'$1');
function stepsHTML(steps,id){return `<ol class="stp">${steps.map(s=>{const {title,rows}=stepParts(s);return `<li>${title?`<div class="stt">${sb(srf(title))}</div>${stepWhy(title,id)?`<p class="why">${sb(stepWhy(title,id))}</p>`:''}`:''}<div class="eqs">${rows.map(r=>{if(r.ch.length<2)return `<div class="eqn">${r.arrow?'<span class="ar">⇒</span> ':''}${eqb(srf(r.ch[0]))}</div>`;const last=r.ch.length-1;return `<div class="eqg">${r.ch.slice(1).map((p,i)=>`<span class="l">${i===0?`${r.arrow?'<span class="ar">⇒</span> ':''}${sb(srf(r.ch[0]))}`:''}</span><span class="r">=\u00a0${i+1===last&&(last>1||/^[−-]?[\d.,]+(×10\S*)?( [^\s=()·+−]+)?$/.test(p))?`<b>${eqb(srf0(p))}</b>`:eqb(srf(p))}</span>`).join('')}</div>`}).join('')}</div></li>`}).join('')}</ol>`}

function cmpHTML(c){return c?`<section class="cmp"><h3>${sb(c.title)}</h3><div class="scroll"><table class="dtab"><thead><tr>${c.head.map(h=>`<th>${sb(h)}</th>`).join('')}</tr></thead><tbody>${c.rows.map(r=>`<tr>${r.map((x,i)=>i?`<td>${sb(x)}</td>`:`<th scope="row">${sb(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div><p class="figcap">${esc(c.note)}</p></section>`:''}
const STEPWHY=[
[/^Durum 1 \(.*doymuş sıvı/,'Pompa girişinde su kondenserden doymuş sıvı olarak çıkar; h ve v değerleri bu basınçtaki doyma tablosundan okunur.','rankine rejen'],
[/^Durum 1 \(Doymuş buhar/,'Kompresöre giren soğutucu akışkan evaporatörden doymuş buhar olarak çıkar; h₁ ve s₁ doyma tablosundan alınır.','sogutma'],
[/^Durum 3 \(Doymuş sıvı/,'Kondenser çıkışında akışkan doymuş sıvıdır; kısılma vanası sabit entalpili olduğundan h₄ = h₃ olur.','sogutma'],
[/^Durum 3 \(.*ısıtıcı çıkışı/,'Açık besleme suyu ısıtıcısından su, ısıtıcı basıncında doymuş sıvı olarak çıkar.','rejen'],
[/^Durum \d+ \(.*kızgın buhar|^Durum 5 \(\d/,'Türbin girişi: basınç ve sıcaklık bilindiği için h ve s kızgın buhar tablosundan okunur.','rankine rejen'],
[/^Durum 5 \(ara ısıtma/,'Buhar kazana geri gönderilip yeniden ısıtılır; bu durumun h ve s değeri kızgın buhar tablosundan okunur.','rankine'],
[/^Durum 6 \(buhar alma/,'Türbinden ısıtıcı basıncında buhar çekilir; izentropik genişleme (s₆ = s₅) kabulüyle h₆ bulunur.','rejen'],
[/^Durum 7 \(kondenser/,'Son genişleme kondenser basıncına kadar izentropiktir; s₇ = s₅ ile kuruluk derecesi ve h₇ hesaplanır.','rejen'],
[/^Pompa( \d)?$|^Pompa işi/,'Pompa sıvıyı sıkıştırır; sıvı neredeyse sıkıştırılamaz olduğundan iş w = v·ΔP ile bulunur.','rankine rejen'],
[/^Pompa gücü/,'Akışkanı yükseltmek ve kayıpları yenmek için gereken güç: debi × toplam basınç farkı, pompa verimine bölünür.','boru'],
[/^Türbin( \(|$)|^Türbin işi/,'Türbinde buhar genişler; izentropik çıkış hâli bulunur, gerçek çıkış türbin verimi ile düzeltilir.','rankine rejen'],
[/^Giren ısı ve türbin işi|^Verilen ısı|^Toplam verilen ısı/,'Kazanda (veya yanmada) akışkana verilen ısı, giriş ve çıkış entalpileri farkıdır.','rankine rejen cevrim'],
[/^Çıkan ısı ve net iş|^Net iş/,'Net iş = türbin işi − pompa/kompresör işi; atılan ısı kondenserde (soğutucuda) çevreye verilir.','rankine'],
[/^Verim ve buhar debisi/,'Verim bulunduktan sonra istenen net güç için gerekli buhar debisi ṁ = Ẇnet / wnet ile hesaplanır.','rankine'],
[/^Isıl verim|^Verim( |$)/,'Verim = elde edilen net iş / harcanan ısı. Ne kadar enerjinin işe dönüştüğünü gösterir.','cevrim rejen'],
[/^Isıtıcı enerji dengesi/,'Açık ısıtıcıda karışım olur; enerji dengesinden türbinden çekilmesi gereken buhar oranı (y) bulunur.','rejen'],
[/^Kızgın buhar/,'Verilen sıcaklık doyma sıcaklığından büyük olduğu için su kızgın buhardır; değerler kızgın buhar tablosundan okunur.','buhar'],
[/^Sıkıştırılmış sıvı/,'Sıcaklık doyma sıcaklığından küçük, yani su sıkıştırılmış sıvıdır; özellikler sıkıştırılmış sıvı tablosundan alınır.','buhar'],
[/^Bu basınçta doyma/,'Önce verilen basıncın doyma sıcaklığı bulunur; T bu değerle karşılaştırılarak fazın ne olduğu anlaşılır.','buhar'],
[/^1→2 (izentropik )?sıkıştırma/,'Sıkıştırma izentropik kabul edilir: T₂ = T₁·r^(k−1), P₂ = P₁·r^k bağıntıları kullanılır.','cevrim'],
[/^2→3 sabit hacimde/,'Otto çevriminde yanma piston üst ölü noktadayken çok hızlı olur, bu yüzden ısı sabit hacimde verilir.','cevrim'],
[/^2→3 sabit basınçta|^3→4 sabit basınçta/,'Dizel çevriminde yakıt püskürtülürken piston aşağı iner; ısı sabit basınçta verilir, hacim kesme oranı kadar artar.','cevrim'],
[/^3→4 (izentropik )?genişleme|^4→5 izentropik/,'Genişleme izentropik kabul edilir; sıcaklık hacim oranının (k−1). kuvveti ile düşer.','cevrim'],
[/^4→1 sabit hacimde|^5→1 sabit hacimde/,'Egzoz zamanı sabit hacimde ısı atımı olarak modellenir: q_çıkan = cv·(T_son − T₁).','cevrim'],
[/^Net iş ve ortalama efektif basınç/,'Ortalama efektif basınç (OEB), net işin strok hacmine bölümüdür; motorları karşılaştırmak için kullanılır.','cevrim'],
[/^Kompresör ve türbin işi/,'Brayton çevriminde kompresör işi türbin işinin bir kısmını tüketir; aradaki fark net iştir.','cevrim'],
[/^COP/,'Soğutma tesir katsayısı = çekilen ısı / harcanan iş. 1’den büyük olabilir, verim değildir.','sogutma'],
[/^İkinci yasa verimi/,'Gerçek verimin, aynı sıcaklıklar arasında çalışan Carnot (tersinir) verimine oranıdır.','sogutma'],
[/^Reynolds sayısı/,'Reynolds sayısı akışın laminer (Re < 2300) mı türbülanslı mı olduğunu söyler; sürtünme katsayısı formülü buna göre seçilir.','boru'],
[/^Sürtünme katsayısı \(laminer/,'Laminer akışta sürtünme katsayısı yalnız Re’ye bağlıdır: f = 64/Re.','boru'],
[/^Sürtünme katsayısı \(Colebrook/,'Türbülanslı akışta f hem Re hem bağıl pürüzlülüğe bağlıdır; Colebrook denklemi iteratif çözülür (Moody diyagramıyla aynı sonuç).','boru'],
[/^Bağıl pürüzlülük/,'Pürüzlülüğün boru çapına oranı ε/D; Moody diyagramında hangi eğrinin kullanılacağını belirler.','boru'],
[/^Ortalama hız/,'Ortalama hız debinin kesit alanına bölünmesiyle bulunur: V = Q / A.','boru boruolcu'],
[/^Sürtünme kaybı/,'Darcy–Weisbach denklemi: borudaki sürtünme kaybı boy/çap oranı ve dinamik basınçla orantılıdır.','boru'],
[/^Yerel kayıplar/,'Dirsek, vana gibi elemanların kaybı K katsayısı × V²/2g ile bulunur ve sürtünme kaybına eklenir.','boru'],
[/^Toplam kayıp|^Toplam direnç/,'Seri bağlı kayıplar/dirençler toplanır; toplam değer sistemin ihtiyacını belirler.','boru duvar'],
[/^Debi|^Süreklilik/,'Kütle korunumu: sürekli akışta her kesitten geçen debi aynıdır, ρ·A·V = sabit.','dirsek'],
[/^Bernoulli/,'Sürtünmesiz akışta bir akım çizgisi boyunca basınç + kinetik + potansiyel enerji toplamı sabittir.','dirsek venturi'],
[/^x yönü momentum|^z yönü momentum/,'Kontrol hacmine momentum denklemi uygulanır: dış kuvvetler toplamı = çıkan − giren momentum debisi.','dirsek'],
[/^Bileşke/,'Bileşke kuvvet, bileşenlerden Pisagor ile; yönü ise tan⁻¹(Fz/Fx) ile bulunur.','dirsek'],
[/^Sol kuvvet|^Sağ kuvvet/,'Düz yüzeye etkiyen kuvvet = ağırlık merkezindeki basınç × alan.','kapak'],
[/^Sol kuvvetin tabandan yüksekliği|^Menteşeye göre momentler/,'Basınç merkezi ağırlık merkezinin altındadır; kapağın açılmaması için menteşeye göre moment dengesi yazılır.','kapak'],
[/^Hızlar|^Türevler|^Girdap|^Hız potansiyeli/,'Akım fonksiyonunun türevleri hız bileşenlerini verir: u = ∂ψ/∂y, v = −∂ψ/∂x. Girdap sıfırsa akış dönümsüzdür.','akim'],
[/^Euler/,'Viskoz olmayan akışta basınç gradyanı, akışkanı ivmelendiren kuvvettir: −∇P = ρ·a.','akim'],
[/^İvme(?!lenme)/,'Sürekli akışta da hız konumla değiştiği için konvektif ivme oluşur: a = u·∂V/∂x + v·∂V/∂y.','akim'],
[/^\d\. katman/,'Her katman bir ısıl direnç gibidir: düz duvarda R = L/(kA), silindirde ln(r₂/r₁)/(2πkL).','duvar'],
[/^İç taşınım|^Dış taşınım/,'Yüzey ile akışkan arasındaki taşınım da bir dirençtir: R = 1/(hA).','duvar'],
[/^Isı kaybı|^Isı transferi( |$)/,'Ohm yasasına benzer: ısı akışı = sıcaklık farkı / toplam ısıl direnç.','duvar'],
[/^Ara yüzey sıcaklıkları|^Yüzey sıcaklığı|^Uç sıcaklığı/,'Isı akışı her dirençten aynı geçtiği için, her katmandaki sıcaklık düşüşü q·R ile bulunur.','duvar'],
[/^Kritik yalıtım yarıçapı/,'Silindirde yalıtım bir noktaya kadar ısı kaybını artırır; r_kr = k/h’den büyük yarıçapta yalıtım işe yarar.','duvar'],
[/^En yüksek sıcaklık/,'Isı üretimli duvarda en yüksek sıcaklık simetri düzleminde (ortada) oluşur.','isiuretim'],
[/^Isı kapasite debileri/,'C = ṁ·cp; küçük olan C_min akışkanı daha çok sıcaklık değiştirir ve en büyük olası ısı transferini sınırlar.','isi'],
[/^Transfer birimi sayısı/,'NTU = UA / C_min; ısı değiştiricinin “büyüklüğünü” gösteren boyutsuz sayıdır.','isi'],
[/^Etkenlik|^Etkinlik/,'Etkenlik gerçek ısı transferinin olası en büyük ısı transferine oranıdır; akış düzenine göre formül seçilir.','isi'],
[/^Çıkış sıcaklıkları/,'Bulunan ısı akışı q, her akışkanın enerji dengesinde yerine konarak çıkış sıcaklıkları elde edilir.','isi'],
[/^Isı transferi \(taşınımlı uç/,'Kanatçık ucunda da taşınım olduğu kabul edilir; uç düzeltmeli formül kullanılır.','kanatcik'],
[/^Kesit ve çevre/,'Kanatçık parametresi m = √(hP/kA) için çevre ve kesit alanı gerekir.','kanatcik'],
[/^Özgül nem|^Buhar kısmi basıncı/,'Bağıl nem ile su buharının kısmi basıncı, ondan da özgül nem ω = 0,622·Pv/(P−Pv) bulunur.','psiko'],
[/^Çiy noktası/,'Hava sabit basınçta soğutulursa buhar, kısmi basıncına karşılık gelen doyma sıcaklığında yoğuşmaya başlar.','psiko'],
[/^Yaş termometre/,'Yaş termometre sıcaklığı adyabatik doyma enerji dengesinin iteratif çözümüyle bulunur.','psiko'],
[/^Ağırlık merkezi/,'Kesit basit parçalara ayrılır; ağırlık merkezi alanların momentleri toplamı / toplam alan.','kesit'],
[/^Atalet momenti \(Steiner|^Atalet momenti/,'Her parçanın kendi atalet momentine Steiner terimi (A·d²) eklenir; d parçanın merkezinin tarafsız eksene uzaklığıdır.','kesit'],
[/^Kesit \d dikdörtgene/,'Karmaşık kesit dikdörtgenlere ayrılır; her birinin alanı ve merkezi ayrı ayrı yazılır.','kesit'],
[/^Mukavemet momenti/,'W = I / y_max; eğilme gerilmesi σ = M / W ile doğrudan bulunur.','kesit'],
[/^Atalet yarıçapı/,'i = √(I/A); burkulmada narinliği hesaplamak için kullanılır.','burkulma'],
[/^Denge/,'Statik denge: ΣF = 0 ve ΣM = 0 yazılarak mesnet tepkileri bulunur.','kiris'],
[/^Eğilme momenti|^En büyük gerilme/,'En büyük eğilme momenti kesme kuvvetinin sıfır olduğu yerde oluşur; σ = M·y/I ile gerilme hesaplanır.','kiris'],
[/^Eğilme rijitliği/,'Sehim E·I ile ters orantılıdır; rijitlik büyüdükçe kiriş daha az eğilir.','kiris'],
[/^Narinlik|^Geçiş narinliği/,'Narinlik λ = Lk/i. Geçiş narinliğinden büyükse Euler, küçükse Johnson (veya Tetmajer) formülü kullanılır.','burkulma'],
[/^Burkulma boyu|^Düzeltilmiş boy/,'Mesnet şekline göre efektif boy Lk = K·L alınır (iki ucu mafsallı K = 1).','burkulma'],
[/^Kritik gerilme \(Euler|^Kritik yük/,'Euler formülü elastik burkulma içindir: F_kr = π²EI / Lk².','burkulma'],
[/^Kritik gerilme \(Johnson/,'Kısa çubuklarda malzeme akmaya yakınken burkulur; Johnson parabolü kullanılır.','burkulma'],
[/^Gerilme bileşenleri|^Çember merkezi|^Yarıçap/,'Mohr çemberinin merkezi ortalama normal gerilme, yarıçapı en büyük kayma gerilmesidir.','mohr'],
[/^Asal gerilmeler|^Asal açı/,'Asal gerilmeler kayma gerilmesinin sıfır olduğu düzlemlerdeki normal gerilmelerdir: σ₁,₂ = merkez ± yarıçap.','mohr bilesik'],
[/^En büyük kayma/,'En büyük kayma gerilmesi Mohr çemberinin yarıçapına eşittir ve asal düzlemlere 45° açıdadır.','mohr'],
[/^von Mises|^Eşdeğer gerilme|^Eşdeğer gerilmeler/,'Çok eksenli gerilme hâli tek bir eşdeğer gerilmeye çevrilir ve akma dayanımı ile karşılaştırılır.','mil milyor mohr bilesik kap kaynakek'],
[/^Tresca/,'Tresca (en büyük kayma) hipotezi von Mises’ten biraz daha emniyetli (tutucu) sonuç verir.','bilesik mohr'],
[/^Çevresel gerilme|^Eksenel gerilme/,'İnce cidarlı kapta çevresel gerilme Pr/t, eksenel gerilme Pr/2t’dir; çevresel olan iki kat büyüktür.','kap'],
[/^Lamé/,'Kalın cidarlı kapta gerilme cidar boyunca değişir; en büyük değer iç yüzeyde oluşur.','kap'],
[/^Gereken et kalınlığı/,'İstenen güvenlik katsayısını sağlayan en küçük cidar kalınlığı, eşdeğer gerilme formülünden çekilir.','kap'],
[/^Malzeme sürekli mukavemeti|^Sürekli mukavemet sınırı \(deney/,'Deney çubuğunun sürekli mukavemeti yaklaşık σ_D ≈ 0,5·Rm alınır (çelikler için).','yorulma milyor'],
[/^Yüzey faktörü|^Yüzey ve güvenilirlik/,'Pürüzlü yüzeyde çatlak daha kolay başlar; yüzey faktörü sürekli mukavemeti düşürür.','yorulma milyor'],
[/^Boyut faktörü/,'Büyük çaplı parçalarda kusur bulunma olasılığı artar; bu yüzden sürekli mukavemet azaltılır.','yorulma'],
[/^Güvenilirlik/,'İstenen güvenilirlik arttıkça (%90 → %99) kullanılan sürekli mukavemet değeri küçültülür.','yorulma'],
[/^Yükleme faktörü/,'Deney çubuğu dönen eğilmeyle denenir; eksenel ve burulma yüklemede sürekli mukavemet farklıdır.','yorulma'],
[/^Çentik hassasiyeti|^Çentik etki/,'Geometrik çentik faktörü Kt, malzemenin çentik hassasiyeti q ile yorulma çentik faktörü Kf’ye çevrilir.','yorulma milyor'],
[/^Parçanın sürekli mukavemet sınırı/,'Tüm düzeltme faktörleri deney çubuğu değeriyle çarpılarak parçanın gerçek sürekli mukavemeti bulunur.','yorulma'],
[/^Goodman|^Gerber|^Soderberg|^Yorulma güvenliği/,'Ortalama ve genlik gerilmesi birlikte değerlendirilir; Goodman doğrusu en yaygın kullanılan kriterdir.','yorulma milyor'],
[/^Güvenlik \(yalnız genlik/,'Ortalama gerilme yoksa güvenlik doğrudan sürekli mukavemet / genlik gerilmesi olur.','yorulma'],
[/^Güvenlik|^Akma kontrolü|^Kontrol|^Yük güvenliği/,'Güvenlik katsayısı = dayanım / oluşan gerilme. 1’den büyük olmalı; tasarımda genelde 1,5–3 istenir.','yorulma milyor civata yay burkulma kaynak'],
[/^Eşdeğer momentler|^Mil çapı|^Gerekli çap/,'Eğilme ve burulma momenti birlikte hesaba katılır; formülden çap çekilip bir üst standart çap seçilir.','mil milyor'],
[/^Standart çap/,'Hesaplanan çap genelde standart değil; bir üst standart mil çapı seçilir ve kontrol bununla yapılır.','mil milyor'],
[/^Kama seçimi/,'Kama kesiti (b×h) mil çapına göre DIN 6885 tablosundan seçilir.','kama'],
[/^Ezilme|^Gereken boy|^Taşıyan boy/,'Kama yan yüzeyi ezilmeye karşı kontrol edilir; yüzey basıncı malzemenin emniyetli basıncını aşmamalıdır.','kama'],
[/^Kesme/,'Kama veya cıvata kesme alanı üzerinde τ = F / A kayma gerilmesi oluşur.','kama'],
[/^Cıvata seçimi|^Cıvata$/,'Gerilme alanı As tablodan alınır (çekirdek değil gerilme kesiti); kuvvet bu alana bölünür.','mil civata'],
[/^Ön gerilme|^Sınama yükü/,'Cıvatayı sıkınca oluşan ön gerilme, birleşimin ayrılmasını önler; genelde sınama yükünün %75’i alınır.','civata'],
[/^Sıkma momenti/,'Gereken sıkma momenti T = K·F·d bağıntısıyla bulunur (K ≈ 0,2 kuru çelik için).','civata'],
[/^Dış yük paylaşımı|^Ayrılma güvenliği/,'Dış yükün bir kısmını cıvata, kalanını sıkıştırılmış parçalar taşır; rijitlik oranı C ile paylaşılır.','civata'],
[/^Eşdeğer yük/,'Rulmana gelen radyal ve eksenel yük, X ve Y katsayılarıyla tek bir eşdeğer yüke çevrilir.','rulman'],
[/^Nominal ömür|^Saat olarak|^Hedef ömür|^Hedef [\d.,]+ saat/,'Rulman ömrü L10 = (C/P)^p milyon devir (bilyelide p = 3); sonra devir sayısıyla saate çevrilir.','rulman'],
[/^Pinyon momenti|^Çevresel kuvvet|^Kuvvet bileşenleri|^Kuvvetler/,'Moment ve bölüm dairesi çapından teğetsel kuvvet bulunur; radyal kuvvet basınç açısıyla Ft·tan α’dır.','kama disli'],
[/^Çevre hızı|^Dinamik faktör/,'Dişli hızlandıkça darbeler artar; dinamik faktör bu etkiyi gerilmeye ekler.','disli'],
[/^Diş dibi gerilmesi/,'Lewis formülü dişi bir konsol kiriş gibi alır; Y form faktörü diş sayısına bağlıdır.','disli'],
[/^Yay indeksi|^Wahl faktörü/,'Yay indeksi C = D/d; Wahl faktörü telin eğriliğinden gelen ek kayma gerilmesini düzeltir.','yay'],
[/^Yay katsayısı|^Çökme/,'Yay katsayısı k = Gd⁴/(8D³n); yük / k ile çökme miktarı bulunur.','yay'],
[/^Tel dayanımı/,'Yay telinin çekme dayanımı çapa bağlıdır; kayma dayanımı bunun bir oranı olarak alınır.','yay'],
[/^Boğaz kalınlığı|^Dikiş kalınlığı|^Kaynak alanı/,'Köşe kaynağında yük, boğaz kesitinden (a ≈ 0,707·s) taşınır.','kaynak'],
[/^Burulmadan|^Normal kuvvetten|^Eğilmeden/,'Her yükün oluşturduğu gerilme ayrı hesaplanır, sonra en kritik noktada birleştirilir.','bilesik'],
[/^Emniyet gerilmesi|^Emniyetli gerilme|^Gerekli alan/,'Emniyet gerilmesi = dayanım / güvenlik katsayısı; gereken alan yük / emniyet gerilmesi.','kaynak kaynakek'],
[/^Kayma gerilmesi|^Normal gerilme|^Gerilme$/,'Gerilme = kuvvet / alan (veya moment / mukavemet momenti); bulunan değer emniyet gerilmesiyle karşılaştırılır.','kaynak kaynakek'],
[/^Kesit alanı|^Toplam alan|^Kesit$|^Geometri|^Ölçüler/,'Hesaba başlamadan önce kesitin alan ve ölçüleri yazılır.','boru agirlik kesit burkulma bilesik cekme acikkanal kanaltasinim isiuretim'],
[/^Verilen$/,'Soruda verilen değerler SI birimlerine çevrilerek yazılır.','buhar'],
[/^Güçler/,'Güç = debi × özgül iş; kW cinsinden yazılır.','rankine'],
[/^Enerji dengesi/,'Kontrol hacmi için birinci yasa: giren enerji = çıkan enerji (sürekli akış).','isiuretim'],
[/^Çevirme oranı|^Burulma dayanımları|^Mukavemet ve kutupsal/,'Burulmada τ = T / Wp; dolu milde Wp = πd³/16.','kesit'],
];
const _sw=STEPWHY.map(([r,s,a])=>[r,s,a.split(' ')]);
function stepWhy(t,id){const n=typeof NEDEN==='undefined'?0:NEDEN[id];if(n){let b=null;for(const r of n){const p=r[0];if(typeof p==='string'?!t.startsWith(p):!p.test(t))continue;if(!b){b=r;if(typeof p!=='string')break}else if(typeof p==='string'&&p.length>b[0].length)b=r}if(b)return b[1]}for(const [re,s,a] of _sw)if(a.includes(id)&&re.test(t))return s;return ''}

/* ---------- arama ---------- */
/* Türkçe karakter, büyük-küçük harf, alt/üst simge ve noktalama farkını yok sayar: "Kâğıt (A₄)" → "kagit a4" */
const araNorm=s=>String(s).replace(/<[^>]+>/g,' ').toLocaleLowerCase('tr').normalize('NFKD').replace(/[\u0300-\u036f'’‘]/g,'').replace(/ı/g,'i').replace(/([a-z])[-–](\d)/g,'$1$2').replace(/[^a-z0-9α-ω.%/=]+/g,' ').replace(/\.(?!\d)/g,' ').replace(/ +/g,' ').trim();
/* aramada ayırt edici olmayan sözcükler; yalnız bunlar yazılmışsa atılmaz */
const ARADUR=new Set('hesap hesabi hesaplama hesaplamasi hesapla hesaplayici hesaplari nasil nedir ne ve ile icin online araci arac bir bu sorusu sorulari soru sorular ornek ornegi ornekler ornekleri cozumlu cozumu konusu konu ozeti ozet'.split(' '));
const araSoz=q=>{const a=araNorm(q).split(' ').filter(Boolean),b=a.filter(w=>!ARADUR.has(w));return b.length?b:a};
/* bir sözcüğün puanı: addaki ve sözcük başındaki eşleşme daha değerlidir; sözcük içi eşleşme en az 4 harf ister. Çoğul ve iyelik eki atılmış hâli de denenir (kirişler → kiriş). */
const araPuan1=(ad,an,w)=>ad.includes(' '+w+' ')?(ad.startsWith(' '+w)?10:9):ad.includes(' '+w)?(ad.startsWith(' '+w)?8:7):w.length>3&&ad.includes(w)?4:an.includes(' '+w+' ')?3:w.length>1&&an.includes(' '+w)?2:w.length>3&&an.includes(w)?1:0;
const araEkat=w=>{const k=w.replace(/(l[ea]r(i|in|ini|inin|de|da)?|s[iu](n[iu]n)?|n[iu]n|[iu])$/,'');return k.length>3?k:w};
const araPuan=(ad,an,w)=>{const p=araPuan1(ad,an,w),k=araEkat(w);return k===w||p>8?p:Math.max(p,.8*araPuan1(ad,an,k))};
/* L: {n: ad, a: anahtar sözcükler} (ikisi de araNorm'dan geçmiş). Bütün sözcükleri içerenler puana göre döner; yoksa sözcükler kısaltılır, yine yoksa en çok sözcüğü içerenler. */
const araBul=(L,q)=>{const W=araSoz(q);if(!W.length)return [];const dene=W=>{let en=0;const r=[];L.forEach((x,i)=>{const ad=' '+x.n+' ',an=' '+x.a+' ';let c=0,p=0;for(const w of W){const t=araPuan(ad,an,w);if(t){c++;p+=t}}if(c){if(ad===' '+W.join(' ')+' ')p+=9;en=Math.max(en,c);r.push([c,p,i,x])}});return [en,r.filter(z=>z[0]===en).sort((a,b)=>b[1]-a[1]||a[2]-b[2]).map(z=>z[3])]};
const A=dene(W);if(A[0]===W.length)return A[1];const B=dene(W.map(w=>w.length<6?w:w.slice(0,Math.max(4,Math.floor(w.length*.65)))));if(B[0]===W.length)return B[1];const C=B[0]>A[0]?B:A;return C[0]*2>=W.length&&C[0]>0&&W.length>1?C[1]:[]};

const COURSES=["Akışkanlar Mekaniği","Isı Transferi","Termodinamik","Mukavemet","Makine Elemanları","Genel","Atölye ve Pratik","Mühendislik Ekonomisi","İmalat Yöntemleri","Kütle Transferi","Matematik ve Lineer Cebir","Fizik","Genel Kimya","Statik","Teknik Resim","İş Sağlığı ve Güvenliği","Diferansiyel Denklemler","Sayısal Yöntemler","Dinamik","Malzeme Bilimi","Ölçme Tekniği","İstatistik","Sonlu Elemanlar","Elektrik-Elektronik","İçten Yanmalı Motorlar","Turbo Makineler","Makine Dinamiği","Mekanik Titreşimler","Otomatik Kontrol","Soğutma Tekniği","Yenilenebilir Enerji","Taşıt Sistemleri","Enerji Sistemlerinde Sürdürülebilirlik","Endüstriyel Malzemeler"];
const YEARS=[["1. Sınıf",[10,11,12,13,14]],["2. Sınıf",[16,17,18,19,33,20,3,2,0,8,21,23]],["3. Sınıf",[4,1,9,29,31,7,0,8,26,25]],["4. Sınıf",[28,27,15]],["Seçmeli",[32,30,22,24]],["Atölye",[6,5]]];
const PYEAR=c=>YEARS.findIndex(y=>y[1].includes(c));
const TOOLS=[],NEDEN={},EX={},EXVB={},SEKIL2={},EXDIG={};
const REFS={"boru":["puruzluluk","moody"],"isi":["ntu","iletkenlik"],"duvar":["iletkenlik"],"buhar":["doymus-T","doymus-P","kizgin","sikistirilmis","su-ts","su-hs"],"rankine":["doymus-P","kizgin","su-ts","su-hs"],"cevrim":["gaz"],"kesit":["ipe"],"kiris":["ipe","malzeme"],"mil":["malzeme","mil-cap","kama","civata-alan","civata-sinif"],"yorulma":["yorulma-faktor","yuzey-b1","centik-q","puruzluluk-islem","malzeme"],"burkulma":["malzeme","ipe"],"mohr":["malzeme"],"kap":["malzeme"],"kanatcik":["iletkenlik"],"rejen":["doymus-P","kizgin","su-ts"],"psiko":["doymus-T"],"kama":["kama","malzeme"],"civata":["civata-alan","civata-sinif"],"rulman":[],"disli":["malzeme"],"yay":[],"kaynak":["malzeme"],"milyor":["malzeme","yorulma-faktor","centik-q","mil-cap","kama"],"sogutma":["r134-sat","r134-sup"],"akim":[],"kaynakek":["malzeme"],"kapak":[],"dirsek":[],"isiuretim":["iletkenlik"],"bilesik":["malzeme"],"flans":["flans-en","civata-alan","civata-sinif"],"boruolcu":["boru-olcu","flans-en","puruzluluk"]},TABLES=[{"id":"doymus-T","k":"Tablo","no":1,"t":"Doymuş su: sıcaklık tablosu"},{"id":"doymus-P","k":"Tablo","no":2,"t":"Doymuş su: basınç tablosu"},{"id":"kizgin","k":"Tablo","no":3,"t":"Kızgın su buharı"},{"id":"sikistirilmis","k":"Tablo","no":4,"t":"Sıkıştırılmış sıvı su"},{"id":"su-ts","k":"Diyagram","no":1,"t":"Suyun T–s diyagramı"},{"id":"su-hs","k":"Diyagram","no":2,"t":"Suyun h–s (Mollier) diyagramı"},{"id":"gaz","k":"Tablo","no":5,"t":"İdeal gazların özellikleri (300 K)"},{"id":"puruzluluk","k":"Tablo","no":6,"t":"Boru iç yüzey pürüzlülükleri"},{"id":"moody","k":"Diyagram","no":3,"t":"Moody diyagramı"},{"id":"ntu","k":"Diyagram","no":4,"t":"Etkenlik–NTU diyagramı"},{"id":"iletkenlik","k":"Tablo","no":7,"t":"Isıl iletkenlik ve taşınım katsayıları"},{"id":"malzeme","k":"Tablo","no":8,"t":"Yapı ve makine malzemelerinin mukavemet değerleri"},{"id":"ipe","k":"Tablo","no":9,"t":"IPE profilleri"},{"id":"mil-cap","k":"Tablo","no":10,"t":"Standart mil çapları"},{"id":"civata-alan","k":"Tablo","no":11,"t":"ISO metrik vidalar: boyutlar ve gerilme alanı"},{"id":"civata-sinif","k":"Tablo","no":12,"t":"Cıvata mukavemet sınıfları"},{"id":"yorulma-faktor","k":"Tablo","no":13,"t":"Yorulma düzeltme faktörleri"},{"id":"yuzey-b1","k":"Diyagram","no":5,"t":"Yüzey faktörü b₁"},{"id":"centik-q","k":"Diyagram","no":6,"t":"Çentik hassasiyeti q"},{"id":"kama","k":"Tablo","no":14,"t":"Uygu kamaları (DIN 6885-1, A tipi)"},{"id":"puruzluluk-islem","k":"Tablo","no":15,"t":"İşleme yöntemine göre yüzey pürüzlülüğü"},{"id":"r134-sat","k":"Tablo","no":16,"t":"Doymuş R-134a: sıcaklık tablosu"},{"id":"r134-sup","k":"Tablo","no":17,"t":"Kızgın R-134a buharı"},{"id":"flans-en","k":"Tablo","no":18,"t":"Flanş bağlantı ölçüleri (EN 1092-1)"},{"id":"boru-olcu","k":"Tablo","no":19,"t":"Çelik boru ölçüleri (DN, inç, schedule)"}],SOZEL=[{"id":"tasit","slug":"tasit-sistemleri-konu-ozeti-sozel-test","name":"Konu özeti ve sözel test","title":"Taşıt Sistemleri Konu Özeti ve Sözel Test","course":31},{"id":"enerji","slug":"enerji-sistemlerinde-surdurulebilirlik-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Enerji Sistemlerinde Sürdürülebilirlik Konu Özeti, Formüller ve Test","course":32},{"id":"imalat","slug":"imalat-yontemleri-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"İmalat Yöntemleri Konu Özeti, Formüller ve Test","course":8},{"id":"olcme","slug":"olcme-teknigi-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Ölçme Tekniği Konu Özeti, Formüller ve Test","course":20},{"id":"malzeme","slug":"malzeme-bilimi-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Malzeme Bilimi Konu Özeti, Formüller ve Test","course":19},{"id":"endmal","slug":"endustriyel-malzemeler-konu-ozeti-sozel-test","name":"Konu özeti ve sözel test","title":"Endüstriyel Malzemeler Konu Özeti ve Sözel Test","course":33},{"id":"isg","slug":"is-sagligi-ve-guvenligi-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"İş Sağlığı ve Güvenliği Konu Özeti, Formüller ve Test","course":15},{"id":"sogutma","slug":"sogutma-teknigi-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Soğutma Tekniği Konu Özeti, Formüller ve Test","course":29},{"id":"iym","slug":"icten-yanmali-motorlar-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"İçten Yanmalı Motorlar Konu Özeti, Formüller ve Test","course":24},{"id":"yenile","slug":"yenilenebilir-enerji-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Yenilenebilir Enerji Konu Özeti, Formüller ve Test","course":30},{"id":"turbo","slug":"turbo-makineler-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Turbo Makineler Konu Özeti, Formüller ve Test","course":25},{"id":"kontrol","slug":"otomatik-kontrol-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Otomatik Kontrol Konu Özeti, Formüller ve Test","course":28},{"id":"termo","slug":"termodinamik-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Termodinamik Konu Özeti, Formüller ve Test","course":2},{"id":"isitr","slug":"isi-transferi-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Isı Transferi Konu Özeti, Formüller ve Test","course":1},{"id":"akiskan","slug":"akiskanlar-mekanigi-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Akışkanlar Mekaniği Konu Özeti, Formüller ve Test","course":0},{"id":"titresim","slug":"mekanik-titresimler-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Mekanik Titreşimler Konu Özeti, Formüller ve Test","course":27},{"id":"mdinamik","slug":"makine-dinamigi-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Makine Dinamiği Konu Özeti, Formüller ve Test","course":26},{"id":"mukavemet","slug":"mukavemet-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Mukavemet Konu Özeti, Formüller ve Test","course":3},{"id":"makel","slug":"makine-elemanlari-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Makine Elemanları Konu Özeti, Formüller ve Test","course":4},{"id":"kutle","slug":"kutle-transferi-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Kütle Transferi Konu Özeti, Formüller ve Test","course":9},{"id":"statik","slug":"statik-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Statik Konu Özeti, Formüller ve Test","course":13},{"id":"dinamik","slug":"dinamik-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Dinamik Konu Özeti, Formüller ve Test","course":18},{"id":"elektrik","slug":"elektrik-elektronik-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Elektrik-Elektronik Konu Özeti, Formüller ve Test","course":23},{"id":"sonluelem","slug":"sonlu-elemanlar-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Sonlu Elemanlar Konu Özeti, Formüller ve Test","course":22},{"id":"muhekonomi","slug":"muhendislik-ekonomisi-konu-ozeti-sozel-test","name":"Konu özeti, formüller ve test","title":"Mühendislik Ekonomisi Konu Özeti, Formüller ve Test","course":7}];
const tblName=t=>`${t.k} ${t.no}. ${t.t}`;
function tblHref(id,site,base){return site?`${base}tablolar/#${id}`:`#tablolar`}
function tblChips(toolId){const r=REFS[toolId]||[];return r.length?`<div class="trefs"><span>Kullanılan tablolar:</span>${r.map(id=>{const t=TABLES.find(z=>z.id===id);return `<button type="button" class="tchip" data-tbl="${id}">${t.k==='Diyagram'?'◔':'▦'} ${esc(t.t)}</button>`}).join('')}</div>`:''}
const exFig=()=>'';
const slugTR=x=>x.toLocaleLowerCase('tr').replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ı/g,'i').replace(/ö/g,'o').replace(/ş/g,'s').replace(/ü/g,'u').replace(/â/g,'a').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function exAll(){const o=[],n={};TOOLS.forEach((t,k)=>{n[t.id]=k});for(const t of TOOLS)(EX[t.id]||[]).forEach((e,i)=>o.push({id:`${t.id}-${i+1}`,h:t.id,t:e.yer&&TOOLS[n[e.yer]]||t,i,e,slug:`${slugTR(e.t)}-${t.id}`,k:o.length}));return o.sort((a,b)=>n[a.t.id]-n[b.t.id]||(a.h!==a.t.id)-(b.h!==b.t.id)||a.k-b.k)}
const exHref=(x,site,base)=>site?`${base}ornekler/${x.slug}/`:`#ornek-${x.id}`;
const exListHref=(site,base)=>site?`${base}ornekler/`:'#ornekler';
const toolHref=(t,site,base)=>site?`${base}${t.slug}/`:`#${t.id}`;
function exSolve(x){if(x.e.ytu)return {steps:[],kpis:[],main:['',0,'',0]};const d=Object.fromEntries(x.t.groups.flatMap(g=>g[1]).map(f=>[f.k,f.d]));return x.t.calc(Object.assign({},d,x.e.v))}
function exAns(x,r){const kp=Object.fromEntries((r.kpis||[]).map(k=>[k[0],k]));const val=([lab,v,u,dd,sub])=>`<li>${esc(String(lab).replace(/\s*=$/,''))}: <b>${typeof v==='string'?esc(v):(dd<0?sig(v,5):fmt(v,dd))}${u?' '+esc(u):''}</b>${sub?` <span class="mut">(${esc(sub)})</span>`:''}</li>`;
const ans=[...(x.e.main===false?[]:[[r.main[0],r.main[1],r.main[2],r.main[3]]]),...x.e.a.map(k=>kp[k]).filter(Boolean)];return `<ul class="anslist">${r.tag?`<li>Faz: <b>${esc(r.tag)}</b></li>`:''}${ans.map(val).join('')}</ul>`}
function exQParts(q){const p=q.split(/\s(?=[a-f]\)\s)/);return {intro:p[0],items:p.slice(1).map(z=>z.replace(/^([a-f])\)\s/,'').replace(/[,;]?\s*(ve\s*)?$/,''))}}
function exGiven(x){const t=x.t,v=Object.assign(Object.fromEntries(t.groups.flatMap(g=>g[1]).map(f=>[f.k,f.d])),x.e.v),n=z=>Number(Number(z).toPrecision(5)).toLocaleString('tr-TR',{maximumFractionDigits:12});
return t.groups.flatMap(g=>g[1]).filter(f=>f.k in x.e.v&&x.e.v[f.k]!==''&&!(t.hideGiven||[]).includes(f.k)&&(!t.show||t.show(v,f.k))).map(f=>{const lab=f.l.split(', ');return {name:lab.length<2&&EXNAME[lab[0]]?EXNAME[lab[0]]:lab[0],sym:lab.length<2&&EXNAME[lab[0]]?lab[0]:lab.slice(1).join(', '),val:f.o?String(v[f.k]):(t.txt||[]).includes(f.k)||(typeof v[f.k]==='string'&&!isFinite(Number(v[f.k])))?String(v[f.k]).replace(/(\d)\.(\d)/g,'$1,$2'):n(v[f.k]),u:f.o?'':(f.u||'')}})}
const EXSYM={'Kritik burkulma yükü':'F_kr','Burkulma güvenliği':'n','En büyük asal gerilme':'σ₁','von Mises eşdeğer gerilmesi':'σ_eş','Tresca eşdeğer gerilmesi':'σ_eş,T','Akma güvenliği (von Mises)':'n','Güvenlik (ince cidar)':'n','Güvenlik (Lamé)':'n_L','Gereken et kalınlığı (n için)':'t','t/Di oranı':'t/Di','von Mises gerilmesi (ince cidar)':'σ_eş','Kanatçıktan ısı transferi':'q','m parametresi':'m','m·L':'mL','Buhar debisi (kazan)':'ṁ','Isıtıcısız çevrim verimi':'η₀','Özgül nem':'ω','Yüzey basıncı (ezilme)':'p','Gereken kama boyu':'L_min','Sıkma momenti':'T','Ömür (%90 güvenilirlik)':'L','Ömür (%95 güvenilirlik)':'L','Gereken dinamik yük sayısı':'C_gerekli','Gereken dikiş boyu':'L_min','Emniyet gerilmesi':'σ_em','Taşıyabileceği yük':'F_max','Kuvvet sınırı (akma)':'F_ak','Gerekli mil çapı':'d_gerekli','Seçilen standart çap':'d','Yorulma güvenliği (standart çapta)':'n','Akma güvenliği':'n_ak','Güvenlik katsayısı (Goodman)':'n','Toplam basınç kaybı':'ΔP','Reynolds sayısı':'Re','Pompa mil gücü':'Ẇ_mil','Ortalama hız':'V','Sıcak çıkış':'Th,ç','Soğuk çıkış':'Tc,ç','Hedef için gerekli alan':'A','NTU':'NTU','Isı akışı':'q','Toplam ısıl direnç':'R_top','U değeri (toplam)':'U','1-2. katman ara yüzeyi':'T₁₂','Isı kaybı':'q','Birim boydaki kayıp':'q/L','Dış yüzey sıcaklığı':'T_dış','Kritik yalıtım yarıçapı':'r_kr','İç yüzey sıcaklığı':'T_iç','Sıcaklık':'T','Doyma sıcaklığı':'T_doyma','Basınç':'P','Iy (zayıf eksen)':'I_y','Birim ağırlık (çelik)':'m/L','En büyük eğilme gerilmesi':'σ_max','En büyük moment':'M_max','En büyük sehim':'δ_max','Sehim oranı':'δ/L','Önerilen mil çapı':'d','von Mises çapı':'d_vM','Tresca çapı':'d_Tr','Mildeki gerçek emniyet':'n','Cıvatadaki gerçek emniyet':'n_c','Verilen ısı':'q_giren','Atılan ısı':'q_çıkan','Türbin işi':'w_t','Pompa işi':'w_p','Kompresör işi':'w_k','Ortalama efektif basınç':'OEB','Geri iş oranı':'r_gi','Buhar debisi':'ṁ','Türbin çıkış kuruluğu':'x'};
const EXNAME={cp:'Sabit basınçta özgül ısı'};
function exQHTML(x,r){const {intro,items}=exQParts(x.e.q),g=exGiven(x),want=[...(x.e.main===false?[]:[r.main[0]]),...(x.e.a||[])].filter((z,i,a)=>a.indexOf(z)===i);
return `<p class="qtext">${sb(intro)}</p>${items.length?`<ol class="qsub" type="a">${items.map(z=>`<li>${sb(z)}</li>`).join('')}</ol>`:''}<div class="qgrid"><div class="qbox"><h3>Verilenler</h3><ul>${g.map(z=>`<li><span>${sb(z.name)}</span><b>${z.sym?sb(z.sym.split(' = ')[0])+' = ':''}${esc(z.val)}${z.u?' '+esc(z.u):''}</b></li>`).join('')}</ul></div><div class="qbox"><h3>İstenenler</h3><ul class="want">${want.map(z=>{const q=z.split(', ');if(!q[1]&&EXSYM[q[0]])q[1]=EXSYM[q[0]];if(/=$/.test(q[0]))return `<li><span>${sb(q[0].slice(0,-1).trim())}</span><b>? ${esc(r.main[2]||'')}</b></li>`;return `<li><span>${sb(q[0])}</span>${q[1]?`<b>${sb(q[1])} = ?</b>`:'<b>?</b>'}</li>`}).join('')}</ul></div></div>`}
function exDetailHTML(id,site,base){const all=exAll(),k=all.findIndex(x=>x.id===id);if(k<0)return '';const x=all[k],r=exSolve(x),pv=all[k-1],nx=all[k+1];if(x.e.ytu)return simge(x.h,exMetin(ytuHTML(x,site,base,pv,nx)));
return simge(x.h,exMetin(`<div class="ttl"><p class="crumb"><a href="${exListHref(site,base)}">Örnek sorular</a> › ${esc(COURSES[x.t.course])} › <a href="${toolHref(x.t,site,base)}">${esc(x.t.name)}</a></p><h1>${esc(x.e.t)}</h1>${x.e.lv?`<span class="tag">${esc(x.e.lv)} sorusu</span>`:''}</div>
<div class="exwrap"><section class="exq"><h2>Soru</h2>${exQHTML(x,r)}${exFig(x)}<p class="tip">Önce kendin çözmeyi dene. Takılırsan aşağıdan çözüme bak.</p></section>
<details class="sol"><summary><span class="c">Çözümü göster</span><span class="o">Çözümü gizle</span></summary><section><h2>Çözüm</h2>${tblChips(x.t.id)}${stepsHTML(r.steps,x.t.id)}<h3>Cevap</h3>${exAns(x,r)}${cmpHTML(r.cmp)}${x.e.n?`<p class="exnote">${sb(x.e.n)}</p>`:''}${r.draw?`${r.modes?`<div class="dtabs" role="tablist" aria-label="Diyagram">${r.modes.map((m,i)=>`<button type="button" role="tab" class="dt" aria-selected="${i===0}" data-exdg="${esc(m)}">${esc(m)}</button>`).join('')}</div>`:''}<div class="fig${r.tall?' tall':''}" id="exfig"><svg id="exsvg" role="img" aria-label="${esc(r.modes?r.caps[r.modes[0]]:(r.cap||''))}"></svg></div><p class="figcap" id="excap">${esc(r.modes?r.caps[r.modes[0]]:(r.cap||''))}</p>`:r.html?`<div>${r.html()}</div>`:''}<p><button class="btn pri" type="button" data-ex="${x.t.id}:${x.i}">Bu değerlerle araçta aç</button></p></section></details>
${szGeri(x.t,site,base)}<nav class="pn">${pv?`<a class="btn" href="${exHref(pv,site,base)}">← ${esc(pv.e.t)}</a>`:'<span></span>'}${nx?`<a class="btn" href="${exHref(nx,site,base)}">${esc(nx.e.t)} →</a>`:''}</nav></div>`))}
const svgAc=(id,vb,ad)=>{const b=EXVB[id]||vb,w=+b.split(' ')[2];return `<svg viewBox="${b}"${w<=480?` class="s2" style="max-width:${Math.round(1.2*w)}px"`:''} role="img" aria-label="${ad}">`};
const tdef=id=>{const t=byIdT(id);return Object.fromEntries(t.groups.flatMap(g=>g[1]).map(f=>[f.k,f.d]))};
const byIdT=id=>TOOLS.find(t=>t.id===id);
function ytuV(e,d){const V=Object.assign({},e.base);if(e.dig&&d!=null)for(const [k,,vals] of e.dig.cols)V[k]=vals[d];return V}
function ytuSolve(e,d){const V=ytuV(e,d),R=[];for(const p of e.parts){let r;if(p.tool){const t=byIdT(p.tool);r=t.calc(Object.assign(tdef(p.tool),p.v(V,R)));r.tool=p.tool;r.vin=p.v(V,R)}else if(p.calc)r=p.calc(V,R);else r={steps:[],kpis:[]};R.push(r)}return {V,R}}
const LET='abcdefgh';
function ytuAns(a,r){if(!a||!a.length)return '';const kp=Object.fromEntries((r.kpis||[]).map(k=>[k[0],k]));if(r.main)kp[r.main[0]]=r.main;return `<ul class="anslist">${a.map(l=>{const k=kp[l];if(!k)return '';const [lab,v,u,dd,sub]=k;return `<li>${esc(String(lab).replace(/\s*=$/,''))}: <b>${typeof v==='string'?esc(v):(dd<0?sig(v,5):fmt(v,dd))}${u?' '+esc(u):''}</b>${sub?` <span class="mut">(${esc(sub)})</span>`:''}</li>`}).join('')}</ul>`}
function ytuHTML(x,site,base,pv,nx){const e=x.e,d=EXDIG[x.id]!=null?EXDIG[x.id]:(e.dig?0:null),{V,R}=ytuSolve(e,d),tot=e.parts.reduce((a,p)=>a+(p.p||0),0);
const head=`<table class="ytuh"><tr><th>Şık</th>${e.parts.map((p,i)=>`<th>${LET[i]}</th>`).join('')}<th>Toplam</th></tr><tr><th>Puan</th>${e.parts.map(p=>`<td>${p.p}</td>`).join('')}<td><b>${tot}</b></td></tr></table>`;
const dig=e.dig?`<div class="ytudig"><label>${esc(e.dig.lab||'Öğrenci numaranın son hanesi')}: <select data-dig="${x.id}">${[0,1,2,3,4,5,6,7,8,9].map(i=>`<option value="${i}"${i===d?' selected':''}>${i}</option>`).join('')}</select></label><div class="scroll"><table class="dtab rt ytudt"><thead><tr><th>Son hane</th>${e.dig.cols.map(c=>`<th>${c[1]}</th>`).join('')}</tr></thead><tbody>${[0,1,2,3,4,5,6,7,8,9].map(i=>`<tr${i===d?' class="sel"':''}><th scope="row">${i}</th>${e.dig.cols.map(c=>`<td>${String(c[2][i]).replace('.',',')}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="tnote">Haneyi değiştirince soru ve çözüm yeni değerlerle yeniden hesaplanır.</p></div>`:'';
const giv=e.giv?e.giv(V):[];const s2=typeof SEKIL2==='undefined'?0:SEKIL2[x.id];
const q=`<section class="exq ytuq"><div class="ytutop"><span>${esc(COURSES[x.t.course])}</span><span>Süre: ${e.sure||75} dk</span></div>${head}<h2>Soru</h2><p class="qtext">${sb(e.qf(V))}</p>${dig}${e.fig?`<figure class="exfig">${svgAc(x.id,`0 0 640 ${s2?s2[0]:e.figH||250}`,'Şekil 1')}${s2?s2[1](V,figT,giv):e.fig(V,figT)}</svg><figcaption>Şekil 1</figcaption></figure>`:''}${giv.length?`<div class="qgrid"><div class="qbox"><h3>Verilenler</h3><ul>${giv.map(([n,s_,v,u])=>`<li><span>${sb(n)}</span><b>${s_?sb(s_)+' = ':''}${esc(String(v))}${u?' '+esc(u):''}</b></li>`).join('')}</ul></div><div class="qbox"><h3>İstenenler</h3><ol class="ytup" type="a">${e.parts.map(p=>`<li>${sb(p.q)} <b class="pt">(${p.p}P)</b></li>`).join('')}</ol></div></div>`:`<ol class="qsub ytup" type="a">${e.parts.map(p=>`<li>${sb(p.q)} <b class="pt">(${p.p}P)</b></li>`).join('')}</ol>`}<p class="tip">Önce kendin çözmeyi dene. Takılırsan aşağıdan çözüme bak.</p></section>`;
const seen={};const sol=`<details class="sol"><summary><span class="c">Çözümü göster</span><span class="o">Çözümü gizle</span></summary><section><h2>Çözüm</h2>${e.parts.map((p,i)=>{const r=R[i];const key=p.tool?p.tool+JSON.stringify(r.vin):null,rep_=key&&seen[key]!=null?seen[key]:null;if(key&&rep_==null)seen[key]=LET[i];const md=r.modes?(p.mode||r.modes[0]):null,cap=r.caps&&md?r.caps[md]:r.cap;return `<div class="ytupart"><h3><span class="pl">${LET[i]})</span> ${esc(p.q)} <span class="pt">(${p.p}P)</span></h3>${p.tool&&rep_==null?tblChips(p.tool):''}${rep_!=null?`<p class="tnote">Çözüm adımları ${rep_}) şıkkındadır; bu şıkkın sonuçları:</p>`:(r.steps&&r.steps.length?stepsHTML(r.steps,x.h):'')}${p.txt?`<p class="exnote">${esc(typeof p.txt==='function'?p.txt(V,R):p.txt)}</p>`:''}${ytuAns(typeof p.a==='function'?p.a(V,R):p.a,r)}${p.draw&&r.draw?`<div class="tfig"><svg viewBox="0 0 760 380" role="img" aria-label="${esc(cap||'')}">${(()=>{try{return r.draw(760,380,md)}catch(err){return ''}})()}</svg></div><p class="figcap">${esc(cap||'')}</p>`:''}${p.tool&&rep_==null?`<p><button class="btn" type="button" data-exj='${esc(JSON.stringify({t:p.tool,v:r.vin}))}'>Bu şıkkı araçta aç</button></p>`:''}</div>`}).join('')}${e.n?`<p class="exnote">${esc(typeof e.n==='function'?e.n(V,R):e.n)}</p>`:''}</section></details>`;
return `<div class="ttl"><p class="crumb"><a href="${exListHref(site,base)}">Örnek sorular</a> › ${esc(COURSES[x.t.course])} › <a href="${toolHref(x.t,site,base)}">${esc(x.t.name)}</a></p><h1>${esc(e.t)}</h1><span class="tag">Sınav tarzı</span></div><div class="exwrap">${q}${sol}${szGeri(x.t,site,base)}<nav class="pn">${pv?`<a class="btn" href="${exHref(pv,site,base)}">← ${esc(pv.e.t)}</a>`:'<span></span>'}${nx?`<a class="btn" href="${exHref(nx,site,base)}">${esc(nx.e.t)} →</a>`:''}</nav></div>`}
const figT=(x,y,s,a='middle',b)=>`<text x="${x}" y="${y}" text-anchor="${a}"${b?' font-weight="600"':''}>${esc(s)}</text>`;
function ytu(host,e){e.ytu=true;e.lv='Sınav';e.q=e.qf(ytuV(e,e.dig?0:null));e.v={};e.a=[];(EX[host]=EX[host]||[]).push(e)}
const sinavHref=(site,base)=>site?`${base}sinavlar/`:'#sinavlar';
const szBy=id=>SOZEL.find(s=>s.id===id);
function szHref(s,site,base){return site?`${base}${s.slug}/`:'#sz-'+s.id}
function szGeri(t,site,base){const s=SOZEL.find(z=>z.course===t.course);return s?`<p class="szgeri">Konuyu tekrar etmek istersen: <a href="${szHref(s,site,base)}">${s.title}</a></p>`:''}
