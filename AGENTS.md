# tema-quilate

O Quilate é o tema de semijoias, joias e acessórios da vitrine nova da Yampi. A plataforma da Yampi monta o
modelo de cada página com o núcleo (`@useyampi/storefront-core`), e o tema só devolve o HTML. O
[README](README.md) explica o uso; este arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets (Marfim, Esmeralda e Ônix).
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo. Toda seção tem o seu `index.tsx`.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o card e as grades de produto (`card.tsx`), a
  vitrine que a categoria, a coleção e a busca dividem (`listing.tsx`), o que mais de uma seção usa (`shared.tsx`),
  as artes em SVG do tema (`art.tsx`), os traçados dos ícones (`icons.ts`), o código do navegador e as ilhas
  (`client.tsx`) e os substitutos de `next/*` (`shims/`).
- `styles/`: as fontes (`fonts.css`) e um CSS só (`theme.css`), com os tokens em `:root`.
- `public/`: fontes, ícones, as miniaturas dos estilos no editor (`editor/`) e as imagens do catálogo, servidos em
  `/_yampi/tema/`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@useyampi/store-components`, use só as peças de comportamento
   (preço, selos, nota, carrinho, compra rápida, variação, filtros, `https`), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@useyampi/store-components` e `@useyampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Menu, busca, filtros e ordenação são popover;
   as abas da vitrine e das avaliações são `radio`; carrosséis são scroll-snap, com setas e marcadores do próprio
   CSS (`::scroll-button`, `::scroll-marker`) onde o navegador tem; a barra de compra fixa aparece por uma
   animação ligada à rolagem. Uma ilha é um componente `'use client'`, exportado pelo nome, com duas pontas que
   usam o mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento.
5. **Cor só pelos tokens.** As configurações globais escrevem `--c-*` em `:root`; as seções usam os tokens de
   contexto (`--bg`, `--fg`, `--fg-2`, `--line`, `--tint`, `--gold`, `--ink`, `--btn`), que o esquema de cores
   (`data-scheme`) de cada seção troca. Cor fixa no CSS, só no que fica sobre foto.
6. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
7. **Os presets trazem todas as cores e todos os estilos.** Uma configuração que um preset muda e outro não
   deixaria a loja com a do preset anterior ao trocar. Por isso os estilos (cabeçalho, sacola, rodapé, card,
   banner, categorias, molduras, layout e fotos do produto, filtros e landing page) moram nas configurações
   globais, e não nas seções: preset só muda o que é global. Ficam fora dos presets só os textos e os liga e
   desliga que nenhum deles muda (os da sacola vazia e os do card).
8. **Ícone novo** entra com o traçado em `src/icons.ts`, o SVG com o mesmo traçado em `public/icons/` (é o que o
   editor mostra) e a opção nos `schema.json` que escolhem ícone.
9. **Fonte nova** entra em `woff2`, só latin e latin-ext, em `public/fonts/`, com o `@font-face`, a fonte de
   reserva com as métricas ajustadas em `styles/fonts.css` e a opção em `font_heading`, `font_body` ou
   `font_label`. O `src/index.tsx` pré-carrega a fonte do texto. Antes de escolher uma fonte de títulos, confira
   os acentos ("você ê â ô ã õ ção"): circunflexo solto ou til torto não servem.
10. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
    confere o formato.
11. **Um CSS só,** sem framework: cada regra pesa em todas as páginas.
12. **Número que o lojista digita não aparece como dado da loja.** Parcelas, Pix, estoque, nota e cashback vêm
    da API (`{parcelas}` e `{pix}` nos textos saem das formas de pagamento da loja, e o item some sem o dado).
    Depoimentos e menções ("Visto em") não têm exemplo por padrão: só aparecem os que o lojista escreve.

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa: compra, barra de compra fixa,
  garantias, comparativo, embalagem para presente, selo de garantia, depoimentos com foto, avaliações, guia de
  tamanhos, imagem e texto e perguntas frequentes. A contagem regressiva e as pessoas na loja ficam fora do
  modelo: o número delas é do lojista (o schema leva o aviso `manual`).
- `sections/kit-*/`: as 8 seções do kit de conversão (`kit-offer`, `kit-countdown`, `kit-visitors`,
  `kit-combos`, `kit-reviews`, `kit-guarantees`, `kit-faq` e `kit-story`). Cada uma desenha só com
  `model.page === 'landing'` e leva só o `index.tsx`: o schema vem do núcleo, e o build recusa o tema se faltar
  alguma. O `kit-story` desenha a própria marcação, com a moldura do tema e a arte quando não há imagem.
- O grupo "Landing page" das configurações globais escolhe o estilo das seções (`lp_sections`: em molduras,
  abertas ou com fundos alternados, no `data-lp` do `<main>`), o bloco de compra (`lp_offer`), a contagem
  (`lp_countdown`), as garantias (`lp_guarantees`), as avaliações (`lp_reviews`) e as cores do botão de compra.
- A compra (`LandingOffer`), a contagem regressiva (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`)
  são ilhas registradas no `src/client.tsx`. A compra recebe só os campos do produto que usa e aproveita o
  invólucro e o tamanho das fotos da página de produto (`sections/product-main/`).
- Seções do tema que valem na landing page (`landing` em `pages`): `buy-bar`, `care`, `compare`, `faq`,
  `gift-wrap`, `guarantee-seal`, `hero`, `image-text`, `logos`, `occasions`, `ring-size`, `rich-text`,
  `testimonials`, `trust-bar`, `video` e `banners`. Na landing page, o botão sem link do comparativo e da embalagem
  leva à compra (`#comprar`).

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela: grade, filtros, contagem,
  ordenação e paginação. Quando um link ou um formulário `GET` de dentro dela aponta para o mesmo caminho com
  outra busca, o script da plataforma troca só essa área, sem recarregar a página.
- O painel de filtros é o `aside#filtros` do store-components; pelo `id`, ele volta aberto depois da troca.
  Painel novo precisa de `id` fixo.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading` e `aria-busy`: os cards viram o esqueleto,
  só em CSS, com a animação sob `prefers-reduced-motion: no-preference`.
- Depois da troca, o `src/client.tsx` monta as ilhas da área nova (evento `yampi:listing`) e solta as que saíram
  da página.

## Página de produto

- O layout (`product_layout`: compra em cartão, vitrine central ou duas metades) e as fotos (`product_gallery`:
  miniaturas à direita, embaixo ou em grade) são configurações globais, no `data-layout` e no `data-gallery` da
  `.product-page`. A lupa é o botão da foto da `ProductView`, que abre a foto ampliada.
- Os filhos da `ProductView` chegam dentro de um `yampi-slot` com `display: contents`: a ordem deles na coluna da
  compra sai do `order` no CSS (o link do guia de tamanhos e o estoque baixo antes do botão; garantias, faixas,
  kits e detalhes depois).
- A descrição e os detalhes têm três layouts, no campo "Descrição e detalhes" (`details_layout`) da seção do
  produto: a ficha "Detalhes da peça", em largura total abaixo da compra (o padrão), e sanfonas ou abas na
  coluna da compra.
- Os detalhes passam pelo `Specs` do store-components: as linhas "nome: valor" viram a ficha com pontilhado, e o
  resto fica como texto. O tema não inventa campos de produto: banho, medidas e pedras só aparecem quando o
  lojista os escreve nas especificações.
- O guia de tamanhos (`ring-size`) aparece, por padrão, só nas peças com variação de aro, anel, tamanho ou
  numeração (`isSized`, em `src/shared.tsx`); com ele na página, a compra ganha o link "Descubra o seu aro".
- A barra de compra fixa (`buy-bar`) é só do computador, onde aparece quando o bloco de compra sai da tela (a
  linha do tempo `--buy` da `.buy`); no celular, o próprio botão de compra já fica fixo embaixo.

## Largura

A configuração global "Largura da página" (`page_layout`) escolhe entre a página contida e a tela cheia. Na
tela cheia, o `<main>` leva `data-width="full"`, a `--max` vira a largura da janela (menos a coluna lateral, quando
o cabeçalho é ela) e o bloco do fim do `styles/theme.css` dá à vitrine de 4 a 6 colunas e aumenta a galeria do
produto; o texto longo (`.prose`) fica em 72ch.

## Estilo do tema

- **Segmento:** semijoias, joias e acessórios (brincos, colares, anéis, pulseiras e relógios), de quem vende
  peça para o dia a dia e para presente.
- **Tom:** um porta-joias de luxo acessível: foto em primeiro plano, filetes finos, muito respiro e ritmo calmo.
  Os textos falam com "você", em frases curtas, com o vocabulário do segmento ("peça", "banho", "aro",
  "conjunto", "sacola") e a confiança perto do botão (garantia, antialérgico, embalagem para presente).
- **Tipografia:** Bodoni Moda nos títulos, didone de alto contraste, no peso 400 e com as letras levemente
  juntas; Jost no texto, geométrica e clara, em 16px com folga (165%); rótulos, menu e botões em versalete
  espaçado (`--track`). A Cinzel é a fonte dos rótulos no Ônix. Preços ficam na fonte do texto: a vírgula da
  Bodoni some em tamanho grande. A entrelinha dos títulos é `--title-leading` (1,25em + 4px), que deixa uns
  4px entre a cedilha e o acento das maiúsculas da linha de baixo em qualquer tamanho; os rótulos ficam em 1,5.
  Abaixo disso, a Bodoni encosta ("PROMOÇÃO / NUTRIÇÃO"). Número grande na Bodoni, como nos "Presentes até",
  leva `font-optical-sizing: none`, que engrossa os filetes.
- **Cores:** marfim (`--c-bg`), creme no fundo das fotos (`--c-surface`), grafite quente no texto, dourado
  envelhecido nos filetes e estrelas (`--c-gold`) e um dourado mais escuro, legível, nos sobretítulos e no acento
  (`--c-accent`). `--c-sale` granada no selo de desconto e `--c-save` verde na economia.
- **Formas:** a moldura com filete dourado (`.frame`, por `outline-offset`) é a assinatura: em arco, lapidada
  (cantos chanfrados, com o filete por dentro) ou reta, escolhida em `frame_shape`. O filete com diamante
  (`.ornament`) separa título e texto e some com `ornaments`. Cantos retos por padrão (`--radius` 0), botão reto em
  versalete, com filete dourado por dentro como opção (`--button-fillet`).
- **Variações:** cabeçalho em coluna lateral fixa no computador (a assinatura do tema), com o logo entre filetes
  e o menu em versalete embaixo ou numa barra fina com gaveta; sacola em gaveta, janela ou sob o ícone; rodapé em
  colunas com promessas, centralizado entre filetes ou com monograma; card em moldura, estojo ou editorial;
  banner em moldura, foto inteira ou dividido; compre por peça em medalhões com ícone, fotos em moldura ou lista
  com filetes.
- **Presets:** Marfim (o padrão: marfim e dourado envelhecido, coluna lateral, banner em arco, card em
  moldura, compra em cartão), Esmeralda (verde profundo e ouro, títulos em maiúsculas, logo entre filetes,
  molduras lapidadas, card estojo, duas metades com fotos em grade, filtros na lateral, botão com filete) e Ônix
  (preto e ouro rosé, rótulos em Cinzel, barra fina transparente sobre o banner, foto inteira, card editorial,
  vitrine central, filtros no topo, botão em pílula, sem ornamentos).
- **Fotos:** peça em fundo neutro e liso, macro, inteira no card (o ajuste padrão não corta, com respiro); nos
  banners, detalhe da peça na pele ou sobre tecido, luz suave, sem rosto identificável nem logo. Sem foto, o tema
  desenha a arte de um brilhante visto de cima, de uma caixa de presente ou do ícone da peça.
- **Evite:** dourado em áreas grandes (é filete, não fundo), título em negrito, sombra pesada, selo de desconto
  em excesso e linguagem de liquidação.

## Antes de dar por pronto

- `npm run build`: valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, na prévia de uma loja de teste (o
  `yampi theme push` devolve o link), em 390, 768, 1440 e 1920 px de largura e nos três presets.
- Numa migração de seção, o HTML tem de sair igual ao de antes, página por página.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.
- Depois do merge, a Yampi marca o commit da `main` com a tag `vX.Y.Z`, cria a release
  (`gh release create vX.Y.Z`) com as notas do `catalog.changes`, em **Mudanças incompatíveis** (com a
  migração), **Novidades** e **Correções**, e publica essa versão no catálogo a partir da tag.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
