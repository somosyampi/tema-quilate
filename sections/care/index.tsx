import type { CSSProperties } from 'react'
import { Block, Icon, Intro, type Props, type Settings } from '../../src/shared'

export default function Care({ settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title || item.text)
  if (!items.length) return null

  return (
    <Block settings={settings} name="care">
      <div className="wrap">
        <Intro settings={settings} />
        <ol className="care-list" data-layout={settings.layout || 'row'} style={{ '--n': Math.min(items.length, 4) } as CSSProperties}>
          {items.map((item, index) => (
            <li key={index}>
              <span className="care-icon">
                <Icon name={item.icon || 'sparkle'} />
              </span>
              <span className="care-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              {item.title && <h3>{item.title}</h3>}
              {item.text && <p>{item.text}</p>}
            </li>
          ))}
        </ol>
      </div>
    </Block>
  )
}
