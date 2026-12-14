import { Flags } from '@useyampi/store-components/flags'
import { quickBuySku } from '@useyampi/store-components/lib/cart'
import { brl } from '@useyampi/store-components/lib/format'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { QuickBuy } from '@useyampi/store-components/quick-buy'
import { Rating } from '@useyampi/store-components/rating'
import type { Model } from '@useyampi/storefront-core/model'
import type { CSSProperties, ReactNode } from 'react'
import { EXAMPLE_IMAGE, parcelsOf, payment, pixOf, type Payment } from './shared'
import Image from './shims/image'
import Link from './shims/link'

const QUICK_LABELS = { add: 'Adicionar {name} à sacola' }
const RATING_LABELS = { count_one: '({count})', count_other: '({count})' }
const STYLES = ['frame', 'case', 'editorial']

type CardOptions = { style: string; quickBuy: boolean; hover: boolean; discount: boolean; flags: boolean; rating: boolean; installments: boolean; pix: boolean; pay: Payment }

export function cardOptions({ settings, store }: Model): CardOptions {
  return {
    style: STYLES.includes(settings.card_style as string) ? (settings.card_style as string) : 'frame',
    quickBuy: settings.quick_buy !== false,
    hover: settings.card_hover !== false,
    discount: settings.card_discount !== false,
    flags: settings.card_flags !== false,
    rating: settings.card_rating !== false,
    installments: settings.card_installments !== false,
    pix: settings.card_pix !== false,
    pay: payment(store),
  }
}

const cardSizes = (columns = 4, mobile = 2) => `(min-width: 1000px) ${Math.round(100 / columns)}vw, (min-width: 700px) 34vw, ${Math.round(100 / mobile)}vw`

type CardProps = { product: CardProduct; options: CardOptions; sizes: string; eager?: boolean }

function Card({ product, options, sizes, eager = false }: CardProps) {
  const prices = product.prices.data
  const [photo, back] = product.images.data
  const href = `/produto/${product.slug}`
  const quick = options.quickBuy ? quickBuySku(product) : null
  const off = options.discount && prices.has_promotion && prices.price_sale > prices.price ? Math.round((1 - prices.price / prices.price_sale) * 100) : 0
  const flags = options.flags ? (product.flags?.data ?? []) : []
  const sold = product.blocked_sale === true
  const parcel = options.installments && !sold ? parcelsOf(prices.price, options.pay) : null
  const pix = options.pix && !sold ? pixOf(prices, options.pay) : null
  const editorial = options.style === 'editorial'

  const media = (
    <span className="card-media">
      {photo ? <Image src={photo.url} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} /> : <img className="example" src={EXAMPLE_IMAGE} alt="" />}
      {/* Fica com display: none até o hover: com loading="lazy", o navegador só a pede quando aparece. */}
      {back && options.hover && <Image className="card-back" src={back.url} alt="" fill sizes={sizes} loading="lazy" />}
      {(off >= 1 || sold || (!editorial && flags.length > 0)) && (
        <span className="card-badges">
          {sold ? <span className="badge badge-out">Esgotado</span> : off >= 1 && <span className="badge badge-sale">−{off}%</span>}
          {!editorial && <Flags flags={flags} />}
        </span>
      )}
    </span>
  )
  const rating = options.rating && product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} labels={RATING_LABELS} /> : null
  const price = (
    <div className="card-price">
      <Price prices={prices} />
      {parcel && (
        <p className="card-parcels">
          {parcel.count}x de {brl(parcel.value)} sem juros
        </p>
      )}
      {pix !== null && (
        <p className="card-pix">
          <strong>{brl(pix)}</strong> no Pix
        </p>
      )}
    </div>
  )
  const add = quick ? (
    <QuickBuy skuId={quick} name={product.name} labels={QUICK_LABELS} />
  ) : (
    // O card inteiro já é o link: este repete o destino para o mouse, fora do teclado e do leitor de tela.
    !sold && (
      <Link href={href} className="card-choose" tabIndex={-1} aria-hidden="true">
        Escolher opções
      </Link>
    )
  )

  if (editorial)
    return (
      <li className="card" data-style="editorial">
        <Link href={href} className="card-link">
          {media}
          {flags.length > 0 && <span className="card-meta">{flags.map((flag) => flag.name).join(' · ')}</span>}
          <span className="card-name">{product.name}</span>
        </Link>
        <div className="card-row">
          {price}
          {quick && add}
        </div>
        {rating}
      </li>
    )

  return (
    <li className="card" data-style={options.style}>
      <Link href={href} className="card-link">
        {media}
        <span className="card-body">
          <span className="card-name">{product.name}</span>
          {rating}
        </span>
      </Link>
      {options.style === 'case' ? (
        <div className="card-foot">
          {price}
          {add}
        </div>
      ) : (
        <>
          {price}
          {quick && add}
        </>
      )}
    </li>
  )
}

type GridProps = { products: CardProduct[]; model: Model; layout?: string; columns?: number; mobile?: number; eager?: number; label?: string; children?: ReactNode }

export function Products({ products, model, layout = 'grid', columns = 4, mobile = 2, eager = 0, label }: GridProps) {
  const options = cardOptions(model)
  const sizes = cardSizes(columns, mobile)
  const rail = layout === 'rail'
  const list = (
    <ul
      className={rail ? 'products rail' : 'products'}
      data-layout={layout}
      data-card={options.style}
      style={{ '--cols': columns, '--cols-t': Math.min(columns, 3), '--cols-m': mobile } as CSSProperties}
      tabIndex={rail ? 0 : undefined}
      aria-label={rail ? label || 'Produtos' : label}
    >
      {products.map((product, index) => (
        <Card key={product.id} product={product} options={options} sizes={sizes} eager={index < eager} />
      ))}
    </ul>
  )

  return rail ? <div className="rail-frame">{list}</div> : list
}

export function ExampleProducts({ model, count = 4, columns = 4 }: { model: Model; count?: number; columns?: number }) {
  return (
    <ul className="products" data-layout="grid" data-card={cardOptions(model).style} style={{ '--cols': columns, '--cols-t': Math.min(columns, 3), '--cols-m': 2 } as CSSProperties}>
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="card">
          <span className="card-link">
            <span className="card-media">
              <img className="example" src={EXAMPLE_IMAGE} alt="" />
            </span>
            <span className="card-body">
              <span className="card-name">Nome da peça</span>
            </span>
          </span>
          <div className="card-price">
            <p className="price">
              <span>R$ 0,00</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
