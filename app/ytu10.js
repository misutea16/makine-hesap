/* Sınav tarzı sorular – Lineer Cebir (Cramer, doğrusal bağımsızlık/altuzay) ve Matematik 2 (Taylor) */
const KY=(r,s,lab)=>{const k=[r.main,...r.kpis].find(k=>k[0].startsWith(s));if(!k)throw new Error('kpi: '+s);return [lab||k[0],k[1],k[2],k[3]]};

ytu('linsis',{t:'Cramer kuralıyla 3×3 denklem sistemi',sure:20,figH:110,base:{},
dig:{cols:[['k','a₁₁ katsayısı',[2,3,1,4,2,3,5,1,2,4]],['m','a₂₃ katsayısı',[2,1,-1,3,-2,4,1,2,5,-3]],['b1','b₁',[3,5,4,7,2,6,8,1,9,5]]]},
qf:V=>`${V.k===1?'':V.k}x + y − z = ${V.b1} ; x + 3y ${V.m<0?'−':'+'} ${Math.abs(V.m)===1?'':Math.abs(V.m)}z = 13 ; 3x − y + 4z = 11 denklem sistemi veriliyor.`,
fig:(V,T)=>T(300,60,`[ ${V.k} 1 −1 ; 1 3 ${V.m} ; 3 −1 4 ] · x = [ ${V.b1} ; 13 ; 11 ]`,'middle'),
giv:V=>[['Katsayı matrisi','A',`[${V.k} 1 −1; 1 3 ${V.m}; 3 −1 4]`,''],['Sağ taraf','b',`[${V.b1}; 13; 11]`,'']],
parts:(()=>{const S=V=>TC('linsis',{A:`${V.k} 1 -1; 1 3 ${V.m}; 3 -1 4`,b:`${V.b1}; 13; 11`});return [
{p:30,q:'Katsayı matrisinin determinantını bulunuz; sistemin tek çözümü olup olmadığını belirtiniz.',calc:V=>{const r=S(V);return {steps:r.steps.filter(s=>/det|Determinant/i.test(s)).slice(0,2),kpis:[KY(r,'Determinant')]}},a:['Determinant']},
{p:70,q:'Cramer kuralıyla x, y ve z’yi bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.filter(s=>s.startsWith('Cramer')),kpis:['x1','x2','x3'].map(l=>KY(r,l))}},a:['x1','x2','x3']}]})()});

ytu('vkume',{t:'Doğrusal bağımsızlık, baz ve boyut',sure:20,figH:100,base:{},
dig:{cols:[['p','v₃ = v₁ + p·v₂ katsayısı p',[1,2,-1,3,-2,1,2,3,-1,2]],['q','v₄’ün 4. bileşeni',[1,2,0,3,-1,5,1,4,2,-2]]]},
qf:V=>`ℝ⁴’te v₁ = (1, 2, 0, 1), v₂ = (2, 1, 1, 0), v₃ = (${1+2*V.p}, ${2+V.p}, ${V.p}, 1) ve v₄ = (0, 3, −1, ${V.q}) vektörleri veriliyor. W = Span{v₁, v₂, v₃, v₄} altuzayı incelenecektir.`,
fig:boxFig('Span{v₁, v₂, v₃, v₄}'),giv:V=>[['v₁; v₂','','(1, 2, 0, 1); (2, 1, 1, 0)',''],['v₃','',`(${1+2*V.p}, ${2+V.p}, ${V.p}, 1)`,''],['v₄','',`(0, 3, −1, ${V.q})`,'']],
parts:(()=>{const S=V=>TC('vkume',{V:`1 2 0 1; 2 1 1 0; ${1+2*V.p} ${2+V.p} ${V.p} 1; 0 3 -1 ${V.q}`,w:''});return [
{p:50,q:'Vektörlerin doğrusal bağımsız olup olmadığını inceleyiniz; W’nin boyutunu bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[MP(r,'dim W')]}},a:['dim W']},
{p:50,q:'W için bir baz yazınız ve vektörleri sütun kabul eden matrisin sıfır uzayının boyutunu bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3,5),kpis:[KY(r,'Sıfır uzayının')]}},a:['Sıfır uzayının boyutu']}]})()});

ytu('taylor',{t:'Maclaurin polinomu ile yaklaşık hesap',sure:20,figH:100,base:{},
dig:{cols:[['f','Fonksiyon',['exp(x)*cos(x)','ln(1+x)','exp(-x)*sin(x)','1/(1-x)','sqrt(1+x)','exp(2*x)','cos(x)*cos(x)','x*exp(x)','ln(1+2*x)','sin(x)+cos(x)']],['x1','Hesap noktası x',[0.2,0.3,0.1,0.2,0.4,0.1,0.3,0.2,0.1,0.5]]]},
qf:V=>`f(x) = ${V.f.replace(/\*/g,'·')} fonksiyonu veriliyor.`,
fig:boxFig('Σ f⁽ᵏ⁾(0)xᵏ/k!'),giv:V=>[['Fonksiyon','f(x)',V.f.replace(/\*/g,'·'),''],['Nokta','x',V.x1,'']],
parts:(()=>{const S=V=>TC('taylor',{fx:V.f,a:0,n:3,x1:V.x1});return [
{p:50,q:'f’in 3. dereceden Maclaurin polinomunu yazınız; x³’ün katsayısını belirtiniz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(0,3),kpis:[KY(r,'x^3','x³ katsayısı')]}},a:['x³ katsayısı']},
{p:50,q:'Bu polinomla f(x)’in yaklaşık değerini hesaplayınız; gerçek hatayı bulunuz.',calc:V=>{const r=S(V);return {steps:r.steps.slice(3),kpis:[MP(r,'P₃(x)'),KY(r,'Gerçek hata','Hata')]}},a:['P₃(x)','Hata']}]})()});
