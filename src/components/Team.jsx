import shirt from '../assets/team-shirt.png'

export default function Team() {
  return (
    <section className="team" id="onas">
      <div className="wrap team__grid">
        <div className="team__media">
          <img src={shirt} alt="REYFLEXX tím" />
        </div>
        <div>
          <span className="eyebrow">O nás</span>
          <h2 className="team__title">Náš tím</h2>
          <p className="team__text">
            Zaoberáme sa komplexnými službami v oblasti nehnuteľností.
            Zabezpečujeme všetko od projektov a inštalácií až po posledný detail —
            spoľahlivo, načas a s dôrazom na kvalitu.
          </p>
          <a className="btn btn--primary" href="#sluzby">
            Služby
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
