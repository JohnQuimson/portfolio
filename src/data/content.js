// Testi e dati delle altre sezioni. Le parti tra [parentesi quadre] sono da completare.

export const contacts = {
  email: 'john.quimson777@gmail.com', // [DA CAMBIARE] l'indirizzo che vuoi mostrare ai recruiter
  cv: '#', // es. '/cv-john-quimson.pdf' dopo averlo messo in /public
  github: 'https://github.com/JohnQuimson',
  linkedin: 'https://www.linkedin.com/in/john-henric-quimson-973827280/',
};

export const manifesto =
  'Costruisco interfacce che si usano davvero: dashboard in Vue, siti WordPress che i clienti aggiornano da soli e app per problemi veri — anche piccoli, tipo chi deve quante Monster a chi.';

export const skills = [
  {
    title: 'Interfacce',
    items: [
      ['Vue.js', 'ogni giorno', true],
      ['React · Next.js', 'progetti'],
      ['Tailwind · CSS', 'ogni giorno', true],
      ['JavaScript · TypeScript', '[LIVELLO]'],
    ],
  },
  {
    title: 'API e dati',
    items: [
      ['Node · Express.js', 'ogni giorno', true],
      ['FastAPI · Python', 'progetti'],
      ['Supabase · SQL', 'progetti'],
      ['PHP · autenticazione 2FA', 'progetti'],
    ],
  },
  {
    title: 'Siti per clienti',
    items: [
      ['WordPress · Elementor Pro', 'ogni giorno', true],
      ['Prismic', 'lavoro'],
      ['SEO tecnica · restyling', 'progetti'],
      ['Git · Vercel · Hostinger', 'deploy'],
    ],
  },
];

export const currentJob = {
  role: 'Full stack developer',
  company: 'LD Multimedia srl · Torino',
  period: 'ott 2024 — oggi',
  points: [
    'Dashboard per un percorso didattico con visori Meta Quest: video, quiz e risultati degli studenti',
    "Siti WordPress ed Elementor Pro per i clienti dell'agenzia",
    '[UN ALTRO RISULTATO CONCRETO]',
  ],
  stack: ['Vue.js', 'Express.js', 'WordPress', 'Elementor Pro'],
};

export const pastJob = {
  kind: 'Esperienza',
  period: 'lug — set 2024',
  title: 'Sviluppatore',
  org: 'FITEC srl',
  text: '[COSA FACEVI]',
};

export const education = [
  {
    period: '2024',
    title: 'Corso React',
    org: 'Experis Academy',
    text: '[PROGETTO FINALE]',
    wide: false,
  },
  {
    period: '2023 — 24',
    title: 'Corso full stack',
    org: 'Boolean',
    text: '[STACK, PROGETTO FINALE]',
    wide: true,
  },
  {
    period: '[ANNI]',
    title: 'Ingegneria Informatica',
    org: 'Politecnico di Torino',
    text: 'Percorso non concluso.',
    wide: false,
  },
];

export const passions = [
  {
    title: 'Basket',
    text: 'Gioco con i Fighters Trilogy. Divisa bianca davanti, rossa dietro.',
    tone: 'light',
  },
  {
    title: 'Pallavolo',
    text: '1v1, 2v2, 3v3 da Just Volleyball. Si gioca per una Monster: da lì è nato un progetto.',
    tone: 'accent',
  },
  {
    title: 'Montagna',
    text: "Sentieri a massimo un'ora da Torino, meglio con un ponticello su un ruscello e una meta in cima.",
    tone: 'green',
  },
];
