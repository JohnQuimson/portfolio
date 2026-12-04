import { skills } from '../data/content.js';
import GlitchText from './GlitchText.jsx';
import { Reveal, SectionTitle } from './Reveal.jsx';

export default function Skills() {
  return (
    <section id="competenze" className="relative">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-30">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <SectionTitle className="text-[clamp(44px,7vw,112px)]">
            <GlitchText>Cosa so fare</GlitchText>
          </SectionTitle>
          <p className="m-0 max-w-[380px] text-base leading-[1.55] text-muted">
            Le tecnologie con cui ho lavorato, in azienda e nei progetti miei.
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
          {skills.map((group, i) => (
            <Reveal
              key={group.title}
              delay={i * 0.08}
              className="flex min-h-[380px] flex-col gap-6 border border-line bg-card-2 p-8"
            >
              <span className="text-[40px] font-extrabold uppercase leading-[0.95] stretch-narrow">
                {group.title}
              </span>
              <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[17px]">
                {group.items.map(([name, freq, hot], j) => (
                  <li
                    key={name}
                    className={`flex justify-between gap-4 ${j < group.items.length - 1 ? 'border-b border-line pb-2.5' : ''}`}
                  >
                    <span>{name}</span>
                    <span
                      className={`text-[13px] ${hot ? 'text-accent' : 'text-dim'}`}
                    >
                      {freq}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
