// I lavori mostrati nella sezione "Lavori".
// - kind: "lavoro" | "indipendente" | "personale" (colore della riga in alto)
// - shot: quale finta schermata usare finché non c'è uno screenshot vero
// - image: percorso di uno screenshot vero in /public/projects (se c'è, sostituisce la finta schermata)
// - featured: su telefono si vedono subito solo i progetti "featured", gli altri col pulsante

export const projects = [
  {
    id: 'visori',
    kind: 'lavoro',
    label: 'Lavoro · LD Multimedia',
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
    id: 'comanda',
    kind: 'personale',
    label: 'Personale · con Jomar',
    year: 'In corso',
    title: 'Comanda',
    description:
      'Piattaforma per ristoranti all you can eat: si ordina dal tablet al tavolo, la cucina riceve tutto in coda. Nata per il sushi, pensata per qualsiasi locale.',
    stack: ['Next.js', 'FastAPI', 'Supabase'],
    result: 'Progetto a quattro mani con Jomar',
    stamp: 'In cantiere.',
    shot: 'comanda',
    featured: true,
  },
  {
    id: 'saba',
    kind: 'indipendente',
    label: 'Indipendente · per un amico',
    year: '2026',
    title: 'Saba Studio Tecnico',
    description:
      'Il sito di un geometra di Torino, dal mockup alla messa online. I lavori sono articoli che il cliente pubblica da solo, con galleria e luogo.',
    stack: ['WordPress', 'Elementor Pro v4'],
    result: 'sabastudiotecnico.it',
    stamp: 'Online.',
    shot: 'saba',
    url: 'https://sabastudiotecnico.it',
    featured: true,
  },
  {
    id: 'area-2fa',
    kind: 'indipendente',
    label: 'Indipendente',
    year: '2026',
    title: 'Area riservata 2FA',
    description:
      'Sito in PHP su hosting condiviso: login con codice TOTP, nuovi utenti approvati da un superadmin, file scaricabili solo da chi è dentro.',
    stack: ['PHP', 'TOTP', '[DATABASE]'],
    result: 'Login a due fattori + approvazione admin',
    stamp: 'Blindato.',
    shot: 'twofa',
  },
  {
    id: 'che-cima',
    kind: 'personale',
    label: 'Personale',
    year: 'In corso',
    title: 'Che cima è?',
    description:
      "Punti il telefono verso l'orizzonte e ti dice che montagna stai guardando. Solo le vette intorno a Torino, e funziona anche senza campo.",
    stack: ['PWA', 'offline-first', 'iPhone'],
    result: 'Funziona offline, anche in quota',
    stamp: 'Senza campo.',
    shot: 'peak',
  },
  {
    id: 'conto-monster',
    kind: 'personale',
    label: 'Personale',
    year: '2026',
    title: 'Conto Monster',
    description:
      'A pallavolo con gli amici si gioca una Monster a partita. Qualcuno doveva tenere i conti: web app con classifica e storico delle sfide.',
    stack: ['[STACK]', 'Vercel'],
    result: 'Basta discussioni su chi deve cosa',
    stamp: 'Conti chiari.',
    shot: 'monster',
  },
]

export const kindColor = {
  lavoro: 'var(--color-accent)',
  indipendente: 'var(--color-paper)',
  personale: 'var(--color-dim)',
}
