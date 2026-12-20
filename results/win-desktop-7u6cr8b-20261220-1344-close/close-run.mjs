// Close experiment on Windows with the real IME (2026-12-20). Copy this file into the harness clone as
// harness/close-run.mjs (it is toy-run.mjs of 2026-12-18 with another scene list and page).
// The page is a plain contenteditable (no editor). While a composition is open the PAGE does one thing, once,
// 450 ms after the N-th composition update: none | caretsame | caretstart | blur | node | undo.
//
// usage (from the harness repo root):
//   node harness/close-run.mjs --browser <chromium|firefox> [--channel chrome|msedge] --pages <dir with close.html> --tag CW
//        [--langs ko,ja,zh] [--out out/close] [--port 3021] [--only <substring>] [--delay 220] [--list]
// One Record per scene: <out>/records/<tag>-msime-<browser>-<lang>-<method>-r<n>.json  {run, bname, lang, mode, steps, env, fin, errs, log, notes}
// A scene that already has a Record is skipped, so a stopped run can be started again.
import playwright from 'playwright';
import {existsSync, mkdirSync, writeFileSync} from 'node:fs';
import {parseArgs} from 'node:util';
import {join, resolve} from 'node:path';
import adapter from './drivers/windows.mjs';
import {launchOptions, browserLabel} from './drivers/desktop.mjs';
import {serve} from './serve.mjs';

const {values: v} = parseArgs({options: {
  browser: {type: 'string', default: 'chromium'}, channel: {type: 'string'}, pages: {type: 'string'}, tag: {type: 'string'},
  langs: {type: 'string', default: 'ko,ja,zh'}, out: {type: 'string', default: 'out/close'}, port: {type: 'string', default: '3021'},
  only: {type: 'string'}, delay: {type: 'string', default: '220'}, list: {type: 'boolean', default: false},
}});
if (!v.pages || !v.tag || !existsSync(join(v.pages, 'close.html'))) {
  console.error('usage: node harness/close-run.mjs --browser <chromium|firefox> [--channel chrome|msedge] --pages <dir with close.html> --tag CW');
  process.exit(2);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const label = browserLabel(v.browser, v.channel ?? '');
const DELAY = Number(v.delay);

// Word halves: first half (N composition updates), second half, commit.
const IMES = {ko: ['g k s', 'r m f', 'SP', 3], ja: ['n i h', 'o n', 'RET', 3], zh: ['n i', 'h a o', 'SP', 2]};
const METHODS = ['none', 'caretsame', 'caretstart', 'blur', 'node', 'undo'];
const scenes = [];
for (const lang of v.langs.split(',')) {
  const [a, b, c, n] = IMES[lang];
  for (let r = 1; r <= 2; r++) for (const m of METHODS)
    scenes.push({run: `${v.tag}-msime-${label}-${lang}-${m}-r${r}`, lang, mode: m, setup: 'after', inject: `${m},450,${n}`, steps: [a, 'W1500', b, c]});
}
const todo = scenes.filter((s) => !v.only || s.run.includes(v.only));
if (v.list) { for (const s of todo) console.log(`${s.run} | ${s.setup} | ${s.inject} | ${s.steps.join(' , ')}`); console.log(`${todo.length} scenes`); process.exit(0); }
const recDir = join(v.out, 'records');
mkdirSync(recDir, {recursive: true});
const server = await serve(resolve(v.pages), Number(v.port));
console.log(`close-run ${v.tag} ${label}: ${todo.length} scenes, pages ${resolve(v.pages)}, start ${new Date().toLocaleTimeString()}`);

async function runScene(sc) {
  const t0 = Date.now();
  const errs = [];
  let browser = null;
  try {
    await adapter.selectIme(sc.lang);
    browser = await playwright[v.browser].launch(launchOptions(adapter, v.browser, v.channel ?? ''));
    const page = await (await browser.newContext({viewport: null})).newPage();
    page.on('pageerror', (e) => { if (errs.length < 5) errs.push('pageerror ' + String(e).slice(0, 160)); });
    page.on('console', (m) => { if (m.type() === 'error' && errs.length < 5) errs.push(m.text().slice(0, 160)); });
    const setup = sc.setup === 'empty' ? '' : sc.setup;
    await page.goto(`http://127.0.0.1:${v.port}/close.html?setup=${setup}&m=${sc.inject}`, {waitUntil: 'load'});
    await page.waitForFunction(() => !!window.__zt, null, {timeout: 20000});
    await sleep(600);
    adapter.takeNotes?.();
    await adapter.click(page, '#ed'); // real OS click; the first click of a browser launch also selects and warms the IME
    await sleep(1000); // the page places its caret 450 ms after the click (SETUP_PLACED)
    errs.length = 0;
    await adapter.selectIme(sc.lang);
    await sleep(300);
    await page.evaluate(() => window.__zt.log.push({type: 'KEYS_START', now: Math.round(performance.now())}));
    for (const s of sc.steps) {
      if (/^W\d+$/.test(s)) { await sleep(Number(s.slice(1))); continue; }
      await adapter.sendKeys(s.split(' '), DELAY);
      await sleep(DELAY);
    }
    await sleep(2000);
    const fin = await page.evaluate(() => window.__zt.dump());
    const log = await page.evaluate(() => window.__zt.log);
    const placed = log.some((e) => e.type === 'SETUP_PLACED');
    const rec = {run: sc.run, bname: label, lang: sc.lang, mode: sc.mode, steps: sc.steps, env: {SETUP: setup, INJECT: sc.inject, IME: 'msime'},
      fin, errs, log, notes: adapter.takeNotes?.() ?? '', browserVersion: browser.version(), placed};
    writeFileSync(join(recDir, `${sc.run}.json`), JSON.stringify(rec, null, 1));
    const r1 = ` FIRED ${fin.fired} STARTS ${fin.starts} ENDS ${fin.ends}`;
    console.log(`[${sc.run}] FINAL ${fin.leaves || JSON.stringify(fin.paras)}${r1}${placed ? '' : ' NOPLACE'} ERRS ${errs.length} SECS ${Math.round((Date.now() - t0) / 1000)}`);
    return true;
  } catch (e) {
    console.log(`[${sc.run}] ERROR ${String((e && e.message) || e).split('\n')[0].slice(0, 300)}`);
    return false;
  } finally {
    try { if (browser) await browser.close(); } catch { /* already gone */ }
  }
}

let bad = 0, done = 0, failed = 0;
for (const sc of todo) {
  if (existsSync(join(recDir, `${sc.run}.json`))) continue;
  const ok = await runScene(sc);
  done++;
  if (ok) bad = 0; else { bad++; failed++; }
  if (bad >= 5) { console.log(`STOP: 5 scenes in a row failed at ${sc.run}`); break; }
}
server.close();
server.closeAllConnections?.();
console.log(`close-run ${v.tag} ${label} done: ran ${done}, failed ${failed}, end ${new Date().toLocaleTimeString()}`);
