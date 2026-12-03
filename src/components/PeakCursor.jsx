import { useEffect, useRef, useState } from 'react'

// Cursore a forma di vetta (profilo del Monviso). La punta è il punto che clicca
// e si orienta nella direzione in cui si muove il mouse.
export default function PeakCursor() {
  const ref = useRef(null)
  const [enabled] = useState(() => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches)

  useEffect(() => {
    if (!enabled) return
    const el = ref.current
    const root = document.documentElement
    root.classList.add('has-cursor')

    let mx = -60, my = -60, lx = null, ly = null
    let angle = 0, target = 0, raf = 0

    const draw = () => {
      raf = 0
      let d = target - angle
      d = ((d + 540) % 360) - 180 // via più breve
      angle += d * 0.22
      el.style.transform = `translate3d(${mx - 14}px, ${my - 1}px, 0) rotate(${angle.toFixed(1)}deg)`
      if (Math.abs(d) > 0.3) raf = requestAnimationFrame(draw)
    }

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      if (lx === null) {
        lx = mx
        ly = my
      } else {
        const dx = mx - lx, dy = my - ly
        if (dx * dx + dy * dy > 9) {
          target = (Math.atan2(dy, dx) * 180) / Math.PI + 90
          lx = mx
          ly = my
        }
      }
      if (!raf) raf = requestAnimationFrame(draw)
    }
    const onOver = (e) => el.classList.toggle('hot', !!e.target.closest?.('a, button'))
    const hide = () => (el.style.opacity = '0')
    const show = () => (el.style.opacity = '1')

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    root.addEventListener('mouseleave', hide)
    root.addEventListener('mouseenter', show)
    return () => {
      cancelAnimationFrame(raf)
      root.classList.remove('has-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      root.removeEventListener('mouseleave', hide)
      root.removeEventListener('mouseenter', show)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div ref={ref} className="peak" aria-hidden="true" style={{ transform: 'translate3d(-60px,-60px,0)' }}>
      <svg width="28" height="28" viewBox="0 0 28 28">
        <path
          className="pk-body"
          d="M14 1 L16.6 7.2 L16.1 9.6 L19.4 14.2 L21.2 12.9 L27 27 L1 27 L7.4 16.8 L9.1 17.9 L12.1 7.9 Z"
          fill="#0E0E0F"
          stroke="#ECEAE5"
          strokeWidth="1.4"
        />
        <path d="M14 1 L16.6 7.2 L16.1 9.6 L14.6 8.3 L13.1 10.6 L12.1 7.9 Z" fill="#ECEAE5" />
      </svg>
    </div>
  )
}
