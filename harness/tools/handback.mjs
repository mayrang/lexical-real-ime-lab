// Hand results of a local Windows run back to the Mac (see WINDOWS-LOCAL.md). Node only, no dependencies.
// A script on the Mac fetches and parses what this tool writes, so the layout below is a contract.
//
//   node harness/tools/handback.mjs init [--reps 3] [--groups fsm] [--lexical-commit <sha>] [--display-scale 125]
//   node harness/tools/handback.mjs add <job> <recordsDir> <logFile> [--no-push]
//   node harness/tools/handback.mjs report            (optional: the CI report step, over the jobs added so far)
//   node harness/tools/handback.mjs check             (git ls-remote and a push dry run)
//   node harness/tools/handback.mjs push              (push the commits made with --no-push)
//   node harness/tools/handback.mjs finish            (needs SUMMARY.md in the tree)
//   node harness/tools/handback.mjs fail <reason>
//   node harness/tools/handback.mjs zip [--out <dir>] (fallback when a push is impossible)
// Options for every subcommand: --repo <dir> (default: this checkout), --remote <name> (default: origin),
// --base <branch> (init only, default: fsm-scenes).
//
// Contract:
//   branch  results/win-<hostname, lower case>-<YYYYMMDD-HHMM, local time>, made from fsm-scenes. The run id is the
//           last path segment. The tool pushes only to a branch of this form, never with force, and deletes nothing.
//   tree    results/<run-id>/
//             env.json                        {machine, windowsBuild, displayScale, imeVersions, browsers:
//                                             [{name, channel, version}], harnessCommit, lexicalCommit, startedAt,
//                                             finishedAt, reps, groups}
//             records-<job>/records/*.json    as run.mjs wrote them (Records and planned-<group>.json)
//             console-<job>.log               stdout and stderr of the job
//             report/report.md, results.json  when `report` ran
//             SUMMARY.md                      written by the session (finish refuses without it)
//             DONE (empty) or FAILED.md       the marker, alone in the last commit
//   jobs    windows-chromium, windows-firefox, windows-webkit, windows-chrome, windows-msedge (windows-<browser label>)
//   commits `results: <job> (<n> records)` per job (n: Record files, the plans are not counted), then
//           `results: summary` and `results: DONE`, or `results: FAILED`.
//   zip     results-<run-id>.zip on the Desktop (or --out), with the same tree: entries results/<run-id>/...
import {execFileSync} from 'node:child_process';
import {copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync} from 'node:fs';
import {homedir, hostname, tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {crc32, deflateRawSync} from 'node:zlib';

const BRANCH_RE = /^results\/(win-[a-z0-9-]+-\d{8}-\d{4})$/;
const JOB_RE = /^windows-[a-z0-9-]+$/;

const pad = (n) => String(n).padStart(2, '0');

/** Run id: win-<hostname lower case, other characters as -> - <YYYYMMDD-HHMM local time>. */
export function runId(host, now) {
  const h = String(host).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'pc';
  const d = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;
  return `win-${h}-${d}`;
}

/** Record files of a records folder (the plans, planned-<group>.json, are not Records). @param {string[]} names */
export const recordFiles = (names) => names.filter((f) => f.endsWith('.json') && !/^planned-.*\.json$/.test(f));

/**
 * A zip archive (deflate) of files, with the standard library only.
 * @param {{name: string, data: Buffer}[]} files name: forward slashes @returns {Buffer}
 */
export function zipBuffer(files) {
  const local = [];
  const central = [];
  let offset = 0;
  for (const f of files) {
    const name = Buffer.from(f.name, 'utf8');
    const body = deflateRawSync(f.data);
    const head = Buffer.alloc(30);
    head.writeUInt32LE(0x04034b50, 0);
    head.writeUInt16LE(20, 4); // version needed
    head.writeUInt16LE(0x0800, 6); // UTF-8 names
    head.writeUInt16LE(8, 8); // deflate
    head.writeUInt32LE(0x00210000, 10); // DOS time 0, date 1980-01-01
    head.writeUInt32LE(crc32(f.data) >>> 0, 14);
    head.writeUInt32LE(body.length, 18);
    head.writeUInt32LE(f.data.length, 22);
    head.writeUInt16LE(name.length, 26);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0);
    cen.writeUInt16LE(20, 4);
    head.copy(cen, 6, 4, 30); // version needed .. extra length
    cen.writeUInt32LE(offset, 42);
    local.push(head, name, body);
    central.push(cen, name);
    offset += 30 + name.length + body.length;
  }
  const cd = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(cd.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...local, cd, end]);
}

function walk(dir, prefix = '') {
  const out = [];
  for (const n of readdirSync(dir).sort()) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) out.push(...walk(p, `${prefix}${n}/`));
    else out.push(`${prefix}${n}`);
  }
  return out;
}

class Fail extends Error {}

function parse(argv) {
  const opts = {};
  const args = [];
  for (let i = 0; i < argv.length; i++) {
    const m = /^--([a-z-]+)$/.exec(argv[i]);
    if (!m) args.push(argv[i]);
    else if (m[1] === 'no-push') opts.noPush = true;
    else opts[m[1]] = argv[++i];
  }
  return {cmd: args[0], args: args.slice(1), opts};
}

/** Display scale in percent on Windows (the DPI the desktop applied), or null. */
function displayScale() {
  if (process.platform !== 'win32') return null;
  try {
    const out = execFileSync('reg', ['query', 'HKCU\\Control Panel\\Desktop\\WindowMetrics', '/v', 'AppliedDPI'],
      {encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']});
    const m = /AppliedDPI\s+REG_DWORD\s+0x([0-9a-f]+)/i.exec(out);
    return m ? Math.round((parseInt(m[1], 16) / 96) * 100) : null;
  } catch {
    return null;
  }
}

async function windowsFacts() {
  if (process.platform !== 'win32') return {windowsBuild: null, imeVersions: {}};
  const w = await import('../drivers/windows.mjs');
  return {windowsBuild: w.winBuild(), imeVersions: {ko: w.imeVersionOf('ko'), ja: w.imeVersionOf('ja')}};
}

export async function main(argv, env = process.env) {
  const {cmd, args, opts} = parse(argv);
  const repo = resolve(opts.repo ?? fileURLToPath(new URL('../..', import.meta.url)));
  const remote = opts.remote ?? 'origin';
  const say = (s) => console.log(s);

  const git = (a, o = {}) => execFileSync('git', a, {cwd: repo, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...o}).trim();
  const tryGit = (a) => {
    try { return git(a); } catch { return null; }
  };
  // A PC without a git identity: these commits get a neutral one. The user's git config is not changed.
  const ident = () => (tryGit(['config', 'user.email']) ? [] : ['-c', 'user.name=handback', '-c', 'user.email=handback@localhost']);
  const commit = (paths, message) => {
    // -f: a user-level ignore file must not drop Records.
    git(['add', '-f', '--', ...paths]);
    if (!tryGit(['diff', '--cached', '--name-only'])) throw new Fail(`nothing to commit for "${message}"`);
    git([...ident(), 'commit', '-q', '-m', message, '--', ...paths]);
  };
  /** The results branch that is checked out: {branch, id, rel (results/<id>), dir}. */
  const current = () => {
    const branch = git(['rev-parse', '--abbrev-ref', 'HEAD']);
    const m = BRANCH_RE.exec(branch);
    if (!m) throw new Fail(`the checked-out branch is ${branch}, not a results/win-... branch: run "init" first`);
    const rel = `results/${m[1]}`;
    return {branch, id: m[1], rel, dir: join(repo, 'results', m[1])};
  };
  const push = (branch) => {
    if (!BRANCH_RE.test(branch)) throw new Fail(`refusing to push ${branch}`);
    try {
      git(['push', '-u', remote, `${branch}:${branch}`]);
    } catch (e) {
      throw new Fail(`push failed (the commit is kept; fix the credentials and run "push", or run "zip"): ${String(e.stderr || e.message).trim().split('\n').slice(-2).join(' / ')}`);
    }
    say(`pushed ${branch} to ${remote}`);
  };
  const readEnv = (c) => JSON.parse(readFileSync(join(c.dir, 'env.json'), 'utf8'));
  const writeEnv = (c, e) => writeFileSync(join(c.dir, 'env.json'), `${JSON.stringify(e, null, 1)}\n`);
  const jobsOf = (c) => readdirSync(c.dir).filter((n) => n.startsWith('records-')).sort().map((n) => {
    const d = join(c.dir, n, 'records');
    return {job: n.slice(8), records: existsSync(d) ? recordFiles(readdirSync(d)).length : 0};
  });
  const marker = (c) => ['DONE', 'FAILED.md'].find((f) => existsSync(join(c.dir, f)));
  const open = () => {
    const c = current();
    const m = marker(c);
    if (m) throw new Fail(`${c.rel} already has the marker ${m}: this run is closed`);
    return c;
  };

  if (cmd === 'init') {
    const base = opts.base ?? 'fsm-scenes';
    const now = env.HANDBACK_NOW ? new Date(env.HANDBACK_NOW) : new Date();
    const id = runId(env.HANDBACK_HOST ?? hostname(), now);
    const branch = `results/${id}`;
    const head = tryGit(['rev-parse', '--verify', '-q', `${base}^{commit}`]);
    if (!head) throw new Fail(`no branch ${base} in ${repo}`);
    if (tryGit(['rev-parse', '--verify', '-q', `refs/heads/${branch}`])) throw new Fail(`branch ${branch} exists already (wait a minute, or go on with it)`);
    git(['checkout', '-q', '-b', branch, base]);
    const dir = join(repo, 'results', id);
    mkdirSync(dir, {recursive: true});
    const reps = Number(opts.reps ?? 3);
    const scale = opts['display-scale'] !== undefined ? Number(opts['display-scale']) : displayScale();
    writeFileSync(join(dir, 'env.json'), `${JSON.stringify({
      machine: env.HANDBACK_HOST ?? hostname(), ...(await windowsFacts()), displayScale: scale, browsers: [],
      harnessCommit: head, lexicalCommit: opts['lexical-commit'] ?? null,
      startedAt: now.toISOString(), finishedAt: null, reps, groups: String(opts.groups ?? 'fsm').split(',').filter(Boolean),
    }, null, 1)}\n`);
    say(`branch ${branch}\ntree results/${id}/ (env.json written, not committed yet: the first "add" commits it)`);
    return;
  }

  if (cmd === 'add') {
    const [job, recordsDir, logFile] = args;
    if (!job || !recordsDir || !logFile) throw new Fail('usage: handback.mjs add <job> <recordsDir> <logFile> [--no-push]');
    if (!JOB_RE.test(job)) throw new Fail(`job ${JSON.stringify(job)}: want windows-<browser>, e.g. windows-chromium, windows-chrome, windows-msedge, windows-firefox`);
    const c = open();
    const src = resolve(recordsDir);
    const log = resolve(logFile);
    if (!existsSync(src) || !statSync(src).isDirectory()) throw new Fail(`no records folder ${src}`);
    if (!existsSync(log)) throw new Fail(`no log file ${log}`);
    const names = readdirSync(src).filter((f) => f.endsWith('.json')).sort();
    const recs = recordFiles(names);
    if (recs.length === 0) throw new Fail(`no Record files in ${src}`);
    const dest = join(c.dir, `records-${job}`, 'records');
    if (existsSync(dest)) throw new Fail(`job ${job} was added already`);
    // The Records of one job carry one browser label, and the job is named after it.
    const e = readEnv(c);
    const labels = new Set();
    let seen = null;
    for (const f of recs) {
      let r;
      try { r = JSON.parse(readFileSync(join(src, f), 'utf8')); } catch { continue; }
      if (r?.cell?.browser) labels.add(r.cell.browser);
      if (!seen && r?.env?.browserVersion && r.env.browserVersion !== 'unknown') seen = r.env;
      if (!e.lexicalCommit && r?.env?.lexicalCommit && r.env.lexicalCommit !== 'unknown') e.lexicalCommit = r.env.lexicalCommit;
    }
    const want = job.slice('windows-'.length);
    if (labels.size !== 1 || !labels.has(want)) {
      throw new Fail(`job ${job}: the Records in ${src} are of browser ${[...labels].join(', ') || '?'}, want only ${want} (one --out folder per job)`);
    }
    mkdirSync(dest, {recursive: true});
    for (const f of names) copyFileSync(join(src, f), join(dest, f));
    copyFileSync(log, join(c.dir, `console-${job}.log`));
    e.browsers = [...(e.browsers ?? []).filter((b) => b.name !== want),
      {name: want, channel: seen?.channel ?? null, version: seen?.browserVersion ?? 'unknown'}];
    writeEnv(c, e);
    commit([`${c.rel}/env.json`, `${c.rel}/records-${job}`, `${c.rel}/console-${job}.log`], `results: ${job} (${recs.length} records)`);
    say(`committed results: ${job} (${recs.length} records)`);
    if (!opts.noPush) push(c.branch);
    return;
  }

  if (cmd === 'report') {
    // As the workflow's report job: every Record and plan as <job>-<file> in one folder, then core/report.mjs.
    const c = open();
    const e = readEnv(c);
    const jobs = jobsOf(c);
    if (jobs.length === 0) throw new Fail('no job added yet');
    const all = mkdtempSync(join(tmpdir(), 'handback-'));
    try {
      for (const {job} of jobs) {
        const d = join(c.dir, `records-${job}`, 'records');
        for (const f of readdirSync(d).filter((x) => x.endsWith('.json'))) copyFileSync(join(d, f), join(all, `${job}-${f}`));
      }
      const expect = jobs.flatMap(({job}) => e.groups.map((g) => `${job}-planned-${g}.json`)).join(',');
      execFileSync(process.execPath, [fileURLToPath(new URL('../core/report.mjs', import.meta.url)), all, join(c.dir, 'report'),
        '--reps', String(e.reps), '--expect', expect], {stdio: 'inherit'});
    } finally {
      rmSync(all, {recursive: true, force: true});
    }
    commit([`${c.rel}/report`], 'results: report');
    say('committed results: report');
    if (!opts.noPush) push(c.branch);
    return;
  }

  if (cmd === 'check') {
    const c = current();
    try {
      git(['ls-remote', '--heads', remote]);
      say(`ls-remote ${remote}: ok`);
      git(['push', '--dry-run', remote, `${c.branch}:${c.branch}`]);
      say(`push --dry-run ${c.branch}: ok`);
    } catch (e) {
      throw new Fail(`no push access to ${remote}: ${String(e.stderr || e.message).trim().split('\n').slice(-2).join(' / ')}`);
    }
    return;
  }

  if (cmd === 'push') {
    push(current().branch);
    return;
  }

  if (cmd === 'finish' || cmd === 'fail') {
    const c = open();
    const e = readEnv(c);
    e.finishedAt = (env.HANDBACK_NOW ? new Date(env.HANDBACK_NOW) : new Date()).toISOString();
    writeEnv(c, e);
    const jobs = jobsOf(c);
    if (cmd === 'finish') {
      if (jobs.length === 0) throw new Fail('no job added: use "fail <reason>"');
      if (!existsSync(join(c.dir, 'SUMMARY.md'))) throw new Fail(`write ${c.rel}/SUMMARY.md first`);
    }
    const reason = args.join(' ').trim();
    if (cmd === 'fail' && !reason) throw new Fail('usage: handback.mjs fail <reason>');
    // Everything else first, so the marker is alone in the last commit.
    git(['add', '-f', '--', c.rel]);
    if (tryGit(['diff', '--cached', '--name-only'])) git([...ident(), 'commit', '-q', '-m', 'results: summary', '--', c.rel]);
    const name = cmd === 'finish' ? 'DONE' : 'FAILED.md';
    writeFileSync(join(c.dir, name), cmd === 'finish' ? '' : `# FAILED\n\n${reason}\n\nJobs added before the stop:\n\n${
      jobs.map((j) => `- ${j.job}: ${j.records} records`).join('\n') || '- none'}\n`);
    commit([`${c.rel}/${name}`], cmd === 'finish' ? 'results: DONE' : 'results: FAILED');
    say(`committed results: ${cmd === 'finish' ? 'DONE' : 'FAILED'}`);
    if (!opts.noPush) push(c.branch);
    return;
  }

  if (cmd === 'zip') {
    const c = current();
    const desktop = join(homedir(), 'Desktop');
    const outDir = resolve(opts.out ?? (existsSync(desktop) ? desktop : homedir()));
    const files = walk(c.dir).map((f) => ({name: `${c.rel}/${f}`, data: readFileSync(join(c.dir, f))}));
    const file = join(outDir, `results-${c.id}.zip`);
    writeFileSync(file, zipBuffer(files));
    say(`wrote ${file} (${files.length} files)${marker(c) ? '' : '; no marker yet: run "finish --no-push" or "fail <reason> --no-push" first'}`);
    return;
  }

  throw new Fail('usage: handback.mjs <init|add|report|check|push|finish|fail|zip> ... (see the head of harness/tools/handback.mjs)');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  main(process.argv.slice(2)).catch((e) => {
    console.error(e instanceof Fail ? `handback: ${e.message}` : e);
    process.exit(1);
  });
}
