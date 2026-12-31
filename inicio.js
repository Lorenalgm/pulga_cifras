/* Página inicial: demonstrações para tocar ali mesmo, convite e uso como aplicativo. */
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], Ap = window.Aprender, { diag, arrow, au, click } = window.Pulga, R = 'd-du-udu';
/* escuta: a Pulga faz o acorde que ouviu */
const om = $('#om'), mostra = c => { om.acorde = Ap.UKF[c]; $('#oac').textContent = c; $$('.ldp button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c == c)); };
mostra('C'); $('.ldp').onclick = e => { const b = e.target.closest('button'); if (b) { mostra(b.dataset.c); Ap.toca(Ap.F[b.dataset.c]); } };
let ouvindo = false; const diz = t => $('#ouvi').textContent = t, ouve = (k, e) => { if (k != 'acorde') return; const c = Ap.acordeDe(e.v); if (!c) return diz('Não deu para reconhecer. Passe a mão por todas as cordas do acorde.'); if (c == 'solta') return diz('Ouvi as cordas soltas. Agora faça um acorde.'); mostra(c); diz(`Ouvi ${c}.`); om.reagir('comemorando').then(() => om.estado = 'tocando'); };
const para = () => { if (!ouvindo) return; ouvindo = false; Ap.Mic.ouvintes.delete(ouve); Ap.Mic.desliga(); $('#ouve').textContent = 'Usar o microfone'; };
$('#ouve').onclick = async () => { if (ouvindo) { para(); return diz('Microfone desligado.'); } au(); diz('Libere o microfone para a Pulga ouvir.'); if (!await Ap.Mic.liga()) return diz('O microfone não abriu. Escolha um acorde aqui embaixo.'); ouvindo = true; Ap.Mic.ouvintes.add(ouve); $('#ouve').textContent = 'Parar de ouvir'; diz('Pode tocar.'); };
addEventListener('hashchange', para); document.addEventListener('visibilitychange', () => document.hidden && para());
document.addEventListener('click', e => { if (e.target.closest('#naf,.song')) para(); }, true);
/* batida */
let p = [...R], lp = 0; const des = () => $('#ldb').innerHTML = p.map((c, i) => `<button class="${c == '-' ? 'vz' : ''}" data-i="${i}" aria-label="Passo ${i + 1}: ${c == '-' ? 'silêncio' : c == 'd' ? 'para baixo' : 'para cima'}">${arrow(c)}<span>${i % 2 ? 'e' : i / 2 + 1}</span></button>`).join(''); des();
$('#ldb').onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; p[i] = p[i] == '-' ? (i % 2 ? 'u' : 'd') : '-'; des(); $(`#ldb [data-i="${i}"]`).focus(); if (!lp && p[i] != '-') Ap.toca(Ap.F.C, 0, p[i] == 'u'); };
const cala = () => { clearInterval(lp); lp = 0; $('#ldt').textContent = 'Ouvir'; $$('#ldb .at').forEach(x => x.classList.remove('at')); };
$('#ldt').onclick = () => { if (lp) return cala(); const c = au(), z = .3, t0 = c.currentTime + .1; let n = 0; $('#ldt').textContent = 'Parar'; lp = setInterval(() => { if ($('#home').hidden || n > 255) return cala(); while (t0 + n * z < c.currentTime + .12) { const i = n % 8, t = t0 + n * z, a = ['C', 'Am', 'F', 'G7'][(n >> 3) % 4]; if (p[i] != '-') Ap.toca(Ap.F[a], t, p[i] == 'u'); if (i % 2 == 0) click(t, i == 0); setTimeout(() => lp && $$('#ldb button').forEach((x, j) => x.classList.toggle('at', j == i)), (t - c.currentTime) * 1e3); n++; } }, 25); };
/* fases */
$('#ldf').innerHTML = Ap.FASES.map(([n], i) => `<button data-f="${i + 1}">${n}</button>`).join('');
const fase = f => { $$('#ldf button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f == f)); const l = Ap.PAR.filter(x => x.fase == f), ac = l.filter(x => x.c == 'a').flatMap(x => x.s.filter(y => y.t == 'som').map(y => y.c)); $('#ldi').innerHTML = `<div class="ds">${ac.map(c => diag(c, Ap.F[c]).replace('<svg', `<svg style="--c:${Ap.COR[c]}"`)).join('')}</div><div class="lau">${[1, 2, 3, 4].map(q => (f - 1) * 4 + q).map(b => `<div><h3>${Ap.alvo(b)}</h3><ul>${l.filter(x => x.b == b).map(x => `<li><details><summary>${x.c == 'm' && x.mus ? 'Tocar a música' : x.k}</summary><p>${Ap.SOBRE[x.id]}</p></details></li>`).join('')}</ul></div>`).join('')}</div>`; };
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
