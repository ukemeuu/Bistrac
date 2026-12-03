import React, { useRef } from 'react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stripRef = useRef(null);

  const instagramPhotos = [
    '/projects/ahero-countryside-villa/Aerial View.webp',
    '/projects/eldoret-kapseret-villa/193703 (1).webp',
    '/projects/sega-maisonette/Front View.webp',
    '/projects/karen-maisonette/200970.webp',
    '/projects/joska-villa/Aerial View.webp',
    '/projects/ahero-countryside-villa/Front View.webp',
    '/projects/sega-maisonette/Aerial View.webp',
    '/projects/nziu-villa/Exterior_1 - Photo.webp',
    '/projects/nziu-villa/Exterior_2 - Photo.webp',
  ];

  const socialLinks = [
    {
      name: 'Instagram',
      href: 'https://instagram.com/bilstrac_consultants',
      icon: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
        </svg>
      )
    },
    {
      name: 'Facebook',
      href: 'https://facebook.com/bilstrac',
      icon: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/company/bilstrac',
      icon: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
        </svg>
      )
    },
  ];

  const scrollStrip = (dir) => {
    if (stripRef.current) {
      stripRef.current.scrollBy({ left: dir * 280, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-dark relative overflow-hidden">

      {/* ── INSTAGRAM STRIP ─────────────────────────────────────── */}
      <div className="w-full bg-[#0f1318] border-t border-b border-slate-700/30">
        {/* Header */}
        <div className="py-4 px-6 text-center">
          <p className="text-slate-400 text-sm tracking-widest uppercase font-medium">
            Follow us on Instagram{' '}
            <a
              href="https://instagram.com/bilstrac_consultants"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-slate-300 transition-colors font-semibold"
              style={{ textTransform: 'none', letterSpacing: 'normal' }}
            >
              @bilstrac_consultants
            </a>
          </p>
        </div>

        {/* Photo Strip */}
        <div className="relative">
          {/* Scroll left button */}
          <button
            onClick={() => scrollStrip(-1)}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-black/60 hover:bg-black/90 border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all"
            aria-label="Scroll left"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>

          {/* Scroll right button */}
          <button
            onClick={() => scrollStrip(1)}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-black/60 hover:bg-black/90 border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all"
            aria-label="Scroll right"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>

          {/* Scrollable row */}
          <div
            ref={stripRef}
            className="flex overflow-x-auto scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {instagramPhotos.map((photo, i) => (
              <a
                key={i}
                href="https://instagram.com/bilstrac_consultants"
                target="_blank"
                rel="noopener noreferrer"
                className="relative flex-none overflow-hidden group"
                style={{ width: '16.666%', minWidth: '180px', height: '200px' }}
              >
                {/* Thin divider between photos */}
                {i !== 0 && (
                  <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-800 z-10" />
                )}
                <img
                  src={photo}
                  alt={`Bilstrac project ${i + 1}`}
                  className="w-full h-full object-cover brightness-50 group-hover:brightness-90 transition-all duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Hover Instagram overlay icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-slate-900/60 backdrop-blur-sm border border-slate-500/30 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Slate accent line at bottom of strip */}
          <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-slate-500/40 to-transparent" />
        </div>
      </div>
      {/* ────────────────────────────────────────────────────────── */}

      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-white/[0.015] rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />

      <div className="container pt-20 pb-12">
        <div className="grid lg:grid-cols-4 gap-16 mb-20">

          {/* Brand & Map */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <img src="/logo.jpg" alt="BILSTRAC" className="h-10 brightness-200 grayscale" loading="lazy" />
              <div className="text-white font-display font-bold text-xl tracking-tight uppercase">
                Bilstrac <span className="text-gray-500 font-light">Consultants</span>
              </div>
            </div>

            <p className="text-white/40 text-sm leading-relaxed mb-8 max-w-sm">
              A design-based collective delivering innovative architecture, interiors, masterplans, project management and graphic design solutions that transcend convention, engage and inspire our clients.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4 mb-12">
              {socialLinks.map((social, i) => {
                const Icon = social.icon;
                return (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-white/10 flex items-center justify-center text-white/40 hover:border-white hover:text-white transition-all duration-300"
                    aria-label={social.name}
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>

            {/* Google Maps Embed */}
            <div className="w-full h-48 rounded-sm overflow-hidden grayscale opacity-30 hover:opacity-60 transition-opacity border border-white/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7758362371!2d36.85848!3d-1.310636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1110f03126bd%3A0x6b095697d877e562!2sPurple%20Tower!5e0!3m2!1sen!2ske!4v1713833000000!5m2!1sen!2ske"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bilstrac Location - Purple Tower"
              />
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] mb-8 text-gray-400">Office</h4>
            <div className="space-y-6">
              <a href="mailto:info@bilstracltd.com" className="flex items-center gap-3 text-white/40 hover:text-white transition-colors text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                info@bilstracltd.com
              </a>
              <div className="flex items-center gap-3 text-white/40 text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                Purple Tower, Mombasa Rd. Nairobi, Kenya
              </div>
              <a href="https://www.bilstracconsultants.com" className="flex items-center gap-3 text-white/40 hover:text-white transition-colors text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/><path d="M2 12h20"/></svg>
                www.bilstracconsultants.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] mb-8 text-gray-400">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { name: 'Home', href: '/#home' },
                { name: 'About Us', href: '/#about' },
                { name: 'Services', href: '/#services' },
                { name: 'Portfolio', href: '/#portfolio' },
                { name: 'Our Team', href: '/#team' },
                { name: 'Blog', href: '/blog' },
                { name: 'Contact', href: '/#contact' },
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/40 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col items-center justify-center gap-4 text-center">
          <p className="text-white/30 text-sm">
            &copy; {new Date().getFullYear()} Bilstrac Consultants Co. Ltd. All rights reserved. | Actualizing your world.
          </p>
          <p className="text-white/30 text-xs">
            Designed &amp; Developed by{' '}
            <a
              href="https://www.mani24.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors underline decoration-white/20 underline-offset-4"
            >
              Mani24
            </a>
          </p>
          <button
            onClick={scrollToTop}
            className="w-12 h-12 border border-white/10 flex items-center justify-center hover:border-white hover:text-white transition-all group text-white/40 mt-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-y-1 transition-transform"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
