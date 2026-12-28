<p align="center"><img src="docs/marca/logo.svg" width="96" alt="Logo: um guarda-chuva cujo cabo é uma bengala"></p>
<h1 align="center">Proteja seu Idoso</h1>
<p align="center">Guia contra golpes para quem tem mais de 60 anos e para a família, com letra grande e linguagem simples.</p>
<p align="center"><a href="https://idoso.ltdestacio.com.br">idoso.ltdestacio.com.br</a></p>

## O que tem

| Parte | Conteúdo |
|---|---|
| `/golpes` | 16 golpes, cada um com exemplo de tela, sinais, o que responder e o que fazer |
| `/ataques` | 9 ataques na internet, explicados com comparações do dia a dia |
| `/previna-se` | 6 guias: WhatsApp, INSS, Pix, CPF, celular e senhas |
| `/cai-num-golpe` | O que fazer, em ordem |
| `/familia`, `/direitos`, `/telefones` | Conversa em casa, leis e contatos oficiais |
| `/teste`, `/glossario`, `/cartaz` | Oito situações, palavras difíceis e uma folha para imprimir |
| `/legal` | Nove documentos |

Três tamanhos de letra, leitura em voz alta, sem cookies, sem cadastro e sem banco de dados.

## Rodar

```bash
npm install
npm run dev
```

## Onde mexer

- Golpes: `lib/golpes.ts`. Ataques: `lib/ataques.ts`. Telefones, leis, guias e equipe: `lib/conteudo.ts`.
- Mudou uma lei, um prazo ou um telefone: troque o texto, a fonte ao lado e a data em `/legal/fontes` e no rodapé.
- As telas de golpe são desenhos em CSS (`components/arte.tsx`), com nomes e valores inventados.

## Publicar

Projeto `proteja-seu-idoso` na Vercel, time `ssistemas`, pela linha de comando. O envio ao GitHub não publica.

## Autores

Ver [AUTORES.md](AUTORES.md). Projeto de extensão do Laboratório de Transformação Digital da Estácio Florianópolis.
