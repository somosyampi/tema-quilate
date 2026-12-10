import type { CSSProperties } from 'react'
import { Block, Icon, Ornament, route, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

const RADIUS = 92
const AROUND = Math.round(2 * Math.PI * RADIUS)

export default function GuaranteeSeal({ id, settings, store }: Props) {
  const ring = String(settings.seal_text || '').trim()
  const points = String(settings.points ?? '')
    .split('\n')
    .map((point) => point.trim())
    .filter(Boolean)
  const path = `selo-${id}`
  const around = ring ? `${ring} · `.toUpperCase() : ''
  const size = Math.max(9, Math.min(15, AROUND / Math.max(around.length, 1) / 0.86))

  return (
    <Block settings={settings} name="seal-block">
      <div className="seal-grid wrap" data-layout={settings.layout || 'left'}>
        <div className="seal" aria-hidden="true">
          <svg viewBox="0 0 240 240">
            <defs>
              <path id={path} d={`M120 120m-${RADIUS} 0a${RADIUS} ${RADIUS} 0 1 1 ${RADIUS * 2} 0a${RADIUS} ${RADIUS} 0 1 1-${RADIUS * 2} 0`} />
            </defs>
            <g fill="none" stroke="currentColor" strokeWidth="1.1">
              <circle cx="120" cy="120" r="117" />
              <circle cx="120" cy="120" r="111" strokeWidth=".6" />
              <circle cx="120" cy="120" r="73" />
              <circle cx="120" cy="120" r="68" strokeWidth=".6" />
            </g>
            {around && (
              <text className="seal-text" style={{ fontSize: `${size.toFixed(1)}px` } as CSSProperties}>
                <textPath href={`#${path}`} textLength={AROUND - 4} lengthAdjust="spacing">
                  {around}
                </textPath>
              </text>
            )}
          </svg>
          <span className="seal-center">
            {settings.seal_value && <strong>{settings.seal_value}</strong>}
            {settings.seal_unit && <span>{settings.seal_unit}</span>}
          </span>
        </div>
        <div className="seal-body">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && <h2>{settings.title}</h2>}
          {settings.title && <Ornament />}
          {settings.text && <p className="lede">{settings.text}</p>}
          {points.length > 0 && (
            <ul className="seal-points">
              {points.map((point) => (
                <li key={point}>
                  <Icon name="check" />
                  {point}
                </li>
              ))}
            </ul>
          )}
          {settings.cta_label && settings.cta_link && (
            <Link href={route(settings.cta_link, store)} className="button button-secondary">
              {settings.cta_label}
            </Link>
          )}
        </div>
      </div>
    </Block>
  )
}
