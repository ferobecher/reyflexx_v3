import blueprint from '../assets/blueprint.png'

export default function Projektovanie() {
  return (
    <section className="proj">
      <div className="wrap proj__inner">
        <div className="proj__media">
          <img src={blueprint} alt="Projektová dokumentácia – pôdorysy" />
        </div>
        <h2 className="proj__title">
          Kvalitné <b>projektovanie</b><br />je základ úspešnej stavby.
        </h2>
        <p className="proj__text">
          Ponúkame kompletnú 2D projekciu, 3D vizualizáciu a administratívu —
          všetko potrebné pre hladký priebeh vašej stavby.
        </p>
        <a className="btn btn--ghost" href="#kontakt">Galéria</a>
      </div>
    </section>
  )
}
