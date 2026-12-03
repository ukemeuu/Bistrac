import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X, Calendar } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check if we are on a page that needs a persistent solid header (e.g. Blog or Project details)
  const isSolidPage = location.pathname.startsWith('/blog') || location.pathname.startsWith('/projects');

  const navLinks = [
    { name: 'Home', href: '/#home' },
    { name: 'About', href: '/#about' },
    { name: 'Services', href: '/#services' },
    { name: 'Portfolio', href: '/#portfolio' },
    { name: 'Team', href: '/#team' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      (isScrolled || isSolidPage) 
        ? 'bg-dark shadow-lg shadow-black/20 py-4 border-b border-white/5' 
        : 'bg-transparent py-6'
    }`}>
      <div className="container flex justify-between items-center">
        {/* Logo */}
        <a href="/#home" className="flex items-center space-x-3 group">
          <img src="/logo.jpg" alt="BILSTRAC Logo" className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110" />
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-2xl tracking-tight text-white">BILSTRAC</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold uppercase tracking-widest transition-colors text-white/70 hover:text-primary relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a href="tel:+254700429857" className="btn btn-blue text-[10px]">
            <Calendar size={14} className="mr-2" />
            Get a Quote
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-dark/98 backdrop-blur-xl shadow-xl transition-all duration-300 overflow-hidden border-t border-white/5 ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="flex flex-col p-8 space-y-5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-white/80 font-semibold uppercase tracking-wider text-sm hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a href="tel:+254700429857" className="btn btn-blue text-xs mt-4 w-fit">
            Get a Quote
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
