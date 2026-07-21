import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLenis } from 'lenis/react';

const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 800);
    };
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          onClick={scrollToTop}
          className="fixed bottom-28 right-7 z-50 flex items-center justify-center text-brand-taupe hover:text-brand-charcoal transition-colors group"
          aria-label="Back to top"
        >
          <span className="font-body text-label tracking-widest uppercase mr-3 opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0 duration-500 hidden md:block">
            Top
          </span>
          <div className="w-12 h-12 border border-brand-taupe/30 bg-brand-ivory/80 backdrop-blur-sm shadow-md flex items-center justify-center rounded-full group-hover:border-brand-charcoal group-hover:bg-brand-ivory transition-all duration-500">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'wght' 200" }}>
              arrow_upward
            </span>
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
