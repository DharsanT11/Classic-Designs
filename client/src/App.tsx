import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import NotFound from './pages/NotFound';
import Preloader from './components/Preloader';
import SmoothScroll from './components/SmoothScroll';
import BackToTop from './components/BackToTop';

// Lazy-loaded sections
const ArchiveSection = lazy(() => import('./components/ArchiveSection'));
const AtelierSection = lazy(() => import('./components/AtelierSection'));
const TestimonialsSection = lazy(() => import('./components/TestimonialsSection'));
const ContactSection = lazy(() => import('./components/ContactSection'));

/* ---------- Suspense Fallback ---------- */
const SectionLoader: React.FC = () => (
  <div className="flex items-center justify-center py-24 bg-brand-ivory">
    <div className="w-8 h-8 border border-brand-taupe border-t-transparent rounded-full animate-spin" />
  </div>
);

/* ---------- Home Page ---------- */
const HomePage: React.FC = () => {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <Suspense fallback={<SectionLoader />}>
        <AtelierSection />
        <ArchiveSection />
        <TestimonialsSection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <ContactSection />
      </Suspense>
      <Footer />
    </main>
  );
};

/* ---------- App ---------- */
const App: React.FC = () => {
  return (
    <SmoothScroll>
      <Preloader />
      <Toaster position="top-right" />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <WhatsAppButton />
      <BackToTop />
    </SmoothScroll>
  );
};

export default App;
