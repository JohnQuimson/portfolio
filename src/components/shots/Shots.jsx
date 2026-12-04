// Finte schermate dei progetti, da usare finché non ci sono gli screenshot veri.
// Per sostituirle basta aggiungere "image" al progetto in src/data/projects.js.

const pad = 'h-full w-full p-5 md:p-7 flex flex-col'

function VR() {
  return (
    <div className={`${pad} justify-between border border-line bg-card-2`}>
      <span className="text-[13px] text-dim">Classe 3B · Domanda 4 di 8 · visori 12/24 online</span>
      <div className="flex h-[42%] items-end gap-3.5">
        <div className="h-[42%] flex-1 bg-line" />
        <div className="h-[88%] flex-1 bg-accent" />
        <div className="h-[30%] flex-1 bg-line" />
        <div className="h-[55%] flex-1 bg-line" />
      </div>
      <div className="flex justify-between text-[13px] text-muted">
        <span>A</span>
        <span className="text-paper">B ✓</span>
        <span>C</span>
        <span>D</span>
      </div>
    </div>
  )
}

function Comanda() {
  const rows = [
    ['Uramaki salmone', '×4'],
    ['Gyoza', '×2'],
    ['Edamame', '×1'],
  ]
  return (
    <div className={`${pad} justify-between bg-accent text-ink`}>
      <div className="flex justify-between text-[13px]">
        <span>Tavolo 12</span>
        <span>Giro 3 · 4 persone</span>
      </div>
      <div className="flex flex-col gap-2.5 text-[21px] font-semibold">
        {rows.map(([n, q], i) => (
          <div key={n} className={`flex justify-between pb-2 ${i < rows.length - 1 ? 'border-b border-ink/30' : ''}`}>
            <span>{n}</span>
            <span>{q}</span>
          </div>
        ))}
      </div>
      <span className="self-start bg-ink px-4 py-2.5 text-[13px] text-paper">Invia ordine</span>
    </div>
  )
}

function Saba() {
  return (
    <div className={`${pad} justify-between bg-[#F4F2EE] text-[#141414]`}>
      <span className="text-[13px] text-[#4A4843]">sabastudiotecnico.it</span>
      <div className="text-[54px] font-extrabold leading-[0.9] tracking-[-0.05em] stretch-semi">
        Saba<span className="text-[#FF8C8C]">.</span>
        <br />
        <span className="text-[30px] font-light tracking-[-0.02em]">studio tecnico</span>
      </div>
      <div className="grid h-[74px] grid-cols-[2fr_1fr] gap-2">
        <div className="bg-[#D8D4CC]" />
        <div className="grid gap-2">
          <div className="bg-[#D8D4CC]" />
          <div className="bg-[#D8D4CC]" />
        </div>
      </div>
    </div>
  )
}

function TwoFA() {
  const box = 'flex h-14 w-11 items-center justify-center text-[26px] font-semibold'
  return (
    <div className={`${pad} items-center justify-center gap-5 border border-line bg-card-2`}>
      <span className="text-[13px] text-dim">Inserisci il codice dall'app</span>
      <div className="flex gap-2">
        {['4', '8', '2'].map((d) => (
          <span key={d} className={`${box} border border-paper`}>
            {d}
          </span>
        ))}
        <span className={`${box} border border-accent text-accent`}>_</span>
        <span className={`${box} border border-line-2`} />
        <span className={`${box} border border-line-2`} />
      </div>
    </div>
  )
}

function Peak() {
  return (
    <div className="relative flex h-full w-full flex-col justify-end overflow-hidden bg-[#1B2420] p-5 md:p-7">
      <svg viewBox="0 0 400 240" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full">
        <path d="M0 240 L60 150 L95 175 L150 70 L190 120 L230 90 L290 160 L330 130 L400 200 L400 240Z" fill="#0E0E0F" />
        <path d="M150 70 L166 92 L140 102Z" fill="#ECEAE5" />
        <circle cx="150" cy="70" r="5" fill="#FF5B2E" />
      </svg>
      <div className="relative self-start bg-paper px-3.5 py-3 text-[13px] text-ink">Rocciamelone · 3538 m · offline</div>
    </div>
  )
}

function Monster() {
  return (
    <div className={`${pad} justify-between bg-[#C8F03C] text-ink`}>
      <span className="text-[13px]">Just Volleyball · stagione 25/26</span>
      <div className="flex items-baseline justify-between font-extrabold uppercase stretch-narrow">
        <span className="text-[34px]">Omay</span>
        <span className="text-[80px] leading-[0.8] tracking-[-0.04em] md:text-[124px]">7–4</span>
        <span className="text-[34px]">John</span>
      </div>
      <span className="text-[13px]">Debito attuale: 3 Monster. Ci lavoro.</span>
    </div>
  )
}

function Seven() {
  const players = [
    ['John', 'online', true],
    ['Jery', 'online', true],
    ['Matte', 'online', true],
    ['Dave', 'ieri', false],
  ]
  return (
    <div className={`${pad} justify-between border border-line bg-card-2`}>
      <div className="flex justify-between text-[13px] text-dim">
        <span>Partita tra amici</span>
        <span>4 giocatori</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <span className="text-[64px] font-extrabold leading-[0.8] tracking-[-0.06em] text-accent stretch-wide md:text-[150px]">7</span>
        <div className="flex flex-col gap-0.5 text-[13px] md:gap-2 md:text-[15px]">
          {players.map(([name, seen, on]) => (
            <div key={name} className="flex items-center gap-2.5">
              <span className={`h-2 w-2 rounded-full ${on ? 'bg-accent' : 'bg-line-2'}`} />
              <span>{name}</span>
              <span className="text-[13px] text-dim">{seen}</span>
            </div>
          ))}
        </div>
      </div>
      <span className="self-start bg-paper px-3 py-1.5 text-[12px] text-ink md:px-4 md:py-2.5 md:text-[13px]">Entra in partita →</span>
    </div>
  )
}

function Immobiliare() {
  const homes = [
    ['Trilocale · Crocetta', '€ 289.000', 'bg-[#D8D4CC]'],
    ['Bilocale · San Salvario', '€ 850/mese', 'bg-[#C9C4BA]'],
    ['Attico · Centro', '€ 540.000', 'bg-[#BDB7AC]'],
  ]
  return (
    <div className={`${pad} justify-between gap-4 bg-[#F4F2EE] text-[#141414]`}>
      <div className="flex flex-wrap gap-2 text-[13px]">
        <span className="bg-[#141414] px-3 py-1.5 text-[#F4F2EE]">Vendita</span>
        <span className="border border-[#141414]/30 px-3 py-1.5">Affitto</span>
        <span className="border border-[#141414]/30 px-3 py-1.5">Zona ▾</span>
        <span className="border border-[#141414]/30 px-3 py-1.5">Prezzo ▾</span>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2.5">
        {homes.map(([name, price, bg]) => (
          <div key={name} className="flex flex-col gap-1.5">
            <div className={`flex-1 ${bg}`} />
            <span className="truncate text-[12px] text-[#4A4843]">{name}</span>
            <span className="text-[15px] font-semibold">{price}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export const shots = { vr: VR, comanda: Comanda, saba: Saba, twofa: TwoFA, peak: Peak, monster: Monster, seven: Seven, immobiliare: Immobiliare }
