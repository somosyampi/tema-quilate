import { Block, Icon, Intro, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Compare({ settings, store, model }: Props) {
  const rows = (settings.rows as Settings[]).filter((row) => row.label && (row.ours || row.theirs))
  if (!rows.length) return null
  const buying = model.page === 'product' || model.page === 'landing'
  const href = settings.cta_link ? route(settings.cta_link, store) : buying ? '#comprar' : null

  return (
    <Block settings={settings} name="compare-block">
      <div className="wrap">
        <Intro settings={settings} />
        <table className="compare">
          <caption className="sr-only">{settings.title || 'Comparativo'}</caption>
          <thead>
            <tr>
              <td />
              <th scope="col" className="compare-ours">
                <Icon name="gem" />
                {settings.ours || 'Nossas peças'}
              </th>
              <th scope="col" className="compare-theirs">
                {settings.theirs || 'Outras'}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index}>
                <th scope="row">{row.label}</th>
                <td className="compare-ours" data-label={settings.ours || 'Nossas peças'}>
                  <Icon name="check" />
                  {row.ours}
                </td>
                <td className="compare-theirs" data-label={settings.theirs || 'Outras'}>
                  <Icon name="close" />
                  {row.theirs}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {settings.cta_label && href && (
          <div className="actions compare-actions">
            <Link href={href} className="button">
              {settings.cta_label}
            </Link>
          </div>
        )}
      </div>
    </Block>
  )
}
