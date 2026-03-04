import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Zap, Droplets } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop"
          alt="Industrial Background"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-b from-brand-dark/50 via-brand-dark to-brand-dark"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="h-[1px] w-12 bg-brand-amber"></span>
              <span className="text-xs uppercase tracking-[0.3em] text-brand-amber font-bold">
                24/7 Emergency Services
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-[1.1] mb-8">
              Expert <span className="text-gradient">Plumbing</span> & <br />
              <span className="italic">Electrical</span> Solutions.
            </h1>
            
            <p className="text-lg text-brand-light/70 max-w-lg mb-10 leading-relaxed">
              Premium maintenance and repair services for luxury homes and commercial spaces in Cheras. 
              We bring precision, reliability, and 24-hour support to your doorstep.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="bg-brand-amber text-brand-dark px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-amber-400 transition-all group"
              >
                Request Free Quote
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:01162216235"
                className="border border-white/20 hover:border-brand-amber px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-all"
              >
                Call for Emergency
              </a>
            </div>

            <div className="mt-12 flex items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all">
              <div className="flex items-center gap-2">
                <ShieldCheck size={20} />
                <span className="text-[10px] uppercase tracking-widest">Licensed Pros</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap size={20} />
                <span className="text-[10px] uppercase tracking-widest">Fast Response</span>
              </div>
              <div className="flex items-center gap-2">
                <Droplets size={20} />
                <span className="text-[10px] uppercase tracking-widest">Guaranteed Work</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop"
                alt="Electrician at work"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-amber/10 blur-3xl rounded-full"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-amber/10 blur-3xl rounded-full"></div>
            
            <div className="absolute -bottom-6 -right-6 glass p-6 rounded-xl shadow-xl max-w-[200px]">
              <div className="text-3xl font-bold text-brand-amber mb-1">4.9/5</div>
              <div className="text-[10px] uppercase tracking-widest opacity-70">Customer Satisfaction based on 90+ reviews</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
