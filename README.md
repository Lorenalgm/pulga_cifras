# Pulga

Cifras de ukulele e violão, com desenhos dos acordes, batida, modo tocar e dedilhado, e uma área para aprender ukulele tocando.

## Rodar

É um site estático, sem build e sem dependências. Abra `index.html` no navegador, ou:

```bash
npx serve .
```

## Publicar na Vercel

Importe o repositório em vercel.com/new. Framework: **Other**. Deixe o comando de build e a pasta de saída vazios.

## Como adicionar uma música

As músicas ficam na lista `SONGS`, em `musicas.js`. Cada parte tem nome, acordes e batida:

```js
['Verso', 'C:4 Am:4|F:4 G:4', 'd-du-udu']
```

- `C:4` é o acorde e quantos tempos ele dura. `|` separa as linhas.
- Na batida, `d` é para baixo, `D` é para baixo forte, `u` é para cima, `x` é toque seco e `-` é silêncio. São 8 ou 16 passos a cada 4 tempos.

## Área de aprender

Fica em `aprender.js` e `aprender.css`, na rota `#aprender`. Cada corda do ukulele é um assunto e cada casa é uma parada.

- São 96 aulas em 6 fases de 16. A fase 1 está em `aprender.js` e as outras em `aulas.js`, com acordes, melodias e textos. O número do id diz a fase e a casa.
- As paradas estão na lista `PAR`. `c` é a corda, `f` é a casa (1 e 2 são a fase 1; 3 e 4, a fase 2), `usa` são os acordes e `o` é o objetivo, `k` é o que a pessoa aprende e `s` são as etapas.
- Tipos de etapa: `som` (um acorde), `jam` (tocar junto), `pulo` (trocas contra o relógio), `dorme` (manter o tempo no silêncio), `ouv` (de ouvido), `notas` (dedilhado ou melodia, uma corda por vez) e `teo` (teoria para mexer).
- O progresso aparece em `#progresso` e fica no `localStorage`, em `pulga-aprender-v1`.
- O microfone só funciona em `https` ou `localhost`. O som nunca é enviado. Ele só é gravado quando a pessoa pede (cartão Antes e depois) e fica no IndexedDB do navegador.

## Acesso antecipado

A primeira aula é aberta. As outras pedem convite, digitado no site ou por link (`?convite=CODIGO`). Quem já tinha progresso continua entrando.

- Para criar: `node novo-convite.mjs 5`. Os códigos aparecem na tela e só o resumo deles vai para `convites.js`. Faça commit desse arquivo.
- Para cancelar um código, apague a linha dele em `convites.js`. Quem já entrou com ele continua dentro.
- O site é estático, então isso controla a entrada, mas não protege o conteúdo de quem lê o código. Para vender um plano, será preciso ter contas em um servidor.

## Aplicativo

`manifest.webmanifest` e `sw.js` deixam instalar o site no celular e abrir sem internet depois da primeira visita. O `sw.js` busca sempre a versão nova primeiro. Arquivo novo na página entra também na lista `BASE`.

## Mascote

`mascote.js` desenha e anima o mascote, sem dependências: `<pulga-mascote estado="oi"></pulga-mascote>`.

- Movimentos: `parado`, `oi`, `falando`, `tocando`, `ouvindo`, `pulando`, `comemorando`, `errou`, `pensando`, `dormindo` e `susto`.
- `el.estado = 'ouvindo'` muda e mantém. `el.reagir('comemorando')` faz uma vez e volta. `el.tocar(bpm, inicio)` segue o pulso da música.
- Em `aprender.js`, `CENA` diz o que ele faz em cada tipo de tela.
- Abaixo de uns 80 px, use a cabeça, em `favicon.svg`.

## Direitos autorais

O projeto não traz letras nem gravações. A letra que a pessoa cola fica só na memória da página e some ao fechar. As músicas são de seus autores e editoras. A área de aprender usa só exercícios próprios e melodias em domínio público.
