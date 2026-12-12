import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/studioData';

interface NavbarProps {
  onNavigate: (href: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#inicio');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['inicio', 'estudio', 'galeria', 'bia', 'depoimentos', 'noivas', 'contato'];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${id}`);
            }
          });
        },
        { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
      );
      observer.observe(element);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isScrolled
          ? 'border-b border-[#C6B7A2]/50 bg-[#F3ECE2]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[#F3ECE2]/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 md:h-20 md:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#inicio"
          onClick={(e) => handleLinkClick(e, '#inicio')}
          className="font-display text-2xl font-medium tracking-tight text-[#531B24] transition-opacity duration-200 hover:opacity-80 whitespace-nowrap shrink-0 md:text-[26px]"
        >
          Atelier Bia
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`group relative py-1 text-[14px] font-medium tracking-[0.01em] transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#531B24]' : 'text-[#6A2931]/85 hover:text-[#531B24]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[#531B24] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={(e) => handleLinkClick(e, '#contato')}
            className="hidden cursor-pointer items-center justify-center border border-[#531B24] bg-[#531B24] px-5 py-2.5 text-[13px] font-medium tracking-[0.02em] text-[#F3ECE2] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#6A2931] hover:border-[#6A2931] active:translate-y-0 whitespace-nowrap shrink-0 md:inline-flex"
          >
            Agendar Horário
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[#531B24] transition-colors duration-200 hover:bg-[#E7D8C3]/60 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#C6B7A2]/50 bg-[#F3ECE2] px-6 pb-8 pt-6 md:hidden"
        >
          <nav aria-label="Navegação mobile" className="flex flex-col divide-y divide-[#C6B7A2]/40">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="flex min-h-[48px] items-center justify-between py-3 text-base font-medium text-[#531B24] transition-colors hover:text-[#6A2931]"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </nav>
          <div className="mt-6">
            <button
              type="button"
              onClick={(e) => handleLinkClick(e, '#contato')}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-center bg-[#531B24] px-6 py-3 text-sm font-medium text-[#F3ECE2] transition-colors duration-200 hover:bg-[#6A2931]"
            >
              Agendar Horário
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
