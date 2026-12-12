import { ArrowUp } from 'lucide-react';
import { FOOTER_LINKS } from '../data/studioData';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="border-t border-[#C6B7A2]/60 bg-[#E7D8C3]/45 text-[#531B24]">
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
        <div className="flex flex-col justify-between gap-12 md:flex-row md:items-start">
          <div className="max-w-xs">
            <a
              href="#inicio"
              onClick={(e) => handleLinkClick(e, '#inicio')}
              className="font-display text-3xl font-medium tracking-tight text-[#531B24] transition-opacity duration-200 hover:opacity-80"
            >
              Atelier Bia
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#6A2931]">
              Beleza atemporal, visagismo de precisão e atendimento privativo nos Jardins, São
              Paulo.
            </p>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
            <nav aria-label="Navegação do rodapé">
              <p className="text-xs font-medium tracking-[0.06em] text-[#6A2931]/85">
                Navegação
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="group relative inline-block py-0.5 text-sm font-medium text-[#531B24] transition-colors duration-200 hover:text-[#6A2931]"
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#531B24] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#6A2931]/85">
                Ateliê
              </p>
              <div className="mt-4 space-y-2 text-sm text-[#6A2931]">
                <p>Alameda Lorena, 1480</p>
                <p>Jardins · São Paulo, SP</p>
                <p className="pt-1 tabular-nums">Ter – Sáb · 09h às 20h</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#C6B7A2]/55 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[#6A2931]/90">
            © {new Date().getFullYear()} Atelier Bia. Todos os direitos reservados.
          </p>

          <button
            type="button"
            onClick={(e) => handleLinkClick(e, '#inicio')}
            className="group inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-xs font-medium tracking-[0.04em] text-[#531B24] transition-colors duration-200 hover:text-[#6A2931]"
          >
            <span>Voltar ao topo</span>
            <ArrowUp
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
