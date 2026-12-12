/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { AboutBiaSection } from './components/AboutBiaSection';
import { AboutSection } from './components/AboutSection';
import { BridalVideoSection } from './components/BridalVideoSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.15,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((href: string) => {
    const targetId = href.startsWith('#') ? href.slice(1) : href;
    const targetElement = document.getElementById(targetId);

    if (lenisRef.current && targetElement) {
      lenisRef.current.scrollTo(targetElement, {
        offset: -72,
        duration: 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
      return;
    }

    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F3ECE2] text-[#531B24]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#531B24] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F3ECE2]"
      >
        Pular para o conteúdo principal
      </a>

      <Navbar onNavigate={handleNavigate} />

      <main id="conteudo-principal">
        <HeroSection onNavigate={handleNavigate} />
        <AboutSection />
        <GallerySection />
        <AboutBiaSection />
        <TestimonialsSection />
        <BridalVideoSection onNavigate={handleNavigate} />
        <ContactSection />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
