import { Products } from '../../src/card'
import { Block, Hint, Intro, type Props } from '../../src/shared'

export default function ProductRelated({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  const products = model.product.similars.slice(0, Number(settings.limit) || 8)
  if (!products.length) return preview && <Hint>Esta peça não tem peças relacionadas. A seção aparece nas que têm.</Hint>

  return (
    <Block settings={settings} name="shelf">
      <div className="wrap">
        <Intro settings={settings} />
        <Products products={products} model={model} layout={settings.layout} columns={Number(settings.columns) || 4} mobile={2} label={settings.title} />
      </div>
    </Block>
  )
}
