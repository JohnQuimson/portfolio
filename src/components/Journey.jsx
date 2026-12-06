import { contacts, currentJob, education, pastJob } from '../data/content.js'
import GlitchText from './GlitchText.jsx'
import { Reveal, SectionTitle } from './Reveal.jsx'

const date = 'font-mono'

function Small({ kind, period, title, org, text }) {
  return (
    <>
      <div className="flex justify-between gap-3 text-[13px] text-dim">
        <span>{kind}</span>
        <span className={date}>{period}</span>
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className="m-0 text-[26px] font-bold leading-[1.05] tracking-[-0.03em]">{title}</h3>
        <span className="text-[13px] text-muted">{org}</span>
        <p className="mt-1.5 mb-0 text-sm leading-normal text-dim">{text}</p>
      </div>
    </>
  )
}

const cell = 'relative flex flex-col justify-between gap-5 overflow-hidden border border-line p-7'

export default function Journey() {
  return (
    <section id="percorso" className="relative">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-16 px-5 py-20 md:px-10 md:py-30">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle className="text-[clamp(44px,7vw,112px)]">
            <GlitchText>Percorso</GlitchText>
          </SectionTitle>
          <a
            href={contacts.cv} target="_blank" rel="noreferrer"
            className="flex min-h-11 items-center border border-paper px-5 py-4 text-[15px] transition-colors hover:bg-paper hover:text-ink"
          >
            CV completo (PDF) ↓
          </a>
        </div>

        {/* griglia a blocchi: lavoro attuale grande, poi anni, esperienza precedente e formazione */}
        <div className="grid grid-flow-row-dense auto-rows-[minmax(260px,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal className={`${cell} border-t-2 border-t-accent bg-card p-10 sm:col-span-2 lg:row-span-2`}>
            <div className="flex flex-wrap justify-between gap-3 text-[13px]">
              <span className="text-accent">Esperienza · attuale</span>
              <span className={`flex items-center gap-2.5 text-accent ${date}`}>
                <span className="blink h-2 w-2 rounded-full bg-accent" />
                {currentJob.period}
              </span>
            </div>
            <div className="flex flex-col gap-5">
              <div>
                <h3 className="m-0 text-[clamp(40px,4vw,56px)] font-extrabold leading-[0.95] tracking-[-0.05em] stretch-semi">
                  {currentJob.role}
                </h3>
                <span className="mt-3 block text-sm text-muted">{currentJob.company}</span>
              </div>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {currentJob.points.map((pt) => (
                  <li key={pt} className="flex gap-3.5 text-base leading-normal text-muted">
                    <span className="text-accent">→</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 text-[13px] text-muted">
                {currentJob.stack.map((t) => (
                  <span key={t} className="border border-line px-2.5 py-1.5">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className={`${cell} border-accent bg-accent text-ink lg:row-span-2`}>
            <span className="text-[13px]">In azienda</span>
            <div>
              <div className="text-[120px] font-extrabold leading-[0.8] tracking-[-0.06em] stretch-wide">2+</div>
              <span className="mt-3 block text-base font-semibold">anni di sviluppo full stack</span>
            </div>
          </Reveal>

          <Reveal delay={0.16} className={`${cell} bg-card lg:row-span-2`}>
            <Small {...pastJob} />
          </Reveal>

          {education.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.08} className={`${cell} ${e.wide ? 'sm:col-span-2' : ''}`}>
              <Small kind="Formazione" {...e} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
