import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'Technicians', href: '#technicians' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        isScrolled ? 'bg-brand-dark/90 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#" className="flex flex-col">
          <span className="text-xl font-bold tracking-tighter text-brand-amber leading-none">HEN</span>
          <span className="text-[10px] uppercase tracking-[0.2em] opacity-70">Plumbing & Electrical</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs uppercase tracking-widest font-medium hover:text-brand-amber transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:01162216235"
            className="flex items-center gap-2 bg-brand-amber text-brand-dark px-4 py-2 rounded-full text-xs font-bold hover:bg-amber-400 transition-all"
          >
            <Phone size={14} />
            011-6221 6235
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-brand-light"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-brand-gray border-t border-white/10 p-6 flex flex-col gap-4 md:hidden animate-in fade-in slide-in-from-top-4 duration-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm uppercase tracking-widest font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:01162216235"
            className="flex items-center justify-center gap-2 bg-brand-amber text-brand-dark py-3 rounded-lg text-sm font-bold"
          >
            <Phone size={16} />
            Call Now
          </a>
        </div>
      )}
    </nav>
  );
}
