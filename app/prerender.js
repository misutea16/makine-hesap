/* Derleme sonrası ön-render: araç sayfalarının #app içeriği, tarayıcıdakiyle aynı kod jsdom'da çalıştırılarak HTML'e yazılır.
   Böylece sayfa, JavaScript inmeden önce de tam görünür; betikler defer ile sonradan bağlanır.
   Öteki sayfalar build_site.py'de zaten hazır HTML olarak üretilir.
   Kullanım: node prerender.js <site-klasörü> '[[id, slug], …]'   (jsdom gerekir: npm i jsdom) */
const fs = require('fs'), path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');
const S = process.argv[2];
const _rd = {}, rd = f => _rd[f] || (_rd[f] = fs.readFileSync(path.join(S, f), 'utf8'));

const STUBS = `
window.ResizeObserver=class{observe(){}unobserve(){}disconnect(){}};
window.matchMedia=window.matchMedia||(q=>({matches:false,media:q,addEventListener(){},removeEventListener(){}}));
window.scrollTo=()=>{};window.requestAnimationFrame=f=>0;
`;

/* sayfadaki sırayla: sayfanın kendi kodu + hesap paketleri (kabuk.js yalnız davranış ekler, HTML üretmez) */
function scriptsOf(html) {
  const out = [], re = /<script(?: ([^>]*))?>([\s\S]*?)<\/script>/g; let m;
  const body = html.slice(html.search(/<body[ >]/));
  while ((m = re.exec(body))) {
    const src = (m[1] || '').match(/src="([^"]+)"/);
    if (!src) out.push(m[2]);
    else { const f = src[1].split('/').pop().split('?')[0]; if (f !== 'kabuk.js') out.push(rd(f)); }
  }
  return out;
}

const stats = { pages: 0, sekil: 0, errors: [] };
for (const [, slug] of JSON.parse(process.argv[3] || '[]')) {
  const f = path.join(S, slug, 'index.html'), html = fs.readFileSync(f, 'utf8'), errs = [];
  const vc = new VirtualConsole();
  vc.on('jsdomError', e => errs.push(String(e && (e.message || e)))); vc.on('error', e => errs.push(String(e)));
  // betikleri biz çalıştıracağız: sayfadakileri sil
  const dom = new JSDOM(html.replace(/<script(?: [^>]*)?>[\s\S]*?<\/script>/g, ''), { url: 'https://makinehesap.com/' + slug + '/', runScripts: 'dangerously', virtualConsole: vc });
  try {
    const d = dom.window.document;
    for (const c of [STUBS, ...scriptsOf(html)]) { const s = d.createElement('script'); s.textContent = c; d.body.appendChild(s); }
    // çizimi olmayan araçta konunun şekli anlatımdan alınıp sonucun altına konur
    let sayfa = html, sekil = '';
    if (!d.querySelector('#fig') && !d.querySelector('#res .figcap')) {
      const m = html.slice(html.indexOf('<article class="theory"')).match(/<figure class="thfig">[\s\S]*?<\/figure>/);
      if (m) { sayfa = html.replace(m[0], ''); sekil = m[0]; stats.sekil++; }
    }
    const app = d.querySelector('#app').innerHTML.replace('<div id="sek"></div>', () => `<div id="sek">${sekil}</div>`), bos = '<main id="app"></main>';
    if (errs.length) stats.errors.push([slug, errs.slice(0, 3)]);
    else if (!/id="frm"/.test(app) || !/id="hero"/.test(app)) stats.errors.push([slug, ['form/sonuç üretilemedi']]);
    else if (html.split(bos).length !== 2) stats.errors.push([slug, ['boş #app bulunamadı']]);
    else { fs.writeFileSync(f, sayfa.replace(bos, () => `<main id="app">${app}</main>`)); stats.pages++; }
  } catch (e) { stats.errors.push([slug, [String(e)]]); }
  dom.window.close();
}
console.log(JSON.stringify(stats));
if (stats.errors.length) process.exitCode = 1;
