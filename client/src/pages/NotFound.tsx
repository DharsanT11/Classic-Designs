import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-brand-charcoal text-brand-ivory flex items-center justify-center px-6 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
        className="text-center max-w-xl"
      >
        {/* Decorative embroidery-style hoop */}
        <motion.svg
          viewBox="0 0 200 200"
          fill="none"
          className="w-36 h-36 mx-auto mb-12 opacity-70"
          aria-hidden="true"
          initial={{ rotate: -8, scale: 0.9, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 0.7 }}
          transition={{ duration: 1.4, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
        >
          <circle cx="100" cy="100" r="90" stroke="#C5A880" strokeWidth="1" />
          <circle cx="100" cy="100" r="70" stroke="#C5A880" strokeWidth="0.8" />
          <circle cx="100" cy="100" r="50" stroke="#C5A880" strokeWidth="0.6" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30) * Math.PI / 180;
            return (
              <line
                key={i}
                x1={100 + 50 * Math.cos(angle)}
                y1={100 + 50 * Math.sin(angle)}
                x2={100 + 90 * Math.cos(angle)}
                y2={100 + 90 * Math.sin(angle)}
                stroke="#C5A880"
                strokeWidth="0.5"
              />
            );
          })}
          <text
            x="100"
            y="112"
            textAnchor="middle"
            fill="#C5A880"
            fontSize="34"
            fontFamily="'Cormorant Garamond', serif"
            letterSpacing="2"
          >
            404
          </text>
        </motion.svg>

        <span className="font-body text-label text-brand-taupe tracking-widest uppercase block mb-6">
          Page Not Found
        </span>
        <h1 className="font-display text-display-md text-brand-ivory mb-6 leading-tight">
          This Thread Leads Nowhere
        </h1>
        <p className="font-body text-body-lg text-brand-ivory/70 mb-12 text-balance max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist — like a pattern without a
          needle. Let&apos;s take you back to where the work is.
        </p>

        <div className="flex justify-center">
          <button
            onClick={() => navigate('/')}
            className="btn-editorial-light"
            id="not-found-return-home"
          >
            Return Home
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'wght' 300" }}>
              arrow_forward
            </span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
