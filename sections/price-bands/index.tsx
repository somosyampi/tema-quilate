import type { CSSProperties } from 'react'
import { Block, Icon, Intro, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function PriceBands({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => Number(item.value) > 0)
  if (!items.length) return null
  const first = store.categories[0]
  // ponytail: sem link, a faixa leva à primeira categoria, do menor preço para o maior; a busca da loja ainda não filtra por preço.
  const fallback = first ? `/categoria/${first.slug}?sort_by=lowest_price` : '/'

  return (
    <Block settings={settings} name="bands-block">
      <div className="wrap">
        <Intro settings={settings} />
        <ul className="bands" style={{ '--n': items.length } as CSSProperties}>
          {items.map((item, index) => (
            <li key={index}>
              <Link href={item.link ? route(item.link, store) : fallback} className="band">
                {item.label && <span className="band-label">{item.label}</span>}
                <span className="band-value">
                  <small>R$</small>
                  {Number(item.value).toLocaleString('pt-BR')}
                </span>
                {item.note && <span className="band-note">{item.note}</span>}
                <span className="band-go" aria-hidden="true">
                  <Icon name="arrow-right" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {settings.note && (
          <p className="bands-note">
            <Icon name="gift" />
            {settings.note}
          </p>
        )}
      </div>
    </Block>
  )
}
