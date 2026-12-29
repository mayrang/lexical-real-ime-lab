// 2026-12-30 (records 236): while a composition is open, the page changes the document (no key, no click, no focus change by the user).
// Windows has no record of these scenes. The harness's own verdict is not used: the Mac reads lexical.after, editorStateJSON and extra.
// Scene = the setup of fsm-after-plain ("ab", caret at the end), then W1, 450 ms, the change, 850 ms, W2, commit.
//   rep-keep        the same content again, no selection          editor.setEditorState(parse(JSON of now))
//   rep-keepfocus   the same content again, then editor.focus()   (the caret goes to the end of the document)
//   rep-clear       an empty document, no selection
//   rep-clearfocus  an empty document, then editor.focus()
//   rep-milkfocus   the document "milk", then editor.focus()
//   peer-before     another writer puts "X" at the start of the line that is being composed
//   peer-remove     another writer removes the paragraph that is being composed
//   none            nothing (the baseline)
// On the control page (no editor) every kind does nothing.
import {SCENARIOS as FSM} from './fsm.mjs';
import {toks} from './vocab.mjs';

/** Runs in the page (self-contained). @param {[string, boolean, string]} arg [editor selector, isLexical, kind] */
export function change([sel, isLexical, kind]) {
  let last = null;
  for (const e of window.__log ?? []) if (typeof e.t === 'string' && e.t.startsWith('composition')) last = e;
  const now = performance.now();
  const out = {kind, ts: now, lastCompositionEvent: last ? last.t : null, composing: !!last && last.t !== 'compositionend',
    sinceLastCompositionMs: last && typeof last.ts === 'number' ? Math.round(now - last.ts) : null, ran: false, noop: kind === 'none' || !isLexical};
  if (!out.noop) {
    try {
      const editor = document.querySelector(sel).__lexicalEditor;
      const text = () => editor.getEditorState().read(() => [...editor.getEditorState()._nodeMap.values()].filter((n) => n.__type === 'text').map((n) => n.__text).join('|'));
      out.compositionKey = editor._compositionKey ?? null;
      out.before = text();
      const doc = (t) => {
        const j = editor.getEditorState().toJSON(), p = j.root.children[0];
        p.children = t ? [{detail: 0, format: 0, mode: 'normal', style: '', text: t, type: 'text', version: 1}] : [];
        j.root.children = [p];
        return JSON.stringify(j);
      };
      const set = (json) => editor.setEditorState(editor.parseEditorState(json));
      const selKey = () => { const s = editor.getEditorState()._selection; return s && s.anchor ? s.anchor.key : null; };
      if (kind === 'rep-keep' || kind === 'rep-keepfocus') set(JSON.stringify(editor.getEditorState().toJSON()));
      else if (kind === 'rep-clear' || kind === 'rep-clearfocus') set(doc(''));
      else if (kind === 'rep-milkfocus') set(doc('milk'));
      else if (kind === 'peer-before' || kind === 'peer-remove') {
        const key = out.compositionKey ?? selKey();
        if (key === null) throw new Error('no composition key and no selection');
        editor.update(() => {
          const n = editor._pendingEditorState._nodeMap.get(key);
          if (!n) throw new Error('no node for key ' + key);
          const block = n.getTopLevelElementOrThrow();
          if (kind === 'peer-remove') { block.remove(); return; }
          const first = block.getFirstDescendant();
          if (!first || first.__type !== 'text') throw new Error('the line does not start with a text node');
          first.spliceText(0, 0, 'X');
        }, {discrete: true, tag: 'collaboration'});
      } else throw new Error(`unknown kind ${kind}`);
      if (kind.endsWith('focus')) editor.focus();
      out.ran = true;
      out.after = text();
    } catch (e) {
      out.error = String((e && e.message) || e).split('\n')[0].slice(0, 300);
    }
  }
  window.__fsmInject = out;
  (window.__log ??= []).push({t: 'act', name: `chg-${kind}`, ...out});
  return out;
}

const HALVES = {ko: {w1: 'g k s', w2: 'r m f', commit: 'SP'}, ja: {w1: 'n i h', w2: 'o n', commit: 'RET'}, zh: {w1: 'n i', w2: 'h a o', commit: 'SP'}};
const KINDS = ['none', 'rep-keep', 'rep-keepfocus', 'rep-clear', 'rep-clearfocus', 'rep-milkfocus', 'peer-before', 'peer-remove'];
const base = FSM.find((s) => s.id === 'fsm-after-plain');
const acts = Object.fromEntries(KINDS.map((kind) => [`chg-${kind}`, async (c) => {
  const r = await c.page.evaluate(change, [c.sel, c.target === 'lexical', kind]);
  if (r.error) throw new Error(`change ${kind}: ${r.error}`);
}]));

export const SCENARIOS = KINDS.map((kind) => ({
  ...base,
  group: 'more2',
  id: `more2-${kind}`,
  langs: ['ko', 'ja', 'zh'],
  fsm: {setup: 'after', variant: `chg-${kind}`, commit: 'def'},
  keys: (lang) => { const h = HALVES[lang]; return toks(`${h.w1} WAIT:450 ACT:chg-${kind} WAIT:850 ${h.w2} ${h.commit}`); },
  word: () => '',
  acts: {...base.acts, ...acts},
}));
