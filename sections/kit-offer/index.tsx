import { LandingOffer } from '@useyampi/store-components/landing-offer'
import { Icon, payment, type Props } from '../../src/shared'
import { galleryOf, PHOTO_SIZES, THUMB, VIEW_LABELS } from '../product-main'

const STYLES = ['card', 'split', 'stacked']
const OFFER_LABELS = { ...VIEW_LABELS, addKit: 'Adicionar o conjunto à sacola', buyKit: 'Comprar o conjunto' }

export default function KitOffer({ settings, store, model }: Props) {
  if (model.page !== 'landing') return null
  const { name, images, prices, installments, variations, skus, flags, tiers, spend, kits, rated } = model.product
  const style = STYLES.includes(model.settings.lp_offer as string) ? (model.settings.lp_offer as string) : 'card'
  const gallery = galleryOf(model, images.length) === 'bottom' || style === 'stacked' ? 'bottom' : 'right'
  const { pix, parcels } = payment(store)
  const assurance = [
    { icon: 'lock', text: 'Compra segura' },
    parcels > 1 && { icon: 'card', text: `Até ${parcels}x sem juros` },
    pix > 0 && { icon: 'pix', text: `${pix}% off no Pix` },
  ].filter(Boolean) as { icon: string; text: string }[]

  return (
    <div className="lp-offer wrap" data-style={style}>
      <div className="product-page" data-layout="card" data-gallery={gallery}>
        <LandingOffer
          settings={settings}
          product={{ name, images, prices, installments, variations, skus, flags, tiers, spend, kits, rated: rated && { ratings: rated.ratings } }}
          checkout={store.checkout}
          cashbacks={store.cashbacks}
          sizes={style === 'split' ? '(min-width: 900px) 58vw, 100vw' : PHOTO_SIZES}
          thumb={THUMB}
          labels={OFFER_LABELS}
        >
          <ul className="offer-assurance">
            {assurance.map((item) => (
              <li key={item.icon}>
                <Icon name={item.icon} />
                {item.text}
              </li>
            ))}
          </ul>
        </LandingOffer>
      </div>
    </div>
  )
}
