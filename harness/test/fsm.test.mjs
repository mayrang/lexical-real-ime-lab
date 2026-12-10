import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {scenariosFor, runsOn, planCells} from '../scenarios/index.mjs';
import {SETUPS, HALVES, ACTS, shape, checkState, installExtra, pageState, clickPoint} from '../scenarios/fsm.mjs';
import {installLogger, snapshot} from '../page/collect.js';
import {isRunnerToken} from '../scenarios/vocab.mjs';

const fsm = scenariosFor('fsm');
const ids = fsm.map((s) => s.id);
const by = (id) => fsm.find((s) => s.id === id);

test('fsm: the table has 66 scenarios, ids fsm-<setup>-<variant>', () => {
  assert.equal(fsm.length, 66);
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
  assert.deepEqual(Object.keys(ACTS), ['boldclick', 'click']);
});

test('fsm: cells per job', () => {
  const n = (os, langs) => planCells(fsm, {os, browser: 'chromium', langs}).planned.length;
  assert.equal(n('linux', ['ko', 'ja', 'zh']), 190);
  assert.equal(n('macos', ['ko', 'ja', 'zh']), 190);
  assert.equal(n('windows', ['ko', 'ja']), 128);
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
    const x = await page.evaluate(pageState, ['#ed', false, {events: true}]);
    assert.equal(x.setup.html, 'ab');
    assert.equal(x.final.html, 'abc');
    assert.deepEqual(x.final.selection, {anchor: '#text:abc', anchorOffset: 0, focus: '#text:abc', focusOffset: 0});
    const types = x.events.map((e) => e.t);
    for (const t of ['keydown', 'beforeinput', 'input', 'keyup', 'selectionchange', 'mousedown', 'mouseup', 'act']) assert.ok(types.includes(t), t);
    assert.equal(types.filter((t) => t === 'keyup').length, 1);
    assert.deepEqual(x.events.filter((e) => e.t === 'act').map((e) => [e.name, e.phase ?? (e.noop ? 'noop' : '')]),
      [['click', 'start'], ['click', 'end'], ['boldclick', 'noop']]);
  } finally {
    await b.close();
  }
});
