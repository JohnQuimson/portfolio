import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import GlitchText from './GlitchText.jsx';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { projects } from '../data/projects.js'
import { contacts } from '../data/content.js';
import WorkCard from './WorkCard.jsx';
import { TopoLayer } from './TopoBackground.jsx';
import useMediaQuery from '../hooks/useMediaQuery.js';

function Intro({ className = '' }) {
  return (
    <div className={`flex flex-col gap-7 ${className}`}>
      <h2 className="m-0 text-[clamp(48px,5.6vw,88px)] font-extrabold uppercase leading-[0.88] tracking-[-0.05em] stretch-wide">
        <GlitchText>Lavori</GlitchText>
        <br />
        {/* <GlitchText className="font-light tracking-[-0.02em] text-dim stretch-narrow">scelti</GlitchText> */}
      </h2>
      <p className="m-0 text-base leading-[1.55] text-muted">
        Dal lavoro in agenzia alle idee del fine settimana.
      </p>
      <span className="text-[13px] text-muted">
        <span className="text-accent">■</span> Lavoro{' '}
        <span className="text-dim">■</span> Personale
      </span>
    </div>
  );
}

// card finale con i contatti diretti (non è un link unico: dentro ci sono più link)
function NextCard({ className = '' }) {
  const links = [
    ['Email', `mailto:${contacts.email}`, contacts.email],
    ['LinkedIn', contacts.linkedin, 'LinkedIn ↗'],
    ['GitHub', contacts.github, 'GitHub ↗'],
    ['CV', contacts.cv, 'Scarica il CV ↓'],
  ];
  return (
    <div
      className={`@container flex shrink-0 flex-col justify-between gap-10 border border-line p-8 ${className}`}
    >
      <div className="flex flex-col gap-4">
        <span className="text-[clamp(20px,12.5cqi,58px)] font-extrabold uppercase leading-[0.9] tracking-[-0.05em] stretch-wide">
          Il vostro progetto?
        </span>
        <span className="text-[15px] text-accent">Parliamone →</span>
      </div>
      <ul className="m-0 flex list-none flex-col p-0 text-[15px]">
        {links.map(([label, href, text]) => (
          <li key={label} className="border-t border-line">
            <a
              href={href}
              {...(href.startsWith('http') || href.endsWith('.pdf') ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="flex min-h-11 items-center justify-between gap-4 py-2.5 transition-colors hover:text-accent"
            >
              <span className="text-[13px] text-dim">{label}</span>
              <span className="min-w-0 truncate">{text}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Desktop: la sezione si blocca e i lavori scorrono in orizzontale ---------- */
function PinnedWorks({ onPinLayout }) {
  const sectionRef = useRef(null);
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const rowRef = useRef(null);
  const [m, setM] = useState({ dist: 0, wh: 0, top: 0, vh: 0, st: 0, abs: 0 });
  const mRef = useRef(m);
  mRef.current = m;

  // misure: quanto deve scorrere la fila, altezza della parte bloccata, posizione della sezione
  useLayoutEffect(() => {
    const measure = () => {
      const sec = sectionRef.current,
        wrap = wrapRef.current,
        track = trackRef.current,
        row = rowRef.current;
      if (!sec || !wrap || !track || !row) return;
      const vh = window.innerHeight;
      const dist = Math.max(0, row.scrollWidth - track.clientWidth);
      const wh = Math.max(wrap.offsetHeight, vh);
      const top = Math.min(0, vh - wh);
      const st = sec.offsetTop;
      const abs = sec.getBoundingClientRect().top + window.scrollY;
      setM((p) =>
        p.dist === dist &&
        p.wh === wh &&
        p.top === top &&
        p.vh === vh &&
        p.st === st &&
        p.abs === abs
          ? p
          : { dist, wh, top, vh, st, abs },
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(rowRef.current);
    ro.observe(wrapRef.current);
    ro.observe(document.body);
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    if (m.dist > 0) onPinLayout({ st: m.st, wh: m.wh, dist: m.dist });
  }, [m, onPinLayout]);
  useEffect(() => () => onPinLayout(null), [onPinLayout]);

  // avanzamento 0 → 1 mentre la sezione è bloccata
  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, (y) => {
    const { abs, top, dist } = mRef.current;
    if (!dist) return 0;
    return Math.min(1, Math.max(0, (y - (abs - top)) / dist));
  });
  const rawX = useTransform(progress, (p) => -p * mRef.current.dist);
  const x = useSpring(rawX, { stiffness: 170, damping: 32, mass: 0.5 });

  // deformazione in base alla velocità (effetto "rush")
  const velocity = useVelocity(x);
  const rush = useSpring(useTransform(velocity, [-1800, 0, 1800], [1, 0, -1]), {
    stiffness: 300,
    damping: 40,
  });
  const skewX = useTransform(rush, (r) => r * -4);
  const scaleX = useTransform(rush, (r) => 1 + Math.abs(r) * 0.07);
  const bar = useTransform(x, (v) =>
    mRef.current.dist ? Math.min(1, -v / mRef.current.dist) : 0,
  );

  return (
    <section
      id="lavori"
      ref={sectionRef}
      className="relative"
      style={{ height: m.dist ? m.wh + m.dist : undefined }}
    >
      <div
        ref={wrapRef}
        className="sticky flex flex-col justify-center overflow-hidden bg-ink pb-10 pt-24"
        style={{ top: m.top, minHeight: m.vh || '100vh' }}
      >
        {/* copia ferma della mappa: lo sfondo non scorre mentre scorrono i lavori */}
        {m.dist > 0 && (
          <TopoLayer
            className="absolute left-0 w-full"
            style={{ top: -m.st, height: 'auto' }}
          />
        )}

        <div ref={trackRef} className="relative overflow-hidden py-7">
          <motion.div
            ref={rowRef}
            className="flex w-max items-center gap-16 pl-10 pr-[8vw]"
            style={{ x }}
          >
            <Intro className="w-[360px] shrink-0 pr-6" />
            {projects.map((p) => (
              <WorkCard key={p.id} project={p} skewX={skewX} scaleX={scaleX} />
            ))}
            <NextCard className="w-[380px] min-h-[600px]" />
          </motion.div>
        </div>

        <div className="relative mx-10 h-0.5 bg-line">
          <motion.div
            className="h-0.5 origin-left bg-accent"
            style={{ scaleX: bar }}
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- Telefono: lista verticale compatta, prime 3 + pulsante ---------- */
function StackedWorks({ onPinLayout }) {
  const [all, setAll] = useState(false);
  useEffect(() => onPinLayout(null), [onPinLayout]);
  const list = all ? projects : projects.filter((p) => p.featured);
  const hidden = projects.length - projects.filter((p) => p.featured).length;

  return (
    <section id="lavori" className="relative px-5 pb-20 pt-20">
      <Intro className="mb-12" />
      <div className="flex flex-col gap-9">
        {list.map((p) => (
          <WorkCard key={p.id} project={p} compact />
        ))}
        {!all && hidden > 0 && (
          <button
            type="button"
            onClick={() => setAll(true)}
            className="flex min-h-13 w-full items-center justify-center border border-paper bg-transparent text-[15px] font-medium text-paper"
          >
            Mostra altri {hidden} progetti ↓
          </button>
        )}
        <NextCard className="min-h-[280px]" />
      </div>
    </section>
  );
}

export default function Works({ onPinLayout }) {
  const wide = useMediaQuery('(min-width: 700px)');
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  return wide && !reduced ? (
    <PinnedWorks onPinLayout={onPinLayout} />
  ) : (
    <StackedWorks onPinLayout={onPinLayout} />
  );
}
