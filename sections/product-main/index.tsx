import { Accordion } from '@useyampi/store-components/accordion'
import { Crumbs } from '@useyampi/store-components/crumbs'
import { JsonLd } from '@useyampi/store-components/json-ld'
import { KitOffer } from '@useyampi/store-components/kit'
import { plain } from '@useyampi/store-components/lib/format'
import { productSchema } from '@useyampi/store-components/lib/schema'
import { ProductView } from '@useyampi/store-components/product-view'
import { Prose } from '@useyampi/store-components/prose'
import { Specs } from '@useyampi/store-components/specs'
import { SpendTiers } from '@useyampi/store-components/spend-tiers'
import { Video } from '@useyampi/store-components/video'
import type { Model } from '@useyampi/storefront-core/model'
import { Fragment, type ReactNode } from 'react'
import { Icon, isSized, Ornament, Rich, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

export const PHOTO_SIZES = '(min-width: 900px) 50vw, 100vw'
const GRID_SIZES = '(min-width: 900px) 25vw, 86vw'
const GRID_FIRST = '(min-width: 900px) 50vw, 86vw'
export const THUMB = { width: 80, height: 80 }
export const BUY_ID = 'comprar'

export const VIEW_LABELS = {
  allInstallments: 'Ver todas as parcelas',
  lowStock_one: 'Última unidade disponível',
  lowStock_other: 'Só restam {count} unidades',
  zoom: 'Ampliar a foto de {name}',
}

const LAYOUTS = ['card', 'centered', 'halves']
const GALLERIES = ['right', 'bottom', 'grid']

const cashbackText = (text: string) => text.replaceAll('{percentual}', '{percent}%').replaceAll('{valor}', '{value}').replaceAll('{minimo}', '{min}')

export const productLayout = (model: Model) => (LAYOUTS.includes(model.settings.product_layout as string) ? (model.settings.product_layout as string) : 'card')
export const galleryOf = (model: Model, photos: number) => {
  const chosen = GALLERIES.includes(model.settings.product_gallery as string) ? (model.settings.product_gallery as string) : 'right'
  return chosen === 'grid' && photos < 2 ? 'right' : chosen
}

type Detail = { id: string; title: string; open: boolean; body: ReactNode }

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const trust = (settings.trust as Settings[]).filter((item) => item.text)
  const layout = productLayout(model)
  const gallery = galleryOf(model, product.images.length)
  const grid = gallery === 'grid'
  const sheet = (settings.details_layout || 'sheet') === 'sheet'
  // Na grade, a foto da ProductView fica escondida: com o mesmo `sizes`, o navegador baixa uma só vez a primeira foto.
  const sizes = grid ? GRID_FIRST : PHOTO_SIZES
  const guide = model.sections.find((section) => section.type === 'ring-size')
  const sizeLink = settings.size_label && guide && (guide.settings.show === 'always' || isSized(product))
  const specs = settings.show_specifications && product.specifications
  const shipping = settings.show_shipping && (
    <div className="prose">
      <Rich value={settings.shipping_text} />
      {store.pages.length > 0 && (
        <ul>
          {store.pages.map((page) => (
            <li key={page.slug}>
              <a href={`/atendimento/${page.slug}`}>{page.name}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
  const details = [
    product.description && { id: 'descricao', title: 'Descrição', open: settings.description_open, body: <Prose html={product.description} /> },
    specs && { id: 'detalhes', title: settings.details_title || 'Detalhes da peça', open: false, body: <Specs html={product.specifications!} /> },
    shipping && { id: 'entrega', title: settings.shipping_title || 'Entrega e trocas', open: false, body: shipping },
  ].filter(Boolean) as Detail[]

  return (
    <div className="product-page wrap" id={BUY_ID} data-layout={layout} data-gallery={gallery} data-fit={settings.image_fit} data-tiers={settings.tiers_style}>
      <JsonLd
        data={productSchema({
          id: product.id,
          name: product.name,
          url: `${siteUrl}/${product.slug}/p`,
          images: product.images,
          description: plain(product.description ?? '').slice(0, 5000) || undefined,
          brand: product.brand,
          category: product.trail.map((category) => category.name).join(' > ') || undefined,
          variations: product.variations,
          skus: product.skus,
          prices: product.prices,
          ratings: product.rated?.ratings,
          reviews: product.rated?.reviews,
        })}
      />
      {settings.show_breadcrumbs && <Crumbs trail={product.trail} current={product.name} siteUrl={siteUrl} />}

      {grid && (
        // ponytail: a grade mostra as fotos do produto, não as da variação escolhida; para trocá-las, ela teria de ir para a ProductView.
        <ul className="gallery-grid rail" tabIndex={0} aria-label={`Fotos de ${product.name}`}>
          {product.images.map((image, index) => (
            <li key={image.url}>
              <Image src={image.url} alt={index ? '' : product.name} fill sizes={index ? GRID_SIZES : sizes} loading={index ? 'lazy' : 'eager'} fetchPriority={index ? undefined : 'high'} />
            </li>
          ))}
        </ul>
      )}

      <ProductView
        name={product.name}
        brand={settings.show_brand ? product.brand : undefined}
        images={product.images}
        prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
        variations={product.variations}
        skus={product.skus}
        tiers={settings.show_tiers ? product.tiers : []}
        flags={product.flags}
        ratings={settings.show_ratings ? product.rated?.ratings : undefined}
        warranty={settings.show_warranty ? product.warranty : undefined}
        installments={settings.show_installments ? product.installments : undefined}
        cashbacks={settings.show_cashback ? store.cashbacks : []}
        cashbackFormat={settings.cashback_format}
        cashbackThreshold={settings.cashback_threshold}
        cashbackFrom={settings.cashback_from}
        lowStock={settings.low_stock}
        groups={product.groups}
        sizes={sizes}
        thumb={THUMB}
        labels={{
          ...VIEW_LABELS,
          add: settings.add_label || 'Adicionar à sacola',
          ...(settings.tiers_title && { tiers: settings.tiers_title }),
          ...(settings.cashback_text && { cashback: cashbackText(settings.cashback_text) }),
          ...(settings.cashback_from_text && { cashbackFrom: cashbackText(settings.cashback_from_text) }),
        }}
      >
        {sizeLink && (
          <a className="size-link" href="#guia-de-tamanhos">
            <Icon name="ruler" />
            {settings.size_label}
          </a>
        )}
        {trust.length > 0 && (
          <ul className="product-trust" data-count={trust.length}>
            {trust.map((item, index) => (
              <li key={index}>
                <Icon name={item.icon} />
                <span>
                  <strong>{item.text}</strong>
                  {item.detail && <span>{item.detail}</span>}
                </span>
              </li>
            ))}
          </ul>
        )}
        {settings.show_spend && product.spend && <SpendTiers tiers={product.spend} labels={{ ...(settings.spend_title && { title: settings.spend_title }), note: settings.spend_note }} />}
        {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={settings.kits_title ? { eyebrow: settings.kits_title } : undefined} />)}
        {settings.show_video && product.video && <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
        {!sheet &&
          details.length > 0 &&
          (settings.details_layout === 'tabs' ? (
            <div className="info-tabs">
              {details.map((detail, index) => (
                <Fragment key={detail.id}>
                  <input type="radio" name="informacoes" id={`info-${detail.id}`} defaultChecked={index === 0} />
                  <label htmlFor={`info-${detail.id}`}>{detail.title}</label>
                </Fragment>
              ))}
              {details.map((detail) => (
                <section key={detail.id}>
                  <h2>{detail.title}</h2>
                  {detail.body}
                </section>
              ))}
            </div>
          ) : (
            <div className="product-details">
              {details.map((detail) => (
                <Accordion key={detail.id} title={detail.title} open={detail.open}>
                  {detail.body}
                </Accordion>
              ))}
            </div>
          ))}
      </ProductView>

      {sheet && details.length > 0 && (
        <section className="piece-sheet" aria-labelledby="ficha-da-peca">
          <header className="intro" data-align="center">
            <div className="intro-text">
              <p className="eyebrow">Sobre a peça</p>
              <h2 id="ficha-da-peca">{settings.details_title || 'Detalhes da peça'}</h2>
              <Ornament />
            </div>
          </header>
          <div className="sheet-grid" data-count={details.length}>
            {details.map((detail) => (
              <div key={detail.id} className={`sheet-${detail.id}`}>
                <h3 className="sheet-title">{detail.title}</h3>
                {detail.body}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
