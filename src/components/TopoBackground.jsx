import { TOPO_SYMBOL } from '../data/topo.js'

// Un livello della mappa: tutti i livelli usano la stessa scala, così le curve combaciano
export function TopoLayer({ className = '', style }) {
  return (
    <svg
      className={`topomap ${className}`}
      viewBox="0 0 1440 9000"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      style={style}
    >
      <use href="#topo-map" />
    </svg>
  )
}

/*
  Mappa continua su tutta la pagina.
  Quando la sezione Lavori è bloccata (pin), la pagina si allunga di "dist" pixel:
  - livello A: la mappa fino all'inizio della sezione
  - la sezione Lavori ha una sua copia ferma (vedi Works.jsx)
  - livello B: la mappa riprende dopo la sezione, spostata di "dist", così non ci sono salti
*/
export default function TopoBackground({ pin }) {
  return (
    <>
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }} dangerouslySetInnerHTML={{ __html: TOPO_SYMBOL }} />
      {pin ? (
        <>
          <TopoLayer
            style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: 'auto', zIndex: 0, clipPath: `inset(0 0 calc(100% - ${pin.st}px) 0)` }}
          />
          <TopoLayer
            style={{ position: 'absolute', left: 0, top: pin.dist, width: '100%', height: 'auto', zIndex: 0, clipPath: `inset(${pin.st + pin.wh}px 0 0 0)` }}
          />
        </>
      ) : (
        <TopoLayer style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 0 }} />
      )}
    </>
  )
}
