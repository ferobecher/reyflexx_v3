# REYFLEXX — web

Vite + React rebuild of the REYFLEXX (stavebná a projektová činnosť, Banská Bystrica)
single-page site. Redesigned for a cleaner, more disciplined layout while keeping the
brand's navy + gold identity.

## Spustenie / Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

Node 18+ recommended.

## Štruktúra

```
src/
  App.jsx              page composition
  index.css            full design system (tokens + all sections)
  components/
    Nav.jsx            sticky header
    Hero.jsx           hero (wordmark + building photo)
    Team.jsx           "Náš tím" / o nás
    Services.jsx       4-card services grid
    Projektovanie.jsx  blueprint feature
    Contact.jsx        form + contact details + hours + invoice
    Footer.jsx         menu, social, contact, copyright
  assets/              images
```

## ⚠️ Obrázky / Images

The images in `src/assets/` were extracted from screenshots, so they are
**low-resolution placeholders** and some still carry the old baked-in text labels.
Replace them with your original high-res photos (same filenames) for production:

- `hero-building.png`, `team-shirt.png`, `blueprint.png`, `logo.png`
- `svc-exterier.png`, `svc-zateplenie.png`, `svc-interier.png`, `svc-drevostavby.png`

The service-card titles are now drawn by the app (the `01 — Exteriér` tags), so you can
use **clean photos without text** for those four — the labels will still show correctly.

## Kontaktný formulár

The form currently just shows a confirmation message. To actually receive submissions,
wire the `submit()` handler in `Contact.jsx` to an email service (e.g. Formspree, Resend,
EmailJS) or your own backend endpoint.

## Čo sa zmenilo oproti pôvodnému návrhu

- Scattered, misaligned service images → uniform aligned 2×2 grid.
- Rainbow REYFLEXX wordmark → restrained white→gold gradient.
- Neon-blue glowing form inputs → subtle bordered fields with gold focus.
- Inconsistent spacing / dead space → consistent vertical rhythm.
- Added monospace "technical" labels referencing the projektovanie theme.
- Fully responsive down to mobile, keyboard focus states, reduced-motion support.
- Fixed typo: "komletnú" → "kompletnú".
"# reyflexx_v3" 
