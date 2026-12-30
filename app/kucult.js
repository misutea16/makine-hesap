/* Ortak betikleri küçültür: STDIN'den {ad: kod} alır, STDOUT'a {ad: küçük kod} yazar. Üst düzey adlar korunur (betikler birbirini adıyla çağırır).
   terser gerekir (npm i terser); kurulu değilse kod olduğu gibi döner. */
let t;try{t=require('terser')}catch(e){process.stderr.write('terser yok')}
const G=JSON.parse(require('fs').readFileSync(0,'utf8'));
(async()=>{const o={};for(const k in G)o[k]=t?(await t.minify(G[k],{compress:{passes:2,ecma:2017},mangle:true,format:{comments:false,ecma:2017}})).code:G[k];process.stdout.write(JSON.stringify(o))})();
