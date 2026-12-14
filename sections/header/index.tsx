import { CartButton } from '@useyampi/store-components/cart'
import type { Category } from '@useyampi/store-components/lib/types'
import { SearchBox } from '@useyampi/store-components/search'
import type { Store } from '@useyampi/storefront-core/model'
import { Icon, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const CART_LABELS = { open_one: 'Abrir sacola, {count} peça', open_other: 'Abrir sacola, {count} peças' }
const STYLES = ['sidebar', 'classic', 'slim']

type Promotion = Store['promotions'][number]

function Tree({ categories, promotions }: { categories: Category[]; promotions: Promotion[] }) {
  return (
    <ul className="menu-list">
      {categories.map((category) =>
        category.children?.data.length ? (
          <li key={category.id}>
            <details>
              <summary>
                {category.name}
                <Icon name="chevron-down" />
              </summary>
              <ul>
                <li>
                  <Link href={`/categoria/${category.slug}`}>Ver tudo</Link>
                </li>
                {category.children.data.map((child) => (
                  <li key={child.id}>
                    <Link href={`/categoria/${category.slug}/${child.slug}`}>{child.name}</Link>
                  </li>
                ))}
              </ul>
            </details>
          </li>
        ) : (
          <li key={category.id}>
            <Link href={`/categoria/${category.slug}`}>{category.name}</Link>
          </li>
        ),
      )}
      {promotions.map((promotion) => (
        <li key={promotion.slug}>
          <Link href={`/promocao/${promotion.slug}`} className="nav-sale">
            {promotion.name}
          </Link>
        </li>
      ))}
    </ul>
  )
}

function Panel({ category }: { category: Category }) {
  const children = category.children?.data ?? []
  if (!children.length) return null

  return (
    <div className="nav-panel">
      <p className="nav-panel-title">{category.name}</p>
      <ul data-long={children.length > 8 || undefined}>
        {children.map((child) => (
          <li key={child.id}>
            <Link href={`/categoria/${category.slug}/${child.slug}`}>{child.name}</Link>
          </li>
        ))}
      </ul>
      <Link href={`/categoria/${category.slug}`} className="more">
        Ver tudo em {category.name}
        <Icon name="arrow-right" />
      </Link>
    </div>
  )
}

function Row({ categories, promotions }: { categories: Category[]; promotions: Promotion[] }) {
  return (
    <nav className="nav" aria-label="Principal">
      <ul>
        {categories.map((category) => (
          <li key={category.id}>
            <Link href={`/categoria/${category.slug}`}>
              {category.name}
              {category.children?.data.length ? <Icon name="chevron-down" /> : null}
            </Link>
            <Panel category={category} />
          </li>
        ))}
        {promotions.map((promotion) => (
          <li key={promotion.slug}>
            <Link href={`/promocao/${promotion.slug}`} className="nav-sale">
              {promotion.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Header({ settings, store, model }: Props) {
  const global = model.settings
  const style = STYLES.includes(global.header_style as string) ? (global.header_style as string) : 'sidebar'
  const promotions = settings.promotions !== false ? store.promotions : []
  const pages = settings.pages !== false ? store.pages : []
  const tagline = style !== 'slim' && settings.tagline ? <p className="tagline">{settings.tagline}</p> : null
  const logo = (
    <Link href="/" className="logo">
      {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes="280px" loading="eager" /> : store.name}
    </Link>
  )
  const toggle = (
    <button className="icon-button menu-toggle" popoverTarget="menu" aria-label="Abrir menu">
      <Icon name="menu" />
      <span className="menu-label">Menu</span>
    </button>
  )
  const search = (
    <button className="icon-button search-toggle" popoverTarget="busca" aria-label="Buscar">
      <Icon name="search" />
      <span className="search-label">Buscar</span>
    </button>
  )
  const cart = <CartButton labels={CART_LABELS} />

  return (
    <header
      className="site-header"
      data-header={style}
      data-sticky={global.header_sticky !== false || undefined}
      data-transparent={global.header_transparent || undefined}
      data-mobile-menu={global.mobile_menu}
      data-divider={settings.divider || undefined}
    >
      {style === 'sidebar' && (
        <div className="header-bar">
          {toggle}
          <div className="brand">
            {logo}
            {tagline}
          </div>
          {search}
          <nav className="rail-nav" aria-label="Principal">
            <Tree categories={store.categories} promotions={promotions} />
          </nav>
          {pages.length > 0 && (
            <ul className="rail-pages">
              {pages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
                </li>
              ))}
            </ul>
          )}
          <div className="header-actions">{cart}</div>
        </div>
      )}

      {style === 'classic' && (
        <>
          <div className="header-bar wrap">
            {toggle}
            {search}
            <div className="brand">
              {logo}
              {tagline}
            </div>
            <div className="header-actions">{cart}</div>
          </div>
          <div className="nav-row wrap">
            <Row categories={store.categories} promotions={promotions} />
          </div>
        </>
      )}

      {style === 'slim' && (
        <div className="header-bar wrap">
          {toggle}
          <div className="brand">{logo}</div>
          <div className="header-actions">
            {search}
            {cart}
          </div>
        </div>
      )}

      <div id="busca" popover="auto" className="search-panel">
        <div className="search-inner">
          <p className="eyebrow">O que você procura?</p>
          <SearchBox
            endpoint={model.searchUrl}
            storeId={store.id}
            complete={settings.search_complete !== false}
            popular={settings.search_popular !== false}
            terms={settings.search_terms?.split('\n')}
            panel="busca"
            labels={{ input: 'Buscar peças', ...(settings.search_placeholder && { placeholder: settings.search_placeholder }), ...(settings.search_title && { top: settings.search_title }) }}
          />
          <button className="icon-button search-close" popoverTarget="busca" popoverTargetAction="hide" aria-label="Fechar busca">
            <Icon name="close" />
          </button>
        </div>
      </div>

      <nav id="menu" popover="auto" className="menu" aria-label="Menu">
        <div className="menu-head">
          <p className="menu-brand">{store.name}</p>
          <button className="icon-button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Fechar menu">
            <Icon name="close" />
          </button>
        </div>
        <Tree categories={store.categories} promotions={promotions} />
        {pages.length > 0 && (
          <ul className="menu-pages">
            {pages.map((page) => (
              <li key={page.slug}>
                <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  )
}
