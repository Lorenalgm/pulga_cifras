# Pulga

Cifras de ukulele e violão, com desenhos dos acordes, batida, modo tocar e dedilhado.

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

## Direitos autorais

O projeto não traz letras nem gravações. A letra que a pessoa cola fica só na memória da página e some ao fechar. Projeto de fã, sem ligação com as bandas ou editoras.
