import hero from '../assets/hero-building.png'

export default function Hero() {
  return (
    <header className="hero" id="domov">
      <div className="wrap hero__grid">
        <div>
          <span className="eyebrow">Stavebná firma</span>
          <h1 className="hero__wordmark">REYFLEXX</h1>
          <div className="hero__city">Banská Bystrica</div>
          <p className="hero__lead">
            Komplexné stavebné a projektové služby — od základov a zateplenia
            cez interiéry až po drevostavby. Postaráme sa o každý detail.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#kontakt">Kontakt</a>
            <a className="btn btn--ghost" href="#sluzby">Galéria</a>
          </div>
        </div>

        <div className="hero__media">
          <div className="hero__frame">
            <span className="hero__corner" />
            <img src={hero} alt="Realizácia stavby – zateplenie, Banská Bystrica" />
            <span className="hero__tag">Realizácia · <b>Banská Bystrica</b></span>
          </div>
        </div>
      </div>
    </header>
  )
}
