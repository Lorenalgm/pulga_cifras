/* Mascote do Pulga. Sem dependências.
   <pulga-mascote estado="parado"></pulga-mascote>
   Movimentos: parado, oi, falando, tocando, ouvindo, pulando, comemorando, errou, pensando, dormindo, susto
   Atributos: estado, bpm (só em "tocando"), canhoto, contorno, parada (sem animação), patas (4 ou 6), seguir="nao" (não segue o mouse)
   JS: el.acorde = [0, 0, 0, 3] põe os dedos dele nesse acorde (sol, dó, mi, lá, ou as seis cordas do violão); el.estado = 'tocando'; el.reagir('comemorando') toca uma vez e volta ao estado anterior. */
{
const TAU = Math.PI * 2, sin = x => Math.sin(x * TAU), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, k) => a + (b - a) * k, suave = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const pulso = (t, a, b, r = .08) => suave((t - a) / r) * (1 - suave((t - b) / r));
/* valor de uma linha do tempo: [[tempo, valor], ...] */
const linha = (t, q) => { for (let i = 1; i < q.length; i++) if (t < q[i][0]) return mix(q[i - 1][1], q[i][1], suave((t - q[i - 1][0]) / (q[i][0] - q[i - 1][0]))); return q.at(-1)[1]; };

const COR = { rosa: '#ff3d7f', fundo: '#d11c60', sombra: '#ea2a6d', luz: '#ff86ae', topete: '#8b4fc4', topeteF: '#6a33a0', tinta: '#2b0f38', creme: '#fff3dc', tenis: '#22c3c6', tenisF: '#149ba3', lingua: '#ff8fa8', madeira: '#e67e33', madeiraF: '#b5501e' };

/* Pose de base. be/bd são os bracinhos do meio (só com patas="6"); cho é o chocalho. Mãos, olhos e boca são relativos ao corpo; pés, ao chão. "e" = esquerda de quem olha, "d" = direita. */
const BASE = {
  x: 0, y: 0, r: 0, sx: 1, sy: 1,
  pex: 0, pey: 0, per: 0, pdx: 0, pdy: 0, pdr: 0,
  mex: -128, mey: 28, meb: 12, mer: 196, mea: .75,
  mdx: 128, mdy: 28, mdb: -12, mdr: 164, mda: .75,
  bex: -112, bey: 74, beb: 7, ber: 205, bdx: 112, bdy: 74, bdb: -7, bdr: 155, cho: 0, mdq: 0, troca: 0,
  ltE: .1, ltD: .06, lb: 0, px: 3, py: 1, ps: 1,
  sey: 0, sea: -6, sdy: -5, sda: 10,
  bw: 25, bc: 9, bo: 15, bx: 2, by: 0,
  aE: -24, aD: 20, giro: 0, uke: 0, blush: .5, fx: 0
};
const pisca = (t, em) => pulso(t, em, em + .08, .06);

const ESTADOS = {
  parado: { dur: 4, f(t) { const b = sin(t / 2), k = pisca(t, 1.1) + pisca(t, 3.3), o = pulso(t, 1.9, 3.1, .15);
    return { bey: 74 + 4 * sin(t / 2 + .15), bdy: 74 + 4 * sin(t / 2 + .15), ber: 205 + 8 * sin(t), bdr: 155 - 8 * sin(t), y: 2.5 * b, sy: 1 + .016 * b, sx: 1 - .011 * b, mey: 28 + 3 * b, mdy: 28 + 3 * b, ltE: .1 + k, ltD: .06 + k, px: 3 + 6 * o, py: 1 - 3 * o, r: 1.5 * o, pdr: -14 * Math.max(0, sin(t)) * (t < 2 ? 1 : 0), giro: pulso(t, 2, 2.8, .4) * .5 }; } },
  oi: { dur: 1.6, f(t) { const w = sin(t / .8);
    return { bdx: 116 + 5 * w, bdy: 26, bdb: 8, bdr: 24 + 22 * w, r: -4 + 1.5 * w, y: 3 * sin(t / .8 + .2), mdx: 134 + 9 * w, mdy: -84, mdb: 26, mdr: 6 + 24 * w, mda: 1.1, bw: 30, bc: 5, bo: 30, sey: -7, sdy: -11, ltE: 0, ltD: 0, lb: .12, blush: .8, aE: -30 - 6 * w, aD: 26 - 6 * w }; } },
  falando: { dur: 2.4, f(t) { const m = Math.abs(sin(t * 1.25)) * .65 + Math.abs(sin(t / .8 + .1)) * .35, g = sin(t / 1.2), k = pisca(t, 1.4);
    return { bey: 66 + 9 * g, bdy: 66 - 9 * g, ber: 250, bdr: 110, r: 2 * g, y: 2 * sin(t / .6), bw: 24 - 5 * m, bc: 4, bo: 4 + 28 * m, mex: -128 - 6 * g, mey: 2 - 14 * g, mer: 300, mea: 1, mdx: 128 - 6 * g, mdy: 2 + 14 * g, mdr: 60, mda: 1, ltE: .06 + k, ltD: .03 + k, sey: -4 * m, sdy: -5 - 5 * m }; } },
  tocando: { dur: 0, f(t, o) { const b = t * o.bpm / 60, h = Math.abs(sin(b / 2)), s = sin(b), f = pulso(b % 8, 3.4, 7.2, .4);
    return { bex: -66, bey: 102, beb: 10, ber: 20, bdx: 120 + 3 * s, bdy: 102 - 7 * s, bdb: -9, bdr: 78 - 22 * s, cho: 1, y: 9 * (1 - h), sy: .975 + .03 * h, sx: 1.02 - .025 * h, r: 4 * sin(b / 4), uke: 1, mex: -20 + 4 * s, mey: 62 + 19 * s, meb: 46, mer: 118 + 14 * s, mea: .7,
      mdx: 74, mdy: 56, mdb: -36, mdq: 44, mdr: 0, mda: .5, troca: b / 2, bw: 29, bc: 6, bo: 26 + 5 * s, by: -4, lb: f, ltE: .12 * (1 - f), ltD: .12 * (1 - f), px: -5 + 10 * sin(b / 8), py: 10 * (1 - f),
      sey: -5 * f, sdy: -5 - 5 * f, pdr: -20 * Math.max(0, sin(b + .25)), blush: .8, fx: 1 }; } },
  ouvindo: { dur: 2, f(t) { const n = sin(t);
    return { bdx: 106, bdy: 72, r: 8 + 1.2 * n, x: 5, y: 2.5 * n, mdx: 112, mdy: -48, mdb: 34, mdr: 12, mda: .9, aE: 16 + 5 * n, aD: 44 + 5 * n, px: 13, py: -3, ltE: .24, ltD: .02, sea: 4, sdy: -11, sda: 12, bw: 13, bc: 7, bo: 6, bx: 8, by: 2, fx: 1 }; } },
  pulando: { dur: 1.3, f(t) {
    const y = linha(t, [[0, 0], [.28, 26], [.4, 0], [.68, -128], [.95, 0], [1.05, 20], [1.3, 0]]), q = linha(t, [[0, 0], [.28, -.17], [.42, .17], [.68, .02], [.92, .12], [1.05, -.15], [1.18, .03], [1.3, 0]]);
    const ar = pulso(t, .38, .92, .06), p = ar ? Math.min(0, linha(t, [[.38, 0], [.68, -112], [.95, 0]])) : 0, br = linha(t, [[0, 0], [.28, -.35], [.45, 1], [.85, 1], [1.1, 0], [1.3, 0]]);
    return { bex: -112 - 6 * br, bdx: 112 + 6 * br, bey: 74 - 52 * br, bdy: 74 - 52 * br, beb: 7 - 14 * br, bdb: -7 + 14 * br, ber: 205 + 105 * br, bdr: 155 - 105 * br, y, sy: 1 + q, sx: 1 - q * .8, pey: p, pdy: p, per: 20 * ar, pdr: 20 * ar, pex: -3 * ar, pdx: 3 * ar, mex: -124 - 12 * br, mey: 34 - 118 * br, meb: 16 - 40 * br, mer: 200 + 130 * br, mea: .8 + .3 * Math.max(0, br),
      mdx: 124 + 12 * br, mdy: 34 - 118 * br, mdb: -16 + 40 * br, mdr: 160 - 130 * br, mda: .8 + .3 * Math.max(0, br), bw: 25 + 6 * ar, bc: 7, bo: 15 + 19 * ar, ltE: .1 - .1 * ar + .35 * pulso(t, .1, .3), ltD: .06 - .06 * ar + .35 * pulso(t, .1, .3), py: -6 * ar + 6 * pulso(t, .1, .3), sey: -8 * ar, sdy: -5 - 7 * ar }; } },
  comemorando: { dur: 1.8, f(t) { const c = t % .9 / .9, a = Math.max(0, Math.sin((c - .2) / .8 * Math.PI)), s = c < .2 ? Math.sin(c / .2 * Math.PI) : 0, l = t < .9 ? 1 : -1;
    return { bex: -120, bdx: 120, bey: 12 - 8 * sin(t / .45), bdy: 12 + 8 * sin(t / .45), beb: -9, bdb: 9, ber: 318, bdr: 42, y: -74 * a + 24 * s, sy: 1 + .07 * a - .14 * s, sx: 1 - .05 * a + .11 * s, r: 7 * l * a, pey: -66 * a, pdy: -66 * a, per: 20 * a, pdr: 20 * a, pex: -5 * a, pdx: 5 * a, mex: -126, mey: -88 + 10 * sin(t / .45), meb: -26, mer: 336 + 14 * sin(t / .45), mea: 1.1, mdx: 126, mdy: -88 - 10 * sin(t / .45), mdb: 26, mdr: 24 + 14 * sin(t / .45), mda: 1.1, bw: 33, bc: 4, bo: 38, by: -2, lb: 1, ltE: 0, ltD: 0, sey: -9, sdy: -13, blush: .9, fx: 1 }; } },
  errou: { dur: 3, f(t) { const c = sin(t / .5) * pulso(t, .3, 2.3, .2), b = sin(t / 1.5), k = pisca(t, 2.6);
    return { bex: -106, bdx: 108, bey: 82, bdy: 80, ber: 196 + 8 * b, bdr: 164 - 8 * b, y: 9 + 1.5 * b, sy: .965, sx: 1.02, r: -5, mdx: 80 + 5 * c, mdy: -104, mdb: 62, mdr: -50 + 14 * c, mda: .8, mey: 46, mex: -112, aE: -72 + 4 * b, aD: 66 - 4 * b, ltE: .2 + k, ltD: .16 + k, px: -11, py: 7, sey: -7, sea: -20, sdy: -7, sda: 20, bw: 21, bc: -9, bo: 4, bx: -3, by: 10, blush: 1, pex: 3, pdx: -3, per: 0, pdr: 0, fx: 1 }; } },
  pensando: { dur: 4, f(t) { const b = sin(t / 2), k = pisca(t, 2.9), o = pulso(t, .4, 2.2, .3);
    return { bex: -104, bey: 84, bdx: 106, bdy: 82 + 3 * sin(t), bdr: 160 - 10 * sin(t), r: 5 + 1.5 * b, y: 2 * b, mex: -14, mey: 52 + 2 * sin(t), meb: 60, mer: 24, mea: .5, mdx: 118, mdy: 40, px: mix(-9, 11, o), py: -13, ltE: .04 + k, ltD: .3 + k, sey: -10, sea: -10, sdy: 6, sda: 2, bw: 12, bc: 1, bo: 2, bx: mix(-5, 6, o), by: 3, giro: t / 2, aE: -18 + 7 * sin(t / 2), aD: 26 + 7 * sin(t / 2 + .3), fx: 1 }; } },
  dormindo: { dur: 4, f(t) { const b = sin(t / 4 - .25);
    return { bex: -96, bdx: 100, bey: 88 + 2 * b, bdy: 86 + 2 * b, ber: 188, bdr: 168, y: 24 - 4 * b, sy: .95 + .045 * b, sx: 1.035 - .03 * b, r: -7, pex: -5, pdx: 5, mex: -112, mey: 62, mdx: 112, mdy: 62, mea: .5, mda: .5, aE: -80 + 6 * b, aD: 62 + 6 * b, ltE: 1, ltD: 1, sey: 6, sdy: 4, sea: -8, sda: 8, bw: 9 + 2 * b, bc: 2, bo: 9 + 6 * b, bx: 0, by: 2, blush: .8, fx: 1 }; } },
  susto: { dur: 1.1, f(t) { const a = linha(t, [[0, 0], [.14, 1], [.34, .1], [1.1, 0]]), s = 1 - suave((t - .7) / .4), v = sin(t * 9) * s;
    return { bex: mix(-112, -120, s), bdx: mix(112, 120, s), bey: mix(74, 34, s), bdy: mix(74, 34, s), ber: mix(205, 295, s), bdr: mix(155, 65, s), y: -52 * a, sy: 1 + .13 * s, sx: 1 - .07 * s, pey: -44 * a, pdy: -44 * a, x: 1.6 * v, mex: mix(-124, -132, s), mey: mix(34, -36, s), mer: mix(200, 310, s), mea: 1.1, mdx: mix(124, 132, s), mdy: mix(34, -36, s), mdr: mix(160, 50, s), mda: 1.1, ltE: 0, ltD: 0, ps: 1 - .42 * s, sey: -13 * s, sdy: -5 - 9 * s, bw: mix(25, 12, s), bc: mix(9, -5, s), bo: mix(15, 27, s), by: 2, aE: -24 + 18 * s, aD: 20 - 14 * s }; } }
};

/* onde cada dedo aperta, no braço do ukulele */
const ACORDES = [[[69, 6], [80, -4], [91, 2]], [[64, -3], [78, 6], [94, -4]], [[69, 1], [81, 1], [92, 1]], [[66, 5], [79, -1], [90, -5]]];

let N = 0;
const membro = (ax, ay, bx, by, dobra, queda = 0) => { const dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 1; return `M${ax} ${ay}Q${((ax + bx) / 2 - dy / d * dobra * 1.6).toFixed(1)} ${((ay + by) / 2 + dx / d * dobra * 1.6 + queda).toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`; };
const CORPO = 'M0 108C-62 108-101 76-101 22-101-54-66-102 0-102S101-54 101 22C101 76 62 108 0 108Z';
const OLHO = { E: [-34, -37, 36], D: [37, -42, 32] };
const mao = k => `<g data-k="${k}"><path data-k="${k}f" fill="none" stroke="${COR.fundo}" stroke-width="12.500" stroke-linecap="round"/><circle r="14" fill="${COR.fundo}"/></g>`;
const olho = (k, id) => { const [x, y, r] = OLHO[k]; return `<g transform="translate(${x} ${y})"><circle data-k="ol${k}" r="${r}"/><g clip-path="url(#${id}${k})"><g data-k="pup${k}"><circle r="16.500" fill="${COR.tinta}"/><circle cx="5.500" cy="-6" r="5.500" fill="#fff"/></g><path data-k="lt${k}" fill="${COR.sombra}" stroke="${COR.tinta}" stroke-width="7"/><path data-k="lb${k}" fill="${COR.rosa}" stroke="${COR.tinta}" stroke-width="7"/></g><path data-k="fe${k}" fill="none" stroke="${COR.tinta}" stroke-width="9" stroke-linecap="round"/></g>`; };
const pe = (k, m) => `<g data-k="${k}"><g transform="scale(${m} 1)"><path d="M-15-17H13q3 0 3 4l1 14c15 3 24 8 25 23H-17z" fill="${COR.tenis}"/><path d="M-15-17H-4L-6 24H-17z" fill="${COR.tenisF}"/><path d="M27 8c10 3 15 8 15 17H22c0-7 1-12 5-17z" fill="${COR.creme}"/><path d="M5-7h10M7 1h10" stroke="${COR.creme}" stroke-width="4" stroke-linecap="round"/><rect x="-20" y="19" width="65" height="11" rx="5.500" fill="${COR.creme}"/></g></g>`;
const cravelha = k => `<path data-k="an${k}" fill="none" stroke="${COR.fundo}" stroke-width="10" stroke-linecap="round"/><g data-k="cr${k}"><rect data-k="cb${k}" y="-26" height="28" rx="12" fill="${COR.creme}" stroke="${COR.tinta}" stroke-width="6"/></g>`;

function molde(id) {
  return `<defs><clipPath id="${id}c"><path d="${CORPO}"/></clipPath><clipPath id="${id}b"><path data-k="bocaC"/></clipPath><clipPath id="${id}E"><circle r="${OLHO.E[2] + 1}"/></clipPath><clipPath id="${id}D"><circle r="${OLHO.D[2] + 1}"/></clipPath><filter id="${id}o" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="7"/><feComposite in2="SourceAlpha" operator="over"/><feFlood flood-color="#fff"/><feMorphology in="SourceAlpha" operator="dilate" radius="7" result="g"/><feFlood flood-color="#fff"/><feComposite in2="g" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
<ellipse data-k="chao" cx="200" cy="402" ry="9" fill="${COR.tinta}"/>
<g data-k="fxt"></g>
<g data-k="tudo">
<g id="perna-e"><path data-k="caE" fill="none" stroke="${COR.fundo}" stroke-width="19" stroke-linecap="round"/>${pe('peE', -1)}</g>
<g id="perna-d"><path data-k="caD" fill="none" stroke="${COR.fundo}" stroke-width="19" stroke-linecap="round"/>${pe('peD', 1)}</g>
<g data-k="corpo">
<g id="antenas">${cravelha('E')}${cravelha('D')}</g>
<g id="topete" data-k="topete"><path d="M-26-86C-34-112-24-134 2-142C-4-130-2-124 4-120C10-132 24-138 38-134C28-126 28-116 30-86Z" fill="${COR.topete}"/><path d="M4-120C-2-110-2-98 0-86H30C28-116 28-126 38-134C24-138 10-132 4-120Z" fill="${COR.topeteF}"/></g>
<g id="tronco"><path d="${CORPO}" fill="${COR.rosa}"/><g clip-path="url(#${id}c)"><path d="M96-90C98 10 74 82-24 112H120V-90Z" fill="${COR.sombra}"/><path d="M-83-36Q-76-66-55-80" fill="none" stroke="${COR.luz}" stroke-width="9" stroke-linecap="round"/></g></g>
<g data-k="blush" fill="${COR.fundo}"><ellipse cx="-70" cy="10" rx="13" ry="8.500"/><ellipse cx="72" cy="4" rx="12" ry="8"/></g>
<g id="olhos">${olho('E', id)}${olho('D', id)}<path data-k="soE" d="M-17 5Q0-9 17 5" fill="none" stroke="${COR.tinta}" stroke-width="9" stroke-linecap="round"/><path data-k="soD" d="M-15 5Q0-8 15 5" fill="none" stroke="${COR.tinta}" stroke-width="9" stroke-linecap="round"/></g>
<g data-k="boca"><path data-k="bocaF" fill="${COR.tinta}" stroke="${COR.tinta}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><g clip-path="url(#${id}b)"><ellipse data-k="ling" fill="${COR.lingua}"/><rect data-k="dente" x="-13" width="12" height="13" y="-4" rx="3.500" fill="${COR.creme}"/></g></g>
<g data-k="meio">${["E","D"].map(n => `<path data-k="bi${n}" fill="none" stroke="${COR.fundo}" stroke-width="13" stroke-linecap="round"/><g data-k="bm${n}">${n === "D" ? `<g data-k="cho"><rect x="-13" y="-46" width="26" height="42" rx="13" fill="${COR.tenis}"/><path d="M-13-27H13" stroke="${COR.creme}" stroke-width="7"/></g>` : ""}<path d="M0 0L-10-15M0 0L1-18M0 0L11-14M0 0L${n === "E" ? 14 : -14} 1" fill="none" stroke="${COR.fundo}" stroke-width="9.500" stroke-linecap="round"/><circle r="10.500" fill="${COR.fundo}"/></g>`).join("")}</g>
<g data-k="uke"><path d="M46 0C46 21 32 30 15 30C1 30-5 23-15 23C-27 23-29 39-43 39C-64 39-75 21-75 0S-64-39-43-39C-29-39-27-23-15-23C-5-23 1-30 15-30C32-30 46-21 46 0Z" fill="${COR.madeira}" stroke="${COR.madeiraF}" stroke-width="8" stroke-linejoin="round"/><path d="M102-10Q110-15 116-14H136Q142-14 142-8V8Q142 14 136 14H116Q110 15 102 10Z" fill="${COR.madeiraF}"/><g fill="${COR.creme}" stroke="${COR.tinta}" stroke-width="3"><circle cx="117" cy="-17" r="5"/><circle cx="131" cy="-17" r="5"/><circle cx="117" cy="17" r="5"/><circle cx="131" cy="17" r="5"/></g><rect x="14" y="-10" width="92" height="20" rx="3" fill="${COR.tinta}"/><path d="M36-10V10M50-10V10M63-10V10M75-10V10M86-10V10M96-10V10" stroke="#7d5a8c" stroke-width="2.500"/><circle cx="0" r="14" fill="${COR.tinta}" stroke="${COR.creme}" stroke-width="5"/><rect x="-54" y="-13" width="8" height="26" rx="3" fill="${COR.tinta}"/><path data-k="c4" d="M-50 -6H106M-50 -2H106M-50 2H106M-50 6H106" stroke="${COR.creme}" stroke-width="1.600"/><path data-k="c6" display="none" d="M-50 -7.5H106M-50 -4.5H106M-50 -1.5H106M-50 1.5H106M-50 4.5H106M-50 7.5H106" stroke="${COR.creme}" stroke-width="1.200"/><path data-k="dedos" fill="none" stroke="${COR.fundo}" stroke-width="9" stroke-linecap="round"/><path data-k="pontas" fill="none" stroke="#ffc2dc" stroke-width="5.500" stroke-linecap="round"/></g>
<g id="braco-e"><path data-k="brE" fill="none" stroke="${COR.fundo}" stroke-width="16" stroke-linecap="round"/>${mao('maE')}</g>
<g id="braco-d" data-k="bracoD"><path data-k="brD" fill="none" stroke="${COR.fundo}" stroke-width="16" stroke-linecap="round"/>${mao('maD')}</g>
</g></g><g data-k="fx"></g>`;
}

/* efeitos em volta: usam a cor do texto da página (currentColor) */
const NOTA = 'M0 0V-26L20-31V-6M0-17 20-22';
const EFEITOS = {
  tocando(t, o) { const b = t * o.bpm / 60; return [0, 1, 2].map(i => { const u = (b / 4 + i / 3) % 1, x = 342 + 22 * sin(u * .8 + i / 3) + i * 9, y = 230 - 190 * u; return `<g transform="translate(${x} ${y}) rotate(${12 * sin(u + i / 3)}) scale(${suave(u * 6)})" opacity="${1 - suave((u - .65) / .35)}"><path d="${NOTA}" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><circle cx="-5" r="7" fill="currentColor"/><circle cx="15" cy="-5" r="7" fill="currentColor"/></g>`; }).join(''); },
  ouvindo(t) { return [0, 1, 2].map(i => { const u = (1 - t / 2 + i / 3 + 1) % 1, r = 18 + 54 * u; return `<path d="M${350 + r * .5} ${168 - r * .8}q${r * .55} ${r * .8} 0 ${r * 1.6}" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" opacity="${suave(u * 4) * suave((1 - u) * 4)}"/>`; }).join(''); },
  comemorando(t) { const c = [COR.tenis, COR.creme, 'currentColor', '#ff8a2b', COR.rosa]; return Array.from({ length: 20 }, (_, i) => { const a = i * 2.399, u = (t / 1.8 + i * .137) % 1, x = 200 + Math.cos(a) * (120 + 90 * u) * (.8 + (i % 4) * .12), y = 40 + ((i * 53) % 90) - 90 * Math.sin(u * 2.2) + 330 * u * u; return `<rect x="-6" y="-9" width="12" height="18" rx="${i % 3 ? 3 : 6}" fill="${c[i % 5]}" transform="translate(${x} ${y}) rotate(${i * 40 + 360 * u}) scale(${Math.max(.25, Math.abs(sin(u * 1.5 + i / 7)))} 1)" opacity="${suave(u * 8) * suave((1 - u) * 5)}"/>`; }).join(''); },
  errou(t) { const u = clamp((t - .4) / 1.4); return `<path d="M0-15C9-3 12 2 12 8A12 12 0 0 1-12 8C-12 2-9-3 0-15Z" fill="${COR.tenis}" transform="translate(${88 - 8 * u} ${128 + 60 * u * u}) scale(${suave(u * 5)})" opacity="${1 - suave((u - .75) * 4)}"/>`; },
  pensando(t) { return [0, 1, 2].map(i => `<circle cx="${322 + i * 24}" cy="${112 - i * 22 - 5 * sin(t / 2 - i * .15)}" r="${6 + i * 3}" fill="currentColor" opacity="${pulso(t, .3 + i * .35, 3.3, .25)}"/>`).join(''); },
  dormindo(t) { return [0, 1, 2].map(i => { const u = (t / 4 + i / 3) % 1; return `<path d="M-9-10H9L-9 10H9" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" transform="translate(${268 + 70 * u + 9 * sin(u * 1.5)} ${150 - 130 * u}) scale(${.5 + .9 * u})" opacity="${suave(u * 6) * suave((1 - u) * 4)}"/>`; }).join(''); }
};

const pose = (e, t, o) => { const s = ESTADOS[e] || ESTADOS.parado, d = s.dur || 8 * 60 / o.bpm; return { ...BASE, ...s.f((t % d + d) % d, o) }; };

function desenha(k, p, atraso, e, t, o) {
  const A = (n, at) => { const el = k[n], c = el._a ||= {}; for (const i in at) if (c[i] !== at[i]) el.setAttribute(i, c[i] = at[i]); }; /* só escreve o que mudou */
  const f = x => +x.toFixed(2), cx = 200 + p.x, cy = 210 + p.y;
  /* a base do corpo é o ponto fixo ao esticar e achatar */
  A('corpo', { transform: `translate(${f(cx)} ${f(cy + 108)}) rotate(${f(p.r)}) scale(${f(p.sx * 1000) / 1000} ${f(p.sy * 1000) / 1000}) translate(0 -108)` });
  const rad = p.r * Math.PI / 180;
  for (const [n, m, fx, fy, fr] of [['E', -1, p.pex, p.pey, p.per], ['D', 1, p.pdx, p.pdy, p.pdr]]) {
    /* perna fina e curta, que sai de baixo do corpo e só dobra um pouco */
    const hx = cx + m * 34 * p.sx + Math.sin(rad) * 24, hy = cy + 108 - 22 * p.sy + m * 34 * Math.sin(rad), ax = 200 + m * 46 + fx, ay = 371 + fy, ty = ay - 10;
    const folga = Math.min(9, Math.max(0, 68 - Math.hypot(ax - hx, ty - hy)) * .5);
    A('ca' + n, { d: membro(+f(hx), +f(hy), ax, ty, -m * folga) });
    A('pe' + n, { transform: `translate(${f(ax)} ${f(ay)}) rotate(${f(m * fr)})` });
  }
  const alt = clamp(-Math.min(p.pey, p.pdy) / 130);
  A('chao', { rx: f(mix(92, 54, alt)), opacity: f(mix(.2, .1, alt)), cx: f(200 + p.x) });
  /* antenas: atrasam em relação ao corpo */
  for (const [n, m, ang] of [['E', -1, p.aE], ['D', 1, p.aD]]) {
    const w = clamp(ang + m * atraso.y * .55 + atraso.r * 2.2, -105, 105), q = w * Math.PI / 180, bx = m * 40, by = -88, tx = bx + Math.sin(q) * 54, ty = by - Math.cos(q) * 54;
    A('an' + n, { d: `M${bx} ${by}Q${f(bx + Math.sin(q * .25) * 32)} ${f(by - 32)} ${f(tx)} ${f(ty)}` });
    A('cr' + n, { transform: `translate(${f(tx)} ${f(ty)}) rotate(${f(w * 1.15)})` });
    const l = 42 * Math.max(.42, Math.abs(Math.cos(p.giro * TAU * m))); A('cb' + n, { x: f(-l / 2), width: f(l) });
  }
  A('topete', { transform: `rotate(${f(clamp(atraso.r * 1.6 + atraso.y * .12, -16, 16))} 0 -90)` });
  A('blush', { opacity: f(p.blush * .5) });
  for (const [n, lt] of [['E', p.ltE], ['D', p.ltD]]) {
    const r = OLHO[n][2], pr = r - 17, px = p.px, py = p.py, d = Math.max(1, Math.hypot(px, py) / pr);
    A('pup' + n, { transform: `translate(${f(px / d)} ${f(py / d)}) scale(${f(p.ps)})` });
    const dorme = lt > .96, feliz = p.lb > .9; fecha = dorme || feliz, some = { display: fecha ? 'none' : 'inline' }; A('ol' + n, { fill: COR.creme, ...some }); A('pup' + n, some); A('fe' + n, { d: `M${-r * .66} ${dorme ? 4 : 10}Q0 ${dorme ? 24 : -28} ${r * .66} ${dorme ? 4 : 10}`, display: fecha ? 'inline' : 'none' });
    const y = mix(-r - 6, r * .42, clamp(lt)), c = mix(-6, 20, clamp(lt)); A('lt' + n, { d: `M-60-90V${f(y)}Q0 ${f(y + c)} 60 ${f(y)}V-90Z`, display: fecha || lt < .01 ? 'none' : 'inline' });
    const z = mix(r + 10, -4, clamp(p.lb)); A('lb' + n, { d: `M-60 90V${f(z + 26)}Q0 ${f(z - 26)} 60 ${f(z + 26)}V90Z`, display: fecha || p.lb < .01 ? 'none' : 'inline' });
  }
  A('soE', { transform: `translate(-38 ${f(-84 + p.sey)}) rotate(${f(p.sea)})` }); A('soD', { transform: `translate(39 ${f(-84 + p.sdy)}) rotate(${f(p.sda)})` });
  const b = `M${f(-p.bw)} 0Q0 ${f(p.bc)} ${f(p.bw)} 0C${f(p.bw * .92)} ${f(p.bc * .7 + p.bo * 1.1)} ${f(-p.bw * .92)} ${f(p.bc * .7 + p.bo * 1.1)} ${f(-p.bw)} 0Z`;
  A('boca', { transform: `translate(${f(p.bx)} ${f(16 + p.by)})` }); A('bocaF', { d: b }); A('bocaC', { d: b });
  A('ling', { cx: 3, cy: f(p.bc * .5 + p.bo * .98), rx: f(p.bw * .6), ry: f(Math.max(0, p.bo * .42)) }); A('dente', { opacity: f(clamp((p.bo - 9) / 5)) , y: f(p.bc * .5 - 6) });
  A('meio', { display: o.patas === 6 ? 'inline' : 'none' });
  if (o.patas === 6) for (const [n, m, x, y, d, r] of [['E', -1, p.bex, p.bey, p.beb, p.ber], ['D', 1, p.bdx, p.bdy, p.bdb, p.bdr]]) { A('bi' + n, { d: membro(m * 86, 42, x, y, d) }); A('bm' + n, { transform: `translate(${f(x)} ${f(y)}) rotate(${f(r)})` }); }
  A('cho', { transform: `scale(${f(Math.max(.001, p.cho))})` });
  A('uke', { transform: `translate(-14 66) rotate(${f(-19 + 60 * (1 - p.uke))}) scale(${f(Math.max(.001, p.uke) * 1.04)})`, display: p.uke < .02 ? 'none' : 'inline' });
  /* no ukulele, o braço do acorde passa por trás e só os dedos aparecem sobre as cordas */
  const acorde = p.uke > .5;
  if (k.atras !== acorde) { k.atras = acorde; k.corpo.insertBefore(k.bracoD, acorde ? k.uke : null); k.maDf.setAttribute('display', acorde ? 'none' : 'inline'); }
  const ac = o.acorde, vi = ac?.length === 6;
  if (acorde) { A('c4', { display: vi ? 'none' : 'inline' }); A('c6', { display: vi ? 'inline' : 'none' }); }
  if (acorde && ac) {
    /* um dedo por casa apertada; mais de 4 é pestana, e o dedo 1 atravessa o braço */
    const X = c => [0, 101, 91, 80.5, 69][Math.min(4, c)], Y = s => vi ? s * 3 - 7.5 : s * 4 - 6; let ap = ac.map((c, s) => [c, s]).filter(([c]) => c > 0);
    if (ap.length > 4) { const m = Math.min(...ap.map(([c]) => c)); ap = [ap.find(([c]) => c === m), ...ap.filter(([c]) => c > m)]; }
    const al = ap.map(([c, s]) => [X(c), Y(s)]).sort((a, b) => a[0] - b[0] || a[1] - b[1]), md = al.reduce((a, [x]) => a + x, 0) / (al.length || 1), pe = i => clamp(md - 3, 74, 98) + (i - (al.length - 1) / 2) * 9.5, z = o.quieto ? 1 : .3;
    k.dd = al.map(([x, y], i) => { const a = k.dd?.[i] || [pe(i), 12]; return [mix(a[0], x, z), mix(a[1], y, z)]; });
    A('dedos', { d: k.dd.map(([x, y], i) => `M${f(pe(i))} 19L${f(x)} ${f(y)}`).join('') || 'M0 0' }); A('pontas', { d: k.dd.map(([x, y]) => `M${f(x)} ${f(y)}h.01`).join('') || 'M0 0' });
  }
  else if (acorde) { A('pontas', { d: 'M0 0' }); const c = Math.floor(p.troca) % 4, u = suave((p.troca % 1) * 5), de = ACORDES[(c + 3) % 4], para = ACORDES[c]; A('dedos', { d: para.map(([x, y], i) => `M${70 + i * 11.5} 19L${f(mix(de[i][0], x, u))} ${f(mix(de[i][1], y, u))}`).join('') }); }
  for (const [n, m, x, y, d, r, a] of [['E', -1, p.mex, p.mey, p.meb, p.mer, p.mea], ['D', 1, p.mdx, p.mdy, p.mdb, p.mdr, p.mda]]) {
    A('br' + n, { d: membro(m * 88, -4, x, y, d, m > 0 ? p.mdq : 0) }); A('ma' + n, { transform: `translate(${f(x)} ${f(y)}) rotate(${f(r)})` });
    const g = (w, l) => `M0 0L${f(Math.sin(w) * l)} ${f(-Math.cos(w) * l)}`, ab = .2 + .38 * a; A('ma' + n + 'f', { d: g(-ab, 15 + 9 * a) + g(.06, 17 + 10 * a) + g(ab + .1, 15 + 9 * a) + g(-m * -1.75 * -1, 12 + 9 * a) });
  }
  k.fxt.innerHTML = k.fx.innerHTML = '';
  (e === 'comemorando' ? k.fxt : k.fx).innerHTML = p.fx > .5 && EFEITOS[e] ? EFEITOS[e]((d => (t % d + d) % d)(ESTADOS[e].dur || 8 * 60 / o.bpm), o) : '';
}

const NS = 'http://www.w3.org/2000/svg', CALMOS = new Set(['parado', 'ouvindo', 'pensando', 'dormindo', 'oi', 'falando']);
function cria(id = 'plg' + ++N) { const s = document.createElementNS(NS, 'svg'); s.setAttribute('xmlns', NS); s.setAttribute('viewBox', '0 0 400 420'); s.innerHTML = molde(id); const k = {}; s.querySelectorAll('[data-k]').forEach(e => k[e.dataset.k] = e); k.id = id; return [s, k]; }
/* um quadro exato, para exportar */
function quadro(k, e, t, o = { bpm: 100 }, ajuste) { const p = { ...pose(e, t, o), ...ajuste }, d = ESTADOS[e].dur || 8 * 60 / o.bpm, q = pose(e, (t - .07 + d) % d, o); desenha(k, p, { y: p.y - q.y, r: q.r - p.r }, e, t, o); }

class PulgaMascote extends HTMLElement {
  static observedAttributes = ['estado', 'contorno', 'canhoto', 'parada', 'rotulo'];
  constructor() {
    super(); const r = this.attachShadow({ mode: 'open' }); r.innerHTML = '<style>:host{display:inline-block;width:200px;aspect-ratio:400/420}:host([hidden]){display:none}svg{display:block;width:100%;height:100%;overflow:visible}</style>';
    [this.svg, this.k] = cria(); this.svg.setAttribute('role', 'img'); r.append(this.svg);
    this.e = 'parado'; this.ant = null; this.t0 = this.tr = 0; this.ox = this.oy = 0; this.alvo = [0, 0];
    this.mv = ev => { const b = this.getBoundingClientRect(), x = ev.clientX - b.left - b.width / 2, y = ev.clientY - b.top - b.height * .42, d = Math.hypot(x, y) || 1, g = Math.min(1, d / 160); this.alvo = [x / d * 14 * g * (this.hasAttribute('canhoto') ? -1 : 1), y / d * 14 * g]; };
  }
  get estado() { return this.getAttribute('estado') || 'parado'; }
  set estado(v) { this.setAttribute('estado', v); }
  get bpm() { return clamp(+this.getAttribute('bpm') || 100, 40, 240); }
  set bpm(v) { this.setAttribute('bpm', v); }
  static get estados() { return Object.keys(ESTADOS); }
  connectedCallback() {
    this.calmo = matchMedia('(prefers-reduced-motion:reduce)'); addEventListener('pointermove', this.mv, { passive: true });
    this.io = new IntersectionObserver(([x]) => { this.vis = x.isIntersecting; if (this.vis) this.liga(); }); this.io.observe(this); this.troca(this.estado); this.attributeChangedCallback();
  }
  disconnectedCallback() { this.io.disconnect(); removeEventListener('pointermove', this.mv); cancelAnimationFrame(this.raf); this.raf = 0; }
  attributeChangedCallback(n) {
    if (!this.k) return;
    this.svg.style.transform = this.hasAttribute('canhoto') ? 'scaleX(-1)' : '';
    this.k.tudo.setAttribute('filter', this.hasAttribute('contorno') ? `url(#${this.k.id}o)` : 'none');
    this.svg.setAttribute('aria-label', this.getAttribute('rotulo') || 'Pulga, ' + this.estado);
    if (n === 'estado') { clearTimeout(this.volta); this.troca(this.estado); } else if (n === 'parada') this.liga();
  }
  troca(e) { if (!ESTADOS[e]) e = 'parado'; const a = performance.now() / 1e3; if (e !== this.e) { this.de = this.p; this.tr = a; this.e = e; this.t0 = a; } this.liga(); }
  reagir(e, vezes = 1) { if (!ESTADOS[e]) return Promise.resolve(); clearTimeout(this.volta); if (this.e === e) this.t0 = performance.now() / 1e3; this.troca(e); const d = (ESTADOS[e].dur || 8 * 60 / this.bpm) * vezes; return new Promise(ok => this.volta = setTimeout(() => { this.troca(this.estado); ok(); }, d * 1e3)); }
  /* toca no tempo da música: inicio é o momento do tempo zero, em segundos de performance.now() */
  tocar(bpm, inicio) { this.bpm = bpm; this.estado = 'tocando'; if (inicio != null) this.t0 = inicio; }
  liga() { if (!this.raf && this.isConnected) this.raf = requestAnimationFrame(() => this.passo()); }
  passo() {
    this.raf = 0; const quieto = this.calmo.matches || this.hasAttribute('parada'), a = performance.now() / 1e3;
    /* movimentos calmos ficam iguais a 24 quadros por segundo e gastam bem menos bateria */
    if (!quieto && CALMOS.has(this.e) && a - this.tr > .4 && a - (this.ua || 0) < 1 / 26 || this.e === 'tocando' && !quieto && a - this.tr > .4 && a - (this.ua || 0) < 1 / 32) return this.vis !== false && this.liga(); this.ua = a; const o = { bpm: this.bpm, patas: +this.getAttribute('patas') || 4, acorde: this.acorde, quieto }; let t = quieto ? .5 : a - this.t0;
    let p = pose(this.e, t, o);
    if (this.e === 'parado' && this.getAttribute('seguir') !== 'nao' && !quieto) { this.ox += (this.alvo[0] - this.ox) * .14; this.oy += (this.alvo[1] - this.oy) * .14; const g = clamp(Math.hypot(...this.alvo) / 6); p.px = mix(p.px, this.ox, g); p.py = mix(p.py, this.oy, g); p.r += this.ox * .14; }
    const u = (a - this.tr) / .32; if (!quieto && this.de && u < 1) { const c = u - 1, s = 1 + 2.4 * c * c * c + 1.4 * c * c; for (const i in p) if (i !== 'troca') p[i] = mix(this.de[i], p[i], i === 'uke' || i[0] === 'l' ? suave(u) : s); }
    const v = this.p && !quieto ? { y: clamp((p.y - this.p.y) * 4, -60, 60), r: clamp((this.p.r - p.r) * 4, -12, 12) } : { y: 0, r: 0 };
    this.at = this.at || { y: 0, r: 0 }; this.at.y += (v.y - this.at.y) * .3; this.at.r += (v.r - this.at.r) * .3;
    desenha(this.k, p, quieto ? { y: 0, r: 0 } : this.at, this.e, t, o); this.p = p;
    if (!quieto && this.vis !== false) this.liga();
  }
}
if (!customElements.get('pulga-mascote')) customElements.define('pulga-mascote', PulgaMascote);
window.MascotePulga = { estados: Object.fromEntries(Object.entries(ESTADOS).map(([k, v]) => [k, v.dur])), cria, quadro };
}
