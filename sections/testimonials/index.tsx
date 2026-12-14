import { Rating } from '@useyampi/store-components/rating'
import type { ImageValue, ReviewValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Block, Frame, Hint, Icon, Intro, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Quote = { rating: number; message: string; name: string; detail: string | null; product: { name: string; slug: string } | null; image: ImageValue | null }

const EXAMPLES: Quote[] = [1, 2, 3].map(() => ({
  rating: 5,
  message: 'O depoimento de quem comprou aparece aqui, com a nota que deu à peça e, se quiser, uma foto usando.',
  name: 'Nome da cliente',
  detail: 'Cidade',
  product: null,
  image: null,
}))

function Byline({ quote }: { quote: Quote }) {
  return (
    <p className="quote-by">
      <strong>{quote.name}</strong>
      {quote.detail && <span>{quote.detail}</span>}
      {quote.product && <Link href={`/produto/${quote.product.slug}`}>{quote.product.name}</Link>}
    </p>
  )
}

export default function Testimonials({ settings, model, preview }: Props) {
  const written = (settings.items as Settings[])
    .filter((item) => item.quote)
    .map((item): Quote => ({ rating: Number(item.rating) || 0, message: item.quote, name: item.name || '', detail: item.detail, product: null, image: item.image ?? null }))
  const reviews = (settings.reviews as ReviewValue[]).map((review): Quote => ({ rating: review.rating, message: review.message, name: review.name, detail: null, product: review.product, image: null }))
  const quotes = [...written, ...reviews]
  const examples = !quotes.length && preview
  const shown = examples ? EXAMPLES : quotes
  if (!shown.length) return null
  const layout = ['cards', 'rail', 'spotlight'].includes(settings.layout) ? settings.layout : 'cards'
  const stars = (quote: Quote) => settings.stars !== false && quote.rating > 0 && <Rating value={quote.rating} />

  if (layout === 'spotlight') {
    const [main, ...rest] = [...shown].sort((a, b) => Number(!!b.image) - Number(!!a.image))
    return (
      <Block settings={settings} name="testimonials">
        <div className="wrap">
          <Intro settings={settings} />
          <figure className="spotlight" data-photo={main.image ? '' : undefined}>
            <Frame shape={model.settings.frame_shape} className="spotlight-media">
              {main.image ? <Image src={main.image.url} alt={main.image.alt || `Foto de ${main.name}`} fill sizes="(min-width: 900px) 34vw, 80vw" /> : <Icon name="sparkle" className="icon art-icon" />}
            </Frame>
            <div className="spotlight-body">
              {stars(main)}
              <blockquote>{main.message}</blockquote>
              <figcaption>
                <Byline quote={main} />
              </figcaption>
            </div>
          </figure>
          {rest.length > 0 && (
            <ul className="quotes" data-layout="row" style={{ '--cols': Math.min(rest.length, 3) } as CSSProperties}>
              {rest.slice(0, 3).map((quote, index) => (
                <li key={index} className="quote">
                  {stars(quote)}
                  <blockquote>{quote.message}</blockquote>
                  <Byline quote={quote} />
                </li>
              ))}
            </ul>
          )}
          {examples && <Hint>Escolha avaliações da loja ou escreva depoimentos verdadeiros, com a foto de quem usa.</Hint>}
        </div>
      </Block>
    )
  }

  const rail = layout === 'rail'
  return (
    <Block settings={settings} name="testimonials">
      <div className="wrap">
        <Intro settings={settings} />
        <div className="rail-frame">
          <ul
            className={rail ? 'quotes rail' : 'quotes'}
            data-layout={layout}
            style={{ '--cols': Math.min(Number(settings.columns) || 3, shown.length) } as CSSProperties}
            tabIndex={rail ? 0 : undefined}
            aria-label={rail ? 'Depoimentos' : undefined}
          >
            {shown.map((quote, index) => (
              <li key={index} className="quote">
                {quote.image && (
                  <span className="quote-photo">
                    <Image src={quote.image.url} alt={quote.image.alt || `Foto de ${quote.name}`} fill sizes="96px" />
                  </span>
                )}
                {stars(quote)}
                <blockquote>{quote.message}</blockquote>
                <Byline quote={quote} />
              </li>
            ))}
          </ul>
        </div>
        {examples && <Hint>Escolha avaliações da loja ou escreva depoimentos verdadeiros, com a foto de quem usa.</Hint>}
      </div>
    </Block>
  )
}
