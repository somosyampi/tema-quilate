import { RingSizeArt } from '../../src/art'
import { Block, Hint, Intro, isSized, type Props, type Settings } from '../../src/shared'

export default function RingSize({ settings, model, preview }: Props) {
  const product = model.page === 'product' || model.page === 'landing' ? model.product : null
  if (product && settings.show !== 'always' && !isSized(product))
    return preview && <Hint>O guia de tamanhos aparece nas peças com variação de aro ou tamanho. Para mostrar em todas, mude a opção da seção.</Hint>
  const rows = (settings.rows as Settings[]).filter((row) => row.size)
  const steps = (settings.steps as Settings[]).filter((step) => step.text)
  if (!rows.length && !steps.length) return null

  return (
    <Block settings={settings} name="sizes" attrs={{ id: 'guia-de-tamanhos' }}>
      <div className="sizes-grid wrap" data-layout={settings.layout || 'side'}>
        <div className="sizes-guide">
          <Intro settings={settings} />
          <RingSizeArt />
          {steps.length > 0 && (
            <ol className="sizes-steps">
              {steps.map((step, index) => (
                <li key={index}>{step.text}</li>
              ))}
            </ol>
          )}
        </div>
        {rows.length > 0 && (
          <div className="sizes-table">
            <table>
              <caption className="sr-only">{settings.title || 'Tabela de medidas'}</caption>
              <thead>
                <tr>
                  <th scope="col">{settings.size_label || 'Aro'}</th>
                  <th scope="col">{settings.diameter_label || 'Diâmetro'}</th>
                  <th scope="col">{settings.circumference_label || 'Circunferência'}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={index}>
                    <th scope="row">{row.size}</th>
                    <td>{row.diameter}</td>
                    <td>{row.circumference}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {settings.note && <p className="note">{settings.note}</p>}
          </div>
        )}
      </div>
    </Block>
  )
}
