import { https } from '@useyampi/store-components/lib/home'
import type { CategoryValue, ImageValue, Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Block, Frame, Icon, Intro, route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const STYLES = ['icons', 'photos', 'list']

type Tile = { key: string; name: string; href: string; icon: string; image: string | null }

function tiles(store: Store, items: Settings[]): Tile[] {
  const all = store.categories.flatMap((category) => [category, ...(category.children?.data ?? [])])
  const covers = new Map(all.map((category) => [category.id, category.category_cover]))
  const chosen = items.flatMap((item, index): Tile[] => {
    const category = item.category as CategoryValue | null
    const name: string = item.title || category?.name || ''
    if (!name) return []
    const href = category ? `/categoria/${category.slug}` : item.link ? route(item.link, store) : `/busca?q=${encodeURIComponent(name)}`
    const cover = (item.image as ImageValue | null)?.url ?? (category ? covers.get(category.id) : null)
    return [{ key: `${index}-${name}`, name, href, icon: item.icon || 'gem', image: cover ? https(cover) : null }]
  })
  return chosen.length
    ? chosen
    : store.categories.map((category) => ({ key: String(category.id), name: category.name, href: `/categoria/${category.slug}`, icon: 'gem', image: category.category_cover ? https(category.category_cover) : null }))
}

export default function Categories({ settings, store, model }: Props) {
  const items = tiles(store, settings.items as Settings[])
  if (!items.length) return null
  const chosen = !settings.style || settings.style === 'theme' ? model.settings.categories_style : settings.style
  const style = STYLES.includes(chosen) ? chosen : 'icons'
  const sizes = `(min-width: 900px) ${Math.round(100 / Math.min(items.length, 5))}vw, 45vw`

  return (
    <Block settings={settings} name="pieces-block">
      <div className="wrap">
        <Intro settings={settings} />
        <ul className="pieces" data-style={style} style={{ '--n': Math.min(items.length, style === 'list' ? 2 : 6) } as CSSProperties}>
          {items.map((item, index) => (
            <li key={item.key}>
              <Link href={item.href}>
                {style === 'icons' && (
                  <span className="piece-medal">
                    <Icon name={item.icon} />
                  </span>
                )}
                {style === 'photos' && (
                  <Frame shape={model.settings.frame_shape} className="piece-photo">
                    {item.image ? <Image src={item.image} alt="" fill sizes={sizes} /> : <Icon name={item.icon} className="icon art-icon" />}
                  </Frame>
                )}
                {style === 'list' && <span className="piece-index">{String(index + 1).padStart(2, '0')}</span>}
                <span className="piece-name">{item.name}</span>
                {style === 'list' ? <Icon name={item.icon} /> : <span className="piece-more">Ver peças</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}
