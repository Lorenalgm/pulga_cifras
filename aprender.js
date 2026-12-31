/* Aprender: o mapa é o braço do ukulele. Cada corda é um assunto, cada casa é uma parada, e qualquer parada abre em qualquer ordem.
   Parada praticada fica em dia por um tempo que cresce a cada volta (1, 2, 4, 8, 16, 30 dias). Depois pede uma revisão curta.
   Só há exercícios próprios e melodias em domínio público. O som do microfone é analisado aqui e nunca é enviado. Só é gravado quando a pessoa pede (ver Fita). */
{
const { esc, diag, fingers, au, buf, click, arrow, INK, S, save } = window.Pulga;
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const espera = ms => new Promise(r => setTimeout(r, ms)), sorteia = a => a[Math.random() * a.length | 0];

/* ---------- conteúdo ---------- */
/* ukulele e violão usam as mesmas aulas: mudam as cordas, os desenhos, as dicas e a escuta (ver trocaIns) */
const ehV = () => S.g.ins == 'v', inst = () => ehV() ? 'violão' : 'ukulele';
const F = { C: [0, 0, 0, 3], Am: [2, 0, 0, 0], G7: [0, 2, 1, 2], F: [2, 0, 1, 0], solta: [0, 0, 0, 0] };
const COR = { C: '#ffe14d', Am: '#ff9ccb', G7: '#7fe3e0', F: '#b5e66b' };
let SOLTA = [67, 60, 64, 69], IX = [0, 1, 2, 3], CN = ['sol', 'dó', 'mi', 'lá'], LO = 59, HI = 86; const NOTA = ['dó', 'dó#', 'ré', 'mi♭', 'mi', 'fá', 'fá#', 'sol', 'lá♭', 'lá', 'si♭', 'si'];
const notas = f => f.map((x, s) => x < 0 ? null : SOLTA[s] + x).filter(x => x != null), nome = m => NOTA[m % 12];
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
const mao = k => ({ t: 'mao', k }), som = c => ({ t: 'som', c }), pulo = (a, b, s = 30) => ({ t: 'pulo', a, b, s }), teo = k => ({ t: 'teo', k }), ouv = (k, n) => ({ t: 'ouv', k, n }), dorme = (...r) => ({ t: 'dorme', r });
/* c: corda, f: casa (1 e 2 são a fase 1; 3 e 4, a fase 2), usa: acordes necessários */
const PAR = [
  { id: 'a1', c: 'a', n: 'C', o: 'Montar o acorde C e tocar no ritmo.', k: 'O acorde C', usa: ['C'], s: [mao('desce'), som('C'), jam('C:16', 'd-------', 72, { n: 'Uma batida e espere' }), jam('C:16', 'd-d-d-d-', 60, { n: 'Uma batida por tempo' })] },
  { id: 'a2', c: 'a', n: 'Am', o: 'Aprender o acorde Am e trocar com o C.', k: 'A primeira troca: C e Am', usa: ['C', 'Am'], s: [som('Am'), jam('C:4 Am:4 C:4 Am:4', 'd-------', 60, { n: 'Troque com calma' }), pulo('C', 'Am'), jam('C:8 Am:8', 'd-d-d-d-', 60, { n: 'C e Am no ritmo' })] },
  { id: 'a3', c: 'a', n: 'G7', o: 'Aprender o G7 e voltar para o C.', k: 'O acorde G7', usa: ['C', 'G7'], s: [som('G7'), jam('C:4 G7:4 C:4 G7:4 C:4', 'd-------', 60, { n: 'Troque com calma' }), pulo('C', 'G7'), teo('tensao'), jam('C:8 G7:8 C:4', 'd-d-d-d-', 60, { n: 'C e G7 no ritmo' })] },
  { id: 'a4', c: 'a', n: 'F', o: 'Aprender o F e tocar quatro acordes em sequência.', k: 'O acorde F', usa: ['C', 'Am', 'F', 'G7'], s: [som('F'), pulo('Am', 'F'), jam('C:4 Am:4 F:4 G7:4 C:4', 'd-------', 60, { n: 'Quatro acordes com calma' }), jam('C:4 Am:4 F:4 G7:4 C:4', 'd---d---', 60, { n: 'Quatro acordes, duas batidas em cada' })] },
  { id: 'r1', c: 'r', n: 'Pulso', o: 'Tocar sempre no mesmo ritmo, até quando o som some.', k: 'O pulso', usa: ['C'], s: [jam('C:16', 'd-d-d-d-', 66), teo('pulso'), dorme(4, 4)] },
  { id: 'r2', c: 'r', n: 'Pausa', o: 'Deixar tempos em silêncio sem perder a contagem.', k: 'Pausas na batida', usa: ['C'], s: [jam('C:16', 'd---d---', 66, { n: 'Pausa no 2 e no 4' }), teo('grade'), jam('C:16', 'd-d---d-', 66, { n: 'Pausa só no 3' })] },
  { id: 'r3', c: 'r', n: 'Para cima', o: 'Usar também a subida da mão, entre um tempo e outro.', k: 'A batida para cima', usa: ['C', 'Am'], s: [mao('sobe'), jam('C:16', 'd-d-d-du', 56, { n: 'Uma subida no fim' }), teo('grade'), jam('C:16', 'd-dud-du', 56, { n: 'Duas subidas' })] },
  { id: 'r4', c: 'r', n: 'Balanço', o: 'Tocar uma batida muito usada em música pop.', k: 'A batida de balanço', usa: ['C', 'Am'], s: [jam('C:16', 'd-du-udu', 50, { n: 'Balanço bem devagar' }), jam('C:16', 'd-du-udu', 62, { n: 'Balanço devagar' }), jam('C:8 Am:8', 'd-du-udu', 58, { n: 'Balanço com C e Am' })] },
  { id: 'o1', mic: ['C', 'Am'], c: 'o', n: 'C ou Am', o: 'Ouvir um acorde e dizer se é C ou Am.', k: 'C ou Am, de ouvido', usa: [], s: [teo('menor'), ouv('cor', 5)] },
  { id: 'o2', mic: ['C'], c: 'o', n: 'Igual ou mudou', o: 'Ouvir dois acordes e dizer se são iguais.', k: 'Igual ou mudou?', usa: [], s: [ouv('muda', 6)] },
  { id: 'o3', mic: ['C', 'G7'], c: 'o', n: 'É o final?', o: 'Perceber se a música terminou ou se ainda falta um acorde.', k: 'O final de uma música', usa: [], s: [teo('tensao'), ouv('casa', 5)] },
  { id: 'o4', mic: ['C', 'Am', 'F', 'G7'], c: 'o', n: 'Sequência', o: 'Ouvir quatro acordes e descobrir quais são.', k: 'Uma sequência de ouvido', usa: [], s: [teo('monte'), ouv('seq', 2)] },
  { id: 'm1', c: 'm', f: 1, n: 'Frère Jacques', d: 'Só com o C', o: 'Tocar uma música inteira com um acorde só.', k: 'Frère Jacques', usa: ['C'], s: [musica('frere', { bpm: 76, lento: 1 }), musica('frere')] },
  { id: 'm2', c: 'm', f: 2, n: 'Pulo no quintal', d: 'Com C e Am', o: 'Tocar uma música com dois acordes, até sem olhar para eles.', k: 'Pulo no quintal', usa: ['C', 'Am'], s: [musica('quintal', { bpm: 66, lento: 1 }), pulo('C', 'Am'), musica('quintal'), musica('quintal', { cego: 1 })] },
  { id: 'm3', c: 'm', f: 3, n: 'Ode à alegria', d: 'Com C e G7', o: 'Acompanhar uma melodia de Beethoven com dois acordes.', k: 'Ode à alegria', usa: ['C', 'G7'], s: [musica('ode', { bpm: 62, lento: 1 }), pulo('C', 'G7'), musica('ode'), musica('ode', { cego: 1 })] },
  { id: 'm4', c: 'm', f: 4, n: 'Estrelinha', d: 'Com C, F e G7', o: 'Tocar uma música com três acordes e trocas rápidas.', k: 'Brilha, brilha, estrelinha', usa: ['C', 'F', 'G7'], s: [musica('estrela', { bpm: 54, lento: 1 }), pulo('C', 'F'), musica('estrela'), musica('estrela', { cego: 1 })] },
];
const { FASES } = window.PulgaAulas; Object.assign(F, window.PulgaAulas.F); Object.assign(COR, window.PulgaAulas.COR); Object.assign(DICA, window.PulgaAulas.DICA); Object.assign(MUS, window.PulgaAulas.MUS); PAR.push(...window.PulgaAulas.PAR);
const UK = { F: { ...F }, DICA: { ...DICA }, SOLTA, CN };
/* violão: formas dentro das 4 primeiras casas; as mais fechadas usam a versão de 4 cordas */
const VI = { SOLTA: [40, 45, 50, 55, 59, 64], CN: ['mi grave', 'lá', 'ré', 'sol', 'si', 'mi aguda'], DICA: {}, F: Object.fromEntries(Object.entries({ C: 'x32010', Am: 'x02210', G7: '320001', F: 'xx3211', solta: '000000', C7: 'x32310', G: '320003', Dm: 'xx0231', A7: 'x02020', Em: '022000', D7: 'xx0212', A: 'x02220', D: 'xx0232', E7: '020100', Gm: 'xx0333', F7: 'xx1211', Bb: 'xx0331', Bm: 'x24432', B7: 'x21202', Fm: 'xx3111', E: '022100', C7M: 'x32000', Cm: 'x31013', Eb: 'xx1343', 'F#m': 'xx4222' }).map(([k, t]) => [k, [...t].map(x => x == 'x' ? -1 : +x)])) };
const DEDO = ['', 'indicador', 'médio', 'anelar', 'mindinho'], junta = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l.at(-1);
Object.entries(VI.F).forEach(([k, f]) => { const d = fingers(f), m = f.map((x, s) => x < 0 ? VI.CN[s] : '').filter(Boolean), t = junta(d.map(o => o.e > o.s ? `indicador deitado na casa ${o.f}, da corda ${VI.CN[f.indexOf(o.f)]} até a ${VI.CN[o.e]}` : `${DEDO[o.n]} na casa ${o.f} da ${VI.CN[o.s]}`)); VI.DICA[k] = t && t[0].toUpperCase() + t.slice(1) + '.' + (m.length ? ` Não toque ${m.length > 1 ? 'as cordas' : 'a corda'} ${junta(m)}.` : ''); });
/* cada fase tem 4 paradas por corda: o número do id diz a fase e a casa */
/* a trilha: 24 músicas, cada uma com 4 aulas nesta ordem: acorde, ritmo, ouvido e a música.
   b é o número da música. As trocas abaixo garantem que nenhum acorde é pedido antes de ser ensinado */
const TROCA = { o1: 2, o2: 1, a9: 10, a10: 9, a14: 15, a15: 14, o14: 15, o15: 14, o17: 19, o19: 17 }, ORD = 'arom';
PAR.forEach(p => { p.b = TROCA[p.id] || +p.id.slice(1); p.fase = Math.ceil(p.b / 4); });
PAR.sort((a, b) => a.b - b.b || ORD.indexOf(a.c) - ORD.indexOf(b.c));
/* aula de música: ouvir, tocar a melodia, acompanhar devagar e tocar inteira. As variações da própria aula entram no fim */
const notaCasa = m => m >= 69 ? [3, m - 69] : m >= 64 ? [2, m - 64] : [1, m - 60];
function trecho(m) { const cb = m.p.length / 2; let t = 0; const l = m.m.map(([n, d]) => { const o = [n, t]; t += d; return o; }).filter(x => x[0]); const q = [2, 4, 8].map(c => l.filter(x => x[1] < c * cb)).find(x => x.length > 10) || l, n = q.map(x => x[0]), cabe = d => Math.min(...n) + d >= 60 && Math.max(...n) + d <= 73, peso = d => n.reduce((t, x) => t + notaCasa(x + d)[1], 0);
  /* no tom da música, se couber nas 4 primeiras casas; se não, no tom com mais cordas soltas */
  const d = [0, 12].find(cabe) ?? [...Array(25).keys()].map(x => x - 6).filter(cabe).sort((x, y) => peso(x) - peso(y))[0] ?? 12; return n.map(x => notaCasa(x + d)); }
Object.entries({ m1: 'frere', m2: 'quintal', m3: 'ode', m4: 'estrela', m5: 'carneiro', m6: 'parabens', m7: 'santos', m8: 'susana', m9: 'sinos', m10: 'sitio', m11: 'minueto', m12: 'graca', m13: 'noite', m14: 'valsaadeus', m15: 'ninar', m16: 'verde', m17: 'largo', m18: 'odere', m19: 'montanha', m20: 'aura' }).forEach(([id, k]) => {
  const p = PAR.find(x => x.id == id), m = MUS[k], extra = p.s.filter(x => x.t == 'notas' && x.l[0][2] || x.t == 'jam' && !x.cego && !x.lento && x.n != m.t);
  const vel = Math.round(m.bpm * [.8, .85, .92, 1, 1, 1][p.fase - 1]), cb = m.p.length / 2, muda = []; let t = 0; seq(m.q).forEach(x => { muda.push(t % cb); t += x[1]; });
  /* a versão fácil tem só a batida em que o acorde muda: uma por compasso, ou duas */
  const facil = muda.every(x => !x) ? 'd-' + '-'.repeat(cb * 2 - 2) : cb == 4 && muda.every(x => x % 2 == 0) ? 'd---d---' : null, melodia = p.fase > 3, dv = { bpm: Math.max(46, Math.round(vel * .78)), lento: 1 };
  p.k = p.mus = m.t; p.s = [musica(k, { ouca: 1, bpm: vel }), ...(melodia ? [{ t: 'notas', n: 'Toque a melodia', l: trecho(m) }] : facil ? [musica(k, { p: facil, facil: 1, bpm: dv.bpm })] : []), ...(!melodia && p.fase > 1 && facil ? [] : [musica(k, dv)]), ...extra.filter(x => x.t == 'notas'), musica(k, { bpm: vel }), ...extra.filter(x => x.t == 'jam')];
});
/* o nome da música que cada grupo de 4 aulas ensina */
const alvo = b => { const p = PAR.find(x => x.b == b && x.c == 'm'); return p.mus || p.k; };
const NTEO = { compasso: 'Contar até 3 e até 4',  acorde: 'Ouvir as notas do C', menor: 'Comparar C e Am', tensao: 'Comparar G7 e C', monte: 'Montar uma sequência', pulso: 'Bater 8 vezes por igual', grade: 'Montar uma batida', cordas: 'Ouvir as cordas soltas' }, NOUV = { cor: 'Adivinhar: C ou Am?', corda: 'Adivinhar a corda', casa: 'Adivinhar: terminou?', seq: 'Descobrir a sequência', muda: 'Adivinhar: igual ou mudou?', qual: 'Adivinhar o acorde', dif: 'Adivinhar: maior ou menor?', sobe: 'Adivinhar: subiu ou desceu?', metro: 'Adivinhar: 3 ou 4 tempos?', ritmo: 'Adivinhar a batida', eco: 'Repetir as notas' };
const NMAO = { desce: 'Passar o dedo nas cordas', sobe: 'Voltar com o dedo para cima', puxa: 'Tocar uma corda de cada vez' };
const nomeE = s => s.t == 'mao' ? NMAO[s.k] : s.t == 'grava' ? 'Gravar você tocando' : s.t == 'som' ? `Montar o acorde ${s.c}` : s.t == 'pulo' ? `Trocar entre ${s.a} e ${s.b} por ${s.s} segundos` : s.t == 'teo' ? s.k == 'comp' ? `Comparar ${s.a} e ${s.b}` : NTEO[s.k] : s.t == 'notas' ? s.n == 'Toque a melodia' ? 'Tocar a melodia, nota por nota' : s.n : s.ouca ? 'Ouvir a música' : s.facil ? 'Tocar só na troca de acorde' : s.lento ? 'Tocar os acordes devagar' : s.t == 'ouv' ? s.op && s.k == 'cor' ? `Adivinhar: ${s.op.join(' ou ')}?` : NOUV[s.k] : s.t == 'dorme' ? 'Manter o tempo no silêncio' : s.m ? `Tocar ${s.n}${s.cego ? ' de memória' : ''}` : `Tocar: ${s.n || [...new Set(s.q.map(x => x[0]))].join(', ') + ' no tempo'}`;
const SOBRE = window.PulgaSobre;
/* minutos de uma aula, somando o que cada etapa costuma levar */
const tempoDe = s => Math.max(1, Math.round(s.reduce((a, x) => a + (x.t == 'jam' ? x.q.reduce((b, y) => b + y[1], 0) * 60 / x.bpm + 22 : x.t == 'pulo' ? x.s + 20 : x.t == 'ouv' ? x.n * (x.k == 'seq' ? 22 : 11) : x.t == 'dorme' ? x.r.reduce((b, y) => b + (y + 5) * .75 + 5, 0) : x.t == 'notas' ? x.l.length * 1.6 + 12 : x.t == 'mao' ? 30 : x.t == 'som' ? 35 : 30), 0) / 60));
const par = id => PAR.find(p => p.id == id), corda = id => CORDAS.find(c => c.id == id);

/* ---------- progresso ---------- */
const LK = 'pulga-aprender-v1', DIA = 864e5, INT = [0, 1, 2, 4, 8, 16, 30];
const chaveG = () => LK + (ehV() ? '-v' : '');
const G0 = () => ({ par: {}, dias: {}, meta: 3, rec: {}, modo: null, fone: false, dia: {}, hist: [], min: {}, pausa: null }); let G;
function carregaG() {
G = G0(); try { G = { ...G, ...JSON.parse(localStorage.getItem(chaveG())) }; } catch {}
if (!G.v) { G.modo = null; G.v = 2; }
if (G.v < 4) { if (G.conv == 'antes') delete G.conv; G.v = 4; } /* agora todo mundo entra com convite; o progresso antigo continua guardado */
 /* versões antigas podiam trocar o modo sem avisar: pergunta de novo */
/* o progresso é separado por instrumento; o convite vale para os dois */
if (!G.conv) try { G.conv = JSON.parse(localStorage.getItem(LK + (ehV() ? '' : '-v')))?.conv; } catch {}
}
carregaG();
const guarda = () => { try { localStorage.setItem(chaveG(), JSON.stringify(G)); } catch {} };
const chave = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const meiaNoite = (n = 0) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return +d; };
const estado = id => { const p = G.par[id]; return !p ? 'nova' : p.v > Date.now() ? 'ok' : 'due'; };
/* só sobe de nível quando chegou a hora de voltar: repetir no mesmo dia é treino, não avanço */
function conclui(id, nota) {
  const p = G.par[id] || { l: 0, v: 0, n: 0 };
  if (p.v <= Date.now()) p.l = nota >= .5 ? Math.min(6, p.l + 1) : Math.max(1, p.l - 1);
  if (G.pausa?.id == id) G.pausa = null; p.v = Math.max(p.v, meiaNoite(INT[p.l])); p.n++; p.d ||= chave(); p.u = Date.now(); G.par[id] = p;
}
const sei = id => { G.par[id] = { l: 3, v: meiaNoite(INT[3]), n: 0, u: Date.now() }; guarda(); };
const marcaDia = () => { const k = chave(), novo = !G.dias[k]; G.dias[k] = (G.dias[k] || 0) + 1; guarda(); return novo; };
/* dias tocados em sequência. Um dia de descanso a cada 7 não quebra; hoje só conta depois de tocar */
const seguidos = () => { let n = 0, i = G.dias[chave()] ? 0 : -1, falha = 99; const tem = k => G.dias[chave(new Date(meiaNoite(k) + 432e5))]; for (; ; i--, falha++) { if (tem(i)) n++; else if (n && falha >= 6 && tem(i - 1)) falha = 0; else if (!n && i == -1 && tem(-2)) falha = 0; else return n; } };
const semana = (w = 0) => { const d = new Date(meiaNoite()), s = (d.getDay() + 6) % 7; return [0, 1, 2, 3, 4, 5, 6].map(i => { const x = new Date(d); x.setDate(d.getDate() - s + i + w * 7); return { k: chave(x), hoje: i == s && !w, on: !!G.dias[chave(x)] }; }); };
const sabe = () => { const s = new Set(['C']), ini = G.perf?.ini || 1; PAR.forEach(p => (G.par[p.id] || p.b < ini) && p.usa.forEach(c => s.add(c))); return s; };
function sugere() {
  const ini = G.perf?.ini || 1; /* quem já toca começa mais à frente; o que ficou para trás continua aberto */
  const due = PAR.filter(p => estado(p.id) == 'due').sort((a, b) => G.par[a.id].v - G.par[b.id].v)[0];
  const nova = PAR.filter(p => estado(p.id) == 'nova').sort((a, b) => a.b - b.b || ORD.indexOf(a.c) - ORD.indexOf(b.c)).sort((a, b) => (a.b < ini) - (b.b < ini))[0];
  return { due, nova };
}
const recorde = (k, v) => { const r = G.rec[k] || (G.rec[k] = []), m = Math.max(0, ...r.map(x => x[1])); r.push([chave(), v]); if (r.length > 12) r.splice(0, r.length - 12); if (!r.some(x => x[1] >= m)) r.unshift([chave(), m]); guarda(); return v > m; };
/* cada etapa com nota entra no histórico: é dele que sai a evolução */
const anota = (t, k, v) => { G.hist.push([chave(), t, k, Math.round(v)]); if (G.hist.length > 500) G.hist.splice(0, G.hist.length - 500); guarda(); };
const melhor = k => Math.max(0, ...(G.rec[k] || []).map(x => x[1]));

/* ---------- som ---------- */
const T = () => { const c = window.Pulga.ctx; return c ? c.currentTime - (c.outputLatency || 0) : 0; };
let soando = [], soaAte = 0;
function nota(m, t = 0, v = .55, cala) {
  const c = au(), n = c.createBufferSource(), g = c.createGain(); t = Math.max(t, c.currentTime); soaAte = Math.max(soaAte, t + 1);
  n.buffer = buf(m); g.gain.value = v; n.connect(g).connect(window.Pulga.out); n.start(t);
  if (cala) g.gain.setTargetAtTime(0, t + cala, .05);
  soando.push(g); if (soando.length > 40) soando = soando.slice(-24); return g;
}
let maos = [];
function toca(f, t = 0, up, k = 1) {
  const c = au(), a = Math.max(t, c.currentTime), m = notas(f); maos.forEach(g => { try { g.gain.setTargetAtTime(0, a, .012); } catch {} });
  const o = m.length > 4 ? .72 : 1; maos = (up ? [...m].reverse().slice(0, m.length > 4 ? 4 : 3) : m).map((x, i) => nota(x, a + i * (m.length > 4 ? .011 : .014), (up ? .34 : .5) * k * o));
}
const cala = () => { const c = window.Pulga.ctx; if (c) soando.forEach(g => { try { g.gain.cancelScheduledValues(0); g.gain.setTargetAtTime(0, c.currentTime, .03); } catch {} }); soando = []; };
/* tique agudo: a escuta corta os agudos, então ele pode soar no alto-falante sem virar golpe */
function tique(t, forte) { const c = au(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = forte ? 5200 : 4200; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(forte ? .3 : .2, t + .004); g.gain.setTargetAtTime(0, t + .012, .012); o.connect(g).connect(c.destination); o.start(t); o.stop(t + .1); }
/* melodia da Pulga com o microfone aberto: som de caixinha de música, acima da região que a escuta usa para achar batidas e acordes */
function caixinha(m, t, dur) { const c = au(), g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.26, t + .012); g.gain.setTargetAtTime(.1, t + .02, .09); g.gain.setTargetAtTime(0, t + dur * .85, .05); g.connect(window.Pulga.out); [[1, 1], [2, .18]].forEach(([h, v]) => { const o = c.createOscillator(), q = c.createGain(); o.frequency.value = 440 * 2 ** ((m - 69) / 12) * h; q.gain.value = v; o.connect(q).connect(g); o.start(t); o.stop(t + dur + .4); }); soando.push(g); }
const agudo = l => { let s = 12; const b = Math.min(...l.filter(x => x[0]).map(x => x[0])); while (b + s < CORTE) s += 12; return s; }, CORTE = 79;
const surdo = () => G.modo == 'mic' && !G.fone;

/* ---------- microfone ----------
   Em vez de adivinhar qualquer acorde, compara o som com o acorde esperado e com os poucos que se confundem com ele. */
const Mic = {
  on: false, ouvintes: new Set(),
  async liga() {
    if (this.on) return true;
    try {
      const c = au(); window.Pulga.sessao('play-and-record'); this.st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); await c.resume();
      this.an = c.createAnalyser(); this.an.fftSize = 8192; this.an.smoothingTimeConstant = 0; this.src = c.createMediaStreamSource(this.st); this.src.connect(this.an);
      const f1 = c.createBiquadFilter(), f2 = c.createBiquadFilter(); f1.frequency.value = f2.frequency.value = 900; this.gr = c.createAnalyser(); this.gr.fftSize = 2048; this.src.connect(f1).connect(f2).connect(this.gr); let fx = this.src; for (let i = 0; i < 4; i++) { const f = c.createBiquadFilter(); f.frequency.value = 500; fx = fx.connect(f); } this.gr2 = c.createAnalyser(); this.gr2.fftSize = 2048; fx.connect(this.gr2); this.wg = new Float32Array(2048);
      this.w = new Float32Array(8192); this.q = new Float32Array(4096); this.h = []; this.ut = 0; this.on = true; this.iv = setInterval(() => this.escuta(), 12); return true;
    } catch { window.Pulga.sessao('playback'); return false; }
  },
  desliga() { if (!this.on) return; clearInterval(this.iv); this.st.getTracks().forEach(t => t.stop()); this.src.disconnect(); this.on = false; window.Pulga.sessao('playback'); },
  escuta() {
    const c = window.Pulga.ctx; this.an.getFloatTimeDomainData(this.w); (this.mel ? this.gr2 : this.gr).getFloatTimeDomainData(this.wg); let e = 0; for (let i = 2048 - 512; i < 2048; i++) e += this.wg[i] ** 2; e = Math.sqrt(e / 512); this.nivel = e;
    const t = c.currentTime, antes = this.h.filter(x => t - x[0] < .11 && t - x[0] > .02), piso = antes.length ? Math.min(...antes.map(x => x[1])) : 1; this.h.push([t, e]); if (this.h.length > 24) this.h.shift();
    if (e > .01 && e > piso * 1.6 + .004 && t - this.ut > .13) {
      this.ut = t; const ev = { t: t - .012 }; this.ouvintes.forEach(f => f('toque', ev));
      setTimeout(() => { if (!this.on || this.ut != t && this.ut - t < .16) return; ev.v = this.vetor(); ev.f = altura(this.w, c.sampleRate); this.ouvintes.forEach(f => f('acorde', ev)); }, 185);
    }
  },
  vetor() {
    const c = window.Pulga.ctx; this.an.getFloatFrequencyData(this.q); const hz = c.sampleRate / 8192, v = [];
    for (let m = LO; m <= HI; m++) { const f = 440 * 2 ** ((m - 69) / 12), a = Math.floor(f * .977 / hz), b = Math.ceil(f * 1.023 / hz); let x = -200; for (let i = a; i <= b; i++) x = Math.max(x, this.q[i]); v.push(10 ** (x / 40)); }
    return v;
  },
  /* força dos 6 primeiros harmônicos de uma nota, e se cada um é mais forte que os vizinhos de meio tom */
  parciais(m) {
    const c = window.Pulga.ctx; this.an.getFloatFrequencyData(this.q); const hz = c.sampleRate / 8192, em = f => { let x = -200; for (let i = Math.round(f * .985 / hz); i <= Math.round(f * 1.015 / hz); i++) x = Math.max(x, this.q[i]); return 10 ** (x / 40); }, f = 440 * 2 ** ((m - 69) / 12);
    return [1, 2, 3, 4, 5, 6].map(h => { const a = em(f * h); return [a, a > em(f * h * .9439) * 1.12 && a > em(f * h * 1.0595) * 1.12]; });
  },
};
const molde = f => { const n = HI - LO + 1, v = Array(n).fill(0); notas(f).forEach(m => [1, .55, .4, .28].forEach((w, h) => { const k = Math.round(m + 12 * Math.log2(h + 1)) - LO; if (k >= 0 && k < n) v[k] += w; })); return v.map(Math.sqrt); };
const MOLDES = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, molde(f)]));
const cos = (a, b) => { let x = 0, y = 0, z = 0; a.forEach((p, i) => { x += p * b[i]; y += p * p; z += b[i] * b[i]; }); return x / Math.sqrt(y * z || 1); };
const BASE4 = ['C', 'Am', 'F', 'G7', 'solta']; let GRUPO = BASE4;
const acordesDe = s => !s ? [] : [...new Set([...(s.q || []).map(x => x[0]), s.a, s.b, s.c, ...(s.cs || []), ...(s.k == 'metro' || s.k == 'ritmo' || s.k == 'dif' || s.k == 'sobe' ? [] : s.op || []), ...(s.fins || []).flat()].filter(x => MOLDES[x]))];
/* um acorde da base só entra na comparação se não for quase igual a um da etapa (C e C7, por exemplo) */
const agrupa = s => { const l = acordesDe(s); GRUPO = [...l, ...BASE4.filter(b => !l.includes(b) && !l.some(x => x[0] == b[0] && x[1] != '#' || cos(MOLDES[b], MOLDES[x]) > .93))]; };
const confere = (v, c, folga = .012) => { if (Mic.mel) v = v.slice(0, CORTE - 1 - LO); const g = GRUPO.includes(c) ? GRUPO : [...GRUPO, c], r = Object.entries(MOLDES).filter(x => g.includes(x[0])).map(([k, m]) => [k, cos(v, m)]).sort((a, b) => b[1] - a[1]), e = r.find(x => x[0] == c)[1]; return { ok: e > .6 && e >= r[0][1] - folga, ouvi: r[0][0], r }; };
/* afinador: autocorrelação com ajuste fino do pico */
function altura(w, sr) {
  const n = 2048, o = w.length - n * 2; let e = 0; for (let i = 0; i < n; i++) e += w[o + i] ** 2; if (Math.sqrt(e / n) < .006) return 0;
  const a = Math.floor(sr / (ehV() ? 700 : 560)), b = Math.ceil(sr / (ehV() ? 72 : 200)), d = []; let s = 0; for (let L = 1; L <= b + 1; L++) { let x = 0; for (let i = 0; i < n; i++) x += (w[o + i] - w[o + i + L]) ** 2; s += x; d[L] = x * L / (s || 1); }
  let L = a; while (L <= b && d[L] > .18) L++; if (L > b) return 0; while (L < b && d[L + 1] < d[L]) L++;
  const p = d[L - 1], q = d[L], r = d[L + 1]; return sr / (L + (p - r) / (2 * (p - 2 * q + r) || 1));
}
/* o que a pessoa tocou no ukulele, ignorando o que a própria pulga acabou de tocar */
const limpo = e => !(surdo() && e.t < soaAte), acordeDe = v => { const o = Object.entries(MOLDES).filter(x => GRUPO.includes(x[0])).map(([k, m]) => [k, cos(v, m)]).sort((a, b) => b[1] - a[1])[0]; return o[1] > .6 ? o[0] : null; };
const ouveAcorde = (f, v = vez) => escuta((k, e) => { if (v == vez && k == 'acorde' && limpo(e)) { const c = acordeDe(e.v); if (c && c != 'solta') f(c); } }) || fica('ouvindo');
const ouveNota = (f, v = vez) => escuta((k, e) => { if (v == vez && k == 'acorde' && limpo(e) && e.f) f(Math.round(69 + 12 * Math.log2(e.f / 440))); }) || fica('ouvindo');
/* mãos livres: depois de um instante de silêncio, um acorde aperta o botão principal */
let arma = 0; const agora = () => window.Pulga.ctx?.currentTime || 0;
Mic.ouvintes.add((k, e) => { if (A.hidden || G.modo != 'mic') return; if (k == 'toque') { if (e.t < arma) arma = e.t + 1.1; else e.livre = 1; return; } if (e.livre && e.t >= arma && limpo(e) && acordeDe(e.v)) $('.pe .go', A)?.click(); });
window.PulgaTeste = { agrupa, acordeDe: v => acordeDe(v), molde, MOLDES, get soaAte() { return soaAte; }, Mic, confere, altura, F, MUS, PAR };

/* troca de instrumento: tudo o que as etapas consultam é refeito aqui */
function trocaIns() {
  const x = ehV() ? VI : UK; Object.assign(F, x.F); Object.assign(DICA, x.DICA); SOLTA = x.SOLTA; CN = x.CN; IX = SOLTA.map((_, i) => i); [LO, HI] = ehV() ? [40, 79] : [59, 86];
  Object.entries(F).forEach(([k, f]) => MOLDES[k] = molde(f)); GRUPO = BASE4;
}
trocaIns();
/* os textos são escritos para o ukulele; no violão, só estas palavras mudam */
const tx = t => ehV() ? t.replace(/ukulele/g, 'violão').replace(/Ukulele/g, 'Violão').replace(/quatro cordas/g, 'cordas') : t;

/* ---------- desenhos ---------- */
/* a cabeça é o ícone que pula nas telas; o corpo inteiro (mascote.js) explica, escuta e reage */
const pulga = () => '<img class="pg" src="favicon.svg" alt="">';
const mascote = (e, x = '') => `<pulga-mascote estado="${e}" seguir="nao" ${S.g.left ? 'canhoto' : ''} aria-hidden="true" ${x}></pulga-mascote>`;
const guia1 = () => $('.tt pulga-mascote, .bmas pulga-mascote', A), fica = e => { const m = guia1(); if (m) m.estado = e; }, reage = (e, n) => guia1()?.reagir(e, n);
/* o que ele faz ao abrir cada tipo de tela */
const CENA = { Escute: 'ouvindo' };
const BX = f => 34 + (f - .5) * 142, BY = s => SOLTA.length > 4 ? 206 - s * 36 : 196 - s * 52, FB = () => SOLTA.length > 4 ? 17 : 24, esp = x => S.g.left ? 640 - x : x;
function braco(el, f, on) {
  if (!$('.bc', el) || el._n != SOLTA.length) { el._n = SOLTA.length;
    el.innerHTML = `<svg class="bc" viewBox="0 0 640 236" role="img"><rect width="640" height="236" rx="20" fill="${INK}"/>${[1, 2, 3, 4].map(i => `<path d="M${esp(34 + i * 142)} 0V236" stroke="#a57b4f" stroke-width="5"/><text x="${esp(BX(i))}" y="229" text-anchor="middle" font-size="14" font-weight="700" fill="#c4b2cd">${i}</text>`).join('')}<rect x="${esp(22) - 7}" width="14" height="236" fill="#fff3d6"/>${IX.map(s => `<g class="cd" data-s="${s}"><rect x="0" y="${BY(s) - FB()}" width="640" height="${FB() * 2}" fill="transparent"/><path d="M0 ${BY(s)}H640" stroke="#fff" stroke-width="${(SOLTA.length > 4 ? [6, 5.2, 4.4, 3.6, 3, 2.6] : [3.5, 5, 4.5, 3])[s]}"/><path class="mt" d="M${esp(48) - 8} ${BY(s) - 8}l16 16M${esp(48) + 8} ${BY(s) - 8}l-16 16" stroke="#ff9ec0" stroke-width="5" stroke-linecap="round" opacity="0"/></g>`).join('')}<g class="pts"></g><rect class="pest" width="44" rx="22" fill="#ff3d7f" stroke="#fff" stroke-width="3" opacity="0"/><circle class="mira" r="30" fill="none" stroke="#ffe14d" stroke-width="7" opacity="0"/>${[1, 2, 3, 4].map(n => `<g class="dd" data-n="${n}"><path d="M-17 15l-11 10 7 8M17 15l11 10-7 8" stroke="#ff9ec0" stroke-width="4" fill="none" stroke-linecap="round"/><circle r="22" fill="#ff3d7f" stroke="#fff" stroke-width="3"/><text y="8" text-anchor="middle" font-family="Bowlby One" font-size="22" fill="#fff">${n}</text></g>`).join('')}</svg>`;
    const bc = $('.bc', el), cy = e => { const r = bc.getBoundingClientRect(); return (e.clientY - r.top) / r.height * 236; }; let y0 = null, n = 0, fim = 0;
    const corda1 = s => { if (el._f[s] < 0) return; nota(SOLTA[s] + el._f[s]); vibra(el, s); if (performance.now() > fim) n = 0; fim = performance.now() + 220; if (++n == 2) el._rasp?.(); };
    bc.addEventListener('pointerdown', e => { y0 = cy(e); try { bc.setPointerCapture(e.pointerId); } catch {} const s = IX.find(s => Math.abs(BY(s) - y0) < FB() + 1); if (s != null && el._f) { corda1(s); el._on?.(s); } });
    bc.addEventListener('pointermove', e => { if (y0 == null) return; const y = cy(e); IX.forEach(s => { if ((y0 < BY(s)) != (y < BY(s))) corda1(s); }); y0 = y; }); ['pointerup', 'pointercancel'].forEach(k => bc.addEventListener(k, () => y0 = null));
  }
  el._f = f; if (on) el._on = on; const d = fingers(f);
  $$('.dd', el).forEach(g => { const o = d.find(x => x.n == +g.dataset.n); g.style.opacity = o ? 1 : 0; if (o) g.style.transform = `translate(${esp(BX(o.f))}px,${BY(o.s)}px) scale(${SOLTA.length > 4 ? .78 : 1})`; });
  $$('.mt', el).forEach((m, s) => m.setAttribute('opacity', f[s] < 0 ? 1 : 0));
  const lo = Math.min(...f.filter(x => x > 0)), pb = d.find(x => x.e > x.s), pe1 = $('.pest', el), ig = pb ? IX.filter(x => f[x] == lo) : []; pe1.setAttribute('opacity', pb ? 1 : 0); if (pb) { const y1 = BY(ig.at(-1)), y0 = BY(ig[0]); pe1.setAttribute('x', esp(BX(lo)) - 22); pe1.setAttribute('y', y1 - 18); pe1.setAttribute('height', y0 - y1 + 36); $('.dd[data-n="1"]', el).style.transform = `translate(${esp(BX(lo))}px,${y0}px) scale(${SOLTA.length > 4 ? .78 : 1})`; }
  el._pata?.(f, d);
}
/* o mascote em cima do braço, com as patas nos dedos do acorde: mostra de onde cada dedo vem */
function comPatas(el) {
  el.classList.add('bmas'); el.insertAdjacentHTML('afterbegin', mascote('parado')); const mc = $('pulga-mascote', el);
  el._pata = (f, d) => { const l = d.filter(o => o.f), cx = l.length ? l.reduce((a, o) => a + esp(BX(o.f)), 0) / l.length : esp(240), x = Math.max(110, Math.min(530, cx)); mc.style.left = x / 6.4 + '%'; $('.pts', el).innerHTML = l.map((o, i) => { const X = esp(BX(o.f)), Y = BY(o.e > o.s ? f.indexOf(o.f) : o.s), px = x + (i - (l.length - 1) / 2) * 20; return `<path d="M${px} -20Q${px} ${Math.min(Y - 6, 30)} ${X} ${Y}" stroke="#d11c60" stroke-width="17" fill="none" stroke-linecap="round"/>`; }).join(''); };
  return mc;
}
const vibra = (el, s) => $$(s == null ? '.cd path:not(.mt)' : `.cd[data-s="${s}"] path:not(.mt)`, el).forEach((p, i) => calmo() || p.animate([{ transform: 'translateY(4px)' }, { transform: 'translateY(-3px)' }, { transform: 'translateY(2px)' }, { transform: 'none' }], { duration: 150, iterations: 2, delay: i * 12 }));

/* ---------- gravações ----------
   Só quando a pessoa pede. O áudio fica no IndexedDB deste navegador: não é enviado a lugar nenhum. */
const GRAVA = jam('C:4 Am:4 C:4 Am:4', 'd-d-d-d-', 72, { n: 'Gravando você' });
const Fita = {
  l: [],
  db() { return new Promise((ok, no) => { const q = indexedDB.open('pulga', 1); q.onupgradeneeded = () => q.result.createObjectStore('som', { keyPath: 'id', autoIncrement: true }); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }); },
  async faz(m, f) { const d = await this.db(); try { return await new Promise((ok, no) => { const q = f(d.transaction('som', m).objectStore('som')); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }); } finally { d.close(); } },
  async le() { try { this.l = (await this.faz('readonly', o => o.getAll())).filter(x => (x.ins || 'u') == S.g.ins); } catch { this.l = []; } return this.l; },
  async guarda(x) { try { await this.faz('readwrite', o => o.add(x)); await this.le(); for (const y of this.l.slice(1, -4)) await this.faz('readwrite', o => o.delete(y.id)); await this.le(); return true; } catch { return false; } },
  async limpa() { try { await this.faz('readwrite', o => o.clear()); } catch {} this.l = []; },
  /* a primeira vez depois da aula C e Am; depois, a cada 4 aulas */
  hora() { return G.modo == 'mic' && !!window.MediaRecorder && !!G.par.a2 && (!this.l.length || feitas() - this.l.at(-1).nf >= 4 || (Date.now() - this.l.at(-1).t) > 14 * DIA); },
};
let tocador = null;
const ouveFita = (id, b) => { const x = Fita.l.find(y => y.id == id); if (tocador) { tocador.pause(); const o = tocador._b; tocador = null; if (o) o.textContent = 'Ouvir'; if (o == b) return; } if (!x) return; const u = URL.createObjectURL(x.som), a = new Audio(u); a._b = b; tocador = a; b.textContent = 'Parar'; a.onended = () => { b.textContent = 'Ouvir'; URL.revokeObjectURL(u); if (tocador == a) tocador = null; }; a.play().catch(() => b.textContent = 'Ouvir'); };
const antesDepois = () => { const l = Fita.l; if (!l.length) return ''; const c = (x, t) => `<div class="fx1"><strong>${t}</strong><span>${x.dia.slice(8)}/${x.dia.slice(5, 7)}, ${x.nota}% no tempo</span><button class="b" data-fita="${x.id}">Ouvir</button></div>`; return `<div class="fitas">${c(l[0], l.length > 1 ? 'Antes' : 'Seu começo')}${l.length > 1 ? c(l.at(-1), 'Agora') : ''}</div>`; };

/* ---------- página ---------- */
const P = document.createElement('main'); P.id = 'aprender'; P.hidden = true; $('#study').after(P);
const A = document.createElement('div'); A.id = 'aula'; A.hidden = true; A.setAttribute('role', 'dialog'); A.setAttribute('aria-modal', 'true'); A.setAttribute('aria-label', 'Lição'); $('#play').after(A);
const DS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
const desafios = () => { const s = (v, a, b) => v ? `${v} ${v == 1 ? a : b}` : ''; return [['pulo', 'Trocas em 1 minuto', s(melhor('pulo'), 'troca', 'trocas')], ['dorme', 'Pulga dorminhoca', s(melhor('dorme'), 'vez', 'seguidas')], ['ouvido', 'De ouvido', s(melhor('ouvido'), 'acerto', 'acertos')], ['cego', 'De memória', '']]; };
/* o painel: a próxima aula, os dias seguidos, a trilha e a evolução. Só os desafios livres têm tela própria */
const ICO = { a: '<path d="M4 5h16M4 10h16M4 15h16M4 20h16M9 3v19M16 3v19"/>', m: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>', f: '<path d="M8 2v7a4 4 0 0 0 8 0V2M12 13v9"/>', c: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>' }, ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
const lateral = () => `<aside class="lat"><a class="logo" href="#inicio" aria-label="Pulga, início"><span class="nm" aria-hidden="true"><b>P</b><span class="lu"><i><img src="favicon.svg" alt=""></i><svg viewBox="0 0 100 62"><path d="M0 0H25V24Q25 40 50 40T75 24V0H100V26Q100 62 50 62T0 26Z"/></svg></span><b>lga</b></span></a><nav aria-label="Menu"><a href="#aprender" aria-current="page">${ico('a')}Aprender</a><a href="#musicas">${ico('m')}Cifras</a><button data-x="afinar">${ico('f')}Afinar</button><button data-x="aju">${ico('c')}Ajustes</button></nav><div class="sg ins" role="group" aria-label="Instrumento">${[['u', 'Ukulele'], ['v', 'Violão']].map(([k, n]) => `<button class="b ${S.g.ins == k ? 'on' : ''}" data-ins="${k}" aria-pressed="${S.g.ins == k}">${n}</button>`).join('')}</div></aside>`;
const pagina = () => painel(), feitas = () => PAR.filter(p => G.par[p.id]).length;
/* dorme se a pessoa sumiu por 3 dias ou mais; tocar nele acorda */
const humor = (nf, rev) => { const u = Math.max(0, ...PAR.map(p => G.par[p.id]?.u || 0)); return !nf ? 'oi' : Date.now() - u > 3 * DIA ? 'dormindo' : G.dias[chave()] ? 'tocando' : rev ? 'falando' : 'parado'; };
/* uma aula nova por dia, com uma revisão curta dentro; depois dela, vêm as revisões que faltam */
const proxima = () => { const { due, nova } = sugere(), h = chave(), fez = PAR.some(p => G.par[p.id]?.d == h && G.par[p.id].n); return G.pausa && par(G.pausa.id) || !fez && nova || due || nova || PAR[0]; };
/* a sessão de hoje: o que já foi feito, uma aula nova, revisões e o desafio, até completar os minutos que a pessoa escolheu.
   A sequência de dias não depende disso: uma aula já conta. */
function sessao() {
  const meta = G.perf?.min || 10, h0 = meiaNoite(), l = [], tem = id => l.some(x => x.id == id), soma = () => l.reduce((a, x) => a + x.min, 0);
  const item = (p, rev) => ({ t: rev ? 'Revisão' : { a: 'Acorde', r: 'Ritmo', o: 'Ouvido', m: 'Música' }[p.c], id: p.id, n: p.k, min: rev ? 2 : tempoDe(p.s), c: corda(p.c).bg, ok: false });
  PAR.filter(p => G.par[p.id]?.n && G.par[p.id].u >= h0).sort((a, b) => G.par[a.id].u - G.par[b.id].u).forEach(p => l.push({ ...item(p, G.par[p.id].d != chave()), ok: true }));
  const des = { t: 'Desafio', id: 'dia', n: 'Ouvido, troca e ritmo', min: 2, c: '#ffe14d', ok: !!G.dia[chave()] }; if (des.ok) l.push(des); const poeD = !des.ok && meta > 5, lim = meta - (poeD ? des.min : 0);
  const ini = G.perf?.ini || 1, novas = PAR.filter(p => !G.par[p.id]).sort((a, b) => (a.b < ini) - (b.b < ini)), due = PAR.filter(p => estado(p.id) == 'due').sort((a, b) => G.par[a.id].v - G.par[b.id].v), pa = G.pausa && par(G.pausa.id);
  if (pa && !tem(pa.id)) l.push(item(pa, !!G.par[pa.id])); else if (!l.some(x => x.ok && x.id != 'dia') && novas[0]) l.push(item(novas[0]));
  for (const x of [...due.map(p => item(p, true)), ...novas.map(p => item(p))]) { if (soma() >= lim) break; if (!tem(x.id)) l.push(x); } if (poeD) l.push(des);
  return l;
}
let vFase = 0, abre1 = 0;
function painel() {
  const p = proxima(), vf = vFase || p.fase, daF = x => PAR.filter(q => q.fase == x), nF = x => daF(x).filter(q => G.par[q.id]).length, nf = feitas(), rev = !!G.par[p.id], pa = G.pausa, of = seguidos(), ser = (t, k) => G.hist.filter(x => x[1] == t && (!k || x[2] == k)).map(x => [x[0], x[3]]), gs = [];
  [...new Set(G.hist.filter(x => x[1] == 'pulo').map(x => x[2]))].slice(-2).forEach(k => gs.push(graf('Trocas, ' + k, ' por min', ser('pulo', k)))); if (ser('tempo').length) gs.push(graf('No tempo', '%', ser('tempo'))); if (ser('ouvido').length) gs.push(graf('De ouvido', '%', ser('ouvido')));
  const deF = [1, 2, 3, 4].map(q => (vf - 1) * 4 + q), ab = abre1 || (p.fase == vf ? p.b : deF.find(b => PAR.some(x => x.b == b && !G.par[x.id])) || deF[0]);
  const ses = sessao(), falta = ses.filter(x => !x.ok), at = falta[0], meta = G.perf?.min || 10, ms = Math.round(G.min[chave()] || 0), sem = semana(), nd = sem.filter(d => d.on).length, alvoD = G.perf?.sem || 3, ok = temAcesso(), V = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4.5 4.5L19 7"/></svg>';
  P.innerHTML = `${lateral()}<div class="pai"><div class="e1">
<section class="cto hoj"><div><div class="cth"><h1>Hoje</h1><span>${falta.length || !ses.length ? `${ms} de ${meta} min` : 'Tudo feito'}</span></div>
<ol class="ses">${ses.map(x => `<li><button ${x.id == 'dia' ? 'data-d="dia"' : `data-p="${x.id}"`} class="${x.ok ? 'ok' : x == at ? 'at' : ''}"><i style="--c:${x.c}">${x.ok ? V : ''}</i><span>${x.t}</span><b>${esc(x.n)}</b><small>${x.ok ? 'Feito' : `${x.min} min`}</small></button></li>`).join('')}</ol>
<div class="fx"><button class="b go" ${!ok ? 'data-x="convite"' : at ? at.id == 'dia' ? 'data-d="dia"' : `data-go="${at.id}"` : `data-go="${p.id}"`}>${!ok ? 'Entrar com convite' : !at ? 'Mais uma aula' : pa && pa.id == at.id ? 'Continuar' : ses.some(x => x.ok) ? 'Próxima' : 'Começar'}</button>${ok && at && at.id != 'dia' && at.t != 'Revisão' && at.t != 'Música' && !pa && +G.perf?.sabe ? `<button class="b" data-jasei="${at.id}">Já sei</button>` : ''}<div class="sg com" role="group" aria-label="Tocar com">${[['mic', 'Instrumento'], ['tela', 'Tela']].map(([m, n]) => `<button class="b ${G.modo == m || m == 'mic' && G.modo == 'so' ? 'on' : ''}" data-modo="${m}" aria-pressed="${G.modo == m}">${n}</button>`).join('')}</div></div></div><button class="pu" data-x="acorda" aria-label="Cutucar a Pulga">${mascote(humor(nf, rev))}</button></section>
<section class="cto tri" id="paradas"><div class="cth"><h2>${FASES[vf - 1][0]}</h2><div class="fas" role="group" aria-label="Fase">${FASES.map((x, i) => `<button data-f="${i + 1}" aria-pressed="${i + 1 == vf}" aria-label="Fase ${i + 1}: ${x[0]}, ${nF(i + 1)} de 16 aulas" class="${nF(i + 1) == 16 ? 'ft' : ''}">${i + 1}</button>`).join('')}</div></div>
<div class="mus">${deF.map(b => { const l = PAR.filter(x => x.b == b), f = l.filter(x => G.par[x.id]).length; return `<details class="mu" data-b="${b}" ${b == ab ? 'open' : ''}><summary><strong>${esc(alvo(b))}</strong><span class="q4b" role="img" aria-label="${f} de 4 aulas feitas">${l.map(x => `<i class="${G.par[x.id] ? 'on' : ''}"></i>`).join('')}</span></summary><ol>${l.map(x => { const e = estado(x.id); return `<li><button class="pr ${e} ${at?.id == x.id ? 'aqui' : ''}" style="--c:${corda(x.c).bg}" data-p="${x.id}"><small>${{ a: 'Acorde', r: 'Ritmo', o: 'Ouvido', m: 'Música' }[x.c]}</small><b>${esc(x.c == 'm' && x.mus ? 'Tocar a música' : x.k)}</b><span>${e == 'ok' ? V : e == 'due' ? 'Revisar' : `${tempoDe(x.s)} min`}</span></button></li>`; }).join('')}</ol></details>`; }).join('')}</div></section>
</div><div class="e2"><section class="cto smn"><div class="cth"><h2>Semana</h2><span>${nd} de ${alvoD} dias</span></div><div class="sem" role="img" aria-label="${nd} dias tocados nesta semana">${sem.map((d, i) => `<span class="${d.on ? 'on' : ''} ${d.hoje ? 'hj' : ''}"><i>${d.on ? V : ''}</i>${DS[i][0]}</span>`).join('')}</div><p><strong>${of}</strong> ${of == 1 ? 'dia seguido' : 'dias seguidos'}</p></section><div class="col2"><section class="cto" id="desafios"><div class="cth"><h2>Desafios</h2></div><div class="dcl">${desafios().map(([k, n, m]) => `<button data-d="${k}"><b>${n}</b>${m ? `<span>${m}</span>` : ''}</button>`).join('')}</div></section>
${gs.length || Fita.l.length ? `<section class="cto evo" id="progresso"><div class="cth"><h2>Evolução</h2>${G.modo == 'mic' && window.MediaRecorder && G.par.a2 ? `<button class="lk" data-x="grava">${Fita.l.length ? 'Gravar de novo' : 'Gravar'}</button>` : ''}</div>${gs.join('')}${antesDepois()}</section>` : ''}</div></div></div>
<dialog class="ajd"><form method="dialog"><h2>Ajustes</h2><div class="ajl"><button type="button" data-x="perg">Mudar meu plano<span>${meta} min, ${alvoD} dias</span></button><button type="button" data-x="canhoto" aria-pressed="${!!S.g.left}">Canhoto<span>${S.g.left ? 'Sim' : 'Não'}</span></button><button type="button" data-x="agenda">Lembrar na agenda</button><button type="button" data-x="zerar">Apagar meu progresso</button></div><p>O progresso e as gravações ficam só neste navegador.</p><button class="b" value="">Fechar</button></form></dialog>
<dialog class="agd"><form method="dialog"><h2>Lembrar na agenda</h2><p>Escolha os dias e a hora. O arquivo abre na agenda do seu celular ou computador.</p><div class="dsm">${DS.map((d, i) => `<label><input type="checkbox" value="${'MO TU WE TH FR SA SU'.split(' ')[i]}" checked>${d}</label>`).join('')}</div><label>Hora<input type="time" value="19:00" required></label><div class="fx"><button class="b go" value="ok">Baixar lembrete</button><button class="b" value="">Cancelar</button></div></form></dialog>`;
}
/* evolução: uma série por gráfico, com o valor de agora e o do começo escritos */
function graf(t, un, v) {
  const u = v.slice(-8), top1 = un == '%' ? 100 : Math.max(...v.map(x => x[1]), 1), z = v.at(-1)[1], d = z - v[0][1], dt = k => k.slice(8) + '/' + k.slice(5, 7);
  return `<div class="gf"><h3>${esc(t)}</h3><p><strong>${z}</strong>${un}${v.length > 1 && d ? ` <em>${d > 0 ? '+' : '−'}${Math.abs(d)}</em>` : ''}</p><div class="bs" role="img" aria-label="${esc(t)}: ${u.map(x => x[1]).join(', ')}">${u.map(x => `<span tabindex="0" data-t="${dt(x[0])}: ${x[1]}${un}"><i style="height:${Math.max(6, x[1] / top1 * 100)}%"></i></span>`).join('')}</div></div>`;
}
function agenda(d) {
  const dias = $$('input:checked', d).map(i => i.value), h = $('[type=time]', d).value.replace(':', ''); if (!dias.length || !h) return;
  /* o primeiro evento precisa cair em um dos dias escolhidos */
  const ds = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'], i = new Date(); while (!dias.includes(ds[i.getDay()])) i.setDate(i.getDate() + 1); const k = chave(i).replace(/-/g, ''), z = new Date().toISOString().replace(/[-:]|\.\d+/g, '');
  const t = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Pulga//Aprender//PT', 'BEGIN:VEVENT', `UID:pulga-${Date.now()}@pulga`, `DTSTAMP:${z}`, `DTSTART:${k}T${h}00`, 'DURATION:PT10M', `RRULE:FREQ=WEEKLY;BYDAY=${dias.join()}`, 'SUMMARY:Tocar com a Pulga', `DESCRIPTION:${location.href.split('#')[0]}#aprender`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Tocar com a Pulga', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/calendar' })); a.download = 'pulga.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5e3);
}
P.onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.fita) return ouveFita(d.fita, b); if (d.x == 'grava') return gravar();
  if (d.f) { abre1 = 0; vFase = +d.f; const y = scrollY; pagina(); scrollTo({ top: y, behavior: 'instant' }); return $(`[data-f="${d.f}"]`, P).focus({ preventScroll: true }); } if (d.x == 'convite') return convite(() => { vFase = 0; pagina(); }); if (d.go) return comeca(d.go); if (d.jasei) { sei(d.jasei); pagina(); return $('.hoj .go', P).focus({ preventScroll: true }); } if (d.modo) { G.modo = d.modo; guarda(); pagina(); return $(`[data-modo="${d.modo}"]`, P).focus(); } if (d.p) return abre(d.p); if (d.d) return temAcesso() ? desafio(d.d) : convite(() => desafio(d.d));
  if (d.x == 'acorda') { const m = b.firstElementChild; m.estado = 'parado'; return m.reagir('susto'); }
  if (d.x == 'aju') return $('.ajd', P).showModal(); if (b.closest('.ajd') && d.x && d.x != 'zerar') $('.ajd', P).close();
  if (d.x == 'perg') perguntas(0, { ins: S.g.ins, modo: G.modo, tempo: G.perf?.tempo, sabe: G.perf?.sabe, dif: G.perf?.dif, min: String(G.perf?.min || ''), sem: String(G.perf?.sem || '') }); else if (d.x == 'afinar') afinador(); else if (d.x == 'agenda') $('.agd', P).showModal();
  else if (d.x == 'canhoto') { S.g.left = !S.g.left; save('g'); pagina(); $('.ajd', P).showModal(); $('[data-x=canhoto]', P).focus(); }
  else if (d.x == 'zerar') { if (!d.ok) { d.ok = 1; b.textContent = 'Toque de novo para apagar tudo'; return; } Fita.limpa(); G = { ...G, par: {}, dias: {}, rec: {}, dia: {}, hist: [], min: {}, pausa: null }; guarda(); pagina(); scrollTo({ top: 0 }); }
};
/* uma música aberta por vez; a escolha continua depois da aula */
P.addEventListener('toggle', e => { const d = e.target; if (!d.classList?.contains('mu') || !d.open) return; abre1 = +d.dataset.b; $$('.mu[open]', P).forEach(x => x != d && (x.open = false)); }, true);
P.addEventListener('close', e => { if (e.target.matches('.agd') && e.target.returnValue == 'ok') agenda(e.target); }, true);

/* ---------- motor da lição ---------- */
let L = null, fora = [], volta = null, vez = 0;
const limpa = () => { vez++; fora.forEach(f => f()); fora = []; cala(); };
const noFim = f => fora.push(f);
const escuta = f => { Mic.ouvintes.add(f); noFim(() => Mic.ouvintes.delete(f)); };
function golpe(f) { /* tocar na tela ou apertar espaço */
  const pd = e => { if (e.target.closest('button,select,a,.bc')) return; e.preventDefault(); f(T()); }, kd = e => { if (e.code == 'Space' && !e.repeat && !e.target.closest('button:not(.pad)')) { e.preventDefault(); f(T()); } };
  const c = $('.palco', A); c.addEventListener('pointerdown', pd); addEventListener('keydown', kd); golpeOn++; noFim(() => { golpeOn--; c.removeEventListener('pointerdown', pd); removeEventListener('keydown', kd); });
}
const quadro = f => { let r = requestAnimationFrame(function g() { f(); r = requestAnimationFrame(g); }); noFim(() => cancelAnimationFrame(r)); };
const MODOS = { mic: 'Instrumento', tela: 'Tela', so: 'Sem microfone' }, tecl = () => matchMedia('(hover:hover) and (pointer:fine)').matches;
/* a tecla é a letra do acorde; se duas começam igual, vira 1, 2, 3 */
const tc = (c, l) => l.filter(x => x[0] == c[0]).length < 2 ? c[0].toLowerCase() : String(l.indexOf(c) + 1), kb = t => `<kbd>${t.toUpperCase()}</kbd>`;
const cordasT = cs => cs.map(c => `<button class="pdc" data-c="${c}" data-tecla="${tc(c, cs)}" style="--c:${COR[c]}">${c}${kb(tc(c, cs))}</button>`).join('');
/* a tela do celular não apaga no meio da aula */
let vela = null;
const acesa = async () => { if (vela || !navigator.wakeLock) return; try { const v = await navigator.wakeLock.request('screen'); if (A.hidden) return v.release(); vela = v; v.onrelease = () => { if (vela == v) vela = null; }; } catch {} };
function abreAula(o) { if (A.hidden) volta = document.activeElement; limpa(); L = { i: 0, nt: [], t0: L?.t0 || Date.now(), fez: L?.fez, ...o }; A.style.setProperty('--bg', o.bg || '#ffc629'); A.style.setProperty('--sh', o.sh || '#f7a90c'); A.hidden = false; $('#home').inert = P.inert = $('#study').inert = $('#nav').inert = true; acesa(); document.body.style.overflow = 'hidden'; if (!G.modo) return comoTocar(passo); if (G.modo == 'mic') Mic.liga().then(k => { if (L) k ? passo() : semMic(passo); }); else passo(); }
function fecha() { limpa(); if (L?.s?.[0]?.k == 'ins' && !G.perf) { G.perf = { ini: 1, dif: [] }; guarda(); } if (L?.fez) { const k0 = chave(); G.min[k0] = (G.min[k0] || 0) + Math.min(40, (Date.now() - L.t0) / 6e4); guarda(); } Mic.desliga(); A.hidden = true; A.innerHTML = ''; L = null; $('#home').inert = P.inert = $('#study').inert = $('#nav').inert = false; vela?.release().catch(() => {}); vela = null; document.body.style.overflow = ''; const y = scrollY, k = volta?.dataset?.p; if (P.hidden) return; pagina(); scrollTo({ top: y, behavior: 'instant' }); (k && ($(`.pr[data-p="${k}"]`, P) || $(`[data-p="${k}"]`, P)) || $('.hoj .go', P))?.focus({ preventScroll: true }); }
function moldura(rot, tit, sub, corpo, pe = '', cena = CENA[rot] || '') {
  sub = tx(sub || ''); corpo = tx(corpo); tit = tx(tit); if (L.s?.length > 1 && rot && L.i < L.s.length) rot = `Etapa ${L.i + 1} de ${L.s.length}: ${L.s[L.i].mix ? 'revisão' : L.s[L.i].foco ? 'seu reforço' : rot.toLowerCase()}`;
  A.innerHTML = `<div class="ph0"><div class="prog" role="img" aria-label="Etapa ${L.i + 1} de ${L.s?.length || 1}">${(L.s || []).map((_, i) => `<i class="${i < L.i ? 'on' : i == L.i ? 'at' : ''}"></i>`).join('')}</div>${G.modo ? `<button class="b" data-z="modo">${MODOS[G.modo]}</button>` : ''}<button class="b" data-z="fecha">Fechar</button></div><div class="palco"><div class="tt ${cena ? 'com' : ''}">${cena ? mascote(cena) : ''}<div><p class="rot">${rot}</p><h2 tabindex="-1">${tit}</h2>${sub ? `<p class="sub">${sub}</p>` : ''}</div></div><div class="cp">${corpo}</div></div><div class="pe">${pe}</div>`; dicaPe();
  $('.tt h2', A).focus({ preventScroll: true });
}
const dicaPe = () => { arma = agora() + 1.1; if (G.modo == 'mic' && Mic.on && $('.pe .go', A)) $('.pe', A).insertAdjacentHTML('beforeend', '<p class="dica">ou toque qualquer acorde</p>'); };
const pe = h => { $('.pe', A).innerHTML = h; dicaPe(); };
/* teclado: cada botão mostra a sua tecla; Enter ou espaço apertam o principal */
addEventListener('keydown', e => {
  if (A.hidden || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key.toLowerCase(), b = $$('[data-tecla]', A).find(x => x.dataset.tecla == k);
  if (b) { e.preventDefault(); return b._bate ? b._bate() : b.click(); }
  if ((k == 'enter' || k == ' ' && !golpeOn) && !e.target.closest('button,input,select')) { const g = $('.pe .go', A); if (g) { e.preventDefault(); g.click(); } }
});
let golpeOn = 0;
A.addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (!b) return; if (b.dataset.z == 'fecha') fecha(); else if (b.dataset.z == 'modo') { limpa(); comoTocar(passo); } });
addEventListener('keydown', e => { if (e.key == 'Escape' && !A.hidden) fecha(); });
function semMic(ok) {
  moldura('', 'O microfone não abriu', 'Libere o microfone nas permissões do navegador, ao lado do endereço do site, e tente de novo.', '<div class="modos"><button data-m="de"><strong>Tentar de novo</strong></button><button data-m="so"><strong>Seguir com o ukulele, sem microfone</strong><span>A Pulga toca junto e você diz como foi.</span></button><button data-m="tela"><strong>Tocar na tela</strong></button></div>', '', 'errou');
  $('.modos', A).onclick = async e => { const m = e.target.closest('button')?.dataset.m; if (!m) return; if (m == 'de') { if (await Mic.liga() && L) ok(); return; } G.modo = m; guarda(); ok(); };
}
function comoTocar(ok) {
  moldura('', 'Tocar com o quê?', '', `<div class="modos"><button data-m="mic"><strong>Instrumento</strong><span>A Pulga ouve o seu ukulele pelo microfone. Você não precisa clicar em nada.</span></button><button data-m="tela"><strong>Tela</strong><span>${tecl() ? 'Use as teclas ou o mouse.' : 'Use os dedos.'}</span></button></div>${G.modo ? `<label class="fone"><input type="checkbox" ${G.fone ? 'checked' : ''}> Estou de fone de ouvido.</label>` : ''}`, '', 'oi');
  const f = $('.fone input', A); if (f) f.onchange = e => { G.fone = e.target.checked; guarda(); };
  $('.modos', A).onclick = async e => { const b = e.target.closest('button'); if (!b) return; au(); G.modo = b.dataset.m; guarda(); if (G.modo == 'mic') { if (!await Mic.liga()) return L && semMic(ok); } else Mic.desliga(); if (L) ok(); };
}
function passo() { if (!L) return; limpa(); const s = L.s[L.i]; if (!s) return fim(); agrupa(s); if (L.id && L.i) { G.pausa = { id: L.id, i: L.i, s: L.s, nt: L.nt }; guarda(); } ETAPA[s.t](s, n => { if (!L) return; if (n != null) { L.nt.push(n); L.fez = true; } if (s.rev && G.par[s.rev]) conclui(s.rev, n ?? .5); L.i++; passo(); }); }
function fim() {
  const n = L.nt.length ? L.nt.reduce((a, b) => a + b, 0) / L.nt.length : 1; /* errar conta como praticar; só não conta quem não tocou nada */
  if (L.id && L.nt.length == (L.vazio || 0)) { const id = L.id, s = L.s, cor = { bg: corda(par(id).c).bg, sh: corda(par(id).c).sh }; G.pausa = null; guarda(); moldura('', L.nt.length ? 'Quase não ouvi você tocar' : 'Você pulou as etapas', 'A aula continua aqui para quando você quiser tocar.', `<div class="festa">${mascote('oi')}</div>`, '<button class="b go" data-dn>Fazer a aula</button><button class="b" data-z="fecha">Voltar para a trilha</button>', ''); return $('[data-dn]', A).onclick = () => { L = null; abreAula({ id, s, ...cor }); }; }
  if (L.id) conclui(L.id, n); const novo = marcaDia(), p = L.id && par(L.id), d = p && Math.round((G.par[p.id].v - meiaNoite()) / DIA); if (L.fim) return L.fim(n);
  const falt = p && PAR.filter(q => q.b == p.b && !G.par[q.id]).length, { due, nova } = sugere(), x = p && !falt || !nova ? due && due.id != L.id ? due : nova : nova, prx = sessao().find(q => !q.ok), minu = Math.round((Date.now() - L.t0) / 6e4), pausa = G.modo != 'tela' && minu >= 10 ? `<p class="ret">Você tocou ${minu} minutos. Se a ponta dos dedos doer, descanse e volte amanhã.</p>` : '';
  moldura('', p ? p.c == 'm' ? `Você tocou ${esc(alvo(p.b))}` : 'Aula concluída' : 'Feito', p ? p.c != 'm' && falt ? `${falt == 1 ? 'Falta 1 aula' : `Faltam ${falt} aulas`} para você tocar ${esc(alvo(p.b))}.` : `${p.c == 'm' ? '' : `Você praticou: ${esc(p.k)}.`} ${d > 1 ? `Em ${d} dias` : 'Amanhã'} tem uma revisão curta.` : '', `<div class="festa">${mascote('comemorando')}</div>${pausa}`, `${Fita.hora() ? `<button class="b go" data-gr>${Fita.l.length ? 'Gravar e comparar com o começo' : 'Gravar meu começo'}</button>` : ''}${prx ? `<button class="b ${Fita.hora() ? '' : 'go'}" data-q="${prx.id}">Próxima: ${esc(prx.n)}</button><button class="b" data-z="fecha">Parar por hoje</button>` : `<button class="b ${Fita.hora() ? '' : 'go'}" data-z="fecha">Desafio do dia</button>${x ? `<button class="b" data-q="${x.id}">Mais uma aula</button>` : ''}`}`, '');
  if (!surdo()) toca(F.C); const b = $('[data-q]', A); if (b) b.onclick = () => { const q = b.dataset.q; if (q != 'dia') return comeca(q); fecha(); desafio('dia'); }; const gr = $('[data-gr]', A); if (gr) gr.onclick = gravar;
}
/* capa da parada: o objetivo, as etapas e o caminho para rever só uma delas */
/* revisão intercalada: alternar assuntos em vez de repetir um só */
const mistura = (id, l) => { const o = PAR.filter(p => p.id != id && G.par[p.id]).flatMap(p => p.s.filter(x => x.t == 'pulo' || x.t == 'ouv' || x.t == 'jam' && !x.m)); if (!o.length) return l; const k = Math.ceil(l.length / 2); return [...l.slice(0, k), { ...sorteia(o), mix: 1 }, ...l.slice(k)]; };
/* o que abre sem convite. Para o trial com uma aula, basta trocar por ['a1'] */
const ABERTAS = [], temAcesso = () => !!G.conv;
const livre = id => ABERTAS.includes(id) || temAcesso();
const comeca = id => !livre(id) ? convite(() => comeca(id)) : G.modo || !par(id).mic ? abre(id, true) : (abreVazio(), comoTocar(() => abre(id, true)));
const abreVazio = () => { volta = document.activeElement; L = { i: 0, nt: [], t0: Date.now() }; A.style.setProperty('--bg', '#ffc629'); A.style.setProperty('--sh', '#f7a90c'); A.hidden = false; $('#home').inert = P.inert = $('#study').inert = $('#nav').inert = true; acesa(); document.body.style.overflow = 'hidden'; };
function abre(id, direto) {
  au(); if (L) limpa(); const p = par(id), c = corda(p.c), e = estado(id), s = sabe(), falta = G.par[id] ? [] : (G.modo == 'mic' && p.mic || p.usa).filter(x => !s.has(x) && !p.s.some(y => y.t == 'som' && y.c == x)), cor0 = { bg: c.bg, sh: c.sh }, rv = e == 'nova' && sugere().due, ex = rv && rv.s.find(x => x.t == 'pulo' || x.t == 'ouv' || x.t == 'jam' && !x.m), fc = e == 'nova' && reforco(p), todas = [...falta.map(som), ...p.s.slice(0, -1), ...(fc ? [fc] : []), ...(ex ? [{ ...ex, mix: 1, rev: rv.id }] : []), p.s.at(-1)], curta0 = p.s.filter(x => x.t != 'teo' && x.t != 'som' && x.t != 'mao').slice(-3), curta = e == 'due' ? mistura(id, curta0) : curta0;
  if (A.hidden) volta = document.activeElement; L = { i: 0, nt: [], t0: L?.t0 || Date.now(), fez: L?.fez }; A.style.setProperty('--bg', c.bg); A.style.setProperty('--sh', c.sh); A.hidden = false; $('#home').inert = P.inert = $('#study').inert = $('#nav').inert = true; acesa(); document.body.style.overflow = 'hidden';
  if (direto && G.pausa?.id == id) { const q = G.pausa; return abreAula({ id, s: q.s, i: q.i, nt: q.nt, ...cor0 }); }
  if (direto) return abreAula({ id, s: e == 'nova' ? todas : curta, bg: c.bg, sh: c.sh });
  const dd = e == 'ok' && Math.max(1, Math.round((G.par[id].v - meiaNoite()) / DIA)), cor = { bg: c.bg, sh: c.sh };
  const novos = [...new Set([...p.s.filter(x => x.t == 'som').map(x => x.c), ...p.usa])].slice(0, 6);
  moldura(`${p.c == 'm' ? 'Música' : `Para tocar ${esc(alvo(p.b))}`}. ${tempoDe(todas)} minutos`, esc(p.k), esc(SOBRE[id]), `${novos.length ? `<div class="cpa">${novos.map(x => diag(x, F[x]).replace('<svg', `<svg style="--c:${COR[x]}"`)).join('')}</div>` : ''}<ol class="ets">${todas.map((x, i) => `<li><button data-e="${i}"><b>${i + 1}</b><span>${esc(nomeE(x))}</span></button></li>`).join('')}</ol><p class="ret">${falta.length ? `Você ainda não viu ${falta.join(' e ')}. A aula ensina antes.` : e == 'ok' ? `Em dia. A próxima revisão é ${dd > 1 ? `em ${dd} dias` : 'amanhã'}. Toque em uma etapa para rever só ela.` : e == 'due' ? 'Está na hora de uma revisão curta.' : livre(id) ? 'Toque em Começar, ou em uma etapa para ver só ela.' : 'Para fazer a aula, entre com o seu convite.'}</p>`, `<button class="b go" data-ini>${!livre(id) ? 'Entrar com convite' : e == 'nova' ? 'Começar' : 'Revisar'}</button>${!livre(id) ? '' : e == 'nova' ? '<button class="b" data-ja>Já sei isso</button>' : '<button class="b" data-td>Fazer tudo de novo</button>'}`);
  $('.prog', A).innerHTML = ''; $('[data-z=modo]', A)?.remove();
  /* sem convite dá para ver o que a aula tem, mas não para começar */
  if (!livre(id)) return A.querySelectorAll('[data-ini], [data-e]').forEach(b => b.onclick = () => convite(() => { pagina(); abre(id, true); }));
  $('[data-ini]', A).onclick = () => abreAula({ id, s: e == 'nova' ? todas : curta, ...cor }); const td = $('[data-td]', A), ja = $('[data-ja]', A); if (td) td.onclick = () => abreAula({ id, s: todas, ...cor });
  if (ja) ja.onclick = () => { sei(id); fecha(); };
  $('.ets', A).onclick = ev => { const b = ev.target.closest('[data-e]'); if (b) abreAula({ s: [todas[+b.dataset.e]], ...cor, fim: () => abre(id) }); };
}

/* ---------- perguntas do começo ----------
   Definem onde a pessoa começa e que reforço cada aula nova ganha. Ficam em G.perf, uma vez por instrumento. */
const DIFS = { troca: ['Trocar de acorde', 'uma rodada de trocas'], ritmo: ['Manter o ritmo', 'um treino de tempo'], som: ['Tirar um som limpo', 'um acorde tocado com calma'], ouvido: ['Reconhecer o que ouço', 'um treino de ouvido'], nada: ['Nada em especial', ''] };
const PERG = [
  { k: 'ins', t: 'Qual instrumento você vai aprender?', o: [['u', 'Ukulele', '4 cordas'], ['v', 'Violão', '6 cordas']] },
  { k: 'tempo', t: 'Há quanto tempo você toca?', o: [['0', 'Nunca toquei'], ['1', 'Menos de 3 meses'], ['2', 'De 3 meses a 1 ano'], ['3', 'Mais de 1 ano']] },
  { k: 'sabe', t: 'O que você já consegue fazer?', se: p => p.tempo != '0', o: [['0', 'Ainda não monto acordes'], ['1', 'Monto alguns acordes'], ['2', 'Troco de acorde sem parar'], ['3', 'Toco músicas inteiras']] },
  { k: 'dif', t: 'O que é mais difícil para você?', s: 'Marque quantos quiser. Suas aulas ganham um reforço nisso.', se: p => p.tempo != '0', varios: 1, o: Object.entries(DIFS).map(([k, v]) => [k, v[0]]) },
  { k: 'min', t: 'Quanto tempo por dia você quer praticar?', o: [['5', '5 minutos'], ['10', '10 minutos'], ['15', '15 minutos'], ['20', '20 minutos']] },
  { k: 'sem', t: 'Quantos dias por semana?', o: [['2', '2 dias'], ['3', '3 dias'], ['5', '5 dias'], ['7', 'Todos os dias']] },
  { k: 'modo', t: 'Como você vai tocar aqui?', o: [['mic', 'Com o instrumento', 'A Pulga ouve pelo microfone'], ['tela', 'Na tela', 'Sem instrumento por perto']] },
];
const INICIO = { 0: 1, 1: 2, 2: 5, 3: 9 };
function perguntas(i = 0, p = {}, ant = []) {
  if (A.hidden) abreVazio(); const l = PERG.filter(q => !q.se || p.tempo == null || q.se(p)), q = l[i]; if (!q) return plano(p);
  L.s = l; L.i = i; const m = p[q.k];
  moldura('', q.t, q.s || '', `<div class="modos pgs">${q.o.map(([v, n, d]) => `<button data-v="${v}" aria-pressed="${q.varios ? !!m?.includes(v) : m == v}"><strong>${n}</strong>${d ? `<span>${d}</span>` : ''}</button>`).join('')}</div>`, `${i ? '<button class="b" data-vt>Voltar</button>' : '<button class="b" data-ps>Pular as perguntas</button>'}${q.varios ? '<button class="b go" data-k>Continuar</button>' : ''}`, 'oi');
  $('[data-z=modo]', A)?.remove(); const vai = () => perguntas(i + 1, p);
  $('.pgs', A).onclick = e => { const b = e.target.closest('button'); if (!b) return; const v = b.dataset.v; if (!q.varios) { p[q.k] = v; return vai(); }
    let s = p[q.k] || []; s = v == 'nada' ? s.includes(v) ? [] : [v] : s.includes(v) ? s.filter(x => x != v) : [...s.filter(x => x != 'nada'), v]; p[q.k] = s; $$('.pgs button', A).forEach(x => x.setAttribute('aria-pressed', s.includes(x.dataset.v))); };
  const vt = $('[data-vt]', A), ps = $('[data-ps]', A), k = $('[data-k]', A); if (vt) vt.onclick = () => perguntas(i - 1, p); if (ps) ps.onclick = () => fecha(); if (k) k.onclick = vai;
}
function plano(p) {
  const n = p.tempo == '0' ? 0 : +p.sabe, b = INICIO[n], f = Math.ceil(b / 4), dif = n || p.tempo != '0' ? (p.dif || []).filter(x => x != 'nada') : []; if (p.ins != S.g.ins) { const e = $(`#home [data-ins="${p.ins}"]`); e.click(); }
  const poe = ini => { G.perf = { tempo: p.tempo, sabe: String(n), dif, ini, min: +p.min || 10, sem: +p.sem || 3 }; G.modo = p.modo; G.pausa = null; guarda(); vFase = abre1 = 0; fecha(); pagina(); scrollTo({ top: 0 }); };
  L.i = L.s.length; moldura('', n > 1 ? `Você começa na Fase ${f}` : n ? 'Você já pula a primeira música' : 'Você começa do zero', `${n ? `Sua próxima música é ${esc(alvo(b))}. ` : `Em 4 aulas curtas você toca ${esc(alvo(b))}, com um acorde só. `}${dif.length ? `Suas aulas também vão ter ${junta(dif.map(d => DIFS[d][1]))}.` : ''}`, `<div class="festa">${mascote('comemorando')}</div>`, `<button class="b go" data-k>Ver minha trilha</button>${n ? '<button class="b" data-0>Começar do zero</button>' : ''}`, ''); $('[data-z=modo]', A)?.remove();
  $('[data-k]', A).onclick = () => poe(b); const z = $('[data-0]', A); if (z) z.onclick = () => poe(1);
}
/* reforço: uma etapa curta sobre uma das dificuldades, em rodízio, só com acordes que a pessoa já viu */
function reforco(p) {
  const l = G.perf?.dif || []; if (!l.length || p.c == 'm' && p.fase < 2) return null; const s = sabe(), d = l[feitas() % l.length], c = p.usa.filter(x => s.has(x) || p.s.some(y => y.c == x)), tem = t => p.s.some(x => x.t == t);
  if (d == 'troca' && !tem('pulo')) { const q = c.length > 1 ? c.slice(0, 2) : s.has('Am') ? ['C', 'Am'] : null; return q && { ...pulo(...q, 20), foco: 1 }; }
  if (d == 'ritmo' && !tem('dorme')) return feitas() % 2 ? { ...jam('C:8', 'd-d-d-d-', 72, { n: 'Oito batidas iguais' }), foco: 1 } : { ...dorme(4), foco: 1 };
  if (d == 'som' && !tem('som')) return { ...som(c.at(-1) || 'C'), foco: 1 };
  if (d == 'ouvido' && !tem('ouv')) return { ...(s.has('Am') ? ouv('cor', 3) : ouv('muda', 3)), foco: 1 };
  return null;
}

/* ---------- acesso antecipado ----------
   convites.js guarda só o resumo (SHA-256) de cada código. É uma porta de entrada, não uma trava: o site é estático. */
/* o pedido vai para api/convite.js, que guarda o e-mail em um armazenamento privado */
async function pedeConvite(f) {
  const d = f.querySelector('[role=status]'), b = f.querySelector('button'), e = f.elements.email.value.trim(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)) { d.textContent = 'Confira o e-mail. Parece que falta alguma coisa.'; return f.elements.email.focus(); }
  b.disabled = true; d.textContent = 'Enviando.'; let ok = false; try { ok = (await fetch('api/convite', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: e, site: f.elements.site.value, instrumento: inst() }) })).ok; } catch {}
  b.disabled = false; if (!ok) return d.textContent = 'O pedido não foi enviado. Confira a internet e tente de novo.'; f.innerHTML = '<p class="cvok" role="status" tabindex="-1"><strong>Pedido enviado.</strong> Quando houver vaga, o convite chega nesse e‑mail.</p>'; f.firstChild.focus();
}
const formPede = (t = 'Ainda não tem? Peça com o seu e-mail') => `<form class="cvp" novalidate><label>${t}<input name="email" type="email" inputmode="email" autocomplete="email" autocapitalize="off" placeholder="voce@exemplo.com" maxlength="120" required></label><input name="site" tabindex="-1" autocomplete="off" aria-hidden="true" class="mel"><p class="ret" role="status"></p><div class="fx"><button class="b go">Pedir convite</button></div><p class="lgpd">O e-mail é usado só para enviar o convite.</p></form>`;
document.addEventListener('submit', e => { if (e.target.classList.contains('cvp')) { e.preventDefault(); pedeConvite(e.target); } });
async function tentaConvite(cod) {
  const x = String(cod || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (x.length < 6 || !crypto.subtle) return false;
  const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(x)))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
  if (!(window.PULGA_CONVITES || []).includes(h)) return false; G.conv = h.slice(0, 8); guarda(); return true;
}
const semPerf = () => temAcesso() && !G.perf;
function convite(ok) {
  if (L) limpa(); abreVazio(); moldura('', 'Entre com seu convite', 'As aulas e os desafios estão em acesso antecipado.', `<form class="cvf"><label>Código do convite<input name="c" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="PULGA-0000-0000" required></label><p class="ret" role="status"></p><div class="fx"><button class="b go">Entrar</button></div></form>${formPede()}`, '', 'oi'); $('[data-z=modo]', A)?.remove();
  $('.cvf', A).onsubmit = async e => { e.preventDefault(); if (!await tentaConvite(e.target.c.value)) { reage('errou'); return $('.ret', A).textContent = 'Esse código não existe. Confira as letras e tente de novo.'; } fecha(); if (semPerf()) { pagina(); return perguntas(); } ok(); };
}


/* ---------- etapas ---------- */
/* a mão que toca, vista por quem está de frente: a corda de cima é a mais perto do rosto */
const MAO = {
  desce: { t: 'Passe o dedo por todas as cordas', s: 'De cima para baixo, em um movimento só. Isso é uma batida, a seta para baixo.', p: ['Mão fechada e solta, com o indicador apontando para as cordas.', 'Desça roçando a unha nas quatro cordas. Não puxe nem bata.', 'O movimento vem do pulso. O braço quase não mexe.'], m: 'Faça três batidas para baixo.' },
  sobe: { t: 'Volte com o dedo para cima', s: 'É a seta para cima. A mão já desceu, agora ela só volta.', p: ['Use a ponta macia do mesmo dedo, não a unha.', 'Roce de leve. Não faz mal pegar só duas ou três cordas.', 'A mão fica indo e voltando, sem parar.'], m: 'Desça e suba três vezes.' },
  puxa: { t: 'Toque uma corda de cada vez', s: 'Isso não é batida. Aqui o dedo puxa uma corda só.', p: ['Encoste a ponta do polegar na corda.', 'Empurre de leve até ela escapar e soar.', 'Pule para a corda seguinte.'], m: 'Toque três cordas, uma por vez.' },
};
const maoS = k => `<svg class="ms" viewBox="0 0 560 330" role="img" aria-label="${MAO[k].t}"><rect x="-20" y="-20" width="330" height="370" rx="120" fill="#b4501f"/><rect x="-20" y="-6" width="314" height="342" rx="108" fill="#e07b34"/><circle cx="190" cy="165" r="86" fill="#fff3d6"/><circle cx="190" cy="165" r="72" fill="${INK}"/><rect x="262" y="82" width="320" height="166" fill="${INK}"/>${[330, 420, 510].map(x => `<rect x="${x}" y="82" width="5" height="166" fill="#a57b4f"/>`).join('')}${IX.map(i => `<path class="ch" d="M0 ${105 + i * 120 / (SOLTA.length - 1)}H560" stroke="#fff" stroke-width="${(SOLTA.length > 4 ? [6, 5.2, 4.4, 3.6, 3, 2.6] : [3.5, 5, 4.5, 3])[i]}"/>`).join('')}<text x="548" y="70" text-anchor="end">perto do rosto</text><text x="548" y="278" text-anchor="end">perto do chão</text><g class="mm"><path d="M-150 40Q-90 8-44 6" stroke="#d11c60" stroke-width="44" fill="none" stroke-linecap="round"/><path d="M-58-30Q-20-48 14-30Q34-10 24 22Q8 48-28 46Q-62 40-66 6Z" fill="#ff3d7f"/><path d="M-50 20q22 10 44 4M-46 33q18 8 34 4" stroke="#d11c60" stroke-width="5" fill="none" stroke-linecap="round"/>${k == 'puxa' ? '<path d="M4 6Q34 14 52 30" stroke="#ff3d7f" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M45 20q9 3 13 12" stroke="#fff3dc" stroke-width="7" stroke-linecap="round" fill="none"/>' : `<path d="M12-10Q44-6 58 16" stroke="#ff3d7f" stroke-width="20" fill="none" stroke-linecap="round"/><path d="${k == 'desce' ? 'M60 13q4 6 3 13' : 'M52 8q-2 6 1 12'}" stroke="#fff3dc" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M-8-20Q16-24 30-8" stroke="#d11c60" stroke-width="15" fill="none" stroke-linecap="round"/>`}</g><path class="st" d="${k == 'sobe' ? 'M80 262V76M56 104l24-30 24 30' : k == 'desce' ? 'M80 76V262M56 234l24 30 24-30' : ''}" stroke="#fff3dc" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ETAPA = {
  mao({ k }, ok) {
    const M = MAO[k], mic = G.modo == 'mic', yc = i => 105 + i * 120 / (SOLTA.length - 1), meio = SOLTA.length - 1; let n = 0, i1 = 0;
    moldura('Entenda', M.t, M.s, `<div class="maoc"><div class="mv1">${maoS(k)}</div><ol class="pas">${M.p.map((x, i) => `<li><b>${i + 1}</b>${x}</li>`).join('')}</ol></div><div class="placar gr8" aria-hidden="true"><i></i><i></i><i></i></div><p class="ret" role="status">${mic ? M.m : tecl() ? 'Passe o mouse apertado pelas cordas do desenho, três vezes, ou use a tecla espaço.' : 'Passe o dedo nas cordas do desenho, três vezes.'}</p>`); const feito = seguir(ok), g = $('.mm', A), sv = $('.ms', A), v = vez;
    const bal = i => calmo() || $$('.ch', A)[i]?.animate([{ transform: 'translateY(4px)' }, { transform: 'translateY(-3px)' }, { transform: 'none' }], { duration: 130, iterations: 2 });
    const conta = () => { if (n > 2) return; $$('.placar i', A)[n++].className = 'ok'; if (n == 3) { $('.ret', A).textContent = 'Isso mesmo.'; feito(); } };
    /* a mão mostra o movimento sem parar; o som só toca fora do microfone */
    const p0 = -52, y0 = 64, y1 = 250; g.style.transform = `translate(${150 + p0}px,${k == 'sobe' ? y1 : y0}px)`;
    const passa = () => { if (v != vez) return; const X = 150 + p0, tr = y => `translate(${X}px,${y}px)`; if (k == 'puxa') { const s = i1++ % SOLTA.length, y = yc(s) - 34; if (!calmo()) g.animate([{ transform: tr(y - 6) }, { transform: tr(y), offset: .5 }, { transform: tr(y + 14), offset: .62 }, { transform: tr(y + 4) }], { duration: 900, fill: 'forwards' }); setTimeout(() => v == vez && bal(s), 520); return setTimeout(passa, 1150); }
      const de = k == 'sobe' ? y1 : y0, at = k == 'sobe' ? y0 : y1; if (!calmo()) g.animate([{ transform: tr(de) }, { transform: tr(at), offset: .3 }, { transform: tr(at), offset: .5 }, { transform: tr(de) }], { duration: 1900, easing: 'ease-in-out' }); (k == 'sobe' ? [...IX].reverse() : IX).forEach((s, i) => setTimeout(() => v == vez && bal(s), 200 + i * 320 / SOLTA.length)); setTimeout(passa, 2300); };
    passa();
    if (mic) return void escuta((x, e) => { if (x == 'acorde' && limpo(e) && (k == 'puxa' ? e.f : acordeDe(e.v))) conta(); });
    let y = null, c = 0; const yy = e => { const b = sv.getBoundingClientRect(); return (e.clientY - b.top) / b.height * 330; }, toc = s => { nota(SOLTA[s]); bal(s); c++; if (k == 'puxa' || c == meio) conta(); };
    sv.onpointerdown = e => { y = yy(e); c = 0; try { sv.setPointerCapture(e.pointerId); } catch {} if (k == 'puxa') { const s = IX.find(s => Math.abs(yc(s) - y) < 60 / meio); if (s != null) toc(s); y = null; } };
    sv.onpointermove = e => { if (y == null) return; const q = yy(e); IX.forEach(s => { if ((y < yc(s)) != (q < yc(s))) toc(s); }); y = q; }; sv.onpointerup = sv.onpointercancel = () => y = null;
    golpe(() => { if (k == 'puxa') nota(SOLTA[n % SOLTA.length]); else toca(F.solta, 0, k == 'sobe'); conta(); });
  },

  /* gravar a mesma levada de tempos em tempos: 16 golpes, C e Am */
  grava(s, ok) { ETAPA.jam({ ...GRAVA, grava: 1 }, ok); },

  /* um acorde, até soar limpo quatro vezes */
  som({ c }, ok) {
    let n = 0; const mic = G.modo == 'mic';
    moldura('Toque', `Monte o acorde ${c}`, DICA[c], `<div class="duo"><div class="br"></div><div class="lado"><span class="gr" style="--c:${COR[c]}">${c}</span><div class="ct4" role="status">${mic ? '<i></i><i></i><i></i><i></i>' : ''}</div><p class="ret">${mic ? 'Toque o acorde quatro vezes.' : 'Toque nas cordas do desenho para ouvir cada uma.'}</p></div></div>`, `<button class="b" data-o>Ouvir o ${c}</button><button class="b ${mic ? '' : 'go'}" data-k>${mic ? 'Já soou bem' : G.modo == 'so' ? 'Saiu limpo' : 'Continuar'}</button>`);
    const br = $('.br', A); braco(br, F[c]); comPatas(br); braco(br, F[c]); $('[data-o]', A).onclick = () => { mudo = performance.now() + 1500; toca(F[c]); vibra(br); }; $('[data-k]', A).onclick = () => ok(null); let mudo = 0;
    if (!surdo()) setTimeout(() => L && $('.br', A) == br && $('[data-o]', A).click(), 350);
    if (mic) escuta((k, e) => { if (k != 'acorde' || performance.now() < mudo) return; const r = confere(e.v, c), m = $('.ret', A); if (r.ok) { vibra(br); $$('.ct4 i', A)[n]?.classList.add('on'); n++; m.textContent = ['', 'Boa. Mais três.', 'Isso. Mais duas.', 'Falta uma.', 'Saiu limpo.'][n]; if (n < 4) reage('pulando'); if (n == 4) { reage('comemorando'); const v = vez; setTimeout(() => v == vez && ok(1), 1100); } } else m.textContent = r.ouvi == 'solta' ? 'Parece que as cordas estão soltas. Aperte perto do traste, a barrinha de metal.' : F[r.ouvi] && r.ouvi != c ? `Ouvi algo parecido com ${r.ouvi}. Confira os dedos.` : (reage('ouvindo'), 'Não ficou claro. Toque corda por corda para achar a abafada.'); });
  },

  /* tocar junto: a pulga cai em cada quadro no tempo, e cada golpe responde na hora */
  jam(s, ok) {
    const bt = s.q.reduce((a, x) => a + x[1], 0), ev = []; let a = 0; s.q.forEach(([c, b]) => { ev.push({ c, a, b }); a += b; });
    const ac = b => ev.find(x => b >= x.a && b < x.a + x.b) || ev.at(-1), cs = [...new Set(s.q.map(x => x[0]))], conta = G.modo != 'so' && !s.ouca; let bpm = s.bpm;
    /* sem golpes no "e", só os quatro números aparecem */
    const temE = [...s.p].some((g, i) => i % 2 && g != '-'), np = s.p.length, cb = np / 2, vis = [...Array(np).keys()].filter(i => temE || i % 2 == 0);
    const golpes = () => { const l = []; for (let b = 0; b < bt; b += .5) { const g = s.p[(b * 2) % np]; if (g != '-') l.push({ b, g, c: ac(b).c, i: (b * 2) % np, o: l.length }); } return l; };
    /* músicas e trocas de acorde usam a faixa que anda, como no modo tocar das cifras; um acorde só usa os quadros */
    const faixa = !!s.m || cs.length > 1; const total = golpes().length, FALA = { ok: 'Isso', cedo: 'Cedo', tarde: 'Tarde', qs: temE ? 'Outro' : 'Outro som', nao: 'Faltou' }, oque = cs.length > 1 || s.cego ? 'o acorde da vez' : `o ${cs[0]}`;
    const mel = s.m && !s.ouca ? 'A Pulga toca a melodia. ' : '', sub = s.ouca ? 'É esta que você vai tocar. Por enquanto, só ouça.' : mel + (G.modo == 'so' ? `Toque ${oque} junto com a Pulga.` : G.modo == 'tela' ? `${tecl() ? 'Aperte a tecla do acorde' : 'Toque no botão do acorde'} quando ${faixa ? 'a seta chegar na linha' : 'a pulga cair em uma seta'}.` : s.grava ? 'Toque no ukulele quando a seta chegar na linha. São 13 segundos, e o som fica só neste navegador.' : `${mel ? 'Você toca' : 'Toque'} ${oque} quando ${faixa ? 'a seta chegar na linha' : 'a pulga cair em uma seta'}.`);
    moldura(s.ouca ? 'Ouça' : 'Toque', (s.facil ? 'Poucas batidas' : s.lento ? 'Toque os acordes devagar' : s.n || (cs.length > 1 ? cs.join(', ') : `${cs[0]} no tempo`)) + (s.cego ? ', de memória' : ''), sub, `<div class="duo jm"><div class="br"></div><div class="lado"><span class="gr"></span><span class="nx"></span></div></div>${faixa ? `<div class="est ${temE ? 'ce' : ''}"><div class="esf">${ev.map(x => `<div class="eb" style="--a:${x.a};--n:${x.b};--c:${s.cego ? '#fff' : COR[x.c]}"><b>${s.cego ? '?' : x.c}</b>${s.cego ? '' : diag('', F[x.c], false)}</div>`).join('')}${golpes().map((g, i) => `<span class="eg" data-i="${i}" style="--b:${g.b}">${arrow(g.g)}<em></em></span>`).join('')}</div><u></u><i class="sal">${pulga()}</i></div>` : `<div class="pista ${temE ? '' : 'q4'}" style="--k:${vis.length}"><i class="sal">${pulga()}</i>${vis.map(i => `<span class="pad ${s.p[i] == '-' ? 'vz' : ''}" data-i="${i}">${arrow(s.p[i])}<b>${i % 2 ? 'e' : i / 2 + 1}</b><em></em></span>`).join('')}</div>`}${cs.length > 1 && !faixa ? `<div class="fita" aria-hidden="true">${ev.map(x => `<i style="--n:${x.b};--c:${s.cego ? '#fff' : COR[x.c]}">${s.cego ? '' : x.c}</i>`).join('')}</div>` : ''}${conta && !faixa ? '<div class="placar" aria-hidden="true"></div>' : ''}`, '', 'parado');
    const br = $('.br', A), gr = $('.gr', A), pads = $$('.pad', A), pad = i => pads.find(p => +p.dataset.i == i), sal = $('.sal', A), fita = $$('.fita i', A), plac = $('.placar', A), esf = $('.esf', A), egs = $$('.eg', A), ebs = $$('.eb', A), anda = b => { if (esf) esf.style.transform = `translate3d(calc(${-Math.max(b, -4)} * var(--px)),0,0)`; }, elem = p => faixa ? egs[p.o] : pad(p.i);
    const cara = (x, esc0) => { const mm = guia1(); if (mm) mm.acorde = esc0 ? null : F[x.c]; gr.textContent = esc0 ? '?' : x.c; gr.style.setProperty('--c', esc0 ? '#fff' : COR[x.c]); braco(br, esc0 ? F.solta : F[x.c]); };
    const limpaPads = tudo => (faixa ? tudo ? egs : [] : pads).forEach(p => { p.classList.remove('ok', 'cedo', 'tarde', 'qs', 'nao', 'at'); $('em', p).textContent = ''; });
    const zera = () => { limpaPads(true); anda(0); ebs.forEach((e, i) => { e.classList.toggle('on', !i); if (s.cego) { e.firstChild.textContent = '?'; e.style.setProperty('--c', '#fff'); } }); cara(ev[0], false); $('.nx', A).textContent = ''; sal.style.left = ''; if (plac) { let g = -1; plac.innerHTML = golpes().map(p => { const n = Math.floor(p.b / cb), sp = n != g && g >= 0 ? '<u></u>' : ''; g = n; return sp + '<i></i>'; }).join(''); } fita.forEach((f, i) => { f.classList.toggle('on', !i); if (s.cego) { f.textContent = ''; f.style.setProperty('--c', '#fff'); } }); };
    const comeco = () => { zera(); fica('parado'); pe(`<button class="b go" data-g>Começar</button><button class="b" data-ex>Ver exemplo</button><button class="b" data-pl>Pular</button>`); $('[data-g]', A).onclick = () => roda(); $('[data-ex]', A).onclick = () => roda(true); $('[data-pl]', A).onclick = () => ok(null); };
    let fita0 = null, guardando = false; const ouviu = () => { zera(); fica('parado'); pe('<button class="b" data-ex>Ouvir de novo</button><button class="b go" data-k>Continuar</button>'); $('[data-ex]', A).onclick = () => roda(true); $('[data-k]', A).onclick = () => ok(null); $('.pe .go', A).focus(); }; if (s.ouca) { zera(); setTimeout(() => L && $('.br', A) == br && roda(true), 500); pe('<button class="b" data-k>Pular</button>'); $('[data-k]', A).onclick = () => ok(null); } else comeco();
    async function roda(ex) {
      const c = au(); await c.resume(); limpa(); zera(); const mic = G.modo == 'mic' && !ex, fimB = ex ? Math.min((s.ouca ? 8 : 2) * cb, bt) : bt, z = 60 / bpm, t0 = c.currentTime + .15 + cb * z, passos = golpes().filter(p => p.b < fimB), dif = [], pts = $$('i', plac || A.appendChild(document.createElement('s')));
      let lat = mic ? G.lat ?? .06 : 0, ag = -cb, mi = 0, mt = 0, bar = -1, at = -9, ult = -9, ne = -1, acabou = false; if (!plac) $('#aula>s')?.remove();
      pe(`<p class="ao" role="status">${s.ouca ? 'Tocando' : ex ? 'Exemplo: só olhe e ouça' : 'Prepare a mão'}</p><button class="b" data-pa>Parar</button>`); $('[data-pa]', A).onclick = () => { limpa(); s.ouca ? ouviu() : comeco(); };
      cs.forEach(k => notas(F[k]).forEach(buf));
      guia1()?.tocar(bpm, performance.now() / 1e3 + t0 - c.currentTime);
      if (s.grava && mic) { try { const mr = new MediaRecorder(Mic.st), ps = []; mr.ondataavailable = e => e.data.size && ps.push(e.data); const tm = setTimeout(() => mr.start(), Math.max(0, (t0 - c.currentTime - .25) * 1e3)); fita0 = () => new Promise(ok => { if (mr.state == 'inactive') return ok(null); mr.onstop = () => ok(new Blob(ps, { type: mr.mimeType })); mr.stop(); }); noFim(() => { clearTimeout(tm); setTimeout(() => { if (mr.state != 'inactive' && !guardando) mr.stop(); }, 50); }); } catch { fita0 = null; } }
      const guia = ex || G.modo == 'so', mudo = surdo() && !ex, oit = s.m && agudo(s.m); if (mudo && s.m) { Mic.mel = true; noFim(() => Mic.mel = false); }
      const iv = setInterval(() => { const h = c.currentTime + .15; while (t0 + ag * z < h && ag < fimB) { const t = t0 + ag * z; if (Number.isInteger(ag)) (mudo ? tique : click)(t, ag % cb == 0); if (ag >= 0 && guia) { const g = s.p[(ag * 2) % np]; if (g != '-') toca(F[ac(ag).c], t, g == 'u', .8); } ag += .5; } while (s.m && mi < s.m.length && mt < fimB && t0 + mt * z < h) { s.m[mi][0] && (mudo ? caixinha(s.m[mi][0] + oit, t0 + mt * z, s.m[mi][1] * z) : nota(s.m[mi][0] + 12, t0 + mt * z, .42, s.m[mi][1] * z * .95)); mt += s.m[mi++][1]; } }, 25); noFim(() => clearInterval(iv));
      const pinta = p => { if (!faixa && Math.floor(p.b / cb) != bar) return; const e = elem(p); e.classList.remove('ok', 'cedo', 'tarde', 'qs', 'nao'); e.classList.add(p.k); $('em', e).textContent = ex ? '' : FALA[p.k]; };
      const marca = (p, k) => { p.k = k; pinta(p); const i = pts[passos.indexOf(p)]; if (i) i.className = k; if (k == 'ok' && !calmo()) elem(p).animate([{ transform: 'scale(1.14)' }, { transform: 'none' }], 220); };
      const vao = temE ? z / 2 : z, justo = Math.min(.2, vao * .3 + .02), largo = Math.min(.36, vao * .47), julga = d => Math.abs(d) <= justo ? 'ok' : d < 0 ? 'cedo' : 'tarde';
      const bate = t => { const x = (t - t0) / z; let m = null; passos.forEach(p => { if (!p.t && (p.k == null || p.k == 'nao') && (!m || Math.abs(p.b - x + lat / z) < Math.abs(m.b - x + lat / z))) m = p; }); if (!m) return null; const cru = t - t0 - m.b * z; if (Math.abs(cru - lat) > largo) return null; m.t = 1; m.cru = cru; dif.push(cru); if (mic && dif.length > 2) { const o = dif.slice(-9).sort((x, y) => x - y); lat = Math.max(0, Math.min(.25, o[o.length >> 1])); } marca(m, julga(cru - lat)); return m; };
      if (conta && !ex) { if (G.modo == 'tela') {
        let mao = cs[0]; const soa = (c, som1 = true) => { mao = c; const t = T(), b = (t - t0) / z; if (som1) toca(F[c], 0, temE && Math.round(b * 2) % 2); vibra(br); const m = bate(t); if (m && m.c != c) { m.som = 1; marca(m, 'qs'); } };
        $('.pe', A).insertAdjacentHTML('afterbegin', cordasT(cs)); $$('.pdc', A).forEach(b => { b._bate = () => { soa(b.dataset.c); if (!calmo()) b.animate([{ transform: 'scale(.93)' }, { transform: 'none' }], 120); }; b.onpointerdown = e => { e.preventDefault(); b._bate(); }; });
        br._rasp = () => soa(mao, false); noFim(() => br._rasp = null); golpe(() => soa(mao));
      } else escuta((k, e) => { if (k == 'toque') { e.p = bate(e.t); vibra(br); } else if (e.p && !confere(e.v, e.p.c, .03).ok) { e.p.som = 1; marca(e.p, 'qs'); } }); }
      quadro(() => {
        const b = (T() - t0) / z; anda(Math.min(b, fimB + .6)); if (b >= fimB + .6) { if (!acabou) { acabou = true; const v = vez; setTimeout(() => v == vez && (s.ouca ? (limpa(), ouviu()) : ex ? (limpa(), comeco(), $('[data-g]', A).focus()) : fimJam()), 250); } return; }
        if (b < 0) { const q = Math.ceil(-b); if (q != at) { at = q; gr.textContent = q; gr.style.setProperty('--c', '#fff'); if (!calmo()) gr.animate([{ transform: 'scale(1.2)' }, { transform: 'none' }], 200); } return; }
        const st = Math.floor(b * 2), nb = Math.floor(b / cb);
        if (nb != bar && b < fimB) { bar = nb; limpaPads(); passos.filter(p => Math.floor(p.b / cb) == bar && p.k).forEach(pinta); if (!ex) $('.ao', A).textContent = `Volta ${bar + 1}/${Math.ceil(bt / cb)}`; }
        if (st != ult && b < fimB) { ult = st; const i = st % np, p = pad(i); if (faixa) { const g = passos.find(x => x.b == st / 2); egs.forEach(q => q.classList.toggle('at', !!g && q == egs[g.o])); } if (p || faixa && i % 2 == 0) { if (p) { pads.forEach(q => q.classList.toggle('at', q == p)); sal.style.left = p.offsetLeft + p.offsetWidth / 2 + 'px'; } if (!calmo()) { sal.firstChild.animate([{ transform: 'translateY(6px) scale(1.2,.75)' }, { transform: 'none', offset: .25 }, { transform: 'translateY(-26px)', offset: .65 }, { transform: 'none' }], { duration: vao * 960 }); } } if (ex) { const g = passos.find(x => x.b == st / 2); if (g) { marca(g, 'ok'); vibra(br); } } }
        if (conta && !ex) passos.forEach(p => { if (!p.k && (b - p.b) * z - lat > largo) marca(p, 'nao'); });
        const x = ac(Math.min(bt - .01, b)), e = ev.indexOf(x); if (e != ne) { ne = e; const y = ev[e + 1]; cara(x, s.cego && e > 0 && !ex); $('.nx', A).innerHTML = y && !s.cego ? `depois <b>${y.c}</b>` : ''; ebs.forEach((f, i) => { f.classList.toggle('on', i == e); if (s.cego && i < e) { f.style.setProperty('--c', COR[ev[i].c]); f.firstChild.textContent = ev[i].c; } }); if (fita.length) { fita.forEach((f, i) => { f.classList.toggle('on', i == e); if (s.cego && i < e) { f.style.setProperty('--c', COR[ev[i].c]); f.textContent = ev[i].c; } }); const fi = $('.fita', A); fi.scrollTo({ left: fita[e].offsetLeft - fi.clientWidth / 3, behavior: calmo() ? 'auto' : 'smooth' }); } }
      });
      async function fimJam() {
        if (conta && !dif.length && !L.vazios?.has(s)) { (L.vazios ||= new Set()).add(s); L.vazio = L.vazios.size; } else if (dif.length && L.vazios?.delete(s)) L.vazio = L.vazios.size;
        guardando = !!fita0; limpa(); fica('parado'); const rep = (t, go) => `<button class="b ${go ? 'go' : ''}" data-r="${t}">${t < 0 ? 'Mais devagar' : 'De novo'}</button>`;
        const liga = () => $$('[data-r]', A).forEach(b => b.onclick = () => { bpm = Math.max(40, bpm + +b.dataset.r); roda(); });
        if (!conta) { pe(`<p class="ao">Como foi?</p>${[[.3, 'Travei'], [.7, 'Quase'], [1, 'Saiu bem']].map(([v, n]) => `<button class="b" data-n="${v}">${n}</button>`).join('')}${rep(0)}`); $$('[data-n]', A).forEach(b => b.onclick = () => ok(+b.dataset.n)); liga(); return; }
        /* o atraso do microfone só fica claro no fim: os golpes do começo são julgados de novo com ele */
        if (mic && dif.length > 3) { G.lat = lat; guarda(); passos.forEach(p => { if (p.t && !p.som) marca(p, julga(p.cru - lat)); }); }
        passos.forEach(p => p.k || marca(p, 'nao')); const q = k => passos.filter(p => p.k == k).length, n = q('ok'), pior = ['nao', 'cedo', 'tarde', 'qs'].sort((x, y) => q(y) - q(x))[0], nota0 = (n + .5 * (q('cedo') + q('tarde') + q('qs'))) / passos.length;
        const dica = !dif.length ? `Nenhuma batida chegou até mim.${G.modo == 'mic' ? ' Toque mais perto do microfone.' : ''}` : n == passos.length ? 'Todos no tempo.' : { nao: G.modo == 'mic' ? 'Os que faltaram não foram ouvidos. Toque mais perto do microfone, em todas as setas.' : 'Faltou tocar em algumas setas.', cedo: 'A maioria dos erros saiu cedo. Espere a seta chegar.', tarde: 'A maioria dos erros saiu tarde. Siga o tique, sem esperar o quadro acender.', qs: G.modo == 'tela' ? 'O tempo foi bem, mas o acorde era outro. Olhe o próximo antes da troca.' : 'O tempo foi bem, mas o acorde soou diferente. Confira o dedo e a afinação.' }[pior], bom = nota0 >= .6; reage(bom ? 'comemorando' : 'errou');
        if (s.grava) { const blob = fita0 && await fita0(); guardando = false; if (!L) return; L.gravou = !!blob?.size && await Fita.guarda({ ins: S.g.ins, dia: chave(), t: Date.now(), nf: feitas(), nota: Math.round(n / passos.length * 100), som: blob }); if (!L) return; return ok(nota0); }
        anota('tempo', L.id || '', n / passos.length * 100); limpaPads(); gr.textContent = n; gr.style.setProperty('--c', '#fff'); $('.nx', A).textContent = `de ${passos.length} no tempo`; $('.sub', A).textContent = dica;
        pe(`${bom ? rep(0) : rep(-12, 1)}<button class="b ${bom ? 'go' : ''}" data-k>Continuar</button>`); $('[data-k]', A).onclick = () => ok(nota0); liga(); $('.pe .go', A).focus();
      }
    }
  },

  /* trocas limpas contra o relógio */
  pulo({ a, b, s, livre }, ok) {
    let n = 0, vez1 = a, ini = 0, rod = false; const mic = G.modo == 'mic', pares = [['C', 'Am'], ['Am', 'F'], ['C', 'F'], ['C', 'G7'], ['F', 'G7']];
    moldura('Desafio', `Troque entre ${a} e ${b}`, mic ? 'Toque o acorde onde a pulga vai pousar. Ela só pula se soar limpo.' : G.modo == 'so' ? 'Aperte espaço ou toque na tela a cada troca que soar limpa.' : tecl() ? `Alterne as teclas ${tc(a, [a, b]).toUpperCase()} e ${tc(b, [a, b]).toUpperCase()}, ou clique nos acordes.` : 'Toque em um acorde e depois no outro, sem parar.', `${livre ? `<div class="pares" role="group" aria-label="Escolha a troca">${pares.map(p => `<button class="b ${p[0] == a && p[1] == b ? 'on' : ''}" data-pp="${p}">${p.join(' e ')}</button>`).join('')}</div>` : ''}<div class="lagoa"><div class="fl" data-c="${a}" data-tecla="${tc(a, [a, b])}" style="--c:${COR[a]}">${diag(a, F[a])}${G.modo == 'tela' ? kb(tc(a, [a, b])) : ''}</div><div class="cnt"><output>0</output><span>trocas</span></div><div class="fl" data-c="${b}" data-tecla="${tc(b, [a, b])}" style="--c:${COR[b]}">${diag(b, F[b])}${G.modo == 'tela' ? kb(tc(b, [a, b])) : ''}</div><i class="sal">${pulga()}</i></div><div class="tempo"><i></i></div>`, `<button class="b go" data-g>Começar, ${s} segundos</button><button class="b" data-pl>Pular</button>`);
    $$('[data-pp]', A).forEach(x => x.onclick = () => { const [c, d] = x.dataset.pp.split(','); limpa(); ETAPA.pulo({ a: c, b: d, s, livre }, ok); });
    const sal = $('.sal', A), onde = (c, pula) => { const e = $(`.fl[data-c="${c}"]`, A), x = e.offsetLeft + e.offsetWidth / 2, y = e.offsetTop, de = sal._x; sal.style.left = x + 'px'; sal.style.top = y + 'px'; if (pula && !calmo() && de != null) sal.animate([{ transform: `translate(${de - x}px,0)` }, { transform: `translate(${(de - x) / 2}px,-90px) scale(1.15)` }, { transform: 'none' }], { duration: 260, easing: 'ease-in-out' }); sal._x = x; $$('.fl', A).forEach(f => f.classList.toggle('alvo', rod && f.dataset.c != c)); };
    onde(a); const ro = new ResizeObserver(() => onde(vez1)); ro.observe($('.lagoa', A)); noFim(() => ro.disconnect()); $('[data-pl]', A).onclick = () => ok(null);
    $('[data-g]', A).onclick = async () => {
      const c = au(); await c.resume(); rod = true; $('.pares', A)?.remove(); onde(a); ini = performance.now(); pe('<p class="ao">Valendo</p>');
      const troca = () => { if (!rod) return; n++; vez1 = vez1 == a ? b : a; onde(vez1, true); $('.cnt output', A).textContent = n; if (G.modo == 'tela') toca(F[vez1]); };
      if (mic) escuta((k, e) => { if (k == 'acorde' && rod && confere(e.v, vez1 == a ? b : a).ok) troca(); }); else if (G.modo == 'so') golpe(troca); else $$('.fl', A).forEach(f => { f._bate = () => { if (rod && f.dataset.c != vez1) troca(); }; f.onpointerdown = f._bate; });
      quadro(() => { if (!rod) return; const r = 1 - (performance.now() - ini) / (s * 1e3); $('.tempo i', A).style.transform = `scaleX(${Math.max(0, r)})`; if (r <= 0) { rod = false; const v = vez; setTimeout(() => v == vez && acaba(), 200); } });
      const acaba = () => { limpa(); const pm = Math.round(n * 60 / s), novo = recorde('pulo', pm); L.pulos = pm; if (pm) reage('comemorando', novo ? 2 : 1); else reage('errou'); anota('pulo', [a, b].join(' e '), pm); if (!surdo()) [60, 64, 67, 72].forEach((m, i) => nota(m + 12, au().currentTime + i * .08, .3)); pe(`<p class="ao">${pm} por minuto${novo && pm ? ', seu recorde' : ''}${pm < 30 ? '. Com 30, a troca já cabe em uma música lenta' : ''}</p><button class="b" data-r>De novo</button><button class="b go" data-k>Continuar</button>`); $('[data-r]', A).onclick = () => { limpa(); ETAPA.pulo({ a, b, s, livre }, ok); }; $('[data-k]', A).onclick = () => ok(Math.min(1, .5 + pm / 60)); $('.pe .go', A).focus(); };
    };
  },

  /* o som some e a pessoa volta no tempo certo */
  dorme({ r, livre }, ok) {
    let i = 0, soma = 0, seg = 0; const mic = G.modo == 'mic';
    moldura('Desafio', 'Acorde a pulga no tempo', `A pulga pula 4 vezes e dorme. Continue contando no mesmo ritmo e ${mic ? 'toque C' : tecl() ? 'aperte espaço' : 'toque na tela'} uma vez, quando chegar a bolinha branca.`, `<div class="cama"><i class="sal">${mascote('parado')}</i><div class="cont"></div></div><p class="ret" role="status"></p>`, '<button class="b go" data-g>Começar</button><button class="b" data-pl>Pular</button>', '');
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

  /* uma nota por vez: dedilhado de um acorde ou melodia. Só avança quando a nota certa soa */
  notas({ l: l0, n: tt }, ok) {
    /* no violão, o dedilhado usa o baixo do acorde e as três cordas finas; a melodia desce uma oitava e vai para a corda que alcança a nota */
    const l = !ehV() ? l0 : l0.map(([s, f, c]) => { if (c) { const q = s ? s + 2 : F[c].findIndex(x => x >= 0); return [q, F[c][q], c]; } const m = UK.SOLTA[s] + f - 12, q = IX.findLast(x => SOLTA[x] <= m); return [q, m - SOLTA[q]]; });
    let i = 0, erros = 0; const mic = G.modo == 'mic', mid = x => SOLTA[x[0]] + x[1], comC = !!l[0][2];
    moldura('Toque', tt, tt == 'Toque a melodia' && mic ? 'Uma nota por vez, no seu tempo. A próxima aparece quando a nota soar.' : mic ? 'Toque só a corda marcada. A próxima aparece quando a nota soar.' : G.modo == 'so' ? 'Toque a corda marcada e aperte espaço a cada nota.' : `Toque na corda marcada do desenho${tecl() ? `, ou use as teclas de 1 a ${SOLTA.length}` : ''}.`, `<div class="br so"></div>${G.modo == 'tela' ? `<div class="cordb">${SOLTA.map((m, s) => `<button class="b" data-s="${s}" data-tecla="${s + 1}">${CN[s]}</button>`).join('')}</div>` : ''}<div class="fita" aria-hidden="true">${l.map(x => `<i style="--n:2;--c:${x[2] ? COR[x[2]] : 'var(--sh)'}">${nome(mid(x))}</i>`).join('')}</div><p class="ret" role="status"></p>`, '<button class="b" data-o>Ouvir</button><button class="b" data-pl>Pular</button>');
    const br = $('.br', A), fi = $('.fita', A), it = $$('.fita i', A), diz = t => $('.ret', A).textContent = t, v = vez;
    const mostra = () => { const x = l[i], f = comC ? F[x[2]] : IX.map(s => s == x[0] ? x[1] : 0); braco(br, f, s => G.modo == 'tela' && toque(s)); const mi = $('.mira', br); mi.setAttribute('opacity', 1); mi.setAttribute('cx', esp(x[1] ? BX(x[1]) : 34)); mi.setAttribute('cy', BY(x[0])); it.forEach((e, j) => e.className = j < i ? 'fe' : j == i ? 'on ft' : ''); fi.scrollTo({ left: it[i].offsetLeft - fi.clientWidth / 3, behavior: calmo() ? 'auto' : 'smooth' }); diz(`${x[2] ? x[2] + ': c' : 'C'}orda ${CN[x[0]]}${x[1] && !comC ? `, casa ${x[1]}` : ''}.`); };
    const certo = () => { vibra(br, l[i][0]); i++; erros = 0; if (i < l.length) return mostra(); it.at(-1).className = 'fe'; limpa(); diz('Você tocou todas as notas.'); if (!surdo()) nota(84, au().currentTime + .2, .2); pe('<button class="b" data-r>De novo</button><button class="b go" data-k>Continuar</button>'); $('[data-r]', A).onclick = () => { limpa(); ETAPA.notas({ l, n: tt }, ok); }; $('[data-k]', A).onclick = () => ok(1); };
    const toque = s => { if (i >= l.length) return; if (s == l[i][0]) certo(); else diz(`Essa é a corda ${CN[s]}. Procure a ${CN[l[i][0]]}.`); };
    mostra(); $('[data-pl]', A).onclick = () => ok(null); let ate = 0;
    $('[data-o]', A).onclick = () => { const c = au(), z = .34; ate = performance.now() + (l.length - i) * z * 1e3 + 500; l.slice(i).forEach((x, j) => nota(mid(x), c.currentTime + .05 + j * z)); };
    $$('.cordb [data-s]', A).forEach(b => b.onclick = () => { const s = +b.dataset.s; br._f[s] >= 0 && nota(SOLTA[s] + br._f[s]); toque(s); });
    if (G.modo == 'so') golpe(certo);
    /* no dedilhado as cordas anteriores continuam soando: em vez do volume geral, olha se a nota procurada cresceu */
    if (mic) {
      let h = [], de = -1, ult = 0, seg = 0;
      /* no violão as notas são graves demais para separar só pela fundamental: ela e mais um harmônico precisam crescer */
      const grave = m => { const p = Mic.parciais(m), b = p.map((_, j) => Math.min(...h.map(x => x[j]))), alto = p.some((x, j) => j && x[1] && x[0] > b[j] * 1.35) && p.reduce((t, x) => t + x[0], 0) > b.reduce((t, x) => t + x, 0) * 1.12; h.push(p.map(x => x[0])); if (h.length > 9) h.shift(); if (i && mid(l[i - 1]) == m && h.length > 2 && alto && p[0][0] > Math.max(p[1][0], p[2][0]) * .32) return true; const cresce = p.map((x, j) => x[0] > b[j] * 1.2); return h.length > 2 && Mic.nivel > .006 && cresce[0] && p[0][0] > Math.max(p[1][0], p[2][0]) * .32 && (cresce[1] && p[1][1] || cresce[2] && p[2][1]) && (p[0][1] || m < 57); };
      const livreJa = () => v == vez && i < l.length && performance.now() > ate && !(surdo() && agora() < soaAte), acerta = () => { ult = performance.now(); certo(); };
      const iv = setInterval(() => { if (!Mic.an || !livreJa()) return; const m = mid(l[i]); if (ehV()) { if (de != i) { de = i; h = []; seg = 0; } seg = grave(m) && performance.now() - ult > 150 ? seg + 1 : 0; if (seg > 2) acerta(); return; } const q = Mic.vetor(), a = q[m - LO]; if (de != i) { de = i; h = []; seg = 0; } const p = Math.min(...h); h.push(a); if (h.length > 9) h.shift(); const sim = h.length > 2 && performance.now() - ult > 150 && Mic.nivel > .006 && a >= Math.max(...q) * .55 && a > p * 1.22 && a > (q[m - LO - 1] || 0) * 1.15 && a > (q[m - LO + 1] || 0) * 1.15; seg = sim ? seg + 1 : 0; if (seg > 2) acerta(); }, 30); noFim(() => clearInterval(iv));
      escuta((k, e) => { if (k != 'acorde' || !livreJa() || performance.now() - ult < 350) return; const m = mid(l[i]), t = e.f ? 69 + 12 * Math.log2(e.f / 440) : 0; if (Math.abs(t - m) < .6) return acerta(); if (++erros > 1) diz(t ? `Ouvi ${nome(Math.round(t))}. Procure ${nome(m)}, na corda ${CN[l[i][0]]}.` : `Procure a corda ${CN[l[i][0]]}.`); });
    }
  },

  /* de ouvido */
  ouv(sp, ok) {
    const { k, n, rnd = Math.random, livre, op: op0, fins = [['C', 'F', 'G7', 'C'], ['C', 'Am', 'F', 'G7']], tam = 3 } = sp; let i = 0, ac = 0; const mic = G.modo == 'mic', pega = a => a[rnd() * a.length | 0];
    const op = op0 || (k == 'cor' ? ['C', 'Am'] : ['C', 'Am', 'F', 'G7']), menor = c => /m$/.test(c), c1 = fins[0].at(-1), c2 = fins[1].at(-1);
    const tocaS = (l, z = .75) => { const c = au(); l.forEach((x, j) => toca(F[x], c.currentTime + .05 + j * z)); }, tocaN = l => { const c = au(); l.forEach((m, j) => nota(m, c.currentTime + .05 + j * .6)); };
    const levada = p => { const c = au(), z = .27; for (let j = 0; j < p.length * 2; j++) { const g = p[j % p.length]; if (g != '-') toca(F.C, c.currentTime + .05 + j * z, g == 'u'); } };
    const conta = t => { const c = au(); for (let j = 0; j < 12; j++) toca(F.C, c.currentTime + .05 + j * .42, false, j % t ? .32 : 1.05); };
    /* duas respostas: na tela são botões; no ukulele, dois acordes ou duas cordas */
    const DUAS = { casa: [['casa', 'Terminou', c1], ['ar', 'Falta um acorde', c2]], dif: [['maior', 'Maior', 'C'], ['menor', 'Menor', 'Am']], metro: [['3', 'Conta até 3', 'C'], ['4', 'Conta até 4', 'Am']], ritmo: op.map((p, j) => [p, '', ['C', 'Am'][j]]), sobe: [['sobe', 'Subiu', ''], ['desce', 'Desceu', '']], muda: [['igual', 'Igual', ''], ['mudou', 'Mudou', '']] }[k];
    const TI = { cor: [`${op.join(' ou ')}?`, 'Ouça quantas vezes quiser.'], corda: ['Qual corda tocou?', 'Toque nela no desenho.'], casa: ['Terminou ou falta um acorde?', 'São quatro acordes. Preste atenção no último.'], seq: ['Que sequência é essa?', `Começa em ${op[0]}. Descubra os outros três.`], qual: ['Qual acorde é?', 'Ouça e escolha.'], dif: ['Maior ou menor?', 'Ouça e escolha.'], sobe: ['A segunda nota subiu ou desceu?', 'São duas notas.'], muda: ['Igual ou mudou?', 'São duas batidas. A segunda é o mesmo acorde?'], metro: ['Conta até 3 ou até 4?', 'A batida mais forte é o 1.'], ritmo: ['Qual batida é essa?', 'Ela toca duas vezes. Ache o desenho.'], eco: ['Repita as notas', `São ${tam}. Toque nas cordas, na mesma ordem.`] }[k];
    const TM = { cor: 'Ouça e toque no ukulele o acorde que você reconheceu.', qual: 'Ouça e toque no ukulele o acorde que você reconheceu.', corda: 'Ouça e toque a mesma corda no ukulele.', seq: `Começa em ${op[0]}. Toque os outros três no ukulele.`, muda: 'Ouça as duas batidas. Toque o C uma vez se forem iguais, ou duas vezes se mudou.', eco: `São ${tam} notas, todas em cordas soltas. Repita no ukulele.`, casa: `Toque ${c1} se terminou, ou ${c2} se falta um acorde.`, dif: 'Toque C se for maior, ou Am se for menor.', metro: 'Toque C se conta até 3, ou Am se conta até 4.', ritmo: 'Toque C para a primeira, ou Am para a segunda.', sobe: ehV() ? 'Toque a corda mi aguda se subiu, ou a mi grave se desceu.' : 'Toque a corda lá se subiu, ou a corda dó se desceu.' }[k];
    prox();
    function prox() {
      limpa(); let certo, som1, nm, par0; const lista = k == 'seq' || k == 'eco', tot = k == 'eco' ? tam : 3;
      if (k == 'cor' || k == 'qual') { certo = pega(op); som1 = () => tocaS([certo]); nm = certo; }
      if (k == 'corda') { certo = pega(IX); som1 = () => nota(SOLTA[certo]); nm = `corda ${CN[certo]}`; }
      if (k == 'casa') { certo = pega(['casa', 'ar']); som1 = () => tocaS(certo == 'casa' ? fins[0] : fins[1]); nm = certo == 'casa' ? `terminou no ${c1}` : `parou no ${c2}, que pede mais um acorde`; }
      if (k == 'seq') { certo = [0, 0, 0]; for (let j = 0; j < 3; j++) do certo[j] = pega(op); while (certo[j] == (j ? certo[j - 1] : op[0])); som1 = () => tocaS([op[0], ...certo], .85); nm = [op[0], ...certo].join(', '); }
      if (k == 'dif') { const x = pega(op); certo = menor(x) ? 'menor' : 'maior'; som1 = () => tocaS([x]); nm = `${certo}. Era ${x}`; }
      if (k == 'sobe') { const a = 60 + (rnd() * 12 | 0), d = (rnd() < .5 ? -1 : 1) * (2 + (rnd() * 6 | 0)); certo = d > 0 ? 'sobe' : 'desce'; som1 = () => tocaN([a, a + d]); nm = d > 0 ? 'subiu' : 'desceu'; }
      if (k == 'muda') { certo = pega(['igual', 'mudou']); const a = pega(['C', 'F', 'G7', 'Am']), b = certo == 'igual' ? a : pega(['C', 'F', 'G7', 'Am'].filter(x => x != a)); som1 = () => tocaS([a, b], .95); nm = certo == 'igual' ? 'era o mesmo acorde' : 'o acorde mudou'; }
      if (k == 'metro') { certo = pega(['3', '4']); som1 = () => conta(+certo); nm = `conta até ${certo}`; }
      if (k == 'ritmo') { certo = pega(op); som1 = () => levada(certo); nm = op.indexOf(certo) ? 'a segunda' : 'a primeira'; }
      if (k == 'eco') { certo = []; while (certo.length < tam) { const x = pega(IX); if (x != certo.at(-1)) certo.push(x); } som1 = () => tocaN(certo.map(x => SOLTA[x])); nm = certo.map(x => CN[x]).join(', '); }
      const bot = c => `<button data-r="${c}" data-tecla="${tc(c, op)}" style="--c:${COR[c]}">${diag(c, F[c])}${kb(tc(c, op))}</button>`;
      const corpo = k == 'corda' ? '<div class="br so"></div>' : k == 'eco' ? `<div class="placar gr8" aria-hidden="true">${'<i></i>'.repeat(tam)}</div><div class="br so"></div>` : DUAS ? `<div class="ops">${DUAS.map(([r, t], j) => `<button data-r="${r}" data-tecla="${j + 1}">${k == 'ritmo' ? `<span class="mr">${[...r].map(arrow).join('')}</span>` : `<strong>${t}</strong>`}<kbd>${j + 1}</kbd></button>`).join('')}</div>` : k == 'seq' ? `<div class="sq"><i style="--c:${COR[op[0]]}">${op[0]}</i><i></i><i></i><i></i></div><div class="ops ac">${op.map(bot).join('')}</div>` : `<div class="ops ac">${op.map(bot).join('')}</div>`;
      moldura('Escute', TI[0], mic ? TM : TI[1], corpo + '<p class="ret" role="status"></p>', `<button class="b" data-o>Ouvir de novo</button><p class="ao">${livre ? `${ac} ${ac == 1 ? 'acerto' : 'acertos'}` : `${i + 1} de ${n}`}</p>`);
      $('[data-o]', A).onclick = () => { cala(); som1(); }; const v0 = vez; setTimeout(() => v0 == vez && som1(), 350); let feito = false; const chute = [];
      const resp = (r, el) => {
        if (feito) return;
        if (lista) { if (chute.length < tot) { chute.push(r); if (k == 'seq') { const q = $$('.sq i', A)[chute.length]; q.textContent = r; q.style.setProperty('--c', COR[r]); cala(); if (!surdo()) toca(F[r]); } else { $$('.placar i', A)[chute.length - 1].className = r == certo[chute.length - 1] ? 'ok' : 'nao'; vibra($('.br', A), r); } } if (chute.length < tot) return; r = chute; }
        feito = true; const nq = lista ? certo.filter((x, j) => x == chute[j]).length / tot : +(r === certo); ac += nq; if (nq == 1 && !surdo()) nota(84, au().currentTime + .1, .25), nota(88, au().currentTime + .2, .25); el ||= $$('.ops [data-r]', A).find(b => b.dataset.r == r); if (el) el.classList.add(nq == 1 ? 'ok' : 'no'); fica('parado'); reage(nq == 1 ? 'comemorando' : 'errou');
        if (k == 'corda') vibra($('.br', A), certo);
        $('.ret', A).textContent = nq == 1 ? `Certo: ${nm}.` : lista ? `Você pegou ${Math.round(nq * tot)} de ${tot}. Era ${nm}.` : `${k == 'cor' || k == 'qual' || k == 'corda' || k == 'ritmo' ? 'Era ' : 'Não: '}${nm}. ${k == 'cor' || k == 'qual' ? 'Ouça os dois para comparar.' : 'Ouça de novo.'}`; if (nq < 1 && (k == 'cor' || k == 'qual')) setTimeout(() => v0 == vez && tocaS([certo, r], 1.1), 500); i++;
        const acabou = livre ? nq < 1 : i >= n; let nv = false; if (acabou && livre) nv = recorde('ouvido', ac);
        pe(`<button class="b" data-o>Ouvir de novo</button>${acabou && livre ? `<p class="ao">${ac} ${ac == 1 ? 'acerto seguido' : 'acertos seguidos'}${nv && ac ? ', seu recorde' : ''}</p><button class="b" data-rr>De novo</button>` : ''}<button class="b go" data-k>${acabou ? livre ? 'Terminar' : 'Continuar' : 'Próxima'}</button>`); $('[data-o]', A).onclick = () => { cala(); som1(); }; const rr = $('[data-rr]', A); if (rr) rr.onclick = () => ETAPA.ouv(sp, ok); $('[data-k]', A).onclick = () => { if (!acabou) return prox(); L.ouv = ac; if (!livre) anota('ouvido', k, ac / n * 100); ok(livre ? 1 : ac / n); }; $('[data-k]', A).focus(); if (mic && !(acabou && livre)) { const b = $('[data-k]', A); setTimeout(() => v0 == vez && b.isConnected && b.click(), nq == 1 ? 1900 : 4200); }
      };
      if (mic) {
        if (k == 'muda') { let bt = 0, tm = 0; escuta(x => { if (x != 'toque' || surdo() && agora() < soaAte) return; bt++; clearTimeout(tm); tm = setTimeout(() => v0 == vez && resp(bt > 1 ? 'mudou' : 'igual'), 1300); }); noFim(() => clearTimeout(tm)); } else if (k == 'corda' || k == 'eco') ouveNota(m => SOLTA.includes(m) && resp(SOLTA.indexOf(m))); else if (k == 'sobe') ouveNota(m => { const h = Math.max(...SOLTA), b = Math.min(...SOLTA); if (m == h || m == b) resp(m == h ? 'sobe' : 'desce'); });
        else ouveAcorde(c => { if (DUAS) { const d = DUAS.find(x => x[2] == c); return d && resp(d[0]); } if (k == 'seq') return op.includes(c) && c != (chute.at(-1) || op[0]) && resp(c); if (op.includes(c)) resp(c); });
      }
      if (k == 'corda' || k == 'eco') { const br = $('.br', A); braco(br, F.solta, s => resp(s)); } else $('.ops', A).onclick = e => { const b = e.target.closest('[data-r]'); if (b) resp(b.dataset.r, b); };
    }
  },

  teo(s, ok) { TEORIA[s.k](() => ok(null), s); },
};

/* ---------- teoria para mexer ---------- */
/* toda tela de teoria tem um objetivo: até cumprir, o botão é "Pular"; depois, vira "Continuar" */
const seguir = ok => { let f = false; pe('<button class="b" data-k>Pular</button>'); $('[data-k]', A).onclick = ok; return () => { if (f) return; f = true; fica('parado'); reage('comemorando'); const b = $('[data-k]', A); pe('<p class="ao" role="status">Objetivo cumprido</p><button class="b go" data-k>Continuar</button>'); $('[data-k]', A).onclick = b.onclick; if (!surdo()) [84, 88, 91].forEach((m, i) => nota(m, au().currentTime + .35 + i * .08, .2)); }; };
const NC = { 0: '#ffe14d', 4: '#ff9ccb', 7: '#7fe3e0', 9: '#ffb27a', 5: '#b5e66b', 11: '#b9a4ff', 2: '#9cc4ff' };
const bola = (m, i) => `<button class="nt" data-m="${m}" data-tecla="${i + 1}" style="--c:${NC[m % 12]}">${nome(m)}</button>`;
const mic = () => G.modo == 'mic';
const TEORIA = {
  /* dois acordes lado a lado: ouvir um, depois o outro */
  comp(ok, { a, b, tt, x }) {
    const v = [], l = [a, b];
    moldura('Entenda', tt, `Toque ${mic() ? 'no ukulele ' : ''}o ${a} e, logo depois, o ${b}.`, `<div class="ops ac">${l.map(c => `<button data-c="${c}" data-tecla="${tc(c, l)}" style="--c:${COR[c]}">${diag(c, F[c])}${kb(tc(c, l))}</button>`).join('')}</div><p class="ret" role="status"></p>`); const feito = seguir(ok);
    const ve = c => { v.push(c); $(`.ops [data-c="${c}"]`, A).classList.add('ok'); if (v.at(-2) == a && c == b) { $('.ret', A).textContent = x; feito(); } else if (c == a) $('.ret', A).textContent = `Agora o ${b}.`; else $('.ret', A).textContent = `Este é o ${b}. Comece pelo ${a}.`; };
    $('.ops', A).onclick = e => { const q = e.target.closest('[data-c]'); if (q) { toca(F[q.dataset.c]); ve(q.dataset.c); } }; if (mic()) ouveAcorde(c => l.includes(c) && c != v.at(-1) && ve(c));
  },
  /* bater só no 1, com a contagem de 3 e depois a de 4 */
  compasso(ok) {
    let t = 3, n = 0, b = -1; moldura('Entenda', 'Toque só no 1', `A contagem vai até 3 e recomeça. ${mic() ? 'Toque o C' : tecl() ? 'Aperte espaço' : 'Toque na tela'} sempre que cair no 1.`, `<div class="cont cmpz"></div><div class="placar gr8" aria-hidden="true">${'<i></i>'.repeat(6)}</div><p class="ret" role="status">Três vezes contando até 3. Depois, três contando até 4.</p>`); const feito = seguir(ok), v = vez, z = 600, des = () => $('.cont', A).innerHTML = Array(t).fill().map((_, i) => `<i class="vis">${i + 1}</i>`).join('');
    des(); let t0 = performance.now() + 900, ult = -1; const pts = $$('.placar i', A);
    const q = setInterval(() => { if (v != vez) return clearInterval(q); const k = Math.floor((performance.now() - t0) / z); if (k < 0 || k == b) return; b = k; $$('.cont i', A).forEach((e, i) => e.classList.toggle('on', i == k % t)); (surdo() ? tique : click)(au().currentTime + .01, k % t == 0); }, 15); noFim(() => clearInterval(q));
    const bate = p => { const x = (p - t0) / z, k = Math.round(x); if (n > 5 || k < 0 || Math.abs(x - k) > .42) return; if (k % t) return $('.ret', A).textContent = `Esse foi o ${k % t + 1}. Espere o 1.`; if (k == ult) return; ult = k; pts[n++].className = 'ok'; if (n == 3) { t = 4; des(); t0 = performance.now() + z; b = ult = -1; $('.ret', A).textContent = 'Agora a contagem vai até 4.'; } else if (n == 6) { $('.ret', A).textContent = 'Isso é o compasso: de quantos em quantos tempos a contagem recomeça. A valsa conta até 3. A maioria das músicas de rádio conta até 4.'; feito(); } else $('.ret', A).textContent = 'Isso, no 1.'; };
    if (mic()) escuta((k, e) => k == 'toque' && bate(performance.now() - (agora() - e.t) * 1e3)); else golpe(() => { toca(F.C, 0, false, .7); bate(performance.now()); });
  },
  acorde(ok) {
    moldura('Entenda', 'Ouça as notas do C', mic() ? 'Segure o C e toque uma corda de cada vez.' : 'Toque em cada bola para ouvir de que é feito o C.', `<div class="nts">${notas(F.C).map(bola).join('')}</div><p class="ret" role="status"></p>`); const feito = seguir(ok), v = new Set();
    if (mic()) ouveNota(m => { const b = $$('.nt', A).find(x => +x.dataset.m == m); if (b) ac(b); }); $('.nts', A).onclick = e => { const b = e.target.closest('.nt'); if (b) { nota(+b.dataset.m); ac(b); } };
    const ac = b => { b.classList.add('on'); v.add($$('.nt', A).indexOf(b)); const r = $('.ret', A); if (v.size == $$('.nt', A).length) { r.textContent = `${ehV() ? 'Cinco' : 'Quatro'} cordas, só três notas: dó, mi e sol. ${ehV() ? 'O dó e o mi aparecem duas vezes' : 'O dó aparece duas vezes'}. Essas três formam o acorde de dó maior, o C.`; setTimeout(() => L && toca(F.C), 500); feito(); } };
  },
  menor(ok) {
    const N = { C: [60, 64, 67], Am: [60, 64, 69] }, v = new Set();
    moldura('Entenda', 'Compare C e Am', mic() ? 'Toque o C e depois o Am no ukulele. Ouça a diferença.' : 'Toque nos dois cartões e ouça a diferença.', `<div class="ops cmp">${['C', 'Am'].map(c => `<button data-c="${c}" data-tecla="${tc(c, ['C', 'Am'])}" style="--c:${COR[c]}">${diag(c, F[c])}<span class="nts">${N[c].map((m, i) => `<i class="nt ${i == 2 ? 'dif' : ''}">${nome(m)}</i>`).join('')}</span></button>`).join('')}</div><p class="ret" role="status">Embaixo de cada desenho estão as notas do acorde.</p>`); const feito = seguir(ok);
    $('.ops', A).onclick = e => { const b = e.target.closest('[data-c]'); if (b) { toca(F[b.dataset.c]); ve(b); } }; if (mic()) ouveAcorde(c => { const b = $(`.cmp [data-c="${c}"]`, A); if (b) ve(b); });
    const ve = b => { b.classList.add('ok'); v.add(b.dataset.c); const m = $('.ret', A); if (v.size < 2) return m.textContent = `Este é o ${b.dataset.c}. Agora toque no outro.`; $('.cmp', A).classList.add('ver'); m.textContent = 'Dó e mi estão nos dois. Só a última nota muda: sol no C, lá no Am. Para muita gente, isso deixa o Am mais triste. O “m” quer dizer menor.'; feito(); };
  },
  tensao(ok) {
    moldura('Entenda', 'Qual deles soa como final?', mic() ? 'No ukulele, toque o G7 e, logo depois, o C.' : 'Toque o G7 e, logo depois, o C.', `<div class="ops ac"><button data-c="G7" data-tecla="g" style="--c:${COR.G7}">${diag('G7', F.G7)}</button><button data-c="C" data-tecla="c" style="--c:${COR.C}">${diag('C', F.C)}</button></div><p class="ret" role="status"></p>`); const feito = seguir(ok); let g = false;
    $('.ops', A).onclick = e => { const b = e.target.closest('[data-c]'); if (b) { toca(F[b.dataset.c]); ve(b.dataset.c); } }; if (mic()) ouveAcorde(c => (c == 'C' || c == 'G7') && ve(c));
    const ve = c => { $('.ret', A).textContent = c == 'G7' ? 'Parece que falta alguma coisa? O si quer subir para dó, e o fá quer descer para mi. Agora toque C.' : g ? 'Pronto, resolveu. Muita música termina assim: G7 e depois C.' : 'Este é o ponto de repouso. Toque o G7 e volte para cá.'; if (c == 'C' && g) feito(); g = c == 'G7'; };
  },
  monte(ok, { cs = ['C', 'Am', 'F', 'G7'] } = {}) {
    const c4 = cs, q = [...cs]; let v = null;
    moldura('Entenda', 'Monte uma sequência', mic() ? 'Toque quatro acordes no ukulele, na ordem que quiser. A Pulga anota.' : 'Toque nos quadros para trocar os acordes e depois ouça como ficou.', `<div class="sq gd">${q.map((c, i) => `<button data-i="${i}" style="--c:${COR[c]}">${c}</button>`).join('')}</div><button class="b" data-t>Ouvir a minha</button><p class="ret">Estes quatro combinam em qualquer ordem porque usam as mesmas sete notas. Terminar em ${cs[0]} dá sensação de final.</p>`); const feito = seguir(ok);
    if (mic()) { let i = 0; $('[data-t]', A).hidden = true; ouveAcorde(c => { if (i > 3) return; const b = $$('.sq button', A)[i]; q[i++] = c; b.textContent = c; b.style.setProperty('--c', COR[c]); b.classList.add('on'); if (i == 4) { $('[data-t]', A).hidden = false; feito(); } }); $$('.sq button', A).forEach(b => { b.textContent = ''; b.style.setProperty('--c', 'transparent'); }); }
    $('.sq', A).onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; q[i] = c4[(c4.indexOf(q[i]) + 1) % 4]; b.textContent = q[i]; b.style.setProperty('--c', COR[q[i]]); toca(F[q[i]]); };
    $('[data-t]', A).onclick = () => { feito(); cala(); const c = au(), z = .36; v = vez; q.forEach((x, i) => { 'd-du'.split('').forEach((g, j) => g != '-' && toca(F[x], c.currentTime + .05 + (i * 4 + j) * z, g == 'u')); setTimeout(() => v == vez && $$('.sq button', A).forEach((b, j) => b.classList.toggle('on', j == i)), (i * 4 * z + .05) * 1e3); }); toca(F.C, c.currentTime + .05 + 16 * z); };
  },
  pulso(ok) {
    const N = 8; let t = [], fim = false;
    moldura('Entenda', 'Bata 8 vezes por igual', `${mic() ? 'Toque o C no ukulele' : tecl() ? 'Aperte espaço' : 'Toque na pulga'} em um ritmo constante, na velocidade que quiser. O objetivo é deixar o mesmo espaço entre uma batida e outra.`, `<button class="bum" aria-label="Bater">${pulga()}</button><div class="placar gr8" aria-hidden="true">${'<i></i>'.repeat(N)}</div><p class="ret" role="status">Comece quando quiser.</p>`); const feito = seguir(ok);
    const b = $('.bum', A), pts = $$('.placar i', A), diz = x => $('.ret', A).textContent = x; b.dataset.tecla = ' '; b._bate = () => { toca(F.C, 0, false, .6); bate(performance.now()); }; b.onpointerdown = b._bate; if (mic()) escuta((k, e) => k == 'toque' && limpo(e) && bate(e.t * 1e3));
    const de0 = () => { t = []; pts.forEach(p => p.className = ''); };
    function bate(n) {
      if (fim && mic()) return; if (fim) { fim = false; de0(); } if (t.length && n - t.at(-1) > 2000) de0();
      if (!calmo()) b.animate([{ transform: 'scale(.9)' }, { transform: 'none' }], 140);
      /* compara com o espaço médio até aqui; saiu do ritmo, a contagem recomeça desta batida */
      if (t.length > 1) { const m = (t.at(-1) - t[0]) / (t.length - 1), d = (n - t.at(-1)) / m - 1; if (Math.abs(d) > .2) { const k = t.length; de0(); t = [n]; pts[0].className = 'ok'; return diz(`Essa veio ${d < 0 ? 'cedo' : 'tarde'}. Você chegou a ${k}. Conte de novo a partir daqui.`); } }
      t.push(n); pts[t.length - 1].className = 'ok'; if (t.length < N) return diz(t.length < 3 ? 'Continue nesse ritmo.' : `${t.length} iguais. Continue.`);
      fim = true; feito(); diz(`Isso é o pulso: o tempo que fica igual a música inteira, mesmo quando você não toca. O seu foi de ${Math.round(6e4 * (N - 1) / (t.at(-1) - t[0]))} bpm, ou batidas por minuto.`);
    }
  },
  grade(ok, { p: p0 } = {}) {
    let p = [...(p0 || (mic() ? 'd-dud-du' : 'd-d-d-d-'))], lp = null; const des = () => $('.pista', A).innerHTML = p.map((c, i) => `<button class="pad ${c == '-' ? 'vz' : ''}" data-i="${i}" aria-label="Passo ${i + 1}: ${c == '-' ? 'pausa' : c == 'd' ? 'para baixo' : 'para cima'}">${arrow(c)}<b>${i % 2 ? 'e' : i / 2 + 1}</b></button>`).join('');
    moldura('Entenda', 'Monte uma batida', mic() ? 'Ouça a batida duas vezes. Conte junto: 1 e 2 e 3 e 4 e.' : 'Toque nos quadros para ligar ou desligar cada batida. Depois ouça como ficou.', `<div class="pista gd"></div><button class="b" data-t>Ouvir em repetição</button><p class="ret">Nos números a mão desce, nos “e” ela sobe. Na pausa ela passa pelas cordas sem encostar. É isso que segura o ritmo.</p>`); const feito = seguir(ok); des();
    $('.pista', A).onclick = e => { const b = e.target.closest('.pad'); if (!b) return; const i = +b.dataset.i; p[i] = p[i] == '-' ? (i % 2 ? 'u' : 'd') : '-'; des(); $(`.pad[data-i="${i}"]`, A).focus(); if (!lp && p[i] != '-') toca(F.C, 0, p[i] == 'u'); };
    if (mic()) { const v = vez; setTimeout(() => v == vez && $('[data-t]', A).click(), 900); }
    $('[data-t]', A).onclick = e => { if (lp) { clearInterval(lp); lp = null; cala(); e.target.textContent = 'Ouvir em repetição'; return; } const c = au(), z = .36; let n = 0, t0 = c.currentTime + .1; if (!mic()) feito(); e.target.textContent = 'Parar'; lp = setInterval(() => { while (t0 + n * z < c.currentTime + .12) { if (mic() && n >= 16) { clearInterval(lp); lp = null; feito(); return; } const i = n % 8, g = p[i], t = t0 + n * z; if (g != '-') toca(F.C, t, g == 'u'); if (i % 2 == 0) click(t, i == 0); setTimeout(() => lp && $$('.pad', A).forEach((x, j) => x.classList.toggle('at', j == i)), (t - c.currentTime) * 1e3); n++; } }, 25); noFim(() => { clearInterval(lp); lp = null; }); };
  },
  cordas(ok) {
    moldura('Entenda', `Ouça as ${ehV() ? 'seis' : 'quatro'} cordas`, mic() ? 'Toque as cordas soltas no ukulele, uma de cada vez.' : 'Toque em cada uma. Depois você vai reconhecer cada uma pelo som.', '<div class="br so"></div><p class="ret" role="status">A de baixo no desenho é a mais perto do seu rosto.</p>'); const feito = seguir(ok), v = new Set();
    if (mic()) ouveNota(m => { const s = SOLTA.indexOf(m); if (s >= 0) { vibra($('.br', A), s); $('.br', A)._on(s); } });
    braco($('.br', A), F.solta, s => { v.add(s); if (v.size == SOLTA.length) feito(); $('.ret', A).textContent = (ehV() ? ['Mi grave. A mais grossa de todas.', 'Lá. A segunda mais grave.', 'Ré. Fica no meio.', 'Sol. A última das cordas grossas do meio.', 'Si. Já é uma corda fina.', 'Mi aguda. A mais fina, a mesma nota da primeira, duas oitavas acima.'] : ['Sol. Fica do lado das graves, mas soa aguda. É o que dá o brilho do ukulele.', 'Dó. É a mais grave das quatro.', 'Mi. Um pouco mais aguda que a dó.', 'Lá. É a mais aguda.'])[s]; });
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
  volta = document.activeElement; au(); L = { i: 0 }; A.style.setProperty('--bg', '#7fe3e0'); A.style.setProperty('--sh', '#4fcac9'); A.hidden = false; $('#home').inert = P.inert = $('#study').inert = $('#nav').inert = true; acesa(); document.body.style.overflow = 'hidden';
  moldura('', `Afinar o ${inst()}`, 'Toque uma corda de cada vez, com calma.', `<div class="af"><div class="mst"><i class="meio"></i><i class="sal">${pulga()}</i></div><strong class="nn">Toque uma corda</strong><p class="ret" role="status"></p></div><div class="fx cen">${IX.map(s => `<button class="b" data-s="${s}">Ouvir ${CN[s]}</button>`).join('')}</div>`, '<button class="b" data-z="fecha">Pronto</button>', 'ouvindo'); $('[data-z=modo]', A)?.remove();
  let mudo = 0; $$('[data-s]', A).forEach(b => b.onclick = () => { nota(SOLTA[+b.dataset.s]); mudo = performance.now() + 1900; }); const v = vez; if (!await Mic.liga()) { if (v == vez && L) { $('.nn', A).textContent = 'Afine de ouvido'; $('.ret', A).textContent = 'O microfone não abriu. Ouça cada nota e gire a tarraxa até ficar igual.'; } return; } if (v != vez || !L) return Mic.desliga();
  let h = [], tk = 0; quadro(() => { if (++tk % 4 || performance.now() < mudo) return; const f = altura(Mic.w, window.Pulga.ctx.sampleRate); if (!f) { h = []; return; } h.push(f); h = h.slice(-5); const m = [...h].sort((a, b) => a - b)[h.length >> 1], md = 69 + 12 * Math.log2(m / 440), s = [...IX].sort((a, b) => Math.abs(SOLTA[a] - md) - Math.abs(SOLTA[b] - md))[0], ct = (md - SOLTA[s]) * 100; $('.af .sal', A).style.left = 50 + Math.max(-48, Math.min(48, ct)) + '%'; const bom = Math.abs(ct) < 6; $('.af', A).classList.toggle('bom', bom); fica(bom ? 'comemorando' : 'ouvindo'); $('.nn', A).textContent = 'Corda ' + CN[s]; $('.ret', A).textContent = bom ? 'Afinada.' : ct < 0 ? 'Está grave. Aperte a tarraxa aos poucos.' : 'Está aguda. Afrouxe um pouco.'; });
}
function gravar() { abreAula({ s: [{ t: 'grava' }], bg: '#9cc4ff', sh: '#75a9f7', fim: fimGrava }); }
function fimGrava() {
  const l = Fita.l, novo = L.gravou, dois = l.length > 1;
  moldura('', !novo ? 'Não gravou desta vez' : dois ? 'Ouça a diferença' : 'Gravação guardada', !novo ? 'O navegador não conseguiu guardar o som. Você pode tentar de novo.' : dois ? l.at(-1).nf - l[0].nf > 1 ? `Você fez ${l.at(-1).nf - l[0].nf} aulas entre uma e outra.` : 'A primeira gravação fica sempre guardada para comparar.' : 'Daqui a algumas aulas você grava de novo e compara.', antesDepois(), '<button class="b go" data-z="fecha">Pronto</button>', novo ? 'comemorando' : 'errou');
  $$('[data-fita]', A).forEach(b => b.onclick = () => ouveFita(b.dataset.fita, b));
}
Fita.le().then(() => { if (!P.hidden && Fita.l.length && !L) pagina(); });
window.Aprender = { entra: tentaConvite, formPede, get conv() { return G.conv; }, get nf() { return feitas(); }, UKF: UK.F, get tempo() { return tempoDe; }, alvo, SOBRE, Mic, acordeDe, F, COR, toca, cala, FASES, PAR, MUS, mostra(v) { if (!A.hidden) fecha(); P.hidden = false; pagina(); if (semPerf()) perguntas(); if (['paradas', 'progresso', 'desafios'].includes(v)) setTimeout(() => $('#' + v)?.scrollIntoView(), 0); }, esconde() { if (!A.hidden) fecha(); P.hidden = true; } };
document.addEventListener('visibilitychange', () => { if (document.hidden && L) cala(); else if (!A.hidden) acesa(); });
/* barra de baixo, no celular */
const marcaNav = () => { const h = location.hash.slice(1), k = ['aprender', 'paradas', 'progresso', 'desafios'].includes(h) ? 'a' : 'm'; $$('#nav a').forEach(a => a.dataset.n == k ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); };
$('#naf').onclick = () => afinador(); addEventListener('hashchange', marcaNav); marcaNav();
document.addEventListener('pulga-ins', () => { trocaIns(); carregaG(); vFase = abre1 = 0; Fita.le().then(() => { if (!P.hidden) { pagina(); $(`[data-ins="${S.g.ins}"]`, P)?.focus({ preventScroll: true }); } }); });
window.Pulga.route();
}
