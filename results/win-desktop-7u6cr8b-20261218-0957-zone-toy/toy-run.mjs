// Zone-toy scenes on Windows with the real IME (2026-12-18). Copy this file into the harness clone as
// harness/toy-run.mjs. It uses the harness's own Windows key driver (drivers/windows.mjs + native/winkeys.exe) and
// static server, and drives the small "zone toy" editor pages instead of the Lexical playground.
//
// usage (from the harness repo root):
//   node harness/toy-run.mjs --browser <chromium|firefox> [--channel chrome|msedge] --pages <dir> --tag <WT|WO>
//        [--langs ko,ja,zh] [--out out/toy] [--port 3021] [--only <substring>] [--modes toy,ctl] [--delay 220]
// One Record per scene: <out>/records/<tag>-msime-<browser>-<lang>-<setup>-<variant>-<toy|ctl>-r1.json
//   {run, bname, lang, mode, steps, env, fin, errs, log, notes}   (same shape as the Linux zone-toy records)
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
  langs: {type: 'string', default: 'ko,ja,zh'}, out: {type: 'string', default: 'out/toy'}, port: {type: 'string', default: '3021'},
  only: {type: 'string'}, modes: {type: 'string', default: 'toy,ctl'}, delay: {type: 'string', default: '220'}, list: {type: 'boolean', default: false},
}});
if (!v.pages || !v.tag || !existsSync(join(v.pages, 'zone.html'))) {
  console.error('usage: node harness/toy-run.mjs --browser <chromium|firefox> [--channel chrome|msedge] --pages <dir with zone.html> --tag <WT|WO>');
  process.exit(2);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const label = browserLabel(v.browser, v.channel ?? '');
const DELAY = Number(v.delay);

// Word halves (as the harness fsm group and the Linux zone-toy runs): W1, W2, commit.
const IMES = {ko: ['g k s', 'r m f', 'SP'], ja: ['n i h', 'o n', 'RET'], zh: ['n i', 'h a o', 'SP']};
// A step is a key-token string, 'W<ms>' (wait) or 'BOLDCLICK' (Playwright click on the toy's Bold button).
const V = {
  plain: (a, b, c) => [a, b, c],
  'mid-boldkey': (a, b, c) => [a, 'MOD+b', 'W400', b, c],
  'mid-boldclick': (a, b, c) => [a, 'BOLDCLICK', 'W400', b, c],
  'end-boldkey': (a, b, c) => [a, b, 'MOD+b', 'W400', c],
  armed: (a, b, c) => ['MOD+b', 'W300', a, b, c],
  'mid-bs': (a, b, c) => [a, 'BS', b, c],
  inj: (a, b, c) => [a, 'W1300', b, c],
};
// [setup, variant, inject kind] — the Linux list without mid-click.
const FULL = [
  ...['empty', 'after', 'mid', 'newpara', 'boldin', 'boldedge', 'link', 'linkbefore', 'linebreak'].map((s) => [s, 'plain']),
  ['after', 'mid-boldkey'], ['boldin', 'mid-boldkey'], ['after', 'mid-boldclick'], ['after', 'end-boldkey'],
  ...['empty', 'after', 'mid', 'boldin', 'link'].map((s) => [s, 'armed']),
  ['after', 'mid-bs'],
  ['after', 'inj', 'none'], ['mid', 'inj', 'none'],
  ['after', 'inj', 'remote-before'], ['after', 'inj', 'remote-after'], ['after', 'inj', 'remote-sibling'], ['after', 'inj', 'remote-other'], ['mid', 'inj', 'remote-before'],
];
const modes = v.modes.split(',');
const scenes = [];
for (const lang of v.langs.split(',')) {
  const [a, b, c] = IMES[lang];
  for (const [setup, variant, kind] of FULL) {
    if (variant === 'inj' && lang === 'zh') continue;
    const name = `${v.tag}-msime-${label}-${lang}-${setup}-${variant === 'inj' ? 'inj-' + kind : variant}`;
    const steps = V[variant](a, b, c);
    // control: not for an inject kind other than none (the inj-none control serves them)
    if (modes.includes('ctl') && !(variant === 'inj' && kind !== 'none')) scenes.push({run: `${name}-ctl-r1`, lang, mode: 'ctl', setup, inject: '', steps});
    // toy: inj-none is the plain scene with a wait, not run
    if (modes.includes('toy') && !(variant === 'inj' && kind === 'none')) scenes.push({run: `${name}-toy-r1`, lang, mode: 'toy', setup, inject: kind && kind !== 'none' ? kind : '', steps});
  }
}
const todo = scenes.filter((s) => !v.only || s.run.includes(v.only));
if (v.list) { for (const s of todo) console.log(`${s.run} | ${s.setup} | ${s.inject} | ${s.steps.join(' , ')}`); console.log(`${todo.length} scenes`); process.exit(0); }
const recDir = join(v.out, 'records');
mkdirSync(recDir, {recursive: true});
const server = await serve(resolve(v.pages), Number(v.port));
console.log(`toy-run ${v.tag} ${label}: ${todo.length} scenes, pages ${resolve(v.pages)}, start ${new Date().toLocaleTimeString()}`);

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
    await page.goto(`http://127.0.0.1:${v.port}/zone.html?setup=${setup}&inject=${sc.inject}&ctl=${sc.mode === 'ctl' ? 1 : ''}`, {waitUntil: 'load'});
    await page.waitForFunction(() => !!window.__zt, null, {timeout: 20000});
    await sleep(600);
    adapter.takeNotes?.();
    await adapter.click(page, '#ed'); // real OS click; the first click of a browser launch also selects and warms the IME
    await sleep(1000); // the toy places its caret 450 ms after the click (SETUP_PLACED)
    errs.length = 0;
    await adapter.selectIme(sc.lang);
    await sleep(300);
    await page.evaluate(() => window.__zt.log.push({type: 'KEYS_START', now: Math.round(performance.now())}));
    for (const s of sc.steps) {
      if (/^W\d+$/.test(s)) { await sleep(Number(s.slice(1))); continue; }
      if (s === 'BOLDCLICK') await page.click('#btn');
      else await adapter.sendKeys(s.split(' '), DELAY);
      await sleep(DELAY);
    }
    await sleep(2000);
    const fin = await page.evaluate(() => window.__zt.dump());
    const log = await page.evaluate(() => window.__zt.log);
    const placed = log.some((e) => e.type === 'SETUP_PLACED');
    const rec = {run: sc.run, bname: label, lang: sc.lang, mode: sc.mode, steps: sc.steps, env: {SETUP: setup, INJECT: sc.inject, IME: 'msime'},
      fin, errs, log, notes: adapter.takeNotes?.() ?? '', browserVersion: browser.version(), placed};
    writeFileSync(join(recDir, `${sc.run}.json`), JSON.stringify(rec, null, 1));
    const r1 = fin.stats ? ` R1 ${fin.stats.zoneWrites}/${fin.stats.selWrites}` : '';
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
console.log(`toy-run ${v.tag} ${label} done: ran ${done}, failed ${failed}, end ${new Date().toLocaleTimeString()}`);
