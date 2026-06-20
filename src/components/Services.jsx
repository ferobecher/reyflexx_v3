import exterier from '../assets/svc-exterier.png'
import zateplenie from '../assets/svc-zateplenie.png'
import interier from '../assets/svc-interier.png'
import drevostavby from '../assets/svc-drevostavby.png'

const services = [
  { n: '01', title: 'Exteriér', img: exterier },
  { n: '02', title: 'Zateplenie', img: zateplenie },
  { n: '03', title: 'Interiér', img: interier },
  { n: '04', title: 'Drevostavby', img: drevostavby },
]

export default function Services() {
  return (
    <section className="services" id="sluzby">
      <div className="wrap">
        <div className="services__head">
          <div>
            <span className="eyebrow">Čo robíme</span>
            <h2 className="section-title" style={{ marginTop: 14 }}>Naše služby</h2>
          </div>
          <div className="buildline" style={{ maxWidth: 220 }} />
        </div>

        <div className="services__grid">
          {services.map((s) => (
            <article className="scard" key={s.n}>
              <span className="scard__index">{s.n} — {s.title}</span>
              <span className="scard__scrim" />
              <img src={s.img} alt={s.title} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
