/* Conteúdo das fases 2 a 6 de Aprender (a fase 1 está em aprender.js).
   Só exercícios próprios e melodias em domínio público. São 96 aulas: uma nova por dia dá pouco mais de 3 meses.
   Nota de melodia: midi:tempos, e 0 é pausa. Acorde: nome:tempos. Batida de 6 passos é compasso de 3 tempos. */
{
const F = { C7: [0, 0, 0, 1], G: [0, 2, 3, 2], Dm: [2, 2, 1, 0], A7: [0, 1, 0, 0], Em: [0, 4, 3, 2], D7: [2, 2, 2, 3], A: [2, 1, 0, 0], D: [2, 2, 2, 0], E7: [1, 2, 0, 2], Gm: [0, 2, 3, 1], F7: [2, 3, 1, 0], Bb: [3, 2, 1, 1], Bm: [4, 2, 2, 2], B7: [2, 3, 2, 2], Fm: [1, 0, 1, 3], E: [4, 4, 4, 2], C7M: [0, 0, 0, 2], Cm: [0, 3, 3, 3], Eb: [0, 3, 3, 1], 'F#m': [2, 1, 2, 0] };
const COR = { C7: '#ffd08a', G: '#ffb27a', Dm: '#9cc4ff', A7: '#f0d3b5', Em: '#b9a4ff', D7: '#8fe0b0', A: '#ff8f8f', D: '#a8e6f0', E7: '#ffc1a1', Gm: '#d3b8f5', F7: '#d6ee8a', Bb: '#f7a8a0', Bm: '#a9b8f7', B7: '#e8c4f0', Fm: '#9ad9c2', E: '#ffcf5c', C7M: '#fff0a8', Cm: '#c9a6e0', Eb: '#f5b5d8', 'F#m': '#a6d3f7' };
const DICA = {
  C7: 'Indicador na casa 1 da corda lá, a mais perto do chão. As outras ficam soltas.',
  G: 'Indicador na casa 2 da corda dó, médio na casa 2 da lá e anelar na casa 3 da mi. Forma um triângulo.',
  Dm: 'Médio e anelar na casa 2 das cordas sol e dó. Indicador na casa 1 da mi. A lá fica solta.',
  A7: 'Só o indicador, na casa 1 da corda dó. As outras ficam soltas.',
  Em: 'Uma escada: indicador na casa 2 da lá, médio na casa 3 da mi e anelar na casa 4 da dó.',
  D7: 'Deite o indicador na casa 2, em todas as cordas. Médio na casa 3 da corda lá.',
  A: 'Médio na casa 2 da corda sol e indicador na casa 1 da dó. As outras ficam soltas.',
  D: 'Três dedos em fila na casa 2 das cordas sol, dó e mi. A lá fica solta.',
  E7: 'Indicador na casa 1 da sol, médio na casa 2 da dó e anelar na casa 2 da lá. A mi fica solta.',
  Gm: 'Indicador na casa 1 da lá, médio na casa 2 da dó e anelar na casa 3 da mi.',
  F7: 'Faça o F e ponha o anelar na casa 3 da corda dó.',
  Bb: 'Deite o indicador na casa 1 das cordas mi e lá. Médio na casa 2 da dó e anelar na casa 3 da sol.',
  Bm: 'Deite o indicador na casa 2 das cordas dó, mi e lá. Anelar na casa 4 da sol.',
  B7: 'Deite o indicador na casa 2, em todas as cordas. Médio na casa 3 da corda dó.',
  Fm: 'Indicador na casa 1 da sol, médio na casa 1 da mi e anelar na casa 3 da lá. A dó fica solta.',
  E: 'Indicador na casa 2 da lá. Os outros dedos na casa 4 das cordas sol, dó e mi.',
  C7M: 'Como o C, uma casa antes: médio na casa 2 da corda lá. As outras ficam soltas.',
  Cm: 'Indicador, médio e anelar em fila na casa 3 das cordas dó, mi e lá. A sol fica solta.',
  Eb: 'Indicador na casa 1 da lá. Médio e anelar na casa 3 das cordas dó e mi. A sol fica solta.',
  'F#m': 'Faça o A e ponha o anelar na casa 2 da corda mi.',
};
/* tr sobe ou desce a melodia toda, para combinar com o tom dos acordes */
const mel = (t, tr = 0) => t.trim().split(/[\s|]+/).map(x => { const [m, b] = x.split(':'); return [+m ? +m + tr : 0, +(b || 1)]; });
const R4 = 'd-d-d-d-', R3 = 'd-d-d-';
const ODE = '64 64 65 67 67 65 64 62 60 60 62 64 64:1.5 62:.5 62:2 64 64 65 67 67 65 64 62 60 60 62 64 62:1.5 60:.5 60:2';
const MUS = {
  londres: { t: 'A ponte de Londres', de: 'Tradicional inglesa', q: 'C:8 G7:4 C:12 G7:4 C:4', p: R4, bpm: 92, m: mel('67:1.5 69:.5 67 65|64 65 67:2|62 64 65:2|64 65 67:2|67:1.5 69:.5 67 65|64 65 67:2|62:2 67:2|64 60:3') },
  bote: { t: 'Reme, reme', de: 'Tradicional americana, 1852', q: 'C:36 G7:6 C:6', p: R3, bpm: 108, m: mel('60:3 60:3|60:2 62 64:3|64:2 62 64:2 65|67:6|72 72 72 67 67 67|64 64 64 60 60 60|67:2 65 64:2 62|60:6') },
  carneiro: { t: 'Carneirinho', de: 'Tradicional americana, 1830', q: 'C:8 G7:4 C:12 G7:4 C:4', p: R4, bpm: 96, m: mel('64 62 60 62|64 64 64:2|62 62 62:2|64 67 67:2|64 62 60 62|64 64 64 64|62 62 64 62|60:4') },
  parabens: { t: 'Parabéns', de: 'Patty e Mildred Hill, 1893', q: 'C:6 G7:6 C:6 F:3 C:2 G7:1 C:3', p: R3, bpm: 92, m: mel('0:2 55:.5 55:.5|57 55 60|59:2 55:.5 55:.5|57 55 62|60:2 55:.5 55:.5|67 64 60|59 57 65:.5 65:.5|64 60 62|60:3') },
  santos: { t: 'When the Saints', de: 'Tradicional americana', q: 'C:28 G7:4 C:4 C7:8 F:8 C:6 G7:2 C:4', p: R4, bpm: 112, m: mel('0 60 64 65|67:4|0 60 64 65|67:4|0 60 64 65|67:2 64:2|60:2 64:2|62:4|0 64 64 62|60:3 60|64:2 67 67|65:4|0:2 64 65|67:2 64:2|60:2 62:2|60:4') },
  susana: { t: 'Oh! Susanna', de: 'Stephen Foster, 1848', q: 'C:16 G7:4 C:10 G7:2 C:4 F:8 C:4 G7:4 C:10 G7:2 C:4', p: R4, bpm: 104, m: mel('0:3 60:.5 62:.5|64 67 67:1.5 69:.5|67 64 60:1.5 62:.5|64 64 62 60|62:3 60:.5 62:.5|64 67 67:1.5 69:.5|67 64 60:1.5 62:.5|64 64 62 62|60:4|65:2 65:2|69 69:2 69|67 67 64 60|62:3 60:.5 62:.5|64 67 67:1.5 69:.5|67 64 60:1.5 62:.5|64 64 62 62|60:4') },
  sinos: { t: 'Jingle Bells', de: 'James Pierpont, 1857', q: 'C:16 F:4 C:4 D7:4 G7:4 C:16 F:4 C:4 G7:4 C:4', p: R4, bpm: 108, m: mel('64 64 64:2|64 64 64:2|64 67 60:1.5 62:.5|64:4|65 65 65:1.5 65:.5|65 64 64 64:.5 64:.5|64 62 62 64|62:2 67:2|64 64 64:2|64 64 64:2|64 67 60:1.5 62:.5|64:4|65 65 65:1.5 65:.5|65 64 64 64:.5 64:.5|67 67 65 62|60:4') },
  sitio: { t: 'Old MacDonald', de: 'Tradicional americana', q: 'G:4 C:2 G:4 D7:2 G:8 C:2 G:4 D7:2 G:24 C:2 G:4 D7:2 G:4', p: R4, bpm: 108, m: mel('72 72 72 67|69 69 67:2|76 76 74 74|72:3 67|72 72 72 67|69 69 67:2|76 76 74 74|72:3 67:.5 67:.5|72 72 72 67:.5 67:.5|72 72 72:2|72:.5 72:.5 72 72:.5 72:.5 72|72:.5 72:.5 72:.5 72:.5 72 72|72 72 72 67|69 69 67:2|76 76 74 74|72:4', -5) },
  minueto: { t: 'Minueto em sol', de: 'Christian Petzold, 1725', q: 'G:6 C:3 G:3 C:3 G:3 D7:6 G:6 C:3 G:3 C:3 G:3 D7:3 G:3', p: R3, bpm: 104, m: mel('74 67:.5 69:.5 71:.5 72:.5|74 67 67|76 72:.5 74:.5 76:.5 78:.5|79 67 67|72 74:.5 72:.5 71:.5 69:.5|71 72:.5 71:.5 69:.5 67:.5|66 67:.5 69:.5 71:.5 67:.5|69:3|74 67:.5 69:.5 71:.5 72:.5|74 67 67|76 72:.5 74:.5 76:.5 78:.5|79 67 67|72 74:.5 72:.5 71:.5 69:.5|71 72:.5 71:.5 69:.5 67:.5|69 71:.5 69:.5 67:.5 66:.5|67:3', -12) },
  graca: { t: 'Amazing Grace', de: 'Melodia americana, 1829', q: 'G:9 C:3 G:9 D7:6 G:6 C:3 G:3 Em:3 G:2 D7:1 G:6', p: R3, bpm: 84, m: mel('0:2 55|60:2 64:.5 60:.5|64:2 62|60:2 57|55:2 55|60:2 64:.5 60:.5|64:2 62|67:3|67:2 64|67:2 64:.5 60:.5|64:2 62|60:2 57|55:2 55|60:2 64:.5 60:.5|64:2 62|60:3|60:3', -5) },
  noite: { t: 'Noite feliz', de: 'Franz Gruber, 1818', q: 'C:12 G7:6 C:6 F:6 C:6 F:6 C:6 G7:6 C:9 G7:3 C:6', p: R3, bpm: 84, m: mel('67:1.5 69:.5 67|64:3|67:1.5 69:.5 67|64:3|74:2 74|71:3|72:2 72|67:3|69:2 69|72:1.5 71:.5 69|67:1.5 69:.5 67|64:3|69:2 69|72:1.5 71:.5 69|67:1.5 69:.5 67|64:3|74:2 74|77:1.5 74:.5 71|72:3|76:3|72:1.5 67:.5 64|67:1.5 65:.5 62|60:3|60:3', -12) },
  valsaadeus: { t: 'Valsa da despedida', de: 'Tradicional escocesa', q: 'F:8 C7:4 F:4 Bb:4 F:4 C7:4 Bb:2 C7:2 F:8 C7:4 F:4 Bb:4 F:4 C7:4 Bb:2 C7:2 F:4', p: R4, bpm: 88, m: mel('0:3 55|60:1.5 60:.5 60 64|62:1.5 60:.5 62 64|60:1.5 60:.5 64 67|69:3 69|67:1.5 64:.5 64 60|62:1.5 60:.5 62 64|60:1.5 57:.5 57 55|60:3 69|67:1.5 64:.5 64 60|62:1.5 60:.5 62 69|67:1.5 64:.5 64 67|69:3 72|67:1.5 64:.5 64 60|62:1.5 60:.5 62 64|60:1.5 57:.5 57 55|60:4', -7) },
  ninar: { t: 'Canção de ninar', de: 'Johannes Brahms, 1868', q: 'F:12 C7:12 F:3 Bb:3 F:3 Bb:3 F:3 Bb:3 F:3 C7:3 F:3', p: R3, bpm: 80, m: mel('0:2 64:.5 64:.5|67:2 64:.5 64:.5|67:2 64:.5 67:.5|72 71:1.5 69:.5|69 67 62:.5 64:.5|65 62 62:.5 64:.5|65:2 62:.5 65:.5|71:.5 69:.5 67 71|72:2 60:.5 60:.5|72:2 69:.5 65:.5|67:2 64:.5 60:.5|65 67 69|67:2 60:.5 60:.5|72:2 69:.5 65:.5|67:2 64:.5 60:.5|65 64 62|60:3', -7) },
  verde: { t: 'Greensleeves', de: 'Tradicional inglesa, 1580', q: 'Am:9 G:6 Am:6 E7:6 Am:6 G:6 Am:3 E7:3 Am:6 C:6 G:6 Am:6 E7:6 C:6 G:6 Am:3 E7:3 Am:6', p: R3, bpm: 116, m: mel('0:2 69|72:2 74|76:1.5 77:.5 76|74:2 71|67:1.5 69:.5 71|72:2 69|69:1.5 68:.5 69|71:2 68|64:2 69|72:2 74|76:1.5 77:.5 76|74:2 71|67:1.5 69:.5 71|72:1.5 71:.5 69|68:1.5 66:.5 68|69:3|69:3|79:3|79:1.5 78:.5 76|74:2 71|67:1.5 69:.5 71|72:2 69|69:1.5 68:.5 69|71:2 68|64:3|79:3|79:1.5 78:.5 76|74:2 71|67:1.5 69:.5 71|72:1.5 71:.5 69|68:1.5 66:.5 68|69:3|69:3', -12) },
  largo: { t: 'Largo do Novo Mundo', de: 'Antonín Dvořák, 1893', q: 'D:4 Bm:4 D:4 A7:4 D:4 Bm:4 A7:4 D:4', p: R4, bpm: 66, m: mel('64:1.5 67:.5 67:2|64:1.5 62:.5 60:2|62 64 67 64|62:4|64:1.5 67:.5 67:2|64:1.5 62:.5 60:2|62 64 62:1.5 60:.5|60:4', 2) },
  odere: { t: 'Ode à alegria em ré', de: 'Beethoven, 1824', q: 'D:4 A7:4 Bm:4 A7:4 D:4 A7:4 Bm:4 A7:2 D:2', p: R4, bpm: 92, m: mel(ODE, 2) },
  montanha: { t: 'O rei da montanha', de: 'Edvard Grieg, 1875', q: 'Am:4 B7:2 Bb:2 Am:4 C:4 Am:4 B7:2 Bb:2 Am:4 C:4', p: R4, bpm: 84, m: mel('69:.5 71:.5 72:.5 74:.5 76:.5 72:.5 76|75:.5 71:.5 75 74:.5 70:.5 74|69:.5 71:.5 72:.5 74:.5 76:.5 72:.5 76:.5 81:.5|79:.5 76:.5 72:.5 76:.5 79:2|69:.5 71:.5 72:.5 74:.5 76:.5 72:.5 76|75:.5 71:.5 75 74:.5 70:.5 74|69:.5 71:.5 72:.5 74:.5 76:.5 72:.5 76:.5 81:.5|79:.5 76:.5 72:.5 76:.5 79:2', -12) },
  aura: { t: 'Aura Lee', de: 'George Poulton, 1861', q: 'C:4 D7:4 G7:4 C:4 C:4 D7:4 G7:4 C:4 C:2 E7:2 Am:2 C7:2 F:2 Fm:2 C:4 A7:4 D7:4 G7:4 C:4', p: R4, bpm: 84, m: mel('55 60 59 60|62 57 62:2|60 59 57 59|60:4|55 60 59 60|62 57 62:2|60 59 57 59|60:4|64 64 64:2|64 64 64:2|64 62 60 62|64:4|64 64 65 64|62 57 62:2|60 59 57 59|60:4') },
};
const CARN = MUS.carneiro.m;

/* ---------- peças das aulas ---------- */
const seq = t => t.trim().split(/\s+/).map(x => { const [c, b] = x.split(':'); return [c, +b]; });
const jam = (q, p, bpm, n, x = {}) => ({ t: 'jam', q: seq(q), p, bpm, ...(n ? { n } : {}), ...x });
const mus = (k, x = {}) => { const m = MUS[k]; return { t: 'jam', q: seq(m.q), p: m.p, bpm: m.bpm, m: m.m, n: m.t, de: m.de, ...x }; };
const lenta = k => mus(k, { bpm: Math.max(48, Math.round(MUS[k].bpm * .72)), lento: 1 });
const som = c => ({ t: 'som', c }), pulo = (a, b, s = 30) => ({ t: 'pulo', a, b, s }), dorme = (...r) => ({ t: 'dorme', r });
const comp = (a, b, tt, x) => ({ t: 'teo', k: 'comp', a, b, tt, x }), teo = (k, x = {}) => ({ t: 'teo', k, ...x });
const ouv = (k, n, x = {}) => ({ t: 'ouv', k, n, ...x });
/* dedilhado: acordes e a ordem das cordas (0 sol, 1 dó, 2 mi, 3 lá) */
const ded = (cs, o, n) => ({ t: 'notas', n, l: cs.split(' ').flatMap(c => o.map(s => [s, F0(c)[s], c])) });
const F1 = { C: [0, 0, 0, 3], Am: [2, 0, 0, 0], G7: [0, 2, 1, 2], F: [2, 0, 1, 0] }, F0 = c => F[c] || F1[c];
/* melodia no braço, sem acorde: cada nota vira corda e casa */
const casa = m => m >= 69 ? [3, m - 69] : m >= 64 ? [2, m - 64] : [1, m - 60];
const tira = (m, k, n) => ({ t: 'notas', n: 'Melodia: ' + n, l: m.filter(x => x[0]).slice(0, k).map(x => casa(x[0])) });

const AULAS = [
  /* fase 2: novas cores */
  ['a5', 'C7', 'Fazer o C7', 'Mudar o C com um dedo só e ouvir como ele chama o F.', [som('C7'), comp('C7', 'F', 'O C7 chama o F', 'O C7 tem uma nota a mais que o C, o si bemol. Ela deixa o acorde inquieto, e o F resolve.'), pulo('C7', 'F'), jam('C:4 C7:4 F:4 C:4', 'd-d-d-d-', 76)]],
  ['a6', 'G', 'Fazer o G', 'Montar o G e voltar para o C sem parar a mão que toca.', [som('G'), comp('G', 'G7', 'G e G7, lado a lado', 'O G é estável. O G7 tem um fá a mais e pede para voltar ao C.'), pulo('C', 'G'), jam('C:4 G:4 C:4 G:4 C:4', 'd-d-d-d-', 70)]],
  ['a7', 'Dm', 'Fazer o Dm', 'Fazer o Dm a partir do F, mexendo um dedo só.', [som('Dm'), comp('F', 'Dm', 'F e Dm são vizinhos', 'Fá e lá estão nos dois. Só o dó vira ré, e por isso a troca é curta.'), pulo('F', 'Dm'), jam('C:4 F:4 Dm:4 G7:4 C:4', 'd-d-d-d-', 72)]],
  ['a8', 'A7', 'Dar a volta com A7', 'Usar o A7 para chegar ao Dm e tocar uma volta de quatro acordes.', [som('A7'), comp('A7', 'Dm', 'O A7 leva ao Dm', 'O dó sustenido do A7 sobe para o ré do Dm. É o mesmo movimento do G7 para o C.'), pulo('A7', 'Dm'), jam('C:4 A7:4 Dm:4 G7:4 C:4', 'd-du-udu', 66)]],
  ['r5', 'Valsa', 'Tocar em 3 tempos', 'Contar até 3 em vez de 4 e tocar uma valsa inteira.', [teo('compasso'), jam('C:12', 'd-d-d-', 88, 'Um, dois, três'), mus('bote')]],
  ['r6', 'Palmas', 'Tocar no 2 e no 4', 'Tocar só nos tempos 2 e 4, onde muita gente bate palma.', [jam('C:16', '--d---d-', 84, 'Só no 2 e no 4'), teo('grade', { p: '--d---d-' }), jam('C:8 Am:8', '--d---d-', 100, 'Palmas com troca')]],
  ['r7', 'Contratempo', 'Tocar entre os tempos', 'Tocar só nos “e”, o balanço usado no reggae.', [jam('C:16', '-d-d-d-d', 58, 'Só nos “e”'), teo('grade', { p: '-d-d-d-d' }), jam('C:8 Am:8', '-d-d-d-d', 70, 'Contratempo com troca')]],
  ['r8', 'Três-três-dois', 'Tocar em 3, 3 e 2', 'Dividir oito passos em 3, 3 e 2, base de ritmos como o baião.', [teo('grade', { p: 'd--d--d-' }), jam('C:16', 'd--d--d-', 66, 'Três, três, dois'), jam('C:4 F:4 C:4 G7:4', 'd--d--d-', 78, 'Três-três-dois com acordes')]],
  ['o5', 'Sobe ou desce', 'Ouvir se a nota sobe', 'Ouvir duas notas e dizer se a segunda é mais aguda.', [teo('cordas'), ouv('sobe', 8)]],
  ['o6', 'C ou C7', 'Diferenciar C e C7 de ouvido', 'Ouvir se o acorde está em repouso ou se pede para seguir.', [comp('C', 'C7', 'C e C7, lado a lado', 'O C descansa. O C7 fica no ar.'), ouv('cor', 6, { op: ['C', 'C7'] })], ['C', 'C7']],
  ['o7', 'Maior ou menor', 'Ouvir maior e menor', 'Dizer se o acorde é maior ou menor, seja qual for.', [comp('F', 'Dm', 'Um maior e um menor', 'O F é maior. O Dm é menor, e o “m” do nome avisa.'), ouv('dif', 8, { op: ['C', 'F', 'G', 'Am', 'Dm'] })], ['C', 'Am']],
  ['o8', 'Três ou quatro', 'Ouvir de quantos tempos é', 'Ouvir uma batida e dizer se ela conta até 3 ou até 4.', [teo('compasso'), ouv('metro', 6)], ['C', 'Am']],
  ['m5', 'Carneirinho', 'Tocar Carneirinho', 'Tocar os acordes e também a melodia, nota por nota.', [mus('carneiro'), tira(CARN, 13, 'Carneirinho'), mus('carneiro', { cego: 1 })]],
  ['m6', 'Parabéns', 'Tocar Parabéns', 'Chegar ao próximo aniversário com o ukulele.', [lenta('parabens'), pulo('F', 'C'), mus('parabens'), mus('parabens', { cego: 1 })]],
  ['m7', 'Saints', 'Tocar When the Saints', 'Tocar uma música de New Orleans com quatro acordes.', [lenta('santos'), tira(MUS.santos.m, 15, 'When the Saints'), mus('santos')]],
  ['m8', 'Susanna', 'Tocar Oh! Susanna', 'Tocar uma música com verso e refrão, do começo ao fim.', [lenta('susana'), pulo('F', 'G7'), mus('susana')]],

  /* fase 3: a canção inteira */
  ['a9', 'Em', 'Fazer o Em', 'Montar a escada do Em e trocar com o G.', [som('Em'), comp('G', 'Em', 'G e Em são vizinhos', 'Sol e si estão nos dois. É a mesma relação entre C e Am.'), pulo('G', 'Em'), jam('G:4 Em:4 C:4 G:4', 'd-d-d-d-', 70)]],
  ['a10', 'D7', 'Fazer o D7', 'Deitar um dedo sobre quatro cordas pela primeira vez.', [som('D7'), comp('D7', 'G', 'O D7 leva ao G', 'Agora o G é a casa. O D7 faz para ele o que o G7 faz para o C.'), pulo('G', 'D7'), jam('G:4 Em:4 C:4 D7:4 G:4', 'd-d-d-d-', 66)]],
  ['a11', 'D', 'Fazer o D', 'Juntar três dedos na mesma casa e trocar com o A7.', [som('D'), comp('A7', 'D', 'O A7 também leva ao D', 'O A7 resolve no Dm e no D. A melodia decide qual combina.'), pulo('D', 'A7'), jam('D:4 G:4 A7:4 D:4', 'd-du-udu', 66)]],
  ['a12', 'A', 'Fazer o A', 'Fazer o A e tocar uma sequência em ré.', [som('A'), comp('A', 'Am', 'A e Am, lado a lado', 'Só uma nota muda: dó sustenido no A, dó no Am. Ela separa o maior do menor.'), pulo('A', 'D'), jam('D:4 A:4 G:4 D:4', 'd-du-udu', 76)]],
  ['r9', 'Estrada', 'Acelerar no fim', 'Tocar dois golpes calmos e quatro rápidos em cada volta.', [jam('C:16', 'd-d-dudu', 62, 'Dois calmos, quatro rápidos'), teo('grade', { p: 'd-d-dudu' }), jam('G:4 Em:4 C:4 D7:4', 'd-d-dudu', 74, 'Estrada com 4 acordes')]],
  ['r10', 'Valsa cheia', 'Encher a valsa', 'Pôr a volta da mão nos tempos 2 e 3 da valsa.', [jam('C:12', 'd-dudu', 72, 'Valsa com volta'), jam('G:6 C:6 G:6 D7:3 G:3', 'd-dudu', 84, 'Valsa cheia com troca')]],
  ['r11', 'Ilha', 'Tocar com uma pausa no meio', 'Deixar um silêncio no tempo 2 sem parar a mão.', [jam('C:16', 'd--ud-du', 62, 'Pausa no 2'), teo('grade', { p: 'd--ud-du' }), jam('D:4 G:4 A7:4 D:4', 'd--ud-du', 74, 'Ilha com 3 acordes')]],
  ['r12', 'Três marchas', 'Mudar de velocidade', 'Tocar a mesma batida devagar, normal e rápido.', [jam('G:4 C:4 G:4 D7:4', 'd-du-udu', 60, 'Primeira marcha'), jam('G:4 C:4 G:4 D7:4', 'd-du-udu', 80, 'Segunda marcha'), jam('G:4 C:4 G:4 D7:4', 'd-du-udu', 100, 'Terceira marcha')]],
  ['o9', 'Eco', 'Repetir três notas', 'Ouvir três notas e repetir nas cordas soltas.', [teo('cordas'), ouv('eco', 5, { tam: 3 })]],
  ['o10', 'Qual batida', 'Reconhecer uma batida', 'Ouvir uma batida e achar o desenho dela.', [teo('grade', { p: 'd-du-udu' }), ouv('ritmo', 6, { op: ['d-d-d-d-', 'd-du-udu'] })], ['C', 'Am']],
  ['o11', 'Em sol', 'Reconhecer quatro acordes', 'Diferenciar G, Em, C e D7 pelo som.', [teo('monte', { cs: ['G', 'Em', 'C', 'D7'] }), ouv('qual', 8, { op: ['G', 'Em', 'C', 'D7'] })], ['G', 'Em', 'C', 'D7']],
  ['o12', 'Tirar em sol', 'Tirar uma sequência em sol', 'Descobrir uma sequência que começa em G.', [ouv('casa', 4, { fins: [['G', 'C', 'D7', 'G'], ['G', 'Em', 'C', 'D7']] }), ouv('seq', 4, { op: ['G', 'Em', 'C', 'D7'] })], ['G', 'Em', 'C', 'D7']],
  ['m9', 'Jingle Bells', 'Tocar Jingle Bells', 'Tocar o refrão inteiro, com o D7 no meio.', [lenta('sinos'), tira(MUS.sinos.m, 25, 'Jingle Bells'), mus('sinos')]],
  ['m10', 'Old MacDonald', 'Tocar em sol', 'Tocar uma música em que a casa é o G.', [lenta('sitio'), pulo('G', 'C'), mus('sitio')]],
  ['m11', 'Minueto', 'Tocar um minueto', 'Acompanhar uma dança de 1725 com G, C e D7.', [lenta('minueto'), pulo('C', 'D7'), mus('minueto')]],
  ['m12', 'Amazing Grace', 'Tocar Amazing Grace', 'Tocar uma música lenta em 3 tempos, sem correr.', [mus('graca'), pulo('G', 'Em'), mus('graca', { p: 'd-dudu', n: 'Amazing Grace com valsa cheia' })]],

  /* fase 4: corda por corda */
  ['a13', 'E7', 'Fazer o E7', 'Fazer o E7 e ouvir como ele leva ao Am.', [som('E7'), comp('E7', 'Am', 'O E7 leva ao Am', 'O sol sustenido do E7 sobe para o lá do Am.'), pulo('E7', 'Am'), jam('Am:4 E7:4 Am:4 G:4 Am:4', 'd-d-d-d-', 70)]],
  ['a14', 'Gm', 'Fazer o Gm', 'Mudar o G com um dedo e ganhar um acorde menor.', [som('Gm'), comp('G', 'Gm', 'G e Gm, lado a lado', 'O si desce para si bemol. Uma casa só, e o acorde muda de humor.'), pulo('Gm', 'C7'), jam('F:4 Gm:4 C7:4 F:4', 'd-du-udu', 66)]],
  ['a15', 'Bb', 'Fazer o Bb', 'Fazer a primeira pestana curta, com um dedo em duas cordas.', [som('Bb'), comp('Bb', 'F', 'Bb e F', 'O Bb está para o F como o F está para o C.'), pulo('F', 'Bb'), jam('F:4 Bb:4 C7:4 F:4', 'd-d-d-d-', 62)]],
  ['a16', 'F7', 'Fazer um blues', 'Fazer o F7 e tocar os 12 compassos do blues.', [som('F7'), pulo('C7', 'F7'), jam('C7:16 F7:8 C7:8 G7:4 F7:4 C7:8', 'd-d-d-d-', 88, 'Blues de 12 compassos')]],
  ['r13', 'Uma por vez', 'Dedilhar um acorde', 'Tocar as cordas de um acorde, uma de cada vez.', [{ t: 'mao', k: 'puxa' }, ded('C C', [0, 1, 2, 3], 'Dedilhar o C'), ded('Am Am', [0, 1, 2, 3], 'Dedilhar o Am'), ded('C Am F G7', [0, 1, 2, 3], 'Dedilhar 4 acordes')]],
  ['r14', 'Vai e volta', 'Dedilhar indo e voltando', 'Subir e descer pelas cordas sem se perder.', [ded('C C', [1, 2, 3, 2], 'Vai e volta no C'), ded('C Am F G7', [1, 2, 3, 2], 'Vai e volta com 4 acordes')]],
  ['r15', 'Valsa dedilhada', 'Dedilhar em 3 tempos', 'Tocar uma corda em cada tempo da valsa.', [ded('C C G7 C', [1, 2, 3], 'Três cordas por acorde'), ded('Am E7 Am G', [1, 2, 3], 'Valsa em lá menor'), jam('Am:6 E7:6 Am:6', 'd-d-d-', 92, 'A mesma valsa batida')]],
  ['r16', 'Dedilhar e bater', 'Misturar as duas mãos', 'Passar do dedilhado para a batida na mesma aula.', [ded('F Gm C7 F', [0, 1, 2, 3], 'Dedilhar em fá'), jam('F:4 Gm:4 C7:4 F:4', 'd-du-udu', 72, 'Bater em fá'), dorme(4, 8)]],
  ['o13', 'Eco de quatro', 'Repetir quatro notas', 'Guardar quatro notas de ouvido e repetir.', [ouv('eco', 3, { tam: 3 }), ouv('eco', 4, { tam: 4 })]],
  ['o14', 'Final em fá', 'Ouvir o final em fá', 'Perceber o final quando a casa é o F.', [comp('C7', 'F', 'Agora a casa é o F', 'O C7 pede e o F resolve.'), ouv('casa', 6, { fins: [['F', 'Bb', 'C7', 'F'], ['F', 'Gm', 'Bb', 'C7']] })], ['F', 'C7']],
  ['o15', 'Am ou E7', 'Diferenciar Am e E7', 'Ouvir repouso e tensão em um tom menor.', [comp('E7', 'Am', 'Tensão e repouso', 'O E7 pede, o Am resolve.'), ouv('cor', 8, { op: ['Am', 'E7'] })], ['Am', 'E7']],
  ['o16', 'Tirar em fá', 'Tirar uma sequência em fá', 'Descobrir uma sequência que começa em F.', [ouv('qual', 5, { op: ['F', 'Gm', 'Bb', 'C7'] }), ouv('seq', 3, { op: ['F', 'Gm', 'Bb', 'C7'] })], ['F', 'Gm', 'Bb', 'C7']],
  ['m13', 'Noite feliz', 'Tocar Noite feliz', 'Tocar com calma uma música que quase todo mundo conhece.', [lenta('noite'), ded('C G7 C F', [1, 2, 3], 'Noite feliz dedilhada'), mus('noite')]],
  ['m14', 'Despedida', 'Tocar a Valsa da despedida', 'Usar o Bb em uma música de fim de ano.', [lenta('valsaadeus'), pulo('Bb', 'C7'), mus('valsaadeus')]],
  ['m15', 'Ninar', 'Tocar a canção de ninar', 'Tocar baixo e macio, em 3 tempos.', [mus('ninar'), ded('F C7 F Bb', [1, 2, 3], 'Ninar dedilhada'), mus('ninar', { cego: 1 })]],
  ['m16', 'Greensleeves', 'Tocar Greensleeves', 'Tocar uma música inteira em tom menor.', [lenta('verde'), pulo('G', 'Am'), mus('verde')]],

  /* fase 5: mão firme */
  ['a17', 'Bm', 'Fazer o Bm', 'Fazer uma pestana de três cordas.', [som('Bm'), comp('D', 'Bm', 'D e Bm são vizinhos', 'Ré e fá sustenido estão nos dois, como em C e Am.'), pulo('D', 'Bm'), jam('D:4 Bm:4 G:4 A7:4 D:4', 'd-d-d-d-', 62)]],
  ['a18', 'B7', 'Fazer o B7', 'Fazer uma pestana inteira e chegar ao Em.', [som('B7'), comp('B7', 'Em', 'O B7 leva ao Em', 'O ré sustenido do B7 sobe para o mi do Em.'), pulo('B7', 'Em'), jam('Em:4 Am:4 B7:4 Em:4', 'd-d-d-d-', 60)]],
  ['a19', 'Fm', 'Fazer o Fm', 'Abrir a mão e mudar o clima do F com uma nota.', [som('Fm'), comp('F', 'Fm', 'F e Fm, lado a lado', 'O lá desce para lá bemol. Entre o F e o C, o Fm costuma soar nostálgico.'), pulo('F', 'Fm'), jam('C:4 F:4 Fm:4 C:4', 'd-du-udu', 62)]],
  ['a20', 'E', 'Fazer o E', 'Fazer um dos acordes mais apertados do ukulele.', [som('E'), comp('E', 'A', 'O E leva ao A', 'Agora a casa é o A, e o E pede para voltar.'), pulo('A', 'E'), jam('A:4 D:4 E:4 A:4', 'd-d-d-d-', 60)]],
  ['r17', 'Bem devagar', 'Segurar o tempo lento', 'Tocar tão devagar que dá vontade de correr, sem correr.', [jam('D:4 Bm:4 G:4 A7:4', 'd-d-d-d-', 46, 'Bem devagar'), dorme(8, 8, 12), jam('D:4 Bm:4 G:4 A7:4', 'd-du-udu', 52, 'Devagar com volta')]],
  ['r18', 'Bem rápido', 'Tocar rápido e leve', 'Soltar o pulso para a mão não travar.', [jam('C:16', 'dudududu', 88, 'Desce e sobe leve'), jam('C:8 F:8 C:8 G7:8', 'dudududu', 104, 'Rápido com troca')]],
  ['r19', 'Três-três-dois cheio', 'Encher o 3, 3 e 2', 'Acrescentar a volta da mão ao três-três-dois.', [jam('C:16', 'd-ud-ud-', 66, 'Três-três-dois com volta'), teo('grade', { p: 'd-ud-ud-' }), jam('Dm:4 G7:4 C:4 A7:4', 'd-ud-ud-', 78, 'Volta de quatro acordes')]],
  ['r20', 'Quase tudo', 'Deixar só um silêncio', 'Preencher a volta e guardar só o último “e”.', [jam('G:8 D7:8', 'dududud-', 72, 'Um silêncio no fim'), jam('G:4 Em:4 Am:4 D7:4', 'dududud-', 88, 'Com quatro acordes')]],
  ['o17', 'F ou Fm', 'Diferenciar F e Fm', 'Ouvir o mesmo acorde em maior e em menor.', [ouv('cor', 6, { op: ['F', 'Fm'] }), ouv('dif', 6, { op: ['F', 'Fm', 'G', 'Gm', 'A', 'Am'] })], ['F', 'Fm', 'C', 'Am']],
  ['o18', 'Batidas parecidas', 'Separar batidas parecidas', 'Ouvir a diferença entre batidas quase iguais.', [ouv('ritmo', 5, { op: ['d-du-udu', 'd-d-dudu'] }), ouv('ritmo', 5, { op: ['d--ud-du', 'd-ud-ud-'] })], ['C', 'Am']],
  ['o19', 'Só menores', 'Reconhecer acordes menores', 'Diferenciar Am, Dm, Em e Gm pelo som.', [ouv('qual', 8, { op: ['Am', 'Dm', 'Em', 'Gm'] })], ['Am', 'Dm', 'Em', 'Gm']],
  ['o20', 'Eco de cinco', 'Repetir cinco notas', 'Guardar uma frase de cinco notas.', [ouv('eco', 3, { tam: 4 }), ouv('eco', 4, { tam: 5 })]],
  ['m17', 'Novo Mundo', 'Tocar o Largo de Dvořák', 'Tocar uma melodia de orquestra com D, Bm e A7.', [mus('largo'), tira(mel('64:1 67:1 67:1 64:1 62:1 60:1 62:1 64:1 67:1 64:1 62:1'), 11, 'Largo'), mus('largo', { p: 'd-du-udu', n: 'Largo com balanço' })]],
  ['m18', 'Ode em ré', 'Mudar a música de tom', 'Tocar a Ode à alegria em outro tom.', [lenta('odere'), pulo('Bm', 'A7'), mus('odere'), mus('odere', { cego: 1 })]],
  ['m19', 'Rei da montanha', 'Tocar O rei da montanha', 'Começar devagar e acelerar, como na peça original.', [mus('montanha', { bpm: 60, lento: 1 }), pulo('B7', 'Bb'), mus('montanha'), mus('montanha', { bpm: 108, n: 'O rei da montanha correndo' })]],
  ['m20', 'Aura Lee', 'Tocar Aura Lee', 'Tocar uma música com oito acordes diferentes.', [lenta('aura'), pulo('F', 'Fm'), mus('aura')]],

  /* fase 6: seu repertório */
  ['a21', 'C7M', 'Fazer o C7M', 'Fazer o C7M e tocar uma volta macia.', [som('C7M'), comp('C', 'C7M', 'C e C7M, lado a lado', 'O C7M troca um dó por um si. Continua em repouso, com um pouco mais de cor.'), pulo('C7M', 'Am'), jam('C7M:4 Am:4 Dm:4 G7:4 C7M:4', 'd--ud-du', 72)]],
  ['a22', 'Cm', 'Fazer o Cm', 'Juntar três dedos na casa 3 e tocar em dó menor.', [som('Cm'), comp('C', 'Cm', 'C e Cm, lado a lado', 'O mi desce para mi bemol. É a terceira nota que decide entre maior e menor.'), pulo('Cm', 'G7'), jam('Cm:4 Fm:4 G7:4 Cm:4', 'd-d-d-d-', 66)]],
  ['a23', 'Eb', 'Fazer o Eb', 'Fazer o Eb e tocar uma sequência cheia de pestanas.', [som('Eb'), pulo('Eb', 'Bb'), jam('Cm:4 Eb:4 Bb:4 F:4', 'd-du-udu', 66)]],
  ['a24', 'F#m', 'Fazer o F#m', 'Fechar os 24 acordes com uma sequência longa.', [som('F#m'), comp('A', 'F#m', 'A e F#m são vizinhos', 'Você já ouviu essa relação em C e Am, G e Em, D e Bm.'), pulo('A', 'F#m'), jam('D:4 A:4 Bm:4 F#m:4 G:4 D:4 G:4 A7:4 D:4', 'd-d-d-d-', 66, 'Sequência com 6 acordes')]],
  ['r21', 'Duas batidas', 'Trocar de batida', 'Usar uma batida no verso e outra no refrão.', [jam('G:4 Em:4 C:4 D7:4', 'd-d-d-d-', 88, 'Verso'), jam('G:4 Em:4 C:4 D7:4', 'd-du-udu', 88, 'Refrão'), jam('G:4 Em:4 C:4 D7:4', 'dududud-', 88, 'Último refrão')]],
  ['r22', 'Suingue', 'Tocar com suingue', 'Tocar uma batida em que a subida puxa o ritmo.', [jam('C7M:16', 'd-ududu-', 60, 'Suingue devagar'), teo('grade', { p: 'd-ududu-' }), jam('C7M:4 Am:4 Dm:4 G7:4', 'd-ududu-', 76, 'Suingue com 4 acordes')]],
  ['r23', 'Silêncio longo', 'Contar no silêncio', 'Manter o tempo por 16 batidas sem ouvir nada.', [jam('C:32', 'd-------', 80, 'Um golpe por volta'), dorme(8, 12, 16)]],
  ['r24', 'Maratona', 'Tocar sem parar', 'Tocar por mais de um minuto sem parar a mão.', [jam('C:8 Am:8 F:8 G7:8 C:8 Am:8 F:8 G7:8 C:8 Am:8 F:8 G7:8 C:8 Am:8 F:8 G7:8', 'd-du-udu', 96, 'Maratona de 32 voltas')]],
  ['o21', 'C ou C7M', 'Ouvir a diferença fina', 'Diferenciar dois acordes que mudam uma nota.', [comp('C', 'C7M', 'Ouça com calma', 'O C7M tem um si no lugar de um dó.'), ouv('cor', 8, { op: ['C', 'C7M'] })], ['C', 'C7M']],
  ['o22', 'Com surpresa', 'Tirar uma sequência com surpresa', 'Achar o Fm escondido no meio dos outros.', [ouv('cor', 4, { op: ['F', 'Fm'] }), ouv('seq', 4, { op: ['C', 'F', 'Fm', 'G7'] })], ['C', 'F', 'Fm', 'G7']],
  ['o23', 'Tudo misturado', 'Misturar tudo de ouvido', 'Responder perguntas diferentes, uma atrás da outra.', [ouv('dif', 4, { op: ['C', 'Cm', 'D', 'Dm', 'G', 'Gm'] }), ouv('metro', 4), ouv('sobe', 4), ouv('ritmo', 4, { op: ['d-du-udu', 'd--d--d-'] })], ['C', 'Am']],
  ['o24', 'Tirar uma música', 'Tirar uma música de ouvido', 'Repetir a frase e depois descobrir os acordes.', [ouv('eco', 3, { tam: 5 }), ouv('seq', 5, { op: ['C', 'Am', 'F', 'G7'] })], ['C', 'Am', 'F', 'G7']],
  ['m21', 'Três seguidas', 'Tocar três músicas seguidas', 'Passar de uma música para outra sem se perder.', [mus('londres'), mus('santos'), mus('susana')]],
  ['m22', 'Só valsas', 'Tocar três valsas', 'Tocar três músicas em 3 tempos.', [mus('bote'), mus('noite'), mus('minueto')]],
  ['m23', 'Sem olhar', 'Tocar de memória', 'Tocar três músicas com os acordes escondidos.', [mus('carneiro', { cego: 1 }), mus('parabens', { cego: 1 }), mus('graca', { cego: 1 })]],
  ['m24', 'Seu show', 'Fazer um show', 'Tocar quatro músicas de épocas diferentes para alguém ouvir.', [mus('verde'), mus('aura'), mus('odere'), mus('santos', { p: 'd-du-udu', n: 'When the Saints com balanço' })]],
];
const usados = s => s.flatMap(x => x.t == 'jam' ? x.q.map(y => y[0]) : x.t == 'pulo' ? [x.a, x.b] : x.t == 'som' ? [x.c] : x.t == 'notas' ? x.l.map(y => y[2]).filter(Boolean) : []);
const PAR = AULAS.map(([id, n, k, o, s, mic]) => ({ id, c: id[0], n, d: k, k, o, s, usa: [...new Set(usados(s))], ...(mic ? { mic } : {}) }));
const FASES = [['Primeiros acordes', 'Iniciante'], ['Novas cores', 'Iniciante'], ['A canção inteira', 'Básico'], ['Corda por corda', 'Básico'], ['Mão firme', 'Intermediário'], ['Seu repertório', 'Intermediário']];
window.PulgaAulas = { F, COR, DICA, MUS, PAR, FASES };
}
