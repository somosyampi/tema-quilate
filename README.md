# Quilate

Tema de semijoias, joias e acessórios da vitrine nova da Yampi: um porta-joias de luxo acessível, com a
foto em primeiro plano, filetes dourados, muito respiro e a confiança perto do botão de compra.

## Usar numa loja

Instale o Quilate pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de
código do painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título do banner"
```

## O que o tema traz

- **Página inicial:** banner numa moldura com filete, vantagens com as parcelas e o Pix da loja, compre por
  peça (brinco, colar, anel, pulseira), vitrine de coleção com abas, compre por ocasião, presentes por
  faixa de preço, selo de garantia, depoimentos com foto e cuidados com a semijoia.
- **Produto:** fotos com lupa e miniaturas à direita, embaixo ou em grade; a compra num cartão com as
  garantias perto do botão; preço no Pix, parcelas, cashback, desconto por quantidade e pelo valor da
  compra; a ficha "Detalhes da peça"; monte seu conjunto (kits e compre junto); guia de aros; avaliações
  com o resumo das notas; e a barra de compra fixa ao rolar.
- **Landing pages:** o kit de conversão com o desenho do tema e as seções próprias que valem nela: selo de
  garantia, embalagem para presente, comparativo "semijoia premium x bijuteria comum", depoimentos com
  foto, guia de tamanhos, cuidados e barra de compra fixa.
- **Estilos para escolher:** cabeçalho em coluna lateral, com o logo entre filetes ou numa barra fina;
  sacola em gaveta, janela ou sob o ícone; rodapé em colunas, centralizado ou com monograma; card em
  moldura, estojo ou editorial; produto com a compra em cartão, em vitrine central ou em duas metades;
  filtros na gaveta, na lateral ou no topo; banner em arco, foto inteira ou dividido; molduras em arco,
  lapidadas ou retas; e o estilo das seções da landing page.
- **Presets:** Marfim (o padrão), Esmeralda e Ônix, cada um com as cores, as fontes e os estilos de um tema
  completo.

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o catálogo.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
  As do kit da landing page (`kit-*`) levam só o `index.tsx`, porque o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS, as fontes, os ícones e as
  miniaturas do editor.

O build é o do núcleo, [`@useyampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Fontes

As três vêm do Google Fonts e são servidas pelo próprio tema, em `public/fonts/`, só nos subconjuntos
latin e latin-ext. Todas usam a [SIL Open Font License 1.1](https://openfontlicense.org).

- [Bodoni Moda](https://fonts.google.com/specimen/Bodoni+Moda), da indestructible type*.
- [Jost](https://fonts.google.com/specimen/Jost), da indestructible type*.
- [Cinzel](https://fonts.google.com/specimen/Cinzel), de Natanael Gama.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença do código é a MIT
([`LICENSE`](LICENSE)).
