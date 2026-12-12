import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/studioData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem: GalleryItem | null =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, handlePrev, handleNext]);

  // Column 1: [Horizontal 4:3] + [Vertical 3:4]
  // Column 2: [Vertical 3:4] + [Horizontal 4:3]
  const leftColumnItems = [GALLERY_ITEMS[0], GALLERY_ITEMS[2]];
  const rightColumnItems = [GALLERY_ITEMS[1], GALLERY_ITEMS[3]];

  const renderCard = (item: GalleryItem, delay: number) => {
    const globalIndex = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
    const aspectClass =
      item.orientation === 'horizontal' ? 'aspect-[4/3]' : 'aspect-[3/4]';

    return (
      <Reveal key={item.id} delay={delay} y={30}>
        <article className="group">
          <button
            type="button"
            onClick={() => setSelectedIndex(globalIndex)}
            aria-label={`Ampliar fotografia: ${item.title}`}
            className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6A2931]"
          >
            <div
              className={`relative w-full overflow-hidden border border-[#C6B7A2]/65 bg-[#E7D8C3] transition-colors duration-300 group-hover:border-[#6A2931]/75 ${aspectClass}`}
            >
              <ResilientImage
                src={item.image}
                alt={item.alt}
                fallbackTitle={item.title}
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              {/* Subtle dark burgundy veil on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#531B24]/0 transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[#531B24]/15"
              />
            </div>

            {/* Consistent caption block height so columns remain razor-aligned */}
            <div className="flex min-h-[78px] items-start justify-between gap-4 border-b border-[#C6B7A2]/45 pt-4 pb-3 transition-colors duration-300 group-hover:border-[#531B24]/55">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium tracking-[0.04em] text-[#6A2931]/85">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{item.year}</span>
                </div>
                <h3 className="mt-1 font-display text-xl font-medium text-[#531B24] transition-colors duration-200 group-hover:text-[#6A2931] md:text-2xl">
                  {item.title}
                </h3>
              </div>

              <span
                aria-hidden="true"
                className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#C6B7A2]/60 text-[#531B24] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-[#531B24] group-hover:bg-[#531B24] group-hover:text-[#F3ECE2]"
              >
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </button>
        </article>
      </Reveal>
    );
  };

  return (
    <section
      id="galeria"
      className="border-t border-[#C6B7A2]/45 bg-[#F3ECE2] py-24 md:py-36"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-[#C6B7A2]/50 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium tracking-[0.06em] text-[#6A2931]">
              Portfólio Selecionado
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#531B24] [text-wrap:balance]">
              Composições assimétricas onde a textura da pele permanece protagonista.
            </h2>
          </div>
          <p className="max-w-[36ch] text-sm leading-relaxed text-[#6A2931]/90">
            Clique em qualquer imagem para observar os detalhes de acabamento, luz e curadoria de
            pigmentos.
          </p>
        </Reveal>

        {/* Asymmetric Dual-Column Editorial Grid (Horizontal + Vertical interlocked) */}
        <div className="mt-14 grid grid-cols-1 gap-12 md:mt-16 md:grid-cols-2 md:gap-10 lg:gap-14">
          <div className="flex flex-col gap-12 lg:gap-14">
            {leftColumnItems.map((item, idx) => renderCard(item, idx * 0.08))}
          </div>
          <div className="flex flex-col gap-12 lg:gap-14">
            {rightColumnItems.map((item, idx) => renderCard(item, idx * 0.08 + 0.05))}
          </div>
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#531B24]/90 p-4 backdrop-blur-sm md:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border border-[#C6B7A2]/50 bg-[#F3ECE2] md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Fechar visualização"
              className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#C6B7A2]/70 bg-[#F3ECE2]/95 text-[#531B24] transition-colors duration-200 hover:bg-[#531B24] hover:text-[#F3ECE2]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex max-h-[55vh] flex-1 items-center justify-center bg-[#E7D8C3]/50 md:max-h-[84vh]">
              <ResilientImage
                src={selectedItem.image}
                alt={selectedItem.alt}
                fallbackTitle={selectedItem.title}
                className="h-full max-h-[55vh] w-full object-cover md:max-h-[84vh]"
              />
            </div>

            <div className="flex w-full flex-col justify-between p-6 md:w-80 md:p-8 lg:w-96">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium tracking-[0.04em] text-[#6A2931]">
                  <span>{selectedItem.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedItem.year}</span>
                </div>
                <h3 className="mt-3 font-display text-3xl font-medium leading-tight text-[#531B24]">
                  {selectedItem.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#6A2931]">
                  {selectedItem.technique}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#C6B7A2]/55 pt-5">
                <span className="text-xs font-medium tabular-nums text-[#6A2931]/80">
                  {String((selectedIndex ?? 0) + 1).padStart(2, '0')} /{' '}
                  {String(GALLERY_ITEMS.length).padStart(2, '0')}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Imagem anterior"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#C6B7A2]/70 text-[#531B24] transition-colors duration-200 hover:border-[#531B24] hover:bg-[#531B24] hover:text-[#F3ECE2]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Próxima imagem"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#C6B7A2]/70 text-[#531B24] transition-colors duration-200 hover:border-[#531B24] hover:bg-[#531B24] hover:text-[#F3ECE2]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
