import { TESTIMONIALS } from '../data/studioData';
import { Reveal } from './Reveal';

export function TestimonialsSection() {
  return (
    <section
      id="depoimentos"
      className="bg-[#531B24] py-24 text-[#F3ECE2] md:py-36"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal className="max-w-2xl">
          <p className="text-[13px] font-medium tracking-[0.06em] text-[#E7D8C3]">
            Depoimentos
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3.25rem)] font-medium leading-[1.1] tracking-[0.005em] text-[#F3ECE2] [text-wrap:balance]">
            O que dizem quem viveu a experiência Atelier Bia.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08} y={26} className="h-full">
              <article className="flex h-full flex-col justify-between border border-[#C6B7A2]/30 bg-[#6A2931]/45 p-8 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#C6B7A2]/75 hover:bg-[#6A2931]/70 md:p-9">
                <div>
                  <span
                    aria-hidden="true"
                    className="block font-display text-5xl leading-none text-[#E7D8C3]/80"
                  >
                    “
                  </span>
                  <blockquote className="mt-3 text-[15px] leading-[1.75] tracking-[0.01em] text-[#F3ECE2]/95">
                    {item.quote}
                  </blockquote>
                </div>

                <footer className="mt-8 border-t border-[#C6B7A2]/25 pt-5">
                  <p className="font-display text-xl font-medium tracking-[0.01em] text-[#F3ECE2]">
                    {item.author}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs tracking-[0.02em] text-[#E7D8C3]/85">
                    <span>{item.occasion}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.serviceDate}</span>
                  </div>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
