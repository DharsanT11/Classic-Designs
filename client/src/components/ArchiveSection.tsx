import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { GALLERY_CATEGORIES, galleryItemId, GALLERY_FOCUS_EVENT } from '../data/galleryCategories';

/** Roughly two rows at the widest (3-column) breakpoint before "Show More" is needed. */
const INITIAL_VISIBLE = 6;

/** 'active' = tag-selected, always shows the colour reveal regardless of hover.
 * 'suppressed' = a *different* card is tag-selected, so hover is ignored on this one.
 * 'normal' = no tag selection anywhere — plain hover-driven reveal. */
type ArchiveImageState = 'active' | 'suppressed' | 'normal';

/** Shows the category photo once it exists at its path; a clean brand-styled
 * placeholder until then, so the grid never breaks while photos are pending. */
const ArchiveImage: React.FC<{ src: string; alt: string; state: ArchiveImageState }> = ({ src, alt, state }) => {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-surface-accent text-brand-taupe px-4 text-center">
        <span className="material-symbols-outlined text-3xl opacity-40" aria-hidden="true">image</span>
        <span className="font-body text-label uppercase tracking-widest opacity-60">{alt}</span>
      </div>
    );
  }

  // Tag-selection priority: 'active' always reveals; 'suppressed' never reveals
  // (hover is ignored while another card is selected); 'normal' is hover-driven.
  const revealClass =
    state === 'active'
      ? 'grayscale-0 scale-105'
      : state === 'suppressed'
        ? 'grayscale scale-100'
        : 'grayscale scale-100 group-hover:grayscale-0 group-hover:scale-105';

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setErrored(true)}
      className={`w-full h-full object-cover transition-all duration-[2200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${revealClass}`}
    />
  );
};

const ArchiveSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [pendingFocusSlug, setPendingFocusSlug] = useState<string | null>(null);
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);

  const visibleItems = expanded ? GALLERY_CATEGORIES : GALLERY_CATEGORIES.slice(0, INITIAL_VISIBLE);
  const hasMore = GALLERY_CATEGORIES.length > INITIAL_VISIBLE;

  const scrollToEl = (el: HTMLElement, offset = -100) => {
    if (lenis) {
      lenis.scrollTo(el, { offset, duration: prefersReducedMotion ? 0 : 1.1 });
    } else {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  // Other sections (e.g. Services tags) ask us to expand, scroll to, and
  // highlight a specific category via this event.
  useEffect(() => {
    const handler = (e: Event) => {
      const slug = (e as CustomEvent<{ slug: string | null }>).detail?.slug ?? null;
      if (!slug) {
        if (sectionRef.current) scrollToEl(sectionRef.current, -80);
        return;
      }
      const exists = GALLERY_CATEGORIES.some((c) => c.slug === slug);
      if (!exists) return;
      setExpanded(true);
      setPendingFocusSlug(slug);
    };
    window.addEventListener(GALLERY_FOCUS_EVENT, handler);
    return () => window.removeEventListener(GALLERY_FOCUS_EVENT, handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lenis]);

  // Once the target card is in the (now-expanded) DOM, wait for the CSS multi-column
  // layout to finish reflowing (its position settles across consecutive frames) before
  // scrolling to it — scrolling mid-reflow lands on a stale coordinate.
  useEffect(() => {
    if (!pendingFocusSlug) return;
    let findAttempts = 0;
    let findTimer: ReturnType<typeof setTimeout>;
    let settleFrame: number;
    let lastTop: number | null = null;
    let stableFrames = 0;

    const waitForSettle = (el: HTMLElement) => {
      const top = el.getBoundingClientRect().top;
      if (lastTop !== null && Math.abs(top - lastTop) < 0.5) {
        stableFrames += 1;
      } else {
        stableFrames = 0;
      }
      lastTop = top;

      if (stableFrames >= 3) {
        scrollToEl(el, -120);
        setHighlightedSlug(pendingFocusSlug);
        setPendingFocusSlug(null);
        return;
      }
      settleFrame = requestAnimationFrame(() => waitForSettle(el));
    };

    const findEl = () => {
      const el = document.getElementById(galleryItemId(pendingFocusSlug));
      if (el) {
        settleFrame = requestAnimationFrame(() => waitForSettle(el));
        return;
      }
      findAttempts += 1;
      if (findAttempts < 10) findTimer = setTimeout(findEl, 60);
    };
    findEl();

    return () => {
      clearTimeout(findTimer);
      cancelAnimationFrame(settleFrame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingFocusSlug]);

  // Dismiss the highlight when clicking anywhere outside the highlighted card.
  // A long fallback timer clears it too, in case the user never clicks (e.g. keeps scrolling).
  useEffect(() => {
    if (!highlightedSlug) return;

    const handlePointerDown = (e: PointerEvent) => {
      const el = document.getElementById(galleryItemId(highlightedSlug));
      if (el && !el.contains(e.target as Node)) setHighlightedSlug(null);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    const fallback = window.setTimeout(() => setHighlightedSlug(null), 6000);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.clearTimeout(fallback);
    };
  }, [highlightedSlug]);

  const handleToggle = () => {
    if (expanded) {
      setExpanded(false);
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        if (rect.top < 0) scrollToEl(sectionRef.current, -80);
      }
    } else {
      setExpanded(true);
    }
  };

  return (
    <section id="archive" ref={sectionRef} className="py-section bg-brand-ivory text-brand-charcoal">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">

        {/* Header */}
        <div className="mb-24 text-center">
          <span className="font-body text-label text-brand-taupe tracking-widest uppercase block mb-6">
            The Archive
          </span>
          <h2 className="font-display text-display-md max-w-3xl mx-auto leading-tight">
            A curated selection of our finest textile commissions.
          </h2>
        </div>

        {/* Masonry-style Grid (using CSS columns for pure masonry, or complex grid) */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          <AnimatePresence initial={false}>
            {visibleItems.map((item, index) => {
              const isActive = highlightedSlug === item.slug;
              const imageState: 'active' | 'suppressed' | 'normal' = isActive
                ? 'active'
                : highlightedSlug
                  ? 'suppressed'
                  : 'normal';
              return (
                <motion.div
                  key={item.id}
                  id={galleryItemId(item.slug)}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -20 }}
                  transition={{ duration: 0.6, delay: index >= INITIAL_VISIBLE ? 0 : (index % 3) * 0.1 }}
                  className="break-inside-avoid group cursor-pointer scroll-mt-24"
                >
                  <motion.div
                    animate={{ scale: isActive ? 1.035 : 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    className={`relative w-full overflow-hidden rounded-2xl bg-surface-accent mb-4 ${item.aspectRatio} transition-shadow duration-500 ${
                      isActive
                        ? 'ring-2 ring-brand-gold ring-offset-4 ring-offset-brand-ivory shadow-[0_12px_40px_-8px_rgba(197,168,128,0.5)]'
                        : ''
                    }`}
                  >
                    <ArchiveImage src={item.image} alt={item.title} state={imageState} />
                  </motion.div>
                  <div
                    className={`flex justify-between items-end border-b border-brand-charcoal/10 pb-4 mt-6 transition-opacity ${
                      isActive ? 'opacity-100' : highlightedSlug ? 'opacity-80' : 'opacity-80 group-hover:opacity-100'
                    }`}
                  >
                    <p className="font-display text-xl text-brand-charcoal">
                      {item.title}
                    </p>
                    <span className="font-body text-label text-brand-taupe">
                      {item.id}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {hasMore && (
          <div className="mt-16 text-center">
            <button
              type="button"
              onClick={handleToggle}
              className="btn-editorial mx-auto"
              aria-expanded={expanded}
            >
              {expanded ? 'Show Less' : 'Show More'}
              <span
                className="material-symbols-outlined transition-transform duration-500"
                style={{ fontVariationSettings: "'wght' 300", transform: expanded ? 'rotate(180deg)' : 'none' }}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>
          </div>
        )}

        <div className="mt-16 text-center">
          <a href="#contact" className="btn-editorial">
            Commission a Project
          </a>
        </div>

      </div>
    </section>
  );
};

export default ArchiveSection;
