import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <a href="#" className="flex flex-col mb-6">
              <span className="text-2xl font-bold tracking-tighter text-brand-amber leading-none">HEN</span>
              <span className="text-[10px] uppercase tracking-[0.2em] opacity-70">Plumbing & Electrical</span>
            </a>
            <p className="text-sm text-brand-light/50 leading-relaxed mb-8">
              Setting the gold standard for plumbing and electrical services in Cheras and beyond. 
              Quality you can see, reliability you can trust.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-brand-amber hover:text-brand-dark transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['Services', 'Technicians', 'Pricing', 'Gallery', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-sm text-brand-light/50 hover:text-brand-amber transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-8">Services</h4>
            <ul className="space-y-4">
              {['Emergency Plumbing', 'Electrical Repair', 'Water Heater', 'Smart Home', 'Safety Audit'].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-sm text-brand-light/50 hover:text-brand-amber transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-8">Newsletter</h4>
            <p className="text-sm text-brand-light/50 mb-6">Subscribe for maintenance tips and exclusive offers.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-brand-amber w-full"
              />
              <button className="bg-brand-amber text-brand-dark px-4 py-2 rounded-lg font-bold text-xs">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
          <div className="text-[10px] uppercase tracking-widest opacity-40">
            © 2024 Hen Plumbing & Electrical Services. All Rights Reserved.
          </div>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest opacity-40">
            <a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
