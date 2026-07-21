import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-charcoal w-full py-16 md:py-24 border-t border-brand-ivory/10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-brand-ivory">
        
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <img src="/images/brand/logo-light.png" alt="Classic Design's Logo" className="w-9 h-9 object-contain" />
            <span className="font-brand text-3xl tracking-widest uppercase text-brand-ivory/90">
              Classic Design's
            </span>
          </div>
          <p className="font-body text-body-base text-brand-taupeLight mb-8 max-w-sm">
            High-quality computerized embroidery and laser cutting work in Karur, Tamil Nadu.
          </p>
          <p className="font-body text-label text-brand-taupe opacity-60">
            © {new Date().getFullYear()} Classic Design's computerized Embroidery work.
          </p>
        </div>

        <div>
          <span className="font-body text-label tracking-[0.2em] uppercase text-brand-taupe block mb-6">
            Contact Us
          </span>
          <ul className="space-y-4">
            <li>
              <a href="mailto:classicdesignskrr@gmail.com" className="font-body text-body-base text-brand-ivory/80 hover:text-brand-ivory transition-colors">
                classicdesignskrr@gmail.com
              </a>
            </li>
            <li>
              <a href="https://wa.me/919994261864" target="_blank" rel="noopener noreferrer" className="font-body text-body-base text-brand-ivory/80 hover:text-brand-ivory transition-colors">
                +91 99942 61864
              </a>
            </li>
            <li>
              <a href="https://maps.app.goo.gl/CzkDYyEREqhat27E9" target="_blank" rel="noopener noreferrer" className="font-body text-body-base text-brand-ivory/80 hover:text-brand-ivory transition-colors mt-2 block leading-relaxed">
                No.11, Ponnagar, Ganesh Nagar,<br/>3rd Cross, Kvb Nagar North Karur,<br/>Tamil Nadu, 639002 India.
              </a>
            </li>
          </ul>
        </div>

        <div>
          <span className="font-body text-label tracking-[0.2em] uppercase text-brand-taupe block mb-6">
            Explore
          </span>
          <ul className="space-y-4">
            <li>
              <a href="#disciplines" className="font-body text-body-base text-brand-ivory/80 hover:text-brand-ivory transition-colors">
                Services
              </a>
            </li>
            <li>
              <a href="#atelier" className="font-body text-body-base text-brand-ivory/80 hover:text-brand-ivory transition-colors">
                About
              </a>
            </li>
            <li>
              <a href="#archive" className="font-body text-body-base text-brand-ivory/80 hover:text-brand-ivory transition-colors">
                Gallery
              </a>
            </li>
            <li>
              <a href="#contact" className="font-body text-body-base text-brand-ivory/80 hover:text-brand-ivory transition-colors">
                Contact
              </a>
            </li>
          </ul>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
