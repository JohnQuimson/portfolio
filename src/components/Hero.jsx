import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import GlitchText from './GlitchText.jsx';

const ease = [0.2, 0.8, 0.1, 1];

function Line({ children, delay }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={{ y: '108%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef(null);
  // quando si esce dall'hero il nome si rimpicciolisce e sfuma
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.15]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative mx-auto flex max-w-[1440px] flex-col justify-between gap-9 px-5 pb-16 pt-14 md:px-10 min-[1100px]:min-h-[860px] min-[1100px]:gap-12"
    >
      <div>
        <span className="inline-block bg-paper px-3.5 py-2.5 text-[13px] font-medium text-ink">
          Disponibile → Sede, ma preferibile ibrido o remoto
        </span>
      </div>

      <motion.div
        className="relative"
        style={{ scale, y, opacity, transformOrigin: '0% 0%' }}
      >
        <p className="mb-5 text-[15px] text-accent">Full stack web developer</p>
        <h1 className="relative z-10 m-0 text-[clamp(30px,13.5vw,212px)] font-extrabold uppercase leading-[0.84] tracking-[-0.055em] stretch-wide">
          <Line delay={0}>
            <GlitchText delay="1.1s">John H.</GlitchText>
          </Line>
          <Line delay={0.12}>
            <GlitchText delay="1.16s">Quimson</GlitchText>
          </Line>
        </h1>

        {/* foto: appoggiata sotto il cognome su desktop, sotto il nome su schermi più piccoli */}
        <motion.div
          className="relative z-0 ml-auto mt-7 w-[min(78%,420px)] min-[1100px]:absolute min-[1100px]:left-[clamp(160px,44%,640px)] min-[1100px]:top-[calc(100%-36px)] min-[1100px]:m-0 min-[1100px]:w-[clamp(180px,24vw,340px)]"
          initial={{ opacity: 0, y: 40, rotate: -9 }}
          animate={{ opacity: 1, y: 0, rotate: -3 }}
          transition={{ duration: 0.9, ease, delay: 0.5 }}
        >
          <motion.img
            src="/foto.jpg"
            alt="John Quimson"
            className="block aspect-[5/3] w-full object-cover object-[50%_30%] shadow-[0_24px_60px_rgba(0,0,0,.55)]"
            animate={{ y: [0, -12, 0], rotate: [0, 1.5, 0] }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1.4,
            }}
          />
        </motion.div>
      </motion.div>

      <div className="relative flex flex-wrap items-end justify-between gap-8">
        <p className="m-0 max-w-[540px] text-[22px] leading-[1.4] text-muted">
          <span className="text-paper">Due anni da full stack</span> tra Vue,
          React, Laravel e Node. Cerco un team dove crescere, a Torino, ibrido o
          da remoto.
        </p>
        <div className="flex flex-wrap gap-3 text-[15px] font-medium">
          <a
            href="#lavori"
            className="flex min-h-11 items-center bg-accent px-5 py-4 text-ink"
          >
            Vedi i lavori ↓
          </a>
          <a
            href="#contatti"
            className="flex min-h-11 items-center border border-paper px-5 py-4 transition-colors hover:bg-paper hover:text-ink"
          >
            Contattami
          </a>
        </div>
      </div>
    </section>
  );
}
