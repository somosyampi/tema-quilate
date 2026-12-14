import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { GemArt } from '../../src/art'
import { Actions, Art, Frame, Icon, isFirst, Ornament, type Props } from '../../src/shared'

const STYLES = ['arch', 'overlay', 'split']

export default function Hero({ id, settings, store, model }: Props) {
  const banners = settings.banners as Banner[]
  const chosen = !settings.style || settings.style === 'theme' ? model.settings.hero_style : settings.style
  const style = STYLES.includes(chosen) ? chosen : 'arch'
  const priority = isFirst(model, id)
  const first = store.categories[0]
  const buttons = { ...settings, cta_link: settings.cta_link || (first ? `/${first.slug}` : '/') }
  const points = String(settings.points ?? '')
    .split('\n')
    .map((point) => point.trim())
    .filter(Boolean)
    .slice(0, 3)
  const sizes = style === 'overlay' ? '100vw' : style === 'split' ? '(min-width: 900px) 50vw, 100vw' : '(min-width: 900px) 40vw, 86vw'
  const art =
    banners.length > 0 ? (
      // ponytail: sem troca automática, que pede JavaScript; as setas e os marcadores são os do navegador (::scroll-button), onde houver.
      <ul className="hero-slides rail" data-count={banners.length} tabIndex={banners.length > 1 ? 0 : undefined} aria-label={banners.length > 1 ? 'Banners' : undefined}>
        {banners.map((banner, index) => (
          <li key={banner.id}>
            <Art banner={banner} store={store} sizes={sizes} priority={priority && index === 0} link={!settings.cta_label} portrait={style !== 'overlay'} />
          </li>
        ))}
      </ul>
    ) : (
      <span className="hero-art">
        <GemArt />
      </span>
    )
  const text = (settings.eyebrow || settings.title || settings.text || settings.cta_label || points.length > 0) && (
    <div className="hero-text">
      {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
      {settings.title && <h2>{settings.title}</h2>}
      {settings.title && <Ornament />}
      {settings.text && <p className="lede">{settings.text}</p>}
      <Actions settings={buttons} store={store} />
      {points.length > 0 && (
        <ul className="hero-points">
          {points.map((point) => (
            <li key={point}>
              <Icon name="gem" />
              {point}
            </li>
          ))}
        </ul>
      )}
    </div>
  )

  return (
    <section
      className="hero"
      data-style={style}
      data-flip={settings.flip || undefined}
      data-height={settings.height}
      data-align={settings.align}
      data-wide={(style !== 'arch' && settings.full_width) || undefined}
      data-empty={banners.length ? undefined : ''}
      data-scheme={style === 'overlay' && banners.length ? 'overlay' : settings.scheme || 'bg'}
      style={{ '--shade': `${settings.overlay ?? 30}%` } as CSSProperties}
    >
      <div className="hero-inner">
        <div className="hero-media">{style === 'arch' ? <Frame shape={model.settings.frame_shape}>{art}</Frame> : art}</div>
        {text}
      </div>
    </section>
  )
}
