import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {inflateRawSync} from 'node:zlib';
import {main, runId, recordFiles, zipBuffer} from '../tools/handback.mjs';

const sh = (cwd, ...a) => execFileSync('git', a, {cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']}).trim();
const ENV = {HANDBACK_HOST: 'Desk_Top.PC', HANDBACK_NOW: '2026-12-11T09:05:00'};
const ID = 'win-desk-top-pc-20261211-0905';

/** A bare remote with the branch fsm-scenes, and a clone of it. */
function repos() {
  const root = mkdtempSync(join(tmpdir(), 'handback-test-'));
  const bare = join(root, 'origin.git');
  const work = join(root, 'work');
  sh(root, 'init', '-q', '--bare', bare);
  sh(root, 'init', '-q', '-b', 'fsm-scenes', work);
  writeFileSync(join(work, 'a.txt'), 'a\n');
  sh(work, 'add', 'a.txt');
  sh(work, '-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-q', '-m', 'base');
  sh(work, 'remote', 'add', 'origin', bare);
  sh(work, 'push', '-q', 'origin', 'fsm-scenes');
  return {root, bare, work};
}

/** A records folder as run.mjs leaves it: Records of one browser label and the plan. */
function records(root, name, label, n, channel) {
  const dir = join(root, name);
  mkdirSync(dir, {recursive: true});
  for (let i = 1; i <= n; i++) {
    writeFileSync(join(dir, `fsm-empty-plain-ko-${label}-r${i}.json`), JSON.stringify({
      cell: {scen: 'fsm-empty-plain', lang: 'ko', os: 'windows', ime: 'x', browser: label}, rep: i,
      env: {browser: channel ? 'chromium' : label, ...(channel ? {channel} : {}), browserVersion: '131.0.1', lexicalCommit: 'abc123'},
    }));
  }
  writeFileSync(join(dir, 'planned-fsm.json'), JSON.stringify({planned: [], skipped: [], group: 'fsm', reps: n}));
  writeFileSync(join(root, `${name}.log`), 'console output\n');
  return [dir, join(root, `${name}.log`)];
}

test('handback: run id, record files', () => {
  assert.equal(runId('Desk_Top.PC', new Date(2026, 11, 11, 9, 5)), ID);
  assert.equal(runId('', new Date(2026, 0, 2, 23, 59)), 'win-pc-20260102-2359');
  assert.deepEqual(recordFiles(['a-r1.json', 'planned-fsm.json', 'x.log']), ['a-r1.json']);
});

test('handback: init, add per job (commit and push), finish; tree, commits and marker follow the contract', async () => {
  const {root, bare, work} = repos();
  try {
    const run = (...a) => main([...a, '--repo', work], ENV);
    await run('init', '--reps', '2', '--lexical-commit', '5657fc6', '--display-scale', '125');
    assert.equal(sh(work, 'rev-parse', '--abbrev-ref', 'HEAD'), `results/${ID}`);
    const envFile = join(work, 'results', ID, 'env.json');
    let e = JSON.parse(readFileSync(envFile, 'utf8'));
    assert.deepEqual(Object.keys(e).sort(), ['browsers', 'displayScale', 'finishedAt', 'groups', 'harnessCommit', 'imeVersions',
      'lexicalCommit', 'machine', 'reps', 'startedAt', 'windowsBuild']);
    assert.deepEqual([e.machine, e.displayScale, e.reps, e.groups, e.lexicalCommit, e.finishedAt, e.harnessCommit],
      ['Desk_Top.PC', 125, 2, ['fsm'], '5657fc6', null, sh(work, 'rev-parse', 'fsm-scenes')]);

    await run('check');
    // Before the first push: commit only.
    await run('add', 'windows-chromium', ...records(root, 'rec-chromium', 'chromium', 2), '--no-push');
    assert.equal(sh(bare, 'branch', '--list', 'results/*'), '');
    await run('push');
    await run('add', 'windows-chrome', ...records(root, 'rec-chrome', 'chrome', 3, 'chrome'));
    assert.equal(sh(bare, 'log', '-1', '--format=%s', `results/${ID}`), 'results: windows-chrome (3 records)');

    // Refusals: a wrong job name, the same job twice, Records of another browser, finish without SUMMARY.md.
    await assert.rejects(run('add', 'chrome', ...records(root, 'rec-x', 'chrome', 1)), /want windows-<browser>/);
    await assert.rejects(run('add', 'windows-chrome', ...records(root, 'rec-x', 'chrome', 1)), /added already/);
    await assert.rejects(run('add', 'windows-msedge', ...records(root, 'rec-x', 'chrome', 1)), /want only msedge/);
    await assert.rejects(run('finish'), /SUMMARY\.md first/);

    writeFileSync(join(work, 'results', ID, 'SUMMARY.md'), '# summary\n');
    await run('finish');
    const tree = sh(bare, 'ls-tree', '-r', '--name-only', `results/${ID}`, 'results/').split('\n');
    const p = `results/${ID}`;
    assert.deepEqual(tree, [
      `${p}/DONE`, `${p}/SUMMARY.md`, `${p}/console-windows-chrome.log`, `${p}/console-windows-chromium.log`, `${p}/env.json`,
      ...[1, 2, 3].map((i) => `${p}/records-windows-chrome/records/fsm-empty-plain-ko-chrome-r${i}.json`),
      `${p}/records-windows-chrome/records/planned-fsm.json`,
      ...[1, 2].map((i) => `${p}/records-windows-chromium/records/fsm-empty-plain-ko-chromium-r${i}.json`),
      `${p}/records-windows-chromium/records/planned-fsm.json`,
    ]);
    assert.deepEqual(sh(bare, 'log', '--format=%s', `fsm-scenes..results/${ID}`).split('\n'),
      ['results: DONE', 'results: summary', 'results: windows-chrome (3 records)', 'results: windows-chromium (2 records)']);
    // The marker is alone in the last commit, and empty.
    assert.equal(sh(bare, 'show', '--format=', '--name-only', `results/${ID}`), `${p}/DONE`);
    assert.equal(sh(bare, 'show', `results/${ID}:${p}/DONE`), '');
    e = JSON.parse(sh(bare, 'show', `results/${ID}:${p}/env.json`));
    assert.deepEqual(e.browsers, [{name: 'chromium', channel: null, version: '131.0.1'}, {name: 'chrome', channel: 'chrome', version: '131.0.1'}]);
    assert.equal(e.finishedAt, new Date(ENV.HANDBACK_NOW).toISOString());
    // Nothing else moved on the remote; a closed run takes no more jobs.
    assert.equal(sh(bare, 'rev-parse', 'fsm-scenes'), sh(work, 'rev-parse', 'fsm-scenes'));
    assert.deepEqual(sh(bare, 'branch', '--format=%(refname:short)').split('\n').sort(), ['fsm-scenes', `results/${ID}`]);
    await assert.rejects(run('add', 'windows-firefox', ...records(root, 'rec-ff', 'firefox', 1)), /already has the marker DONE/);

    // zip: the same tree.
    await run('zip', '--out', root);
    const z = readFileSync(join(root, `results-${ID}.zip`));
    const listed = execFileSync('unzip', ['-Z1', join(root, `results-${ID}.zip`)], {encoding: 'utf8'}).trim().split('\n').sort();
    assert.deepEqual(listed, [...tree].sort());
    assert.equal(execFileSync('unzip', ['-p', join(root, `results-${ID}.zip`), `${p}/SUMMARY.md`], {encoding: 'utf8'}), '# summary\n');
    assert.equal(z.readUInt32LE(0), 0x04034b50);
  } finally {
    rmSync(root, {recursive: true, force: true});
  }
});

test('handback: fail writes FAILED.md last; a failed push keeps the commit; not on a results branch', async () => {
  const {root, bare, work} = repos();
  try {
    const run = (...a) => main([...a, '--repo', work], ENV);
    await assert.rejects(run('add', 'windows-chromium', ...records(root, 'r0', 'chromium', 1)), /run "init" first/);
    await run('init');
    await assert.rejects(run('init'), /exists already/);
    await run('add', 'windows-firefox', ...records(root, 'rec-ff', 'firefox', 2));
    await assert.rejects(run('fail'), /usage/);
    // The remote is gone: the commit stays, the error says what to do.
    sh(work, 'remote', 'set-url', 'origin', join(root, 'nowhere.git'));
    await assert.rejects(run('fail', 'Chrome', 'did', 'not', 'start'), /push failed \(the commit is kept/);
    sh(work, 'remote', 'set-url', 'origin', bare);
    await run('push');
    const p = `results/${ID}`;
    assert.equal(sh(bare, 'show', '--format=%s', '--name-only', `results/${ID}`), `results: FAILED\n\n${p}/FAILED.md`);
    const md = sh(bare, 'show', `results/${ID}:${p}/FAILED.md`);
    assert.match(md, /Chrome did not start/);
    assert.match(md, /- windows-firefox: 2 records/);
    await assert.rejects(run('finish'), /already has the marker FAILED\.md/);
  } finally {
    rmSync(root, {recursive: true, force: true});
  }
});

test('handback: zipBuffer round trip', () => {
  const data = Buffer.from('한글 にほん\n'.repeat(50));
  const z = zipBuffer([{name: 'a/b.txt', data}]);
  const nameLen = z.readUInt16LE(26);
  const size = z.readUInt32LE(18);
  assert.equal(z.subarray(30, 30 + nameLen).toString(), 'a/b.txt');
  assert.deepEqual(inflateRawSync(z.subarray(30 + nameLen, 30 + nameLen + size)), data);
});
