// Aufruf: node shot.js out.(png|jpg) url [breite höhe] [full]
const { chromium } = require('playwright');
(async () => {
  const [out, url, w = 1440, h = 900, full] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const pg = await b.newPage({ viewport: { width: +w, height: +h } });
  const msgs = []; pg.on('pageerror', e => msgs.push('ERR ' + e)); pg.on('console', m => m.type() === 'error' && msgs.push(m.text()));
  await pg.goto(url); await pg.waitForTimeout(+(process.env.WARTE || 1900));
  const jpg = out.endsWith('jpg');
  await pg.screenshot({ path: out, fullPage: full === 'full', type: jpg ? 'jpeg' : 'png', ...(jpg ? { quality: 88 } : {}) });
  const clip = await pg.evaluate(() => { const o = []; document.querySelectorAll('body *').forEach(e => { if (e.closest('.ann')) return; const s = getComputedStyle(e); if ((s.overflow == 'hidden' || s.overflowY == 'hidden') && (e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2) && e.clientHeight > 0 && !e.classList.contains('nocheck')) o.push((e.className || e.tagName) + ' ' + e.scrollWidth + 'x' + e.scrollHeight + '>' + e.clientWidth + 'x' + e.clientHeight) }); return o.slice(0, 12) });
  if (clip.length) console.log('ABGESCHNITTEN:', clip);
  if (msgs.length) console.log('KONSOLE:', msgs.slice(0, 10));
  await b.close();
})();
