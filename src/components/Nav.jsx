import { motion, useScroll } from 'motion/react'
import { contacts } from '../data/content.js'

const links = [
  ['#lavori', 'Lavori'],
  ['#competenze', 'Competenze'],
  ['#percorso', 'Percorso'],
  ['#me', 'Fuori dal codice'],
]

export default function Nav() {
  const { scrollYProgress } = useScroll()

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur-sm">
      <nav className="mx-auto flex min-h-16 max-w-[1440px] items-center justify-between gap-6 px-5 text-[13px] md:px-10">
        <a href="#top" className="text-lg font-extrabold tracking-[-0.02em] stretch-wide">
          JQ<span className="text-accent">.</span>
        </a>
        <div className="hidden gap-5 text-muted md:flex lg:gap-7">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="transition-colors hover:text-accent">
              {label}
            </a>
          ))}
        </div>
        <a
          href={contacts.cv} target="_blank" rel="noreferrer"
          className="flex min-h-11 items-center border border-paper px-4 transition-colors hover:bg-paper hover:text-ink"
        >
          Scarica CV ↓
        </a>
      </nav>
      <motion.div className="h-0.5 origin-left bg-accent" style={{ scaleX: scrollYProgress }} />
    </header>
  )
}
