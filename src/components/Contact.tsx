import React from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-brand-amber font-bold mb-4 block">
              Get in Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">
              Ready to <span className="italic">Start?</span>
            </h2>
            <p className="text-brand-light/60 mb-12 leading-relaxed">
              Whether it's a small repair or a large-scale installation, our team is ready to assist you. 
              Fill out the form or call us directly for immediate support.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-brand-amber shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest opacity-50 mb-1">Call Us 24/7</div>
                  <a href="tel:01162216235" className="text-xl font-bold hover:text-brand-amber transition-colors">011-6221 6235</a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-brand-amber shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest opacity-50 mb-1">Visit Us</div>
                  <div className="text-sm font-medium">BATU 11, Jalan Emas 5, Taman Emas, 43200 Cheras, Selangor</div>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-brand-amber shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest opacity-50 mb-1">Working Hours</div>
                  <div className="text-sm font-medium">Open 24 Hours, 7 Days a Week</div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-8 md:p-12 rounded-3xl">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold opacity-50">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-amber transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold opacity-50">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+60 12-345 6789"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-amber transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold opacity-50">Service Type</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-amber transition-colors appearance-none">
                  <option className="bg-brand-dark">Plumbing Service</option>
                  <option className="bg-brand-dark">Electrical Service</option>
                  <option className="bg-brand-dark">Emergency Repair</option>
                  <option className="bg-brand-dark">Maintenance Audit</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold opacity-50">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-amber transition-colors resize-none"
                ></textarea>
              </div>

              <button className="w-full bg-brand-amber text-brand-dark py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-amber-400 transition-all">
                Send Request
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
