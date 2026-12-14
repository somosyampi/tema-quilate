import { Questions } from '@useyampi/store-components/questions'
import { Reviews } from '@useyampi/store-components/reviews'
import { Hint, Ornament, type Props } from '../../src/shared'

export default function ProductFeedback({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  const { rated, questions, totals } = model.product
  const reviews = rated && rated.ratings.total > 0 && <Reviews {...rated} visible={settings.visible ?? 4} labels={{ title: 'Avaliações', more: 'Ver mais avaliações' }} />
  const asked = questions.length > 0 && <Questions questions={questions} labels={{ title: 'Dúvidas' }} />
  if (!reviews && !asked) return preview && <Hint>Esta peça ainda não tem avaliações nem dúvidas. A seção aparece quando tiver.</Hint>

  return (
    <section className="block feedback" data-scheme={settings.scheme || 'bg'} data-pad={settings.padding || 'm'}>
      <div className="wrap">
        {settings.title && (
          <header className="intro" data-align="center">
            <div className="intro-text">
              <h2>{settings.title}</h2>
              <Ornament />
            </div>
          </header>
        )}
        {reviews && asked ? (
          <div className="tabs">
            <input type="radio" name="feedback" id="aba-avaliacoes" className="tab-reviews" defaultChecked />
            <label htmlFor="aba-avaliacoes">
              Avaliações <span>{totals[0]}</span>
            </label>
            <input type="radio" name="feedback" id="aba-duvidas" className="tab-questions" />
            <label htmlFor="aba-duvidas">
              Dúvidas <span>{totals[1]}</span>
            </label>
            {reviews}
            {asked}
          </div>
        ) : (
          reviews || asked
        )}
      </div>
    </section>
  )
}
