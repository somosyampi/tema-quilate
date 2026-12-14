import type { ImageValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Block, Frame, Icon, Intro, route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const NUMERALS = ['I', 'II', 'III', 'IV']

export default function Occasions({ settings, store, model }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title)
  if (!items.length) return null
  const first = store.categories[0]
  const sizes = `(min-width: 900px) ${Math.round(80 / items.length)}vw, 80vw`

  return (
    <Block settings={settings} name="occasions">
      <div className="wrap">
        <Intro settings={settings} />
        <ul className="occasion-list" style={{ '--n': items.length } as CSSProperties}>
          {items.map((item, index) => (
            <li key={index}>
              <Link href={item.link ? route(item.link, store) : first ? `/categoria/${first.slug}` : '/'} className="occasion">
                <Frame shape={model.settings.frame_shape} className="occasion-media">
                  {item.image ? <Image src={(item.image as ImageValue).url} alt="" fill sizes={sizes} /> : <Icon name={item.icon || 'gem'} className="icon art-icon" />}
                </Frame>
                <span className="occasion-body">
                  <span className="occasion-index" aria-hidden="true">
                    {NUMERALS[index]}
                  </span>
                  <span className="occasion-title">{item.title}</span>
                  {item.text && <span className="occasion-text">{item.text}</span>}
                  {settings.link_label && (
                    <span className="more">
                      {settings.link_label}
                      <Icon name="arrow-right" />
                    </span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}
