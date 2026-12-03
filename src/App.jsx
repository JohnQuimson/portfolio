import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Manifesto from './components/Manifesto.jsx'
import Works from './components/Works.jsx'
import Skills from './components/Skills.jsx'
import Journey from './components/Journey.jsx'
import Passions from './components/Passions.jsx'
import Contact from './components/Contact.jsx'
import TopoBackground from './components/TopoBackground.jsx'
import PeakCursor from './components/PeakCursor.jsx'
import Grain from './components/Grain.jsx'

export default function App() {
  // Posizione della sezione Lavori bloccata: serve allo sfondo per restare fermo mentre i lavori scorrono
  const [pinLayout, setPinLayout] = useState(null)

  // Scorrimento morbido con la rotella (Lenis). Su touch resta quello nativo.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -64 } })
    let id = requestAnimationFrame(function raf(time) {
      lenis.raf(time)
      id = requestAnimationFrame(raf)
    })
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="relative overflow-clip">
      <TopoBackground pin={pinLayout} />
      <Grain />
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Works onPinLayout={setPinLayout} />
        <Skills />
        <Journey />
        <Passions />
      </main>
      <Contact />
      <PeakCursor />
    </div>
  )
}
