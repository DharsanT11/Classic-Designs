import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#disciplines' },
  { label: 'About', href: '#atelier' },
  { label: 'Gallery', href: '#archive' },
  { label: 'Contact', href: '#contact' },
] as const;

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('#home');
  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Highlight the nav link for whichever section currently spans a fixed
  // "trigger line" near the top of the viewport. Deliberately NOT based on
  // IntersectionObserver ratios: ratio = (visible area / the section's OWN
  // total height), so a very tall section (e.g. the Gallery, once expanded)
  // scores a low ratio even while it fills the whole screen, letting a short
  // adjacent section that's merely peeking into view outrank it. Checking
  // which section's bounds actually contain the trigger line is unambiguous
  // regardless of how tall any one section is.
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    let ticking = false;
    let rafId: number;

    const computeActive = () => {
      ticking = false;
      const triggerY = window.innerHeight * 0.35;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > triggerY) {
          setActiveId(`#${id}`);
          return;
        }
      }
      // Past the last section (e.g. scrolled into the footer) — keep the last one lit.
      const lastEl = document.getElementById(ids[ids.length - 1]);
      if (lastEl && lastEl.getBoundingClientRect().bottom <= triggerY) {
        setActiveId(`#${ids[ids.length - 1]}`);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(computeActive);
      }
    };

    computeActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Lock scrolling behind the mobile menu.
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      lenis?.stop();
    } else {
      document.body.style.overflow = '';
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [mobileOpen, lenis]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (lenis) {
      lenis.start();
      lenis.scrollTo(href === '#home' ? 0 : href, {
        offset: -72,
        duration: prefersReducedMotion ? 0 : 1.2,
      });
    } else {
      document
        .querySelector(href)
        ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      <header
        className="fixed top-0 w-full z-50 py-4"
        id="top-nav"
      >
        {/* Transparent at the top (sits over the hero); solidifies once scrolled */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -z-10 bg-white shadow-sm transition-opacity duration-500 ease-slow-ease ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <nav className="flex justify-between items-center px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
              className="flex items-center gap-3 group"
            >
              <img
                src={scrolled ? '/images/brand/logo-color.png' : '/images/brand/logo-light.png'}
                alt="Classic Design's Logo"
                className="w-8 h-8 md:w-10 md:h-10 object-contain"
              />
              <span className={`font-brand text-xl md:text-2xl tracking-widest uppercase transition-colors duration-500 ${
                scrolled ? 'text-brand-charcoal' : 'text-brand-ivory'
              }`}>
                Classic Design's
              </span>
            </a>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex gap-12 items-center">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative font-body text-label uppercase tracking-[0.2em] transition-colors duration-500 ${
                    scrolled
                      ? isActive ? 'text-brand-charcoal' : 'text-brand-charcoal/50 hover:text-brand-charcoal'
                      : isActive ? 'text-brand-ivory' : 'text-brand-ivory/70 hover:text-brand-ivory'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px w-full origin-left transition-transform duration-500 ease-expo ${
                      scrolled ? 'bg-brand-charcoal' : 'bg-brand-ivory'
                    } ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                  />
                </a>
              );
            })}
          </div>

          <button
            className={`md:hidden p-2 transition-colors duration-500 ${scrolled ? 'text-brand-charcoal' : 'text-brand-ivory'}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-brand-charcoal flex flex-col items-center justify-center md:hidden"
          >
            <div className="flex flex-col items-center gap-10 w-full px-6">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.07, ease: [0.19, 1, 0.22, 1] }}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className={`font-body font-semibold text-3xl transition-colors tracking-widest uppercase ${
                    activeId === link.href ? 'text-brand-gold' : 'text-brand-ivory hover:text-brand-gold'
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
