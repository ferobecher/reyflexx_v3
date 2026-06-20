import logo from '../assets/logo.png'

const links = [
  { label: 'Domov', href: '#domov' },
  { label: 'Služby', href: '#sluzby' },
  { label: 'O nás', href: '#onas' },
  { label: 'Kontakt', href: '#kontakt' },
]

export default function Nav() {
  return (
    <nav className="nav">
      <div className="wrap nav__inner">
        <a className="nav__brand" href="#domov">
          <img className="nav__logo" src={logo} alt="REYFLEXX" />
          <span className="nav__name">REYFLEXX</span>
        </a>

        <div className="nav__links">
          {links.map((l) => (
            <a key={l.href} className="nav__link" href={l.href}>{l.label}</a>
          ))}
        </div>

        <a className="nav__cta" href="#kontakt">Kontakt</a>
      </div>
    </nav>
  )
}
