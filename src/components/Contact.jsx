import { contacts } from '../data/content.js'
import GlitchText from './GlitchText.jsx'
import { SectionTitle } from './Reveal.jsx'

export default function Contact() {
  return (
    <footer id="contatti" className="relative">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-22 px-5 pb-10 pt-24 md:px-10 md:pt-36">
        <div className="flex flex-col gap-7">
          <a href={`mailto:${contacts.email}`} className="block">
            <SectionTitle className="text-[clamp(32px,10.5vw,176px)] leading-[0.85]">
              <GlitchText>Scrivimi</GlitchText>
              <span className="text-accent">.</span>
            </SectionTitle>
          </a>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <p className="m-0 max-w-[560px] text-xl leading-[1.45] text-muted">
              Cerco un ruolo full stack, ibrido o da remoto (in sede se a Torino). Rispondo entro un giorno.
            </p>
            <div className="flex flex-wrap gap-3 text-[15px] font-medium">
              <a href={contacts.cv} target="_blank" rel="noreferrer" className="flex min-h-11 items-center bg-accent px-5 py-4 text-ink">
                Scarica CV ↓
              </a>
              <a
                href={`mailto:${contacts.email}`}
                className="flex min-h-11 items-center border border-paper px-5 py-4 transition-colors hover:bg-paper hover:text-ink"
              >
                Invia una mail
              </a>
              <a
                href={`tel:${contacts.phone.replace(/\s/g, '')}`}
                className="flex min-h-11 items-center border border-paper px-5 py-4 transition-colors hover:bg-paper hover:text-ink"
              >
                Chiamami
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-7">
            <a href={`mailto:${contacts.email}`} className="hover:text-accent">
              {contacts.email}
            </a>
            <a href={`tel:${contacts.phone.replace(/\s/g, '')}`} className="hover:text-accent">
              {contacts.phone}
            </a>
          </div>
          <div className="flex gap-7">
            <a href={contacts.github} className="hover:text-accent">
              GitHub ↗
            </a>
            <a href={contacts.linkedin} className="hover:text-accent">
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
