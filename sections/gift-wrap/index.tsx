import type { ImageValue } from '@useyampi/storefront-core/model'
import { GiftArt } from '../../src/art'
import { Block, Frame, Icon, isFirst, Ornament, Rich, route, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function GiftWrap({ id, settings, store, model }: Props) {
  const image = settings.image as ImageValue | null
  const points = String(settings.points ?? '')
    .split('\n')
    .map((point) => point.trim())
    .filter(Boolean)
  const buying = model.page === 'product' || model.page === 'landing'
  const href = settings.cta_link ? route(settings.cta_link, store) : buying ? '#comprar' : null

  return (
    <Block settings={settings} name="gift">
      <div className="gift-grid wrap" data-flip={settings.flip || undefined}>
        <div className="gift-media">
          <Frame shape={model.settings.frame_shape}>
            {image ? <Image src={image.url} alt={image.alt} fill sizes="(min-width: 900px) 40vw, 90vw" loading={isFirst(model, id) ? 'eager' : 'lazy'} /> : <GiftArt />}
          </Frame>
        </div>
        <div className="gift-body">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && <h2>{settings.title}</h2>}
          {settings.title && <Ornament />}
          <Rich value={settings.text} />
          {points.length > 0 && (
            <ul className="gift-points">
              {points.map((point) => (
                <li key={point}>
                  <Icon name="gift" />
                  {point}
                </li>
              ))}
            </ul>
          )}
          {settings.cta_label && href && (
            <Link href={href} className="button">
              {settings.cta_label}
            </Link>
          )}
        </div>
      </div>
    </Block>
  )
}
