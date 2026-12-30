/* Ana sayfadaki kiriş örneği. Aynı kod hem sayfa hazırlanırken hem de ziyaretçi yükü kaydırınca çalışır.
   L = 4 m açıklıkta F = 5 kN tekil yük; a yükün A mesnedine uzaklığı. Çizimde 1 m = 96 birim, kiriş x = 72…456. */
const DEMO={L:4,F:5,a:1.6,min:.6,max:3.4};
function demoCiz(a){const {L,F}=DEMO,b=+(L-a).toFixed(2),n=z=>String(+z.toFixed(2)).replace('.',','),RA=F*b/L,RB=F*a/L,M=RA*a,x=72+96*a,y=258-13*M,sagda=x<330;
const ok=(px,py,s)=>`<path d="M${px} ${py}l${-9*s} -4v8z" fill="var(--mut)"/>`,olc=(x1,x2,t)=>`<path d="M${x1} 144H${x2}" stroke="var(--mut)" stroke-width="1.3"/>${ok(x1,144,-1)}${ok(x2,144,1)}<text x="${(x1+x2)/2}" y="137" text-anchor="middle">${t}</text>`,alt=(s,i)=>`${s}<tspan dy="4" font-size=".78em">${i}</tspan><tspan dy="-4">\u200b</tspan>`;
const svg=`<path d="M72 122V150M456 122V150M${x} 106V150" stroke="var(--mut)" stroke-width="1" opacity=".6"/><path d="M${x} 48V88" stroke="var(--hot)" stroke-width="3.5"/><path d="M${x} 96l-7 -14h14z" fill="var(--hot)"/><circle cx="${x}" cy="48" r="9" fill="var(--acc)"/><text x="${sagda?x+33:x-33}" y="44" text-anchor="${sagda?'start':'end'}">F = 5 kN</text>
<rect x="72" y="96" width="384" height="8" fill="var(--co)"/><path d="M72 104l-10 17h20zM456 104l-10 17h20z" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><path d="M443 126H469" stroke="var(--ink)" stroke-width="1.8"/><text x="50" y="106" text-anchor="end">A</text><text x="478" y="106">B</text>
${olc(72,x,`a = ${n(a)} m`)}${olc(x,456,`b = ${n(b)} m`)}
<path d="M72 258L${x} ${y}L456 258z" fill="var(--l2)" stroke="var(--hot)" stroke-width="2.5" stroke-linejoin="round"/><path d="M72 258H456" stroke="var(--ink)" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="5" fill="var(--hot)"/><text x="50" y="262" text-anchor="end">M</text><text x="${x}" y="${y-11}" text-anchor="middle">${alt('M','max')} = ${n(M)} kN·m</text>`;
const s=(l,i)=>`${l}<sub>${i}</sub>`,yv=z=>+z.toFixed(2);
return {svg,ol:`<li>${s('R','A')} = F·b/L = 5·${n(b)}/4 = <b>${n(RA)} kN</b></li><li>${s('R','B')} = F·a/L = 5·${n(a)}/4 = <b>${n(RB)} kN</b></li><li>${s('M','max')} = ${s('R','A')}·a = ${n(RA)}·${n(a)} = <b>${n(M)} kN·m</b></li>`}}
