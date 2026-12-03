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
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, ease }}
      className={`m-0 font-extrabold uppercase leading-[0.88] tracking-[-0.05em] stretch-wide ${className}`}
    >
      {children}
    </motion.h2>
  )
}
