/* Cria convites:  node novo-convite.mjs 5
   Mostra os códigos na tela e guarda só o resumo deles em convites.js. Depois, faça commit de convites.js. */
import { createHash, randomInt } from 'node:crypto'; import { readFileSync, writeFileSync } from 'node:fs';
const A = 'ABCDEFGHJKMNPQRSTVWXYZ23456789', q = Math.min(200, +process.argv[2] || 1), arq = new URL('convites.js', import.meta.url), p4 = () => Array.from({ length: 4 }, () => A[randomInt(A.length)]).join('');
let t = readFileSync(arq, 'utf8'); const novos = Array.from({ length: q }, () => `PULGA-${p4()}-${p4()}`);
t = t.replace(/\n\];/, novos.map(c => `\n  '${createHash('sha256').update(c.replace(/-/g, '')).digest('hex').slice(0, 32)}',`).join('') + '\n];'); writeFileSync(arq, t); console.log(novos.map(c => `${c}   https://pulgacifras.vercel.app/?convite=${c}`).join('\n'));
