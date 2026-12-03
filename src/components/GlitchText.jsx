import { useRef } from 'react'
import { useInView } from 'motion/react'

// Titolo con effetto glitch: parte quando entra nello schermo e si ripete al passaggio del mouse.
export default function GlitchText({ children, delay, className = '', style }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })

  const replay = () => {
    const el = ref.current
    if (!el || !el.hasAttribute('data-seen')) return
    el.removeAttribute('data-seen')
    void el.offsetWidth // forza il riavvio dell'animazione
    el.setAttribute('data-seen', '')
  }

  return (
    <span
      ref={ref}
      data-glitch=""
      data-text={children}
      data-seen={inView ? '' : undefined}
      onMouseEnter={replay}
      className={className}
      style={{ ...style, ...(delay ? { '--glitch-delay': delay } : null) }}
    >
      {children}
    </span>
  )
}
