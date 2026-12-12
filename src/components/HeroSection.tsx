import { ArrowRight } from 'lucide-react';
import { HERO_CONTENT } from '../data/studioData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface HeroSectionProps {
  onNavigate: (href: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#F3ECE2] pb-20 pt-28 md:pb-28 md:pt-36"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Persuasive luxury editorial copywriting */}
          <div className="flex flex-col justify-center lg:col-span-7 lg:py-8">
            <p className="text-[13px] font-medium tracking-[0.06em] text-[#6A2931]">
              {HERO_CONTENT.kicker}
            </p>

            <h1 className="mt-5 font-display text-[clamp(2.5rem,4.5vw,4.15rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#531B24] [text-wrap:balance]">
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-6 max-w-[54ch] text-[15px] leading-[1.75] text-[#6A2931] md:text-base">
              {HERO_CONTENT.subcopy}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('#contato')}
                className="group inline-flex min-h-[48px] cursor-pointer items-center gap-3 bg-[#531B24] px-7 py-3.5 text-sm font-medium tracking-[0.02em] text-[#F3ECE2] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#6A2931] active:translate-y-0 whitespace-nowrap shrink-0"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                />
              </button>

              <a
                href="#galeria"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#galeria');
                }}
                className="group relative inline-flex min-h-[44px] items-center py-2 text-sm font-medium text-[#531B24] transition-colors duration-200 hover:text-[#6A2931] whitespace-nowrap shrink-0"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-2 h-px origin-left bg-[#531B24]/60 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-110 group-hover:bg-[#531B24]"
                />
              </a>
            </div>
          </div>

          {/* Right column: Focal editorial portrait */}
          <div className="lg:col-span-5">
            <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#C6B7A2]/70 bg-[#E7D8C3] lg:aspect-auto lg:h-full lg:min-h-[540px]">
              <ResilientImage
                src={HERO_CONTENT.image}
                alt={HERO_CONTENT.imageAlt}
                loading="eager"
                fallbackTitle="Atelier Bia"
                className="h-full w-full scale-[1.06] object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.09]"
              />
            </div>
          </div>
        </div>

        {/* Full-width quiet architectural highlights strip below split */}
        <Reveal delay={0.08} className="mt-16 border-t border-[#C6B7A2]/60 pt-8 md:mt-24 md:pt-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {HERO_CONTENT.highlights.map((item) => (
              <div key={item.label} className="flex flex-col gap-1.5">
                <h2 className="font-display text-xl font-medium text-[#531B24]">
                  {item.label}
                </h2>
                <p className="text-sm leading-relaxed text-[#6A2931]/90">{item.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
