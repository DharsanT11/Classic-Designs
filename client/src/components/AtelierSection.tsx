import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

const AtelierSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="atelier" className="py-section bg-brand-charcoal text-brand-ivory overflow-hidden">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        
        {/* Intro Story */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-32 items-center mb-32 md:mb-48">
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
          >
            <span className="font-body text-label text-brand-taupe tracking-widest uppercase block mb-8">
              The Atelier
            </span>
            <h2 className="font-display text-display-md md:text-display-lg mb-8 leading-[1.1]">
              Rooted in Karur.<br/>Crafted for the World.
            </h2>
            <div className="w-12 h-px bg-brand-taupe mb-8"></div>
            <p className="font-body text-body-lg text-brand-ivory/80 leading-relaxed max-w-lg mb-6">
              We are a dedicated Computerized Embroidery Unit based in the historic textile hub of Karur, specializing in precision thread work and laser cutting for both retail clients and large-scale export orders. Every design is programmed and executed in-house, giving us full control over consistency from the first piece to the last.
            </p>
            <p className="font-body text-body-base text-brand-taupe leading-relaxed max-w-lg">
              Every piece that leaves our atelier is a testament to 'quiet luxury'—where the quality of the stitch speaks louder than the design itself.
            </p>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative aspect-square w-full max-w-md mx-auto lg:mx-0 lg:ml-auto bg-brand-charcoalLight rounded-2xl overflow-hidden"
          >
            <img
              src="/images/brand/brand-mark-full.png"
              alt="Classic Design's — Stitched to Perfection"
              loading="lazy"
              className="w-full h-full object-contain"
            />
            {/* Subtle frame */}
            <div className="absolute -inset-4 border border-brand-taupe/20 hidden md:block"></div>
          </motion.div>
        </div>

        {/* Technology Sub-section */}
        <div className="pt-24 border-t border-brand-ivory/10">
          <div className="text-center mb-24">
            <h3 className="font-display text-4xl md:text-5xl mb-6">Our Machines</h3>
            <p className="font-body text-body-base text-brand-taupe max-w-xl mx-auto">
              Our capability to handle bulk export orders without compromising on bespoke quality is driven by our investment in world-class technology.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
            
            {/* Tajima */}
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="group"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-brand-charcoalLight mb-8 image-reveal">
                <img
                  src="/images/editorial/tajima-machine.jpg"
                  alt="Tajima Embroidery Machine Needles"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-body text-label text-brand-taupe tracking-widest uppercase block mb-4">
                Since 2007
              </span>
              <h4 className="font-display text-3xl mb-4">Tajima Systems</h4>
              <p className="font-body text-body-base text-brand-ivory/70 leading-relaxed">
                Japanese multi-head technology ensuring absolute tension consistency. Designed for complex, multi-color thread work across high-volume runs.
              </p>
            </motion.div>

            {/* Vizzac */}
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="group md:mt-24"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-brand-charcoalLight mb-8 image-reveal">
                <img
                  src="/images/editorial/laser-machine.jpg"
                  alt="Laser cutting machine in the workshop"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-body text-label text-brand-taupe tracking-widest uppercase block mb-4">
                2025 Integration
              </span>
              <h4 className="font-display text-3xl mb-4">Vizzac Laser</h4>
              <p className="font-body text-body-base text-brand-ivory/70 leading-relaxed">
                State-of-the-art cutting precision. Enables complex, fray-free appliqué layering and architectural cuts on modern synthetic fabrics.
              </p>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default AtelierSection;
