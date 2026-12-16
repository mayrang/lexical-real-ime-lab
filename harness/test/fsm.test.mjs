import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {scenariosFor, runsOn, planCells} from '../scenarios/index.mjs';
import {SETUPS, HALVES, ACTS, INJ_KINDS, shape, checkState, installExtra, pageState, clickPoint, inject} from '../scenarios/fsm.mjs';
import {installLogger, snapshot} from '../page/collect.js';
import {isRunnerToken} from '../scenarios/vocab.mjs';
import {channelError, browserLabel, launchOptions} from '../drivers/desktop.mjs';
import windows from '../drivers/windows.mjs';

const fsm = scenariosFor('fsm');
const ids = fsm.map((s) => s.id);
const by = (id) => fsm.find((s) => s.id === id);

test('fsm: the table has 81 scenarios, ids fsm-<setup>-<variant>; the first 66 are the first collection', () => {
  assert.equal(fsm.length, 81);
  assert.equal(new Set(ids).size, 81);
  // Data exists under the first 66 ids: later variants are added after them.
  assert.equal(ids.slice(0, 66).filter((i) => /-inj-/.test(i)).length, 0);
  assert.equal(ids[0], 'fsm-empty-plain');
  assert.equal(ids[65], 'fsm-after-end-boldclick-conv');
  assert.equal(SETUPS.length, 16);
  for (const s of fsm) assert.equal(s.id, `fsm-${s.fsm.setup}-${s.fsm.variant}`);
  assert.equal(ids.filter((i) => i.endsWith('-plain')).length, 16);
  assert.equal(ids.filter((i) => /^fsm-[a-z]+-mid-/.test(i)).length, 36);
  assert.equal(ids.filter((i) => /-end-bold(key|click)$/.test(i)).length, 10);
  assert.deepEqual(ids.filter((i) => i.endsWith('-conv')),
    ['fsm-empty-plain-conv', 'fsm-after-plain-conv', 'fsm-empty-end-boldclick-conv', 'fsm-after-end-boldclick-conv']);
});

test('fsm: keys are W1, interruption, W2, commit', () => {
  assert.deepEqual(by('fsm-empty-plain').keys('ko'), ['g', 'k', 's', 'r', 'm', 'f', 'SP']);
  assert.deepEqual(by('fsm-empty-plain').keys('ja'), ['n', 'i', 'h', 'o', 'n', 'RET']);
  assert.deepEqual(by('fsm-empty-plain').keys('zh'), ['n', 'i', 'h', 'a', 'o', 'SP']);
  assert.deepEqual(by('fsm-after-mid-boldkey').keys('ko'), ['g', 'k', 's', 'MOD+b', 'r', 'm', 'f', 'SP']);
  assert.deepEqual(by('fsm-list-mid-boldclick').keys('ja'), ['n', 'i', 'h', 'WAIT:300', 'ACT:boldclick', 'WAIT:300', 'o', 'n', 'RET']);
  assert.deepEqual(by('fsm-mid-mid-undo').keys('zh'), ['n', 'i', 'MOD+z', 'h', 'a', 'o', 'SP']);
  assert.deepEqual(by('fsm-heading-end-boldkey').keys('ko'), ['g', 'k', 's', 'r', 'm', 'f', 'MOD+b', 'SP']);
  assert.deepEqual(by('fsm-empty-end-boldclick-conv').keys('ja'),
    ['n', 'i', 'h', 'o', 'n', 'WAIT:300', 'ACT:boldclick', 'WAIT:300', 'SP', 'RET']);
  assert.equal(by('fsm-empty-plain-conv').word('ja'), HALVES.ja.word.conv);
  assert.deepEqual(by('fsm-empty-plain-conv').langs, ['ja']);
});

test('fsm: inject scenarios, 5 setups x fmt, none, dirty', () => {
  assert.deepEqual(INJ_KINDS, ['fmt', 'none', 'dirty']);
  const injIds = ids.slice(66);
  assert.deepEqual(injIds, INJ_KINDS.flatMap((k) => ['empty', 'after', 'mid', 'newpara', 'list'].map((s) => `fsm-${s}-inj-${k}`)));
  for (const id of injIds) {
    const s = by(id);
    assert.deepEqual(s.langs, ['ko', 'ja', 'zh']);
    assert.equal(s.fsm.commit, 'def');
    assert.equal(s.word('ko'), by('fsm-empty-plain').word('ko'));
  }
  assert.deepEqual(by('fsm-empty-inj-fmt').keys('ko'), ['g', 'k', 's', 'WAIT:450', 'ACT:injfmt', 'WAIT:300', 'r', 'm', 'f', 'SP']);
  assert.deepEqual(by('fsm-after-inj-none').keys('ja'), ['n', 'i', 'h', 'WAIT:450', 'ACT:injnone', 'WAIT:300', 'o', 'n', 'RET']);
  assert.deepEqual(by('fsm-list-inj-dirty').keys('zh'), ['n', 'i', 'WAIT:450', 'ACT:injdirty', 'WAIT:300', 'h', 'a', 'o', 'SP']);
});

test('fsm: every ACT token has an act; desktop only; no intent', () => {
  for (const s of fsm) {
    for (const l of s.langs) {
      for (const t of s.keys(l).filter((k) => /^ACT:/.test(k))) {
        assert.ok(isRunnerToken(t));
        assert.equal(typeof s.acts[t.slice(4)], 'function', `${s.id}: ${t}`);
      }
    }
    assert.equal(s.intent, undefined);
    assert.equal(typeof s.collect, 'function');
    assert.equal(runsOn(s, {os: 'android', browser: 'chrome'}), false);
    for (const os of ['linux', 'macos', 'windows']) assert.equal(runsOn(s, {os, browser: 'webkit'}), true);
  }
  assert.deepEqual(Object.keys(ACTS), ['boldclick', 'click', 'injfmt', 'injnone', 'injdirty']);
});

test('fsm: cells per job', () => {
  const n = (os, langs) => planCells(fsm, {os, browser: 'chromium', langs}).planned.length;
  assert.equal(n('linux', ['ko', 'ja', 'zh']), 235);
  assert.equal(n('macos', ['ko', 'ja', 'zh']), 235);
  assert.equal(n('windows', ['ko', 'ja']), 158);
});

test('fsm: shape and checkState', () => {
  const text = (t, format = 0) => ({type: 'text', text: t, format});
  const root = {type: 'root', children: [
    {type: 'paragraph', children: [text('ab'), text('cd', 1), {type: 'linebreak'}]},
    {type: 'list', listType: 'bullet', tag: 'ul', children: [{type: 'listitem', children: []}]},
    {type: 'heading', tag: 'h1', children: [{type: 'code-highlight', text: 'x', format: 0}]},
  ]};
  assert.equal(shape(root), 'root(paragraph("ab" "cd"/1 br) list:bullet(listitem()) heading:h1(code-highlight"x"))');
  const pt = (o) => ({nodeType: 'text', text: 'ab', offset: 2, path: [0, 0], ...o});
  const st = {root: {type: 'root', children: [{type: 'paragraph', children: [text('ab')]}]},
    selection: {anchor: pt(), focus: pt(), format: 0, collapsed: true}};
  const want = {shape: 'root(paragraph("ab"))', anchor: {text: 'ab', offset: 2}, format: 0};
  assert.equal(checkState(st, want), null);
  assert.match(checkState(st, {...want, shape: 'root(paragraph())'}), /^state root\(paragraph\("ab"\)\), want/);
  assert.match(checkState(st, {...want, anchor: {text: 'ab', offset: 0}}), /^anchor text"ab"@2\[0\.0\]/);
  assert.equal(checkState(st, {...want, anchor: [{text: 'zz', offset: 0}, {text: 'ab', offset: 2, path: [0, 0]}]}), null);
  assert.match(checkState(st, {...want, format: 1}), /selection format 0, want 1/);
  assert.match(checkState({...st, selection: {...st.selection, collapsed: false, focus: pt({offset: 0})}}, want), /not collapsed/);
  assert.match(checkState({...st, selection: null}, want), /no selection/);
});

test('fsm page side on the control: extra events do not change the compact trace; pageState; clickPoint', async () => {
  const b = await chromium.launch({headless: true});
  try {
    const page = await b.newPage();
    await page.setContent('<div id="ed" contenteditable style="width:300px;height:100px"></div>');
    await page.evaluate(installLogger, '#ed');
    await page.evaluate(installExtra, ['#ed', false]);
    await page.evaluate(installExtra, ['#ed', false]); // twice must not double the events
    await page.click('#ed');
    await page.keyboard.type('ab');
    const setup = await page.evaluate(pageState, ['#ed', false, {remember: true}]);
    assert.equal(setup.html, 'ab');
    assert.equal(setup.focusInEditor, true);
    await page.evaluate(() => { window.__log = []; });
    await page.keyboard.type('c');
    const p = await page.evaluate(clickPoint, '#ed');
    assert.equal(p.on, 'ab');
    await ACTS.click({page, target: 'control', sel: '#ed'});
    await ACTS.boldclick({page, target: 'control', sel: '#ed'});
    const snap = await page.evaluate(snapshot, ['#ed', false]);
    assert.equal(snap.trace, 'k:c bi:insertText(c)');
    assert.equal(snap.nKeydown, 1);
    // selectionchange is queued as a task: give it time (the test failed 4 of 5 times when this file ran alone).
    await page.waitForTimeout(100);
    const x = await page.evaluate(pageState, ['#ed', false, {events: true}]);
    assert.equal(x.setup.html, 'ab');
    assert.equal(x.final.html, 'abc');
    assert.deepEqual(x.final.selection, {anchor: '#text:abc', anchorOffset: 0, focus: '#text:abc', focusOffset: 0});
    const types = x.events.map((e) => e.t);
    for (const t of ['keydown', 'beforeinput', 'input', 'keyup', 'selectionchange', 'mousedown', 'mouseup', 'act']) assert.ok(types.includes(t), t);
    assert.equal(types.filter((t) => t === 'keyup').length, 1);
    // beforeinput carries its target ranges (container, child-index path from the editor, offsets); input does not.
    const bi = x.events.find((e) => e.t === 'beforeinput');
    assert.deepEqual(bi.rg, [{sc: '#text:ab', sp: [0], so: 2, ec: '#text:ab', ep: [0], eo: 2}]);
    assert.equal('rg' in x.events.find((e) => e.t === 'input'), false);
    assert.deepEqual(x.events.filter((e) => e.t === 'act').map((e) => [e.name, e.phase ?? (e.noop ? 'noop' : '')]),
      [['click', 'start'], ['click', 'end'], ['boldclick', 'noop']]);
  } finally {
    await b.close();
  }
});

test('fsm inject (page side): composing comes from the last composition event; fmt, dirty, none; control no-op', async () => {
  const b = await chromium.launch({headless: true});
  try {
    const page = await b.newPage();
    await page.setContent('<div id="ed" contenteditable style="width:300px;height:100px"></div>');
    await page.evaluate(installLogger, '#ed');
    // A stand-in for the playground editor: the command map, dispatchCommand and a discrete update.
    await page.evaluate(() => {
      const ed = document.querySelector('#ed');
      const node = {dirty: 0, markDirty() { this.dirty++; }};
      const cmds = new Map([[{type: 'OTHER_COMMAND'}, []], [{type: 'FORMAT_TEXT_COMMAND'}, []]]);
      window.__calls = [];
      ed.__lexicalEditor = {
        _commands: cmds, _compositionKey: null, node,
        dispatchCommand(c, p) { window.__calls.push([c.type, p]); return true; },
        getEditorState: () => ({_nodeMap: new Map([['7', node]])}),
        update(fn, o) { window.__calls.push(['update', o.discrete]); fn(); },
      };
    });
    const comp = (type, data) => page.evaluate(([t, d]) => {
      document.querySelector('#ed').dispatchEvent(new CompositionEvent(t, {data: d, bubbles: true}));
    }, [type, data]);

    // No composition event yet.
    let r = await page.evaluate(inject, ['#ed', true, 'none']);
    assert.deepEqual([r.composing, r.lastCompositionEvent, r.ran, r.noop], [false, null, false, true]);

    await comp('compositionstart', '');
    await comp('compositionupdate', 'に');
    await ACTS.injfmt({page, target: 'lexical', sel: '#ed'});
    r = await page.evaluate(() => window.__fsmInject);
    assert.deepEqual([r.kind, r.composing, r.lastCompositionEvent, r.ran, r.noop, r.handled], ['fmt', true, 'compositionupdate', true, false, true]);
    assert.equal(typeof r.sinceLastCompositionMs, 'number');
    assert.deepEqual(await page.evaluate(() => window.__calls), [['FORMAT_TEXT_COMMAND', 'bold']]);

    // dirty: nothing without a composition key, markDirty on its node with one.
    r = await page.evaluate(inject, ['#ed', true, 'dirty']);
    assert.deepEqual([r.ran, r.compositionKey, r.composing], [false, null, true]);
    await page.evaluate(() => { document.querySelector('#ed').__lexicalEditor._compositionKey = '7'; });
    r = await page.evaluate(inject, ['#ed', true, 'dirty']);
    assert.deepEqual([r.ran, r.compositionKey], [true, '7']);
    assert.equal(await page.evaluate(() => document.querySelector('#ed').__lexicalEditor.node.dirty), 1);

    // The control: every kind is a no-op, composing is still read.
    await page.evaluate(() => { window.__calls = []; });
    await ACTS.injfmt({page, target: 'control', sel: '#ed'});
    r = await page.evaluate(() => window.__fsmInject);
    assert.deepEqual([r.composing, r.ran, r.noop], [true, false, true]);
    assert.deepEqual(await page.evaluate(() => window.__calls), []);

    // After compositionend the browser does not compose.
    await comp('compositionend', 'に');
    r = await page.evaluate(inject, ['#ed', true, 'fmt']);
    assert.deepEqual([r.composing, r.lastCompositionEvent, r.ran], [false, 'compositionend', true]);

    // No FORMAT_TEXT_COMMAND (a production build): the act fails, so the Record gets a harness fault.
    await page.evaluate(() => { document.querySelector('#ed').__lexicalEditor._commands = new Map([[{}, []]]); });
    await assert.rejects(ACTS.injfmt({page, target: 'lexical', sel: '#ed'}), /inject fmt: no command with type FORMAT_TEXT_COMMAND/);

    // The Record: extra.inject, the act markers in the events, and the compact trace has only the logger's events.
    const x = await page.evaluate(pageState, ['#ed', false, {events: true}]);
    assert.equal(x.inject.kind, 'fmt');
    assert.match(x.inject.error, /no command/);
    assert.equal(x.events.filter((e) => e.t === 'act').length, 7);
    assert.equal((await page.evaluate(snapshot, ['#ed', false])).trace, 's: u:に e:に');
  } finally {
    await b.close();
  }
});

test('real browsers (--channel): launch options, cell label, plan, refusals', () => {
  assert.deepEqual(launchOptions(windows, 'chromium', ''), {headless: false});
  assert.deepEqual(launchOptions(windows, 'chromium', undefined), windows.launchOpts('chromium'));
  assert.deepEqual(launchOptions(windows, 'chromium', 'msedge'), {headless: false, channel: 'msedge'});
  assert.equal(browserLabel('chromium', ''), 'chromium');
  assert.equal(browserLabel('chromium', 'chrome'), 'chrome');
  assert.equal(channelError({os: 'windows', browser: 'chromium', channel: ''}), null);
  assert.equal(channelError({os: 'macos', browser: 'webkit'}), null);
  for (const channel of ['chrome', 'msedge', 'chrome-beta', 'msedge-dev']) {
    assert.equal(channelError({os: 'windows', browser: 'chromium', channel}), null);
    assert.equal(channelError({os: 'linux', browser: 'chromium', channel}), null);
  }
  assert.match(channelError({os: 'windows', browser: 'chromium', channel: 'safari'}), /unknown --channel/);
  assert.match(channelError({os: 'windows', browser: 'firefox', channel: 'chrome'}), /needs --browser chromium/);
  assert.match(channelError({os: 'macos', browser: 'chromium', channel: 'chrome'}), /not supported on macos/);
  assert.match(channelError({os: 'android', browser: 'chrome', channel: 'chrome'}), /needs --browser chromium/);
  // The plan carries the label; the scenario filters still see chromium.
  const real = planCells(fsm, {os: 'windows', browser: 'chromium', langs: ['ko', 'ja'], label: 'chrome'});
  const bundled = planCells(fsm, {os: 'windows', browser: 'chromium', langs: ['ko', 'ja']});
  assert.equal(real.planned.length, bundled.planned.length);
  assert.ok(real.planned.every((c) => c.browser === 'chrome'));
  assert.ok(bundled.planned.every((c) => c.browser === 'chromium'));
});
