import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { shots } from './shots/Shots.jsx'
import { kindColor } from '../data/projects.js'

const ease = [0.2, 0.8, 0.1, 1]

// skewX / scaleX: valori animati che deformano l'immagine in base alla velocità di scorrimento
export default function WorkCard({ project, skewX, scaleX, compact = false }) {
  const Shot = shots[project.shot]
  const Title = project.url ? 'a' : 'span'
  // il bollino guarda l'immagine e non se stesso: crescendo usciva dallo schermo, si richiudeva e ripartiva a scatti
  const shotRef = useRef(null)
  const stamped = useInView(shotRef, { amount: 0.7 })

  return (
    <motion.article
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease }}
      className={`group relative flex flex-col ${compact ? 'gap-3' : 'w-[min(620px,70vw)] shrink-0 gap-4'}`}
    >
      <div className="flex justify-between border-t-2 pt-3 text-[13px]" style={{ borderColor: kindColor[project.kind] }}>
        <span>{project.label}</span>
        <span className="text-dim">{project.year}</span>
      </div>

      <div ref={shotRef} className="relative">
        <motion.div
          className={`overflow-hidden transition-[filter] duration-500 group-hover:brightness-110 ${compact ? 'h-[170px]' : 'h-[380px]'}`}
          style={{ skewX, scaleX, transformOrigin: '50% 100%' }}
        >
          {project.image ? (
            <img src={project.image} alt={project.title} className="h-full w-full object-cover object-top" />
          ) : Shot ? (
            <Shot />
          ) : (
            // nome di "shot" sbagliato o mancante: riquadro vuoto invece di far crashare la pagina
            <div className="h-full w-full border border-line bg-card-2" />
          )}
        </motion.div>

        {/* bollino che "timbra" la card quando entra tutta nello schermo */}
        <motion.span
          aria-hidden="true"
          className={`stamp pointer-events-none absolute z-10 whitespace-nowrap ${compact ? '-bottom-3 -right-1.5 text-lg' : '-bottom-4 -right-4 text-[30px]'}`}
          initial={{ scale: 0.3, opacity: 0, rotate: -5 }}
          animate={stamped ? { scale: 1, opacity: 1, rotate: -5 } : { scale: 0.3, opacity: 0, rotate: -5 }}
          transition={{ type: 'spring', stiffness: 420, damping: 13, opacity: { duration: 0.15 } }}
        >
          {project.stamp}
        </motion.span>
      </div>

      <div className="mt-1 flex items-start justify-between gap-4">
        <h3 className={`m-0 font-bold leading-none tracking-[-0.03em] ${compact ? 'text-2xl' : 'text-[30px]'}`}>
          <Title {...(project.url ? { href: project.url, target: '_blank', rel: 'noreferrer' } : {})}>{project.title}</Title>
        </h3>
        <span aria-hidden="true" className="text-[26px] transition-transform duration-500 group-hover:-rotate-45">
          →
        </span>
      </div>

      {!compact && (
        <>
          <p className="m-0 text-base leading-[1.55] text-muted">{project.description}</p>
          <span className="text-[13px] text-dim">{project.stack.join(' / ')}</span>
        </>
      )}
      <span className="text-[13px] text-accent">→ {project.result}</span>
    </motion.article>
  )
}
