function Social({ label, d, viewBox = '0 0 24 24' }) {
  return (
    <a href="#" aria-label={label}>
      <svg width="20" height="20" viewBox={viewBox} fill="currentColor"><path d={d} /></svg>
    </a>
  )
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__col">
          <h4>Menu</h4>
          <div className="footer__rule" />
          <nav className="footer__nav">
            <a href="#domov">Domov</a>
            <a href="#sluzby">Služby</a>
            <a href="#onas">O nás</a>
            <a href="#kontakt">Kontakt</a>
          </nav>
        </div>

        <div className="footer__social">
          <Social label="Facebook" d="M14 9h3V5h-3c-2.2 0-4 1.8-4 4v2H7v4h3v8h4v-8h3l1-4h-4V9c0-.6.4-1 1-1Z" />
          <Social label="Instagram" d="M12 2c2.7 0 3 0 4.1.1 1 0 1.7.2 2.3.4.6.3 1.1.6 1.6 1.1s.8 1 1.1 1.6c.2.6.4 1.3.4 2.3C21.6 9 21.6 9.3 21.6 12s0 3-.1 4.1c0 1-.2 1.7-.4 2.3-.3.6-.6 1.1-1.1 1.6s-1 .8-1.6 1.1c-.6.2-1.3.4-2.3.4-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-1 0-1.7-.2-2.3-.4a4.3 4.3 0 0 1-1.6-1.1 4.3 4.3 0 0 1-1.1-1.6c-.2-.6-.4-1.3-.4-2.3C2.4 15 2.4 14.7 2.4 12s0-3 .1-4.1c0-1 .2-1.7.4-2.3.3-.6.6-1.1 1.1-1.6s1-.8 1.6-1.1c.6-.2 1.3-.4 2.3-.4C9 2.4 9.3 2.4 12 2.4Zm0 3.2A6.8 6.8 0 1 0 12 18.8 6.8 6.8 0 0 0 12 5.2Zm0 11.2A4.4 4.4 0 1 1 12 7.6a4.4 4.4 0 0 1 0 8.8Zm7-11.6a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0Z" />
          <Social label="LinkedIn" d="M6.5 8H3.7v12h2.8V8Zm.2-3.1a1.6 1.6 0 1 1-3.3 0 1.6 1.6 0 0 1 3.3 0ZM20.3 20h-2.8v-5.9c0-1.4 0-3.2-2-3.2s-2.2 1.5-2.2 3.1V20H10.5V8h2.7v1.6h.1c.4-.7 1.3-1.5 2.8-1.5 3 0 3.5 2 3.5 4.5V20Z" />
        </div>

        <div className="footer__col footer__contact">
          <h4 style={{ textAlign: 'inherit' }}>Kontakt</h4>
          <div className="footer__rule" style={{ marginLeft: 'auto' }} />
          <p><a href="mailto:info@reyflexx.com">info@reyflexx.com</a></p>
          <p><a href="tel:+421915452465">+421 915 452 465</a></p>
        </div>
      </div>

      <div className="footer__bar">
        Copyright © 2024 REYFLEXX stavebná a projektová činnosť s.r.o. · Všetky práva vyhradené.
      </div>
    </footer>
  )
}
