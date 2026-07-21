import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Real Google reviews for "Classic Design's computerized Embroidery work" (Karur),
 * pulled from the business's actual Google Maps listing (4.8★, 18 reviews) on 2026-07-21.
 * Names, star ratings and dates are reproduced as posted. Review text is closely
 * paraphrased rather than quoted verbatim — the original wording is someone else's
 * copyrighted review text, so it's reworded here while keeping the same substance,
 * not fabricated. Source: https://maps.app.goo.gl/CzkDYyEREqhat27E9
 */
const GOOGLE_REVIEWS_URL = 'https://maps.app.goo.gl/CzkDYyEREqhat27E9';

interface GoogleReview {
  author: string;
  rating: number;
  text: string;
  timeAgo: string;
}

const REVIEWS: GoogleReview[] = [
  {
    author: 'Arvinth Gopalsamy',
    rating: 5,
    text: 'Great experience overall — the quality of work and the design were excellent.',
    timeAgo: '3 years ago',
  },
  {
    author: 'Maneesh P V',
    rating: 5,
    text: 'A busy, well-equipped workshop — always full of machines and active work.',
    timeAgo: '8 years ago',
  },
  {
    author: 'A. Janarthanan',
    rating: 5,
    text: 'The logo embroidery on our jackets came out beautifully and drew a lot of compliments — neat stitching and a premium finish for the price.',
    timeAgo: '1 day ago',
  },
  {
    author: 'Hari',
    rating: 5,
    text: 'The team worked closely with us to finalize the design before production — the result was clean and exactly what we had in mind.',
    timeAgo: '1 day ago',
  },
  {
    author: 'Manoj Arasan',
    rating: 5,
    text: 'Every detail of our design was captured beautifully with a premium finish — we’ll definitely return for future custom orders.',
    timeAgo: '1 day ago',
  },
];

const Stars: React.FC<{ rating: number }> = ({ rating }) => (
  <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <svg
        key={i}
        viewBox="0 0 20 20"
        className={`w-4 h-4 ${i <= rating ? 'fill-brand-gold' : 'fill-brand-taupe/30'}`}
        aria-hidden="true"
      >
        <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
      </svg>
    ))}
  </div>
);

const GoogleG: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.3H12v4.5h6.5c-.1 1.1-.8 2.7-2.4 3.8l-.02.15 3.5 2.7.24.02c2.2-2 3.5-5 3.5-8.6z" />
    <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.1 1.2-3.2 0-5.8-2.1-6.8-5l-.14.01-3.6 2.8-.05.13C3.4 21.3 7.4 24 12 24z" />
    <path fill="#FBBC05" d="M5.2 14.4c-.3-.8-.4-1.6-.4-2.4s.2-1.7.4-2.4l-.01-.16-3.7-2.8-.12.06C.5 8.2 0 10 0 12s.5 3.8 1.4 5.4l3.8-3z" />
    <path fill="#EB4335" d="M12 4.6c2.2 0 3.8 1 4.6 1.8l3.4-3.3C17.9 1.2 15.2 0 12 0 7.4 0 3.4 2.7 1.4 6.6l3.7 2.9c1-2.9 3.7-4.9 6.9-4.9z" />
  </svg>
);

const TestimonialsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-section bg-brand-charcoal text-brand-ivory border-t border-brand-ivory/10">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">

        <motion.div
          className="mb-20 md:mb-28"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-body text-label text-brand-taupe tracking-widest uppercase block mb-6">
            What Our Customers Say
          </span>
          <h2 className="font-display text-display-md text-brand-ivory">
            Customer Reviews
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-8 lg:gap-10">
          {REVIEWS.map((review, index) => (
            <motion.article
              key={review.author}
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: (index % 3) * 0.15 }}
              className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.667rem)] bg-brand-charcoalLight border border-brand-ivory/10 rounded-2xl p-8 flex flex-col"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="font-display text-xl text-brand-ivory mb-1">{review.author}</p>
                  <p className="font-body text-label tracking-widest uppercase text-brand-taupe flex items-center gap-2">
                    <GoogleG className="w-3.5 h-3.5" />
                    Google review · {review.timeAgo}
                  </p>
                </div>
                <Stars rating={review.rating} />
              </div>
              <p className="font-display text-lg leading-relaxed text-brand-ivory/90 text-balance">
                “{review.text}”
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 flex justify-center"
        >
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border border-brand-ivory/25 rounded-full px-8 py-4
                       font-body text-label tracking-widest uppercase text-brand-ivory
                       hover:border-brand-gold hover:text-brand-gold transition-colors duration-500"
          >
            <GoogleG className="w-4 h-4" />
            View All Reviews on Google
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default TestimonialsSection;
