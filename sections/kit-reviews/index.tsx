import { Reviews } from '@useyampi/store-components/reviews'
import { Hint, type Props } from '../../src/shared'

export default function KitReviews({ settings, model, preview }: Props) {
  if (model.page !== 'landing') return null
  const { rated } = model.product
  if (!rated?.ratings.total) return preview && <Hint>Este produto ainda não tem avaliações. A seção aparece quando ele tiver.</Hint>

  return (
    <div className="block feedback lp-reviews wrap" data-pad="m" data-style={model.settings.lp_reviews === 'top' ? 'top' : 'side'}>
      <Reviews {...rated} visible={settings.visible} labels={{ more: 'Ver mais avaliações', ...(settings.title && { title: settings.title }) }} />
    </div>
  )
}
