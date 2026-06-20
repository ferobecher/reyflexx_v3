import { useState } from 'react'

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" />
    </svg>
  )
}
function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  )
}

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const submit = () => {
    // TODO: wire up to an email service / backend endpoint
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section className="contact" id="kontakt">
      <div className="wrap">
        <div className="contact__head">
          <p className="contact__sub">Spojte sa s nami cez</p>
          <h2 className="contact__title">Kontaktný formulár</h2>
        </div>

        <div className="contact__grid">
          {/* form */}
          <div className="form">
            <div className="form__row">
              <input className="field" placeholder="Meno a priezvisko" value={form.name} onChange={update('name')} />
              <input className="field" placeholder="E-mail" type="email" value={form.email} onChange={update('email')} />
            </div>
            <textarea className="field" placeholder="Správa" value={form.message} onChange={update('message')} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <button className="btn btn--primary" onClick={submit}>Odoslať</button>
              {sent && <span className="form__sent">Ďakujeme — ozveme sa vám čoskoro.</span>}
            </div>
          </div>

          {/* details */}
          <div className="coords">
            <div>
              <div className="coord__label">alebo priamo</div>
              <div className="coord__row"><MailIcon /><a href="mailto:info@reyflexx.com">info@reyflexx.com</a></div>
              <div className="coord__row" style={{ marginTop: 10 }}><PhoneIcon /><a href="tel:+421915452465">+421 915 452 465</a></div>
            </div>

            <div className="hours">
              <div className="coord__label">Otváracie hodiny</div>
              <p><b>Pondelok – Piatok</b><br />8:00 – 17:00: pracovná doba<br />17:00 – 19:00: odpovieme na telefonát alebo mail</p>
              <p>Cez víkend a sviatky vás poprosíme kontaktovať mailom.</p>
            </div>

            <div className="invoice">
              <div className="coord__label">Fakturačné údaje</div>
              <p>REYFLEXX stavebná a projektová činnosť s.r.o.</p>
              <p>Pod Rybou 877/26, 974 01 Banská Bystrica</p>
              <p>IČO: 54 582 393</p>
              <p>IČ DPH: SK 2121723351</p>
            </div>
          </div>
        </div>

        <div className="quote">
          <div className="quote__text">…a doručíme vám cenovú ponuku!</div>
          <div className="buildline" />
        </div>
      </div>
    </section>
  )
}
