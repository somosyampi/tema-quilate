import type { Banner } from '@useyampi/store-components/lib/home'
import { GemArt } from '../../src/art'
import { Actions, Art, Block, Frame, isFirst, Ornament, Rich, type Props } from '../../src/shared'

export default function ImageText({ id, settings, store, model }: Props) {
  const banners = (settings.banners as Banner[]).slice(0, 2)
  const [main, detail] = banners

  return (
    <Block settings={settings} name="image-text">
      <div className="image-text-grid wrap" data-flip={settings.flip || undefined} data-media={settings.media_width} data-valign={settings.valign} data-ratio={settings.ratio}>
        <div className="image-text-media">
          <Frame shape={model.settings.frame_shape}>
            {main ? <Art banner={main} store={store} sizes="(min-width: 900px) 46vw, 100vw" priority={isFirst(model, id)} portrait /> : <GemArt />}
          </Frame>
          {detail && (
            <span className="image-text-detail">
              <Art banner={detail} store={store} sizes="(min-width: 900px) 18vw, 40vw" portrait />
            </span>
          )}
        </div>
        <div className="image-text-body">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && <h2>{settings.title}</h2>}
          {settings.title && <Ornament />}
          <Rich value={settings.text} />
          <Actions settings={settings} store={store} />
        </div>
      </div>
    </Block>
  )
}
