import { motion } from 'motion/react'
import { passions } from '../data/content.js'
import GlitchText from './GlitchText.jsx'
import { Reveal, SectionTitle } from './Reveal.jsx'

const tones = {
  light: 'bg-paper text-ink',
  accent: 'bg-accent text-ink',
  green: 'bg-[#1B2420] text-paper',
}

export default function Passions() {
  return (
    <section id="me" className="relative">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-30">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <SectionTitle className="text-[clamp(40px,6vw,96px)]">
            <GlitchText>Fuori dal</GlitchText>
            <br />
            <GlitchText>codice</GlitchText>
          </SectionTitle>
          <p className="m-0 max-w-[380px] text-base leading-[1.55] text-muted">
            24 anni, Santa Rita, Torino. Gioco in squadra anche fuori dall'ufficio.
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
          {passions.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6, rotate: -0.6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className={`relative flex min-h-60 flex-col justify-end overflow-hidden p-7 md:min-h-80 ${tones[p.tone]}`}
              >
                {p.tone === 'green' && (
                  <svg
                    viewBox="0 0 300 300"
                    aria-hidden="true"
                    className="absolute -right-10 -top-10 h-60 w-60 fill-none stroke-paper opacity-25"
                  >
                    <ellipse cx="150" cy="150" rx="130" ry="100" />
                    <ellipse cx="160" cy="145" rx="95" ry="70" />
                    <ellipse cx="168" cy="140" rx="60" ry="42" />
                    <ellipse cx="174" cy="136" rx="26" ry="18" />
                  </svg>
                )}
                <div className="relative">
                  <div className="text-[46px] font-extrabold uppercase leading-[0.9] stretch-narrow lg:text-[60px]">{p.title}</div>
                  <p className={`mt-3 mb-0 text-base leading-normal ${p.tone === 'green' ? 'text-muted' : ''}`}>{p.text}</p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
