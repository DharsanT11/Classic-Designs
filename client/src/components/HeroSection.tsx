import React from 'react';
import { motion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis();

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-brand-charcoal flex items-end">
      
      {/* Background Image with slow scale reveal */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.6 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="/images/editorial/hero-macro.png" 
          alt="Macro detail of gold embroidery thread" 
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/40 to-transparent"></div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pb-24 md:pb-32 flex flex-col items-start justify-end h-full">
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="w-full"
        >
          <span className="font-body text-label text-brand-ivory tracking-widest uppercase block mb-6 opacity-70">
            Karur, Tamil Nadu
          </span>
          <h1 className="font-display text-display-lg md:text-display-huge text-brand-ivory mb-8 max-w-5xl">
            Quality Embroidery<br/>& Laser Cutting.
          </h1>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full border-t border-brand-ivory/20 pt-8 gap-6">
            <p className="font-body text-body-lg text-brand-ivory/80 max-w-md text-balance">
              High-quality computerized embroidery and laser cutting work.
            </p>
            
            <a
              href="#archive"
              className="btn-editorial-light"
              onClick={(e) => {
                e.preventDefault();
                if (lenis) {
                  lenis.scrollTo('#archive', { offset: -72, duration: prefersReducedMotion ? 0 : 1.4 });
                } else {
                  document.querySelector('#archive')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
                }
              }}
            >
              View Our Work
            </a>
          </div>
        </motion.div>
      </div>

    </section>
  );
};

export default HeroSection;
