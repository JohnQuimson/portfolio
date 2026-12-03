# Portfolio — John Quimson

React + Vite + Tailwind CSS v4, animazioni con Motion (ex Framer Motion), scorrimento morbido con Lenis.

## Avvio in locale

```bash
npm install
npm run dev
```

Poi apri l'indirizzo che compare nel terminale (di solito http://localhost:5173).

## Dove cambiare i contenuti

- `src/data/projects.js` — i lavori. Per mettere uno screenshot vero: copia l'immagine in `public/projects/` e aggiungi al progetto `image: '/projects/nome-file.jpg'`.
- `src/data/content.js` — email, link a CV/GitHub/LinkedIn, competenze, percorso, passioni. Le parti tra `[parentesi quadre]` sono da completare.
- `public/foto.jpg` — la foto nell'hero.
- Il CV: mettilo in `public/` (es. `public/cv-john-quimson.pdf`) e imposta `cv: '/cv-john-quimson.pdf'` in `content.js`.

## Struttura

```
src/
  App.jsx                 layout + scorrimento morbido (Lenis)
  index.css               colori, font, glitch, cursore, bollini
  data/                   contenuti (lavori, percorso, competenze, mappa topografica)
  components/
    Nav, Hero, Manifesto, Works, Skills, Journey, Passions, Contact
    WorkCard              card di un lavoro (bollino + deformazione allo scroll)
    shots/Shots.jsx       finte schermate dei progetti
    TopoBackground        curve di livello su tutta la pagina
    GlitchText            titoli con effetto glitch
    PeakCursor            cursore a forma di vetta
```

## Pubblicazione su Vercel

1. Crea un repository su GitHub e carica il progetto (`git init`, `git add .`, `git commit -m "portfolio"`, `git push`).
2. Su vercel.com accedi con GitHub → **Add New… → Project** → scegli il repository.
3. Vercel riconosce Vite da solo (build: `npm run build`, cartella: `dist`). Premi **Deploy**.

Ogni `git push` successivo aggiorna il sito automaticamente.
