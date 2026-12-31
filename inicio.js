/* Página inicial: o número da Pulga no topo, a aula demonstrada, o método, o hábito, o convite e o uso como aplicativo. */
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], Ap = window.Aprender, { diag, arrow, au } = window.Pulga, R = 'd-du-udu';
const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches, inst = () => document.body.classList.contains('vio') ? 'violão' : 'ukulele', vivo = el => !$('#home').hidden && !document.hidden && (r => r.bottom > 0 && r.top < innerHeight)(el.getBoundingClientRect());
const pulgo = '<img class="pg" src="favicon.svg" alt="">', pads = (l = R) => [...l].map((c, i) => `<span class="${c == '-' ? 'vz' : ''}">${arrow(c)}<b>${i % 2 ? 'e' : i / 2 + 1}</b></span>`).join('');
$$('[data-vai]').forEach(b => b.onclick = () => $('#' + b.dataset.vai).scrollIntoView({ behavior: calmo() ? 'auto' : 'smooth' }));

/* ---------- topo: a tecla do título liga o som e começa o número da Pulga ---------- */
const hm = $('#hm'), cen = $('.cenario'), tecla = $('#tecla'), mudo = $('#mudo'), fala = $('#fala'), { cordas } = window.Pulga; let som = false, sv = 0, sq = 0, ft = 0;
const pesa = k => { const r = cen.getBoundingClientRect(), h = hm.getBoundingClientRect(); if (r.width) cordas.peso((h.left + h.width / 2 - r.left) / r.width * 1200, k); };
pesa(1); new ResizeObserver(() => pesa(1)).observe(cen);
const diz = (t, ms) => { clearTimeout(ft); fala.hidden = !t; if (t) fala.textContent = t; if (ms) ft = setTimeout(() => fala.hidden = true, ms); };
document.addEventListener('pulga-muda', () => { if (som) return; diz('Clique em Ouvir para ligar o som', 3500); if (!calmo()) tecla.animate([{ transform: 'none' }, { transform: 'scale(1.12) rotate(-3deg)' }, { transform: 'scale(1.12) rotate(3deg)' }, { transform: 'none' }], 420); });
/* a tecla se quebra em pedaços */
const quebra = () => { if (calmo()) return; const r = tecla.getBoundingClientRect(), c = $('#hero').getBoundingClientRect(); for (let i = 0; i < 16; i++) { const e = document.createElement('i'), a = i * 2.4, d = 90 + i * 37 % 150, z = 12 + i * 7 % 20; e.className = 'caco'; e.style.cssText = `left:${r.left - c.left + r.width * (.15 + i * .29 % .7)}px;top:${r.top - c.top + r.height * (.15 + i * .37 % .7)}px;width:${z}px;height:${z}px;background:${['#2b0f38', '#2b0f38', '#ff3d7f', '#fff'][i % 4]};clip-path:polygon(${i % 2 ? '10% 0,100% 30%,70% 100%,0 70%' : '0 10%,90% 0,100% 80%,30% 100%'})`; $('#hero').append(e); const x = Math.cos(a) * d, y = Math.sin(a) * d * .7; e.animate([{ transform: 'none' }, { transform: `translate(${x}px,${y - 60}px) rotate(${i * 50}deg)`, offset: .45, easing: 'ease-in' }, { transform: `translate(${x * 1.3}px,${y + 260}px) rotate(${i * 110}deg)`, opacity: 0 }], { duration: 1000, easing: 'ease-out' }).onfinish = () => e.remove(); } };
const nota = (m, t, v, d) => { const c = au(), n = c.createBufferSource(), g = c.createGain(); n.buffer = window.Pulga.buf(m); g.gain.value = v; n.connect(g).connect(window.Pulga.out); n.start(t); g.gain.setTargetAtTime(0, t + d, .05); fontes.push(n); }; let fontes = [];
/* quatro cartões, um por assunto, que entram no compasso deles */
const cartoes = { a: ['Acordes', () => `<div class="ca">${diag('C', Ap.F.C)}</div>`], r: ['Ritmo', () => `<div class="cr">${pads('d-d-d-d-').replace(/<span class="vz">.*?<\/span>/g, '')}</div>`], o: ['Ouvido', () => '<div class="co"><b>C</b><b>G7</b></div>'], m: ['Músicas', () => '<div class="cm">Ode à alegria<i><u></u></i></div>'] };
$('#show').innerHTML = Object.entries(cartoes).map(([k, [n]]) => `<div class="cart c-${k}"><strong>${n}</strong><div></div></div>`).join('');
const preenche = () => Object.entries(cartoes).forEach(([k, [, h]]) => $(`.c-${k} div`).innerHTML = h()); preenche(); document.addEventListener('pulga-ins', preenche);
const paraShow = () => { cancelAnimationFrame(sq); clearInterval(sv); fontes.forEach(n => { try { n.stop(); } catch {} }); fontes = []; Ap.cala?.(); if (hm.dataset.show) { delete hm.dataset.show; hm.acorde = null; hm.estado = 'parado'; } };
async function show() {
  paraShow(); const c = au(); await c.resume(); som = true; window.Pulga.out.gain.value = .55; mudo.hidden = false; mudo.textContent = 'Desligar som'; mudo.setAttribute('aria-pressed', false); quebra(); tecla.classList.add('foi'); diz('');
  const z = .6, S = [['C', 4], ['G7', 4], ['C', 4], ['G7', 2], ['C', 2]], ac = b => { let n = 0; for (const [k, d] of S) if (b < (n += d)) return k; return 'C'; };
  /* segunda frase da melodia, que termina em C */
  const mel = Ap.MUS.ode.m.slice(15), t0 = c.currentTime + 1.1, p0 = performance.now() / 1e3 + 1.1; let bt = 0, mi = 0, mt = 0, vis = -1;
  [60, 62, 64, 65, 67, 72, 74, 76, 77, 79].forEach(window.Pulga.buf);
  $$('.cart').forEach(e => e.classList.remove('on', 'at')); $$('.co b').forEach(e => e.className = ''); hm.dataset.show = 1; hm.estado = 'pulando'; pesa(0); setTimeout(() => { if (hm.dataset.show) { pesa(1); cordas.treme(); } }, 950);
  sv = setInterval(() => { const h = c.currentTime + .15; while (bt < 16 && t0 + bt * z < h) { Ap.toca(Ap.F[ac(bt)], t0 + bt * z, false, .75); bt++; } while (mi < mel.length && t0 + mt * z < h) { nota(mel[mi][0] + 12, t0 + mt * z, .5, mel[mi][1] * z * .95); mt += mel[mi++][1]; } }, 25);
  const liga = k => { $$('.cart').forEach(e => e.classList.toggle('at', e.classList.contains('c-' + k))); $('.c-' + k).classList.add('on'); };
  const passo = () => {
    if ($('#home').hidden) return paraShow(); const b = (c.currentTime - (c.outputLatency || 0) - t0) / z, n = Math.floor(b); $('.cm u').style.transform = `scaleX(${Math.max(0, Math.min(1, b / 16))})`;
    if (n != vis && n >= 0) { vis = n; if (n < 16) {
      if (!n) hm.tocar(100, p0); const k = ac(n); hm.acorde = Ap.UKF[k]; cordas.acorde(k); cordas.treme(); $('.ca').innerHTML = diag(k, Ap.F[k]); $$('.cr span').forEach((e, i) => e.classList.toggle('at', i == n % 4)); if (n % 4 == 0) liga('arom'[n / 4]);
      if (n == 9) $$('.co b')[0].className = 'ok'; } else { paraShow(); $$('.cart').forEach(e => e.classList.remove('at')); hm.reagir('comemorando', 2); diz('Sua vez: passe o dedo nas cordas', 6000); tecla.classList.remove('foi'); tecla.lastElementChild.lastElementChild.textContent = 'De novo'; return; } }
    sq = requestAnimationFrame(passo); }; passo();
}
tecla.onclick = show;
mudo.onclick = () => { som = !som; window.Pulga.out.gain.value = som ? .55 : 0; mudo.textContent = som ? 'Desligar som' : 'Ligar som'; mudo.setAttribute('aria-pressed', !som); };
/* fora do início o som volta ao normal: o mudo daqui não pode calar aulas e cifras */
addEventListener('hashchange', () => { if (!$('#home').hidden) return; paraShow(); tecla.classList.remove('foi'); if (window.Pulga.ctx) window.Pulga.out.gain.value = .55; if (!mudo.hidden) { som = true; mudo.textContent = 'Desligar som'; } });
addEventListener('keydown', e => { if (e.code == 'Space' && !e.repeat && !$('#home').hidden && scrollY < 80 && !hm.dataset.show && (document.activeElement == document.body || !document.activeElement)) { e.preventDefault(); show(); } });
$('#uke').addEventListener('pointerdown', () => { if (hm.dataset.show) { paraShow(); tecla.classList.remove('foi'); } if (mudo.hidden) { som = true; mudo.hidden = false; } diz(''); });

/* ---------- uma aula em quatro telas, sem som e sozinha ---------- */
const bolas = l => l.map(([n, d]) => `<i class="${d ? 'dif' : ''}">${n}</i>`).join(''), sem = n => ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((d, i) => `<span class="${i < n ? 'on' : ''}">${d}</span>`).join('');
const AULA = [
  ['Você monta o acorde', 'O desenho mostra onde vai cada dedo. A Pulga diz se soou limpo.', 'ouvindo', () => `<h4>Faça o Am</h4><div class="t1">${diag('Am', Ap.F.Am)}<div class="tq"><i></i><i></i><i></i><i></i></div></div><p>Toque quatro vezes</p>`, (e, n) => { e.querySelectorAll('.tq i').forEach((x, i) => x.classList.toggle('on', i < n - 1)); e.querySelector('p').textContent = ['Toque quatro vezes', 'Pode tocar', 'Soou', 'De novo', 'Mais uma', 'Limpo'][Math.min(5, n)]; if (n == 5) return 'comemorando'; }],
  ['Toca junto, no ritmo', 'Cada golpe acende na hora: no tempo, cedo ou tarde.', 'tocando', () => `<h4>C e Am no tempo</h4><strong class="tac">C</strong><div class="t2"><em>${pulgo}</em>${pads('d-d-d-d-').replace(/<span class="vz">.*?<\/span>/g, '')}</div><p>&nbsp;</p>`, (e, n) => { const i = n % 4, l = e.querySelectorAll('.t2 span'); if (!i) l.forEach(x => x.className = ''); l.forEach((x, j) => x.classList.toggle('at', j == i)); if (i || n > 3) { const a = l[(i + 3) % 4]; if (i) a.classList.add(n == 6 ? 'tarde' : 'ok'); e.querySelector('p').textContent = n == 6 ? 'Tarde' : 'Isso'; } e.querySelector('em').style.left = 12.5 + 25 * i + '%'; const g = e.querySelector('.tac'); g.textContent = n % 8 < 4 ? 'C' : 'Am'; g.style.background = Ap.COR[g.textContent]; }],
  ['Entende o que acabou de tocar', 'A teoria vem do som: aqui, por que o Am soa mais triste que o C.', 'falando', () => `<h4>O que muda entre eles?</h4><div class="t3"><div><b>C</b>${bolas([['dó'], ['mi'], ['sol', 1]])}</div><div><b>Am</b>${bolas([['dó'], ['mi'], ['lá', 1]])}</div></div><p>Duas notas são iguais</p>`, (e, n) => { e.classList.toggle('vejo', n > 3); if (n == 4) e.querySelector('p').textContent = 'Só uma nota muda'; }],
  ['Volta amanhã', 'O dia fica marcado, e o site já deixa a próxima aula pronta.', 'comemorando', () => `<h4>Aula feita</h4><div class="t4">${sem(3)}</div><p>3 dias seguidos</p>`, (e, n) => { if (n == 2) { e.querySelector('.t4').innerHTML = sem(4); e.querySelector('p').textContent = '4 dias seguidos'; } }],
];
$('#pas').innerHTML = AULA.map(([t, d], i) => `<li><button data-i="${i}"><b>${i + 1}</b><span><strong>${t}</strong><small>${d}</small></span></button></li>`).join('');
$('#tela').innerHTML = '<div class="bar"><i></i><i></i><i></i><i></i></div><div class="tc"></div><pulga-mascote estado="ouvindo" seguir="nao" bpm="100"></pulga-mascote>';
const tl = $('#tela .tc'), tp = $('#tela pulga-mascote'); let ai = 0, an = 0, auto = !calmo();
const abre = i => { ai = i; an = 0; const [, , e, h] = AULA[i]; tl.className = 'tc'; tl.innerHTML = h(); tp.acorde = null; tp.estado = e; $$('#pas button').forEach((b, j) => b.setAttribute('aria-pressed', j == i)); $$('#tela .bar i').forEach((b, j) => b.className = j < i ? 'on' : j == i ? 'at' : ''); if (calmo()) for (let n = 1; n < 8; n++) AULA[i][4](tl, n); };
abre(0); const botaoP = () => $('#pausa').textContent = auto ? 'Pausar demonstração' : 'Continuar demonstração'; botaoP();
$('#pas').onclick = e => { const b = e.target.closest('button'); if (b) { auto = false; botaoP(); abre(+b.dataset.i); } }; $('#pausa').onclick = () => { auto = !auto; botaoP(); };
setInterval(() => { if (calmo() || !vivo($('#tela'))) return; an++; if (an > 9) { if (auto) return abre((ai + 1) % 4); return abre(ai); } const r = AULA[ai][4](tl, an); if (r) tp.reagir(r); if (ai == 1) tp.acorde = Ap.UKF[an % 8 < 4 ? 'C' : 'Am']; }, 600);

/* ---------- método: quatro assuntos, o que se toca e a teoria de cada um ---------- */
const MET = [
  ['Acordes', '#ffc629', 'Montar cada acorde e trocar de um para outro sem parar a mão.', 'Quais notas formam um acorde e o que deixa ele alegre ou triste.', () => `<div class="d1"><div>${diag('C', Ap.F.C)}</div><em>${pulgo}</em><div>${diag('Am', Ap.F.Am)}</div></div>`, (e, n) => { const v = n >> 1 & 1; e.firstChild.classList.toggle('v', v); [...e.firstChild.children].filter(x => x.tagName == 'DIV').forEach((x, i) => x.classList.toggle('at', i == v)); }],
  ['Ritmo', '#ff9cc6', 'Segurar o pulso, usar pausas e tocar batidas completas.', 'Como contar o compasso e por que a mão desce no número e sobe no “e”.', () => `<div class="d2">${pads()}</div>`, (e, n) => e.querySelectorAll('span').forEach((x, i) => x.classList.toggle('at', i == n % 8))],
  ['Ouvido', '#9cc4ff', 'Reconhecer acordes, cordas e sequências só pelo som.', 'Por que algumas sequências soam terminadas e outras pedem mais um acorde.', () => `<div class="d3"><div class="on">${'<i></i>'.repeat(9)}</div><b>C</b><b>Am</b></div>`, (e, n) => { const f = n % 8, b = e.querySelectorAll('b'); e.querySelector('div').classList.toggle('on', f < 4); b.forEach((x, i) => x.className = f > 4 && i == (n >> 3 & 1) ? 'ok' : ''); }],
  ['Músicas', '#b5e66b', 'Juntar tudo em músicas inteiras, devagar e depois na velocidade certa.', 'Como os acordes de uma música combinam entre si.', () => `<div class="d4"><div>${['C', 'F', 'C', 'G7', 'C', 'F', 'C', 'G7', 'C', 'F', 'C', 'G7'].map(c => `<i style="background:${Ap.COR[c]}">${c}</i>`).join('')}</div><u></u></div>`, (e, n) => { const f = e.querySelector('.d4>div'), k = n % 16; f.style.transition = k ? '' : 'none'; f.style.transform = `translateX(${-k * 33}px)`; f.querySelectorAll('i').forEach((x, i) => x.classList.toggle('at', i == k >> 2)); }],
];
const pintaM = () => $('#mets').innerHTML = MET.map(([n, c, t, q, h]) => `<div class="met" style="--c:${c}"><div class="w"><h3>${n}</h3><div><p>${t}</p><p class="te"><b>Teoria</b> ${q}</p></div><div class="dm" aria-hidden="true">${h()}</div></div></div>`).join(''); pintaM(); document.addEventListener('pulga-ins', pintaM);
let mn = 0; const andaM = () => $$('.dm').forEach((e, i) => MET[i][5](e, mn)); andaM(); setInterval(() => { if (calmo() || !vivo($('#mets'))) return; mn++; andaM(); }, 420);

/* ---------- hábito: a Pulga pula de um dia para o outro ---------- */
$('#dias').innerHTML = `<em>${pulgo}</em>` + ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map(d => `<span><i>${arrow('d')}</i>${d}</span>`).join('');
const pd = $('#dias em'); let dn = calmo() ? 5 : -1; const anda = () => { $$('#dias span').forEach((e, i) => { e.className = i <= dn && i != 5 ? 'on' : i == 5 && dn >= 5 ? 'desc' : ''; e.querySelector('i').innerHTML = i == 5 && dn >= 5 ? '<small>folga</small>' : arrow('d'); }); pd.style.left = (Math.max(0, dn) + .5) / 7 * 100 + '%'; if (!calmo() && dn >= 0) pd.firstChild.animate([{ transform: 'none' }, { transform: 'translateY(-34px) rotate(8deg)' }, { transform: 'none' }], { duration: 380, easing: 'ease-out' }); };
anda(); setInterval(() => { if (calmo() || !vivo($('#dias'))) return; dn = dn > 7 ? -1 : dn + 1; if (dn < 7) anda(); }, 750);
/* fases */
$('#ldf').innerHTML = Ap.FASES.map(([n], i) => `<button data-f="${i + 1}">${n}</button>`).join('');
const fase = f => { $$('#ldf button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f == f)); const l = Ap.PAR.filter(x => x.fase == f), ac = l.filter(x => x.c == 'a').flatMap(x => x.s.filter(y => y.t == 'som').map(y => y.c)); $('#ldi').innerHTML = `<div class="ds">${ac.map(c => diag(c, Ap.F[c]).replace('<svg', `<svg style="--c:${Ap.COR[c]}"`)).join('')}</div><div class="lau">${[['a', 'Acordes'], ['r', 'Ritmo'], ['o', 'Ouvido'], ['m', 'Músicas']].map(([k, n]) => `<div><h3>${n}</h3><ul>${l.filter(x => x.c == k).map(x => `<li><details><summary>${x.k}</summary><p>${Ap.SOBRE[x.id]}</p></details></li>`).join('')}</ul></div>`).join('')}</div>`; };
$('#ldf').onclick = e => { const b = e.target.closest('button'); if (b) fase(+b.dataset.f); }; fase(1);
/* antes e depois: exemplo tocado pelo site, com e sem tropeços */
let tm = []; $('.lda').onclick = e => { const b = e.target.closest('button'); if (!b) return; tm.forEach(clearTimeout); $$('.lda .on').forEach(x => x.classList.remove('on')); b.classList.add('on'); const c = au(), bom = b.dataset.t == '1', at = [0, .16, -.05, .22, .5, .1, .3, .05]; let t = c.currentTime + .1; const t0 = t; for (let i = 0; i < 8; i++) { const a = i % 8 < 4 ? 'C' : 'Am'; if (bom) { Ap.toca(Ap.F[a], t + i * .6, false, .9); if (i % 2) Ap.toca(Ap.F[a], t + i * .6 + .3, true, .7); } else Ap.toca(i == 4 ? [2, 0, 0, 3] : Ap.F[a], t + i * .75 + at[i], false, .5 + (i % 3) * .2); } tm = [setTimeout(() => b.classList.remove('on'), 6200)]; };
/* convite, também por link: ?convite=CODIGO */
$('#cvpd').innerHTML = Ap.formPede('Peça o seu com o e-mail');
/* o nome do instrumento acompanha a escolha do topo */
const instr = () => { $$('[data-inst]').forEach(e => e.textContent = document.body.classList.contains('vio') ? 'violão' : 'ukulele'); fase(+($('#ldf [aria-pressed=true]')?.dataset.f || 1)); }; document.addEventListener('pulga-ins', instr); instr();
const cf = $('#cvh'), pronto = () => { $('#cvpd').remove(); $('#convite h2').textContent = 'Você já tem acesso'; $('#convite p').textContent = 'As 96 aulas estão liberadas neste navegador.'; const ir = $('#ir'); ir.href = '#aprender'; ir.textContent = Ap.nf ? 'Continuar minhas aulas' : 'Fazer a primeira aula'; cf.innerHTML = '<div class="fx"><a class="b go" href="#aprender">Ir para as aulas</a></div>'; };
if (Ap.conv) pronto();
cf.onsubmit = async e => { e.preventDefault(); const d = cf.querySelector('.ldr'); if (await Ap.entra(e.target.c.value)) pronto(); else d.textContent = 'Esse código não existe. Confira as letras e tente de novo.'; };
const u = new URL(location.href), cod = u.searchParams.get('convite'); if (cod) Ap.entra(cod).then(ok => { u.searchParams.delete('convite'); history.replaceState(null, '', u); if (ok) { pronto(); location.hash = '#aprender'; } else { cf.querySelector('.ldr').textContent = 'O código deste link não existe. Peça outro para quem enviou.'; $('#convite').scrollIntoView(); } });
/* aplicativo: abre sem internet depois da primeira visita */
if ('serviceWorker' in navigator && location.protocol == 'https:' && self == top) navigator.serviceWorker.register('sw.js').catch(() => {});
}
