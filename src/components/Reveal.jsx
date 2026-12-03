import { motion } from 'motion/react'

const ease = [0.2, 0.8, 0.1, 1]

// Elemento che sale e compare quando entra nello schermo
export function Reveal({ as = 'div', delay = 0, className = '', children, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease, delay }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  )
}

// Titolo di sezione che si scopre dall'alto
export function SectionTitle({ className = '', children }) {
  return (
    <motion.h2
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
      className={`m-0 font-extrabold uppercase leading-[0.88] tracking-[-0.05em] stretch-wide ${className}`}
    >
      {/* il ritaglio sta su uno span interno: se fosse sull'h2, il browser lo considererebbe invisibile e l'animazione non partirebbe mai */}
      <motion.span
        className="block"
        variants={{ hidden: { clipPath: 'inset(0 0 100% 0)' }, shown: { clipPath: 'inset(0 0 0% 0)' } }}
        transition={{ duration: 0.9, ease }}
      >
        {children}
      </motion.span>
    </motion.h2>
  )
}
