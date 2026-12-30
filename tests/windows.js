/* 실제 주소와 내 PC 파일로 열어 보는 시험: node tests/windows.js <주소> <chrome|msedge> */
const { chromium } = require('playwright'), fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process'), { pathToFileURL } = require('url');
const [, , URL_, channel] = process.argv, WIN = process.platform === 'win32', tmp = n => fs.mkdtempSync(path.join(os.tmpdir(), n)), wait = ms => new Promise(r => setTimeout(r, ms));
const page = path.join(__dirname, '../docs/index.html'), tag = channel || 'chromium'; let failed = 0;
const say = (ok, name, info = '') => { if (!ok) failed++; const s = `${ok ? 'PASS' : 'FAIL'} ${tag} ${name} ${info}`.replace(/\s+/g, ' ').trim(); console.log(s); if (process.env.GITHUB_ACTIONS) console.log(`::${ok ? 'notice' : 'error'} title=${tag}::${s}`) };
const step = async (name, f) => { try { await f() } catch (e) { say(false, name, e.message.slice(0, 400)) } };
const pdf = n => ({ name: n, mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 ' + n) });
const db = p => p.evaluate(() => JSON.parse(localStorage.getItem('paper-planner-share')));
const errors = [];
async function open(dir, url, headless = true) {
  const c = await chromium.launchPersistentContext(dir, { headless, channel: channel || undefined, viewport: headless ? { width: 1280, height: 860 } : null, args: headless ? [] : ['--window-position=0,0', '--window-size=1200,820'] });
  c.setDefaultTimeout(20000); const p = await c.newPage(); p.on('pageerror', e => errors.push(e.message)); await p.goto(url); return { c, p };
}
const upload = async (p, sel, files) => { const w = p.waitForEvent('filechooser'); await p.click(sel); await (await w).setFiles(files) };

/* 추가, 자동 채우기, 기록, PDF, 완전히 닫았다 다시 열기 */
async function daily(where, url) {
  const dir = tmp('pp-'); let { c, p } = await open(dir, url + '#papers');
  say((await db(p)).papers.length === 0, `${where}: starts empty`);
  await p.click('.hd [data-a=addPaper]'); await p.fill('#a-x', '10.1126/science.aaf8800'); await p.click('#sok'); await p.click('.hit');
  const x = (await db(p)).papers[0]; say(x.journal === 'Science' && x.year === 2016 && x.authors && x.kw.length > 0, `${where}: journal, authors, year, keywords filled`, `${x.journal} ${x.year} / ${x.kw.join(', ')}`);
  await p.fill('#n-x', '배운 것'); await p.click('#nf .go'); await upload(p, '.ac [data-a=up]', [pdf('a.pdf')]); await p.waitForSelector('.fl .fn');
  await c.close(); ({ c, p } = await open(dir, url + '#papers'));
  const d = await db(p); say(d.papers.length === 1 && d.notes[0]?.text === '배운 것' && await p.locator('.fl .fn').count() === 1, `${where}: records kept after closing the browser`);
  if (/^http/.test(url)) { const s = await c.newCDPSession(p), e = (await s.send('Page.getInstallabilityErrors')).installabilityErrors.filter(e => e.errorId !== 'in-incognito'); say(!e.length, `${where}: can be installed as an app`, JSON.stringify(e)) }
  await c.close();
}

/* 진짜 디스크의 폴더를 연결한다. 폴더 고르기 창 대신 폴더를 끌어다 놓고, 권한 창은 키보드로 누른다 */
const key = k => execFileSync('powershell', ['-NoProfile', '-Command', `Add-Type -AssemblyName System.Windows.Forms; [System.Windows.Forms.SendKeys]::SendWait('${k}')`]);
async function folder(url) {
  const disk = path.join(fs.mkdtempSync(path.join(process.env.RUNNER_TEMP || os.tmpdir(), 'pp-disk-')), '논문'); fs.mkdirSync(disk); fs.writeFileSync(path.join(disk, '내 메모.txt'), 'mine');
  const list = () => fs.readdirSync(disk, { recursive: true }).map(String).filter(f => fs.statSync(path.join(disk, f)).isFile()).map(f => f.replaceAll('\\', '/')).sort();
  const { c, p } = await open(tmp('pp-'), url + '#papers', false);
  for (const [t, topic] of [['CON', 'aux.'], ['a/b: c*d? "e" <f>|g', '촉매'], ['두 번째 논문. ', '촉매']]) { await p.click('.hd [data-a=addPaper]'); await p.fill('#a-x', t); await p.fill('#a-t', topic); await p.click('#a-only'); await p.waitForSelector('.dt .kb'); await upload(p, '.ac [data-a=up]', [pdf(t.length + '.pdf')]); await p.waitForSelector('.fl .fn'); if (await p.isVisible('.dt [data-a=close]')) await p.click('.dt [data-a=close]') }
  await p.evaluate(() => { location.hash = 'files'; window.showDirectoryPicker = async () => window.G; document.addEventListener('drop', async e => { e.preventDefault(); e.stopImmediatePropagation(); const i = e.dataTransfer.items; try { window.G = await i[0].getAsFileSystemHandle() } catch (x) { window.Gerr = i.length + ' items: ' + x.message } }, { capture: true, once: true }) });
  const s = await c.newCDPSession(p), data = { items: [], files: [disk], dragOperationsMask: 1 }; for (const type of ['dragEnter', 'dragOver', 'drop']) await s.send('Input.dispatchDragEvent', { type, x: 400, y: 320, data });
  await p.waitForFunction(() => window.G || window.Gerr); const err = await p.evaluate(() => window.Gerr); if (err) throw new Error('drop: ' + err); await p.bringToFront(); await p.click('[data-a=folder]'); await wait(1500);
  let how = 'no prompt'; const done = () => p.evaluate(() => /연결돼/.test(document.querySelector('.fb b')?.textContent || ''));
  if (WIN) for (const ks of [['{TAB}', '{ENTER}'], ['{TAB}', '{TAB}', '{ENTER}'], ['{ENTER}']]) { if (await done()) break; how = ks.join(''); for (const k of ks) { key(k); await wait(400) } await wait(1500) }
  await wait(1500); if (!await done()) { say(false, 'folder: permission window could not be pressed automatically', await p.textContent('.fb b')); return c.close() }
  let f = list(); say(f.length === 5 && f.includes('내 메모.txt') && f.includes('논문 플래너 기록.json'), 'folder: sorted on the real disk', f.join(' | ') + ' / ' + how);
  await p.evaluate(() => location.hash = 'papers'); await p.click('.row:has-text("두 번째") .op'); await p.click('[data-a=move][data-n="-1"]'); await wait(3500);
  f = list(); say(f.some(x => x.includes('/01 두 번째 논문.pdf')) && f.length === 5, 'folder: files renamed after changing the order', f.join(' | ')); await c.close();
}

(async () => {
  setTimeout(() => { say(false, 'timeout'); process.exit(1) }, 6e5).unref();
  const disk = pathToFileURL(page).href;
  await Promise.all([step('file', () => daily('file', disk)), step('folder', () => folder(disk))]);
  const want = fs.readFileSync(page, 'utf8').replace(/\r\n/g, '\n'); let live = false;
  for (let i = 0; i < 25 && !live; i++) { if (i) await wait(8000); live = await fetch(URL_ + '?t=' + Date.now()).then(r => r.ok ? r.text() : '').then(t => t === want).catch(() => false) }
  say(live, 'address serves this version'); if (live) await step('address', () => daily('address', URL_));
  say(!errors.length, 'no script errors', errors.join(' ; '));
  process.exit(failed ? 1 : 0);
})();
