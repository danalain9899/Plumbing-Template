import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Michael Chen',
    role: 'Homeowner in Cheras',
    content: 'Hen Plumbing saved us during a midnight pipe burst. They were here in 20 minutes and fixed everything perfectly. Highly professional!',
    rating: 5,
  },
  {
    name: 'Aisha Rahman',
    role: 'Restaurant Manager',
    content: 'We use them for all our electrical maintenance. Their attention to detail and safety standards are unmatched in Selangor.',
    rating: 5,
  },
  {
    name: 'Kevin Low',
    role: 'Property Developer',
    content: 'Reliable, fast, and transparent pricing. The team at Hen Plumbing & Electrical are the only ones I trust with my luxury projects.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-brand-amber">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-1 text-brand-dark">
            <span className="text-xs uppercase tracking-[0.3em] font-bold mb-4 block opacity-70">
              Testimonials
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">
              What Our <br />
              <span className="italic">Clients</span> Say.
            </h2>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-amber bg-brand-dark overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="User" />
                  </div>
                ))}
              </div>
              <div className="text-xs font-bold uppercase tracking-widest">90+ Happy Clients</div>
            </div>
          </div>

          <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
            {testimonials.slice(0, 2).map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-brand-dark p-8 rounded-3xl relative"
              >
                <Quote className="absolute top-6 right-6 text-brand-amber opacity-20" size={40} />
                <div className="flex gap-1 text-brand-amber mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-brand-light/80 mb-8 italic leading-relaxed">"{t.content}"</p>
                <div>
                  <div className="font-bold">{t.name}</div>
                  <div className="text-[10px] uppercase tracking-widest opacity-50">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
