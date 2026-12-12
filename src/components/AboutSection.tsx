import { ABOUT_CONTENT } from '../data/studioData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section
      id="estudio"
      className="border-t border-[#C6B7A2]/45 bg-[#E7D8C3]/35 py-24 md:py-36"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Vertical 4:3 (3:4) Studio Photo */}
          <Reveal className="lg:col-span-5" y={28}>
            <figure className="group overflow-hidden border border-[#C6B7A2]/75 bg-[#E7D8C3]">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <ResilientImage
                  src={ABOUT_CONTENT.image}
                  alt={ABOUT_CONTENT.imageAlt}
                  fallbackTitle="Atelier Bia · Sala Privativa"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                />
              </div>
            </figure>
          </Reveal>

          {/* Right: Editorial Title & Studio Story */}
          <div className="lg:col-span-7">
            <Reveal delay={0.05} y={24}>
              <p className="text-[13px] font-medium tracking-[0.06em] text-[#6A2931]">
                {ABOUT_CONTENT.kicker}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.3vw,3rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#531B24] [text-wrap:balance]">
                {ABOUT_CONTENT.title}
              </h2>
            </Reveal>

            <Reveal delay={0.12} y={24}>
              <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#6A2931] md:text-base">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="max-w-[60ch]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Clean numbered studio pillars */}
            <Reveal delay={0.18} y={24}>
              <div className="mt-10 divide-y divide-[#C6B7A2]/55 border-y border-[#C6B7A2]/55">
                {ABOUT_CONTENT.pillars.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="group flex items-baseline gap-5 py-4 transition-colors duration-200 hover:bg-[#F3ECE2]/45 sm:px-2"
                  >
                    <span className="font-display text-lg font-medium tabular-nums text-[#6A2931] transition-transform duration-200 group-hover:translate-x-0.5">
                      {pillar.index}.
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-medium text-[#531B24]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#6A2931]/90">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
