import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { GALLERY_FOCUS_EVENT } from '../data/galleryCategories';

const EASE = [0.19, 1, 0.22, 1] as const;

/** Gallery category quick-links shown below the first service. */
const GALLERY_TAGS: { label: string; slug: string | null }[] = [
  { label: 'All Type Apron', slug: 'all-types-apron' },
  { label: 'Napkin', slug: 'napkin' },
  { label: 'Runner', slug: 'runner' },
  { label: 'Table Cloth', slug: 'table-cloth' },
  { label: 'Kitchen Towel', slug: 'kitchen-towel' },
  { label: 'Pot Holder', slug: 'pot-holder' },
  { label: 'Glove', slug: 'glove' },
  { label: 'Kits Items', slug: 'kits-items' },
  { label: 'Towel', slug: 'towel' },
  { label: 'Hood', slug: 'hood' },
  { label: 'Bib', slug: 'bib' },
  { label: 'Baby Glove', slug: 'baby-glove' },
  { label: 'All Types Scallop', slug: 'all-types-scallop' },
  { label: 'Mat', slug: 'mat' },
  { label: 'Quilt', slug: 'quilt' },
];

interface Service {
  number: string;
  label: string;
  heading: React.ReactNode;
  text: string;
  image: string;
  alt: string;
}

const SERVICES: Service[] = [
  {
    number: '01',
    label: 'Custom Embroidery',
    heading: <>Threadwork,<br className="hidden sm:block" /> refined.</>,
    text: 'Traditional South Indian motifs rendered on fast, exacting Tajima machines — from rich bridal zari to clean monograms on table linen. Every stitch holds its tension, even across large runs.',
    image: '/images/editorial/zari-detail.png',
    alt: 'Close-up of gold zari embroidery',
  },
  {
    number: '02',
    label: 'Laser Cutting',
    heading: <>Precision,<br className="hidden sm:block" /> without the fray.</>,
    text: "Vizzac laser systems cut fabric with sealed, fray-free edges — enabling intricate appliqué, layered patterns and architectural shapes that scissors simply can't hold.",
    image: '/images/editorial/laser-geometric.png',
    alt: 'Laser-cut geometric fabric pattern',
  },
  {
    number: '03',
    label: 'Bulk Orders',
    heading: <>Built<br className="hidden sm:block" /> for scale.</>,
    text: 'From our Karur facility we fulfil high-volume orders — cushion covers, quilts and dining sets — for retail and export buyers, produced at pace without surrendering finish.',
    image: '/images/gallery/tablecloth.png',
    alt: 'Gold-embroidered table linen for export dining sets',
  },
];

const ServicesSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const handleTagClick = (slug: string | null) => {
    window.dispatchEvent(new CustomEvent(GALLERY_FOCUS_EVENT, { detail: { slug } }));
  };

  const reveal = (delay = 0) => ({
    initial: prefersReducedMotion ? {} : { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-12%' },
    transition: { duration: 0.9, ease: EASE, delay },
  });

  return (
    <section id="disciplines" className="py-section bg-brand-ivory overflow-hidden">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">

        {/* Section Header */}
        <div className="mb-24 md:mb-40 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-brand-charcoal/10 pb-12">
          <motion.div {...reveal()}>
            <span className="font-body text-label text-brand-taupe tracking-widest uppercase block mb-6">
              Our Services
            </span>
            <h2 className="font-display text-display-md md:text-display-lg text-brand-charcoal">
              What We Do
            </h2>
          </motion.div>

          <motion.p {...reveal(0.15)} className="font-body text-body-lg text-brand-taupe max-w-md mt-8 md:mt-0 text-balance">
            Three disciplines, each with its own craft — brought together under one roof for local and export orders alike.
          </motion.p>
        </div>

        {/* Unified feature panels — one signature card design for every service */}
        <div className="space-y-16 md:space-y-24">
          {SERVICES.map((service, index) => {
            const imageLeft = index % 2 === 1;
            return (
              <motion.div
                key={service.number}
                {...reveal()}
                className="relative bg-brand-charcoal text-brand-ivory rounded-2xl overflow-hidden"
              >
                {/* precision tick motif */}
                <div className="absolute top-8 right-8 z-20 hidden md:flex items-end gap-1.5" aria-hidden="true">
                  {[10, 18, 26, 18, 10].map((h, i) => (
                    <span key={i} className="w-px bg-brand-gold/50" style={{ height: `${h}px` }} />
                  ))}
                </div>

                <div className="grid lg:grid-cols-2 items-stretch">
                  <div className={`p-10 md:p-14 lg:p-20 flex flex-col justify-center order-2 ${imageLeft ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex items-center gap-4 mb-6">
                      <span className="font-display text-2xl text-brand-gold">{service.number}</span>
                      <span className="h-px w-12 bg-brand-gold/50" />
                      <span className="font-body text-label text-brand-taupeLight tracking-widest uppercase">
                        {service.label}
                      </span>
                    </div>
                    <h3 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6 leading-[1.05]">
                      {service.heading}
                    </h3>
                    <p className="font-body text-lg md:text-xl text-brand-ivory/70 leading-relaxed max-w-lg text-balance">
                      {service.text}
                    </p>
                  </div>

                  <div className={`group relative min-h-[300px] lg:min-h-[540px] order-1 overflow-hidden ${imageLeft ? 'lg:order-1' : 'lg:order-2'}`}>
                    <img
                      src={service.image}
                      alt={service.alt}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover scale-105 transition-transform duration-[1.5s] ease-out group-hover:scale-100"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t from-brand-charcoal/70 via-brand-charcoal/10 to-transparent ${
                        imageLeft ? 'lg:bg-gradient-to-r' : 'lg:bg-gradient-to-l'
                      }`}
                    />
                  </div>
                </div>

                {/* Gallery category quick-links — shown only below the first service */}
                {index === 0 && (
                  <motion.div
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-10%' }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
                    className="relative z-10 border-t border-brand-ivory/10 px-6 sm:px-10 md:px-14 lg:px-20 py-10 md:py-12"
                  >
                    <span className="font-body text-label text-brand-taupeLight tracking-widest uppercase block mb-6">
                      Browse by Category
                    </span>
                    <div className="flex flex-wrap gap-3">
                      {GALLERY_TAGS.map((tag) => (
                        <button
                          key={tag.label}
                          type="button"
                          onClick={() => handleTagClick(tag.slug)}
                          className="px-5 py-2.5 rounded-full border border-brand-ivory/25 bg-brand-ivory/[0.03] font-body text-sm text-brand-ivory/80 tracking-wide whitespace-nowrap
                                     transition-all duration-300 ease-slow-ease
                                     hover:border-brand-gold hover:text-brand-gold hover:bg-brand-gold/10
                                     active:scale-95 active:border-brand-gold active:text-brand-gold
                                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-charcoal"
                        >
                          {tag.label}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
