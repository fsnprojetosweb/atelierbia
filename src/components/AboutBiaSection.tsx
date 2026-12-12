import { BIA_CONTENT } from '../data/studioData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

export function AboutBiaSection() {
  return (
    <section
      id="bia"
      className="border-t border-[#C6B7A2]/45 bg-[#E7D8C3]/30 py-24 md:py-36"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Story about Bia */}
          <div className="lg:col-span-7">
            <Reveal y={24}>
              <p className="text-[13px] font-medium tracking-[0.06em] text-[#6A2931]">
                {BIA_CONTENT.kicker}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#531B24] [text-wrap:balance]">
                {BIA_CONTENT.title}
              </h2>
            </Reveal>

            <Reveal delay={0.1} y={24}>
              <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#6A2931] md:text-base">
                {BIA_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="max-w-[60ch]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.16} y={24}>
              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#C6B7A2]/55 pt-8 sm:grid-cols-2">
                {BIA_CONTENT.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="group transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <h3 className="font-display text-xl font-medium text-[#531B24]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#6A2931]/90">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right: Rounded portrait of Bia & Guilherme */}
          <Reveal delay={0.08} y={24} className="lg:col-span-5">
            <figure className="group overflow-hidden rounded-2xl border border-[#C6B7A2]/75 bg-[#E7D8C3]">
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <ResilientImage
                  src={BIA_CONTENT.image}
                  alt={BIA_CONTENT.imageAlt}
                  loading="eager"
                  fallbackTitle="Bia · Atelier Bia"
                  className="h-full w-full origin-[82%_20%] scale-[1.16] object-cover object-[84%_15%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.2]"
                />
              </div>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
