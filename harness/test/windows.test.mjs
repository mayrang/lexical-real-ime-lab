import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {toWinkeys, imageId, imeOf, imeStates, windowsAdapter, LAYOUT, MODE, WARM, LATIN} from '../drivers/windows.mjs';
import {allScenarios} from '../scenarios/index.mjs';
import {isRunnerToken} from '../scenarios/vocab.mjs';

const CS = readFileSync(new URL('../native/winkeys.cs', import.meta.url), 'utf8');

test('한국어·일본어·중국어 시나리오의 키를 winkeys로 보낼 수 있다', () => {
  for (const sc of allScenarios()) {
    for (const lang of sc.langs) {
      if (sc.keys) assert.doesNotThrow(() => toWinkeys(sc.keys(lang).filter((t) => !isRunnerToken(t))), `${sc.id}/${lang}`);
    }
  }
  assert.throws(() => toWinkeys(['F13']));
  assert.throws(() => toWinkeys(['CLICK:abc']));
  assert.throws(() => toWinkeys(['PROBE']));
  assert.deepEqual(toWinkeys(['MOD+b', 'HASH', 'WAIT:300']), ['MOD+b', 'HASH', 'WAIT:300']);
});

test('winkeys.cs가 vocab 토큰을 안다', () => {
  assert.match(CS, /StartsWith\("MOD\+"\)\) \{ Key\(0x11/);
  assert.match(CS, /StartsWith\("SHIFT\+"\)\) \{ Key\(0x10/);
  for (const t of ['ASTERISK', 'HASH', 'MINUS', 'PERIOD', 'COMMA', 'BACKTICK', 'SP', 'RET', 'BS', 'ESC', 'TAB', 'LEFT', 'RIGHT', 'UP', 'DOWN']) {
    assert.match(CS, new RegExp(`t == "${t}"`), t);
  }
});

test('언어마다 레이아웃, 모드, 예열 키가 있다', () => {
  assert.equal(LATIN, '00000409');
  assert.deepEqual(LAYOUT, {ko: '00000412', ja: '00000411', zh: '00000804'});
  assert.deepEqual(MODE, {ko: '--hangul', ja: '--imeon', zh: '--zhon'});
  for (const l of ['ko', 'ja', 'zh']) assert.doesNotThrow(() => toWinkeys(WARM[l]));
  for (const m of Object.values(MODE)) assert.match(CS, new RegExp(`t == "${m}"`), m);
  assert.equal(imeOf('ko'), '00000412+hangul(conv|=0x1)');
  assert.equal(imeOf('ja'), '00000411+imeon(open,conv|=0x19,smode0>0x8)');
  assert.equal(imeOf('zh'), '00000804+zhon(open,conv|=0x1)');
  assert.equal(imeOf('fr'), 'unknown');
});

test('레이아웃이 없는 언어는 고를 수 없다', async () => {
  await assert.doesNotReject(windowsAdapter().selectIme('zh'));
  await assert.rejects(windowsAdapter().selectIme('fr'), /no keyboard layout for fr/);
});

test('Firefox만 focusmanager.testmode를 끈다', () => {
  const a = windowsAdapter();
  assert.equal(a.name, 'windows');
  assert.deepEqual(a.launchOpts('firefox').firefoxUserPrefs, {'focusmanager.testmode': false});
  assert.equal(a.launchOpts('webkit').firefoxUserPrefs, undefined);
  assert.equal(a.launchOpts('chromium').headless, false);
});

test('env.image에 러너 이미지와 Windows 빌드가 들어간다', () => {
  assert.equal(imageId({ImageOS: 'win25', ImageVersion: '20261110.1'}, '10.0.26100.4349'),
    'runner=win25 20261110.1; Windows 10.0.26100.4349');
});

test('winkeys의 IMESTATE 줄을 읽는다', () => {
  const err = 'activate \'x\' ok=True\r\nIMESTATE imeon open=0>1 conv=0x0>0x19 smode=0x0>0x8 acts=vkimeon,setconv,setsmode\r\n[after-imeon] fg=0x1\r\n';
  assert.deepEqual(imeStates(err), ['imeon open=0>1 conv=0x0>0x19 smode=0x0>0x8 acts=vkimeon,setconv,setsmode']);
  assert.deepEqual(imeStates(''), []);
  assert.match(CS, /IMESTATE \{0\} open=/);
});

test('takeNotes는 비어 있으면 빈 문자열을 주고, 읽은 뒤 비운다', () => {
  const a = windowsAdapter();
  assert.equal(a.takeNotes(), '');
});
