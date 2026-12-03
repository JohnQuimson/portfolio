import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { manifesto } from '../data/content.js'

// Parola che si "accende" quando la frase scorre nello schermo
function Word({ children, progress, range, highlight }) {
  const color = useTransform(progress, range, ['#38383c', highlight ? '#ff5b2e' : '#eceae5'])
  return <motion.span style={{ color }}>{children} </motion.span>
}

export default function Manifesto() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = manifesto.split(' ')
  const n = words.length

  return (
    <section className="relative px-5 pb-20 pt-24 md:px-10 md:pb-28 md:pt-36">
      <p
        ref={ref}
        className="mx-auto my-0 max-w-[1440px] text-[clamp(32px,4.6vw,68px)] font-semibold leading-[1.08] tracking-[-0.035em]"
      >
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / n, Math.min(1, (i + 2) / n)]} highlight={w === 'davvero:'}>
            {w}
          </Word>
        ))}
      </p>
    </section>
  )
}
