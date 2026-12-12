import { useRef, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { BRIDAL_VIDEO_CONTENT } from '../data/studioData';
import { Reveal } from './Reveal';

interface BridalVideoSectionProps {
  onNavigate: (href: string) => void;
}

export function BridalVideoSection({ onNavigate }: BridalVideoSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const handleStartPlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    setHasStarted(true);
    void video.play();
  };

  return (
    <section
      id="noivas"
      className="border-t border-[#C6B7A2]/45 bg-[#E7D8C3]/45 py-24 md:py-36"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Vertical MP4 video player */}
          <Reveal className="lg:col-span-5" y={28}>
            <div className="mx-auto w-full max-w-[330px]">
              <div className="group relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-[#C6B7A2]/80 bg-[#531B24] shadow-sm transition-colors duration-300 hover:border-[#6A2931]">
                <video
                  ref={videoRef}
                  src={BRIDAL_VIDEO_CONTENT.videoSrc}
                  aria-label={BRIDAL_VIDEO_CONTENT.videoTitle}
                  controls={hasStarted}
                  playsInline
                  preload="metadata"
                  onPlay={() => setHasStarted(true)}
                  className="h-full w-full object-cover"
                />

                {!hasStarted && (
                  <button
                    type="button"
                    onClick={handleStartPlayback}
                    aria-label="Reproduzir vídeo de maquiagem de noiva"
                    className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center bg-gradient-to-t from-[#531B24]/80 via-[#531B24]/20 to-transparent p-6 text-center transition-opacity duration-300"
                  >
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#F3ECE2]/80 bg-[#531B24]/80 text-[#F3ECE2] backdrop-blur-sm transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:bg-[#531B24]">
                      <Play aria-hidden="true" className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                    <span className="mt-4 font-display text-2xl font-medium text-[#F3ECE2]">
                      Reproduzir Vídeo
                    </span>
                    <span className="mt-1 text-xs font-medium tracking-[0.04em] text-[#E7D8C3]">
                      Produção de Noiva · Atelier Bia
                    </span>
                  </button>
                )}
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial title and bridal makeup service description */}
          <div className="lg:col-span-7">
            <Reveal y={24}>
              <p className="text-[13px] font-medium tracking-[0.06em] text-[#6A2931]">
                {BRIDAL_VIDEO_CONTENT.kicker}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.4vw,3.15rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#531B24] [text-wrap:balance]">
                {BRIDAL_VIDEO_CONTENT.title}
              </h2>
            </Reveal>

            <Reveal delay={0.1} y={24}>
              <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#6A2931] md:text-base">
                {BRIDAL_VIDEO_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="max-w-[58ch]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.16} y={24}>
              <div className="mt-10 border-t border-[#C6B7A2]/60 pt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('#contato')}
                  className="group inline-flex min-h-[48px] cursor-pointer items-center gap-3 bg-[#531B24] px-7 py-3.5 text-sm font-medium tracking-[0.02em] text-[#F3ECE2] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#6A2931] active:translate-y-0 whitespace-nowrap shrink-0"
                >
                  <span>{BRIDAL_VIDEO_CONTENT.ctaLabel}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                  />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
