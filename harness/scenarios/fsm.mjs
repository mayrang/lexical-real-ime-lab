// fsm group: event data for composition input in many situations (data collection for a design study).
// Desktop only (linux, macos, windows). The scenarios are a generated table: setup x variant (x commit).
//
// What a Record of this group holds, per side (control, lexical):
//   trace                 the compact event trace (as every group)
//   extra.events          the raw event log of the measured keys: the logger's keydown, composition*, beforeinput and
//                         input entries (with ts, isComposing, inputType, data), plus keyup, mousedown, mouseup,
//                         focusin, focusout, selectionchange, the ACT markers, and on Lexical one entry per editor
//                         update (`lx`: composition key, tags, text, selection and its format)
//   extra.setup           the state the setup check read before the keys (Lexical: root JSON and selection)
//   extra.final           the state after the keys (Lexical: root JSON, selection with format, composition key;
//                         control: innerHTML and the DOM selection)
//   lexical.editorStateJSON, lexical.after.blocks   text and format of every text node, block types (as every group)
//   control.after.text    the control text (the same keys on the plain contenteditable)
//
// Word halves W1 / W2 (an interruption comes between them):
//   ko: "한" (g k s) + "글" (r m f), commit SP.
//   ja: n i h + o n, commit RET (hiragana "にほん"; Linux mozc "にほｎ"); the `conv` commit is SP RET (first candidate, "日本").
//   zh: n i + h a o, commit SP (first candidate, "你好").
// Variants:
//   plain            W1 W2 commit
//   mid-<x>          W1 <x> W2 commit     x: boldkey (MOD+b), boldclick (toolbar Bold, Playwright click), bs (BS),
//                                          undo (MOD+z), left (LEFT), click (Playwright mouse click on other text)
//   end-boldkey, end-boldclick            W1 W2 <bold> commit
//   plain-conv, end-boldclick-conv        ja only, commit SP RET
//   inj-<kind>       W1 <wait 450 ms> <page-context change> W2 commit: the change runs through page.evaluate while
//                    the composition of W1 is still open. No click, no key, no focus change (a Bold click ends the
//                    composition in Chrome and Firefox before the command runs; this does not). kind:
//                      fmt    editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold'); the command object is the key of
//                             editor._commands whose type is 'FORMAT_TEXT_COMMAND' (a development build keeps the type)
//                      dirty  markDirty() on the node of editor._compositionKey, in a discrete editor.update
//                      none   nothing (the baseline each inject scene is compared with)
//                    On the control page (no editor) every kind is a no-op.
//                    <side>.extra.inject = {kind, composing, lastCompositionEvent, sinceLastCompositionMs, ran, noop,
//                    compositionKey, handled}: composing is true when the last composition event before the
//                    injection was compositionstart or compositionupdate (not compositionend, not none).
// Ids: fsm-<setup>-<variant>.
//
// Verdicts are minimal: word() is the nominal word of an undisturbed entry, so layers 1 and 2 mean something for
// the plain variants ("the IME text is entered once"). For the mid-* and end-* variants no expected text is known;
// a harness (H1) or fail verdict there is an observation, not a rule. There is no intent (layer 5) in this group.
//
// The control page has no toolbar: ACT:boldclick does nothing there (the events get a marker with noop: true).
import {readFileSync} from 'node:fs';
import {toks} from './vocab.mjs';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ALL = ['ko', 'ja', 'zh'];

export const HALVES = {
  ko: {w1: 'g k s', w2: 'r m f', commit: {def: 'SP'}, word: {def: '한글 '}},
  ja: {w1: 'n i h', w2: 'o n', commit: {def: 'RET', conv: 'SP RET'}, word: {def: 'にほん', conv: '日本'}},
  zh: {w1: 'n i', w2: 'h a o', commit: {def: 'SP'}, word: {def: '你好'}},
};

// Linux mozc (ibus, smoke run 2026-12-10 on Chromium) leaves the last "n" as a full-width "ｎ" when RET confirms:
// control "にほｎ". The other values are nominal; macOS and Windows are not calibrated.
const wordOf = (lang, commit, cell) => (lang === 'ja' && commit === 'def' && cell?.os === 'linux' ? 'にほｎ' : HALVES[lang].word[commit]);

const type = (c, s) => c.page.keyboard.type(s, {delay: 30});
const press = async (c, k, n = 1) => {
  for (let i = 0; i < n; i++) await c.page.keyboard.press(k);
};
const bold = (c) => c.page.keyboard.press(process.platform === 'darwin' ? 'Meta+b' : 'Control+b');
const shiftPress = async (c, k, n) => {
  await c.page.keyboard.down('Shift');
  await press(c, k, n);
  await c.page.keyboard.up('Shift');
};

// As matrix.mjs link-after-eol: the Lexical state comes from states.json (a synthetic paste has no clipboardData
// in Firefox), the control uses execCommand('insertHTML').
let STATES = null;
async function setState(c, key) {
  STATES ??= JSON.parse(readFileSync(new URL('./states.json', import.meta.url), 'utf8'));
  await c.page.evaluate(([sel, json]) => {
    const ed = document.querySelector(sel).__lexicalEditor;
    ed.setEditorState(ed.parseEditorState(json));
  }, [c.sel, STATES[key]]);
  await sleep(200);
}
const insertHTML = async (c, html) => {
  await c.page.evaluate((h) => document.execCommand('insertHTML', false, h), html);
  await sleep(200);
};
async function placeCaret(c, needle, offset) {
  await c.page.evaluate(([needle, offset, sel]) => {
    const root = document.querySelector(sel);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      if (n.data.includes(needle)) {
        document.getSelection().setBaseAndExtent(n, offset, n, offset);
        return;
      }
    }
    throw new Error('no text node ' + needle);
  }, [needle, offset, c.sel]);
  await sleep(150);
}

// The playground's own table dialog (as its e2e helper insertTable): Insert dropdown, Table, rows, columns, Confirm.
async function insertTable(c, rows, columns) {
  if (c.target === 'control') {
    const cell = '<td><br></td>';
    await insertHTML(c, `<table>${`<tr>${cell.repeat(columns)}</tr>`.repeat(rows)}</table>`);
    await c.page.evaluate((sel) => {
      const td = document.querySelector(`${sel} td`);
      document.getSelection().setBaseAndExtent(td, 0, td, 0);
    }, c.sel);
    return;
  }
  const p = c.page;
  await p.locator('.toolbar-item[aria-label="Insert specialized editor node"]').click();
  await p.locator('.dropdown .item .table').click();
  await p.locator('input[data-test-id="table-modal-rows"]').fill(String(rows));
  await p.locator('input[data-test-id="table-modal-columns"]').fill(String(columns));
  await p.locator('div[data-test-id="table-model-confirm-insert"] > .Button__root').click();
  await sleep(300);
  // The dialog took the focus. A Playwright click on the first cell gives it back and puts the caret there.
  await p.locator(`${c.sel} th, ${c.sel} td`).first().click();
  await sleep(200);
}

/**
 * Compact shape of a serialized Lexical node, for the setup checks: element `type(children)`, with `:tag` or
 * `:listType`; text `"text"` (other text types get their type in front), `/format` when not 0; linebreak `br`.
 * @param {any} n @returns {string}
 */
export function shape(n) {
  if (n.type === 'linebreak') return 'br';
  if (typeof n.text === 'string' && !n.children) {
    return `${n.type === 'text' ? '' : n.type}${JSON.stringify(n.text)}${n.format ? `/${n.format}` : ''}`;
  }
  const tag = n.listType ? `:${n.listType}` : n.tag ? `:${n.tag}` : '';
  return `${n.type}${tag}(${(n.children ?? []).map(shape).join(' ')})`;
}

const show = (p) => (p ? `${p.nodeType}${p.text === null ? '' : JSON.stringify(p.text)}@${p.offset}[${p.path.join('.')}]` : 'none');
/** Does a selection point match? want: {text?, nodeType?, offset, path?} */
const pointIs = (p, want) => !!p && p.offset === want.offset
  && (want.text === undefined || p.text === want.text)
  && (want.nodeType === undefined || p.nodeType === want.nodeType)
  && (want.path === undefined || want.path.join('.') === p.path.join('.'));

/**
 * A setup check. want: {shape: string|RegExp, anchor: point|point[], focus?: point, format?: number}.
 * anchor may list alternatives (the same caret place can be the end of one text node or the start of the next).
 * Returns a message, or null.
 */
export function checkState(st, want) {
  const got = shape(st.root);
  if (want.shape instanceof RegExp ? !want.shape.test(got) : got !== want.shape) return `state ${got}, want ${want.shape}`;
  const s = st.selection;
  if (!s) return 'no selection';
  const anchors = Array.isArray(want.anchor) ? want.anchor : [want.anchor];
  if (!anchors.some((a) => pointIs(s.anchor, a))) return `anchor ${show(s.anchor)}, want ${JSON.stringify(want.anchor)}`;
  if (want.focus) {
    if (!pointIs(s.focus, want.focus)) return `focus ${show(s.focus)}, want ${JSON.stringify(want.focus)}`;
  } else if (!s.collapsed) return `selection not collapsed: ${show(s.anchor)} - ${show(s.focus)}`;
  if (want.format !== undefined && s.format !== want.format) return `selection format ${s.format}, want ${want.format}`;
  return null;
}

// Setups: build(c) makes the document and the caret with page interactions; want is the Lexical state it must give.
// `paragraphs` as in matrix.mjs (the judge's expected leaf-block count), only where the default is wrong.
export const SETUPS = [
  {id: 'empty', build: async () => {}, want: {shape: 'root(paragraph())', anchor: {nodeType: 'paragraph', offset: 0}}},
  {id: 'after', build: (c) => type(c, 'ab'), want: {shape: 'root(paragraph("ab"))', anchor: {text: 'ab', offset: 2}, format: 0}},
  {id: 'mid', build: async (c) => { await type(c, 'abcd'); await press(c, 'ArrowLeft', 2); },
    want: {shape: 'root(paragraph("abcd"))', anchor: {text: 'abcd', offset: 2}}},
  {id: 'start', build: async (c) => { await type(c, 'ab'); await press(c, 'ArrowLeft', 2); },
    want: {shape: 'root(paragraph("ab"))', anchor: {text: 'ab', offset: 0}}},
  {id: 'newpara', build: async (c) => { await type(c, 'ab'); await press(c, 'Enter'); },
    want: {shape: 'root(paragraph("ab") paragraph())', anchor: {nodeType: 'paragraph', offset: 0, path: [1]}}},
  {id: 'boldin', build: async (c) => { await bold(c); await type(c, 'ab'); },
    want: {shape: 'root(paragraph("ab"/1))', anchor: {text: 'ab', offset: 2}, format: 1}},
  // The caret is between bold "cd" and plain "ef": the end of "cd" or the start of "ef", as Lexical resolves it.
  {id: 'boldedge', build: async (c) => {
    await type(c, 'ab'); await bold(c); await type(c, 'cd'); await bold(c); await type(c, 'ef'); await press(c, 'ArrowLeft', 2);
  }, want: {shape: 'root(paragraph("ab" "cd"/1 "ef"))', anchor: [{text: 'cd', offset: 2}, {text: 'ef', offset: 0}]}},
  {id: 'list', build: (c) => type(c, '- '),
    want: {shape: 'root(list:bullet(listitem()))', anchor: {nodeType: 'listitem', offset: 0}}},
  {id: 'listafter', build: (c) => type(c, '- ab'),
    want: {shape: 'root(list:bullet(listitem("ab")))', anchor: {text: 'ab', offset: 2}}},
  {id: 'heading', build: (c) => type(c, '# ab'), want: {shape: 'root(heading:h1("ab"))', anchor: {text: 'ab', offset: 2}}},
  {id: 'quote', build: (c) => type(c, '> ab'), want: {shape: 'root(quote("ab"))', anchor: {text: 'ab', offset: 2}}},
  // Text in a code block is a code-highlight node.
  {id: 'code', build: async (c) => { await type(c, '``` '); await type(c, 'ab'); },
    want: {shape: /^root\(code\((code-highlight)?"ab"\)\)$/, anchor: {text: 'ab', offset: 2}}},
  // 2x2 table from the playground's table dialog; the caret is in the first cell (row 0, cell 0).
  {id: 'table', build: (c) => insertTable(c, 2, 2),
    want: {shape: /^root\((paragraph\(\) )?table\(tablerow\(tablecell\(paragraph\(\)\) tablecell\(paragraph\(\)\)\) tablerow\(tablecell\(paragraph\(\)\) tablecell\(paragraph\(\)\)\)\)( paragraph\(\))?\)$/,
      anchor: [{nodeType: 'paragraph', offset: 0, path: [0, 0, 0, 0]}, {nodeType: 'paragraph', offset: 0, path: [1, 0, 0, 0]}]}},
  // "ab" + link "link", caret at the end of the link's text (states.json linkeol, as matrix link-after-eol).
  {id: 'link', build: async (c) => {
    if (c.target === 'control') await insertHTML(c, '<p>ab<a href="https://x.com">link</a></p>'); else await setState(c, 'linkeol');
    await placeCaret(c, 'link', 4);
  }, want: {shape: 'root(paragraph("ab" link("link")))', anchor: {text: 'link', offset: 4}}},
  {id: 'linebreak', build: async (c) => { await type(c, 'ab'); await c.page.keyboard.press('Shift+Enter'); }, paragraphs: () => 1,
    want: {shape: 'root(paragraph("ab" br))', anchor: {nodeType: 'paragraph', offset: 2}}},
  // "a[bc]d": selected right to left, so the anchor is after "c".
  {id: 'selrep', build: async (c) => { await type(c, 'abcd'); await press(c, 'ArrowLeft'); await shiftPress(c, 'ArrowLeft', 2); },
    want: {shape: 'root(paragraph("abcd"))', anchor: {text: 'abcd', offset: 3}, focus: {text: 'abcd', offset: 1}}},
];

const MID_SETUPS = ['empty', 'after', 'mid', 'newpara', 'boldin', 'list'];
const END_SETUPS = ['empty', 'after', 'newpara', 'list', 'heading'];
const CONV_SETUPS = ['empty', 'after'];
// A wait on each side of a page action, so the IME's events for the keys before it are in before it starts.
const act = (name) => `WAIT:300 ACT:${name} WAIT:300`;
const MID = {boldkey: 'MOD+b', boldclick: act('boldclick'), bs: 'BS', undo: 'MOD+z', left: 'LEFT', click: act('click')};
const END = {boldkey: 'MOD+b', boldclick: act('boldclick')};
// Inject scenes: 450 ms after the last key of W1 (as the page-side recorder of the first measurements), then W2.
const INJ_SETUPS = ['empty', 'after', 'mid', 'newpara', 'list'];
export const INJ_KINDS = ['fmt', 'none', 'dirty'];
const inj = (kind) => `WAIT:450 ACT:inj${kind} WAIT:300`;

/** Variant table: [variant id, setups, langs, commit kind, keys(halves, commit)]. */
const VARIANTS = [
  ['plain', SETUPS.map((s) => s.id), ALL, 'def', (h, commit) => `${h.w1} ${h.w2} ${commit}`],
  ...Object.entries(MID).map(([x, k]) => [`mid-${x}`, MID_SETUPS, ALL, 'def', (h, commit) => `${h.w1} ${k} ${h.w2} ${commit}`]),
  ...Object.entries(END).map(([x, k]) => [`end-${x}`, END_SETUPS, ALL, 'def', (h, commit) => `${h.w1} ${h.w2} ${k} ${commit}`]),
  ['plain-conv', CONV_SETUPS, ['ja'], 'conv', (h, commit) => `${h.w1} ${h.w2} ${commit}`],
  ['end-boldclick-conv', CONV_SETUPS, ['ja'], 'conv', (h, commit) => `${h.w1} ${h.w2} ${END.boldclick} ${commit}`],
  // Added after the first data collection: new variants go at the end, the ids above stay as they are.
  ...INJ_KINDS.map((kind) => [`inj-${kind}`, INJ_SETUPS, ALL, 'def', (h, commit) => `${h.w1} ${inj(kind)} ${h.w2} ${commit}`]),
];

// ---- page side (each function is self-contained: it runs through page.evaluate)

/**
 * More listeners on the editor, into the same window.__log as collect.js installLogger. snapshot() ignores
 * entry types it does not know, so the compact trace, nKeydown and compositionEnds stay as they are.
 * @param {[string, boolean]} arg [editor selector, isLexical]
 */
export function installExtra([sel, isLexical]) {
  const ed = document.querySelector(sel);
  if (!ed || ed.__fsmLoggerInstalled) return;
  ed.__fsmLoggerInstalled = true;
  const push = (o) => { (window.__log ??= []).push(o); };
  const L = (e, x) => push(Object.assign({t: e.type, tr: e.isTrusted, ts: e.timeStamp}, x));
  ed.addEventListener('keyup', (e) => L(e, {key: e.key, kc: e.keyCode, comp: e.isComposing}), true);
  for (const n of ['mousedown', 'mouseup']) ed.addEventListener(n, (e) => L(e, {x: e.clientX, y: e.clientY}), true);
  for (const n of ['focusin', 'focusout']) ed.addEventListener(n, (e) => L(e, {}), true);
  const desc = (n) => (!n ? null : n.nodeType === 3 ? `#text:${n.data.slice(0, 24)}` : n.nodeName);
  document.addEventListener('selectionchange', (e) => {
    const s = document.getSelection();
    const inside = !!(s && s.anchorNode && ed.contains(s.anchorNode));
    L(e, inside ? {an: desc(s.anchorNode), ao: s.anchorOffset, fn: desc(s.focusNode), fo: s.focusOffset} : {outside: true});
  });
  if (!isLexical) return;
  const editor = ed.__lexicalEditor;
  editor.registerUpdateListener(({editorState, tags, dirtyLeaves, dirtyElements}) => {
    const o = {t: 'lx', ts: performance.now(), ck: editor._compositionKey ?? null, tags: [...(tags ?? [])],
      dirty: (dirtyLeaves?.size ?? 0) + (dirtyElements?.size ?? 0)};
    editorState.read(() => {
      const map = editorState._nodeMap;
      o.text = map.get('root').getTextContent();
      const s = editorState._selection;
      if (s && s.anchor && s.focus) {
        const n = map.get(s.anchor.key);
        o.sel = {ak: s.anchor.key, ao: s.anchor.offset, at: s.anchor.type, fk: s.focus.key, fo: s.focus.offset,
          format: s.format ?? 0, anchorText: n && n.__text !== undefined ? n.__text : null,
          anchorFormat: n && n.__text !== undefined ? n.getFormat() : null};
      } else o.sel = null;
    });
    push(o);
  });
}

/**
 * The state of the page, for the setup check and for extra.final.
 * Lexical: {root (serialized), selection: {anchor, focus, format, style, collapsed}, compositionKey}; a point is
 * {key, type, offset, nodeType, text, format, path} (path: child indexes from the root). Control: {html, selection}.
 * With remember, the state is also kept in window.__fsmSetup. With events, window.__log and __fsmSetup are added.
 * @param {[string, boolean, {remember?: boolean, events?: boolean}?]} arg
 */
export function pageState([sel, isLexical, opts]) {
  const root = document.querySelector(sel);
  const state = {};
  if (isLexical) {
    const editor = root.__lexicalEditor;
    const st = editor.getEditorState();
    state.root = st.toJSON().root;
    state.compositionKey = editor._compositionKey ?? null;
    state.selection = null;
    st.read(() => {
      const s = st._selection;
      if (!s || !s.anchor || !s.focus) return;
      const point = (p) => {
        const n = st._nodeMap.get(p.key);
        const path = [];
        for (let q = n; q && q.getType() !== 'root'; q = q.getParent()) path.unshift(q.getIndexWithinParent());
        const isText = n.__text !== undefined;
        return {key: p.key, type: p.type, offset: p.offset, nodeType: n.getType(), text: isText ? n.__text : null,
          format: isText ? n.getFormat() : null, path};
      };
      state.selection = {anchor: point(s.anchor), focus: point(s.focus), format: s.format ?? 0, style: s.style ?? '',
        collapsed: s.anchor.key === s.focus.key && s.anchor.offset === s.focus.offset};
    });
  } else {
    const desc = (n) => (!n ? null : n.nodeType === 3 ? `#text:${n.data.slice(0, 24)}` : n.nodeName);
    const s = document.getSelection();
    state.html = root.innerHTML;
    state.selection = s && s.anchorNode && root.contains(s.anchorNode)
      ? {anchor: desc(s.anchorNode), anchorOffset: s.anchorOffset, focus: desc(s.focusNode), focusOffset: s.focusOffset}
      : null;
  }
  state.focusInEditor = root.contains(document.activeElement);
  if (opts?.remember) window.__fsmSetup = state;
  if (opts?.events) {
    return {events: window.__log ?? [], setup: window.__fsmSetup ?? null, final: state,
      ...(window.__fsmInject ? {inject: window.__fsmInject} : {})};
  }
  return state;
}

/**
 * The page-context change of the inj-<kind> variants (see the head of this file). Reads from window.__log whether
 * the browser is composing, makes the change, and leaves the result in window.__fsmInject and as an `act` marker
 * in the events. A change that cannot be made gives `error` (the runner turns it into a harness fault).
 * @param {[string, boolean, string]} arg [editor selector, isLexical, kind: fmt | dirty | none]
 */
export function inject([sel, isLexical, kind]) {
  let last = null;
  for (const e of window.__log ?? []) if (typeof e.t === 'string' && e.t.startsWith('composition')) last = e;
  const now = performance.now();
  const out = {kind, ts: now, lastCompositionEvent: last ? last.t : null, composing: !!last && last.t !== 'compositionend',
    sinceLastCompositionMs: last && typeof last.ts === 'number' ? Math.round(now - last.ts) : null,
    ran: false, noop: kind === 'none' || !isLexical};
  if (!out.noop) {
    try {
      const editor = document.querySelector(sel).__lexicalEditor;
      const key = editor._compositionKey ?? null;
      out.compositionKey = key;
      if (kind === 'fmt') {
        const cmd = [...editor._commands.keys()].find((c) => c && c.type === 'FORMAT_TEXT_COMMAND');
        if (!cmd) throw new Error('no command with type FORMAT_TEXT_COMMAND in editor._commands (production build?)');
        out.handled = editor.dispatchCommand(cmd, 'bold');
        out.ran = true;
      } else if (kind === 'dirty') {
        // Without a composition key Lexical has no composing node: nothing to mark (ran stays false).
        if (key !== null) {
          editor.update(() => {
            const n = editor.getEditorState()._nodeMap.get(key);
            if (n) { n.markDirty(); out.ran = true; }
          }, {discrete: true});
        }
      } else throw new Error(`unknown kind ${kind}`);
    } catch (e) {
      out.error = String((e && e.message) || e).split('\n')[0].slice(0, 300);
    }
  }
  window.__fsmInject = out;
  (window.__log ??= []).push({t: 'act', name: `inj${kind}`, ...out});
  return out;
}

/** Where ACT:click clicks: the left edge of the text "ab" when the editor has it, else the blank bottom of the editor. */
export function clickPoint(sel) {
  const root = document.querySelector(sel);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode()) && !n.data.includes('ab'));
  if (n) {
    const i = n.data.indexOf('ab');
    const r = document.createRange();
    r.setStart(n, i);
    r.setEnd(n, i + 1);
    const b = r.getBoundingClientRect();
    return {x: b.left + 1, y: b.top + b.height / 2, on: 'ab'};
  }
  const b = root.getBoundingClientRect();
  return {x: b.left + b.width / 2, y: b.bottom - 12, on: 'blank'};
}

// ---- runner side

const mark = (c, o) => c.page.evaluate((x) => { (window.__log ??= []).push({t: 'act', ts: performance.now(), ...x}); }, o);
export const BOLD_BUTTON = 'button[aria-label*="bold" i]';

/** Page actions of the ACT:<name> tokens. Each leaves a start and an end marker in the events. */
export const ACTS = {
  // The playground toolbar's Bold button, clicked through Playwright (no OS pointer). The control has no toolbar.
  boldclick: async (c) => {
    if (c.target !== 'lexical') { await mark(c, {name: 'boldclick', noop: true}); return; }
    await mark(c, {name: 'boldclick', phase: 'start'});
    await c.page.locator(BOLD_BUTTON).first().click({timeout: 5000});
    await mark(c, {name: 'boldclick', phase: 'end'});
  },
  // A Playwright mouse click on another place of the editor (see clickPoint).
  click: async (c) => {
    const p = await c.page.evaluate(clickPoint, c.sel);
    await mark(c, {name: 'click', phase: 'start', ...p});
    await c.page.mouse.click(p.x, p.y);
    await mark(c, {name: 'click', phase: 'end'});
  },
  // inj-<kind>: a change from page context, no click, no key, no focus change (see inject).
  ...Object.fromEntries(INJ_KINDS.map((kind) => [`inj${kind}`, async (c) => {
    const r = await c.page.evaluate(inject, [c.sel, c.target === 'lexical', kind]);
    if (r.error) throw new Error(`inject ${kind}: ${r.error}`);
  }])),
};

function makeSetup(s) {
  return async (c) => {
    const isLexical = c.target === 'lexical';
    await c.page.evaluate(installExtra, [c.sel, isLexical]);
    await s.build(c);
    await sleep(200);
    const st = await c.page.evaluate(pageState, [c.sel, isLexical, {remember: true}]);
    if (!isLexical) return;
    // The keys are real OS keys: they need the focus in the editor (a toolbar dialog could have taken it).
    const miss = st.focusInEditor ? checkState(st, s.want) : 'the editor lost the focus';
    if (miss) throw new Error(`fsm setup ${s.id}: ${miss}`);
  };
}

const collect = (c) => c.page.evaluate(pageState, [c.sel, c.target === 'lexical', {events: true}]);

export const SCENARIOS = VARIANTS.flatMap(([variant, setups, langs, commit, keys]) => setups.map((id) => {
  const s = SETUPS.find((x) => x.id === id);
  return {
    group: 'fsm',
    id: `fsm-${id}-${variant}`,
    langs,
    only: {os: ['linux', 'macos', 'windows']},
    fsm: {setup: id, variant, commit},
    setup: makeSetup(s),
    keys: (lang) => toks(keys(HALVES[lang], HALVES[lang].commit[commit])),
    word: (lang, cell) => wordOf(lang, commit, cell),
    ...(s.paragraphs ? {paragraphs: s.paragraphs} : {}),
    acts: ACTS,
    collect,
  };
}));
