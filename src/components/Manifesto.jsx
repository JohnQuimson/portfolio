import { manifesto } from '../data/content.js'

// parola del manifesto da colorare d'arancione (scritta come nel testo, punteggiatura compresa)
const highlight = 'davvero:'

export default function Manifesto() {
  return (
    <section className="relative px-5 pb-20 pt-24 md:px-10 md:pb-28 md:pt-36">
      <p className="mx-auto my-0 max-w-[1440px] text-[clamp(32px,4.6vw,68px)] font-semibold leading-[1.08] tracking-[-0.035em]">
        {manifesto.split(' ').map((w, i) => (
          <span key={i} className={w === highlight ? 'text-accent' : undefined}>
            {w}{' '}
          </span>
        ))}
      </p>
    </section>
  )
}
