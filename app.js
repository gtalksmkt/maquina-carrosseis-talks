/* =====================================================================
   MÁQUINA DE CARROSSÉIS · GRUPO TALKS
   Tudo sai do ROTEIRO (texto). Cards separados por uma linha com ---
   ===================================================================== */

/* ---------------- Marcas ---------------- */
const BRANDS = {
  emergency: { nome: 'Emergency Talks', w1: 'emergency', handle: '@emergency.talks', area: 'Medicina de Emergência',
    acD: '#F51627', acL: '#E3121F', acF: '#F51627', acOn: '#FFFFFF', rgb: '245,22,39' },
  intensive: { nome: 'Intensive Talks', w1: 'intensive', handle: '@intensivetalks', area: 'Medicina Intensiva',
    acD: '#92FF29', acL: '#3D9A00', acF: '#92FF29', acOn: '#0A0A0A', rgb: '146,255,41' },
  ped: { nome: 'Ped Talks', w1: 'ped', handle: '@pedtalks', area: 'Pediatria',
    acD: '#2E8BFF', acL: '#0074F2', acF: '#0074F2', acOn: '#FFFFFF', rgb: '0,116,242' },
  clinic: { nome: 'Clinic Talks', w1: 'clinic', handle: '@clinictalks', area: 'Clínica Médica',
    acD: '#F5EE16', acL: '#857F00', acF: '#F5EE16', acOn: '#0A0A0A', rgb: '245,238,22' }
};
const STYLES = { classico: 'Clássico', glass: 'Talks Glass' };
const FORMATS = { feed: [1080, 1350, '4:5'], quadrado: [1080, 1080, '1:1'], story: [1080, 1920, '9:16'] };

const FLOR = '<path d="M 0.4,0.5 H 18.7 A 18.8,18.8 0 1 1 0.4,19.3 Z"/><path d="M 73.4,0.5 H 55.1 A 18.8,18.8 0 1 0 73.4,19.3 Z"/><path d="M 55.9,70.5 H 37.1 A 18.8,18.8 0 1 1 55.9,51.7 Z"/>';
const flower = (c, w) => `<svg class="fl" viewBox="0 0 74 71" width="${w}" height="${Math.round(w * 71 / 74)}" fill="${c}">${FLOR}</svg>`;
const PETAL = '<svg class="petal" viewBox="0 0 38 38" fill="currentColor"><path d="M 0.4,0.5 H 18.7 A 18.8,18.8 0 1 1 0.4,19.3 Z"/></svg>';
/* arco oficial da capa (vetor enviado pelo marketing, viewBox 1278x1230) */
const ARC = 'M 379,1089 C 208,990 105,836 105,661 C 105,382 332,155 620,155 H 1175 V 294 H 1153 V 177 H 620 C 345,177 127,392 127,661 C 127,822 221,971 379,1065 Z';
/* logo da marca no topo do estilo Glass: flor + "emergency / talks" */
const logoGl = (B, c) => `<span class="glogo">${flower(c, 58)}<span class="wm">${esc(B.w1)}<b>talks</b></span></span>`;
const CHEV = c => `<svg class="chev" width="70" height="26" viewBox="0 0 70 26" fill="${c}">${[0, 16, 32, 48].map(x => `<polygon points="${x},0 ${x + 9},0 ${x + 21},13 ${x + 9},26 ${x},26 ${x + 12},13"/>`).join('')}</svg>`;
const ARROW = '<svg viewBox="0 0 12 20" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l7 7-7 7"/></svg>';
const ARROW_C = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M10 8l4 4-4 4"/></svg>';
const DOT = n => n == 1 ? '<svg class="dot" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="3.2"/></svg>'
  : n == 2 ? '<svg class="dot" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M10 2a8 8 0 0 0 0 16z" fill="currentColor"/></svg>'
  : '<svg class="dot" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9.5" fill="currentColor"/></svg>';

/* ícones prontos (Lucide) — nome · rótulo */
const ICONS = [['heart-pulse', 'Coração'], ['brain', 'Cérebro'], ['stethoscope', 'Estetoscópio'], ['syringe', 'Seringa'], ['pill', 'Remédio'], ['activity', 'ECG'],
  ['eye', 'Olho'], ['ear', 'Ouvido'], ['bone', 'Osso'], ['droplet', 'Sangue'], ['thermometer', 'Febre'], ['microscope', 'Microscópio'],
  ['ambulance', 'Ambulância'], ['hospital', 'Hospital'], ['baby', 'Bebê'], ['wind', 'Respiração'], ['scan-eye', 'Exame'], ['flask-conical', 'Laboratório'],
  ['triangle-alert', 'Alerta'], ['circle-check', 'Certo'], ['circle-x', 'Errado'], ['lightbulb', 'Dica'], ['clock', 'Tempo'], ['timer', 'Cronômetro'],
  ['book-open', 'Estudo'], ['clipboard-list', 'Checklist'], ['target', 'Alvo'], ['zap', 'Choque'], ['shield-check', 'Segurança'], ['calculator', 'Escore'],
  ['chart-column', 'Dados'], ['percent', 'Porcentagem'], ['users', 'Pacientes'], ['siren', 'Emergência'], ['dna', 'DNA'], ['rotate-3d', 'Vertigem']];

/* ---------------- Estado ---------------- */
const $ = s => document.querySelector(s);
const LS = k => 'mcTalks_' + k;
/* armazenamento seguro (dentro do Claude o navegador pode recusar) */
const LSx = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }, del(k) { try { localStorage.removeItem(k); } catch (e) {} } };
/* rodando dentro do Claude (artifact)? Lá a IA e o download vêm do próprio Claude */
const IN_CLAUDE = !!(window.claude && window.claude.use) || !/(github\.io|^localhost|^127\.0\.0\.1)$/.test(location.hostname);
/* o Claude injeta window.claude um pouco depois de a página abrir: espera até 10 s e não guarda resposta vazia */
async function capUse(name) {
  for (let i = 0; i < 50 && !(window.claude && window.claude.use); i++) { if (!IN_CLAUDE) break; await new Promise(r => setTimeout(r, 200)); }
  if (!(window.claude && window.claude.use)) return null;
  try { return await window.claude.use(name); } catch (e) { return null; }
}
const _cap = {};
async function getCap(name) { if (_cap[name]) return _cap[name]; const v = await capUse(name); if (v) _cap[name] = v; return v; }
const getSample = () => getCap('sample');
const getDownloads = () => getCap('downloads');
const st = {
  brand: LSx.get(LS('brand')) || 'emergency',
  style: LSx.get(LS('style')) || 'classico',
  fmt: LSx.get(LS('fmt')) || 'feed',
  sel: 0, images: [], undo: [], cards: []
};
const profile = JSON.parse(LSx.get(LS('profile')) || '{}');
const brandOf = () => ({ ...BRANDS[st.brand], ...(profile[st.brand] || {}) });

/* ---------------- Imagens (IndexedDB) ---------------- */
const idb = (() => {
  let dbp;
  const open = () => dbp || (dbp = new Promise((res, rej) => {
    const r = indexedDB.open('maquinaCarrosseis', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('imgs', { keyPath: 'name' });
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  }));
  const tx = async (mode, fn) => { const db = await open(); return new Promise((res, rej) => { const t = db.transaction('imgs', mode); const out = fn(t.objectStore('imgs')); t.oncomplete = () => res(out && out.result); t.onerror = () => rej(t.error); }); };
  return { all: () => tx('readonly', s => s.getAll()), put: v => tx('readwrite', s => s.put(v)), del: k => tx('readwrite', s => s.delete(k)), clear: () => tx('readwrite', s => s.clear()) };
})();
const imgUrl = name => {
  if (!name) return null;
  const f = st.images.find(i => i.name.toLowerCase() === String(name).toLowerCase());
  if (f) return f.url;
  if (/[./]/.test(name)) return name;
  return null;
};

/* ---------------- Ícones Lucide ---------------- */
const icoCache = JSON.parse(LSx.get(LS('icons')) || '{}');
const icoWait = {};
function iconSvg(name) {
  name = String(name || '').trim().toLowerCase();
  const up = imgUrl(name);
  if (up) return `<img src="${up}" alt="">`;
  if (window.ICONS_SVG && ICONS_SVG[name]) return ICONS_SVG[name];
  if (icoCache[name]) return icoCache[name];
  if (IN_CLAUDE) return '<span class="ico-ph"></span>'; // dentro do Claude a página não baixa nada de fora
  if (!icoWait[name]) icoWait[name] = fetch(`https://cdn.jsdelivr.net/npm/lucide-static@0.469.0/icons/${encodeURIComponent(name)}.svg`)
    .then(r => r.ok ? r.text() : Promise.reject())
    .then(t => {
      icoCache[name] = t.replace(/<!--[\s\S]*?-->/g, '').replace(/\s(width|height|class)="[^"]*"/g, '').trim();
      try { LSx.set(LS('icons'), JSON.stringify(icoCache)); } catch (e) {}
      scheduleRender();
    }).catch(() => { icoCache[name] = '<span class="ico-ph"></span>'; scheduleRender(); });
  return '<span class="ico-ph"></span>';
}

/* ---------------- Roteiro → cards ---------------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(?!\s)(.+?)\*/g, '<em>$1</em>');
const SEP = /^[ \t]*---[ \t]*$/m;

function splitChunks(src) { return src.replace(/\r/g, '').split(/^[ \t]*---[ \t]*$/m); }

function parseCard(raw, idx) {
  const c = { dir: {}, blocks: [] };
  const push = (b) => {
    const last = c.blocks[c.blocks.length - 1];
    const groups = { item: 'list', row: 'rows', stat: 'stats' };
    if (groups[b.t]) {
      if (last && last.t === groups[b.t]) last.items.push(b);
      else c.blocks.push({ t: groups[b.t], items: [b] });
    } else c.blocks.push(b);
  };
  for (const line of raw.split('\n')) {
    const t = line.trim(); if (!t) continue;
    let m;
    if ((m = t.match(/^@([\wçãéáíóú-]+)\s*(.*)$/i))) { c.dir[m[1].toLowerCase()] = m[2].trim() || true; continue; }
    if (t.startsWith('## ')) push({ t: 'h2', x: t.slice(3) });
    else if (t.startsWith('# ')) push({ t: 'h1', x: t.slice(2) });
    else if ((m = t.match(/^=(!)?(?:\((\d)\))?\s*(.*)$/))) {
      const parts = m[3].split('|'); const v = parts.length > 1 ? parts.pop().trim() : '';
      push({ t: 'row', hl: !!m[1], lv: m[2], lb: parts.join('|').trim(), v });
    }
    else if ((m = t.match(/^\[(.*)\]$/)) && m[1].includes('|')) {
      const [lb, v, n] = m[1].split('|').map(s => s.trim()); push({ t: 'stat', lb, v, n });
    }
    else if ((m = t.match(/^!\[(.+)\]$/))) push({ t: 'img', name: m[1].trim() });
    else if ((m = t.match(/^[-•–]\s+(.*)$/)) || (m = t.match(/^(\d+)[.)]\s+(.*)$/))) {
      const num = /^\d/.test(t) ? m[1] : null; let rest = num ? m[2] : m[1]; let ic = null, mm;
      if ((mm = rest.match(/^\{([\w-]+)\}\s*(.*)$/))) { ic = mm[1]; rest = mm[2]; }
      let tm = '', tx = rest; const ci = rest.indexOf(':');
      if (ci > 0 && ci < 48 && !rest.slice(0, ci).includes('**')) { tm = rest.slice(0, ci + 1); tx = rest.slice(ci + 1).trim(); }
      push({ t: 'item', num, ic, tm, tx });
    }
    else if (t.startsWith('> ')) push({ t: 'co', x: t.slice(2) });
    else if (t.startsWith('! ')) { const r = t.slice(2); const ci = r.indexOf(':'); push({ t: 'al', tm: ci > 0 && ci < 40 ? r.slice(0, ci + 1) : '', x: ci > 0 && ci < 40 ? r.slice(ci + 1).trim() : r }); }
    else if (t.startsWith('_ ')) push({ t: 'nt', x: t.slice(2) });
    else push({ t: 'p', x: t });
  }
  const d = c.dir;
  c.type = d.final ? 'final' : (d.capa || (idx === 0 && !d.conteudo)) ? 'capa' : 'conteudo';
  if (c.type === 'capa' && typeof d.capa === 'string') d.imagem = d.imagem || d.capa;
  return c;
}

/* ---------------- Render de cada arte ---------------- */
function blocksHTML(c) {
  const out = [];
  for (const b of c.blocks) {
    if (b.t === 'h1') out.push(`<h1>${fmt(b.x)}</h1>`);
    else if (b.t === 'h2') out.push(`<h2>${fmt(b.x)}</h2>`);
    else if (b.t === 'p') out.push(`<p>${fmt(b.x)}</p>`);
    else if (b.t === 'list') out.push(`<div class="list">${b.items.map(i => `<div class="it">${i.ic ? `<span class="ic">${iconSvg(i.ic)}</span>` : i.num ? `<span class="nb">${esc(i.num)}</span>` : (st.style === 'glass' || !i.tm) ? '<span class="bl"></span>' : ''}<div>${i.tm ? `<span class="tm">${fmt(i.tm)}</span> ` : ''}${fmt(i.tx)}</div></div>`).join('')}</div>`);
    else if (b.t === 'rows') out.push(`<div class="rows">${b.items.map(r => `<div class="row">${r.lv ? `<span style="color:var(--ac)">${DOT(r.lv)}</span>` : ''}<span class="lb">${fmt(r.lb)}</span>${r.v ? `<span class="pv${r.hl ? ' hl' : ''}">${fmt(r.v)}</span>` : ''}</div>`).join('')}</div>`);
    else if (b.t === 'stats') out.push(`<div class="stats">${b.items.map(s => `<div class="st"><small>${fmt(s.lb || '')}</small><strong>${fmt(s.v || '')}</strong>${s.n ? `<i>${fmt(s.n)}</i>` : ''}</div>`).join('')}</div>`);
    else if (b.t === 'co') out.push(`<div class="co">${st.style === 'glass' ? ARROW_C : ARROW}<span>${fmt(b.x)}</span></div>`);
    else if (b.t === 'al') out.push(`<p class="al">${b.tm ? `<span class="tm">${fmt(b.tm)}</span> ` : ''}${fmt(b.x)}</p>`);
    else if (b.t === 'nt') out.push(`<p class="nt">${fmt(b.x)}</p>`);
    else if (b.t === 'img') { const u = imgUrl(b.name); out.push(u ? `<div class="fig"><img src="${esc(u)}" alt=""></div>` : `<p class="nt">[imagem "${esc(b.name)}" não encontrada]</p>`); }
  }
  return out.join('');
}

const ACTS = () => `<div class="acts">${[['bookmark', 'Salve'], ['send', 'Compartilhe'], ['message-circle', 'Comente']].map(([i, l]) => `<span>${iconSvg(i)}${l}</span>`).join('')}</div>`;

function artHTML(c, i, n, theme) {
  const B = brandOf(), [W, H] = FORMATS[st.fmt], gl = st.style === 'glass';
  const vars = `--H:${H}px;--acD:${B.acD};--acL:${B.acL};--acF:${B.acF};--acOn:${B.acOn};--acRGB:${B.rgb};--padB:${st.fmt === 'story' ? 160 : 0}px`;
  const last = i === n - 1;
  const d = c.dir;
  const scale = d.escala ? Math.max(50, Math.min(140, parseFloat(d.escala))) / 100 : 1;
  const figTop = c.type === 'conteudo' && d.imagem ? (() => { const u = imgUrl(d.imagem); return u ? `<div class="fig"><img src="${esc(u)}" alt="" style="object-position:${esc(d.foco || '50% 50%')}"></div>` : ''; })() : '';
  const badge = d.icone ? `<div class="badge">${iconSvg(d.icone)}</div>` : '';

  if (c.type === 'capa') {
    const u = imgUrl(d.imagem);
    const ph = u ? `<img class="ph" src="${esc(u)}" alt="" style="object-position:${esc(d.foco || '50% 30%')}">` : `<div class="noph">Arraste a foto da capa<br>em cima deste card</div>`;
    const h1 = c.blocks.find(b => b.t === 'h1'), ps = c.blocks.filter(b => b.t === 'p' || b.t === 'h2');
    const txt = `<h1>${h1 ? fmt(h1.x) : ''}</h1>${ps.map(p => `<p>${fmt(p.x)}</p>`).join('')}`;
    if (gl) return `<div class="art gl cover t-dark" style="${vars};--s:${scale}" data-s="${scale}">${ph}<div class="shade"></div><div class="glow g1"></div>
      <header class="gh">${logoGl(B, B.acD)}<span class="cnt">${String(i + 1).padStart(2, '0')}<i>/${String(n).padStart(2, '0')}</i></span></header>
      <div class="cv fitbox"><span class="kick"><i></i>${esc(typeof d.selo === 'string' ? d.selo : B.area)}</span>${txt}</div>
      <footer class="gf"><div class="prog">${progress(i, n)}</div><span class="swipe">Arraste ${ARROW}</span></footer></div>`;
    return `<div class="art cl cover t-dark" style="${vars};--s:${scale}" data-s="${scale}">${ph}<div class="shade"></div>
      <div class="cv fitbox"><svg class="arc3" viewBox="105 155 1070 934"><path fill="${B.acF}" d="${ARC}"/></svg>${txt}</div>${footCl(B, last, true)}</div>`;
  }

  const body = figTop + blocksHTML(c) + (c.type === 'final' ? ACTS() : '');
  if (gl) return `<div class="art gl t-${theme}" style="${vars};--s:${scale}" data-s="${scale}"><div class="glow g1"></div><div class="glow g2"></div><div class="grid"></div>${PETAL}
    <header class="gh">${logoGl(B, B.acF)}<span class="cnt">${String(i + 1).padStart(2, '0')}<i>/${String(n).padStart(2, '0')}</i></span></header>
    <main class="gzone"><div class="fit">${badge}${body}</div></main>
    <footer class="gf"><div class="prog">${progress(i, n)}</div><span class="hdl">${esc(B.handle)}</span>${last ? '' : `<span class="swipe">${ARROW}</span>`}</footer></div>`;
  return `<div class="art cl t-${theme}" style="${vars};--s:${scale}" data-s="${scale}"><div class="tex"></div>
    <header class="hd"><span class="av">${flower(B.acOn, 44)}</span><div><b>${esc(B.nome)}</b><small>${esc(B.handle)}</small></div></header>
    <main class="zone"><div class="box">${badge}<div class="fit">${body}</div></div></main>${footCl(B, last)}</div>`;
}
const progress = (i, n) => Array.from({ length: n }, (_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('');
const footCl = (B, last) => `<footer class="ft">${flower(B.acF, 74)}<span class="wm">${esc(B.w1)}<b>talks</b></span><i class="ln"></i>${last ? '' : CHEV('var(--ac)')}</footer>`;

/* ---------------- Ajuste automático do tamanho do texto ---------------- */
function overflows(art) {
  const r = art.getBoundingClientRect(), k = r.width / 1080;
  if (art.classList.contains('cover')) {
    const cv = art.querySelector('.cv').getBoundingClientRect();
    return (cv.top - r.top) / k < (art.classList.contains('gl') ? 190 : 120);
  }
  if (art.classList.contains('cl')) { const z = art.querySelector('.zone'), b = art.querySelector('.box'); return b.offsetHeight > z.clientHeight + 1; }
  const z = art.querySelector('.gzone'), f = art.querySelector('.fit'); return f.offsetHeight > z.clientHeight + 1;
}
function fitArt(art, warnEl) {
  let s = parseFloat(art.dataset.s) || 1; art.style.setProperty('--s', s);
  let guard = 0;
  while (overflows(art) && s > 0.62 && guard++ < 40) { s = Math.round((s - 0.03) * 100) / 100; art.style.setProperty('--s', s); }
  const bad = overflows(art);
  if (warnEl) warnEl.textContent = bad ? 'Texto não coube: encurte ou divida o card.' : (s < (parseFloat(art.dataset.s) || 1) - 0.2 ? 'Muito texto: a letra ficou pequena.' : '');
}

/* ---------------- Render geral ---------------- */
const src = $('#src'), strip = $('#strip');
let rTimer;
function scheduleRender() { clearTimeout(rTimer); rTimer = setTimeout(render, 120); }

function themesFor(cards) {
  let k = 0;
  return cards.map(c => {
    if (c.type === 'capa') return 'dark';
    const auto = k++ % 2 === 0 ? 'dark' : 'light';
    const t = String(c.dir.tema || '').toLowerCase();
    return t.startsWith('cl') ? 'light' : t.startsWith('es') ? 'dark' : auto;
  });
}

function render() {
  const chunks = splitChunks(src.value);
  st.cards = chunks.map(parseCard);
  const n = st.cards.length, themes = themesFor(st.cards);
  const z = parseFloat($('#zoom').value), [W, H] = FORMATS[st.fmt];
  if (st.sel >= n) st.sel = n - 1;
  strip.innerHTML = st.cards.map((c, i) => `
    <div class="slot${i === st.sel ? ' sel' : ''}" data-i="${i}">
      <div class="frame" style="width:${W * z}px;height:${H * z}px"><div class="scaler" style="transform:scale(${z});transform-origin:0 0">${artHTML(c, i, n, themes[i])}</div></div>
      <div class="meta"><span class="n"><b>${String(i + 1).padStart(2, '0')}</b> · ${c.type === 'capa' ? 'Capa' : c.type === 'final' ? 'Final' : themes[i] === 'dark' ? 'Escuro' : 'Claro'}</span>
        ${c.type !== 'capa' ? `<button data-a="tema" title="Trocar claro/escuro">${SV.tema}</button>` : ''}
        <button data-a="esq" title="Mover para a esquerda">${SV.esq}</button><button data-a="dir" title="Mover para a direita">${SV.dir}</button>
        <button data-a="dup" title="Duplicar">${SV.dup}</button><button data-a="del" title="Excluir card">${SV.del}</button>
        <button data-a="png" title="Baixar PNG deste card">${SV.png}</button></div>
      <div class="warn"></div>
    </div>`).join('');
  strip.querySelectorAll('.slot').forEach(sl => fitArt(sl.querySelector('.art'), sl.querySelector('.warn')));
  $('#info').textContent = `${n} cards · ${STYLES[st.style]} · ${W}×${H}`;
  updatePos();
  LSx.set(LS('src'), src.value);
}
const SV = {
  tema: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg>',
  esq: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>',
  dir: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg>',
  dup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
  del: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  png: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 3v12m0 0 5-5m-5 5-5-5M4 19h16"/></svg>'
};

/* ---------------- Edição do roteiro ---------------- */
function pushUndo() { st.undo.push(src.value); if (st.undo.length > 60) st.undo.shift(); }
function setSrc(v, keepUndo) { if (!keepUndo) pushUndo(); src.value = v; render(); }
const joinChunks = arr => arr.map(s => s.trim()).join('\n\n---\n\n') + '\n';
function chunkStart(i) {
  const re = /^[ \t]*---[ \t]*$/gm; let k = 0, m;
  if (i === 0) return 0;
  while ((m = re.exec(src.value))) { if (++k === i) return m.index + m[0].length + 1; }
  return src.value.length;
}
function caretCard() { return (src.value.slice(0, src.selectionStart).match(/^[ \t]*---[ \t]*$/gm) || []).length; }
function updatePos() { $('#cardPos').textContent = `Card ${st.sel + 1} de ${st.cards.length}`; }
function select(i, moveCaret) {
  st.sel = i;
  strip.querySelectorAll('.slot').forEach(s => s.classList.toggle('sel', +s.dataset.i === i));
  updatePos();
  if (moveCaret) {
    const p = chunkStart(i); src.focus(); src.setSelectionRange(p, p);
    const lh = 20.5, line = src.value.slice(0, p).split('\n').length; src.scrollTop = Math.max(0, (line - 2) * lh);
  }
}
function setDir(i, key, val) {
  const ch = splitChunks(src.value);
  let lines = ch[i].trim().split('\n').filter(l => !new RegExp('^\\s*@' + key + '(\\s|$)', 'i').test(l));
  if (val != null) lines.unshift(`@${key} ${val}`);
  ch[i] = lines.join('\n'); setSrc(joinChunks(ch));
}
function insertSnippet(snip) {
  const s = src.selectionStart, e = src.selectionEnd, v = src.value;
  let ins = snip;
  if (!snip.startsWith('\n')) { const before = v.slice(0, s); if (before && !before.endsWith('\n')) ins = '\n' + ins; ins += '\n'; }
  if (snip.startsWith('@')) { // diretivas vão para o topo do card
    const p = chunkStart(caretCard()); const lead = v.slice(p).match(/^\s*/)[0].length;
    pushUndo(); src.value = v.slice(0, p + lead) + snip + '\n' + v.slice(p + lead); render(); return;
  }
  pushUndo(); src.value = v.slice(0, s) + ins + v.slice(e); src.focus(); src.setSelectionRange(s + ins.length, s + ins.length); render();
}

const SNIPS = [['+ Card', '\n\n---\n\n# Título com *destaque*\nTexto do card com **negrito**.'], ['Título', '# Título com *destaque*'], ['Subtítulo', '## Subtítulo:'],
  ['Texto', 'Texto com **negrito** e *cor da marca*.'], ['Item', '- Termo: explicação'], ['Item c/ ícone', '- {heart-pulse} Termo: explicação'], ['Numerado', '1. Primeiro passo'],
  ['Pontuação', '= Critério: | +1'], ['Pont. destaque', '=! Critério: | −5'], ['Nível ○◐●', '=(1) Baixo risco: | 0%'], ['Números', '[Sensibilidade: | 100% | nota opcional]'],
  ['Chamada ›', '> Frase que puxa para o próximo card'], ['Atenção', '! Atenção: texto do alerta'], ['Rodapé', '_ *Nota de rodapé'], ['Foto no card', '![nome-da-foto]'],
  ['Ícone do card', '@icone brain'], ['Tema claro', '@tema claro'], ['Tema escuro', '@tema escuro'], ['Letra menor', '@escala 90'], ['Card final', '\n\n---\n\n@final\n# Salve este post *para o plantão*\nCompartilhe com um colega que precisa ver isso.']];

const GUIDE = [['---', 'Separa um card do outro'], ['# Título *cor*', 'Título. Entre *asteriscos* = cor da marca'], ['## Subtítulo', 'Subtítulo em negrito'],
  ['**negrito**', 'Negrito dentro do texto'], ['- Termo: texto', 'Item; o que vem antes de ":" fica colorido'], ['- {brain} Termo: texto', 'Item com ícone'], ['1. texto', 'Item numerado'],
  ['= Rótulo | +1', 'Linha de pontuação'], ['=! Rótulo | −5', 'Pontuação em destaque (cor)'], ['=(1) / =(2) / =(3)', 'Nível de risco ○ ◐ ●'],
  ['[Rótulo | 100% | nota]', 'Caixa de número grande (lado a lado)'], ['> frase', 'Chamada com seta'], ['! Atenção: texto', 'Alerta'], ['_ texto', 'Nota de rodapé pequena'],
  ['![foto]', 'Foto dentro do card'], ['@capa foto', 'Card de capa com foto de fundo (o 1º card já é capa)'], ['@foco 50% 20%', 'Ponto de foco da foto'],
  ['@imagem foto', 'Foto no topo do card'], ['@icone nome', 'Ícone em destaque no card'], ['@tema claro|escuro', 'Força o fundo (padrão: intercala)'],
  ['@escala 90', 'Tamanho do texto em % (a máquina já reduz sozinha)'], ['@final', 'Card de fechamento (salve/compartilhe)']];

/* ---------------- Montagem sem IA ---------------- */
function montarSemIA(raw) {
  raw = raw.replace(/\r/g, '').replace(/[️‍]/g, '').trim(); if (!raw) return '';
  // cabeçalhos soltos que os professores usam ("# CONTEÚDO:", "Cards:")
  const HEAD = /^[#*\s]*(conte[úu]do|cards?|flash\s*cards?|roteiro|texto|carross[eé]l|l[âa]minas?|slides?)\s*:?\s*\**\s*$/i;
  // marcador de card: "Card 2", "🎴 FLASHCARD 1:", "Lâmina 3 -", "Slide 4)", "**Card 5**"
  const MARK = /^[^\p{L}\p{N}\n]*(?:flash\s*card|card|cart[ãa]o|l[âa]mina|slide|p[áa]gina|tela|post|parte)\s*(?:n[ºo°.]?\s*)?0?\d+\s*(\([^)\n]*\))?\s*\**\s*[:.\-–—)]?\**[ \t]*/gimu;
  let parts, capaMarcada = false, temPre = false;
  if (SEP.test(raw)) parts = splitChunks(raw);
  else {
    const idx = []; let m; while ((m = MARK.exec(raw))) { idx.push([m.index, m[0].length]); if (idx.length === 1 && /capa/i.test(m[1] || '')) capaMarcada = true; }
    if (idx.length) {
      parts = idx.map(([p, l], k) => raw.slice(p + l, k + 1 < idx.length ? idx[k + 1][0] : raw.length));
      const pre = raw.slice(0, idx[0][0]).split('\n').filter(l => !HEAD.test(l)).join('\n').trim();
      if (pre) { parts.unshift(pre); temPre = true; }
    } else parts = raw.split(/\n\s*\n\s*\n/);
  }
  const clean = l => l.replace(/^[\p{Extended_Pictographic}\s]+/u, '').replace(/^\*\*(.+)\*\*$/, '$1').replace(/^(t[íi]tulo|subt[íi]tulo|tema)\s*:\s*/i, '').trim();
  const bullet = l => l.replace(/^(?:[*•●▪◦‣∙→➔➜✓✔✅☑–—-]|\p{Extended_Pictographic})\s+/u, '- ');
  const cards = parts.map(p => p.split('\n').map(l => l.trim()).filter(l => l && !HEAD.test(l)));
  // capa: o texto antes do 1º card, ou o card marcado "(capa)", ou um 1º card curto sem itens
  const first = cards[0] || [];
  const firstIsCapa = temPre || capaMarcada || (SEP.test(raw)) || (first.length <= 2 && !first.some(l => /^([*•●▪\-–]|\d+[.)])\s/.test(l)));
  if (!firstIsCapa) cards.unshift(['Título da capa', 'Subtítulo da capa']);
  return joinChunks(cards.map((lines, k) => {
    if (!lines.length) return '';
    const out = k === 0 ? ['@capa'] : [];
    const isMark = l => /^([#=>!_\[@]|-\s|\d+[.)]\s)/.test(l);
    lines.forEach((l0, j) => {
      const l = bullet(l0);
      if (isMark(l) && !(j === 0 && /^#\s/.test(l))) { out.push(l); return; }
      if (j === 0) { out.push('# ' + clean(l.replace(/^#+\s*/, ''))); return; }
      if (/^.{2,45}:$/.test(l)) { out.push('## ' + clean(l)); return; }
      out.push(k === 0 ? clean(l) : l);
    });
    return out.join('\n');
  }).filter(Boolean));
}

/* ---------------- IA (Claude) ---------------- */
const SYSTEM = `Você monta carrosséis de conteúdo médico para Instagram do Grupo Talks (marcas Emergency Talks, Intensive Talks, Ped Talks e Clinic Talks). O público são médicos. Você trabalha sobre um ROTEIRO em texto com uma sintaxe própria, que a ferramenta transforma em artes no padrão da marca.

SINTAXE DO ROTEIRO
- Uma linha só com --- separa um card do outro. O primeiro card é a capa.
- Diretivas (no topo do card): @capa nome-da-foto | @foco 50% 30% | @imagem nome-da-foto | @icone nome-lucide | @tema claro ou @tema escuro | @escala 90 | @final
- # Título  (trecho entre *asteriscos* sai na cor da marca)
- ## Subtítulo
- Texto comum = parágrafo; **negrito**; *cor da marca*
- - Termo: explicação   (o termo antes de ":" sai colorido). Com ícone: - {brain} Termo: explicação
- 1. item numerado
- = Rótulo: | +1   (linha de pontuação com valor à direita); =! Rótulo | −5 destaca o valor; =(1) =(2) =(3) mostram nível de risco baixo/intermediário/alto
- [Rótulo: | 100% | nota opcional]   caixas de número grande, lado a lado quando em linhas seguidas
- > frase   chamada com seta (gancho para o próximo card)
- ! Atenção: texto   alerta
- _ texto   nota de rodapé pequena
- ![nome-da-foto]   foto dentro do card
Ícones: use SOMENTE estes nomes: ${ICONS.map(i => i[0]).join(", ")}.

PADRÃO EDITORIAL
- Capa: título curto e forte (de 2 a 6 palavras, pode ser pergunta) com 1 ou 2 palavras em *cor*, e 1 linha de subtítulo.
- Cards de conteúdo: um título por card, textos curtos e escaneáveis; cabe no máximo uns 90 palavras por card. Termine os cards com uma chamada (>) quando fizer sentido puxar o próximo.
- Português do Brasil, tom técnico e direto, sem emojis, sem hashtags.
- NUNCA invente dados clínicos, números, doses, referências ou conclusões que não estejam no material. Se faltar algo, deixe como está. Corrija apenas português e organização.
- Mantenha as diretivas e as fotos existentes, a não ser que o pedido diga o contrário.

RESPOSTA
Responda exatamente neste formato, sem nada antes ou depois:
<roteiro>
(o roteiro completo, todos os cards)
</roteiro>
<resumo>(uma ou duas frases dizendo o que você fez)</resumo>`;

async function claude(userText) {
  let text, cut = false;
  const sample = await getSample();
  if (sample) {
    // dentro do Claude: usa o Claude da conta de quem abriu a página (pede autorização na 1ª vez)
    try { const r = await sample(`${SYSTEM}\n\n---\n\n${userText}`, { modelTier: 'complex', cache: false }); text = r.text || ''; cut = !!r.truncated; }
    catch (e) {
      if (e && e.code === 'not_granted') throw new Error('A IA não foi autorizada nesta página. Clique de novo e permita o uso do Claude.');
      if (e && e.code === 'rate_limited') throw new Error('O limite de uso do Claude da sua conta foi atingido. Tente de novo mais tarde.');
      throw new Error((e && e.message) || 'Erro na IA.');
    }
  } else {
    if (IN_CLAUDE) throw new Error('A IA do Claude não respondeu nesta página. Abra pelo link do claude.ai, logado na sua conta, e recarregue.');
    const key = LSx.get(LS('key'));
    if (!key) { openTab('ajustes'); $('#apiKey').focus(); throw new Error('Cole a chave da IA em Ajustes primeiro.'); }
    const { default: Anthropic } = await import('https://esm.sh/@anthropic-ai/sdk');
    const client = new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true });
    const params = { model: 'claude-opus-5-5', max_tokens: 16000, output_config: { effort: 'medium' }, system: SYSTEM, messages: [{ role: 'user', content: userText }] };
    let msg;
    try { msg = await client.beta.messages.create({ ...params, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' }); }
    catch (e) { if (e && e.status === 400) msg = await client.messages.create(params); else throw e; }
    if (msg.stop_reason === 'refusal') throw new Error('A IA não aceitou este pedido. Reformule e tente de novo.');
    text = msg.content.filter(b => b.type === 'text').map(b => b.text).join(''); cut = msg.stop_reason === 'max_tokens';
  }
  const r = text.match(/<roteiro>\s*([\s\S]*?)\s*<\/roteiro>/), s = text.match(/<resumo>\s*([\s\S]*?)\s*<\/resumo>/);
  if (cut) throw new Error('A resposta ficou longa demais. Peça em partes.');
  if (!r) throw new Error('A resposta da IA veio fora do formato. Tente de novo.');
  return { roteiro: r[1].trim() + '\n', resumo: s ? s[1].trim() : 'Alteração aplicada.' };
}
const imgList = () => st.images.length ? 'Imagens disponíveis (use pelo nome): ' + st.images.map(i => `${i.name} (${i.kind})`).join(', ') : 'Nenhuma imagem enviada ainda.';
const ctxLine = () => { const B = brandOf(); return `Marca: ${B.nome} (${B.area}). Estilo visual: ${STYLES[st.style]}.`; };

function log(html, cls) { const d = document.createElement('div'); if (cls) d.className = cls; d.innerHTML = html; const l = $('#log'); if (l.firstElementChild && l.firstElementChild.classList.contains('hint')) l.innerHTML = ''; l.prepend(d); }
async function runAI(btn, userText, label) {
  const old = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="spin"></span> Pensando…'; $('#aiState').textContent = '';
  try {
    const { roteiro, resumo } = await claude(userText);
    setSrc(roteiro); log(`<b>${esc(label)}</b><br>${esc(resumo)}`); toast('Pronto! Confira a prévia.');
  } catch (e) { log(esc(e.message || String(e)), 'err'); toast(e.message || 'Erro na IA'); }
  finally { btn.disabled = false; btn.innerHTML = old; }
}

/* ---------------- Exportar ---------------- */
let shot;
const loadShot = () => shot || (shot = import('https://cdn.jsdelivr.net/npm/modern-screenshot@4/+esm'));
const slug = s => (s || 'carrossel').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'carrossel';
const baseName = () => { const c = st.cards[0]; const h = c && c.blocks.find(b => b.t === 'h1'); return `${st.brand}-${slug(h ? h.x.replace(/\*/g, '') : '')}`; };
async function pngOf(i) {
  const { domToBlob } = await loadShot();
  const art = strip.querySelector(`.slot[data-i="${i}"] .art`); const [W, H] = FORMATS[st.fmt];
  await document.fonts.ready;
  return domToBlob(art, { width: W, height: H, scale: 1, type: 'image/png' });
}
async function download(blob, name) {
  const d = await getDownloads();
  if (d) { try { await d.save({ filename: name, data: blob }); } catch (e) { toast("Download não concluído."); } return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); }
async function exportOne(i) { toast('Gerando PNG…'); try { download(await pngOf(i), `${baseName()}-${st.fmt}-${String(i + 1).padStart(2, '0')}.png`); } catch (e) { console.error(e); toast('Não consegui gerar o PNG.'); } }
async function exportAll(btn) {
  const old = btn.innerHTML; btn.disabled = true;
  try {
    const { default: JSZip } = await import('https://cdn.jsdelivr.net/npm/jszip@3.10.1/+esm');
    const zip = new JSZip(), dir = zip.folder(st.fmt), n = st.cards.length;
    for (let i = 0; i < n; i++) { btn.innerHTML = `<span class="spin"></span> ${i + 1}/${n}`; dir.file(`${String(i + 1).padStart(2, '0')}.png`, await pngOf(i)); }
    download(await zip.generateAsync({ type: 'blob' }), `${baseName()}-${st.fmt}.zip`); toast('ZIP baixado.');
  } catch (e) { console.error(e); toast('Não consegui gerar o ZIP.'); }
  finally { btn.disabled = false; btn.innerHTML = old; }
}

/* ---------------- Imagens: upload ---------------- */
const readURL = f => new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(f); });
async function shrink(url, max) {
  const im = new Image(); im.src = url; await im.decode();
  const k = Math.min(1, max / Math.max(im.width, im.height)); if (k === 1 && url.length < 2.5e6) return url;
  const c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
  c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
  return url.startsWith('data:image/png') ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.9);
}
async function addFiles(files) {
  const added = [];
  for (const f of files) {
    if (!f.type.startsWith('image/')) continue;
    const isIcon = /[ií]cone?|icon/i.test(f.name) || f.type === 'image/svg+xml';
    let base = slug(f.name.replace(/\.[^.]+$/, '')) || 'foto', name = base, k = 2;
    while (st.images.some(i => i.name === name)) name = `${base}-${k++}`;
    let url = await readURL(f); if (f.type !== 'image/svg+xml') url = await shrink(url, isIcon ? 512 : 2200);
    const rec = { name, url, kind: isIcon ? 'icone' : 'foto' }; st.images.push(rec); await idb.put(rec); added.push(rec);
  }
  drawImgs(); return added;
}
function drawImgs() {
  $('#imgs').innerHTML = st.images.map(i => `<div class="im ${i.kind === 'icone' ? 'icon' : ''}" title="${esc(i.name)}"><img src="${i.url}" alt=""><span>${esc(i.name)}</span><button class="use" data-n="${esc(i.name)}">Usar</button><button class="x" data-x="${esc(i.name)}">×</button></div>`).join('') || '<div class="hint" style="grid-column:1/-1">Nenhuma imagem ainda.</div>';
}
function useImage(name, i = st.sel) {
  const im = st.images.find(x => x.name === name); const c = st.cards[i]; if (!c) return;
  if (im && im.kind === 'icone') return setDir(i, 'icone', name);
  if (c.type === 'capa') { const ch = splitChunks(src.value); ch[i] = ch[i].replace(/^\s*@capa.*$/im, '').trim(); ch[i] = `@capa ${name}\n` + ch[i].split('\n').filter(l => !/^\s*@imagem(\s|$)/i.test(l)).join('\n'); setSrc(joinChunks(ch)); }
  else setDir(i, 'imagem', name);
}

/* ---------------- UI ---------------- */
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 2600); }
function openTab(t) { document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === t)); document.querySelectorAll('.pane').forEach(p => p.classList.toggle('on', p.id === 'p-' + t)); }
function applyChrome() {
  const B = brandOf(), r = document.documentElement.style;
  r.setProperty('--ac', B.acD); r.setProperty('--acRGB', B.rgb); r.setProperty('--acOn', B.acOn);
  $('#logoFlor').innerHTML = flower(B.acD, 30);
  $('#segBrand').innerHTML = Object.entries(BRANDS).map(([k, b]) => `<button data-b="${k}" class="${k === st.brand ? 'on' : ''}"><span class="sw" style="background:${b.acD}"></span>${b.nome.replace(' Talks', '')}</button>`).join('');
  $('#segStyle').innerHTML = Object.entries(STYLES).map(([k, l]) => `<button data-s="${k}" class="${k === st.style ? 'on' : ''}">${l}</button>`).join('');
  $('#segFmt').innerHTML = Object.entries(FORMATS).map(([k, f]) => `<button data-f="${k}" class="${k === st.fmt ? 'on' : ''}">${k[0].toUpperCase() + k.slice(1)} ${f[2]}</button>`).join('');
  $('#brandName').value = B.nome; $('#brandHandle').value = B.handle;
  $('#icons').innerHTML = ICONS.map(([n, l]) => `<button data-ic="${n}" title="${l} · ${n}">${iconSvg(n)}</button>`).join('');
}

$('#segBrand').onclick = e => { const b = e.target.closest('button'); if (!b) return; st.brand = b.dataset.b; LSx.set(LS('brand'), st.brand); applyChrome(); render(); };
$('#segStyle').onclick = e => { const b = e.target.closest('button'); if (!b) return; st.style = b.dataset.s; LSx.set(LS('style'), st.style); applyChrome(); render(); };
$('#segFmt').onclick = e => { const b = e.target.closest('button'); if (!b) return; st.fmt = b.dataset.f; LSx.set(LS('fmt'), st.fmt); applyChrome(); render(); };
$('#tabs').onclick = e => { const b = e.target.closest('button'); if (b) openTab(b.dataset.t); };
$('#zoom').oninput = () => { LSx.set(LS('zoom'), $('#zoom').value); render(); };
src.addEventListener('input', () => { scheduleRender(); });
['keyup', 'click'].forEach(ev => src.addEventListener(ev, () => { const i = caretCard(); if (i !== st.sel) { select(i); const sl = strip.querySelector(`.slot[data-i="${i}"]`); sl && sl.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }); } }));
src.addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); document.execCommand('insertText', false, '  '); } });

strip.addEventListener('click', e => {
  const sl = e.target.closest('.slot'); if (!sl) return; const i = +sl.dataset.i; const a = e.target.closest('button[data-a]');
  if (!a) return select(i, true);
  const ch = splitChunks(src.value), act = a.dataset.a;
  if (act === 'png') return exportOne(i);
  if (act === 'tema') { const th = themesFor(st.cards)[i]; return setDir(i, 'tema', th === 'dark' ? 'claro' : 'escuro'); }
  if (act === 'esq' && i > 0) { [ch[i - 1], ch[i]] = [ch[i], ch[i - 1]]; st.sel = i - 1; }
  else if (act === 'dir' && i < ch.length - 1) { [ch[i + 1], ch[i]] = [ch[i], ch[i + 1]]; st.sel = i + 1; }
  else if (act === 'dup') { ch.splice(i + 1, 0, ch[i].replace(/^\s*@capa.*$/im, '')); st.sel = i + 1; }
  else if (act === 'del') { if (ch.length < 2) return toast('O carrossel precisa de pelo menos 1 card.'); ch.splice(i, 1); toast(`Card ${i + 1} excluído. Desfazer volta.`); }
  else return;
  setSrc(joinChunks(ch));
});
strip.addEventListener('dragover', e => { const sl = e.target.closest('.slot'); if (!sl) return; e.preventDefault(); strip.querySelectorAll('.dragover').forEach(x => x.classList.remove('dragover')); sl.classList.add('dragover'); });
strip.addEventListener('dragleave', e => { const sl = e.target.closest('.slot'); sl && !sl.contains(e.relatedTarget) && sl.classList.remove('dragover'); });
strip.addEventListener('drop', async e => {
  const sl = e.target.closest('.slot'); if (!sl) return; e.preventDefault(); sl.classList.remove('dragover');
  const i = +sl.dataset.i; const added = await addFiles(e.dataTransfer.files); if (!added.length) return;
  select(i); useImage(added[0].name, i); toast(`"${added[0].name}" aplicada no card ${i + 1}`);
});

$('#tools').innerHTML = SNIPS.map(([l], k) => `<button data-k="${k}">${l}</button>`).join('');
$('#tools').onclick = e => { const b = e.target.closest('button'); if (b) insertSnippet(SNIPS[+b.dataset.k][1]); };
$('#guide').innerHTML = `<table>${GUIDE.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table>`;

const drop = $('#drop');
$('#file').onchange = async e => { await addFiles(e.target.files); e.target.value = ''; };
drop.addEventListener('dragover', e => { e.preventDefault(); drop.classList.add('over'); });
drop.addEventListener('dragleave', () => drop.classList.remove('over'));
drop.addEventListener('drop', async e => { e.preventDefault(); drop.classList.remove('over'); await addFiles(e.dataTransfer.files); render(); });
$('#imgs').onclick = async e => {
  const x = e.target.closest('[data-x]'), u = e.target.closest('[data-n]');
  if (x) { st.images = st.images.filter(i => i.name !== x.dataset.x); await idb.del(x.dataset.x); drawImgs(); render(); }
  else if (u) { useImage(u.dataset.n); toast(`Aplicada no card ${st.sel + 1}`); }
};
$('#icons').onclick = e => { const b = e.target.closest('[data-ic]'); if (b) { setDir(st.sel, 'icone', b.dataset.ic); toast(`Ícone no card ${st.sel + 1}`); } };

$('#btnUndo').onclick = () => { if (!st.undo.length) return toast('Nada para desfazer.'); src.value = st.undo.pop(); render(); toast('Desfeito.'); };
$('#btnZip').onclick = e => exportAll(e.currentTarget);
$('#btnMontar').onclick = () => { const r = montarSemIA($('#raw').value); if (!r) return toast('Cole o material primeiro.'); setSrc(r); st.sel = 0; openTab('roteiro'); toast('Carrossel montado. Ajuste no roteiro.'); };
$('#btnMontarIA').onclick = e => {
  const raw = $('#raw').value.trim(); if (!raw) return toast('Cole o material primeiro.');
  runAI(e.currentTarget, `${ctxLine()}\n${imgList()}\n\nMonte o roteiro do carrossel a partir do material do professor abaixo. Uma capa + um card por bloco de conteúdo. Use a sintaxe para destacar termos, escores, números e alertas; sugira um @icone por card quando ajudar. Se houver uma foto, use na capa.\n\nMATERIAL DO PROFESSOR:\n"""\n${raw}\n"""`, 'Montagem com IA').then(() => openTab('roteiro'));
};
const QUICK = ['Deixe os textos mais curtos e escaneáveis', 'Revise o português e padronize os títulos', 'Destaque em cor os termos-chave', 'Sugira um ícone para cada card', 'Capa mais chamativa (título em pergunta)', 'Adicione um card final de salve e compartilhe', 'Divida o card selecionado em dois'];
$('#quick').innerHTML = QUICK.map(q => `<button>${q}</button>`).join('');
$('#quick').onclick = e => { const b = e.target.closest('button'); if (b) { $('#ask').value = b.textContent; $('#ask').focus(); } };
$('#btnAsk').onclick = e => {
  const ask = $('#ask').value.trim(); if (!ask) return toast('Escreva o que você quer mudar.');
  const only = $('#onlySel').checked;
  runAI(e.currentTarget, `${ctxLine()}\n${imgList()}\nCard selecionado na tela: ${st.sel + 1}.\n\nPEDIDO: ${ask}${only ? `\nAltere SOMENTE o card ${st.sel + 1}; os demais devem voltar exatamente iguais.` : ''}\n\nROTEIRO ATUAL:\n${src.value}`, ask);
};
$('#apiKey').value = LSx.get(LS('key')) || '';
$('#apiKey').onchange = () => { const v = $('#apiKey').value.trim(); v ? LSx.set(LS('key'), v) : LSx.del(LS('key')); toast(v ? 'Chave salva neste navegador.' : 'Chave removida.'); };
$('#btnForget').onclick = () => { LSx.del(LS('key')); $('#apiKey').value = ''; toast('Chave apagada deste navegador.'); };
const saveProfile = () => { profile[st.brand] = { nome: $('#brandName').value.trim() || BRANDS[st.brand].nome, handle: $('#brandHandle').value.trim() || BRANDS[st.brand].handle }; LSx.set(LS('profile'), JSON.stringify(profile)); render(); };
$('#brandName').onchange = saveProfile; $('#brandHandle').onchange = saveProfile;

$('#btnSave').onclick = () => download(new Blob([JSON.stringify({ app: 'maquina-carrosseis-talks', v: 1, brand: st.brand, style: st.style, fmt: st.fmt, roteiro: src.value, images: st.images })], { type: 'application/json' }), `${baseName()}.carrossel.json`);
$('#openFile').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const d = JSON.parse(await f.text()); if (d.app !== 'maquina-carrosseis-talks') throw 0;
    for (const im of d.images || []) { if (!st.images.some(i => i.name === im.name)) { st.images.push(im); await idb.put(im); } }
    Object.assign(st, { brand: d.brand || st.brand, style: d.style || st.style, fmt: d.fmt || st.fmt });
    ['brand', 'style', 'fmt'].forEach(k => LSx.set(LS(k), st[k]));
    drawImgs(); applyChrome(); setSrc(d.roteiro || ''); toast('Projeto aberto.');
  } catch (_) { toast('Arquivo inválido.'); }
  e.target.value = '';
};
$('#btnNew').onclick = () => { { toast('Carrossel em branco. Desfazer volta o anterior.'); setSrc('@capa\n# Título da *capa*\nSubtítulo da capa\n\n---\n\n# Título do card *destaque*\nTexto do card.\n'); st.sel = 0; } };
$('#btnDemo').onclick = () => setSrc(DEMO);

/* ---------------- Exemplo (o carrossel HINTS × Sudbury) ---------------- */
const DEMO = `@capa demo/capa.jpg
@foco 50% 35%
# *HINTS* ou *SUDBURY?*
Você está usando a ferramenta certa no paciente com vertigem?

---

@icone scan-eye
# HINTS: *nem toda vertigem é indicação!*
O HINTS deve ser aplicado em pacientes com **síndrome vestibular aguda, sintomas contínuos e nistagmo,** por examinadores treinados.
## Achados sugestivos de causa central:
- Head Impulse: impulso cefálico normal.
- Nystagmus: nistagmo que muda de direção com o olhar.
- Test of Skew: desalinhamento vertical dos olhos.
> Mas e os pacientes que não se encaixam nesse perfil?

---

@icone calculator
# Conheça o *Sudbury Vertigo Risk Score*
Uma ferramenta de estratificação de risco de diagnósticos graves em pacientes com tontura, vertigem ou desequilíbrio na emergência.
## Pontuação:
= Sexo masculino: | +1
= Idade > 65 anos: | +1
= Diabetes mellitus: | +1
= Hipertensão arterial: | +3
= Déficit motor ou sensitivo: | +5
= Déficits neurológicos cerebelares*: | +6
=! Diagnóstico de VPPB: | −5
_ *Diplopia, disartria, disfagia, dismetria ou ataxia.

---

# Como interpretar *o escore?*
Em estudo multicêntrico de validação retrospectiva, publicado em 2025, com **4.559 pacientes**, o risco observado de diagnósticos graves foi:
=(1) Baixo risco (até 4 pontos): | 0%
=(2) Risco intermediário (5 a 8 pontos): | 0,9%
=!(3) Alto risco (9 pontos ou mais): | 16,7%

---

## Utilizando 5 pontos como limiar de risco:
[Sensibilidade: | 100% | (IC95%: 96,5–100%)]
[Especificidade: | 69,2%]
**Desfechos avaliados:** AVC, AIT, dissecção de artéria vertebral e tumor cerebral.
! Atenção: nenhum evento observado no grupo de baixo risco não significa risco zero na prática clínica.

---

# HINTS ou *Sudbury?*
## Não necessariamente um ou outro!
- HINTS: diferencia causas centrais e periféricas em pacientes selecionados com síndrome vestibular aguda.
- SUDBURY: estratifica o risco de diagnósticos graves em uma população mais ampla de pacientes com tontura.
O Sudbury é promissor, mas **não substitui a avaliação neurológica nem deve ser utilizado isoladamente para decidir a alta hospitalar.**
> Antes de escolher a ferramenta, escolha corretamente o paciente.
`;

/* ---------------- Tutorial de primeiro uso + ajuda "?" ---------------- */
const TOUR = [
  { t: null, title: 'Bem-vindo à Máquina de Carrosséis', text: 'Aqui você transforma o texto que o professor manda em um carrossel pronto, no padrão da marca. São 2 minutinhos de tour. Dá para rever quando quiser no botão <b>? Como usar</b>.' },
  { t: '#segBrand', title: '1. Escolha a marca', text: 'Emergency, Intensive, Ped ou Clinic. Muda a cor, a logo e o @ de todos os cards de uma vez.' },
  { t: '#segStyle', title: '2. Estilo e formato', text: '<b>Clássico</b> é o padrão atual dos nossos carrosséis. <b>Talks Glass</b> é o visual novo. Ao lado, escolha Feed 4:5, Quadrado ou Story.' },
  { t: '#p-material', tab: 'material', title: '3. Cole o material do professor', text: 'Cole o texto do jeito que ele mandou (Card 1, Card 2…) e clique em <b>Montar sem IA</b> (rápido, separa pelos números dos cards) ou <b>Montar com IA</b> (organiza destaques, escores e ícones).' },
  { t: '#src', tab: 'roteiro', title: '4. Ajuste no roteiro', text: 'Todo o carrossel vira este texto. Cada card fica entre linhas <code>---</code>. O que estiver entre <code>*asteriscos*</code> sai na cor da marca. Os botões de cima inserem cada tipo de bloco, sem precisar decorar nada.' },
  { t: '#strip', title: '5. Confira a prévia', text: 'Clique num card para ir até o texto dele. Embaixo de cada card: trocar claro/escuro, mover, duplicar, excluir e baixar o PNG. <b>Arraste uma foto em cima do card</b> para usá-la ali. Se o texto ficar grande, a letra diminui sozinha e aparece um aviso.' },
  { t: '#p-imagens', tab: 'imagens', title: '6. Fotos e ícones', text: 'Suba as fotos e os ícones que o professor mandou. <b>Usar</b> aplica no card selecionado. Os ícones prontos de baixo também entram com um clique.' },
  { t: '#p-ia', tab: 'ia', title: '7. Peça mudanças para a IA', text: 'Escreva como se fosse para uma pessoa: "deixa o card 3 mais curto", "capa mais chamativa". Para funcionar, cada pessoa cola a própria chave em <b>Ajustes</b>. <b>Desfazer</b> volta qualquer mudança.' },
  { t: '#btnZip', title: '8. Baixe e poste', text: '<b>Baixar todos</b> gera um ZIP com os PNGs na ordem do carrossel. Pronto! Os <b>?</b> espalhados pela tela explicam cada parte quando bater dúvida.' }
];
const HELP = {
  topo: ['Marca, estilo e formato', 'Os três seletores do topo valem para o carrossel inteiro:<ul><li><b>Marca</b>: cor, logo e @.</li><li><b>Estilo</b>: Clássico (padrão atual) ou Talks Glass (novo).</li><li><b>Formato</b>: Feed 4:5 (padrão do Instagram), Quadrado 1:1 ou Story 9:16.</li></ul>'],
  roteiro: ['Roteiro', 'O carrossel inteiro é este texto. Regras principais:<ul><li><code>---</code> sozinho na linha separa os cards. O 1º é a capa.</li><li><code># Título *cor*</code>: título, com trecho na cor da marca.</li><li><code>- Termo: texto</code>: item com o termo colorido.</li><li><code>= Critério | +1</code>: linha de pontuação; <code>=!</code> destaca.</li><li><code>&gt; frase</code>: chamada com seta.</li></ul>Os botões acima inserem cada bloco no ponto do cursor. A lista completa está no "Guia rápido", embaixo.'],
  montar: ['Montar a partir do material', '<b>Sem IA</b>: separa os cards pelos marcadores "Card 1", "Card 2" (ou "Lâmina", "Slide"). A 1ª linha de cada card vira título e linhas com "-" ou "•" viram itens. Funciona na hora.<br><br><b>Com IA</b>: lê o texto e organiza no padrão (títulos, destaques em cor, escores, alertas, ícones). Não inventa conteúdo clínico. Precisa de internet e da chave em Ajustes.<br><br>Depois de montar, ajuste no Roteiro.'],
  imagens: ['Fotos e ícones', '<ul><li>Arraste os arquivos para a área tracejada.</li><li><b>Usar</b> aplica no card selecionado: na capa vira fundo; nos outros cards, foto dentro do card.</li><li>Arquivo com "icone" no nome vira ícone.</li><li>Atalho: arraste a foto direto em cima do card na prévia.</li></ul>'],
  ia: ['Pedir alteração à IA', 'Escreva o que quer mudar, em português normal. Marque "Mexer só no card selecionado" para não tocar nos outros. Os botões de sugestão preenchem pedidos comuns. Cada alteração fica no histórico e <b>Desfazer</b> volta a versão anterior.'],
  chave: ['Chave da IA', 'A IA é o Claude (Anthropic). Cada pessoa usa a própria chave da API, criada em console.anthropic.com. Ela fica guardada só neste navegador. Em computador compartilhado, use "Esquecer chave" ao terminar.'],
  previa: ['Prévia', '<ul><li>Clique num card para ir até o texto dele no roteiro.</li><li>Botões embaixo: claro/escuro, mover, duplicar, excluir, baixar PNG.</li><li>Arraste uma foto em cima do card para aplicar.</li><li>A régua ao lado de "Prévia" muda o tamanho de visualização.</li><li>Aviso em laranja = texto grande demais para o card.</li></ul>']
};
if (IN_CLAUDE) {
  document.body.classList.add('in-claude');
  TOUR[7].text = 'Escreva como se fosse para uma pessoa: "deixa o card 3 mais curto", "capa mais chamativa". A IA usa o <b>Claude da sua própria conta</b>: na primeira vez ele pede sua autorização. <b>Desfazer</b> volta qualquer mudança.';
  HELP.montar[1] = HELP.montar[1].replace('Precisa de internet e da chave em Ajustes.', 'Usa o Claude da sua conta (na primeira vez pede autorização).');
}
let tourI = 0;
function tourShow() {
  const s = TOUR[tourI], tour = $('#tour'), spot = tour.querySelector('.spot'), tip = tour.querySelector('.tip');
  if (s.tab) openTab(s.tab);
  tour.classList.remove('hidden');
  $('#tStep').textContent = `Passo ${tourI + 1} de ${TOUR.length}`; $('#tTitle').textContent = s.title; $('#tText').innerHTML = s.text;
  $('#tBack').style.visibility = tourI ? 'visible' : 'hidden'; $('#tNext').textContent = tourI === TOUR.length - 1 ? 'Começar' : 'Próximo';
  const vw = innerWidth, vh = innerHeight, tw = 380;
  if (!s.t) { spot.style.cssText = `left:${vw / 2}px;top:${vh / 2}px;width:0;height:0`; tip.style.left = (vw - tw) / 2 + 'px'; tip.style.top = Math.max(20, vh / 2 - 110) + 'px'; return; }
  const r = $(s.t).getBoundingClientRect(), p = 8;
  const R = { l: Math.max(4, r.left - p), t: Math.max(4, r.top - p), w: Math.min(r.width + p * 2, vw - 8), h: Math.min(r.height + p * 2, vh - 8) };
  spot.style.cssText = `left:${R.l}px;top:${R.t}px;width:${R.w}px;height:${R.h}px`;
  requestAnimationFrame(() => {
    const th = tip.offsetHeight; let x, y;
    if (R.l + R.w + tw + 24 < vw) { x = R.l + R.w + 16; y = Math.min(Math.max(16, R.t), vh - th - 16); }
    else if (R.t + R.h + th + 20 < vh) { x = Math.min(Math.max(16, R.l), vw - tw - 16); y = R.t + R.h + 14; }
    else if (R.t - th - 20 > 0) { x = Math.min(Math.max(16, R.l), vw - tw - 16); y = R.t - th - 14; }
    else { x = Math.max(16, R.l + 24); y = Math.max(16, R.t + 24); }
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  });
}
function tourEnd() { $('#tour').classList.add('hidden'); LSx.set(LS('tour'), '1'); openTab('roteiro'); }
$('#tNext').onclick = () => { if (tourI < TOUR.length - 1) { tourI++; tourShow(); } else tourEnd(); };
$('#tBack').onclick = () => { if (tourI > 0) { tourI--; tourShow(); } };
$('#tSkip').onclick = tourEnd;
$('#btnTour').onclick = () => { tourI = 0; tourShow(); };
addEventListener('resize', () => { if (!$('#tour').classList.contains('hidden')) tourShow(); });
addEventListener('keydown', e => { if ($('#tour').classList.contains('hidden')) return; if (e.key === 'Escape') tourEnd(); if (e.key === 'ArrowRight') $('#tNext').click(); if (e.key === 'ArrowLeft') $('#tBack').click(); });

document.addEventListener('click', e => {
  const q = e.target.closest('[data-help]'), pop = $('#pop');
  if (!q) { if (!e.target.closest('#pop')) pop.classList.add('hidden'); return; }
  e.preventDefault(); e.stopPropagation();
  const [t, x] = HELP[q.dataset.help] || ['Ajuda', '']; pop.innerHTML = `<b>${t}</b>${x}`; pop.classList.remove('hidden');
  const r = q.getBoundingClientRect(), w = 340; let left = Math.min(Math.max(12, r.left - 20), innerWidth - w - 12), top = r.bottom + 10;
  pop.style.left = left + 'px'; pop.style.top = top + 'px';
  requestAnimationFrame(() => { if (top + pop.offsetHeight > innerHeight - 12) pop.style.top = Math.max(12, r.top - pop.offsetHeight - 10) + 'px'; });
}, true);

/* teste local: grava os PNGs em saida/ pelo servidor do computador */
if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.MC = {
  st, render, async saida(prefix = 'teste') { for (let i = 0; i < st.cards.length; i++) await fetch(`__saida/${prefix}-${String(i + 1).padStart(2, '0')}.png`, { method: 'POST', body: await pngOf(i) }); return st.cards.length; }
};

/* ---------------- Início ---------------- */
(async () => {
  $('#zoom').value = LSx.get(LS('zoom')) || 0.34;
  try { st.images = await idb.all() || []; } catch (e) { st.images = []; }
  drawImgs(); applyChrome();
  src.value = LSx.get(LS('src')) || DEMO;
  render();
  document.fonts.ready.then(render);
  if (!LSx.get(LS("tour"))) setTimeout(() => { tourI = 0; tourShow(); }, 700);
})();
