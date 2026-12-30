// 2026-12-31 (records 269): a survey on the control page (no editor). At a compositionend that has data, the page writes the
// line again, at a chosen time, and the next word shows where the next input goes. Windows has no record of these scenes.
// The Lexical side does nothing (the scene runs there as a plain "two words" scene). The harness's own verdict is not used:
// the Mac reads control.extra.events (the RD_* lines) and control.extra.final.
//   rd = <what>.<when>.<then>
//   what: swap (a new <p>, "ab..." -> "milk...", the caret 2 to the right) | shrink1 (a new <p> without the first letter) | tail (a new <p> with "zz" at the end)
//   when: sync (inside compositionend) | micro | task | t<ms> | hold<ms> (after <ms>, default 30; if a composition is open then, after that composition ends) | beforeinput (inside the next beforeinput that is not insertCompositionText, or after 300 ms)
//   then: sel (the caret is put at the line offset) | nosel
//   none: nothing is written; the RD_CE and RD_CS lines are still logged.
//   n = the composition end (with data) at which the page acts: 1, or 2 for Korean (each syllable is its own composition)
import {SCENARIOS as FSM} from './fsm.mjs';
import {toks} from './vocab.mjs';

/** Runs in the page (self-contained). Only DOM calls on the editor element; no network, no storage. @param {[string, boolean, string, number]} arg [editor selector, isLexical, rd, n] */
export function installRd([sel, isLexical, rd, rdn]) {
  const say = (t, o = {}) => { (window.__log ??= []).push({t, ts: performance.now(), ...o}); };
  // The runner empties window.__log after the setup, just before the keys: the two marker lines are written at the first keydown.
  const late = (t, o) => document.addEventListener('keydown', () => say(t, o), {capture: true, once: true});
  if (isLexical) { late('RD_NOOP', {rd}); return 'noop'; }
  const ed = document.querySelector(sel);
  if (!ed) { say('RD_ERR', {msg: 'no editor element'}); return 'error'; }
  const gs = () => document.getSelection();
  const t = () => ed.innerText.replace(/\n/g, '/');
  const texts = () => { const w = document.createTreeWalker(ed, NodeFilter.SHOW_TEXT), r = []; let n; while ((n = w.nextNode())) r.push(n); return r; };
  const off = () => { const s = gs(), p = ed.querySelector('p'); if (!s.rangeCount || !p || !p.contains(s.focusNode)) return -1; const r = document.createRange(); r.selectNodeContents(p); r.setEnd(s.focusNode, s.focusOffset); return r.toString().length; };
  const put = (o) => { const n = texts()[0]; if (!n || o < 0) return; const k = Math.min(o, n.length); gs().setBaseAndExtent(n, k, n, k); };
  // The same shape as the page of the other devices: the text is in one <p>, the caret at its end.
  { const txt = ed.textContent, p = document.createElement('p'), n = document.createTextNode(txt); p.appendChild(n); ed.replaceChildren(p); gs().setBaseAndExtent(n, txt.length, n, txt.length); }
  const [what, when, then] = rd.split('.');
  let open = false, n = 0, dn = 0, pend = 0;
  const once = new Set();
  const run = (id) => {
    const p = ed.querySelector('p'), T = texts(), was = open; let o = off();
    if (!once.has(id)) return say('RD_SKIP', {id, why: 'done once', text: t()});
    if (!p || !T.length) return say('RD_SKIP', {id, why: 'no <p> or no text', text: t()});
    once.delete(id);
    const np = document.createElement('p');
    if (what === 'shrink1') { np.appendChild(document.createTextNode(p.textContent.slice(1))); if (o >= 0) o = Math.max(0, o - 1); }
    else if (what === 'tail') np.appendChild(document.createTextNode(p.textContent + 'zz'));
    else { np.appendChild(document.createTextNode('milk' + p.textContent.slice(2))); if (o >= 0) o += 2; }
    p.replaceWith(np);
    const mid = off();
    if (then === 'sel') put(o);
    say('RD', {id, rd, text: t(), before: o, mid, off: off(), openAtRun: was, focus: document.activeElement === ed});
  };
  const tryRun = (id) => { if (!once.has(id)) return; if (open) { pend = id; say('RD_HOLD', {id, text: t()}); return; } run(id); };
  document.addEventListener('compositionstart', () => { open = true; say('RD_CS', {off: off(), text: t(), n}); }, true);
  document.addEventListener('compositionend', (e) => {
    open = false;
    if (e.target !== ed && !ed.contains(e.target)) return;
    const id = ++n;
    if (e.data && ++dn === rdn) once.add(id);
    say('RD_CE', {id, data: e.data, off: off(), text: t()});
    if (rd === 'none') return;
    const hd = /^hold\d*$/.test(when) ? +(when.slice(4) || 30) : 0;
    if (pend) { const pid = pend; pend = 0; setTimeout(() => tryRun(pid), hd); }
    if (!once.has(id)) return;
    if (hd) setTimeout(() => tryRun(id), hd);
    else if (when === 'beforeinput') {
      let did = false;
      const go = () => { if (did) return; did = true; document.removeEventListener('beforeinput', on1, true); run(id); };
      const on1 = (ev) => { if (ev.inputType !== 'insertCompositionText') go(); };
      document.addEventListener('beforeinput', on1, true); setTimeout(go, 300);
    } else if (/^t\d+$/.test(when)) setTimeout(() => run(id), +when.slice(1));
    else if (when === 'micro') queueMicrotask(() => run(id));
    else if (when === 'task') setTimeout(() => run(id), 0);
    else run(id);
  }, true);
  window.addEventListener('error', (e) => say('RD_ERR', {msg: String(e.message).slice(0, 200)}));
  late('RD_READY', {rd, rdn, text: t(), off: off(), html: ed.innerHTML.slice(0, 80)});   // the state right after the install
  return 'ready';
}

const WORDS = {ko: 'g k s r m f SP WAIT:500 s k f k SP', ja: 'n i h o n RET WAIT:500 k a RET', zh: 'n i h a o SP WAIT:500 m a SP'};
const KINDS = ['none', 'swap.sync.sel', 'swap.micro.sel', 'swap.task.sel', 'swap.t20.sel', 'swap.hold.sel', 'swap.hold100.sel', 'swap.sync.nosel', 'swap.beforeinput.sel', 'shrink1.sync.sel', 'tail.sync.sel'];
const base = FSM.find((s) => s.id === 'fsm-after-plain');
const mk = (rd, n, langs) => ({
  ...base,
  group: 'more3',
  id: `more3-${rd.replaceAll('.', '-')}${n > 1 ? `-n${n}` : ''}`,
  langs,
  setup: async (c) => {
    await base.setup(c);
    const r = await c.page.evaluate(installRd, [c.sel, c.target === 'lexical', rd, n]);
    if (r === 'error') throw new Error('more3: the control page has no editor element');
  },
  keys: (lang) => toks(WORDS[lang]),
  word: () => '',
});
export const SCENARIOS = [
  ...KINDS.map((rd) => mk(rd, 1, ['ko', 'ja', 'zh'])),
  ...['swap.sync.sel', 'swap.t20.sel', 'swap.beforeinput.sel'].map((rd) => mk(rd, 2, ['ko'])),
];
