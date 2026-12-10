import type { CSSProperties } from 'react'
import { payment, route, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Announcement({ settings, store, model }: Props) {
  if (settings.only_home && model.page !== 'home') return null
  const { pix, parcels } = payment(store)
  const fallback = [parcels > 1 ? `Até ${parcels}x sem juros` : null, pix ? `${pix}% off no Pix` : null].filter(Boolean).join(' · ')
  const messages = [
    { text: (settings.text as string) || fallback, link: settings.link as string | null },
    { text: settings.text_2 as string | null, link: settings.link_2 as string | null },
  ].filter((message) => message.text)
  if (!messages.length) return null
  const colors = { '--bar-bg': settings.background ?? undefined, '--bar-fg': settings.color ?? undefined } as CSSProperties

  return (
    <aside className="announcement" style={colors} aria-label="Avisos da loja">
      <ul className="wrap" data-count={messages.length}>
        {messages.map((message, index) => (
          <li key={index}>{message.link ? <Link href={route(message.link, store)}>{message.text}</Link> : message.text}</li>
        ))}
      </ul>
    </aside>
  )
}
