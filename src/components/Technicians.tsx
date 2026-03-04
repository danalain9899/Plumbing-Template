import React from 'react';
import { motion } from 'motion/react';
import { Star, Award, CheckCircle2 } from 'lucide-react';

const technicians = [
  {
    name: 'Hen Lim',
    role: 'Master Electrician & Founder',
    experience: '15+ Years',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop',
    specialty: 'Industrial Wiring',
  },
  {
    name: 'David Tan',
    role: 'Senior Plumber',
    experience: '10+ Years',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop',
    specialty: 'Hydraulic Systems',
  },
  {
    name: 'Sarah Wong',
    role: 'Electrical Engineer',
    experience: '8 Years',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop',
    specialty: 'Smart Home Integration',
  },
];

export default function Technicians() {
  return (
    <section id="technicians" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-brand-amber font-bold mb-4 block">
            The Experts
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Meet Our <span className="italic">Elite</span> Team.
          </h2>
          <p className="text-brand-light/60 max-w-2xl mx-auto">
            Our technicians are not just workers; they are certified professionals dedicated to excellence and safety.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {technicians.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-3/4 overflow-hidden rounded-2xl mb-6">
                <img
                  src={tech.image}
                  alt={tech.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-brand-dark via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-1 text-brand-amber mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" />
                    ))}
                  </div>
                  <div className="text-xs font-bold uppercase tracking-widest">Top Rated Pro</div>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-1">{tech.name}</h3>
              <p className="text-brand-amber text-xs uppercase tracking-widest font-bold mb-3">{tech.role}</p>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-brand-light/60">
                  <Award size={14} className="text-brand-amber" />
                  <span>{tech.experience} Experience</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-brand-light/60">
                  <CheckCircle2 size={14} className="text-brand-amber" />
                  <span>Specialist in {tech.specialty}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
