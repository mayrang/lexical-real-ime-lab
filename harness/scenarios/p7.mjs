// P7 (2026-12-31): made by fsm/flow/p7/mkwin.py from fsm/flow/p7/scenes.tsv (matrix.json). Do not edit by hand.
// The P7 frame on the control page (no editor): at a compositionend with data the page writes the line again (rd = what.when.then),
// the same rewrite as the P7 page of the other devices (fsm/flow/p7/page). The Lexical side does nothing (marker RD_NOOP).
// The Mac reads control.extra.events (RD_* lines) and control.extra.final. The harness's own verdict is not used.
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
    else if (what === 'same') np.appendChild(document.createTextNode(p.textContent));
    else if (what === 'keep') { if (then === 'sel') put(o); return say('RD', {id, rd, text: t(), before: o, mid: off(), off: off(), openAtRun: was, focus: document.activeElement === ed}); }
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
    if (e.data && typeof rdn === 'object' && !dn) { const ko = /[\uac00-\ud7a3\u3131-\u318e]/.test(e.data); rdn = ko ? rdn.ko : rdn.other; say('RD_LANG', {ko, rdn, data: e.data}); }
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


const ROWS = [
  {"scene": "keep-hold-slow", "lang": "ja", "rd": "keep.hold.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET WAIT:460 k WAIT:140 a WAIT:140 RET"},
  {"scene": "keep-hold-slow", "lang": "ko", "rd": "keep.hold.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "keep-hold-slow", "lang": "zh", "rd": "keep.hold.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP WAIT:460 m WAIT:140 a WAIT:140 SP"},
  {"scene": "keep-sync-slow", "lang": "ja", "rd": "keep.sync.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET WAIT:460 k WAIT:140 a WAIT:140 RET"},
  {"scene": "keep-sync-slow", "lang": "ko", "rd": "keep.sync.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "keep-sync-slow", "lang": "zh", "rd": "keep.sync.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP WAIT:460 m WAIT:140 a WAIT:140 SP"},
  {"scene": "none-fast", "lang": "ja", "rd": "none", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET k WAIT:140 a WAIT:140 RET"},
  {"scene": "none-fast", "lang": "ko", "rd": "none", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "none-fast", "lang": "zh", "rd": "none", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP m WAIT:140 a WAIT:140 SP"},
  {"scene": "none-long", "lang": "ko", "rd": "none", "n": 1, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP d WAIT:140 k WAIT:140 s WAIT:140 SP"},
  {"scene": "none-mid", "lang": "ko", "rd": "none", "n": 1, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "none-slow", "lang": "ja", "rd": "none", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET WAIT:460 k WAIT:140 a WAIT:140 RET"},
  {"scene": "none-slow", "lang": "ko", "rd": "none", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "none-slow", "lang": "zh", "rd": "none", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP WAIT:460 m WAIT:140 a WAIT:140 SP"},
  {"scene": "same-hold-slow", "lang": "ja", "rd": "same.hold.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET WAIT:460 k WAIT:140 a WAIT:140 RET"},
  {"scene": "same-hold-slow", "lang": "ko", "rd": "same.hold.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "same-hold-slow", "lang": "zh", "rd": "same.hold.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP WAIT:460 m WAIT:140 a WAIT:140 SP"},
  {"scene": "same-sync-slow", "lang": "ja", "rd": "same.sync.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET WAIT:460 k WAIT:140 a WAIT:140 RET"},
  {"scene": "same-sync-slow", "lang": "ko", "rd": "same.sync.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "same-sync-slow", "lang": "zh", "rd": "same.sync.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP WAIT:460 m WAIT:140 a WAIT:140 SP"},
  {"scene": "shrink1-hold-slow", "lang": "ja", "rd": "shrink1.hold.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET WAIT:460 k WAIT:140 a WAIT:140 RET"},
  {"scene": "shrink1-hold-slow", "lang": "ko", "rd": "shrink1.hold.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "shrink1-hold-slow", "lang": "zh", "rd": "shrink1.hold.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP WAIT:460 m WAIT:140 a WAIT:140 SP"},
  {"scene": "shrink1-sync-slow", "lang": "ja", "rd": "shrink1.sync.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET WAIT:460 k WAIT:140 a WAIT:140 RET"},
  {"scene": "shrink1-sync-slow", "lang": "ko", "rd": "shrink1.sync.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "shrink1-sync-slow", "lang": "zh", "rd": "shrink1.sync.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP WAIT:460 m WAIT:140 a WAIT:140 SP"},
  {"scene": "swap-beforeinput-fast", "lang": "ja", "rd": "swap.beforeinput.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET k WAIT:140 a WAIT:140 RET"},
  {"scene": "swap-beforeinput-fast", "lang": "ko", "rd": "swap.beforeinput.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "swap-beforeinput-fast", "lang": "zh", "rd": "swap.beforeinput.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP m WAIT:140 a WAIT:140 SP"},
  {"scene": "swap-beforeinput-slow", "lang": "ja", "rd": "swap.beforeinput.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET WAIT:460 k WAIT:140 a WAIT:140 RET"},
  {"scene": "swap-beforeinput-slow", "lang": "ko", "rd": "swap.beforeinput.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "swap-beforeinput-slow", "lang": "zh", "rd": "swap.beforeinput.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP WAIT:460 m WAIT:140 a WAIT:140 SP"},
  {"scene": "swap-hold-fast", "lang": "ja", "rd": "swap.hold.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET k WAIT:140 a WAIT:140 RET"},
  {"scene": "swap-hold-fast", "lang": "ko", "rd": "swap.hold.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "swap-hold-fast", "lang": "zh", "rd": "swap.hold.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP m WAIT:140 a WAIT:140 SP"},
  {"scene": "swap-hold-long", "lang": "ko", "rd": "swap.hold.sel", "n": 1, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP d WAIT:140 k WAIT:140 s WAIT:140 SP"},
  {"scene": "swap-hold-mid", "lang": "ko", "rd": "swap.hold.sel", "n": 1, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "swap-hold-slow", "lang": "ja", "rd": "swap.hold.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET WAIT:460 k WAIT:140 a WAIT:140 RET"},
  {"scene": "swap-hold-slow", "lang": "ko", "rd": "swap.hold.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "swap-hold-slow", "lang": "zh", "rd": "swap.hold.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP WAIT:460 m WAIT:140 a WAIT:140 SP"},
  {"scene": "swap-hold100-fast", "lang": "ja", "rd": "swap.hold100.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET k WAIT:140 a WAIT:140 RET"},
  {"scene": "swap-hold100-fast", "lang": "ko", "rd": "swap.hold100.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "swap-hold100-fast", "lang": "zh", "rd": "swap.hold100.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP m WAIT:140 a WAIT:140 SP"},
  {"scene": "swap-hold100-long", "lang": "ko", "rd": "swap.hold100.sel", "n": 1, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP d WAIT:140 k WAIT:140 s WAIT:140 SP"},
  {"scene": "swap-sync-fast", "lang": "ja", "rd": "swap.sync.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET k WAIT:140 a WAIT:140 RET"},
  {"scene": "swap-sync-fast", "lang": "ko", "rd": "swap.sync.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "swap-sync-fast", "lang": "zh", "rd": "swap.sync.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP m WAIT:140 a WAIT:140 SP"},
  {"scene": "swap-sync-mid", "lang": "ko", "rd": "swap.sync.sel", "n": 1, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "swap-sync-nocaret", "lang": "ja", "rd": "swap.sync.nosel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET WAIT:460 k WAIT:140 a WAIT:140 RET"},
  {"scene": "swap-sync-nocaret", "lang": "ko", "rd": "swap.sync.nosel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "swap-sync-nocaret", "lang": "zh", "rd": "swap.sync.nosel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP WAIT:460 m WAIT:140 a WAIT:140 SP"},
  {"scene": "swap-sync-slow", "lang": "ja", "rd": "swap.sync.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET WAIT:460 k WAIT:140 a WAIT:140 RET"},
  {"scene": "swap-sync-slow", "lang": "ko", "rd": "swap.sync.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "swap-sync-slow", "lang": "zh", "rd": "swap.sync.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP WAIT:460 m WAIT:140 a WAIT:140 SP"},
  {"scene": "swap-t20-fast", "lang": "ja", "rd": "swap.t20.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET k WAIT:140 a WAIT:140 RET"},
  {"scene": "swap-t20-fast", "lang": "ko", "rd": "swap.t20.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "swap-t20-fast", "lang": "zh", "rd": "swap.t20.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP m WAIT:140 a WAIT:140 SP"},
  {"scene": "swap-t20-mid", "lang": "ko", "rd": "swap.t20.sel", "n": 1, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "swap-t20-slow", "lang": "ja", "rd": "swap.t20.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET WAIT:460 k WAIT:140 a WAIT:140 RET"},
  {"scene": "swap-t20-slow", "lang": "ko", "rd": "swap.t20.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "swap-t20-slow", "lang": "zh", "rd": "swap.t20.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP WAIT:460 m WAIT:140 a WAIT:140 SP"},
  {"scene": "swap-t5-fast", "lang": "ja", "rd": "swap.t5.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET k WAIT:140 a WAIT:140 RET"},
  {"scene": "swap-t5-fast", "lang": "ko", "rd": "swap.t5.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "swap-t5-fast", "lang": "zh", "rd": "swap.t5.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP m WAIT:140 a WAIT:140 SP"},
  {"scene": "swap-t5-slow", "lang": "ja", "rd": "swap.t5.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET WAIT:460 k WAIT:140 a WAIT:140 RET"},
  {"scene": "swap-t5-slow", "lang": "ko", "rd": "swap.t5.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "swap-t5-slow", "lang": "zh", "rd": "swap.t5.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP WAIT:460 m WAIT:140 a WAIT:140 SP"},
  {"scene": "swap-task-fast", "lang": "ja", "rd": "swap.task.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET k WAIT:140 a WAIT:140 RET"},
  {"scene": "swap-task-fast", "lang": "ko", "rd": "swap.task.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "swap-task-fast", "lang": "zh", "rd": "swap.task.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP m WAIT:140 a WAIT:140 SP"},
  {"scene": "swap-task-mid", "lang": "ko", "rd": "swap.task.sel", "n": 1, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "swap-task-slow", "lang": "ja", "rd": "swap.task.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET WAIT:460 k WAIT:140 a WAIT:140 RET"},
  {"scene": "swap-task-slow", "lang": "ko", "rd": "swap.task.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "swap-task-slow", "lang": "zh", "rd": "swap.task.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP WAIT:460 m WAIT:140 a WAIT:140 SP"},
  {"scene": "tail-hold-slow", "lang": "ja", "rd": "tail.hold.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET WAIT:460 k WAIT:140 a WAIT:140 RET"},
  {"scene": "tail-hold-slow", "lang": "ko", "rd": "tail.hold.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "tail-hold-slow", "lang": "zh", "rd": "tail.hold.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP WAIT:460 m WAIT:140 a WAIT:140 SP"},
  {"scene": "tail-sync-slow", "lang": "ja", "rd": "tail.sync.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 o WAIT:140 n WAIT:140 RET WAIT:460 k WAIT:140 a WAIT:140 RET"},
  {"scene": "tail-sync-slow", "lang": "ko", "rd": "tail.sync.sel", "n": 2, "keys": "g WAIT:140 k WAIT:140 s WAIT:140 r WAIT:140 m WAIT:140 f WAIT:140 SP WAIT:460 s WAIT:140 k WAIT:140 f WAIT:140 k WAIT:140 SP"},
  {"scene": "tail-sync-slow", "lang": "zh", "rd": "tail.sync.sel", "n": 1, "keys": "n WAIT:140 i WAIT:140 h WAIT:140 a WAIT:140 o WAIT:140 SP WAIT:460 m WAIT:140 a WAIT:140 SP"}
];
const base = FSM.find((s) => s.id === 'fsm-after-plain');
const byScene = new Map();
for (const r of ROWS) { if (!byScene.has(r.scene)) byScene.set(r.scene, []); byScene.get(r.scene).push(r); }
export const SCENARIOS = [...byScene].map(([scene, rows]) => ({
  ...base,
  group: 'p7',
  id: `p7-${scene}`,
  langs: rows.map((r) => r.lang),
  keyDelay: 40,
  setup: async (c) => {
    await base.setup(c);
    const ko = rows.find((r) => r.lang === 'ko'), other = rows.find((r) => r.lang !== 'ko') || ko;
    const res = await c.page.evaluate(installRd, [c.sel, c.target === 'lexical', rows[0].rd, {ko: (ko || other).n, other: other.n}]);
    if (res === 'error') throw new Error('p7: the control page has no editor element');
  },
  keys: (lang) => toks((rows.find((r) => r.lang === lang) || rows[0]).keys),
  word: () => '',
}));
