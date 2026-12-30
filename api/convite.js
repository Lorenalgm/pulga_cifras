/* Pedido de convite: guarda o e-mail em um armazenamento privado (Vercel Blob).
   Para ver os pedidos: Vercel > Storage > pulga-pedidos-de-convite > pasta "pedidos". Cada e-mail é um arquivo; pedir de novo não duplica. */
import { put } from '@vercel/blob';

const recentes = new Map(); /* freio simples contra repetição, por endereço de rede e só na memória */
export async function POST(req) {
  const nao = (s, e) => Response.json({ erro: e }, { status: s });
  const origem = req.headers.get('origin'), host = req.headers.get('host');
  try { if (!origem || new URL(origem).host !== host) return nao(403, 'origem'); } catch { return nao(403, 'origem'); }
  const texto = await req.text(); if (texto.length > 600) return nao(413, 'tamanho');
  let d; try { d = JSON.parse(texto); } catch { return nao(400, 'formato'); }
  if (d?.site) return Response.json({ ok: true }); /* campo escondido: só robô preenche */
  const email = String(d?.email || '').trim().toLowerCase();
  if (email.length > 120 || !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email) || email.includes('..')) return nao(400, 'email');
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0], agora = Date.now(), v = (recentes.get(ip) || []).filter(t => agora - t < 36e5);
  if (v.length >= 5) return nao(429, 'espere'); v.push(agora); recentes.set(ip, v); if (recentes.size > 5000) recentes.clear();
  try {
    await put(`pedidos/${email}.json`, JSON.stringify({ email, instrumento: d.instrumento === 'violão' ? 'violão' : 'ukulele', pedido: new Date().toISOString() }), { access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true });
    return Response.json({ ok: true });
  } catch (e) { console.error('pedido de convite não guardado:', e?.name); return nao(500, 'guardar'); }
}
