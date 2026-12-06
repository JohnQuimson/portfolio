// Testi e dati delle altre sezioni. Le parti tra [parentesi quadre] sono da completare.

export const contacts = {
  phone: '+39 320 149 8436',
  email: 'john.quimson777@gmail.com', // [DA CAMBIARE] l'indirizzo che vuoi mostrare ai recruiter
  cv: '/cv-john-quimson.pdf', // il PDF sta in /public: per aggiornarlo basta sostituire il file
  github: 'https://github.com/JohnQuimson',
  linkedin: 'https://www.linkedin.com/in/john-henric-quimson-973827280/',
};

export const manifesto =
  'Le cose fatte bene non le noti: risolvono un problema e spariscono. Mi piace costruire così, partendo dalle piccole seccature di ogni giorno.';

export const skills = [
  {
    title: 'Interfacce',
    items: [
      ['Vue.js', '', true],
      ['React · Next.js', ''],
      ['Tailwind · CSS', '', true],
      ['JavaScript · TypeScript', ''],
    ],
  },
  {
    title: 'API e dati',
    items: [
      ['Node · Express.js', '', true],
      ['FastAPI · Python', ''],
      ['Supabase · SQL', ''],
      ['PHP', ''],
    ],
  },
  {
    title: 'Web e CMS',
    items: [
      ['WordPress · Elementor Pro', '', true],
      ['Prismic', ''],
      ['SEO tecnica · restyling', ''],
      ['Git · Vercel · Hostinger', ''],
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
    'Dashboard per la gestione delle licenze: attivazioni, scadenze e clienti in un unico posto',
  ],
  stack: ['Vue.js', 'Express.js', 'WordPress', 'Elementor Pro'],
};

export const pastJob = {
  kind: 'Esperienza',
  period: 'lug — set 2024',
  title: 'Sviluppatore Web Full-stack',
  org: 'FITEC srl',
  text: 'Applicazioni web con funzionalità di intelligenza artificiale, più supporto e manutenzione di progetti esistenti.',
};

export const education = [
  {
    period: '2024',
    title: 'Corso React',
    org: 'Experis Academy',
    text: '240 ore',
    wide: false,
  },
  {
    period: '2023 — 24',
    title: 'Corso full stack',
    org: 'Boolean',
    text: '700 ore',
    wide: true,
  },
  {
    period: '2021',
    title: 'Ingegneria Informatica',
    org: 'Politecnico di Torino',
    text: 'Percorso non concluso.',
    wide: false,
  },
];

export const passions = [
  {
    title: 'Basket',
    text: 'Più di dieci anni da agonista: allenamenti, partite e un sacco di lavoro di squadra.',
    tone: 'light',
  },
  {
    title: 'Pallavolo',
    text: 'Un anno di pallavolo: ho imparato che il punto più bello è quello costruito da tutti.',
    tone: 'accent',
  },
  {
    title: 'Montagna',
    text: 'È il posto dove mi sento più vivo. Fiato corto, gambe che bruciano e una vista che ripaga tutto.',
    tone: 'green',
  },
];
