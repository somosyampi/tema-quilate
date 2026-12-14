import type { Banner } from '@useyampi/store-components/lib/home'
import { cents } from '@useyampi/store-components/lib/format'
import type { RichText as RichValue } from '@useyampi/store-components/lib/rich-text'
import { toRoute } from '@useyampi/store-components/lib/routes'
import type { Prices } from '@useyampi/store-components/lib/types'
import { Prose } from '@useyampi/store-components/prose'
import { RichText } from '@useyampi/store-components/rich-text'
import type { Model, Store } from '@useyampi/storefront-core/model'
import type { SectionProps } from '@useyampi/storefront-core/sections'
import type { CSSProperties, ReactNode } from 'react'
import { ICONS } from './icons'
import { getImageProps } from './shims/image'
import Link from './shims/link'

export type Settings = Record<string, any>
export type Props = SectionProps<Settings>

export const EXAMPLE_IMAGE = '/_yampi/tema/placeholder.svg'
export const exampleBanner = (id: number): Banner => ({ id, name: '', link: null, image_url: EXAMPLE_IMAGE, mobile_image_url: null, dimensions: null })

// A primeira seção da página é a que costuma ter o maior elemento da tela (LCP): só ela carrega a imagem sem esperar.
export const isFirst = (model: Model, id: string) => model.sections[0]?.id === id

export const route = (link: string | null | undefined, store: Store) => toRoute(link || '/', store.base_url)

export function Hint({ children }: { children: ReactNode }) {
  return <p className="hint">{children}</p>
}

export function Icon({ name, className = 'icon' }: { name: string; className?: string }) {
  const d = ICONS[name]
  if (!d) return null

  return (
    <svg className={className} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export function Rich({ value }: { value: string | RichValue | null }) {
  if (!value?.length) return null
  return typeof value === 'string' ? <Prose html={value} /> : <RichText value={value} />
}

export const ownColors = (settings: Settings) => ({ '--bg': settings.background ?? undefined, '--fg': settings.color ?? undefined }) as CSSProperties

type BlockProps = { settings: Settings; name: string; children: ReactNode; label?: string; attrs?: Record<string, string | number | boolean | undefined> }

export function Block({ settings, name, children, label, attrs }: BlockProps) {
  return (
    <section className={`block ${name}`} data-scheme={settings.scheme || 'bg'} data-pad={settings.padding || 'm'} aria-label={label} style={ownColors(settings)} {...attrs}>
      {children}
    </section>
  )
}

export const Ornament = () => <span className="ornament" aria-hidden="true" />

export function Intro({ settings, link, center }: { settings: Settings; link?: ReactNode; center?: boolean }) {
  const { eyebrow, title, text } = settings
  if (!eyebrow && !title && !text && !link) return null

  return (
    <header className="intro" data-align={center || settings.align === 'center' ? 'center' : undefined}>
      <div className="intro-text">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {title && <h2>{title}</h2>}
        {title && <Ornament />}
        {typeof text === 'string' ? text && <p className="lede">{text}</p> : <Rich value={text} />}
      </div>
      {link}
    </header>
  )
}

export function More({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="more">
      {label}
      <Icon name="arrow-right" />
    </Link>
  )
}

export function Actions({ settings, store }: { settings: Settings; store: Store }) {
  const buttons = [
    { label: settings.cta_label, link: settings.cta_link, className: 'button' },
    { label: settings.cta2_label, link: settings.cta2_link, className: 'button button-secondary' },
  ].filter((button) => button.label)
  if (!buttons.length) return null

  return (
    <div className="actions">
      {buttons.map((button) => (
        <Link key={button.className} href={route(button.link, store)} className={button.className}>
          {button.label}
        </Link>
      ))}
    </div>
  )
}

export function Frame({ shape, className, children }: { shape?: unknown; className?: string; children: ReactNode }) {
  return (
    <span className={className ? `frame ${className}` : 'frame'} data-shape={typeof shape === 'string' && shape ? shape : 'arch'}>
      {children}
    </span>
  )
}

export function payment({ payment_methods }: Store) {
  const card = payment_methods.find((method) => method.type === 'credit_card')?.installments as { interest_free?: number; min_value?: number | string } | null | undefined
  return {
    pix: payment_methods.find((method) => method.type === 'pix')?.discount_percent ?? 0,
    parcels: card?.interest_free ?? 0,
    minParcel: Number(card?.min_value) || 0,
  }
}

export type Payment = ReturnType<typeof payment>

export function parcelsOf(price: number, { parcels, minParcel }: Payment) {
  const count = Math.min(parcels, minParcel > 0 ? Math.floor(price / minParcel) : parcels)
  return count > 1 ? { count, value: price / count } : null
}

// ponytail: o Pix do card é o desconto da forma de pagamento sobre o preço; peça fora do desconto pede o preço do checkout por produto.
export function pixOf(prices: Prices, { pix }: Payment) {
  if (prices.pix && prices.pix.discount_percent > 0 && prices.pix.price < prices.price) return prices.pix.price
  return pix > 0 ? cents(prices.price * (1 - pix / 100)) : null
}

export function withPayment(text: string | null | undefined, store: Store) {
  if (!text) return null
  const { pix, parcels } = payment(store)
  const values: Record<string, number> = { parcelas: parcels > 1 ? parcels : 0, pix }
  let missing = false
  const filled = text.replace(/\{(parcelas|pix)\}/g, (_, key: string) => {
    if (!values[key]) missing = true
    return String(values[key])
  })
  return missing ? null : filled
}

const PORTRAIT = { width: 800, height: 1000 }
const WIDE = { width: 1440, height: 640 }

const size = (banner: Banner, art: 'desktop' | 'mobile', fallback: { width: number; height: number }) => ({
  width: Math.round(Number(banner.dimensions?.[art].width)) || fallback.width,
  height: Math.round(Number(banner.dimensions?.[art].height)) || fallback.height,
})

type ArtProps = { banner: Banner; store: Store; sizes: string; priority?: boolean; className?: string; link?: boolean; portrait?: boolean }

export function Art({ banner, store, sizes, priority = false, className, link = true, portrait = false }: ArtProps) {
  const common = { alt: banner.name, sizes, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  const desktop = getImageProps({ ...common, src: banner.image_url, ...size(banner, 'desktop', portrait ? PORTRAIT : WIDE) }).props
  const mobile = banner.mobile_image_url && getImageProps({ ...common, src: banner.mobile_image_url, ...size(banner, 'mobile', PORTRAIT) }).props

  const picture = (
    <picture className={className}>
      {mobile && <source media="(max-width: 699px)" srcSet={mobile.srcSet ?? mobile.src} sizes={sizes} width={mobile.width} height={mobile.height} />}
      <img {...desktop} />
    </picture>
  )

  return link && banner.link ? <Link href={route(banner.link, store)}>{picture}</Link> : picture
}

type Sizable = { variations: { name: string }[] }

export const isSized = (product: Sizable) => product.variations.some((variation) => /aro|anel|tamanho|numera/i.test(variation.name))
