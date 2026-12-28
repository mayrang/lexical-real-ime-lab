// 2026-12-28: scenes 49 and 59 of the Mac's measuring request. Values are read on the Mac from extra.events; the harness's own verdict is not used.
import {SCENARIOS as FSM} from './fsm.mjs';
import {toks} from './vocab.mjs';
const type = (c, s) => c.page.keyboard.type(s, {delay: 30});

const base = (id) => FSM.find((s) => s.id === id);
const mk = (id, from, langs, keys, before) => {
  const b = base(from);
  return {...b, group: 'more', id: `more-${id}`, langs, setup: async (c) => { await b.setup(c); if (before) await before(c); }, keys: () => toks(keys), word: () => '', paragraphs: undefined};
};
const W = 'g k s r m f', Z = 'MOD+z WAIT:500';
export const SCENARIOS = [
  // 49: the caret came with the left arrow to the place between bold "cd" and plain "ef": English there, and each input method there
  mk('edge-en', 'fsm-boldedge-plain', ['ko'], 'WAIT:200 SP', (c) => type(c, 'xy')),
  mk('edge-ko', 'fsm-boldedge-plain', ['ko'], `${W} SP`),
  mk('edge-ja', 'fsm-boldedge-plain', ['ja'], 'n i h o n RET'),
  mk('edge-zh', 'fsm-boldedge-plain', ['zh'], 'n i h a o SP'),
  // 59: Korean undo, one press at a time
  ...['empty', 'after'].flatMap((s) => [
    mk(`undo-open-${s}`, `fsm-${s}-plain`, ['ko'], `${W} WAIT:300 ${Z} ${Z} ${Z}`),
    mk(`undo-space-${s}`, `fsm-${s}-plain`, ['ko'], `${W} SP WAIT:500 ${Z} ${Z} ${Z}`),
    mk(`undo-on-${s}`, `fsm-${s}-plain`, ['ko'], `${W} WAIT:300 ${Z} WAIT:200 r m f SP`),
  ]),
];
