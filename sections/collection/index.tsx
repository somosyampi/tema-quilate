import type { CollectionValue } from '@useyampi/storefront-core/model'
import { Fragment } from 'react'
import { ExampleProducts, Products } from '../../src/card'
import { Block, Hint, Intro, More, type Props } from '../../src/shared'

export default function Collection({ id, settings, model, preview }: Props) {
  const columns = Number(settings.columns) || 4
  const mobile = Number(settings.columns_mobile) || 2
  const tabs = (
    [
      [settings.collection, settings.tab],
      [settings.collection_2, settings.tab_2],
      [settings.collection_3, settings.tab_3],
    ] as [CollectionValue | null, string | null][]
  ).flatMap(([collection, tab]) => (collection?.products.length ? [{ collection, label: tab || collection.name }] : []))

  if (!tabs.length)
    return (
      preview && (
        <Block settings={settings} name="shelf">
          <div className="wrap">
            <Intro settings={{ ...settings, title: settings.title || 'Vitrine de coleção' }} />
            <ExampleProducts model={model} columns={columns} count={columns} />
            <Hint>Escolha uma coleção para mostrar as peças dela. Com duas ou três, a vitrine vira abas.</Hint>
          </div>
        </Block>
      )
    )

  const [first] = tabs
  const more = (collection: CollectionValue) => settings.link_label && <More href={`/colecao/${collection.slug}`} label={settings.link_label} />
  const grid = (collection: CollectionValue) => <Products products={collection.products} model={model} layout={settings.layout} columns={columns} mobile={mobile} label={collection.name} />

  if (tabs.length === 1)
    return (
      <Block settings={settings} name="shelf">
        <div className="wrap">
          <Intro settings={{ ...settings, title: settings.title || first.collection.name }} link={more(first.collection)} />
          {grid(first.collection)}
        </div>
      </Block>
    )

  return (
    <Block settings={settings} name="shelf">
      <div className="wrap">
        <Intro settings={settings} />
        <div className="shelf-tabs" data-align={settings.align}>
          {tabs.map((tab, index) => (
            <Fragment key={tab.collection.id}>
              <input type="radio" name={`vitrine-${id}`} id={`vitrine-${id}-${index}`} defaultChecked={index === 0} />
              <label htmlFor={`vitrine-${id}-${index}`}>{tab.label}</label>
            </Fragment>
          ))}
          {tabs.map((tab) => (
            <div key={tab.collection.id} className="shelf-panel">
              {grid(tab.collection)}
              {more(tab.collection)}
            </div>
          ))}
        </div>
      </div>
    </Block>
  )
}
