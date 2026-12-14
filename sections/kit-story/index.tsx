import { OFFER_ID } from '@useyampi/store-components/lib/landing'
import { RichText } from '@useyampi/store-components/rich-text'
import type { ImageValue } from '@useyampi/storefront-core/model'
import { GemArt } from '../../src/art'
import { Frame, Hint, isFirst, Ornament, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

export default function KitStory({ id, settings, model, preview }: Props) {
  if (model.page !== 'landing') return null
  const image = settings.image as ImageValue | null
  if (!image && !settings.title && !settings.text?.length) return preview && <Hint>Escolha uma imagem ou escreva um título e um texto nos campos da seção.</Hint>
  const priority = isFirst(model, id)

  return (
    <section className="landing-story wrap" data-flip={settings.image_position === 'right' || undefined}>
      <div className="landing-story-media">
        <Frame shape={model.settings.frame_shape}>
          {image ? <Image src={image.url} alt={image.alt ?? ''} fill sizes="(min-width: 900px) 44vw, 90vw" loading={priority ? 'eager' : undefined} fetchPriority={priority ? 'high' : undefined} /> : <GemArt />}
        </Frame>
      </div>
      <div className="landing-story-body">
        {settings.title && <h2>{settings.title}</h2>}
        {settings.title && <Ornament />}
        {settings.text?.length > 0 && <RichText value={settings.text} />}
        {settings.button && (
          <a className="button" href={`#${OFFER_ID}`}>
            {settings.button}
          </a>
        )}
      </div>
    </section>
  )
}
