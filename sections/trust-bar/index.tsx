import type { CSSProperties } from 'react'
import { Icon, ownColors, route, withPayment, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function TrustBar({ settings, store }: Props) {
  const items = (settings.items as Settings[]).flatMap((item) => {
    const text = withPayment(item.text, store)
    return text ? [{ icon: item.icon as string, link: item.link as string | null, text }] : []
  })
  if (!items.length) return null

  return (
    <section className="trust" data-style={settings.style || 'line'} data-scheme={settings.scheme || 'bg'} style={ownColors(settings)} aria-label="Vantagens da loja">
      <ul className="wrap" style={{ '--n': items.length } as CSSProperties}>
        {items.map((item, index) => {
          const content = (
            <>
              <Icon name={item.icon} />
              <span>{item.text}</span>
            </>
          )
          return <li key={index}>{item.link ? <Link href={route(item.link, store)}>{content}</Link> : content}</li>
        })}
      </ul>
    </section>
  )
}
