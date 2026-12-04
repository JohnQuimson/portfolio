// I lavori mostrati nella sezione "Lavori".
// - kind: "lavoro" | "personale" (colore della riga in alto)
// - shot: quale finta schermata usare finché non c'è uno screenshot vero
// - image: percorso di uno screenshot vero in /public/projects (se c'è, sostituisce la finta schermata)
// - featured: su telefono si vedono subito solo i progetti "featured", gli altri col pulsante

export const projects = [
  {
    id: 'visori',
    kind: 'lavoro',
    label: 'Lavoro',
    year: '2025',
    title: 'Visori in classe',
    description:
      "Dashboard per un percorso didattico con Meta Quest: gli studenti guardano video e rispondono ai quiz, l'insegnante gestisce le domande e vede i risultati.",
    stack: ['Vue.js', 'Express.js', 'Meta Quest'],
    result: 'Usata in un percorso didattico con le scuole',
    stamp: 'In aula.',
    shot: 'vr',
    featured: true,
  },
  {
    id: 'immobiliare',
    kind: 'lavoro',
    label: 'Lavoro',
    year: '2026',
    title: 'Agenzia Immobiliare',
    description:
      "Il sito di un'agenzia immobiliare, con un gestionale dove il cliente carica e aggiorna gli immobili da solo: foto, prezzo, zona e dettagli.",
    stack: ['Vue.js', 'Express.js', 'MySQL'],
    result: 'Restyling del vecchio sito',
    stamp: 'Chiavi in mano.',
    shot: 'immobiliare',
    image: '/projects/immobiliare.jpg',
    featured: true,
  },
  {
    id: 'area-2fa',
    kind: 'personale',
    label: 'Personale',
    year: '2026',
    title: 'Area riservata 2FA',
    description:
      'Dashboard per gestire licenze: login con codice TOTP, nuovi utenti approvati da un superadmin, file scaricabili solo da chi è dentro.',
    stack: ['PHP', 'TOTP', 'MySQL'],
    result: 'Login a due fattori + approvazione admin',
    stamp: 'Blindato.',
    shot: 'twofa',
    image: '/projects/area-2fa.jpg',
  },
  {
    id: 'sette-online',
    kind: 'personale',
    label: 'Personale',
    year: '2026',
    title: '7 Online',
    description:
      "Il gioco di carte con cui io e i miei amici siamo cresciuti. Adesso per impegni vari alcuni li vedo poco, così l'ho portato online: si gioca quando si può, senza doversi organizzare.",
    stack: ['[STACK]'],
    result: 'La partita continua anche a distanza',
    stamp: 'Tocca a te.',
    shot: 'seven',
  },
];

export const kindColor = {
  lavoro: 'var(--color-accent)',
  personale: 'var(--color-dim)',
};
