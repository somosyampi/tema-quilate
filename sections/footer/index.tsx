import { Payments } from '@useyampi/store-components/payments'
import { whatsappUrl } from '@useyampi/store-components/topbar'
import { Icon, Ornament, withPayment, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const NETWORKS: Record<string, string> = { instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', youtube: 'YouTube', pinterest: 'Pinterest', twitter: 'X' }
const STYLES = ['columns', 'centered', 'monogram']

const cnpj = (digits: string) => digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')
const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((word) => /^\p{L}/u.test(word))
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')

export default function Footer({ settings, store, model }: Props) {
  const { company } = store
  const style = STYLES.includes(model.settings.footer_style as string) ? (model.settings.footer_style as string) : 'columns'
  const profiles = Object.entries(NETWORKS).flatMap(([network, label]) => {
    const url = settings[network] ? company.social[`${network}_url`] : null
    return url ? [{ network, label, url }] : []
  })
  const whatsapp = settings.whatsapp && company.whatsapp?.number ? company.whatsapp : null
  const phone = settings.phone && company.phone?.number ? company.phone : null
  const email = settings.email ? company.email : null
  const legal = [company.razao_social, company.cnpj && `CNPJ ${cnpj(company.cnpj)}`, company.address?.full_address].filter(Boolean)
  const promises = ((settings.promises ?? []) as Settings[]).flatMap((item) => {
    const text = withPayment(item.text, store)
    return text ? [{ icon: item.icon as string, text }] : []
  })
  const centered = style === 'centered'

  const logo = (
    <Link href="/" className="footer-logo">
      {store.logo_url && settings.logo ? <Image src={store.logo_url} alt={store.name} fill sizes="220px" /> : store.name}
    </Link>
  )
  const social = profiles.length > 0 && (
    <ul className="social" aria-label="Redes sociais">
      {profiles.map((profile) => (
        <li key={profile.network}>
          <a href={profile.url} target="_blank" rel="noopener" aria-label={profile.label} className="icon-button">
            <Icon name={profile.network} />
          </a>
        </li>
      ))}
    </ul>
  )
  const categories = settings.categories !== false && store.categories.length > 0 && (
    <nav aria-label="Categorias no rodapé" className="footer-col">
      <h2>{settings.categories_title || 'Peças'}</h2>
      <ul>
        {store.categories.map((category) => (
          <li key={category.id}>
            <Link href={`/categoria/${category.slug}`}>{category.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
  const pages = store.pages.length > 0 && (
    <nav aria-label="Atendimento" className="footer-col">
      <h2>{settings.pages_title || 'Atendimento'}</h2>
      <ul>
        {store.pages.map((page) => (
          <li key={page.slug}>
            <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
  const contact = (whatsapp || phone || email) && (
    <div className="footer-col">
      <h2>{settings.contact_title || 'Fale com a gente'}</h2>
      <ul>
        {whatsapp && (
          <li>
            <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener nofollow">
              WhatsApp {whatsapp.formated_number}
            </a>
          </li>
        )}
        {phone && (
          <li>
            <a href={`tel:+55${phone.number.replace(/\D/g, '')}`}>{phone.formated_number}</a>
          </li>
        )}
        {email && (
          <li>
            <a href={`mailto:${email}`}>{email}</a>
          </li>
        )}
      </ul>
    </div>
  )
  const promiseList = promises.length > 0 && (
    <ul className="footer-promises" aria-label="Vantagens da loja">
      {promises.map((promise, index) => (
        <li key={index}>
          <Icon name={promise.icon} />
          {promise.text}
        </li>
      ))}
    </ul>
  )

  return (
    <footer className="site-footer" data-style={style}>
      {!centered && promiseList && <div className="footer-top wrap">{promiseList}</div>}

      {centered ? (
        <div className="footer-crest wrap">
          <div className="footer-brand">
            {logo}
            <Ornament />
            {settings.description && store.description && <p>{store.description}</p>}
          </div>
          <div className="footer-cols">
            {categories}
            {pages}
            {contact}
          </div>
          {social}
          {promiseList}
        </div>
      ) : (
        <div className="footer-grid wrap">
          {style === 'monogram' && (
            <p className="monogram" aria-hidden="true">
              <span>{initials(store.name) || store.name.slice(0, 1)}</span>
            </p>
          )}
          <div className="footer-brand">
            {logo}
            {settings.description && store.description && <p>{store.description}</p>}
            {social}
          </div>
          {categories}
          {pages}
          {contact}
        </div>
      )}

      <div className="footer-bottom wrap">
        {settings.payments !== false && store.payments.length > 0 && <Payments payments={store.payments} />}
        <p className="footer-legal">
          © {new Date().getFullYear()} {store.name}
          {legal.map((item) => (
            <span key={item}> · {item}</span>
          ))}
        </p>
      </div>
    </footer>
  )
}
