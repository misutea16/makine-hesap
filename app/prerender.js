/* Derleme sonrası ön-render: ana sayfa ve araç sayfalarının #app ve #tabs içeriğini
   tarayıcıdakiyle aynı kodu jsdom'da çalıştırarak HTML'e yazar. Böylece sayfa,
   JavaScript inmeden önce de tam görünür; betikler defer ile sonradan bağlanır.
   Kullanım: node prerender.js <site-klasörü>   (jsdom gerekir: npm i jsdom) */
const fs = require('fs'), path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');
const S = process.argv[2];
const rd = f => fs.readFileSync(path.join(S, f), 'utf8');
const bundle = n => { const m = n.match(/^([a-z]+\.js)/); return rd(m[1]); };

const STUBS = `
window.ResizeObserver=class{observe(){}unobserve(){}disconnect(){}};
window.IntersectionObserver=class{observe(){}unobserve(){}disconnect(){}};
window.matchMedia=window.matchMedia||(q=>({matches:false,media:q,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}}));
window.scrollTo=()=>{};window.requestAnimationFrame=f=>0;
if(window.HTMLDialogElement){HTMLDialogElement.prototype.showModal=function(){};HTMLDialogElement.prototype.close=function(){}}
`;

function scriptsOf(html) {
  // sayfadaki sırayla: satır içi cfg + src'li paketler
  const out = [];
  const re = /<script(?: ([^>]*))?>([\s\S]*?)<\/script>/g; let m;
  const body = html.slice(html.indexOf('<body>'));
  while ((m = re.exec(body))) {
    const attrs = m[1] || '', src = attrs.match(/src="([^"]+)"/);
    if (src) { const f = src[1].split('/').pop().split('?')[0]; if (/^[a-z]+\.js$/.test(f)) out.push(rd(f)); }
    else if (!/type="application\/ld\+json"/.test(attrs)) out.push(m[2]);
  }
  return out;
}

function makeDom(html, url) {
  const vc = new VirtualConsole();
  const errs = [];
  vc.on('jsdomError', e => errs.push(String(e && (e.message || e))));
  vc.on('error', e => errs.push(String(e)));
  // betikleri biz çalıştıracağız: sayfadakileri sil
  const clean = html.replace(/<script(?: [^>]*)?>[\s\S]*?<\/script>/g, s => /ld\+json/.test(s) ? s : '');
  const dom = new JSDOM(clean, { url, runScripts: 'dangerously', pretendToBeVisual: false, virtualConsole: vc });
  return { dom, errs };
}

function run(dom, codes) {
  const d = dom.window.document;
  for (const c of codes) { const s = d.createElement('script'); s.textContent = c; d.body.appendChild(s); }
}

function replaceInner(html, open, close, inner) {
  const i = html.indexOf(open); if (i < 0) throw new Error('bulunamadı: ' + open);
  const j = html.indexOf(close, i + open.length); if (j < 0) throw new Error('kapanış yok: ' + close);
  return html.slice(0, i + open.length) + inner + html.slice(j);
}

const stats = { pages: 0, errors: [] };
function writeBack(file, html, app, tabs) {
  let h = replaceInner(html, '<main id="app">', '</main>', app);
  h = replaceInner(h, '<nav class="tabs" id="tabs" aria-label="Araçlar">', '</nav>', tabs);
  fs.writeFileSync(file, h); stats.pages++;
}

// 1) ana sayfa
{
  const f = path.join(S, 'index.html'), html = fs.readFileSync(f, 'utf8');
  const { dom, errs } = makeDom(html, 'https://makinehesap.com/');
  run(dom, [STUBS, ...scriptsOf(html)]);
  const d = dom.window.document;
  if (errs.length) stats.errors.push(['index.html', errs.slice(0, 3)]);
  writeBack(f, html, d.querySelector('#app').innerHTML, d.querySelector('#tabs').innerHTML);
  dom.window.close();
}

// 2) araç sayfaları: tek pencerede tüm araçlar
{
  const slugs = JSON.parse(process.argv[3] || '[]'); // [[id, slug], ...]
  if (slugs.length) {
    const first = path.join(S, slugs[0][1], 'index.html'), html0 = fs.readFileSync(first, 'utf8');
    const { dom, errs } = makeDom(html0, 'https://makinehesap.com/' + slugs[0][1] + '/');
    run(dom, [STUBS, ...scriptsOf(html0), 'window.__pr=id=>{show(id);return [document.querySelector("#app").innerHTML,document.querySelector("#tabs").innerHTML]}']);
    const w = dom.window;
    for (const [id, slug] of slugs) {
      const f = path.join(S, slug, 'index.html'), html = fs.readFileSync(f, 'utf8');
      const n0 = errs.length;
      let app, tabs;
      try { [app, tabs] = w.__pr(id); } catch (e) { stats.errors.push([slug, [String(e)]]); continue; }
      if (errs.length > n0) stats.errors.push([slug, errs.slice(n0, n0 + 3)]);
      if (!/id="frm"/.test(app) || !/id="res"/.test(app)) { stats.errors.push([slug, ['form/sonuç üretilemedi']]); continue; }
      writeBack(f, html, app, tabs);
    }
    w.close();
  }
}
console.log(JSON.stringify(stats));
if (stats.errors.length) process.exitCode = 1;
