/* Aprender: o mapa é o braço do ukulele. Cada corda é um assunto, cada casa é uma parada, e qualquer parada abre em qualquer ordem.
   Parada praticada fica em dia por um tempo que cresce a cada volta (1, 2, 4, 8, 16, 30 dias). Depois pede uma revisão curta.
   Só há exercícios próprios e melodias em domínio público. O som do microfone é analisado aqui e nunca é gravado nem enviado. */
{
const { esc, diag, fingers, au, buf, click, arrow, INK, S, save } = window.Pulga;
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const espera = ms => new Promise(r => setTimeout(r, ms)), sorteia = a => a[Math.random() * a.length | 0];

/* ---------- conteúdo ---------- */
const F = { C: [0, 0, 0, 3], Am: [2, 0, 0, 0], G7: [0, 2, 1, 2], F: [2, 0, 1, 0], solta: [0, 0, 0, 0] };
const COR = { C: '#ffe14d', Am: '#ff9ccb', G7: '#7fe3e0', F: '#b5e66b' };
const SOLTA = [67, 60, 64, 69], NOTA = ['dó', 'dó#', 'ré', 'mi♭', 'mi', 'fá', 'fá#', 'sol', 'lá♭', 'lá', 'si♭', 'si'];
const notas = f => f.map((x, s) => SOLTA[s] + x), nome = m => NOTA[m % 12];
const DICA = {
  C: 'Dedo anelar na casa 3 da corda lá, a mais perto do chão. As outras ficam soltas.',
  Am: 'Dedo médio na casa 2 da corda sol, a mais perto do seu rosto. As outras ficam soltas.',
  G7: 'Indicador na casa 1 da corda mi. Médio na casa 2 da dó e anelar na casa 2 da lá. Forma um triângulo.',
  F: 'Deixe o médio como no Am e ponha o indicador na casa 1 da corda mi.',
};
const CORDAS = [
  { id: 'a', n: 'Acordes', l: 'A', bg: '#ffc629', sh: '#f7a90c' },
  { id: 'r', n: 'Ritmo', l: 'E', bg: '#ff9cc6', sh: '#ff7db0' },
  { id: 'o', n: 'Ouvido', l: 'C', bg: '#9cc4ff', sh: '#75a9f7' },
  { id: 'm', n: 'Músicas', l: 'G', bg: '#b5e66b', sh: '#97cf45' },
];
/* melodia: nota midi:tempos */
const mel = t => t.trim().split(/\s+/).map(x => x.split(':').map(Number));
const seq = t => t.trim().split(/\s+/).map(x => { const [c, b] = x.split(':'); return [c, +b]; });
const MUS = {
  frere: { t: 'Frère Jacques', de: 'Tradicional francesa', q: 'C:32', p: 'd-d-d-d-', bpm: 92, m: mel('60:1 62:1 64:1 60:1 60:1 62:1 64:1 60:1 64:1 65:1 67:2 64:1 65:1 67:2 67:.5 69:.5 67:.5 65:.5 64:1 60:1 67:.5 69:.5 67:.5 65:.5 64:1 60:1 60:1 55:1 60:2 60:1 55:1 60:2') },
  quintal: { t: 'Pulo no quintal', de: 'Da Pulga', q: 'C:4 Am:4 C:4 Am:4 C:4 Am:4 C:4 Am:4', p: 'd-d-d-d-', bpm: 84, m: mel('64:1 67:1 64:1 60:1 69:1 72:1 69:2 67:1 64:1 67:1 69:1 69:1 67:1 64:2 64:1 67:1 72:1 67:1 69:1 72:1 76:2 72:1 67:1 64:1 67:1 69:3 69:1') },
  ode: { t: 'Ode à alegria', de: 'Beethoven, 1824', q: 'C:4 G7:4 C:4 G7:4 C:4 G7:4 C:4 G7:2 C:2', p: 'd-d-d-d-', bpm: 84, m: mel('64:1 64:1 65:1 67:1 67:1 65:1 64:1 62:1 60:1 60:1 62:1 64:1 64:1.5 62:.5 62:2 64:1 64:1 65:1 67:1 67:1 65:1 64:1 62:1 60:1 60:1 62:1 64:1 62:1.5 60:.5 60:2') },
  estrela: { t: 'Brilha, brilha, estrelinha', de: 'Melodia francesa, 1761', q: 'C:4 F:2 C:2 F:2 C:2 G7:2 C:2 C:2 F:2 C:2 G7:2 C:2 F:2 C:2 G7:2 C:4 F:2 C:2 F:2 C:2 G7:2 C:2', p: 'd-d-d-d-', bpm: 76, m: mel('60:1 60:1 67:1 67:1 69:1 69:1 67:2 65:1 65:1 64:1 64:1 62:1 62:1 60:2 67:1 67:1 65:1 65:1 64:1 64:1 62:2 67:1 67:1 65:1 65:1 64:1 64:1 62:2 60:1 60:1 67:1 67:1 69:1 69:1 67:2 65:1 65:1 64:1 64:1 62:1 62:1 60:2') },
};
const jam = (q, p, bpm, x = {}) => ({ t: 'jam', q: seq(q), p, bpm, ...x });
const musica = (k, x = {}) => { const m = MUS[k]; return { t: 'jam', q: seq(m.q), p: m.p, bpm: m.bpm, m: m.m, n: m.t, de: m.de, ...x }; };
const som = c => ({ t: 'som', c }), pulo = (a, b, s = 30) => ({ t: 'pulo', a, b, s }), teo = k => ({ t: 'teo', k }), ouv = (k, n) => ({ t: 'ouv', k, n }), dorme = (...r) => ({ t: 'dorme', r });
/* c: corda, f: casa (1 e 2 são a fase 1; 3 e 4, a fase 2), usa: acordes necessários */
const PAR = [
  { id: 'a1', c: 'a', f: 1, n: 'C', d: 'Seu primeiro acorde', o: 'Fazer o acorde C e tocar junto com o tempo.', k: 'Fazer o C', usa: ['C'], s: [som('C'), jam('C:16', 'd-d-d-d-', 72), teo('acorde'), jam('C:16', 'd-d-d-d-', 96, { n: 'C mais rápido' })] },
  { id: 'a2', c: 'a', f: 2, n: 'Am', d: 'A primeira troca', o: 'Fazer o Am e trocar entre ele e o C sem parar.', k: 'Trocar entre C e Am', usa: ['C', 'Am'], s: [som('Am'), pulo('C', 'Am'), teo('menor'), jam('C:4 Am:4 C:4 Am:4', 'd-d-d-d-', 72)] },
  { id: 'a3', c: 'a', f: 3, n: 'G7', d: 'Ir e voltar para o C', o: 'Fazer o G7 e voltar para o C, a troca que termina muitas músicas.', k: 'Trocar entre C e G7', usa: ['C', 'G7'], s: [som('G7'), pulo('C', 'G7'), teo('tensao'), jam('C:4 G7:4 C:4 G7:4 C:4', 'd-d-d-d-', 66)] },
  { id: 'a4', c: 'a', f: 4, n: 'F', d: 'Fechar os 4 acordes', o: 'Fazer o F e tocar uma sequência com quatro acordes.', k: 'Tocar C, Am, F e G7 em sequência', usa: ['C', 'Am', 'F', 'G7'], s: [som('F'), pulo('Am', 'F'), teo('monte'), jam('C:4 Am:4 F:4 G7:4 C:4', 'd-d-d-d-', 66)] },
  { id: 'r1', c: 'r', f: 1, n: 'Pulso', d: 'Manter o tempo', o: 'Bater sempre no mesmo ritmo, até quando o som some.', k: 'Manter o pulso', usa: ['C'], s: [jam('C:16', 'd-d-d-d-', 76), teo('pulso'), dorme(4, 4, 8)] },
  { id: 'r2', c: 'r', f: 2, n: 'Pausa', d: 'Golpe e silêncio', o: 'Deixar tempos em silêncio sem perder a contagem.', k: 'Tocar com pausas', usa: ['C'], s: [jam('C:16', 'd---d---', 80, { n: 'Pausa no 2 e no 4' }), teo('grade'), jam('C:16', 'd-d---d-', 80, { n: 'Pausa só no 3' }), dorme(4, 8)] },
  { id: 'r3', c: 'r', f: 3, n: 'Para cima', d: 'O golpe da volta', o: 'Usar também a subida da mão, entre um tempo e outro.', k: 'Tocar golpes para cima', usa: ['C', 'Am'], s: [jam('C:16', 'dudududu', 62, { n: 'Desce e sobe' }), teo('grade'), jam('C:8 Am:8', 'd-dud-du', 70, { n: 'Desce e sobe com pausas' })] },
  { id: 'r4', c: 'r', f: 4, n: 'Balanço', d: 'Uma batida completa', o: 'Tocar uma batida muito usada no ukulele, com os quatro acordes.', k: 'Tocar a batida de balanço', usa: ['C', 'Am', 'F', 'G7'], s: [jam('C:16', 'd-du-udu', 60, { n: 'Balanço devagar' }), jam('C:16', 'd-du-udu', 84, { n: 'Balanço no ritmo' }), jam('C:4 Am:4 F:4 G7:4', 'd-du-udu', 66, { n: 'Balanço com 4 acordes' })] },
  { id: 'o1', c: 'o', f: 1, n: 'C ou Am', d: 'Diferenciar pelo som', o: 'Ouvir um acorde e dizer se é C ou Am.', k: 'Diferenciar C e Am de ouvido', usa: [], s: [teo('menor'), ouv('cor', 5)] },
  { id: 'o2', c: 'o', f: 2, n: 'Qual corda', d: 'Reconhecer as quatro', o: 'Ouvir uma corda solta e dizer qual foi.', k: 'Reconhecer as cordas soltas', usa: [], s: [teo('cordas'), ouv('corda', 6)] },
  { id: 'o3', c: 'o', f: 3, n: 'É o final?', d: 'Ouvir se acabou', o: 'Perceber se a música terminou ou se ainda falta um acorde.', k: 'Perceber o final de uma música', usa: [], s: [teo('tensao'), ouv('casa', 6)] },
  { id: 'o4', c: 'o', f: 4, n: 'Sequência', d: 'Tirar de ouvido', o: 'Ouvir quatro acordes e descobrir quais são.', k: 'Tirar uma sequência de ouvido', usa: [], s: [teo('monte'), ouv('seq', 3)] },
  { id: 'm1', c: 'm', f: 1, n: 'Frère Jacques', d: 'Só com o C', o: 'Tocar uma música inteira com um acorde só.', k: 'Tocar Frère Jacques', usa: ['C'], s: [musica('frere', { bpm: 76, lento: 1 }), musica('frere')] },
  { id: 'm2', c: 'm', f: 2, n: 'Pulo no quintal', d: 'Com C e Am', o: 'Tocar uma música com dois acordes, até sem olhar para eles.', k: 'Tocar Pulo no quintal', usa: ['C', 'Am'], s: [musica('quintal', { bpm: 66, lento: 1 }), pulo('C', 'Am'), musica('quintal'), musica('quintal', { cego: 1 })] },
  { id: 'm3', c: 'm', f: 3, n: 'Ode à alegria', d: 'Com C e G7', o: 'Acompanhar uma melodia de Beethoven com dois acordes.', k: 'Tocar Ode à alegria', usa: ['C', 'G7'], s: [musica('ode', { bpm: 62, lento: 1 }), pulo('C', 'G7'), musica('ode'), musica('ode', { cego: 1 })] },
  { id: 'm4', c: 'm', f: 4, n: 'Estrelinha', d: 'Com C, F e G7', o: 'Tocar uma música com três acordes e trocas rápidas.', k: 'Tocar Brilha, brilha, estrelinha', usa: ['C', 'F', 'G7'], s: [musica('estrela', { bpm: 54, lento: 1 }), pulo('C', 'F'), musica('estrela'), musica('estrela', { cego: 1 })] },
];
const NTEO = { acorde: 'Ouvir as notas do C', menor: 'Comparar C e Am', tensao: 'Comparar G7 e C', monte: 'Montar uma sequência', pulso: 'Bater 8 vezes por igual', grade: 'Montar uma batida', cordas: 'Ouvir as quatro cordas' }, NOUV = { cor: 'Adivinhar: C ou Am?', corda: 'Adivinhar a corda', casa: 'Adivinhar: terminou?', seq: 'Descobrir a sequência', qual: 'Adivinhar o acorde' };
const nomeE = s => s.t == 'som' ? `Aprender o ${s.c}` : s.t == 'pulo' ? `Trocar entre ${s.a} e ${s.b} por ${s.s} segundos` : s.t == 'teo' ? NTEO[s.k] : s.t == 'ouv' ? NOUV[s.k] : s.t == 'dorme' ? 'Manter o tempo no silêncio' : s.m ? `Tocar ${s.n}${s.lento ? ' devagar' : s.cego ? ' de memória' : ''}` : `Tocar: ${s.n || [...new Set(s.q.map(x => x[0]))].join(', ') + ' no tempo'}`;
const par = id => PAR.find(p => p.id == id), corda = id => CORDAS.find(c => c.id == id);

/* ---------- progresso ---------- */
const LK = 'pulga-aprender-v1', DIA = 864e5, INT = [0, 1, 2, 4, 8, 16, 30];
let G = { par: {}, dias: {}, meta: 3, rec: {}, modo: null, fone: false, dia: {}, hist: [], min: {} };
try { G = { ...G, ...JSON.parse(localStorage.getItem(LK)) }; } catch {}
const guarda = () => { try { localStorage.setItem(LK, JSON.stringify(G)); } catch {} };
const chave = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const meiaNoite = (n = 0) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return +d; };
const estado = id => { const p = G.par[id]; return !p ? 'nova' : p.v > Date.now() ? 'ok' : 'due'; };
/* só sobe de nível quando chegou a hora de voltar: repetir no mesmo dia é treino, não avanço */
function conclui(id, nota) {
  const p = G.par[id] || { l: 0, v: 0, n: 0 };
  if (p.v <= Date.now()) p.l = nota >= .5 ? Math.min(6, p.l + 1) : Math.max(1, p.l - 1);
  p.v = Math.max(p.v, meiaNoite(INT[p.l])); p.n++; p.u = Date.now(); G.par[id] = p;
}
const marcaDia = () => { const k = chave(), novo = !G.dias[k]; G.dias[k] = (G.dias[k] || 0) + 1; guarda(); return novo; };
const semana = (w = 0) => { const d = new Date(meiaNoite()), s = (d.getDay() + 6) % 7; return [0, 1, 2, 3, 4, 5, 6].map(i => { const x = new Date(d); x.setDate(d.getDate() - s + i + w * 7); return { k: chave(x), hoje: i == s && !w, on: !!G.dias[chave(x)] }; }); };
const sabe = () => { const s = new Set(['C']); PAR.forEach(p => G.par[p.id] && p.usa.forEach(c => s.add(c))); return s; };
function sugere() {
  const due = PAR.filter(p => estado(p.id) == 'due').sort((a, b) => G.par[a.id].v - G.par[b.id].v)[0];
  const nova = PAR.filter(p => estado(p.id) == 'nova').sort((a, b) => a.f - b.f || ult(a.c) - ult(b.c))[0];
  return { due, nova };
}
const ult = c => Math.max(0, ...PAR.filter(p => p.c == c && G.par[p.id]).map(p => G.par[p.id].u || 0));
const recorde = (k, v) => { const r = G.rec[k] || (G.rec[k] = []), m = Math.max(0, ...r.map(x => x[1])); r.push([chave(), v]); if (r.length > 12) r.splice(0, r.length - 12); if (!r.some(x => x[1] >= m)) r.unshift([chave(), m]); guarda(); return v > m; };
/* cada etapa com nota entra no histórico: é dele que sai a evolução */
const anota = (t, k, v) => { G.hist.push([chave(), t, k, Math.round(v)]); if (G.hist.length > 500) G.hist.splice(0, G.hist.length - 500); guarda(); };
const melhor = k => Math.max(0, ...(G.rec[k] || []).map(x => x[1]));

/* ---------- som ---------- */
const T = () => { const c = window.Pulga.ctx; return c ? c.currentTime - (c.outputLatency || 0) : 0; };
let soando = [];
function nota(m, t = 0, v = .55, cala) {
  const c = au(), n = c.createBufferSource(), g = c.createGain(); t = Math.max(t, c.currentTime);
  n.buffer = buf(m); g.gain.value = v; n.connect(g).connect(window.Pulga.out); n.start(t);
  if (cala) g.gain.setTargetAtTime(0, t + cala, .05);
  soando.push(g); if (soando.length > 40) soando = soando.slice(-24); return g;
}
let maos = [];
function toca(f, t = 0, up, k = 1) {
  const c = au(), a = Math.max(t, c.currentTime), m = notas(f); maos.forEach(g => { try { g.gain.setTargetAtTime(0, a, .012); } catch {} });
  maos = (up ? [3, 2, 1] : [0, 1, 2, 3]).map((s, i) => nota(m[s], a + i * .014, (up ? .34 : .5) * k));
}
const cala = () => { const c = window.Pulga.ctx; if (c) soando.forEach(g => { try { g.gain.cancelScheduledValues(0); g.gain.setTargetAtTime(0, c.currentTime, .03); } catch {} }); soando = []; };
/* tique agudo: a escuta corta os agudos, então ele pode soar no alto-falante sem virar golpe */
function tique(t, forte) { const c = au(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = forte ? 5200 : 4200; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(forte ? .3 : .2, t + .004); g.gain.setTargetAtTime(0, t + .012, .012); o.connect(g).connect(c.destination); o.start(t); o.stop(t + .1); }
const surdo = () => G.modo == 'mic' && !G.fone;

/* ---------- microfone ----------
   Em vez de adivinhar qualquer acorde, compara o som com o acorde esperado e com os poucos que se confundem com ele. */
const Mic = {
  on: false, ouvintes: new Set(),
  async liga() {
    if (this.on) return true;
    try {
      const c = au(); this.st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); await c.resume();
      this.an = c.createAnalyser(); this.an.fftSize = 8192; this.an.smoothingTimeConstant = 0; this.src = c.createMediaStreamSource(this.st); this.src.connect(this.an);
      const f1 = c.createBiquadFilter(), f2 = c.createBiquadFilter(); f1.frequency.value = f2.frequency.value = 900; this.gr = c.createAnalyser(); this.gr.fftSize = 2048; this.src.connect(f1).connect(f2).connect(this.gr); this.wg = new Float32Array(2048);
      this.w = new Float32Array(8192); this.q = new Float32Array(4096); this.h = []; this.ut = 0; this.on = true; this.iv = setInterval(() => this.escuta(), 12); return true;
    } catch { return false; }
  },
  desliga() { if (!this.on) return; clearInterval(this.iv); this.st.getTracks().forEach(t => t.stop()); this.src.disconnect(); this.on = false; },
  escuta() {
    const c = window.Pulga.ctx; this.an.getFloatTimeDomainData(this.w); this.gr.getFloatTimeDomainData(this.wg); let e = 0; for (let i = 2048 - 512; i < 2048; i++) e += this.wg[i] ** 2; e = Math.sqrt(e / 512); this.nivel = e;
    const t = c.currentTime, antes = this.h.filter(x => t - x[0] < .11 && t - x[0] > .02), piso = antes.length ? Math.min(...antes.map(x => x[1])) : 1; this.h.push([t, e]); if (this.h.length > 24) this.h.shift();
    if (e > .01 && e > piso * 1.6 + .004 && t - this.ut > .13) {
      this.ut = t; const ev = { t: t - .012 }; this.ouvintes.forEach(f => f('toque', ev));
      setTimeout(() => { if (!this.on || this.ut != t && this.ut - t < .16) return; ev.v = this.vetor(); this.ouvintes.forEach(f => f('acorde', ev)); }, 185);
    }
  },
  vetor() {
    const c = window.Pulga.ctx; this.an.getFloatFrequencyData(this.q); const hz = c.sampleRate / 8192, v = [];
    for (let m = 59; m <= 86; m++) { const f = 440 * 2 ** ((m - 69) / 12), a = Math.floor(f * .977 / hz), b = Math.ceil(f * 1.023 / hz); let x = -200; for (let i = a; i <= b; i++) x = Math.max(x, this.q[i]); v.push(10 ** (x / 40)); }
    return v;
  },
};
const molde = f => { const v = Array(28).fill(0); notas(f).forEach(m => [1, .55, .4, .28].forEach((w, h) => { const k = Math.round(m + 12 * Math.log2(h + 1)) - 59; if (k >= 0 && k < 28) v[k] += w; })); return v.map(Math.sqrt); };
const MOLDES = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, molde(f)]));
const cos = (a, b) => { let x = 0, y = 0, z = 0; a.forEach((p, i) => { x += p * b[i]; y += p * p; z += b[i] * b[i]; }); return x / Math.sqrt(y * z || 1); };
const confere = (v, c, folga = .012) => { const r = Object.entries(MOLDES).map(([k, m]) => [k, cos(v, m)]).sort((a, b) => b[1] - a[1]), e = r.find(x => x[0] == c)[1]; return { ok: e > .6 && e >= r[0][1] - folga, ouvi: r[0][0], r }; };
/* afinador: autocorrelação com ajuste fino do pico */
function altura(w, sr) {
  const n = 2048, o = w.length - n * 2; let e = 0; for (let i = 0; i < n; i++) e += w[o + i] ** 2; if (Math.sqrt(e / n) < .006) return 0;
  const a = Math.floor(sr / 560), b = Math.ceil(sr / 200), d = []; let s = 0; for (let L = 1; L <= b + 1; L++) { let x = 0; for (let i = 0; i < n; i++) x += (w[o + i] - w[o + i + L]) ** 2; s += x; d[L] = x * L / (s || 1); }
  let L = a; while (L <= b && d[L] > .18) L++; if (L > b) return 0; while (L < b && d[L + 1] < d[L]) L++;
  const p = d[L - 1], q = d[L], r = d[L + 1]; return sr / (L + (p - r) / (2 * (p - 2 * q + r) || 1));
}
window.PulgaTeste = { Mic, confere, altura, F, MUS, PAR };

/* ---------- desenhos ---------- */
/* a cabeça é o ícone que pula nas telas; o corpo inteiro (mascote.js) explica, escuta e reage */
const pulga = () => '<img class="pg" src="favicon.svg" alt="">';
const mascote = (e, x = '') => `<pulga-mascote estado="${e}" seguir="nao" ${S.g.left ? 'canhoto' : ''} aria-hidden="true" ${x}></pulga-mascote>`;
const guia1 = () => $('.tt pulga-mascote', A), fica = e => { const m = guia1(); if (m) m.estado = e; }, reage = (e, n) => guia1()?.reagir(e, n);
/* o que ele faz ao abrir cada tipo de tela */
const CENA = { Entenda: 'falando', Escute: 'ouvindo', Toque: 'parado', Desafio: 'parado' };
const BX = f => 34 + (f - .5) * 142, BY = s => 196 - s * 52, esp = x => S.g.left ? 640 - x : x;
function braco(el, f, on) {
  if (!$('.bc', el)) {
    el.innerHTML = `<svg class="bc" viewBox="0 0 640 236" role="img"><rect width="640" height="236" rx="20" fill="${INK}"/>${[1, 2, 3, 4].map(i => `<path d="M${esp(34 + i * 142)} 0V236" stroke="#a57b4f" stroke-width="5"/><text x="${esp(BX(i))}" y="229" text-anchor="middle" font-size="14" font-weight="700" fill="#c4b2cd">${i}</text>`).join('')}<rect x="${esp(22) - 7}" width="14" height="236" fill="#fff3d6"/>${[0, 1, 2, 3].map(s => `<g class="cd" data-s="${s}"><rect x="0" y="${BY(s) - 24}" width="640" height="48" fill="transparent"/><path d="M0 ${BY(s)}H640" stroke="#fff" stroke-width="${[3.5, 5, 4.5, 3][s]}"/></g>`).join('')}${[1, 2, 3].map(n => `<g class="dd" data-n="${n}"><path d="M-17 15l-11 10 7 8M17 15l11 10-7 8" stroke="#ff9ec0" stroke-width="4" fill="none" stroke-linecap="round"/><circle r="22" fill="#ff3d7f" stroke="#fff" stroke-width="3"/><text y="8" text-anchor="middle" font-family="Bowlby One" font-size="22" fill="#fff">${n}</text></g>`).join('')}</svg>`;
    $('.bc', el).addEventListener('pointerdown', e => { const g = e.target.closest('.cd'); if (g && el._f) { const s = +g.dataset.s; nota(SOLTA[s] + el._f[s]); vibra(el, s); el._on?.(s); } });
  }
  el._f = f; if (on) el._on = on; const d = fingers(f);
  $$('.dd', el).forEach(g => { const o = d.find(x => x.n == +g.dataset.n); g.style.opacity = o ? 1 : 0; if (o) g.style.transform = `translate(${esp(BX(o.f))}px,${BY(o.s)}px)`; });
}
const vibra = (el, s) => $$(s == null ? '.cd path' : `.cd[data-s="${s}"] path`, el).forEach((p, i) => calmo() || p.animate([{ transform: 'translateY(4px)' }, { transform: 'translateY(-3px)' }, { transform: 'translateY(2px)' }, { transform: 'none' }], { duration: 150, iterations: 2, delay: i * 12 }));

/* ---------- página ---------- */
const P = document.createElement('main'); P.id = 'aprender'; P.hidden = true; $('#study').after(P);
const A = document.createElement('div'); A.id = 'aula'; A.hidden = true; A.setAttribute('role', 'dialog'); A.setAttribute('aria-modal', 'true'); A.setAttribute('aria-label', 'Lição'); $('#play').after(A);
const DS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
const desafios = () => { const d = G.dia[chave()]; return [
  ['dia', 'Desafio do dia', d ? `Feito hoje: ${d}` : 'Ouvido, pulo e tempo em 2 minutos. Muda todo dia e é igual para todo mundo.', '#ffe14d'],
  ['pulo', 'Pulo', melhor('pulo') ? `Recorde: ${melhor('pulo')} trocas por minuto` : 'Quantas trocas limpas cabem em um minuto?', '#ff9ccb'],
  ['dorme', 'Pulga dorminhoca', melhor('dorme') ? `Recorde: acordou a pulga ${melhor('dorme')} vezes seguidas` : 'O som some. Volte no tempo certo para acordar a pulga.', '#9cc4ff'],
  ['ouvido', 'De ouvido', melhor('ouvido') ? `Recorde: ${melhor('ouvido')} acertos seguidos` : 'A pulga toca um acorde e você diz qual é. Vai até o primeiro erro.', '#b5e66b'],
  ['cego', 'De memória', 'Toque uma música inteira sem ver os acordes.', '#ffb27a']]; };
/* cada tela tem um assunto só: aprender (a próxima parada), paradas (o mapa), desafios e progresso */
let vista = 'aprender';
const topo = x => `<header class="w top"><a class="logo" href="#inicio" aria-label="Pulga, início"><span class="nm" aria-hidden="true"><b>P</b><span class="lu"><i><img src="favicon.svg" alt=""></i><svg viewBox="0 0 100 62"><path d="M0 0H25V24Q25 40 50 40T75 24V0H100V26Q100 62 50 62T0 26Z"/></svg></span><b>lga</b></span></a>${x == 'aprender' ? '<a href="#progresso">Meu progresso</a>' : '<a href="#aprender">Aprender</a>'}<a href="#musicas" class="mn">Músicas</a></header>`;
const pagina = () => ({ aprender: inicio, paradas: mapa, desafios: listaD, progresso })[vista](), feitas = () => PAR.filter(p => G.par[p.id]).length;
const rodape = '<footer><div class="w"><p>Seu progresso fica salvo neste navegador. O som do microfone não é gravado nem enviado.</p></div></footer>';
const proxima = () => { const { due, nova } = sugere(); return due || nova || sorteia(PAR); };
/* dorme se a pessoa sumiu por 3 dias ou mais; tocar nele acorda */
const humor = (nf, due) => { const u = Math.max(0, ...PAR.map(p => G.par[p.id]?.u || 0)); return !nf ? 'oi' : Date.now() - u > 3 * DIA ? 'dormindo' : due ? 'falando' : 'parado'; };
function inicio() {
  const p = proxima(), nf = feitas(), rev = !!G.par[p.id];
  P.innerHTML = `${topo('aprender')}<section class="um"><div class="w"><div><p class="rot">${rev ? 'Revisão curta' : nf ? `Parada ${nf + 1} de ${PAR.length}` : 'Nível iniciante'}</p><h1>${esc(p.k)}</h1><p class="sub">${nf ? esc(p.o) : 'Para quem nunca tocou. O primeiro acorde usa um dedo só.'}</p><button class="b go" data-go="${p.id}">${rev ? 'Revisar' : 'Começar'}</button></div><button class="pu" data-x="acorda" tabindex="-1" aria-hidden="true"><pulga-mascote estado="${humor(nf, estado(p.id) == 'due')}" ${S.g.left ? 'canhoto' : ''}></pulga-mascote></button></div><div class="crd" aria-hidden="true"><i></i><i></i><i></i><i></i></div></section>
<nav class="w ats" aria-label="Mais opções"><a href="#paradas">Escolher outra parada</a><a href="#desafios">Desafios rápidos</a><button data-x="afinar">Afinar o ukulele</button></nav>`;
}
function mapa() {
  const prox = proxima();
  P.innerHTML = `${topo()}<section class="w cab"><h1>Paradas</h1><p>Cada corda é um assunto. Escolha qualquer uma.</p></section>
<section class="mapa" aria-label="Paradas"><div class="nk">${CORDAS.map((c, i) => `<div class="cx" style="--c:${c.bg};--w:${[3, 4.5, 5, 3.5][i]}px"><h3>${c.n}</h3>${PAR.filter(p => p.c == c.id).map(p => { const e = estado(p.id); return `<button class="pr ${e}" data-p="${p.id}" aria-label="${esc(p.n)}: ${esc(p.d)}. ${{ nova: 'Nova', ok: 'Já praticada', due: 'Hora de revisar' }[e]}">${p.id == prox.id ? `<i class="aq">${pulga()}</i>` : ''}<b>${esc(p.n)}</b>${e == 'due' ? '<small>Revisar</small>' : ''}</button>`; }).join('')}</div>`).join('')}</div>
<p class="w leg"><span class="lg nova">Nova</span><span class="lg ok">Já praticada</span></p></section>`;
}
function listaD() { P.innerHTML = `${topo()}<section class="w cab"><h1>Desafios</h1></section><section class="desf">${desafios().map(([k, n, d, c]) => `<button class="dz" data-d="${k}" style="--c:${c}"><span class="w"><strong>${n}</strong><span>${d}</span></span></button>`).join('')}</section>`; }
/* evolução: uma série por gráfico, com o primeiro, o atual e o melhor valor escritos */
function graf(t, un, v, expl) {
  const u = v.slice(-12), mx = Math.max(...v.map(x => x[1]), 1), topoY = un ? 100 : mx, a = v[0][1], z = v.at(-1)[1], dt = k => k.slice(8) + '/' + k.slice(5, 7);
  return `<div class="gf"><h3>${esc(t)}</h3><p>${v.length < 2 ? `${z}${un} na primeira vez.` : `Começou em ${a}${un}. Agora: <strong>${z}${un}</strong>. Melhor: ${Math.max(...v.map(x => x[1]))}${un}.`}</p><div class="bs" role="img" aria-label="${esc(t)}: ${u.map(x => x[1] + un).join(', ')}">${u.map(x => `<span tabindex="0" data-t="${dt(x[0])}: ${x[1]}${un}"><i style="height:${Math.max(3, x[1] / topoY * 100)}%"></i></span>`).join('')}</div><small>${expl}</small></div>`;
}
function progresso() {
  const nf = feitas(), h = G.hist, gs = [], ser = (t, k) => h.filter(x => x[1] == t && (!k || x[2] == k)).map(x => [x[0], x[3]]); [...new Set(h.filter(x => x[1] == 'pulo').map(x => x[2]))].forEach(k => gs.push(graf('Troca ' + k, '', ser('pulo', k), 'Trocas por minuto. Com 30, já cabe em uma música lenta.')));
  const te = ser('tempo'), ou = ser('ouvido'); if (te.length) gs.push(graf('No tempo', '%', te, 'Golpes no tempo certo em cada exercício ou música.')); if (ou.length) gs.push(graf('De ouvido', '%', ou, 'Acertos em cada rodada de escuta.'));
  const dias = Object.keys(G.dias).length, min = Math.round(Object.values(G.min).reduce((a, b) => a + b, 0)), cal = [-4, -3, -2, -1, 0].flatMap(semana), hj = chave(), sec = (id, t, res, x) => `<details class="dt" data-id="${id}"><summary><span class="w"><strong>${t}</strong><span>${res}</span></span></summary><div class="w">${x}</div></details>`;
  P.innerHTML = `${topo('progresso')}
<section class="w pgt"><h1>${nf} de ${PAR.length} paradas</h1><div class="b16" aria-hidden="true">${PAR.map((p, i) => `<i class="${i < nf ? 'on' : ''}"></i>`).join('')}</div><p>Nível iniciante. ${nf ? `${dias} ${dias == 1 ? 'dia tocado' : 'dias tocados'}${min ? ` e ${min} ${min == 1 ? 'minuto' : 'minutos'} de prática` : ''}.` : 'Seu progresso aparece aqui depois da primeira parada.'}</p></section>
${sec('ass', 'Assuntos', 'O que já viu e o que falta', `<div class="sbs">${CORDAS.map(c => `<div style="--c:${c.bg}"><h3>${c.n}</h3>${PAR.filter(p => p.c == c.id).map(p => { const e = estado(p.id); return `<button class="${e}" data-p="${p.id}"><span>${esc(p.k)}</span>${e == 'due' ? '<small>Hora de revisar</small>' : ''}</button>`; }).join('')}</div>`).join('')}</div>`)}
${sec('evo', 'Evolução', 'Trocas, tempo e ouvido', gs.length ? `<div class="gfs">${gs.join('')}</div>` : '<p>Os gráficos aparecem depois do seu primeiro exercício.</p>')}
${sec('cal', 'Calendário', 'Dias tocados, meta e lembrete', `<div class="pra"><div class="cal" role="img" aria-label="Dias tocados nas últimas 5 semanas">${DS.map(d => `<b>${d}</b>`).join('')}${cal.map(d => `<i class="${d.on ? 'on' : ''} ${d.hoje ? 'hj' : ''} ${d.k > hj ? 'fu' : ''}">${+d.k.slice(8)}</i>`).join('')}</div><div class="fx"><label class="b sel">Meta <select data-x="meta" aria-label="Dias por semana">${[1, 2, 3, 4, 5, 6, 7].map(n => `<option value="${n}" ${n == G.meta ? 'selected' : ''}>${n} ${n > 1 ? 'dias' : 'dia'} por semana</option>`).join('')}</select></label><button class="b" data-x="agenda">Lembrar na agenda</button></div></div>`)}
${sec('aju', 'Ajustes', 'Canhoto e apagar progresso', `<div class="fx"><button class="b ${S.g.left ? 'on' : ''}" data-x="canhoto" aria-pressed="${!!S.g.left}">Canhoto</button><button class="b" data-x="zerar">Apagar meu progresso</button></div>`)}
${rodape}<dialog class="agd"><form method="dialog"><h2>Lembrar na agenda</h2><p>Escolha os dias e a hora. O arquivo abre na agenda do seu celular ou computador.</p><div class="dsm">${DS.map((d, i) => `<label><input type="checkbox" value="${'MO TU WE TH FR SA SU'.split(' ')[i]}" ${[0, 2, 4].includes(i) ? 'checked' : ''}>${d}</label>`).join('')}</div><label>Hora<input type="time" value="19:00" required></label><div class="fx"><button class="b go" value="ok">Baixar lembrete</button><button class="b" value="">Cancelar</button></div></form></dialog>`;
  abertas.forEach(id => { const d = $(`.dt[data-id="${id}"]`, P); if (d) d.open = true; }); $$('.dt', P).forEach(d => d.ontoggle = () => d.open ? abertas.add(d.dataset.id) : abertas.delete(d.dataset.id));
}
const abertas = new Set();
function agenda(d) {
  const dias = $$('input:checked', d).map(i => i.value), h = $('[type=time]', d).value.replace(':', ''); if (!dias.length || !h) return;
  /* o primeiro evento precisa cair em um dos dias escolhidos */
  const ds = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'], i = new Date(); while (!dias.includes(ds[i.getDay()])) i.setDate(i.getDate() + 1); const k = chave(i).replace(/-/g, ''), z = new Date().toISOString().replace(/[-:]|\.\d+/g, '');
  const t = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Pulga//Aprender//PT', 'BEGIN:VEVENT', `UID:pulga-${Date.now()}@pulga`, `DTSTAMP:${z}`, `DTSTART:${k}T${h}00`, 'DURATION:PT10M', `RRULE:FREQ=WEEKLY;BYDAY=${dias.join()}`, 'SUMMARY:Tocar ukulele com a Pulga', `DESCRIPTION:${location.href.split('#')[0]}#aprender`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Tocar ukulele com a Pulga', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/calendar' })); a.download = 'pulga.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5e3);
}
P.onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.go) return comeca(d.go); if (d.p) return abre(d.p); if (d.d) return desafio(d.d);
  if (d.x == 'acorda') { const m = b.firstElementChild; m.estado = 'parado'; return m.reagir('susto'); }
  if (d.x == 'afinar') afinador(); else if (d.x == 'agenda') $('.agd', P).showModal();
  else if (d.x == 'canhoto') { S.g.left = !S.g.left; save('g'); pagina(); $('[data-x=canhoto]', P).focus(); }
  else if (d.x == 'zerar') { if (!d.ok) { d.ok = 1; b.textContent = 'Toque de novo para apagar tudo'; return; } G = { ...G, par: {}, dias: {}, rec: {}, dia: {}, hist: [], min: {} }; guarda(); pagina(); scrollTo({ top: 0 }); }
};
P.addEventListener('change', e => { if (e.target.dataset.x == 'meta') { G.meta = +e.target.value; guarda(); pagina(); $('[data-x=meta]', P).focus(); } });
P.addEventListener('close', e => { if (e.target.returnValue == 'ok') agenda(e.target); }, true);

/* ---------- motor da lição ---------- */
let L = null, fora = [], volta = null, vez = 0;
const limpa = () => { vez++; fora.forEach(f => f()); fora = []; cala(); };
const noFim = f => fora.push(f);
const escuta = f => { Mic.ouvintes.add(f); noFim(() => Mic.ouvintes.delete(f)); };
function golpe(f) { /* tocar na tela ou apertar espaço */
  const pd = e => { if (e.target.closest('button,select,a,.bc')) return; e.preventDefault(); f(T()); }, kd = e => { if (e.code == 'Space' && !e.repeat && !e.target.closest('button:not(.pad)')) { e.preventDefault(); f(T()); } };
  const c = $('.palco', A); c.addEventListener('pointerdown', pd); addEventListener('keydown', kd); noFim(() => { c.removeEventListener('pointerdown', pd); removeEventListener('keydown', kd); });
}
const quadro = f => { let r = requestAnimationFrame(function g() { f(); r = requestAnimationFrame(g); }); noFim(() => cancelAnimationFrame(r)); };
const MODOS = { mic: 'Microfone', tela: 'Tocar na tela', so: 'Só acompanhar' };
function abreAula(o) { if (A.hidden) volta = document.activeElement; limpa(); L = { i: 0, nt: [], t0: L?.t0 || Date.now(), fez: L?.fez, ...o }; A.style.setProperty('--bg', o.bg || '#ffc629'); A.style.setProperty('--sh', o.sh || '#f7a90c'); A.hidden = false; $('#home').inert = P.inert = true; document.body.style.overflow = 'hidden'; if (!G.modo) return comoTocar(passo); if (G.modo == 'mic') Mic.liga().then(k => { if (!k) { G.modo = 'tela'; guarda(); } passo(); }); else passo(); }
function fecha() { limpa(); if (L?.fez) { const k0 = chave(); G.min[k0] = (G.min[k0] || 0) + Math.min(40, (Date.now() - L.t0) / 6e4); guarda(); } Mic.desliga(); A.hidden = true; A.innerHTML = ''; L = null; $('#home').inert = P.inert = false; document.body.style.overflow = ''; const y = scrollY, k = volta?.dataset?.p; if (P.hidden) return; pagina(); scrollTo({ top: y, behavior: 'instant' }); (k && ($(`.pr[data-p="${k}"]`, P) || $(`[data-p="${k}"]`, P)) || $('.go', P))?.focus({ preventScroll: true }); }
function moldura(rot, tit, sub, corpo, pe = '', cena = CENA[rot] || 'falando') {
  if (L.s?.length > 1 && rot && L.i < L.s.length) rot = `Etapa ${L.i + 1} de ${L.s.length}: ${rot.toLowerCase()}`;
  A.innerHTML = `<div class="ph0"><div class="prog" role="img" aria-label="Etapa ${L.i + 1} de ${L.s?.length || 1}">${(L.s || []).map((_, i) => `<i class="${i < L.i ? 'on' : i == L.i ? 'at' : ''}"></i>`).join('')}</div>${G.modo ? `<button class="b" data-z="modo">${MODOS[G.modo]}</button>` : ''}<button class="b" data-z="fecha">Fechar</button></div><div class="palco"><div class="tt ${cena ? 'com' : ''}">${cena ? mascote(cena) : ''}<div><p class="rot">${rot}</p><h2 tabindex="-1">${tit}</h2>${sub ? `<p class="sub">${sub}</p>` : ''}</div></div><div class="cp">${corpo}</div></div><div class="pe">${pe}</div>`;
  $('.tt h2', A).focus({ preventScroll: true });
}
const pe = h => { $('.pe', A).innerHTML = h; };
A.addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (!b) return; if (b.dataset.z == 'fecha') fecha(); else if (b.dataset.z == 'modo') { limpa(); comoTocar(passo); } });
addEventListener('keydown', e => { if (e.key == 'Escape' && !A.hidden) fecha(); });
function comoTocar(ok) {
  if (!G.modo) {
    moldura('', 'Está com o ukulele?', '', '<div class="modos"><button data-m="mic"><strong>Sim</strong><span>A Pulga ouve você pelo microfone.</span></button><button data-m="tela"><strong>Agora não</strong><span>Toco na tela.</span></button></div><p class="av" role="status"></p>', '', 'oi');
    $('.modos', A).onclick = async e => { const b = e.target.closest('button'); if (!b) return; au(); let m = b.dataset.m; if (m == 'mic') { $('.av', A).textContent = 'Libere o microfone na janela do navegador.'; if (!await Mic.liga()) m = 'so'; } if (!L) return Mic.desliga(); G.modo = m; guarda(); ok(); }; return;
  }
  moldura('', 'Como você vai tocar?', 'Dá para trocar a qualquer momento, no alto da tela.', `<div class="modos"><button data-m="mic"><strong>Com o microfone</strong><span>Estou com o ukulele. A Pulga ouve e responde.</span></button><button data-m="so"><strong>Só acompanhar</strong><span>Estou com o ukulele, mas sem microfone. Eu digo como foi.</span></button><button data-m="tela"><strong>Tocando na tela</strong><span>Estou sem o ukulele agora. Uso o dedo ou a barra de espaço.</span></button></div><label class="fone"><input type="checkbox" ${G.fone ? 'checked' : ''}> Estou de fone. Com ele, a Pulga toca a melodia junto sem confundir o microfone.</label><p class="av" role="status"></p>`, '', 'oi');
  $('.fone input', A).onchange = e => { G.fone = e.target.checked; guarda(); };
  $('.modos', A).onclick = async e => { const b = e.target.closest('button'); if (!b) return; au(); if (b.dataset.m == 'mic') { $('.av', A).textContent = 'Libere o microfone na janela do navegador.'; if (!await Mic.liga()) { $('.av', A).textContent = 'O microfone não abriu. Libere nas permissões do navegador ou escolha outro jeito.'; return; } } else Mic.desliga(); G.modo = b.dataset.m; guarda(); ok(); };
}
function passo() { if (!L) return; limpa(); const s = L.s[L.i]; if (!s) return fim(); ETAPA[s.t](s, n => { if (!L) return; if (n != null) { L.nt.push(n); L.fez = true; } L.i++; passo(); }); }
function fim() {
  const n = L.nt.length ? L.nt.reduce((a, b) => a + b, 0) / L.nt.length : 1; if (L.id) conclui(L.id, n); const novo = marcaDia(), p = L.id && par(L.id), d = p && Math.round((G.par[p.id].v - meiaNoite()) / DIA); if (L.fim) return L.fim(n);
  const { due, nova } = sugere(), x = due && due.id != L.id ? due : nova;
  moldura('', p ? 'Parada concluída' : 'Feito', p ? `Você praticou: ${esc(p.k[0].toLowerCase() + p.k.slice(1))}. ${d > 1 ? `Volte em ${d} dias` : 'Volte amanhã'} para uma revisão curta.` : '', `<div class="festa">${mascote('comemorando')}</div>`, `${x ? `<button class="b go" data-q="${x.id}">Próxima: ${esc(x.n)}</button>` : ''}<button class="b" data-z="fecha">Parar por hoje</button>`, '');
  if (!surdo()) toca(F.C); const b = $('[data-q]', A); if (b) b.onclick = () => comeca(b.dataset.q);
}
/* capa da parada: o objetivo, as etapas e o caminho para rever só uma delas */
const comeca = id => abre(id, true);
function abre(id, direto) {
  au(); if (L) limpa(); const p = par(id), c = corda(p.c), e = estado(id), s = sabe(), falta = G.par[id] ? [] : p.usa.filter(x => !s.has(x) && !p.s.some(y => y.t == 'som' && y.c == x)), todas = [...falta.map(som), ...p.s], curta = p.s.filter(x => x.t != 'teo' && x.t != 'som');
  if (A.hidden) volta = document.activeElement; L = { i: 0, nt: [], t0: L?.t0 || Date.now(), fez: L?.fez }; A.style.setProperty('--bg', c.bg); A.style.setProperty('--sh', c.sh); A.hidden = false; $('#home').inert = P.inert = true; document.body.style.overflow = 'hidden';
  if (direto) return abreAula({ id, s: e == 'nova' ? todas : curta, bg: c.bg, sh: c.sh });
  const dd = e == 'ok' && Math.max(1, Math.round((G.par[id].v - meiaNoite()) / DIA)), cor = { bg: c.bg, sh: c.sh };
  moldura(c.n, esc(p.n), `Objetivo: ${esc(p.o[0].toLowerCase() + p.o.slice(1))}`, `<ol class="ets">${todas.map((x, i) => `<li><button data-e="${i}"><b>${i + 1}</b><span>${esc(nomeE(x))}</span></button></li>`).join('')}</ol><p class="ret">${falta.length ? `Você ainda não viu ${falta.join(' e ')}. A parada ensina antes.` : e == 'ok' ? `Em dia. A próxima revisão é ${dd > 1 ? `em ${dd} dias` : 'amanhã'}. Toque em uma etapa para rever só ela.` : e == 'due' ? 'Está na hora de uma revisão curta.' : 'Leva uns 5 minutos.'}</p>`, `<button class="b go" data-ini>${e == 'nova' ? 'Começar' : 'Revisar'}</button>${e == 'nova' ? '<button class="b" data-ja>Já sei isso</button>' : '<button class="b" data-td>Fazer tudo de novo</button>'}`);
  $('.prog', A).innerHTML = ''; $('[data-z=modo]', A)?.remove();
  $('[data-ini]', A).onclick = () => abreAula({ id, s: e == 'nova' ? todas : curta, ...cor }); const td = $('[data-td]', A), ja = $('[data-ja]', A); if (td) td.onclick = () => abreAula({ id, s: todas, ...cor });
  if (ja) ja.onclick = () => { G.par[id] = { l: 3, v: meiaNoite(INT[3]), n: 0, u: Date.now() }; guarda(); fecha(); };
  $('.ets', A).onclick = ev => { const b = ev.target.closest('[data-e]'); if (b) abreAula({ s: [todas[+b.dataset.e]], ...cor, fim: () => abre(id) }); };
}

/* ---------- etapas ---------- */
const ETAPA = {
  /* um acorde, até soar limpo quatro vezes */
  som({ c }, ok) {
    let n = 0; const mic = G.modo == 'mic';
    moldura('Toque', `Faça o ${c}`, DICA[c], `<div class="duo"><div class="br"></div><div class="lado"><span class="gr" style="--c:${COR[c]}">${c}</span><div class="ct4" role="status">${mic ? '<i></i><i></i><i></i><i></i>' : ''}</div><p class="ret">${mic ? 'Toque quatro vezes, de cima para baixo.' : 'Toque nas cordas do desenho para ouvir cada uma.'}</p></div></div>`, `<button class="b" data-o>Ouvir o ${c}</button><button class="b ${mic ? '' : 'go'}" data-k>${mic ? 'Já soou bem' : G.modo == 'so' ? 'Soou limpo' : 'Continuar'}</button>`, mic ? 'ouvindo' : 'falando');
    const br = $('.br', A); braco(br, F[c]); $('[data-o]', A).onclick = () => { mudo = performance.now() + 1500; toca(F[c]); vibra(br); }; $('[data-k]', A).onclick = () => ok(null); let mudo = 0;
    if (!surdo()) setTimeout(() => L && $('.br', A) == br && $('[data-o]', A).click(), 350);
    if (mic) escuta((k, e) => { if (k != 'acorde' || performance.now() < mudo) return; const r = confere(e.v, c), m = $('.ret', A); if (r.ok) { vibra(br); $$('.ct4 i', A)[n]?.classList.add('on'); n++; m.textContent = ['', 'Soou.', 'De novo.', 'Mais uma.', 'Limpo.'][n]; if (n == 4) { reage('comemorando'); const v = vez; setTimeout(() => v == vez && ok(1), 1100); } } else m.textContent = r.ouvi == 'solta' ? 'Parece que as cordas estão soltas. Aperte mais perto do traste.' : F[r.ouvi] && r.ouvi != c ? `Ouvi algo parecido com ${r.ouvi}. Confira os dedos.` : 'Não ficou claro. Toque corda por corda para achar a abafada.'; });
  },

  /* tocar junto: a pulga cai em cada quadro no tempo, e cada golpe responde na hora */
  jam(s, ok) {
    const bt = s.q.reduce((a, x) => a + x[1], 0), ev = []; let a = 0; s.q.forEach(([c, b]) => { ev.push({ c, a, b }); a += b; });
    const ac = b => ev.find(x => b >= x.a && b < x.a + x.b) || ev.at(-1), cs = [...new Set(s.q.map(x => x[0]))], conta = G.modo != 'so'; let bpm = s.bpm;
    /* sem golpes no "e", só os quatro números aparecem */
    const temE = [...s.p].some((g, i) => i % 2 && g != '-'), vis = temE ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 2, 4, 6];
    const golpes = () => { const l = []; for (let b = 0; b < bt; b += .5) { const g = s.p[(b * 2) % 8]; if (g != '-') l.push({ b, g, c: ac(b).c, i: (b * 2) % 8 }); } return l; };
    const total = golpes().length, FALA = { ok: 'Isso', cedo: 'Cedo', tarde: 'Tarde', qs: temE ? 'Outro' : 'Outro som', nao: 'Faltou' }, oque = cs.length > 1 || s.cego ? 'o acorde da vez' : `o ${cs[0]}`;
    const sub = G.modo == 'so' ? `Toque ${oque} junto com a Pulga.` : G.modo == 'tela' ? 'Toque na tela ou aperte espaço quando a pulga cair em uma seta.' : `Toque ${oque} quando a pulga cair em uma seta.`;
    moldura('Toque', (s.n || (cs.length > 1 ? cs.join(', ') : `${cs[0]} no tempo`)) + (s.cego ? ', de memória' : ''), sub, `<div class="duo jm"><div class="br"></div><div class="lado"><span class="gr"></span><span class="nx"></span></div></div><div class="pista ${temE ? '' : 'q4'}"><i class="sal">${pulga()}</i>${vis.map(i => `<span class="pad ${s.p[i] == '-' ? 'vz' : ''}" data-i="${i}">${arrow(s.p[i])}<b>${i % 2 ? 'e' : i / 2 + 1}</b><em></em></span>`).join('')}</div>${cs.length > 1 ? `<div class="fita" aria-hidden="true">${ev.map(x => `<i style="--n:${x.b};--c:${s.cego ? '#fff' : COR[x.c]}">${s.cego ? '' : x.c}</i>`).join('')}</div>` : ''}${conta ? '<div class="placar" aria-hidden="true"></div>' : ''}`);
    const br = $('.br', A), gr = $('.gr', A), pads = $$('.pad', A), pad = i => pads.find(p => +p.dataset.i == i), sal = $('.sal', A), fita = $$('.fita i', A), plac = $('.placar', A);
    const cara = (x, esc0) => { gr.textContent = esc0 ? '?' : x.c; gr.style.setProperty('--c', esc0 ? '#fff' : COR[x.c]); braco(br, esc0 ? F.solta : F[x.c]); };
    const limpaPads = () => pads.forEach(p => { p.classList.remove('ok', 'cedo', 'tarde', 'qs', 'nao', 'at'); $('em', p).textContent = ''; });
    const zera = () => { limpaPads(); cara(ev[0], false); $('.nx', A).textContent = ''; sal.style.left = ''; if (plac) { let g = -1; plac.innerHTML = golpes().map(p => { const n = Math.floor(p.b / 4), sp = n != g && g >= 0 ? '<u></u>' : ''; g = n; return sp + '<i></i>'; }).join(''); } fita.forEach((f, i) => { f.classList.toggle('on', !i); if (s.cego) { f.textContent = ''; f.style.setProperty('--c', '#fff'); } }); };
    const comeco = () => { zera(); fica('parado'); pe(`<button class="b go" data-g>Começar</button><button class="b" data-ex>Ver exemplo</button><button class="b" data-pl>Pular</button>`); $('[data-g]', A).onclick = () => roda(); $('[data-ex]', A).onclick = () => roda(true); $('[data-pl]', A).onclick = () => ok(null); };
    comeco();
    async function roda(ex) {
      const c = au(); await c.resume(); limpa(); zera(); const mic = G.modo == 'mic' && !ex, fimB = ex ? Math.min(4, bt) : bt, z = 60 / bpm, t0 = c.currentTime + .15 + 4 * z, passos = golpes().filter(p => p.b < fimB), dif = [], pts = $$('i', plac || A.appendChild(document.createElement('s')));
      let lat = mic ? G.lat ?? .06 : 0, ag = -4, mi = 0, mt = 0, bar = -1, at = -9, ult = -9, ne = -1, acabou = false; if (!plac) $('#aula>s')?.remove();
      pe(`<p class="ao" role="status">${ex ? 'Exemplo: só olhe e ouça' : 'Prepare a mão'}</p><button class="b" data-pa>Parar</button>`); $('[data-pa]', A).onclick = () => { limpa(); comeco(); };
      cs.forEach(k => notas(F[k]).forEach(buf));
      guia1()?.tocar(bpm, performance.now() / 1e3 + t0 - c.currentTime);
      const guia = ex || G.modo == 'so', mudo = surdo() && !ex;
      const iv = setInterval(() => { const h = c.currentTime + .15; while (t0 + ag * z < h && ag < fimB) { const t = t0 + ag * z; if (Number.isInteger(ag)) (mudo ? tique : click)(t, ag % 4 == 0); if (ag >= 0 && guia) { const g = s.p[(ag * 2) % 8]; if (g != '-') toca(F[ac(ag).c], t, g == 'u', .8); } ag += .5; } while (s.m && !mudo && mi < s.m.length && mt < fimB && t0 + mt * z < h) { nota(s.m[mi][0] + 12, t0 + mt * z, .42, s.m[mi][1] * z * .95); mt += s.m[mi++][1]; } }, 25); noFim(() => clearInterval(iv));
      const pinta = p => { if (Math.floor(p.b / 4) != bar) return; const e = pad(p.i); e.classList.remove('ok', 'cedo', 'tarde', 'qs', 'nao'); e.classList.add(p.k); $('em', e).textContent = FALA[p.k]; };
      const marca = (p, k) => { p.k = k; pinta(p); const i = pts[passos.indexOf(p)]; if (i) i.className = k; if (k == 'ok' && !calmo()) pad(p.i).animate([{ transform: 'scale(1.14)' }, { transform: 'none' }], 220); };
      const vao = temE ? z / 2 : z, justo = Math.min(.2, vao * .3 + .02), largo = Math.min(.36, vao * .47), julga = d => Math.abs(d) <= justo ? 'ok' : d < 0 ? 'cedo' : 'tarde';
      const bate = t => { const x = (t - t0) / z; let m = null; passos.forEach(p => { if (!p.t && (p.k == null || p.k == 'nao') && (!m || Math.abs(p.b - x + lat / z) < Math.abs(m.b - x + lat / z))) m = p; }); if (!m) return null; const cru = t - t0 - m.b * z; if (Math.abs(cru - lat) > largo) return null; m.t = 1; m.cru = cru; dif.push(cru); if (mic && dif.length > 2) { const o = dif.slice(-9).sort((x, y) => x - y); lat = Math.max(0, Math.min(.25, o[o.length >> 1])); } marca(m, julga(cru - lat)); return m; };
      if (conta && !ex) { if (G.modo == 'tela') golpe(t => { const b = Math.max(0, (t - t0) / z), x = ac(Math.min(bt - .01, b + .12)); toca(F[x.c], 0, temE && Math.round(b * 2) % 2); vibra(br); bate(t); }); else escuta((k, e) => { if (k == 'toque') { e.p = bate(e.t); vibra(br); } else if (e.p && !confere(e.v, e.p.c, .03).ok) { e.p.som = 1; marca(e.p, 'qs'); } }); }
      quadro(() => {
        const b = (T() - t0) / z; if (b >= fimB + .6) { if (!acabou) { acabou = true; const v = vez; setTimeout(() => v == vez && (ex ? (limpa(), comeco(), $('[data-g]', A).focus()) : fimJam()), 250); } return; }
        if (b < 0) { const q = Math.ceil(-b); if (q != at) { at = q; gr.textContent = q; gr.style.setProperty('--c', '#fff'); if (!calmo()) gr.animate([{ transform: 'scale(1.2)' }, { transform: 'none' }], 200); } return; }
        const st = Math.floor(b * 2), nb = Math.floor(b / 4);
        if (nb != bar && b < fimB) { bar = nb; limpaPads(); passos.filter(p => Math.floor(p.b / 4) == bar && p.k).forEach(pinta); if (!ex) $('.ao', A).textContent = `Volta ${bar + 1} de ${Math.ceil(bt / 4)}`; }
        if (st != ult && b < fimB) { ult = st; const i = st % 8, p = pad(i); if (p) { pads.forEach(q => q.classList.toggle('at', q == p)); sal.style.left = p.offsetLeft + p.offsetWidth / 2 + 'px'; if (!calmo()) { sal.firstChild.animate([{ transform: 'translateY(6px) scale(1.2,.75)' }, { transform: 'none', offset: .25 }, { transform: 'translateY(-26px)', offset: .65 }, { transform: 'none' }], { duration: vao * 960 }); } } if (ex) { const g = passos.find(x => x.b == st / 2); if (g) { marca(g, 'ok'); vibra(br); } } }
        if (conta && !ex) passos.forEach(p => { if (!p.k && (b - p.b) * z - lat > largo) marca(p, 'nao'); });
        const x = ac(Math.min(bt - .01, b)), e = ev.indexOf(x); if (e != ne) { ne = e; const y = ev[e + 1]; cara(x, s.cego && e > 0 && !ex); $('.nx', A).innerHTML = y && !s.cego ? `depois <b>${y.c}</b>` : ''; if (fita.length) { fita.forEach((f, i) => { f.classList.toggle('on', i == e); if (s.cego && i < e) { f.style.setProperty('--c', COR[ev[i].c]); f.textContent = ev[i].c; } }); const fi = $('.fita', A); fi.scrollTo({ left: fita[e].offsetLeft - fi.clientWidth / 3, behavior: calmo() ? 'auto' : 'smooth' }); } }
      });
      function fimJam() {
        limpa(); fica('parado'); const rep = (t, go) => `<button class="b ${go ? 'go' : ''}" data-r="${t}">${t < 0 ? 'Mais devagar' : 'De novo'}</button>`;
        const liga = () => $$('[data-r]', A).forEach(b => b.onclick = () => { bpm = Math.max(40, bpm + +b.dataset.r); roda(); });
        if (!conta) { pe(`<p class="ao">Como foi?</p>${[[.3, 'Travei'], [.7, 'Quase'], [1, 'Saiu bem']].map(([v, n]) => `<button class="b" data-n="${v}">${n}</button>`).join('')}${rep(0)}`); $$('[data-n]', A).forEach(b => b.onclick = () => ok(+b.dataset.n)); liga(); return; }
        /* o atraso do microfone só fica claro no fim: os golpes do começo são julgados de novo com ele */
        if (mic && dif.length > 3) { G.lat = lat; guarda(); passos.forEach(p => { if (p.t && !p.som) marca(p, julga(p.cru - lat)); }); }
        passos.forEach(p => p.k || marca(p, 'nao')); const q = k => passos.filter(p => p.k == k).length, n = q('ok'), pior = ['nao', 'cedo', 'tarde', 'qs'].sort((x, y) => q(y) - q(x))[0], nota0 = (n + .5 * (q('cedo') + q('tarde') + q('qs'))) / passos.length;
        const dica = n == passos.length ? 'Todos no tempo.' : { nao: G.modo == 'mic' ? 'Os que faltaram não foram ouvidos. Toque mais perto do microfone, em todas as setas.' : 'Faltou tocar em algumas setas.', cedo: 'A maioria dos erros saiu cedo. Espere a pulga cair.', tarde: 'A maioria dos erros saiu tarde. Siga o tique, sem esperar o quadro acender.', qs: 'O tempo foi bem, mas o acorde soou diferente. Confira o dedo e a afinação.' }[pior], bom = nota0 >= .6; reage(bom ? 'comemorando' : 'errou');
        anota('tempo', L.id || '', n / passos.length * 100); limpaPads(); gr.textContent = n; gr.style.setProperty('--c', '#fff'); $('.nx', A).textContent = `de ${passos.length} no tempo`; $('.sub', A).textContent = dica;
        pe(`${bom ? rep(0) : rep(-12, 1)}<button class="b ${bom ? 'go' : ''}" data-k>Continuar</button>`); $('[data-k]', A).onclick = () => ok(nota0); liga(); $('.pe .go', A).focus();
      }
    }
  },

  /* trocas limpas contra o relógio */
  pulo({ a, b, s, livre }, ok) {
    let n = 0, vez1 = a, ini = 0, rod = false; const mic = G.modo == 'mic', pares = [['C', 'Am'], ['Am', 'F'], ['C', 'F'], ['C', 'G7'], ['F', 'G7']];
    moldura('Desafio', `Troque entre ${a} e ${b}`, mic ? 'Toque o acorde onde a pulga vai pousar. Ela só pula se soar limpo.' : G.modo == 'so' ? 'Toque na tela a cada troca que soar limpa.' : 'Troque os acordes no ar e toque na tela a cada troca.', `${livre ? `<div class="pares" role="group" aria-label="Escolha a troca">${pares.map(p => `<button class="b ${p[0] == a && p[1] == b ? 'on' : ''}" data-pp="${p}">${p.join(' e ')}</button>`).join('')}</div>` : ''}<div class="lagoa"><div class="fl" data-c="${a}" style="--c:${COR[a]}">${diag(a, F[a])}</div><div class="cnt"><output>0</output><span>trocas</span></div><div class="fl" data-c="${b}" style="--c:${COR[b]}">${diag(b, F[b])}</div><i class="sal">${pulga()}</i></div><div class="tempo"><i></i></div>`, `<button class="b go" data-g>Começar, ${s} segundos</button><button class="b" data-pl>Pular</button>`);
    $$('[data-pp]', A).forEach(x => x.onclick = () => { const [c, d] = x.dataset.pp.split(','); limpa(); ETAPA.pulo({ a: c, b: d, s, livre }, ok); });
    const sal = $('.sal', A), onde = (c, pula) => { const e = $(`.fl[data-c="${c}"]`, A), x = e.offsetLeft + e.offsetWidth / 2, y = e.offsetTop, de = sal._x; sal.style.left = x + 'px'; sal.style.top = y + 'px'; if (pula && !calmo() && de != null) sal.animate([{ transform: `translate(${de - x}px,0)` }, { transform: `translate(${(de - x) / 2}px,-90px) scale(1.15)` }, { transform: 'none' }], { duration: 260, easing: 'ease-in-out' }); sal._x = x; $$('.fl', A).forEach(f => f.classList.toggle('alvo', rod && f.dataset.c != c)); };
    onde(a); const ro = new ResizeObserver(() => onde(vez1)); ro.observe($('.lagoa', A)); noFim(() => ro.disconnect()); $('[data-pl]', A).onclick = () => ok(null);
    $('[data-g]', A).onclick = async () => {
      const c = au(); await c.resume(); rod = true; $('.pares', A)?.remove(); onde(a); ini = performance.now(); pe('<p class="ao">Valendo</p>');
      const troca = () => { if (!rod) return; n++; vez1 = vez1 == a ? b : a; onde(vez1, true); $('.cnt output', A).textContent = n; if (G.modo == 'tela') toca(F[vez1]); };
      if (mic) escuta((k, e) => { if (k == 'acorde' && rod && confere(e.v, vez1 == a ? b : a).ok) troca(); }); else golpe(troca);
      quadro(() => { if (!rod) return; const r = 1 - (performance.now() - ini) / (s * 1e3); $('.tempo i', A).style.transform = `scaleX(${Math.max(0, r)})`; if (r <= 0) { rod = false; const v = vez; setTimeout(() => v == vez && acaba(), 200); } });
      const acaba = () => { limpa(); const pm = Math.round(n * 60 / s), novo = recorde('pulo', pm); L.pulos = pm; if (pm) reage('comemorando', novo ? 2 : 1); else reage('errou'); anota('pulo', [a, b].join(' e '), pm); if (!surdo()) [60, 64, 67, 72].forEach((m, i) => nota(m + 12, au().currentTime + i * .08, .3)); pe(`<p class="ao">${pm} por minuto${novo && pm ? ', seu recorde' : ''}${pm < 30 ? '. Com 30, a troca já cabe em uma música lenta' : ''}</p><button class="b" data-r>De novo</button><button class="b go" data-k>Continuar</button>`); $('[data-r]', A).onclick = () => { limpa(); ETAPA.pulo({ a, b, s, livre }, ok); }; $('[data-k]', A).onclick = () => ok(Math.min(1, .5 + pm / 60)); $('.pe .go', A).focus(); };
    };
  },

  /* o som some e a pessoa volta no tempo certo */
  dorme({ r, livre }, ok) {
    let i = 0, soma = 0, seg = 0; const mic = G.modo == 'mic';
    moldura('Desafio', 'Acorde a pulga no tempo', `A pulga pula 4 vezes e dorme. Continue contando no mesmo ritmo e ${mic ? 'toque C' : 'toque na tela'} uma vez, quando chegar a bolinha branca.`, `<div class="cama"><i class="sal">${mascote('parado')}</i><div class="cont"></div></div><p class="ret" role="status"></p>`, '<button class="b go" data-g>Começar</button><button class="b" data-pl>Pular</button>', '');
    $('[data-pl]', A).onclick = () => ok(null); $('[data-g]', A).onclick = rodada; const sal = $('.sal', A), dono = sal.firstElementChild;
    async function rodada() {
      const c = au(); await c.resume(); limpa(); const sil = livre ? [4, 4, 8, 8, 12, 16][Math.min(i, 5)] : r[i], bpm = livre ? 76 + (i % 4) * 8 : 80, z = 60 / bpm, t0 = c.currentTime + .4, alvo = t0 + (4 + sil) * z; let feito = false, q0 = -1;
      dono.estado = 'parado'; $('.ret', A).textContent = ''; pe(`<p class="ao">Rodada ${i + 1}${livre ? '' : ` de ${r.length}`}, ${sil} tempos de silêncio</p>`); $('.cont', A).innerHTML = Array(4 + sil + 1).fill().map((_, k) => `<i class="${k < 4 ? '' : k == 4 + sil ? 'av' : 'sn'}">${k % 4 + 1}</i>`).join('');
      for (let k = 0; k < 4; k++) { if (surdo()) tique(t0 + k * z, k == 0); else { click(t0 + k * z, k == 0); toca(F.C, t0 + k * z, false, .7); } }
      const cs = $$('.cont i', A), resp = t => { if (feito || t < t0 + 4.3 * z) return; feito = true; const d = Math.round((t - alvo - (mic ? .07 : 0)) * 1e3); fimR(d); };
      if (mic) escuta((k, e) => k == 'toque' && resp(e.t)); else golpe(t => { if (t > t0 + 4.3 * z) toca(F.C); resp(t); });
      quadro(() => { const b = Math.floor((T() - t0) / z); if (b != q0 && b >= 0 && !feito) { q0 = b; if (b < 4) { cs[b]?.classList.add('on'); if (!calmo()) sal.animate([{ transform: 'none' }, { transform: 'translateY(-50px)' }, { transform: 'none' }], { duration: z * 600, easing: 'ease-out' }); } else if (b == 4) dono.estado = 'dormindo'; } if (!feito && T() > alvo + z * 1.3) { feito = true; fimR(null); } });
      function fimR(d) {
        const ab = Math.abs(d), bom = d != null && ab <= 150, n = d == null ? 0 : Math.max(0, Math.min(1, 1 - (ab - 60) / 340)); soma += n; if (bom) seg++; if (d != null) { dono.estado = 'parado'; dono.reagir(bom ? 'comemorando' : 'errou'); } cs.at(-1).classList.add('on'); cs.forEach(x => x.classList.add('vis')); if (bom && !calmo()) sal.animate([{ transform: 'none' }, { transform: 'translateY(-90px) rotate(14deg)' }, { transform: 'none' }], 420);
        $('.ret', A).textContent = d == null ? 'O tempo 1 passou e ela continuou dormindo.' : ab <= 60 ? 'Acertou, bem no tempo.' : bom ? `Acertou, só um pouco ${d < 0 ? 'cedo' : 'tarde'}.` : `${d < 0 ? 'Cedo' : 'Tarde'} demais, por ${(ab / 1e3).toFixed(1).replace('.', ',')} segundo.`; (L.ms ||= []).push(d == null ? 999 : ab); i++; const v = vez;
        setTimeout(() => { if (v != vez) return; const acabou = livre ? !bom : i >= r.length; if (!acabou) { pe('<button class="b go" data-g>Próxima</button>'); $('[data-g]', A).onclick = rodada; $('[data-g]', A).focus(); return; }
          if (livre) { const nv = recorde('dorme', seg); pe(`<p class="ao">${seg} ${seg == 1 ? 'vez seguida' : 'vezes seguidas'}${nv && seg ? ', seu recorde' : ''}</p><button class="b" data-r>De novo</button><button class="b go" data-k>Terminar</button>`); $('[data-r]', A).onclick = () => { limpa(); ETAPA.dorme({ livre }, ok); }; } else pe('<button class="b go" data-k>Continuar</button>');
          $('[data-k]', A).onclick = () => ok(livre ? 1 : soma / r.length); $('[data-k]', A).focus(); }, 600);
      }
    }
  },

  /* de ouvido */
  ouv({ k, n, rnd = Math.random, livre }, ok) {
    let i = 0, ac = 0; const pega = a => a[rnd() * a.length | 0], T4 = ['C', 'Am', 'F', 'G7'];
    const TI = { cor: ['C ou Am?', 'Ouça quantas vezes quiser.'], corda: ['Qual corda tocou?', 'Toque nela no desenho.'], casa: ['Terminou ou falta um acorde?', 'São quatro acordes. Preste atenção no último.'], seq: ['Que sequência é essa?', 'Começa em C. Descubra os outros três.'], qual: ['Qual acorde é?', 'Ouça e escolha.'] }[k];
    const tocaS = (l, z = .75) => { const c = au(); l.forEach((x, j) => toca(F[x], c.currentTime + .05 + j * z)); };
    prox();
    function prox() {
      limpa(); let certo, som1, op;
      if (k == 'cor' || k == 'qual') { op = k == 'cor' ? ['C', 'Am'] : T4; certo = pega(op); som1 = () => tocaS([certo]); }
      if (k == 'corda') { certo = pega([0, 1, 2, 3]); som1 = () => nota(SOLTA[certo]); }
      if (k == 'casa') { certo = pega(['casa', 'ar']); som1 = () => tocaS(certo == 'casa' ? ['C', 'F', 'G7', 'C'] : ['C', 'Am', 'F', 'G7']); }
      if (k == 'seq') { certo = [0, 0, 0].map(() => pega(T4)); for (let j = 0; j < 3; j++) while (certo[j] == (j ? certo[j - 1] : 'C')) certo[j] = pega(T4); som1 = () => tocaS(['C', ...certo], .85); }
      const corpo = k == 'corda' ? '<div class="br so"></div>' : k == 'casa' ? '<div class="ops"><button data-r="casa"><strong>Terminou</strong></button><button data-r="ar"><strong>Falta um acorde</strong></button></div>' : k == 'seq' ? `<div class="sq"><i style="--c:${COR.C}">C</i><i></i><i></i><i></i></div><div class="ops ac">${T4.map(c => `<button data-r="${c}" style="--c:${COR[c]}">${diag(c, F[c])}</button>`).join('')}</div>` : `<div class="ops ac">${op.map(c => `<button data-r="${c}" style="--c:${COR[c]}">${diag(c, F[c])}</button>`).join('')}</div>`;
      moldura('Escute', TI[0], TI[1], corpo + '<p class="ret" role="status"></p>', `<button class="b" data-o>Ouvir de novo</button><p class="ao">${livre ? `${ac} ${ac == 1 ? 'acerto' : 'acertos'}` : `${i + 1} de ${n}`}</p>`);
      $('[data-o]', A).onclick = som1; const v0 = vez; setTimeout(() => v0 == vez && som1(), 350); let feito = false; const chute = [];
      const resp = (r, el) => {
        if (feito) return; if (k == 'seq') { if (chute.length < 3) { chute.push(r); const q = $$('.sq i', A)[chute.length]; q.textContent = r; q.style.setProperty('--c', COR[r]); cala(); toca(F[r]); } if (chute.length < 3) return; r = chute; }
        feito = true; const nq = k == 'seq' ? certo.filter((x, j) => x == chute[j]).length / 3 : +(r === certo); ac += nq; if (nq == 1 && !surdo()) nota(84, au().currentTime + .1, .25), nota(88, au().currentTime + .2, .25); if (el) el.classList.add(nq == 1 ? 'ok' : 'no'); fica('parado'); reage(nq == 1 ? 'comemorando' : 'errou');
        const nm = k == 'corda' ? `corda ${nome(SOLTA[certo])}` : k == 'casa' ? (certo == 'casa' ? 'terminou no C' : 'parou no G7, que pede mais um acorde') : k == 'seq' ? ['C', ...certo].join(', ') : certo; if (k == 'corda') vibra($('.br', A), certo);
        $('.ret', A).textContent = nq == 1 ? `Certo: ${nm}.` : k == 'seq' ? `Você pegou ${Math.round(nq * 3)} de 3. Era ${nm}.` : `${k == 'casa' ? 'Não: ' : 'Era '}${nm}. ${k == 'casa' || k == 'corda' ? 'Ouça de novo.' : 'Ouça os dois para comparar.'}`; if (nq < 1 && k != 'seq' && k != 'casa' && k != 'corda') setTimeout(() => v0 == vez && tocaS([certo, r], 1.1), 500); i++;
        const acabou = livre ? nq < 1 : i >= n; let nv = false; if (acabou && livre) nv = recorde('ouvido', ac);
        pe(`<button class="b" data-o>Ouvir de novo</button>${acabou && livre ? `<p class="ao">${ac} ${ac == 1 ? 'acerto seguido' : 'acertos seguidos'}${nv && ac ? ', seu recorde' : ''}</p><button class="b" data-rr>De novo</button>` : ''}<button class="b go" data-k>${acabou ? livre ? 'Terminar' : 'Continuar' : 'Próxima'}</button>`); $('[data-o]', A).onclick = som1; const rr = $('[data-rr]', A); if (rr) rr.onclick = () => ETAPA.ouv({ k, livre }, ok); $('[data-k]', A).onclick = () => { if (!acabou) return prox(); L.ouv = ac; if (!livre) anota('ouvido', k, ac / n * 100); ok(livre ? 1 : ac / n); }; $('[data-k]', A).focus();
      };
      if (k == 'corda') { const br = $('.br', A); braco(br, F.solta, s => resp(s)); } else $('.ops', A).onclick = e => { const b = e.target.closest('[data-r]'); if (b) resp(b.dataset.r, b); };
    }
  },

  teo({ k }, ok) { TEORIA[k](() => ok(null)); },
};

/* ---------- teoria para mexer ---------- */
/* toda tela de teoria tem um objetivo: até cumprir, o botão é "Pular"; depois, vira "Continuar" */
const seguir = ok => { let f = false; pe('<button class="b" data-k>Pular</button>'); $('[data-k]', A).onclick = ok; return () => { if (f) return; f = true; fica('parado'); reage('comemorando'); const b = $('[data-k]', A); pe('<p class="ao" role="status">Objetivo cumprido</p><button class="b go" data-k>Continuar</button>'); $('[data-k]', A).onclick = b.onclick; if (!surdo()) [84, 88, 91].forEach((m, i) => nota(m, au().currentTime + .35 + i * .08, .2)); }; };
const NC = { 0: '#ffe14d', 4: '#ff9ccb', 7: '#7fe3e0', 9: '#ffb27a', 5: '#b5e66b', 11: '#b9a4ff', 2: '#9cc4ff' };
const bola = m => `<button class="nt" data-m="${m}" style="--c:${NC[m % 12]}">${nome(m)}</button>`;
const TEORIA = {
  acorde(ok) {
    moldura('Entenda', 'Ouça as notas do C', 'Toque nas quatro bolas para ouvir de que é feito o C.', `<div class="nts">${notas(F.C).map(bola).join('')}</div><p class="ret" role="status"></p>`); const feito = seguir(ok), v = new Set();
    $('.nts', A).onclick = e => { const b = e.target.closest('.nt'); if (!b) return; nota(+b.dataset.m); b.classList.add('on'); v.add($$('.nt', A).indexOf(b)); const r = $('.ret', A); if (v.size == 4) { r.textContent = 'Quatro cordas, só três notas: dó, mi e sol. O dó aparece duas vezes. Essas três formam o acorde de dó, o C.'; setTimeout(() => L && toca(F.C), 500); feito(); } };
  },
  menor(ok) {
    const N = { C: [60, 64, 67], Am: [60, 64, 69] }, v = new Set();
    moldura('Entenda', 'Compare C e Am', 'Toque nos dois cartões e ouça a diferença.', `<div class="ops cmp">${['C', 'Am'].map(c => `<button data-c="${c}" style="--c:${COR[c]}">${diag(c, F[c])}<span class="nts">${N[c].map((m, i) => `<i class="nt ${i == 2 ? 'dif' : ''}">${nome(m)}</i>`).join('')}</span></button>`).join('')}</div><p class="ret" role="status">Embaixo de cada desenho estão as notas do acorde.</p>`); const feito = seguir(ok);
    $('.ops', A).onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; toca(F[b.dataset.c]); b.classList.add('ok'); v.add(b.dataset.c); const m = $('.ret', A); if (v.size < 2) return m.textContent = `Este é o ${b.dataset.c}. Agora toque no outro.`; $('.cmp', A).classList.add('ver'); m.textContent = 'Dó e mi estão nos dois. Só a última nota muda: sol no C, lá no Am. Para muita gente, isso deixa o Am mais triste. O “m” quer dizer menor.'; feito(); };
  },
  tensao(ok) {
    moldura('Entenda', 'Qual deles soa como final?', 'Toque o G7 e, logo depois, o C.', `<div class="ops ac"><button data-c="G7" style="--c:${COR.G7}">${diag('G7', F.G7)}</button><button data-c="C" style="--c:${COR.C}">${diag('C', F.C)}</button></div><p class="ret" role="status"></p>`); const feito = seguir(ok); let g = false;
    $('.ops', A).onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; const c = b.dataset.c; toca(F[c]); $('.ret', A).textContent = c == 'G7' ? 'Parece que falta alguma coisa? O si quer subir para dó, e o fá quer descer para mi. Agora toque C.' : g ? 'Pronto, resolveu. Muita música termina assim: G7 e depois C.' : 'Este é o ponto de repouso. Toque o G7 e volte para cá.'; if (c == 'C' && g) feito(); g = c == 'G7'; };
  },
  monte(ok) {
    const c4 = ['C', 'Am', 'F', 'G7'], q = ['C', 'Am', 'F', 'G7']; let v = null;
    moldura('Entenda', 'Monte uma sequência', 'Toque nos quadros para trocar os acordes e depois ouça como ficou.', `<div class="sq gd">${q.map((c, i) => `<button data-i="${i}" style="--c:${COR[c]}">${c}</button>`).join('')}</div><button class="b" data-t>Ouvir a minha</button><p class="ret">Estes quatro combinam em qualquer ordem porque usam as mesmas sete notas. Terminar em C dá sensação de final.</p>`); const feito = seguir(ok);
    $('.sq', A).onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; q[i] = c4[(c4.indexOf(q[i]) + 1) % 4]; b.textContent = q[i]; b.style.setProperty('--c', COR[q[i]]); toca(F[q[i]]); };
    $('[data-t]', A).onclick = () => { feito(); cala(); const c = au(), z = .36; v = vez; q.forEach((x, i) => { 'd-du'.split('').forEach((g, j) => g != '-' && toca(F[x], c.currentTime + .05 + (i * 4 + j) * z, g == 'u')); setTimeout(() => v == vez && $$('.sq button', A).forEach((b, j) => b.classList.toggle('on', j == i)), (i * 4 * z + .05) * 1e3); }); toca(F.C, c.currentTime + .05 + 16 * z); };
  },
  pulso(ok) {
    const N = 8; let t = [], fim = false;
    moldura('Entenda', 'Bata 8 vezes por igual', 'Toque na pulga em um ritmo constante, na velocidade que quiser. O objetivo é deixar o mesmo espaço entre uma batida e outra.', `<button class="bum" aria-label="Bater">${pulga()}</button><div class="placar gr8" aria-hidden="true">${'<i></i>'.repeat(N)}</div><p class="ret" role="status">Comece quando quiser.</p>`); const feito = seguir(ok);
    const b = $('.bum', A), pts = $$('.placar i', A), diz = x => $('.ret', A).textContent = x; b.onpointerdown = () => bate(); b.onclick = e => { if (e.detail === 0) bate(); };
    const de0 = () => { t = []; pts.forEach(p => p.className = ''); };
    function bate() {
      const n = performance.now(); if (fim) { fim = false; de0(); } if (t.length && n - t.at(-1) > 2000) de0();
      toca(F.C, 0, false, .6); if (!calmo()) b.animate([{ transform: 'scale(.9)' }, { transform: 'none' }], 140);
      /* compara com o espaço médio até aqui; saiu do ritmo, a contagem recomeça desta batida */
      if (t.length > 1) { const m = (t.at(-1) - t[0]) / (t.length - 1), d = (n - t.at(-1)) / m - 1; if (Math.abs(d) > .2) { const k = t.length; de0(); t = [n]; pts[0].className = 'ok'; return diz(`Essa veio ${d < 0 ? 'cedo' : 'tarde'}. Você chegou a ${k}. Conte de novo a partir daqui.`); } }
      t.push(n); pts[t.length - 1].className = 'ok'; if (t.length < N) return diz(t.length < 3 ? 'Continue nesse ritmo.' : `${t.length} iguais. Continue.`);
      fim = true; feito(); diz(`Isso é o pulso: o tempo que fica igual a música inteira, mesmo quando você não toca. O seu foi de ${Math.round(6e4 * (N - 1) / (t.at(-1) - t[0]))} bpm, ou batidas por minuto.`);
    }
  },
  grade(ok) {
    let p = [...'d-d-d-d-'], lp = null; const des = () => $('.pista', A).innerHTML = p.map((c, i) => `<button class="pad ${c == '-' ? 'vz' : ''}" data-i="${i}" aria-label="Passo ${i + 1}: ${c == '-' ? 'pausa' : c == 'd' ? 'para baixo' : 'para cima'}">${arrow(c)}<b>${i % 2 ? 'e' : i / 2 + 1}</b></button>`).join('');
    moldura('Entenda', 'Monte uma batida', 'Toque nos quadros para ligar ou desligar golpes. Depois ouça como ficou.', `<div class="pista gd"></div><button class="b" data-t>Ouvir em repetição</button><p class="ret">Nos números a mão desce, nos “e” ela sobe. Na pausa ela passa pelas cordas sem encostar. É isso que segura o ritmo.</p>`); const feito = seguir(ok); des();
    $('.pista', A).onclick = e => { const b = e.target.closest('.pad'); if (!b) return; const i = +b.dataset.i; p[i] = p[i] == '-' ? (i % 2 ? 'u' : 'd') : '-'; des(); $(`.pad[data-i="${i}"]`, A).focus(); if (!lp && p[i] != '-') toca(F.C, 0, p[i] == 'u'); };
    $('[data-t]', A).onclick = e => { if (lp) { clearInterval(lp); lp = null; cala(); e.target.textContent = 'Ouvir em repetição'; return; } const c = au(), z = .36; let n = 0, t0 = c.currentTime + .1; feito(); e.target.textContent = 'Parar'; lp = setInterval(() => { while (t0 + n * z < c.currentTime + .12) { const i = n % 8, g = p[i], t = t0 + n * z; if (g != '-') toca(F.C, t, g == 'u'); if (i % 2 == 0) click(t, i == 0); setTimeout(() => lp && $$('.pad', A).forEach((x, j) => x.classList.toggle('at', j == i)), (t - c.currentTime) * 1e3); n++; } }, 25); noFim(() => { clearInterval(lp); lp = null; }); };
  },
  cordas(ok) {
    moldura('Entenda', 'Ouça as quatro cordas', 'Toque em cada uma. Depois você vai reconhecer cada uma pelo som.', '<div class="br so"></div><p class="ret" role="status">A de baixo no desenho é a mais perto do seu rosto.</p>'); const feito = seguir(ok), v = new Set();
    braco($('.br', A), F.solta, s => { v.add(s); if (v.size == 4) feito(); $('.ret', A).textContent = ['Sol. Fica do lado das graves, mas soa aguda. É o que dá o brilho do ukulele.', 'Dó. É a mais grave das quatro.', 'Mi. Um pouco mais aguda que a dó.', 'Lá. É a mais aguda.'][s]; });
  },
};

/* ---------- desafios ---------- */
const semente = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(), 16777619); return () => { h = Math.imul(h ^ h >>> 15, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };
function desafio(k) {
  au(); const fimLivre = () => fecha(), c = { dia: ['#ffe14d', '#f7c81f'], pulo: ['#ff9ccb', '#ff7db0'], dorme: ['#9cc4ff', '#75a9f7'], ouvido: ['#b5e66b', '#97cf45'], cego: ['#ffb27a', '#f79750'] }[k], cor = { bg: c[0], sh: c[1], fim: fimLivre };
  if (k == 'pulo') return abreAula({ ...cor, s: [{ t: 'pulo', a: 'C', b: 'Am', s: 60, livre: 1 }] });
  if (k == 'dorme') return abreAula({ ...cor, s: [{ t: 'dorme', livre: 1 }] });
  if (k == 'ouvido') return abreAula({ ...cor, s: [{ t: 'ouv', k: sabe().size > 2 ? 'qual' : 'cor', livre: 1 }] });
  if (k == 'cego') { const s = sabe(), m = Object.keys(MUS).filter(x => seq(MUS[x].q).every(y => s.has(y[0])) && x != 'frere'), v = m.length ? m : ['quintal']; return abreAula({ ...cor, s: [{ ...musica(sorteia(v)), cego: 1 }] }); }
  const h = chave(), r = semente('pulga' + h), pr = [['C', 'Am'], ['Am', 'F'], ['C', 'G7'], ['C', 'F']][r() * 4 | 0], o = ['cor', 'corda', 'casa'][r() * 3 | 0];
  abreAula({ bg: c[0], sh: c[1], s: [{ t: 'ouv', k: o, n: 3, rnd: r }, { t: 'pulo', a: pr[0], b: pr[1], s: 30 }, dorme([4, 8][r() * 2 | 0])], fim() {
    const ms = L.ms?.[0], pt = [L.ouv == null ? null : `ouvido ${L.ouv}/3`, L.pulos == null ? null : `${L.pulos} pulos por minuto`, ms == null ? null : ms == 999 ? 'a pulga não acordou' : ms <= 60 ? 'pulga acordada no tempo' : `pulga acordada com ${(ms / 1e3).toFixed(1).replace('.', ',')} s de erro`].filter(Boolean); if (pt.length && !G.dia[h]) { G.dia = { [h]: pt.join(', ') }; guarda(); }
    const tx = `Pulga do dia ${h.slice(8)}/${h.slice(5, 7)}: ${pt.join(', ')}. ${location.href.split('#')[0]}#aprender`; moldura('Desafio do dia', pt.length ? 'Feito por hoje' : 'Você pulou tudo', pt.length ? pt.join(', ')[0].toUpperCase() + pt.join(', ').slice(1) + '. Amanhã tem outro.' : 'O desafio continua aqui até a meia-noite.', `<div class="festa">${mascote(pt.length ? 'comemorando' : 'dormindo')}</div>`, `${pt.length ? '<button class="b go" data-s>Compartilhar</button>' : ''}<button class="b" data-z="fecha">Voltar</button>`, '');
    const b = $('[data-s]', A); if (b) b.onclick = async () => { try { if (navigator.share && matchMedia('(pointer:coarse)').matches) await navigator.share({ text: tx }); else { await navigator.clipboard.writeText(tx); b.textContent = 'Texto copiado'; } } catch (e) { if (e.name != 'AbortError') { $('.sub', A).textContent = tx; b.textContent = 'Copie o texto acima'; } } };
  } });
}
async function afinador() {
  volta = document.activeElement; au(); L = { i: 0 }; A.style.setProperty('--bg', '#7fe3e0'); A.style.setProperty('--sh', '#4fcac9'); A.hidden = false; $('#home').inert = P.inert = true; document.body.style.overflow = 'hidden';
  moldura('', 'Afinar', 'Toque uma corda de cada vez, com calma.', `<div class="af"><div class="mst"><i class="meio"></i><i class="sal">${pulga()}</i></div><strong class="nn">Toque uma corda</strong><p class="ret" role="status"></p></div><div class="fx cen">${[0, 1, 2, 3].map(s => `<button class="b" data-s="${s}">Ouvir ${nome(SOLTA[s])}</button>`).join('')}</div>`, '<button class="b" data-z="fecha">Pronto</button>', 'ouvindo'); $('[data-z=modo]', A)?.remove();
  let mudo = 0; $$('[data-s]', A).forEach(b => b.onclick = () => { nota(SOLTA[+b.dataset.s]); mudo = performance.now() + 1900; }); const v = vez; if (!await Mic.liga()) { if (v == vez && L) { $('.nn', A).textContent = 'Afine de ouvido'; $('.ret', A).textContent = 'O microfone não abriu. Ouça cada nota e gire a tarraxa até ficar igual.'; } return; } if (v != vez || !L) return Mic.desliga();
  let h = [], tk = 0; quadro(() => { if (++tk % 4 || performance.now() < mudo) return; const f = altura(Mic.w, window.Pulga.ctx.sampleRate); if (!f) { h = []; return; } h.push(f); h = h.slice(-5); const m = [...h].sort((a, b) => a - b)[h.length >> 1], md = 69 + 12 * Math.log2(m / 440), s = [0, 1, 2, 3].sort((a, b) => Math.abs(SOLTA[a] - md) - Math.abs(SOLTA[b] - md))[0], ct = (md - SOLTA[s]) * 100; $('.af .sal', A).style.left = 50 + Math.max(-48, Math.min(48, ct)) + '%'; const bom = Math.abs(ct) < 6; $('.af', A).classList.toggle('bom', bom); fica(bom ? 'comemorando' : 'ouvindo'); $('.nn', A).textContent = 'Corda ' + nome(SOLTA[s]); $('.ret', A).textContent = bom ? 'Afinada.' : ct < 0 ? 'Está grave. Aperte a tarraxa aos poucos.' : 'Está aguda. Afrouxe um pouco.'; });
}
window.Aprender = { mostra(v) { if (!A.hidden) fecha(); vista = v; P.hidden = false; pagina(); }, esconde() { if (!A.hidden) fecha(); P.hidden = true; } };
document.addEventListener('visibilitychange', () => { if (document.hidden && L) cala(); });
window.Pulga.route();
}
