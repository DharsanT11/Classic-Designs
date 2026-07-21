import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  serviceType: string;
  message: string;
  /** Honeypot — must stay empty; bots that fill it are discarded. */
  _honey?: string;
}

const SERVICE_OPTIONS = [
  'Custom Embroidery',
  'Laser Cutting',
  'Bulk Orders',
  'Other Inquiry'
] as const;

/** Enquiries open a pre-filled WhatsApp chat with the atelier — no email involved. */
const WHATSAPP_NUMBER = '919994261864';

const buildWhatsAppLink = (data: ContactFormData): string => {
  const lines = [
    "New enquiry — Classic Design's",
    '',
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Service: ${data.serviceType}`,
    '',
    data.message,
  ];
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
};

const ContactSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormData>();

  const onSubmit = (data: ContactFormData) => {
    if (data._honey) return; // spam bot — drop silently

    window.open(buildWhatsAppLink(data), '_blank', 'noopener,noreferrer');
    toast.success('Opening WhatsApp — just press send to reach us.', {
      style: {
        background: '#1A1A1A',
        color: '#FAF9F6',
        borderRadius: '9999px',
        border: '1px solid #9C958A',
      },
    });
    reset();
  };

  return (
    <section id="contact" className="py-section bg-brand-ivory px-margin-mobile md:px-margin-desktop border-t border-brand-charcoal/10">
      <div className="max-w-container-max mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-32">

          {/* Left: Contact Info */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="font-body text-label text-brand-taupe tracking-widest uppercase block mb-8">
              Get in Touch
            </span>
            <h2 className="font-display text-display-md md:text-display-lg text-brand-charcoal mb-12">
              Contact Us.
            </h2>

            <div className="space-y-12 mb-16">
              <div>
                <p className="font-body text-label tracking-[0.2em] uppercase text-brand-taupe mb-4">Our Location</p>
                <p className="font-body text-body-lg text-brand-charcoal/80 leading-relaxed">
                  No.11, Ponnagar, Ganesh Nagar,<br/>
                  3rd Cross, Kvb Nagar North Karur,<br/>
                  Tamil Nadu, 639002 India.
                </p>
                <a href="https://maps.app.goo.gl/CzkDYyEREqhat27E9" target="_blank" rel="noopener noreferrer" className="font-body text-body-base text-brand-taupe hover:text-brand-charcoal transition-colors mt-3 inline-block border-b border-brand-taupe/30">
                  View on Google Maps
                </a>
              </div>

              <div>
                <p className="font-body text-label tracking-[0.2em] uppercase text-brand-taupe mb-4">Direct Inquiry</p>
                <a href="mailto:classicdesignskrr@gmail.com" className="font-body text-body-lg text-brand-charcoal/80 hover:text-brand-charcoal transition-colors block mb-2">
                  classicdesignskrr@gmail.com
                </a>
                <a href="https://wa.me/919994261864" target="_blank" rel="noopener noreferrer" className="font-body text-body-lg text-brand-charcoal/80 hover:text-brand-charcoal transition-colors block">
                  +91 99942 61864
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Form — opens WhatsApp with the enquiry pre-filled */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">

              {/* Honeypot — hidden from real users, catches spam bots */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
                {...register('_honey')}
              />

              <div className="relative group">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-transparent border-b border-brand-charcoal/30 py-4 font-body text-xl text-brand-charcoal placeholder:text-brand-charcoal/30 focus:outline-none focus:border-brand-charcoal transition-colors"
                  {...register('name', { required: 'Name is required' })}
                />
                {errors.name && <p className="absolute -bottom-6 left-0 text-red-800 text-xs tracking-widest uppercase">{errors.name.message}</p>}
              </div>

              <div className="relative group">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-transparent border-b border-brand-charcoal/30 py-4 font-body text-xl text-brand-charcoal placeholder:text-brand-charcoal/30 focus:outline-none focus:border-brand-charcoal transition-colors"
                  {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })}
                />
                {errors.email && <p className="absolute -bottom-6 left-0 text-red-800 text-xs tracking-widest uppercase">{errors.email.message}</p>}
              </div>

              <div className="relative group">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full bg-transparent border-b border-brand-charcoal/30 py-4 font-body text-xl text-brand-charcoal placeholder:text-brand-charcoal/30 focus:outline-none focus:border-brand-charcoal transition-colors"
                  {...register('phone', { required: 'Phone is required', pattern: { value: /^[0-9+\s-]{10,15}$/, message: 'Invalid phone number' } })}
                />
                {errors.phone && <p className="absolute -bottom-6 left-0 text-red-800 text-xs tracking-widest uppercase">{errors.phone.message}</p>}
              </div>

              <div className="relative group">
                <select
                  className="w-full bg-transparent border-b border-brand-charcoal/30 py-4 font-body text-xl text-brand-charcoal/70 focus:outline-none focus:border-brand-charcoal transition-colors appearance-none cursor-pointer"
                  {...register('serviceType', { required: 'Service selection required' })}
                  defaultValue=""
                >
                  <option value="" disabled>Select Service</option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-brand-ivory text-brand-charcoal">{opt}</option>
                  ))}
                </select>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-brand-charcoal/50">
                  <span className="material-symbols-outlined">expand_more</span>
                </div>
                {errors.serviceType && <p className="absolute -bottom-6 left-0 text-red-800 text-xs tracking-widest uppercase">{errors.serviceType.message}</p>}
              </div>

              <div className="relative group">
                <textarea
                  placeholder="Project Details"
                  rows={3}
                  className="w-full bg-transparent border-b border-brand-charcoal/30 py-4 font-body text-xl text-brand-charcoal placeholder:text-brand-charcoal/30 focus:outline-none focus:border-brand-charcoal transition-colors resize-none"
                  {...register('message', { required: 'Message is required' })}
                />
                {errors.message && <p className="absolute -bottom-6 left-0 text-red-800 text-xs tracking-widest uppercase">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                className="btn-editorial mt-8 flex items-center gap-4 w-fit"
              >
                Send Enquiry on WhatsApp
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </button>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
