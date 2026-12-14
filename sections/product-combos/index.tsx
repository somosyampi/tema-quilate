import { Combos } from '@useyampi/store-components/combos'
import { KitOffer } from '@useyampi/store-components/kit'
import { buyable } from '@useyampi/store-components/lib/offers'
import { Block, Hint, Intro, type Props } from '../../src/shared'

const KIT_LABELS = { eyebrow: 'Conjunto', total: 'O conjunto sai por', add: 'Adicionar o conjunto à sacola' }
const COMBO_LABELS = { title: 'Compre junto', total: 'Juntas por', buy: 'Levar as peças juntas' }

export default function ProductCombos({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  const kits = settings.show_kits !== false ? model.product.kits : []
  const combos = settings.show_combos !== false && buyable(model.product.combos).length > 0
  if (!kits.length && !combos) return preview && <Hint>Esta peça não tem kits nem compre junto. A seção aparece nas peças que têm.</Hint>

  return (
    <Block settings={settings} name="sets" attrs={{ 'data-style': settings.style || 'boxed' }}>
      <div className="wrap">
        <Intro settings={settings} />
        {kits.length > 0 && (
          <div className="set-kits" data-count={kits.length}>
            {kits.map((kit) => (
              <KitOffer key={kit.id} kit={kit} sizes="96px" labels={KIT_LABELS} />
            ))}
          </div>
        )}
        {combos && <Combos combos={model.product.combos} labels={COMBO_LABELS} />}
      </div>
    </Block>
  )
}
