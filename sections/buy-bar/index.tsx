import { brl } from '@useyampi/store-components/lib/format'
import { Price } from '@useyampi/store-components/price'
import { Rating } from '@useyampi/store-components/rating'
import { parcelsOf, payment, pixOf, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

const RATING_LABELS = { count_one: '({count})', count_other: '({count})' }

export default function BuyBar({ settings, store, model }: Props) {
  if (model.page !== 'product' && model.page !== 'landing') return null
  const { product } = model
  const { prices } = product
  const pay = payment(store)
  const parcel = parcelsOf(prices.price, pay)
  const installments = settings.installments !== false ? prices.installments?.data?.text || (parcel && `${parcel.count}x de ${brl(parcel.value)} sem juros`) : null
  const pix = settings.pix !== false ? pixOf(prices, pay) : null
  const ratings = settings.rating !== false ? product.rated?.ratings : null
  const [photo] = product.images

  return (
    <aside className="buy-bar" data-position={settings.position || 'bottom'} aria-label={`Comprar ${product.name}`}>
      <div className="buy-bar-inner wrap">
        {photo && (
          <span className="buy-bar-photo">
            <Image src={photo.url} alt="" width={56} height={56} sizes="56px" />
          </span>
        )}
        <div className="buy-bar-name">
          <p>{product.name}</p>
          {ratings?.total ? <Rating value={ratings.average_rating} count={ratings.total} labels={RATING_LABELS} /> : null}
        </div>
        <div className="buy-bar-price">
          <Price prices={prices} />
          {(installments || pix !== null) && (
            <p className="note">
              {installments}
              {installments && pix !== null && ' · '}
              {pix !== null && (
                <>
                  <strong>{brl(pix)}</strong> no Pix
                </>
              )}
            </p>
          )}
        </div>
        <a className="button" href="#comprar">
          {settings.label || 'Comprar agora'}
        </a>
      </div>
    </aside>
  )
}
